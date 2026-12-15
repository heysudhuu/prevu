import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/utils/supabase/admin'

const MAX_IMAGE_BYTES = 350 * 1024 // 350 KB safety cap for 480x270 JPEG

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null)
    const resourceId = typeof body?.resourceId === 'string' ? body.resourceId.trim() : ''
    const rawBase64 = typeof body?.imageBase64 === 'string' ? body.imageBase64.trim() : ''

    if (!resourceId || !rawBase64) {
      return NextResponse.json({ error: 'Missing resourceId or imageBase64' }, { status: 400 })
    }

    const cleanBase64 = rawBase64.replace(/^data:image\/\w+;base64,/, '')
    const buffer = Buffer.from(cleanBase64, 'base64')
    if (buffer.length === 0 || buffer.length > MAX_IMAGE_BYTES) {
      return NextResponse.json({ error: 'Invalid thumbnail size' }, { status: 400 })
    }

    const supabase = getSupabaseAdmin()
    const { data: existing, error: fetchErr } = await supabase
      .from('resources')
      .select('id, status, thumbnail_path')
      .eq('id', resourceId)
      .maybeSingle()

    if (fetchErr || !existing) {
      return NextResponse.json({ error: 'Resource not found' }, { status: 404 })
    }

    if (existing.thumbnail_path) {
      return NextResponse.json({
        ok: true,
        alreadyExists: true,
        thumbnailPath: existing.thumbnail_path,
      })
    }

    if (existing.status !== 'approved') {
      return NextResponse.json({ error: 'Resource is not approved' }, { status: 403 })
    }

    const thumbPath = `thumbnails/${resourceId}.jpg`
    const { error: uploadErr } = await supabase.storage
      .from('resources')
      .upload(thumbPath, buffer, {
        contentType: 'image/jpeg',
        cacheControl: '31536000',
        upsert: true,
      })

    if (uploadErr) {
      return NextResponse.json({ error: uploadErr.message }, { status: 500 })
    }

    const { error: updateErr } = await supabase
      .from('resources')
      .update({ thumbnail_path: thumbPath })
      .eq('id', resourceId)

    if (updateErr) {
      return NextResponse.json({ error: updateErr.message }, { status: 500 })
    }

    return NextResponse.json({
      ok: true,
      thumbnailPath: thumbPath,
      thumbnailUrl: `/api/preview/${resourceId}?thumb=1&hasThumb=1`,
    })
  } catch (err) {
    console.error('Auto thumbnail route error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
