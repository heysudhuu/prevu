'use client'

import { useEffect, useRef } from 'react'

function getClientVisitorId(): string {
  if (typeof window === 'undefined') return 'anon'
  try {
    let id = localStorage.getItem('prevu_vid_v1')
    if (!id) {
      id = `pv_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 10)}`
      localStorage.setItem('prevu_vid_v1', id)
    }
    return id
  } catch {
    return 'pv_anon'
  }
}

export function trackSearchQueryClient(query: string, resultCount: number) {
  const trimmed = query.trim()
  if (trimmed.length < 2 || typeof window === 'undefined') return

  fetch('/api/activity/ping', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    keepalive: true,
    body: JSON.stringify({
      visitorId: getClientVisitorId(),
      path: window.location.pathname,
      action: 'search',
      query: trimmed,
      resultCount
    })
  }).catch(() => {
    // non-fatal
  })
}

export function useDebouncedSearchTelemetry(
  query: string,
  resultCount: number,
  delayMs: number = 700
) {
  const lastTrackedRef = useRef<string>('')

  useEffect(() => {
    const trimmed = query.trim()
    if (trimmed.length < 2) return

    const normalizedKey = `${trimmed.toLowerCase()}::${resultCount > 0 ? 'hit' : 'miss'}`
    if (lastTrackedRef.current === normalizedKey) return

    const timer = setTimeout(() => {
      lastTrackedRef.current = normalizedKey
      trackSearchQueryClient(trimmed, resultCount)
    }, delayMs)

    return () => clearTimeout(timer)
  }, [query, resultCount, delayMs])
}
