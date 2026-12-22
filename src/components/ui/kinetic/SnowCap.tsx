'use client'

import { useEffect, useRef } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import './SnowCap.css'

export interface SnowCapProps {
  children: ReactNode
  depth?: number
  cover?: number
  buildTime?: number
  overhang?: number
  lumpiness?: number
  variation?: number
  color?: string
  shade?: string
  theme?: 'dark' | 'light'
  flakes?: boolean
  trigger?: 'hover' | 'click' | 'none'
  gravity?: number
  scatter?: number
  reach?: number
  radius?: number
  block?: boolean
  disabled?: boolean
  onClear?: () => void
  className?: string
  style?: CSSProperties
}

interface Flake {
  x: number
  y: number
  speed: number
  sway: number
  phase: number
  size: number
}

interface Piece {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  squash: number
  turn: number
  age: number
  life: number
  dust: boolean
}

const STEP = 2
const SIDE = 48
const RISE = 64
const FALL = 130

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

const smooth = (edge0: number, edge1: number, value: number) => {
  const t = clamp((value - edge0) / Math.max(1e-4, edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}

const hash = (value: number) => {
  const s = Math.sin(value * 127.1 + 311.7) * 43758.5453
  return s - Math.floor(s)
}

const fade = (hex: string, alpha: number) => {
  const raw = hex.trim().replace('#', '')
  const full =
    raw.length === 3
      ? raw
          .split('')
          .map((char) => char + char)
          .join('')
      : raw
  if (!/^[0-9a-f]{6}$/i.test(full)) return `rgba(255, 255, 255, ${alpha})`
  const value = parseInt(full, 16)
  return `rgba(${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}, ${alpha})`
}

const noise = (value: number) => {
  const cell = Math.floor(value)
  const t = value - cell
  const eased = t * t * (3 - 2 * t)
  return hash(cell) * (1 - eased) + hash(cell + 1) * eased
}

export default function SnowCap({
  children,
  depth = 10,
  cover = 1,
  buildTime = 7,
  overhang = 3,
  lumpiness = 0.5,
  variation = 1,
  color = '#ffffff',
  shade,
  theme = 'dark',
  flakes = true,
  trigger = 'hover',
  gravity = 1,
  scatter = 1,
  reach = 26,
  radius,
  block = false,
  disabled = false,
  onClear,
  className = '',
  style,
}: SnowCapProps) {
  const hostRef = useRef<HTMLSpanElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const clearRef = useRef(onClear)
  clearRef.current = onClear

  useEffect(() => {
    const host = hostRef.current
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!host || !canvas || !context) return undefined
    const target = (host.firstElementChild === canvas ? null : host.firstElementChild) ?? host
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    const pale = theme === 'light'
    const tint = shade ?? (pale ? '#b9c7de' : '#a8badb')
    const soft = pale ? 'rgba(46, 68, 118, 0.5)' : 'rgba(0, 0, 0, 0.4)'
    const maxDepth = Math.max(0, depth)

    let width = 0
    let height = 0
    let ratio = 1
    let count = 0
    let heights = new Float32Array(0)
    let full = new Float32Array(0)
    let base = new Float32Array(0)
    let lip = new Float32Array(0)
    let area = 0
    let pieces: Piece[] = []
    let falling: Flake[] = []
    let frame = 0
    let last = 0
    let hovered = false
    let visible = true
    let building = false
    let buildAt = Infinity
    let spawn = 0
    let carry = 0
    let pointerX = 0
    let pointerTime = 0
    let pointerSpeed = 0

    const layout = (keep: number) => {
      const box = target.getBoundingClientRect()
      const hostBox = host.getBoundingClientRect()
      width = Math.max(1, box.width)
      height = Math.max(1, box.height)
      ratio = Math.min(2, window.devicePixelRatio || 1)
      const corner = Math.min(
        radius ?? (parseFloat(getComputedStyle(target).borderTopLeftRadius) || 0),
        width / 2,
        height / 2
      )
      canvas.style.left = `${box.left - hostBox.left - SIDE}px`
      canvas.style.top = `${box.top - hostBox.top - RISE}px`
      canvas.style.width = `${width + SIDE * 2}px`
      canvas.style.height = `${height + RISE + FALL}px`
      canvas.width = Math.round((width + SIDE * 2) * ratio)
      canvas.height = Math.round((height + RISE + FALL) * ratio)
      count = Math.max(2, Math.ceil(width / STEP) + 1)
      heights = new Float32Array(count)
      full = new Float32Array(count)
      base = new Float32Array(count)
      lip = new Float32Array(count)
      area = 0
      const rough = clamp(lumpiness, 0, 1)
      for (let i = 0; i < count; i++) {
        const x = Math.min(width, i * STEP)
        const edge = Math.min(x, width - x)
        const inset = corner - edge
        base[i] = inset > 0 ? corner - Math.sqrt(Math.max(0, corner * corner - inset * inset)) : 0
        const edgeReach = clamp((edge - corner * 0.22) / (corner * 0.5 + 10), 0, 1)
        const taper = Math.sqrt(1 - (1 - edgeReach) * (1 - edgeReach))
        const lumps = noise(x / 62 + variation * 17.3) * 0.6 + noise(x / 24 + variation * 5.1) * 0.4
        const crown = 0.9 + 0.1 * Math.sin((Math.PI * x) / width)
        full[i] = maxDepth * taper * crown * (1 - rough * 0.7 * (1 - lumps))
        lip[i] = Math.max(0, overhang) * taper * Math.pow(noise(x / 17 + variation * 91.7), 1.6)
        heights[i] = full[i] * keep
        area += full[i] * STEP
      }
    }

    const coverage = () => {
      let have = 0
      for (let i = 0; i < count; i++) have += heights[i] * STEP
      return area > 0 ? have / area : 1
    }

    const draw = () => {
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      context.clearRect(0, 0, width + SIDE * 2, height + RISE + FALL)
      context.translate(SIDE, RISE)
      const gradient = context.createLinearGradient(0, -maxDepth, 0, overhang + 2)
      gradient.addColorStop(0, fade(color, pale ? 0.96 : 1))
      gradient.addColorStop(pale ? 0.62 : 0.68, fade(color, pale ? 0.84 : 1))
      gradient.addColorStop(1, fade(color, pale ? 0.1 : 0))
      let i = 0
      while (i < count) {
        while (i < count && heights[i] < 0.12) i++
        const from = i
        while (i < count && heights[i] >= 0.12) i++
        const to = i - 1
        if (to <= from) continue
        const outline = new Path2D()
        const crest = new Path2D()
        outline.moveTo(from * STEP, base[from])
        crest.moveTo(from * STEP, base[from])
        for (let k = from; k <= to; k++) {
          outline.lineTo(k * STEP, base[k] - heights[k])
          crest.lineTo(k * STEP, base[k] - heights[k])
        }
        for (let k = to; k >= from; k--) {
          outline.lineTo(k * STEP, base[k] + lip[k] * clamp(heights[k] / 2.5, 0, 1))
        }
        outline.closePath()
        context.fillStyle = tint
        context.shadowColor = soft
        context.shadowBlur = pale ? 4 : 6
        context.shadowOffsetY = pale ? 0.5 : 2
        context.fill(outline)
        context.shadowColor = 'transparent'
        context.shadowBlur = 0
        context.shadowOffsetY = 0
        context.fillStyle = gradient
        context.fill(outline)
        if (!pale) {
          context.shadowColor = 'rgba(255, 255, 255, 0.5)'
          context.shadowBlur = 2.5
        }
        context.strokeStyle = color
        context.lineWidth = 1.2
        context.lineJoin = 'round'
        context.stroke(crest)
      }
      context.shadowColor = 'transparent'
      context.shadowBlur = 0
      context.shadowOffsetY = 0
      const speck = pale ? tint : color
      context.fillStyle = speck
      falling.forEach((flake) => {
        context.globalAlpha = clamp((flake.y + RISE) / 18, 0, 1) * clamp(1 - (flake.y - 4) / 26, 0, 1) * 0.85
        context.beginPath()
        context.arc(flake.x + Math.sin(flake.phase) * flake.sway, flake.y, flake.size, 0, Math.PI * 2)
        context.fill()
      })
      pieces.forEach((piece) => {
        const alphaFade = clamp(1 - (piece.y - height - FALL * 0.45) / (FALL * 0.5), 0, 1)
        const alpha = piece.dust ? clamp(1 - piece.age / piece.life, 0, 1) * 0.7 : alphaFade
        if (alpha <= 0) return
        context.globalAlpha = alpha
        context.fillStyle = piece.dust ? speck : color
        if (!piece.dust) {
          context.shadowColor = soft
          context.shadowBlur = 3
          context.shadowOffsetY = 1
        }
        context.beginPath()
        context.ellipse(piece.x, piece.y, piece.size, piece.size * piece.squash, piece.turn, 0, Math.PI * 2)
        context.fill()
        context.shadowColor = 'transparent'
        context.shadowBlur = 0
        context.shadowOffsetY = 0
      })
      context.globalAlpha = 1
    }

    const shed = (index: number, origin: number, amount: number, push: number) => {
      const x = index * STEP
      const top = heights[index]
      const away = x === origin ? (Math.random() < 0.5 ? -1 : 1) : Math.sign(x - origin)
      carry += amount * STEP
      while (carry > 0) {
        const size = Math.random() < 0.12 ? 3 + Math.random() * 1.8 : 1.2 + Math.random() * 1.6
        carry -= size * size * Math.PI * 1.15
        pieces.push({
          x: x + (Math.random() - 0.5) * STEP * 2,
          y: base[index] - top + Math.random() * amount,
          vx:
            away * (6 + Math.random() * 34) * scatter + push * (0.5 + Math.random() * 0.5) + (Math.random() - 0.5) * 16,
          vy: -(4 + Math.random() * 36),
          size,
          squash: 0.62 + Math.random() * 0.38,
          turn: Math.random() * Math.PI,
          age: 0,
          life: 3,
          dust: false,
        })
        if (Math.random() < 0.55) {
          pieces.push({
            x: x + (Math.random() - 0.5) * 6,
            y: base[index] - top + Math.random() * amount,
            vx: away * (8 + Math.random() * 46) * scatter + push * 0.4,
            vy: -(6 + Math.random() * 40),
            size: 0.5 + Math.random() * 0.6,
            squash: 1,
            turn: 0,
            age: 0,
            life: 0.7 + Math.random() * 0.9,
            dust: true,
          })
        }
      }
    }

    const tick = (now: number) => {
      const elapsed = clamp((now - last) / 1000, 0, 0.04)
      last = now

      if (!building && !hovered && visible && now >= buildAt) {
        building = true
        buildAt = Infinity
      }
      if (building) {
        const done = coverage()
        if (hovered || !visible) building = false
        else if (done >= 0.985) {
          building = false
          for (let i = 0; i < count; i++) heights[i] = full[i]
        } else {
          if (flakes) {
            spawn += elapsed * clamp(width / 8, 6, 60) * Math.max(0.12, 1 - done)
            while (spawn >= 1) {
              spawn -= 1
              let x = Math.random() * width
              for (let tries = 0; tries < 5; tries++) {
                const index = clamp(Math.round(x / STEP), 0, count - 1)
                if (full[index] - heights[index] > 0.3) break
                x = Math.random() * width
              }
              falling.push({
                x,
                y: -RISE + 2,
                speed: 46 + Math.random() * 40,
                sway: 2 + Math.random() * 5,
                phase: Math.random() * Math.PI * 2,
                size: 0.7 + Math.random() * 0.8,
              })
            }
          }
          const add = (maxDepth * elapsed) / Math.max(0.5, buildTime)
          for (let i = 0; i < count; i++) {
            const room = full[i] - heights[i]
            if (room > 0) heights[i] += Math.min(room, add * (0.4 + 1.2 * noise(i * 0.31 + now * 0.0011)))
          }
        }
      }

      falling = falling.filter((flake) => {
        flake.y += flake.speed * elapsed
        flake.phase += elapsed * 1.6
        const index = clamp(Math.round(flake.x / STEP), 0, count - 1)
        return flake.y < base[index] - heights[index] + (full[index] > 0.5 ? 0 : 30)
      })

      pieces = pieces.filter((piece) => {
        piece.age += elapsed
        const pull = (piece.dust ? 240 : 1250) * gravity
        const drag = piece.dust ? 2.6 : 0.5
        piece.vy += pull * elapsed
        piece.vx *= Math.exp(-drag * elapsed)
        piece.vy *= Math.exp(-drag * elapsed)
        piece.x += piece.vx * elapsed
        piece.y += piece.vy * elapsed
        return piece.dust ? piece.age < piece.life : piece.y < height + FALL
      })

      draw()
      if (building || falling.length || pieces.length || buildAt !== Infinity) {
        frame = requestAnimationFrame(tick)
      } else frame = 0
    }

    const wake = () => {
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    const brush = (clientX: number, push: number) => {
      if (disabled || reduce) return
      const box = target.getBoundingClientRect()
      const x = clamp(clientX - box.left, 0, width)
      const span = Math.max(4, reach)
      const from = Math.max(0, Math.floor((x - span) / STEP))
      const to = Math.min(count - 1, Math.ceil((x + span) / STEP))
      let moved = false
      for (let i = from; i <= to; i++) {
        const stay = full[i] * smooth(0.45, 1, Math.abs(i * STEP - x) / span)
        const amount = heights[i] - stay
        if (amount < 0.15) continue
        shed(i, x, amount, push)
        heights[i] = stay
        moved = true
      }
      if (!moved) return
      building = false
      if (coverage() < 0.02) clearRef.current?.()
      wake()
    }

    const rest = (delay: number) => {
      if (reduce || disabled) return
      buildAt = performance.now() + delay
      wake()
    }

    const follow = (event: PointerEvent) => {
      const gap = event.timeStamp - pointerTime
      const speed = gap > 0 && gap < 120 ? ((event.clientX - pointerX) / gap) * 1000 : 0
      pointerSpeed = pointerSpeed * 0.4 + speed * 0.6
      pointerX = event.clientX
      pointerTime = event.timeStamp
    }

    const onEnter = (event: PointerEvent) => {
      hovered = true
      buildAt = Infinity
      pointerSpeed = 0
      pointerX = event.clientX
      pointerTime = event.timeStamp
      if (trigger === 'hover') brush(event.clientX, 0)
    }
    const onMove = (event: PointerEvent) => {
      follow(event)
      if (trigger !== 'hover') return
      if (event.pointerType === 'mouse' || event.buttons) brush(event.clientX, clamp(pointerSpeed * 0.22, -150, 150))
    }
    const onLeave = () => {
      hovered = false
      if (coverage() < 0.985) rest(900)
    }
    const onDown = (event: PointerEvent) => {
      if (trigger !== 'none') brush(event.clientX, 0)
      if (event.pointerType !== 'mouse') {
        hovered = false
        rest(1600)
      }
    }

    layout(clamp(cover, 0, 1))
    draw()
    if (cover < 1) rest(400)

    const resizer = new ResizeObserver(() => {
      const kept = coverage()
      layout(kept)
      draw()
    })
    resizer.observe(target)
    const watcher = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting
      if (visible && coverage() < 0.985 && !hovered) rest(300)
    })
    watcher.observe(target)
    host.addEventListener('pointerenter', onEnter)
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)
    host.addEventListener('pointerdown', onDown)

    return () => {
      cancelAnimationFrame(frame)
      resizer.disconnect()
      watcher.disconnect()
      host.removeEventListener('pointerenter', onEnter)
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      host.removeEventListener('pointerdown', onDown)
    }
  }, [
    depth,
    cover,
    buildTime,
    overhang,
    lumpiness,
    variation,
    color,
    shade,
    theme,
    flakes,
    trigger,
    gravity,
    scatter,
    reach,
    radius,
    disabled,
  ])

  return (
    <span ref={hostRef} className={`snow-cap${block ? ' snow-cap--block' : ''} ${className}`.trim()} style={style}>
      {children}
      <canvas ref={canvasRef} className="snow-cap__canvas" aria-hidden="true" />
    </span>
  )
}
