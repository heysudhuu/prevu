'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

export interface SplitFlapTextProps {
  text: string
  /** Fixed number of tiles (defaults to text.length) */
  length?: number
  /** Milliseconds per intermediate glyph step */
  stepMs?: number
  /** Delay between adjacent tiles starting to flip */
  staggerMs?: number
  /** Number of random intermediate characters before locking in */
  flips?: number
  /** Optional className for container */
  className?: string
  /** Optional className for each character tile */
  tileClassName?: string
}

const CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

export default function SplitFlapText({
  text,
  length,
  stepMs = 45,
  staggerMs = 24,
  flips = 4,
  className = '',
  tileClassName = '',
}: SplitFlapTextProps) {
  const targetLen = length ?? text.length
  const normalized = useMemo(() => {
    const upper = text.toUpperCase()
    if (upper.length >= targetLen) return upper.slice(0, targetLen)
    const padTotal = targetLen - upper.length
    const padLeft = Math.floor(padTotal / 2)
    return ' '.repeat(padLeft) + upper + ' '.repeat(padTotal - padLeft)
  }, [text, targetLen])

  const [chars, setChars] = useState<string[]>(() => normalized.split(''))
  const [flipping, setFlipping] = useState<boolean[]>(() => Array(targetLen).fill(false))
  const prevRef = useRef<string>(normalized)

  useEffect(() => {
    const prev = prevRef.current.padEnd(targetLen, ' ').slice(0, targetLen)
    if (prev === normalized && chars.join('') === normalized) return

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) {
      prevRef.current = normalized
      setChars(normalized.split(''))
      setFlipping(Array(targetLen).fill(false))
      return
    }

    const timers: number[] = []

    setChars((prevChars) => {
      const next = prevChars.slice(0, targetLen)
      while (next.length < targetLen) next.push(' ')
      return next
    })
    setFlipping(Array(targetLen).fill(false))

    for (let i = 0; i < targetLen; i++) {
      const targetChar = normalized[i]
      const startChar = prev[i]

      if (startChar === targetChar) {
        continue
      }

      const startDelay = i * staggerMs

      for (let step = 1; step <= flips; step++) {
        const isLast = step === flips
        const delay = startDelay + step * stepMs

        const timerId = window.setTimeout(() => {
          setFlipping((prevFlip) => {
            if (prevFlip[i] === !isLast) return prevFlip
            const next = prevFlip.slice()
            next[i] = !isLast
            return next
          })

          setChars((prevChars) => {
            const next = prevChars.slice()
            if (isLast) {
              next[i] = targetChar
            } else if (targetChar === ' ') {
              next[i] = ' '
            } else {
              next[i] = CHARSET[Math.floor(Math.random() * CHARSET.length)]
            }
            return next
          })
        }, delay)

        timers.push(timerId)
      }
    }

    prevRef.current = normalized

    return () => {
      for (const id of timers) {
        window.clearTimeout(id)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [normalized, targetLen, stepMs, staggerMs, flips])

  return (
    <span
      className={`inline-flex items-center gap-[1.5px] font-mono select-none ${className}`}
      aria-label={text}
    >
      <style jsx>{`
        @keyframes prevuSplitFlapTick {
          0% {
            transform: perspective(140px) rotateX(0deg);
          }
          50% {
            transform: perspective(140px) rotateX(-75deg);
          }
          100% {
            transform: perspective(140px) rotateX(0deg);
          }
        }
        .prevu-flap-tile-active {
          animation: prevuSplitFlapTick 90ms ease-in-out;
        }
        @media (prefers-reduced-motion: reduce) {
          .prevu-flap-tile-active {
            animation: none;
          }
        }
      `}</style>
      {chars.map((char, idx) => {
        const isSpace = char === ' '
        return (
          <span
            key={idx}
            className={`relative inline-flex h-[20px] items-center justify-center rounded-[3px] text-[11px] font-extrabold leading-none transition-opacity duration-150 overflow-hidden ${
              isSpace
                ? 'w-[5px] bg-transparent border-transparent'
                : 'w-[12px] bg-[#2a0c12] border border-red-700/60 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
            } ${flipping[idx] ? 'prevu-flap-tile-active' : ''} ${tileClassName}`}
            aria-hidden="true"
          >
            {/* Subtle mechanical hinge crease behind the glyph so letters stay 100% crisp */}
            {!isSpace && (
              <span className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] -translate-y-1/2 bg-black/30 z-0" />
            )}
            <span className="relative z-10">{isSpace ? '\u00A0' : char}</span>
          </span>
        )
      })}
    </span>
  )
}
