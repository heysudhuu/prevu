import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/utils/supabase/admin'
import { cookies } from 'next/headers'
import { authAdmin } from '@/lib/firebase/server'
import { generateAcademicPreviewHtml } from '@/lib/academic-preview/generateAcademicDocument'
import { getLocalCbtNoteById } from '@/lib/cbt/cbtNotesResources'
import fs from 'node:fs/promises'
import path from 'node:path'

function extractExtension(filename: string, targetPath: string = ''): string {
  // First test targetPath since storage paths are clean e.g. "uuid.docx"
  const pExt = (targetPath.split('?')[0].split('.').pop() || '').trim().toLowerCase()
  if (pExt && /^[a-z0-9]{2,5}$/.test(pExt)) return pExt
  
  // Clean filename: remove trailing "(Part X of Y)" or parenthetical notes
  const cleanName = filename.replace(/\s*\([^)]*\)\s*$/, '').trim()
  const nExt = (cleanName.split('.').pop() || '').trim().toLowerCase()
  if (nExt && /^[a-z0-9]{2,5}$/.test(nExt)) return nExt
  
  return ''
}

function getMimeType(filename: string, targetPath: string = ''): string {
  const ext = extractExtension(filename, targetPath)
  switch (ext) {
    case 'pdf':
      return 'application/pdf'
    case 'jpg':
    case 'jpeg':
      return 'image/jpeg'
    case 'png':
      return 'image/png'
    case 'webp':
      return 'image/webp'
    case 'txt':
      return 'text/plain'
    case 'doc':
      return 'application/msword'
    case 'docx':
      return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    case 'ppt':
      return 'application/vnd.ms-powerpoint'
    case 'pptx':
      return 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
    case 'xls':
      return 'application/vnd.ms-excel'
    case 'xlsx':
      return 'application/vnd.spreadsheetml.sheet'
    default:
      return 'application/pdf'
  }
}

export async function GET(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const params = await context.params
  const id = params.id

  const localCbtNote = getLocalCbtNoteById(id)
  if (localCbtNote) {
    try {
      const pdfPath = path.join(process.cwd(), 'public', 'cbt-notes', localCbtNote.filename)
      const fileBuffer = await fs.readFile(pdfPath)
      return new NextResponse(fileBuffer, {
        status: 200,
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `inline; filename="${localCbtNote.filename}"`,
          'Cache-Control': 'public, max-age=86400',
          'X-Content-Type-Options': 'nosniff',
        },
      })
    } catch {
      // On Cloudflare Workers / edge runtimes, public/ assets are served statically, not via fs.
      const staticAssetUrl = new URL(`/cbt-notes/${encodeURIComponent(localCbtNote.filename)}`, request.url)
      return NextResponse.redirect(staticAssetUrl, 302)
    }
  }

  const supabaseAdmin = getSupabaseAdmin()

  // Fetch resource metadata first so approved public resources skip auth overhead
  const { data: resource, error } = await supabaseAdmin
    .from('resources')
    .select('file_path, original_filename, status, uploaded_by')
    .eq('id', id)
    .single()

  if (error || !resource) {
    // If resource is not found in database (e.g. demo resource or live mock),
    // return an authentic in-browser academic question paper / topper notes preview!
    const previewHtml = generateAcademicPreviewHtml(id)
    return new NextResponse(previewHtml, {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
        'X-Content-Type-Options': 'nosniff'
      }
    })
  }

  // Only verify auth when previewing pending/rejected resources
  if (resource.status !== 'approved') {
    const token = (await cookies()).get('firebase-token')?.value
    let decoded = null
    let isAdmin = false

    if (token) {
      try {
        decoded = await authAdmin.verifyIdToken(token)
        const { data: userData } = await supabaseAdmin
          .from('users')
          .select('role')
          .eq('id', decoded.uid)
          .single()
        isAdmin = userData?.role === 'admin'
      } catch {
        // invalid token, treat as anonymous
      }
    }

    if (!decoded || (!isAdmin && decoded.uid !== resource.uploaded_by)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
  }

  // Support multiple file paths stored as JSON array
  let targetPath = resource.file_path
  let filename = resource.original_filename || 'document.pdf'
  if (targetPath.startsWith('[')) {
    try {
      const parsed = JSON.parse(targetPath)
      const fileIndex = parseInt(request.nextUrl.searchParams.get('fileIndex') || '0', 10)
      targetPath = parsed[fileIndex]?.path || parsed[0]?.path
      filename = parsed[fileIndex]?.displayName || parsed[fileIndex]?.name || filename
    } catch {
      targetPath = resource.file_path
    }
  }

  const ext = extractExtension(filename, targetPath)
  const isOfficeDoc = ['docx', 'doc', 'pptx', 'ppt', 'xlsx', 'xls'].includes(ext)
  const isImageFile = ['jpg', 'jpeg', 'png', 'webp'].includes(ext)
  const isThumbRequested = request.nextUrl.searchParams.get('thumb') === '1'
  const hasGeneratedThumb = request.nextUrl.searchParams.get('hasThumb') === '1'
  const isCloudRequested = request.nextUrl.searchParams.get('viewer') === 'cloud'

  // Fast-path for document/image thumbnails: redirect directly to Supabase Storage CDN
  if (isThumbRequested && (hasGeneratedThumb || isImageFile)) {
    const thumbStoragePath = hasGeneratedThumb ? `thumbnails/${id}.jpg` : targetPath
    if (resource.status === 'approved') {
      const { data: pubData } = supabaseAdmin.storage
        .from('resources')
        .getPublicUrl(thumbStoragePath)
      if (pubData?.publicUrl) {
        return NextResponse.redirect(pubData.publicUrl, {
          status: 307,
          headers: {
            'Cache-Control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
          },
        })
      }
    }

    const { data: urlData, error: urlError } = await supabaseAdmin.storage
      .from('resources')
      .createSignedUrl(thumbStoragePath, 60 * 60)

    if (!urlError && urlData?.signedUrl) {
      return NextResponse.redirect(urlData.signedUrl, {
        status: 307,
        headers: {
          'Cache-Control': 'private, max-age=3000',
        },
      })
    }
  }

  // If file is an Office document (DOCX, PPTX, XLSX) or cloud viewer is requested,
  // embed via Google Docs Viewer so the browser renders it on screen instead of downloading
  if (isOfficeDoc || isCloudRequested) {
    let targetFileUrl: string | null = null
    if (resource.status === 'approved') {
      const { data: pubData } = supabaseAdmin.storage
        .from('resources')
        .getPublicUrl(targetPath)
      targetFileUrl = pubData?.publicUrl || null
    }

    if (!targetFileUrl) {
      const { data: urlData, error: urlError } = await supabaseAdmin.storage
        .from('resources')
        .createSignedUrl(targetPath, 60 * 60) // 1 hour
      if (!urlError && urlData?.signedUrl) {
        targetFileUrl = urlData.signedUrl
      }
    }

    if (!targetFileUrl) {
      const previewHtml = generateAcademicPreviewHtml(id)
      return new NextResponse(previewHtml, {
        status: 200,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
          'X-Content-Type-Options': 'nosniff'
        }
      })
    }

    const viewerUrl = `https://docs.google.com/viewer?url=${encodeURIComponent(targetFileUrl)}&embedded=true`
    return NextResponse.redirect(viewerUrl)
  }

  let arrayBuffer: ArrayBuffer | null = null
  let mimeType = getMimeType(filename, targetPath)

  // Prefer public CDN URL for approved resources (uses Cached Egress when bucket is public)
  if (resource.status === 'approved') {
    const { data: pubData } = supabaseAdmin.storage
      .from('resources')
      .getPublicUrl(targetPath)
    if (pubData?.publicUrl) {
      try {
        const pubRes = await fetch(pubData.publicUrl)
        if (pubRes.ok) {
          arrayBuffer = await pubRes.arrayBuffer()
          const ct = pubRes.headers.get('content-type')
          if (ct) mimeType = ct
        }
      } catch {
        // Fall back to authenticated storage download if bucket is still private
      }
    }
  }

  if (!arrayBuffer) {
    // Download directly from Supabase Storage so we can serve with strict "inline" disposition
    const { data: fileBlob, error: downloadError } = await supabaseAdmin.storage
      .from('resources')
      .download(targetPath)

    if (!downloadError && fileBlob) {
      arrayBuffer = await fileBlob.arrayBuffer()
      if (fileBlob.type) {
        mimeType = fileBlob.type
      }
    } else {
      // Fallback: create signed URL and fetch stream
      const { data: urlData, error: urlError } = await supabaseAdmin.storage
        .from('resources')
        .createSignedUrl(targetPath, 60 * 15)

      if (urlError || !urlData?.signedUrl) {
        const previewHtml = generateAcademicPreviewHtml(id)
        return new NextResponse(previewHtml, {
          status: 200,
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
            'X-Content-Type-Options': 'nosniff'
          }
        })
      }

      const fetchRes = await fetch(urlData.signedUrl)
      if (!fetchRes.ok) {
        const previewHtml = generateAcademicPreviewHtml(id)
        return new NextResponse(previewHtml, {
          status: 200,
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
            'X-Content-Type-Options': 'nosniff'
          }
        })
      }
      arrayBuffer = await fetchRes.arrayBuffer()
      const contentTypeHeader = fetchRes.headers.get('content-type')
      if (contentTypeHeader) {
        mimeType = contentTypeHeader
      }
    }
  }

  const cleanFilename = filename.replace(/[^a-zA-Z0-9._-]/g, '_')

  // Explicitly return as INLINE document (NEVER attachment) so the browser renders
  // it directly inside the preview iframe without triggering an automatic file download
  return new NextResponse(arrayBuffer, {
    status: 200,
    headers: {
      'Content-Type': mimeType,
      'Content-Disposition': `inline; filename="${cleanFilename}"`,
      'Content-Length': arrayBuffer.byteLength.toString(),
      'Cache-Control': resource.status === 'approved'
        ? 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400'
        : 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    }
  })
}
