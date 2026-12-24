'use client'

import React from 'react'
import {
  Zap,
  Trophy,
  Clock,
  ArrowRight,
  RotateCcw,
  ExternalLink
} from 'lucide-react'
import Link from 'next/link'
import { UserCbtHistoryItem } from '@/lib/cbt/actions'

interface StudentCbtHistoryTabProps {
  attempts: UserCbtHistoryItem[]
}

function formatDuration(seconds: number): string {
  if (!seconds || seconds <= 0) return '0s'
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  if (mins === 0) return `${secs}s`
  return `${mins}m ${secs}s`
}

function formatRelativeTime(dateStr?: string): string {
  if (!dateStr) return 'Recently'
  try {
    const diffMs = Date.now() - new Date(dateStr).getTime()
    const diffHours = Math.floor(diffMs / 3600000)
    if (diffHours < 1) return 'Just now'
    if (diffHours < 24) return `${diffHours}h ago`
    const diffDays = Math.floor(diffHours / 24)
    return `${diffDays}d ago`
  } catch {
    return 'Recently'
  }
}

export default function StudentCbtHistoryTab({ attempts = [] }: StudentCbtHistoryTabProps) {
  const totalAttempts = attempts.length
  const avgPercentage = totalAttempts > 0
    ? Math.round((attempts.reduce((sum, a) => sum + a.percentage, 0) / totalAttempts) * 10) / 10
    : 0
  const totalQuestionsSolved = attempts.reduce((sum, a) => sum + (a.score || 0), 0)
  const totalQuestionsAttempted = attempts.reduce((sum, a) => sum + (a.totalQuestions || 0), 0)

  if (totalAttempts === 0) {
    return (
      <div className="py-16 px-6 rounded-xl bg-[#080c0a] border border-dashed border-white/[0.1] text-center space-y-4">
        <div className="w-11 h-11 rounded-xl bg-[#0d1210] border border-white/[0.08] flex items-center justify-center mx-auto text-emerald-400">
          <Zap className="w-5 h-5" strokeWidth={1.6} />
        </div>

        <div className="space-y-1.5 max-w-md mx-auto">
          <h3 className="text-sm font-semibold text-white">
            No CBT mock attempts yet
          </h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Practice timed Chandigarh University CBT mock exams with instant scoring and campus leaderboard rankings.
          </p>
        </div>

        <Link
          href="/cbt"
          className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#041109] text-xs font-semibold transition-colors"
        >
          <span>Open CBT Arena</span>
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      {/* Unified 4-Column Metric Ledger */}
      <div className="grid grid-cols-2 sm:grid-cols-4 rounded-xl border border-white/[0.08] bg-black/35 backdrop-blur-xl divide-y sm:divide-y-0 sm:divide-x divide-white/[0.07] overflow-hidden">
        <div className="px-4 py-3.5">
          <div className="text-xs text-zinc-400">Mocks taken</div>
          <div className="mt-1.5 text-2xl font-medium font-mono tabular-nums text-white leading-none">
            {totalAttempts}
          </div>
          <div className="mt-1.5 text-[11px] text-zinc-500">CU test suites</div>
        </div>

        <div className="px-4 py-3.5 border-l border-white/[0.06] sm:border-l-0">
          <div className="text-xs text-zinc-400">Avg accuracy</div>
          <div className="mt-1.5 text-2xl font-medium font-mono tabular-nums text-emerald-400 leading-none">
            {avgPercentage}%
          </div>
          <div className="mt-1.5 text-[11px] text-zinc-500">All attempts</div>
        </div>

        <div className="px-4 py-3.5">
          <div className="text-xs text-zinc-400">Correct answers</div>
          <div className="mt-1.5 text-2xl font-medium font-mono tabular-nums text-white leading-none">
            {totalQuestionsSolved}
            <span className="text-xs font-normal text-zinc-500 ml-1">/ {totalQuestionsAttempted}</span>
          </div>
          <div className="mt-1.5 text-[11px] text-zinc-500">Verified MCQs</div>
        </div>

        <Link
          href="/cbt#cbt-leaderboard-section"
          className="px-4 py-3.5 border-l border-white/[0.06] sm:border-l-0 hover:bg-white/[0.025] transition-colors flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between text-xs text-zinc-400 group-hover:text-zinc-200 transition-colors">
            <span>Leaderboard</span>
            <Trophy className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400 transition-colors" strokeWidth={1.6} />
          </div>
          <div className="mt-1.5 text-sm font-medium text-emerald-400 flex items-center gap-1">
            <span>Campus rankings</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" strokeWidth={1.6} />
          </div>
          <div className="mt-1.5 text-[11px] text-zinc-500">Compare with peers</div>
        </Link>
      </div>

      {/* Attempts List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-0.5">
          <span className="text-sm font-semibold text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-zinc-500" strokeWidth={1.6} />
            <span>Mock test history</span>
          </span>
          <Link
            href="/cbt"
            className="text-xs text-zinc-400 hover:text-emerald-300 flex items-center gap-1 transition-colors"
          >
            <span>Explore all suites</span>
            <ExternalLink className="w-3 h-3" strokeWidth={1.6} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {attempts.map((attempt) => {
            const isMaster = attempt.percentage >= 85
            const isProficient = attempt.percentage >= 70 && attempt.percentage < 85
            const isPassing = attempt.percentage >= 50 && attempt.percentage < 70

            let badgeClass = 'bg-red-500/10 text-red-300 border-red-500/20'
            let badgeText = 'Needs revision'
            if (isMaster) {
              badgeClass = 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25'
              badgeText = 'Mastery'
            } else if (isProficient) {
              badgeClass = 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
              badgeText = 'Proficient'
            } else if (isPassing) {
              badgeClass = 'bg-white/[0.05] text-zinc-300 border-white/[0.1]'
              badgeText = 'Passing'
            }

            return (
              <div
                key={attempt.id || `${attempt.subjectCode}-${attempt.updatedAt}`}
                className="p-4 rounded-xl bg-black/35 backdrop-blur-xl border border-white/[0.08] hover:border-emerald-500/35 transition-colors flex flex-col justify-between gap-4 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-emerald-400">
                      {attempt.subjectCode}
                    </span>

                    <span className={`px-2 py-0.5 rounded-md text-[11px] font-medium border ${badgeClass}`}>
                      {badgeText}
                    </span>
                  </div>

                  <h4 className="font-medium text-sm text-zinc-100 group-hover:text-white transition-colors leading-snug line-clamp-1">
                    {attempt.subjectName}
                  </h4>

                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between text-xs font-mono tabular-nums">
                      <div>
                        <span className="text-lg font-medium text-white">{attempt.percentage}%</span>
                        <span className="text-[11px] text-zinc-500 ml-1.5">
                          ({attempt.score}/{attempt.totalQuestions})
                        </span>
                      </div>
                      <div className="text-[11px] text-zinc-400">
                        {formatDuration(attempt.timeSpentSeconds)} · {attempt.attemptsCount}x
                      </div>
                    </div>

                    <div className="h-1 rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                        style={{ width: `${Math.min(100, Math.max(3, attempt.percentage))}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-3 text-xs">
                  <span className="text-[11px] font-mono text-zinc-500">
                    {formatRelativeTime(attempt.updatedAt)}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <Link
                      href={`/cbt?subject=${encodeURIComponent(attempt.subjectCode)}`}
                      className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/15 text-emerald-300 text-xs font-medium border border-emerald-500/20 transition-colors"
                    >
                      <RotateCcw className="w-3 h-3" strokeWidth={1.6} />
                      <span>Retake</span>
                    </Link>

                    <Link
                      href="/cbt#cbt-leaderboard-section"
                      title="View campus standings"
                      aria-label="View campus standings"
                      className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-[#0d1210] border border-white/[0.08] hover:border-emerald-500/30 text-zinc-400 hover:text-emerald-300 transition-colors"
                    >
                      <Trophy className="w-3.5 h-3.5" strokeWidth={1.6} />
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
