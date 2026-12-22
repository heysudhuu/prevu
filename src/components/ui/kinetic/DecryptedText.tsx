'use client'

import { useEffect, useRef, useState } from 'react'

export interface DecryptedTextProps {
  text: string
  /** Milliseconds per decode tick */
  speed?: number
  /** Characters revealed per tick */
  stepSize?: number
  /** Optional wrapper className */
  className?: string
  /** Trigger decode again on hover */
  replayOnHover?: boolean
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_$#*@!'

/**
 * Terminal-style character decode reveal.
 * Renders the final text on SSR so LCP/SEO are unaffected,
 * then briefly scrambles & locks characters left-to-right on mount.
 */
export default function DecryptedText({
  text,
  speed = 32,
  stepSize = 0.55,
  className = '',
  replayOnHover = true,
}: DecryptedTextProps) {
  const [display, setDisplay] = useState(text)
  const [runKey, setRunKey] = useState(0)
  const isFirstMount = useRef(true)

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setDisplay(text)
      return
    }

    // Small delay on first mount so SSR paint settles cleanly
    const startDelay = isFirstMount.current ? 180 : 0
    isFirstMount.current = false

    let iteration = 0
    let intervalId: number | undefined

    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        const next = text
          .split('')
          .map((char, idx) => {
            if (char === ' ' || char === '\n') return char
            if (idx < iteration) return text[idx]
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          })
          .join('')

        setDisplay(next)
        iteration += stepSize

        if (iteration >= text.length) {
          setDisplay(text)
          if (intervalId !== undefined) window.clearInterval(intervalId)
        }
      }, speed)
    }, startDelay)

    return () => {
      window.clearTimeout(timeoutId)
      if (intervalId !== undefined) window.clearInterval(intervalId)
    }
  }, [text, speed, stepSize, runKey])

  return (
    <span
      className={className}
      aria-label={text}
      onMouseEnter={replayOnHover ? () => setRunKey((k) => k + 1) : undefined}
    >
      {display}
    </span>
  )
}
