import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/utils/supabase/admin'
import { cookies } from 'next/headers'
import { authAdmin } from '@/lib/firebase/server'
import { generateAcademicDownloadText } from '@/lib/academic-preview/generateAcademicDocument'
import { enrichResourceWithFallback } from '@/lib/constants/fallbackSubjects'
import { formatPrevuDownloadFilename } from '@/lib/utils/formatDownloadFilename'
import { recordDownloadEvent } from '@/lib/analytics/tracker'

export async function GET(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const params = await context.params
  const id = params.id
  
  const token = (await cookies()).get('firebase-token')?.value
  let decoded = null
  let isAdmin = false

  const supabaseAdmin = getSupabaseAdmin()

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

  return NextResponse.redirect(urlData.signedUrl)
}
