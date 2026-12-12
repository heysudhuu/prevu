'use client'

import React, { useEffect, useRef } from 'react'

interface Star {
  x: number
  y: number
  z: number
  pz: number
  size: number
  twinklePhase: number
  twinkleSpeed: number
  sparkle: boolean
}

export interface GlitterWarpProps {
  count?: number
  speed?: number
  color?: string
  className?: string
  children?: React.ReactNode
}

export default function GlitterWarp({
  count = 420,
  speed = 0.55,
  color = '#ffffff',
  className = '',
  children,
}: GlitterWarpProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 1
    let height = 1
    let rafId = 0
    let pointerX = 0
    let pointerY = 0
    let smoothX = 0
    let smoothY = 0

    const maxDepth = 1000
    const stars: Star[] = Array.from({ length: count }, (_, i) => {
      const z = Math.random() * maxDepth + 1
      return {
        x: (Math.random() - 0.5) * 2000,
        y: (Math.random() - 0.5) * 2000,
        z,
        pz: z,
        size: 0.7 + Math.random() * 1.6,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 2 + Math.random() * 4.5,
        sparkle: i % 7 === 0,
      }
    })

    const resize = () => {
      const rect = container.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(container)

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    }
    const onPointerLeave = () => {
      pointerX = 0
      pointerY = 0
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onPointerLeave)

    let last = performance.now()
    let elapsed = 0

    const render = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000))
      last = now
      elapsed += dt

      smoothX += (pointerX - smoothX) * 0.05
      smoothY += (pointerY - smoothY) * 0.05

      ctx.clearRect(0, 0, width, height)

      const cx = width * 0.5 + smoothX * 48
      const cy = height * 0.5 + smoothY * 36
      const fov = Math.min(width, height) * 0.55
      const stepZ = prefersReduced ? 0 : speed * 260 * dt

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i]
        s.pz = s.z
        s.z -= stepZ

        if (s.z <= 1) {
          s.x = (Math.random() - 0.5) * 2000
          s.y = (Math.random() - 0.5) * 2000
          s.z = maxDepth
          s.pz = maxDepth
        }

        const sx = cx + (s.x / s.z) * fov
        const sy = cy + (s.y / s.z) * fov
        const px = cx + (s.x / s.pz) * fov
        const py = cy + (s.y / s.pz) * fov

        if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) continue

        const depthRatio = 1 - s.z / maxDepth
        const twinkle = 0.55 + 0.45 * Math.sin(elapsed * s.twinkleSpeed + s.twinklePhase)
        const alpha = Math.min(1, depthRatio * 1.15) * twinkle
        const radius = s.size * (0.4 + depthRatio * 1.5)

        // Subtle warp streak
        if (!prefersReduced && depthRatio > 0.15) {
          ctx.strokeStyle = color === '#ffffff' ? `rgba(255, 255, 255, ${alpha * 0.55})` : color
          ctx.lineWidth = Math.max(0.6, radius * 0.85)
          ctx.lineCap = 'round'
          ctx.beginPath()
          ctx.moveTo(px, py)
          ctx.lineTo(sx, sy)
          ctx.stroke()
        }

        // Star dot
        ctx.fillStyle = color === '#ffffff' ? `rgba(255, 255, 255, ${alpha})` : color
        ctx.beginPath()
        ctx.arc(sx, sy, radius, 0, Math.PI * 2)
        ctx.fill()

        // Cross-glitter diamond flare on bright stars
        if (s.sparkle && depthRatio > 0.45 && twinkle > 0.72) {
          const flare = radius * 3.2
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.85})`
          ctx.lineWidth = 0.8
          ctx.beginPath()
          ctx.moveTo(sx - flare, sy)
          ctx.lineTo(sx + flare, sy)
          ctx.moveTo(sx, sy - flare)
          ctx.lineTo(sx, sy + flare)
          ctx.stroke()
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render)
      }
    }

    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [count, speed, color])

  return (
    <div ref={containerRef} className={`relative w-full h-full overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 w-full h-full block"
        aria-hidden="true"
      />
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  )
}
