import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { authAdmin } from '@/lib/firebase/server'
import { getSupabaseAdmin } from '@/utils/supabase/admin'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
    }

    // Honeypot spam trap
    if (typeof body.company === 'string' && body.company.trim().length > 0) {
      return NextResponse.json({ ok: true })
    }

    const kind =
      body.kind === 'bug' || body.kind === 'idea' || body.kind === 'other'
        ? body.kind
        : 'other'
    const message = typeof body.message === 'string' ? body.message.trim() : ''
    const email = typeof body.email === 'string' ? body.email.trim() || null : null
    const pageUrl = typeof body.url === 'string' ? body.url.trim() : ''
    const pageTitle = typeof body.title === 'string' ? body.title.trim() : ''
    const viewport = typeof body.viewport === 'string' ? body.viewport.trim() : ''

    if (message.length < 3 || message.length > 2000) {
      return NextResponse.json({ error: 'Message must be 3–2000 characters.' }, { status: 400 })
    }

    let userId: string | null = null
    let fallbackName = email ? email.split('@')[0] : 'Anonymous Student'
    let fallbackEmail = email

    const token = (await cookies()).get('firebase-token')?.value
    if (token) {
      try {
        const decoded = await authAdmin.verifyIdToken(token)
        userId = decoded.uid
        if (decoded.name) fallbackName = decoded.name
        if (!fallbackEmail && decoded.email) fallbackEmail = decoded.email
      } catch {
        // Allow guest feedback
      }
    }

    const metaParts = [
      pageUrl ? `Page: ${pageUrl}` : '',
      pageTitle ? `Title: ${pageTitle}` : '',
      viewport ? `Viewport: ${viewport}` : '',
    ].filter(Boolean)

    const fullMessage =
      metaParts.length > 0 ? `${message}\n\n---\n${metaParts.join(' • ')}` : message

    const supabase = getSupabaseAdmin()
    const { error } = await supabase.from('suggestions').insert({
      user_id: userId,
      name: fallbackName,
      email: fallbackEmail,
      category: kind,
      title: `[${kind.toUpperCase()}] ${message.slice(0, 64)}`,
      message: fullMessage,
      status: 'new',
    })

    if (error) {
      console.error('Feedback insert error:', error)
      return NextResponse.json({ error: 'Failed to save feedback.' }, { status: 500 })
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Feedback API error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
