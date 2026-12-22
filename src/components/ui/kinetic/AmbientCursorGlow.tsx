'use client'

import { useEffect, useRef } from 'react'

/**
 * Ultra-subtle global cursor-following emerald/cyan spotlight glow.
 * Pure transform3d updates on a single DOM node (0 React re-renders, 60fps).
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export default function AmbientCursorGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = glowRef.current
    if (!el || typeof window === 'undefined') return

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia?.('(pointer: coarse)').matches
    if (reduced || coarse) {
      el.style.display = 'none'
      return
    }

    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 2
    let currX = targetX
    let currY = targetY
    let rafId = 0
    let active = false

    const tick = () => {
      currX += (targetX - currX) * 0.11
      currY += (targetY - currY) * 0.11
      el.style.transform = `translate3d(${currX - 240}px, ${currY - 240}px, 0)`

      if (Math.abs(targetX - currX) > 0.3 || Math.abs(targetY - currY) > 0.3) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        rafId = 0
      }
    }

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      targetX = e.clientX
      targetY = e.clientY
      if (!active) {
        active = true
        el.style.opacity = '1'
      }
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const handleLeave = () => {
      active = false
      el.style.opacity = '0'
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('pointerleave', handleLeave, { passive: true })

    return () => {
      window.removeEventListener('pointermove', handleMove)
      document.removeEventListener('pointerleave', handleLeave)
      if (rafId !== 0) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[1] h-[480px] w-[480px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
      style={{
        background:
          'radial-gradient(circle, rgba(16, 185, 129, 0.065) 0%, rgba(56, 189, 248, 0.03) 38%, transparent 70%)',
      }}
    />
  )
}
