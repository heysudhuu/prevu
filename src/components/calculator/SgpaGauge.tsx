'use client'

import { motion, useReducedMotion } from 'framer-motion'

export interface SgpaGaugeProps {
  /** Value on a 0–10 scale */
  value: number
  /** Label shown inside the gauge below the number */
  label?: string
  /** Optional target marker (0–10) */
  target?: number
  /** Outer diameter in px */
  size?: number
}

/**
 * Animated radial SVG gauge for live SGPA / CGPA feedback.
 * Color shifts smoothly by standing: emerald (8.5+), cyan (7.0+), amber (<7.0).
 */
export default function SgpaGauge({
  value,
  label = '/ 10.00',
  target = 8.5,
  size = 148,
}: SgpaGaugeProps) {
  const prefersReduced = useReducedMotion()
  const clamped = Math.max(0, Math.min(10, Number.isFinite(value) ? value : 0))
  const ratio = clamped / 10

  const strokeWidth = 10
  const radius = (size - strokeWidth * 2) / 2
  const circumference = 2 * Math.PI * radius
  // 240-degree sweep arc (open at bottom)
  const arcFraction = 240 / 360
  const arcLength = circumference * arcFraction
  const targetOffset = arcLength * (1 - ratio)

  const color =
    clamped >= 8.5 ? '#10b981' : clamped >= 7.0 ? '#38bdf8' : '#f59e0b'
  const glow =
    clamped >= 8.5
      ? 'rgba(16, 185, 129, 0.45)'
      : clamped >= 7.0
      ? 'rgba(56, 189, 248, 0.4)'
      : 'rgba(245, 158, 11, 0.35)'

  const standing =
    clamped >= 9
      ? 'Outstanding'
      : clamped >= 8.5
      ? 'Dean’s Track'
      : clamped >= 7.5
      ? 'Distinction'
      : clamped >= 6
      ? 'Good Standing'
      : clamped > 0
      ? 'Needs Boost'
      : 'Enter Data'

  const center = size / 2
  const targetAngleDeg = 150 + (Math.max(0, Math.min(10, target)) / 10) * 240
  const targetRad = (targetAngleDeg * Math.PI) / 180
  const markerX = center + radius * Math.cos(targetRad)
  const markerY = center + radius * Math.sin(targetRad)

  return (
    <div className="relative mx-auto flex items-center justify-center" style={{ width: size, height: size * 0.88 }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="overflow-visible"
        aria-label={`${clamped.toFixed(2)} out of 10`}
      >
        <defs>
          <filter id={`sgpa-glow-${label.replace(/\W/g, '')}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background Track */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`${arcLength} ${circumference}`}
          transform={`rotate(150 ${center} ${center})`}
        />

        {/* Animated Value Arc */}
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`${arcLength} ${circumference}`}
          initial={prefersReduced ? { strokeDashoffset: targetOffset } : { strokeDashoffset: arcLength }}
          animate={{ strokeDashoffset: targetOffset }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { type: 'spring', stiffness: 90, damping: 18 }
          }
          transform={`rotate(150 ${center} ${center})`}
          style={{ filter: `drop-shadow(0 0 8px ${glow})` }}
        />

        {/* Target Marker Dot */}
        {target > 0 && target <= 10 ? (
          <circle
            cx={markerX}
            cy={markerY}
            r={3.5}
            fill="#ffffff"
            stroke="#07070b"
            strokeWidth={1.5}
          >
            <title>Target: {target.toFixed(2)}</title>
          </circle>
        ) : null}
      </svg>

      {/* Center Readout */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-1">
        <span className="text-3xl font-black tracking-tight text-white font-mono leading-none">
          {clamped.toFixed(2)}
        </span>
        <span className="mt-1 text-[10px] font-mono text-zinc-400">
          {label}
        </span>
        <span
          className="mt-1.5 rounded-full border px-2 py-0.5 text-[9.5px] font-mono font-bold uppercase tracking-wider"
          style={{
            color,
            borderColor: `${color}45`,
            backgroundColor: `${color}15`,
          }}
        >
          {standing}
        </span>
      </div>
    </div>
  )
}
