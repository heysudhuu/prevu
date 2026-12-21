'use client'

import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const DEFAULT_LABELS = ['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent']

export interface PeekRatingProps {
  value: number
  onChange: (rating: number) => void
  max?: number
  size?: 'sm' | 'md'
  showLabel?: boolean
  labels?: string[]
  className?: string
}

/**
 * PeekRating — micro-interaction star rating inspired by React Bits.
 * Sweeping the pointer lifts a smooth wave of stars toward the cursor,
 * and clicking commits the selection with a spring pop.
 */
export default function PeekRating({
  value,
  onChange,
  max = 5,
  size = 'md',
  showLabel = true,
  labels = DEFAULT_LABELS,
  className = '',
}: PeekRatingProps) {
  const rowRef = useRef<HTMLDivElement>(null)
  const [pointerIdx, setPointerIdx] = useState<number | null>(null)
  const [hoverVal, setHoverVal] = useState<number>(0)
  const [poppedStar, setPoppedStar] = useState<number | null>(null)

  const activeVal = hoverVal || value
  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'
  const btnPad = size === 'sm' ? 'p-1' : 'p-1'
  const liftPeak = size === 'sm' ? 6 : 9

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const row = rowRef.current
    if (!row) return
    const rect = row.getBoundingClientRect()
    const relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(rect.width, 1)))
    setPointerIdx(relX * (max - 1))
  }

  const handlePointerLeave = () => {
    setPointerIdx(null)
    setHoverVal(0)
  }

  const handleSelect = (star: number) => {
    onChange(star)
    setPoppedStar(star)
    window.setTimeout(() => {
      setPoppedStar((prev) => (prev === star ? null : prev))
    }, 320)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault()
      handleSelect(Math.min(max, (value || 0) + 1))
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault()
      handleSelect(Math.max(1, (value || 1) - 1))
    }
  }

  return (
    <div className={`inline-flex items-center gap-2 ${className}`.trim()}>
      <div
        ref={rowRef}
        role="radiogroup"
        aria-label="Star rating"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="inline-flex items-center gap-0.5 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/50 rounded-xl"
      >
        {Array.from({ length: max }, (_, idx) => {
          const star = idx + 1
          const filled = star <= activeVal
          const dist = pointerIdx !== null ? Math.abs(idx - pointerIdx) : null
          const wave = dist !== null ? Math.exp(-(dist * dist) / 1.15) : 0
          const isPopped = poppedStar === star

          return (
            <motion.button
              key={star}
              type="button"
              role="radio"
              aria-checked={value === star}
              aria-label={`Rate ${star} of ${max} stars`}
              onMouseEnter={() => setHoverVal(star)}
              onClick={() => handleSelect(star)}
              animate={{
                y: isPopped ? -liftPeak - 2 : -wave * liftPeak,
                scale: isPopped ? 1.28 : 1 + wave * 0.18,
              }}
              transition={{
                type: 'spring',
                stiffness: 460,
                damping: isPopped ? 16 : 24,
                mass: 0.55,
              }}
              className={`${btnPad} relative cursor-pointer focus:outline-none`}
            >
              <Star
                className={`${iconSize} transition-colors duration-150 ${
                  filled
                    ? 'text-amber-400 fill-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.55)]'
                    : 'text-prevu-text-muted/45 hover:text-amber-300/70'
                }`}
              />
            </motion.button>
          )
        })}
      </div>

      {showLabel && activeVal > 0 && (
        <motion.span
          key={activeVal}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16 }}
          className="text-[11px] font-mono font-bold text-amber-300 min-w-[54px]"
        >
          {labels[activeVal] || `${activeVal}/${max}`}
        </motion.span>
      )}
    </div>
  )
}
