'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { UserCbtHistoryItem } from '@/lib/cbt/actions'
import SpotlightCard from '@/components/ui/kinetic/SpotlightCard'
import BorderBeam from '@/components/ui/kinetic/BorderBeam'
import DecryptedText from '@/components/ui/kinetic/DecryptedText'

interface DashboardInsightsStripProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  liveResources: any[]
  cbtAttempts: UserCbtHistoryItem[]
  userSem: number
  onSelectPattern?: (pattern: string) => void
  onOpenCbtTab?: () => void
}

export default function DashboardInsightsStrip({
  liveResources,
  cbtAttempts,
  userSem,
  onSelectPattern,
  onOpenCbtTab
}: DashboardInsightsStripProps) {
  // Compute real breakdown from loaded semester resources
  const counts = {
    MST1: 0,
    MST2: 0,
    EST: 0,
    Notes: 0,
    Media: 0
  }

  for (const r of liveResources) {
    const name = String(r?.exam_types?.name || '').toLowerCase()
    const isMedia =
      r?.resource_format === 'youtube' ||
      r?.resource_format === 'gdrive' ||
      String(r?.file_path || '').includes('youtube.com') ||
      String(r?.file_path || '').includes('youtu.be') ||
      String(r?.file_path || '').includes('drive.google.com')

    if (isMedia) counts.Media += 1
    else if (name.includes('mst1') || name.includes('mst 1') || name.includes('ist1')) counts.MST1 += 1
    else if (name.includes('mst2') || name.includes('mst 2') || name.includes('ist2')) counts.MST2 += 1
    else if (name.includes('est') || name.includes('end')) counts.EST += 1
    else counts.Notes += 1
  }

  const series = [
    { key: 'MST1', label: 'MST 1', count: counts.MST1, filter: 'MST1' },
    { key: 'MST2', label: 'MST 2', count: counts.MST2, filter: 'MST2' },
    { key: 'EST', label: 'EST', count: counts.EST, filter: 'EST' },
    { key: 'Notes', label: 'Notes', count: counts.Notes, filter: 'ALL' },
    { key: 'Media', label: 'Video / Drive', count: counts.Media, filter: 'ALL' }
  ]

  const maxCount = Math.max(1, ...series.map((s) => s.count))

  // Compute real CBT average accuracy
  const avgAccuracy =
    cbtAttempts.length > 0
      ? Math.round(
          (cbtAttempts.reduce((acc, a) => acc + (a.percentage || 0), 0) /
            cbtAttempts.length) *
            10
        ) / 10
      : 0

  const circumference = 2 * Math.PI * 30
  const dashOffset = circumference - (Math.min(100, Math.max(0, avgAccuracy)) / 100) * circumference

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 xl:grid-cols-3 gap-4"
    >
      {/* Left (2 cols): Semester Resource Breakdown Bar Chart */}
      <SpotlightCard
        className="xl:col-span-2 rounded-xl"
        spotlightColor="rgba(16, 185, 129, 0.14)"
      >
      <div className="relative h-full overflow-hidden rounded-xl border border-white/[0.08] hover:border-emerald-500/30 bg-black/35 backdrop-blur-xl p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors">
        <BorderBeam duration={12} colorFrom="#10b981" colorTo="#064e3b" borderWidth={1} />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/35 to-transparent" />
        <motion.div
          aria-hidden="true"
          initial={{ x: '-100%' }}
          animate={{ x: '200%' }}
          transition={{ duration: 5.5, repeat: Infinity, repeatDelay: 4.5, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-0 left-0 h-px w-1/3 bg-gradient-to-r from-transparent via-emerald-400/80 to-transparent"
        />

        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-medium text-white">
              <DecryptedText text={`Semester ${userSem} vault breakdown`} speed={26} stepSize={0.85} />
            </h3>
            <p className="text-xs text-zinc-500 mt-0.5">
              Distribution of {liveResources.length} live resources loaded in your workspace
            </p>
          </div>
          <Link
            href={`/browse?sem=${userSem}`}
            className="text-xs text-zinc-400 hover:text-emerald-300 inline-flex items-center gap-1 shrink-0 transition-colors"
          >
            <span>Explore all</span>
            <ArrowRight className="w-3 h-3" strokeWidth={1.6} />
          </Link>
        </div>

        <div className="grid grid-cols-5 gap-3 sm:gap-4 items-end h-[116px] pt-2">
          {series.map((item, idx) => {
            const pct = item.count > 0 ? Math.max(14, Math.round((item.count / maxCount) * 100)) : 4
            const isTop = item.count > 0 && item.count === maxCount
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onSelectPattern?.(item.filter)}
                className="group flex flex-col items-center gap-2 h-full justify-end cursor-pointer focus:outline-none"
                title={`Filter ${item.label} (${item.count})`}
              >
                <motion.span
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 + idx * 0.06 }}
                  className="text-[11px] font-mono tabular-nums text-zinc-400 group-hover:text-emerald-300 transition-colors"
                >
                  {item.count}
                </motion.span>
                <div className="w-full max-w-[44px] h-[68px] rounded-md bg-white/[0.03] border border-white/[0.05] group-hover:border-emerald-500/25 flex items-end overflow-hidden p-0.5 transition-colors">
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    whileHover={{ scaleX: 1.06 }}
                    transition={{ duration: 0.55, delay: 0.1 + idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    style={{ height: `${pct}%`, transformOrigin: 'bottom' }}
                    className={`w-full rounded-[4px] transition-colors ${
                      isTop
                        ? 'bg-emerald-400 shadow-[0_0_16px_-2px_rgba(52,211,153,0.65)] group-hover:bg-emerald-300'
                        : item.count > 0
                          ? 'bg-emerald-500/45 group-hover:bg-emerald-400/80'
                          : 'bg-white/[0.06]'
                    }`}
                  />
                </div>
                <span className="text-[11px] text-zinc-500 group-hover:text-zinc-200 transition-colors truncate max-w-full">
                  {item.label}
                </span>
              </button>
            )
          })}
        </div>
      </div>
      </SpotlightCard>

      {/* Right (1 col): CBT Readiness Gauge */}
      <SpotlightCard className="rounded-xl" spotlightColor="rgba(16, 185, 129, 0.14)">
      <div className="relative h-full overflow-hidden rounded-xl border border-white/[0.08] hover:border-emerald-500/30 bg-black/35 backdrop-blur-xl p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors">
        <BorderBeam duration={14} colorFrom="#34d399" colorTo="#064e3b" borderWidth={1} />
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.35, 0.7, 0.35] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-emerald-500/10 blur-2xl"
        />
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-medium text-white">CBT readiness</h3>
            <p className="text-xs text-zinc-500 mt-0.5">
              {cbtAttempts.length > 0
                ? `${cbtAttempts.length} attempt${cbtAttempts.length > 1 ? 's' : ''} recorded`
                : 'No mocks completed yet'}
            </p>
          </div>
          {cbtAttempts.length > 0 && (
            <button
              type="button"
              onClick={onOpenCbtTab}
              className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
            >
              History
            </button>
          )}
        </div>

        <div className="flex items-center gap-4">
          <div className="relative w-[76px] h-[76px] shrink-0">
            <svg viewBox="0 0 76 76" className="w-full h-full -rotate-90">
              <circle
                cx="38"
                cy="38"
                r="30"
                fill="none"
                stroke="rgba(255,255,255,0.07)"
                strokeWidth="5"
              />
              <motion.circle
                cx="38"
                cy="38"
                r="30"
                fill="none"
                stroke="#10b981"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: dashOffset }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.span
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, delay: 0.25 }}
                className="text-sm font-mono font-semibold tabular-nums text-white"
              >
                {cbtAttempts.length > 0 ? `${Math.round(avgAccuracy)}%` : '—'}
              </motion.span>
            </div>
          </div>

          <div className="min-w-0 space-y-1.5 flex-1">
            {cbtAttempts.length > 0 ? (
              <>
                <div className="text-xs text-zinc-400">Latest mock</div>
                <div className="text-[13px] font-medium text-zinc-100 truncate" title={cbtAttempts[0].subjectName}>
                  {cbtAttempts[0].subjectName}
                </div>
                <div className="text-xs font-mono tabular-nums text-emerald-400">
                  {cbtAttempts[0].score}/{cbtAttempts[0].totalQuestions} ({cbtAttempts[0].percentage}%)
                </div>
              </>
            ) : (
              <>
                <div className="text-xs text-zinc-300 leading-snug">
                  Take a timed mock test to track accuracy across subjects.
                </div>
                <Link
                  href="/cbt"
                  className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 hover:text-emerald-300"
                >
                  <span>Start CBT mock</span>
                  <ArrowRight className="w-3 h-3" strokeWidth={1.6} />
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
      </SpotlightCard>
    </motion.div>
  )
}
