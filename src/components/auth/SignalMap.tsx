'use client'

import React, { useEffect, useRef } from 'react'

interface StateNode {
  id: string
  label: string
  lon: number
  lat: number
  primary?: boolean
}

interface DeliveryArc {
  to: number
  color: string
  speed: number
  offset: number
}

// Detailed India boundary polygon [lon, lat]
const INDIA_POLY: [number, number][] = [
  [74.2, 37.1], [77.8, 35.6], [79.5, 34.0], [78.6, 32.3], [79.2, 31.1],
  [81.0, 30.2], [80.2, 28.8], [82.0, 27.9], [85.0, 27.4], [88.1, 27.9],
  [88.9, 27.2], [91.6, 27.8], [94.5, 29.1], [97.3, 28.2], [96.2, 26.8],
  [95.2, 25.5], [94.6, 24.1], [93.2, 22.0], [92.6, 23.8], [91.3, 23.6],
  [90.0, 25.2], [89.8, 25.8], [88.7, 25.2], [88.9, 21.8], [87.5, 21.5],
  [86.9, 20.7], [85.5, 19.6], [83.9, 18.2], [82.2, 16.6], [80.3, 15.2],
  [80.2, 13.0], [79.8, 10.3], [78.9, 9.2], [77.5, 8.1], [76.8, 8.9],
  [76.1, 10.4], [75.3, 12.1], [74.4, 14.8], [73.6, 16.5], [72.8, 19.0],
  [72.6, 20.6], [72.2, 21.6], [70.6, 20.7], [69.0, 22.2], [68.2, 23.6],
  [70.1, 24.4], [70.8, 25.5], [69.6, 26.8], [70.5, 27.9], [72.5, 29.2],
  [73.8, 30.2], [74.6, 31.6], [74.8, 32.8], [73.6, 34.4], [73.2, 35.8],
]

const NODES: StateNode[] = [
  { id: 'chd', label: 'Chandigarh', lon: 76.78, lat: 30.73, primary: true },
  { id: 'del', label: 'Delhi', lon: 77.21, lat: 28.61 },
  { id: 'jai', label: 'Jaipur', lon: 75.79, lat: 26.91 },
  { id: 'lko', label: 'Lucknow', lon: 80.95, lat: 26.85 },
  { id: 'amd', label: 'Ahmedabad', lon: 72.57, lat: 23.02 },
  { id: 'bom', label: 'Mumbai', lon: 72.88, lat: 19.08 },
  { id: 'hyd', label: 'Hyderabad', lon: 78.49, lat: 17.39 },
  { id: 'blr', label: 'Bengaluru', lon: 77.59, lat: 12.97 },
  { id: 'maa', label: 'Chennai', lon: 80.27, lat: 13.08 },
  { id: 'ccu', label: 'Kolkata', lon: 88.36, lat: 22.57 },
  { id: 'gau', label: 'Guwahati', lon: 91.74, lat: 26.14 },
]

const ARCS: DeliveryArc[] = [
  { to: 1, color: '#34d399', speed: 0.65, offset: 0.00 },
  { to: 2, color: '#22d3ee', speed: 0.55, offset: 0.12 },
  { to: 3, color: '#10b981', speed: 0.52, offset: 0.24 },
  { to: 4, color: '#22d3ee', speed: 0.44, offset: 0.36 },
  { to: 5, color: '#10b981', speed: 0.38, offset: 0.48 },
  { to: 6, color: '#22d3ee', speed: 0.36, offset: 0.60 },
  { to: 7, color: '#34d399', speed: 0.32, offset: 0.72 },
  { to: 8, color: '#22d3ee', speed: 0.33, offset: 0.84 },
  { to: 9, color: '#10b981', speed: 0.40, offset: 0.42 },
  { to: 10, color: '#22d3ee', speed: 0.37, offset: 0.92 },
]

function pointInPoly(x: number, y: number, poly: [number, number][]): boolean {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0]
    const yi = poly[i][1]
    const xj = poly[j][0]
    const yj = poly[j][1]
    const intersect = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-9) + xi
    if (intersect) inside = !inside
  }
  return inside
}

// Bounding box of India with padding, preserving aspect ratio inside canvas
const LON_MIN = 66.5
const LON_MAX = 99.0
const LAT_MIN = 6.5
const LAT_MAX = 38.5

function getIndiaBounds(width: number, height: number) {
  const lonSpan = LON_MAX - LON_MIN
  const latSpan = LAT_MAX - LAT_MIN
  // Adjust for ~23°N cosine aspect ratio
  const geoAspect = (lonSpan * 0.92) / latSpan
  const pad = 20
  const availW = Math.max(1, width - pad * 2)
  const availH = Math.max(1, height - pad * 2)
  let drawW = availW
  let drawH = drawW / geoAspect
  if (drawH > availH) {
    drawH = availH
    drawW = drawH * geoAspect
  }
  const left = (width - drawW) / 2
  const top = (height - drawH) / 2
  return { left, top, drawW, drawH }
}

function projectLonLat(lon: number, lat: number, width: number, height: number) {
  const { left, top, drawW, drawH } = getIndiaBounds(width, height)
  const x = left + ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * drawW
  const y = top + ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * drawH
  return { x, y }
}

export default function SignalMap({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let rafId = 0
    let pointerX = 0
    let pointerY = 0
    let smoothX = 0
    let smoothY = 0
    let indiaDots: { x: number; y: number }[] = []

    const rebuildGrid = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const { left, top, drawW, drawH } = getIndiaBounds(width, height)
      indiaDots = []
      const step = 8
      for (let x = left; x <= left + drawW; x += step) {
        for (let y = top; y <= top + drawH; y += step) {
          const lon = LON_MIN + ((x - left) / drawW) * (LON_MAX - LON_MIN)
          const lat = LAT_MAX - ((y - top) / drawH) * (LAT_MAX - LAT_MIN)
          if (pointInPoly(lon, lat, INDIA_POLY)) {
            indiaDots.push({ x, y })
          }
        }
      }

      if (labelRef.current) {
        const cu = projectLonLat(NODES[0].lon, NODES[0].lat, width, height)
        labelRef.current.style.left = `${cu.x}px`
        labelRef.current.style.top = `${cu.y}px`
      }
    }

    rebuildGrid()
    const ro = new ResizeObserver(rebuildGrid)
    ro.observe(canvas)

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    }
    const onPointerLeave = () => {
      pointerX = 0
      pointerY = 0
    }

    container.addEventListener('pointermove', onPointerMove)
    container.addEventListener('pointerleave', onPointerLeave)

    const startTime = performance.now()

    const render = (now: number) => {
      const t = prefersReduced ? 0.5 : Math.max(0, (now - startTime) / 1000)
      smoothX += (pointerX - smoothX) * 0.06
      smoothY += (pointerY - smoothY) * 0.06

      if (!prefersReduced) {
        const rx = 12 - smoothY * 6
        const ry = smoothX * 8
        container.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`
      }

      ctx.clearRect(0, 0, width, height)

      // 1. Dotted India Map (Transparent Background)
      ctx.fillStyle = 'rgba(52, 211, 153, 0.42)'
      for (let i = 0; i < indiaDots.length; i++) {
        const p = indiaDots[i]
        ctx.beginPath()
        ctx.arc(p.x, p.y, 1.7, 0, Math.PI * 2)
        ctx.fill()
      }

      // 2. Delivery Arcs from Chandigarh -> Other States
      const origin = projectLonLat(NODES[0].lon, NODES[0].lat, width, height)
      const ox = origin.x
      const oy = origin.y

      for (const arc of ARCS) {
        const destNode = NODES[arc.to]
        const dest = projectLonLat(destNode.lon, destNode.lat, width, height)
        const dx = dest.x
        const dy = dest.y

        const mx = (ox + dx) / 2
        const dist = Math.hypot(dx - ox, dy - oy)
        const my = (oy + dy) / 2 - Math.min(dist * 0.34, 85)

        // Subtle base curve
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.18)'
        ctx.lineWidth = 1.1
        ctx.beginPath()
        ctx.moveTo(ox, oy)
        ctx.quadraticCurveTo(mx, my, dx, dy)
        ctx.stroke()

        // Animated delivery pulse
        const rawProg = (t * arc.speed + arc.offset) % 1
        const progress = rawProg < 0 ? rawProg + 1 : rawProg
        const tailStart = Math.max(0, progress - 0.24)
        const steps = 16

        ctx.lineCap = 'round'
        for (let s = 0; s < steps; s++) {
          const u0 = tailStart + ((progress - tailStart) * s) / steps
          const u1 = tailStart + ((progress - tailStart) * (s + 1)) / steps
          const px0 = (1 - u0) * (1 - u0) * ox + 2 * (1 - u0) * u0 * mx + u0 * u0 * dx
          const py0 = (1 - u0) * (1 - u0) * oy + 2 * (1 - u0) * u0 * my + u0 * u0 * dy
          const px1 = (1 - u1) * (1 - u1) * ox + 2 * (1 - u1) * u1 * mx + u1 * u1 * dx
          const py1 = (1 - u1) * (1 - u1) * oy + 2 * (1 - u1) * u1 * my + u1 * u1 * dy
          const alpha = ((s + 1) / steps) * 0.95
          ctx.lineWidth = 1.4 + ((s + 1) / steps) * 1.4
          ctx.strokeStyle =
            arc.color === '#22d3ee'
              ? `rgba(34, 211, 238, ${alpha})`
              : `rgba(16, 185, 129, ${alpha})`
          ctx.beginPath()
          ctx.moveTo(px0, py0)
          ctx.lineTo(px1, py1)
          ctx.stroke()
        }

        const hx = (1 - progress) * (1 - progress) * ox + 2 * (1 - progress) * progress * mx + progress * progress * dx
        const hy = (1 - progress) * (1 - progress) * oy + 2 * (1 - progress) * progress * my + progress * progress * dy
        ctx.fillStyle = arc.color
        ctx.beginPath()
        ctx.arc(hx, hy, 2.6, 0, Math.PI * 2)
        ctx.fill()

        if (progress > 0.85) {
          const ripple = (progress - 0.85) / 0.15
          ctx.strokeStyle =
            arc.color === '#22d3ee'
              ? `rgba(34, 211, 238, ${(1 - ripple) * 0.85})`
              : `rgba(16, 185, 129, ${(1 - ripple) * 0.85})`
          ctx.lineWidth = 1.4
          ctx.beginPath()
          ctx.arc(dx, dy, 3 + ripple * 11, 0, Math.PI * 2)
          ctx.stroke()
        }
      }

      // 3. State Nodes & Labels
      for (const node of NODES) {
        const pos = projectLonLat(node.lon, node.lat, width, height)

        if (node.primary) {
          const pulse = (t * 0.75) % 1
          ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - pulse) * 0.75})`
          ctx.lineWidth = 1.6
          ctx.beginPath()
          ctx.arc(pos.x, pos.y, 5 + pulse * 18, 0, Math.PI * 2)
          ctx.stroke()

          ctx.fillStyle = '#34d399'
          ctx.beginPath()
          ctx.arc(pos.x, pos.y, 4.5, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.fillStyle = '#22d3ee'
          ctx.beginPath()
          ctx.arc(pos.x, pos.y, 2.6, 0, Math.PI * 2)
          ctx.fill()

          ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace'
          ctx.fillStyle = 'rgba(226, 232, 240, 0.85)'
          ctx.fillText(node.label, pos.x + 6, pos.y + 3)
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
      container.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full bg-transparent transition-transform duration-150 ease-out will-change-transform ${className}`}
    >
      <canvas ref={canvasRef} className="w-full h-full block bg-transparent" aria-hidden="true" />
      <div
        ref={labelRef}
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-[145%] px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-400/50 text-[10px] font-mono font-bold text-emerald-200 backdrop-blur-sm whitespace-nowrap shadow-lg shadow-emerald-500/20"
      >
        Chandigarh (Origin)
      </div>
    </div>
  )
}
