'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, useMotionValue, useMotionTemplate, animate, useReducedMotion } from 'framer-motion'
import { LucideIcon, ArrowUpRight, ArrowDownRight } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  description?: string
  trend?: {
    value: string
    isPositive?: boolean
    label?: string
  }
  href?: string
  badge?: {
    label: string
    variant?: 'default' | 'warning' | 'success' | 'danger'
  }
  onClick?: () => void
}

function AnimatedStatValue({ value }: { value: string | number }) {
  const prefersReduced = useReducedMotion()
  const rawStr = String(value)
  const match = rawStr.match(/^(\d+(?:\.\d+)?)(.*)$/)
  const numeric = match ? parseFloat(match[1]) : null
  const suffix = match ? match[2] : ''
  const [display, setDisplay] = useState<string>(rawStr)

  useEffect(() => {
    if (prefersReduced || numeric === null || !Number.isFinite(numeric) || numeric === 0) {
      setDisplay(rawStr)
      return
    }
    const isFloat = match?.[1].includes('.')
    const controls = animate(0, numeric, {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        const formatted = isFloat ? latest.toFixed(1) : Math.round(latest).toString()
        setDisplay(`${formatted}${suffix}`)
      }
    })
    return () => controls.stop()
  }, [rawStr, numeric, suffix, prefersReduced])

  return <>{display}</>
}

export function StatCard({
  title,
  value,
  icon: Icon,
  description,
  trend,
  href,
  badge,
  onClick
}: StatCardProps) {
  const prefersReduced = useReducedMotion()
  const mouseX = useMotionValue(-200)
  const mouseY = useMotionValue(-200)
  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(16, 185, 129, 0.13), transparent 72%)`

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  const handleMouseLeave = () => {
    mouseX.set(-200)
    mouseY.set(-200)
  }

  const content = (
    <div
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative h-full overflow-hidden p-4 rounded-xl bg-[#070a0d]/95 border border-white/[0.07] hover:border-emerald-500/40 transition-all duration-200 flex flex-col justify-between shadow-sm ${
        href || onClick ? 'cursor-pointer hover:bg-[#0b1116] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-950/25' : ''
      }`}
    >
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: spotlight }}
        />
      )}
      <div className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent opacity-60 group-hover:via-emerald-400/60 transition-all" />
      <div className="relative z-10 flex items-center justify-between gap-2 mb-2.5">
        <span className="text-[11px] font-medium text-zinc-400 tracking-wide truncate">
          {title}
        </span>
        <div className="w-7 h-7 rounded-lg bg-black/50 border border-white/[0.07] group-hover:border-emerald-500/35 flex items-center justify-center text-zinc-400 group-hover:text-emerald-400 transition-all shrink-0">
          <Icon className="w-3.5 h-3.5" />
        </div>
      </div>

      <div className="relative z-10">
        <div className="flex items-center flex-wrap gap-2">
          <span className="text-2xl font-bold text-prevu-text font-mono tabular-nums tracking-tight leading-none">
            <AnimatedStatValue value={value} />
          </span>
          {badge && (
            <span
              className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md border leading-none ${
                badge.variant === 'warning'
                  ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                  : badge.variant === 'danger'
                  ? 'bg-red-500/10 text-red-400 border-red-500/20'
                  : badge.variant === 'success'
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                  : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
              }`}
            >
              {badge.label}
            </span>
          )}
        </div>

        {(trend || description) && (
          <div className="mt-2 flex items-center gap-1.5 text-[11px] text-prevu-text-muted leading-snug">
            {trend && (
              <span
                className={`inline-flex items-center gap-0.5 font-medium ${
                  trend.isPositive ? 'text-emerald-400' : 'text-red-400'
                }`}
              >
                {trend.isPositive ? (
                  <ArrowUpRight className="w-3 h-3" />
                ) : (
                  <ArrowDownRight className="w-3 h-3" />
                )}
                {trend.value}
              </span>
            )}
            {trend?.label && <span>{trend.label}</span>}
            {description && !trend && <span className="line-clamp-1">{description}</span>}
          </div>
        )}
      </div>
    </div>
  )

  if (href) {
    return <Link href={href} className="block h-full">{content}</Link>
  }

  return content
}
