'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export interface SemesterBarDatum {
  label: string
  value: number
  sublabel?: string
  href?: string
}

interface AdminSemesterChartProps {
  data: SemesterBarDatum[]
  accentFrom?: string
  accentTo?: string
}

/**
 * Animated zero-dependency bar chart for Admin Studio.
 * Uses pure existing counts — zero extra DB queries.
 */
export function AdminSemesterChart({
  data,
  accentFrom = '#064e3b',
  accentTo = '#10b981',
}: AdminSemesterChartProps) {
  const maxVal = Math.max(1, ...data.map(d => d.value))
  const total = data.reduce((sum, d) => sum + d.value, 0)

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5 items-end pt-4">
        {data.map((item, idx) => {
          const pct = item.value > 0 ? Math.max(10, Math.round((item.value / maxVal) * 100)) : 4
          const share = total > 0 ? Math.round((item.value / total) * 100) : 0
          const isZero = item.value === 0

          const inner = (
            <div
              className="group relative flex flex-col items-center gap-2 cursor-pointer"
              title={`${item.label}: ${item.value} papers (${share}%)${item.href ? ' — click to filter' : ''}`}
            >
              {/* Value Tooltip / Readout */}
              <span
                className={`font-mono text-xs font-bold tabular-nums transition-colors ${
                  isZero
                    ? 'text-zinc-600'
                    : 'text-white group-hover:text-emerald-300'
                }`}
              >
                {item.value}
              </span>

              {/* Bar Track */}
              <div className="relative h-28 w-full max-w-[44px] rounded-xl bg-white/[0.03] border border-white/[0.07] group-hover:border-emerald-500/45 overflow-hidden flex items-end p-1 transition-colors">
                <motion.div
                  initial={{ height: '0%' }}
                  animate={{ height: `${pct}%` }}
                  transition={{
                    type: 'spring',
                    stiffness: 120,
                    damping: 20,
                    delay: idx * 0.045,
                  }}
                  className="w-full rounded-lg transition-all duration-200 group-hover:brightness-115"
                  style={{
                    background: isZero
                      ? 'rgba(255,255,255,0.06)'
                      : `linear-gradient(180deg, ${accentTo} 0%, ${accentFrom} 100%)`,
                    boxShadow: isZero ? 'none' : '0 0 18px -6px rgba(16, 185, 129, 0.55)',
                  }}
                />
              </div>

              {/* Semester Label + Share */}
              <div className="text-center leading-tight">
                <div className="text-[10px] font-mono font-semibold uppercase text-zinc-300 group-hover:text-emerald-300 transition-colors">
                  {item.label}
                </div>
                <div className="text-[9px] font-mono text-zinc-500">
                  {item.sublabel ?? `${share}%`}
                </div>
              </div>
            </div>
          )

          return item.href ? (
            <Link key={item.label} href={item.href} className="block">
              {inner}
            </Link>
          ) : (
            <React.Fragment key={item.label}>{inner}</React.Fragment>
          )
        })}
      </div>

      {/* Summary Footer Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/[0.06] text-[11px] font-mono text-zinc-400">
        <span>
          Total distributed: <strong className="text-white">{total}</strong> papers
        </span>
        <span className="inline-flex items-center gap-1.5 text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Peak: {data.reduce((best, cur) => (cur.value > best.value ? cur : best), data[0] ?? { label: '—', value: 0 }).label}
        </span>
      </div>
    </div>
  )
}
