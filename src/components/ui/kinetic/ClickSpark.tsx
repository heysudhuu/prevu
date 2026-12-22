'use client'

import { useEffect, useRef } from 'react'

export interface ClickSparkProps {
  /** Spark line color */
  sparkColor?: string
  /** Length of each spark streak in px */
  sparkSize?: number
  /** Travel radius in px */
  sparkRadius?: number
  /** Number of sparks per burst */
  sparkCount?: number
  /** Animation duration in ms */
  duration?: number
}

interface Spark {
  x: number
  y: number
  angle: number
  startTime: number
}

/**
 * Global zero-dependency click spark overlay.
 * 100% client-side visual effect (no data, no storage, 0% idle CPU).
 */
export default function ClickSpark({
  sparkColor = '#10b981',
  sparkSize = 9,
  sparkRadius = 18,
  sparkCount = 7,
  duration = 380,
}: ClickSparkProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const sparksRef = useRef<Spark[]>([])
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height)

      const remaining: Spark[] = []
      ctx.strokeStyle = sparkColor
      ctx.lineCap = 'round'

      for (let i = 0; i < sparksRef.current.length; i++) {
        const spark = sparksRef.current[i]
        const elapsed = now - spark.startTime
        if (elapsed >= duration) continue

        const progress = elapsed / duration
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3)

        const distance = eased * sparkRadius
        const lineLength = sparkSize * (1 - eased)

        const x1 = spark.x + distance * Math.cos(spark.angle)
        const y1 = spark.y + distance * Math.sin(spark.angle)
        const x2 = spark.x + (distance + lineLength) * Math.cos(spark.angle)
        const y2 = spark.y + (distance + lineLength) * Math.sin(spark.angle)

        ctx.globalAlpha = Math.max(0, 1 - eased)
        ctx.lineWidth = Math.max(1, 2 * (1 - progress * 0.5))
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.stroke()

        remaining.push(spark)
      }

      ctx.globalAlpha = 1
      sparksRef.current = remaining

      if (remaining.length > 0) {
        rafRef.current = window.requestAnimationFrame(draw)
      } else {
        rafRef.current = 0
      }
    }

    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return
      const target = e.target as HTMLElement | null
      if (
        target?.closest('input, textarea, select, [contenteditable="true"], [data-no-spark]')
      ) {
        return
      }

      const now = performance.now()
      const baseAngle = Math.random() * Math.PI * 2
      for (let i = 0; i < sparkCount; i++) {
        sparksRef.current.push({
          x: e.clientX,
          y: e.clientY,
          angle: baseAngle + (2 * Math.PI * i) / sparkCount,
          startTime: now,
        })
      }

      if (rafRef.current === 0) {
        rafRef.current = window.requestAnimationFrame(draw)
      }
    }

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointerdown', handlePointerDown)
      if (rafRef.current !== 0) {
        window.cancelAnimationFrame(rafRef.current)
        rafRef.current = 0
      }
    }
  }, [sparkColor, sparkSize, sparkRadius, sparkCount, duration])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[999]"
    />
  )
}
