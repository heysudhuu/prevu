import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/utils/supabase/admin'
import { cookies } from 'next/headers'
import { authAdmin } from '@/lib/firebase/server'
import { generateAcademicDownloadText } from '@/lib/academic-preview/generateAcademicDocument'
import { enrichResourceWithFallback } from '@/lib/constants/fallbackSubjects'
import { formatPrevuDownloadFilename } from '@/lib/utils/formatDownloadFilename'
import { recordDownloadEvent } from '@/lib/analytics/tracker'
import { checkRateLimit } from '@/lib/redis/client'
import { stampPrevuWatermark } from '@/lib/pdf/stampPrevuWatermark'
import { getLocalCbtNoteById } from '@/lib/cbt/cbtNotesResources'
import fs from 'node:fs/promises'
import path from 'node:path'

export async function GET(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const params = await context.params
  const id = params.id
  
  const token = (await cookies()).get('firebase-token')?.value
  let decoded = null
  let isAdmin = false

  const supabaseAdmin = getSupabaseAdmin()

  if (!token) {
    return NextResponse.json(
      { error: 'Please sign in or register to download study papers.', requiresAuth: true },
      { status: 401 }
    )
  }

  try {
    decoded = await authAdmin.verifyIdToken(token)
    const { data: userData } = await supabaseAdmin
      .from('users')
      .select('status, suspended_until, role')
      .eq('id', decoded.uid)
      .maybeSingle()

    if (
      userData?.status === 'suspended' &&
      (!userData.suspended_until || new Date(userData.suspended_until) > new Date())
    ) {
      return NextResponse.json(
        { error: 'Your account is suspended and cannot download files.' },
        { status: 403 }
      )
    }

    isAdmin = userData?.role === 'admin' || userData?.role === 'super_admin'
  } catch {
    return NextResponse.json(
      { error: 'Your session expired. Please sign in again to download.', requiresAuth: true },
      { status: 401 }
    )
  }

  // Upstash Redis rate limit to prevent bulk scraping (30 downloads per 10 min per user)
  const dlRate = await checkRateLimit({
    namespace: 'download_file',
    identifier: decoded.uid,
    limit: 30,
    windowSeconds: 600,
  })
  if (!dlRate.allowed) {
    return NextResponse.json(
      { error: 'Download limit reached. Please wait a few minutes before downloading more files.' },
      { status: 429 }
    )
  }

  const localCbtNote = getLocalCbtNoteById(id)
  if (localCbtNote) {
    try {
      const pdfPath = path.join(process.cwd(), 'public', 'cbt-notes', localCbtNote.filename)
      const fileBuffer = await fs.readFile(pdfPath)
      return new NextResponse(fileBuffer, {
        status: 200,
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `attachment; filename="${localCbtNote.filename}"`,
          'Cache-Control': 'private, max-age=3600',
          'X-Content-Type-Options': 'nosniff',
        },
      })
    } catch {
      try {
        const staticAssetUrl = new URL(`/cbt-notes/${encodeURIComponent(localCbtNote.filename)}`, request.url)
        const assetRes = await fetch(staticAssetUrl)
        if (assetRes.ok) {
          const arrayBuffer = await assetRes.arrayBuffer()
          return new NextResponse(arrayBuffer, {
            status: 200,
            headers: {
              'Content-Type': 'application/pdf',
              'Content-Disposition': `attachment; filename="${localCbtNote.filename}"`,
              'Cache-Control': 'private, max-age=3600',
              'X-Content-Type-Options': 'nosniff',
            },
          })
        }
      } catch {
        // Fallback redirect below
      }
      return NextResponse.redirect(
        new URL(`/cbt-notes/${encodeURIComponent(localCbtNote.filename)}`, request.url),
        302
      )
    }
  }

  // Fetch resource metadata including subject name
  const { data: resource, error } = await supabaseAdmin
    .from('resources')
    .select('file_path, original_filename, status, uploaded_by, subject_id, subjects ( name, code, semester )')
    .eq('id', id)
    .single()

  if (error || !resource) {
    // Return generated academic solved document for download
    const textData = generateAcademicDownloadText(id)
    const fallbackName = formatPrevuDownloadFilename({
      fallbackId: id,
      defaultExtension: 'txt'
    })
    return new NextResponse(textData, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Content-Disposition': `attachment; filename="${fallbackName}"`,
        'Cache-Control': 'public, max-age=3600'
      }
    })
  }

  const enrichedResource = enrichResourceWithFallback(resource)
  const prevuDownloadName = formatPrevuDownloadFilename({
    subjectName: enrichedResource?.subjects?.name,
    originalFilename: resource.original_filename,
    filePath: resource.file_path,
    fallbackId: id
  })

  // Only admins can download pending/rejected, or the person who uploaded it
  if (resource.status !== 'approved') {
    if (!decoded || (!isAdmin && decoded.uid !== resource.uploaded_by)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
  }

  // Increment download count (only for approved to not skew stats with admin previews)
  if (resource.status === 'approved') {
    const {
      isMissingSchemaObjectError,
      isSchemaMarkedMissing,
      markSchemaMissing,
    } = await import('@/lib/supabase/missingSchemaCache')
    const rpcMissingKey = 'rpc:increment_download_count'

    let usedFallback = isSchemaMarkedMissing(rpcMissingKey)
    if (!usedFallback) {
      const { error: rpcError } = await supabaseAdmin.rpc('increment_download_count', { resource_id: id })
      if (rpcError) {
        if (isMissingSchemaObjectError(rpcError)) {
          markSchemaMissing(rpcMissingKey)
        }
        usedFallback = true
      }
    }

    if (usedFallback) {
      const { data: curr } = await supabaseAdmin
        .from('resources')
        .select('download_count')
        .eq('id', id)
        .maybeSingle()
      const nextCount = ((curr as { download_count?: number } | null)?.download_count || 0) + 1
      await supabaseAdmin
        .from('resources')
        .update({ download_count: nextCount })
        .eq('id', id)
    }
  }

  const ua = request.headers.get('user-agent')?.toLowerCase() || ''
  const deviceType: 'mobile' | 'desktop' = ua.includes('mobile') ? 'mobile' : 'desktop'
  const cookieVid = request.cookies.get('prevu_vid')?.value
  await recordDownloadEvent({
    visitorId: decoded?.uid ? `user_${decoded.uid}` : cookieVid || 'dl_anon',
    userId: decoded?.uid,
    resourceId: id,
    subjectName: enrichedResource?.subjects?.name,
    deviceType
  })

  // Generate signed URL with branded PREVU_(Subject_name) download filename
  const { data: urlData, error: urlError } = await supabaseAdmin.storage
    .from('resources')
    .createSignedUrl(resource.file_path, 60, {
      download: prevuDownloadName
    })

  if (urlError || !urlData) {
    const textData = generateAcademicDownloadText(id)
    const fallbackTextName = formatPrevuDownloadFilename({
      subjectName: enrichedResource?.subjects?.name,
      fallbackId: id,
      defaultExtension: 'txt'
    })
    return new NextResponse(textData, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Content-Disposition': `attachment; filename="${fallbackTextName}"`,
        'Cache-Control': 'public, max-age=3600'
      }
    })
  }

  const isPdfFile =
    prevuDownloadName.toLowerCase().endsWith('.pdf') ||
    (resource.file_path || '').toLowerCase().endsWith('.pdf')

  if (isPdfFile) {
    try {
      let fileRes: Response | null = null
      if (resource.status === 'approved') {
        const { data: pubData } = supabaseAdmin.storage
          .from('resources')
          .getPublicUrl(resource.file_path)
        if (pubData?.publicUrl) {
          const pubRes = await fetch(pubData.publicUrl)
          if (pubRes.ok) fileRes = pubRes
        }
      }
      if (!fileRes) {
        fileRes = await fetch(urlData.signedUrl)
      }
      if (fileRes.ok) {
        const contentType = fileRes.headers.get('content-type') || ''
        if (contentType.includes('pdf') || prevuDownloadName.toLowerCase().endsWith('.pdf')) {
          const rawBytes = await fileRes.arrayBuffer()
          // Skip stamping extremely large PDFs (>15 MB) to stay safely within edge memory limits
          if (rawBytes.byteLength > 0 && rawBytes.byteLength <= 15 * 1024 * 1024) {
            const stampedBytes = await stampPrevuWatermark(rawBytes)
            return new NextResponse(Buffer.from(stampedBytes), {
              status: 200,
              headers: {
                'Content-Type': 'application/pdf',
                'Content-Disposition': `attachment; filename="${prevuDownloadName}"`,
                'Cache-Control': 'private, no-store',
              },
            })
          }
        }
      }
    } catch (stampErr) {
      console.warn('PDF watermark stamp failed, falling back to signed URL:', stampErr)
    }
  }

  return NextResponse.redirect(urlData.signedUrl)
}
