'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'

const RoamingRobot = dynamic(() => import('./RoamingRobot'), { ssr: false })

export default function LazyRoamingRobot() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }
    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => setReady(true), { timeout: 2000 })
      return () => win.cancelIdleCallback?.(id)
    }
    const timer = setTimeout(() => setReady(true), 1200)
    return () => clearTimeout(timer)
  }, [])

  if (!ready) return null
  return <RoamingRobot />
}
