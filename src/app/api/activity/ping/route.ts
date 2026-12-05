import { NextRequest, NextResponse } from 'next/server'
import { recordSearchQueryEvent, recordVisitorEvent } from '@/lib/analytics/tracker'
import { authAdmin } from '@/lib/firebase/server'

export async function POST(request: NextRequest) {
  try {
    let body
    const contentType = request.headers.get('content-type') || ''

    if (contentType.includes('application/json')) {
      body = await request.json()
    } else {
      const text = await request.text()
      try {
        body = JSON.parse(text)
      } catch {
        body = {}
      }
    }

    const { visitorId, path, referrer, deviceType, action, query, resultCount } = body || {}

    if (!visitorId || typeof visitorId !== 'string') {
      return NextResponse.json({ ok: false }, { status: 400 })
    }

    const validAction =
      action === 'heartbeat' || action === 'leave' || action === 'search'
        ? action
        : 'pageview'

    let userId: string | undefined
    if (validAction !== 'leave') {
      const token = request.cookies.get('firebase-token')?.value
      if (token) {
        try {
          const decoded = await authAdmin.verifyIdToken(token)
          userId = decoded.uid
        } catch {
          // Invalid/expired token, treat as anonymous
        }
      }
    }

    if (validAction === 'search') {
      if (typeof query === 'string' && query.trim().length >= 2) {
        await recordSearchQueryEvent(
          query,
          typeof resultCount === 'number' ? resultCount : 0,
          visitorId,
          userId
        )
      }
      return NextResponse.json({ ok: true })
    }

    await recordVisitorEvent({
      visitorId,
      userId,
      path: typeof path === 'string' ? path : '/',
      referrer: typeof referrer === 'string' ? referrer : undefined,
      deviceType: typeof deviceType === 'string' ? deviceType : 'desktop',
      action: validAction
    })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Error recording activity ping:', error)
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
