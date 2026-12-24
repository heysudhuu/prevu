'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import {
  Zap,
  Clock,
  RotateCcw,
  ArrowRight,
  ExternalLink,
  GraduationCap,
  ShieldCheck
} from 'lucide-react'
import { UserCbtHistoryItem } from '@/lib/cbt/actions'
import AuroraShader from '@/components/ui/kinetic/AuroraShader'
import BorderBeam from '@/components/ui/kinetic/BorderBeam'
import SpotlightCard from '@/components/ui/kinetic/SpotlightCard'
import DecryptedText from '@/components/ui/kinetic/DecryptedText'

interface ProfileCbtTranscriptProps {
  attempts: UserCbtHistoryItem[]
}

function AnimatedStatValue({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(value)
  const mv = useMotionValue(0)
  const spring = useSpring(mv, { stiffness: 90, damping: 20 })
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value)
      return
    }
    mv.set(value)
  }, [value, mv, prefersReduced])

  useEffect(() => {
    if (prefersReduced) return
    return spring.on('change', (v) => setDisplay(Math.round(v * 10) / 10))
  }, [spring, prefersReduced])

  return (
    <span className="tabular-nums">
      {Number.isInteger(value) ? Math.round(display) : display.toFixed(1)}
      {suffix}
    </span>
  )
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

function getPerformanceBadge(percentage: number) {
  if (percentage >= 90) {
    return { label: 'Outstanding (O)', bg: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35', bar: 'bg-emerald-400' }
  } else if (percentage >= 75) {
    return { label: 'Distinction (A+)', bg: 'bg-emerald-500/12 text-emerald-300 border-emerald-500/25', bar: 'bg-emerald-400' }
  } else if (percentage >= 60) {
    return { label: 'First Class (A)', bg: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20', bar: 'bg-emerald-500' }
  } else if (percentage >= 40) {
    return { label: 'Passed (B)', bg: 'bg-white/[0.05] text-zinc-300 border-white/[0.1]', bar: 'bg-emerald-600/80' }
  }
  return { label: 'Needs Practice (F)', bg: 'bg-red-500/10 text-red-300 border-red-500/20', bar: 'bg-red-400/80' }
}

const gridStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } }
}

const cardItem = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }
  }
}

export default function ProfileCbtTranscript({ attempts = [] }: ProfileCbtTranscriptProps) {
  const totalAttempts = attempts.length
  const bestPercentage = totalAttempts > 0
    ? Math.max(...attempts.map(a => a.percentage))
    : 0
  const avgPercentage = totalAttempts > 0
    ? Math.round((attempts.reduce((sum, a) => sum + a.percentage, 0) / totalAttempts) * 10) / 10
    : 0
  const totalCorrect = attempts.reduce((sum, a) => sum + (a.score || 0), 0)
  const totalAttemptedQuestions = attempts.reduce((sum, a) => sum + (a.totalQuestions || 0), 0)

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-4"
    >
      {/* SECTION HEADER */}
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-black/35 backdrop-blur-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl opacity-45">
          <AuroraShader opacity={0.35} speed={0.7} />
        </div>
        <BorderBeam duration={12} colorFrom="#10b981" colorTo="#064e3b" borderWidth={1.1} />
        <motion.div
          aria-hidden="true"
          initial={{ x: '-100%' }}
          animate={{ x: '200%' }}
          transition={{ duration: 5, repeat: Infinity, repeatDelay: 3.5, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-0 left-0 h-px w-1/3 bg-gradient-to-r from-transparent via-emerald-300 to-transparent"
        />

        <div className="relative z-10 flex items-start sm:items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-500/12 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0">
            <ShieldCheck className="w-5 h-5" strokeWidth={1.6} />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-base sm:text-lg font-semibold text-white tracking-tight">
                <DecryptedText text="CBT Examination Transcript" speed={26} stepSize={0.7} />
              </h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-500/25 font-medium">
                Digital record
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Verified record of your computer-based mock exams, pacing speed, and mastery.
            </p>
          </div>
        </div>

        <Link
          href="/cbt"
          className="relative z-10 self-start sm:self-auto shrink-0 inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[#238636] hover:bg-[#2ea043] text-white text-xs font-semibold transition-colors"
        >
          <span>Open CBT Arena</span>
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
        </Link>
      </div>

      {totalAttempts === 0 ? (
        <div className="py-14 px-6 rounded-xl bg-black/30 backdrop-blur-xl border border-dashed border-white/[0.12] text-center space-y-4">
          <div className="w-11 h-11 rounded-xl bg-[#0c1410] border border-white/[0.08] flex items-center justify-center mx-auto text-emerald-400">
            <GraduationCap className="w-5 h-5" strokeWidth={1.6} />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h3 className="text-sm font-semibold text-white">No CBT mock attempts recorded yet</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Take mock exams in the CBT Arena to record your scores, completion speed, and rankings here.
            </p>
          </div>
          <Link
            href="/cbt"
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#238636] hover:bg-[#2ea043] text-white text-xs font-semibold transition-colors"
          >
            <Zap className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Start first mock</span>
          </Link>
        </div>
      ) : (
        <>
          {/* UNIFIED 4-COLUMN METRIC LEDGER */}
          <div className="grid grid-cols-2 sm:grid-cols-4 rounded-xl border border-white/[0.08] bg-black/35 backdrop-blur-xl divide-y sm:divide-y-0 sm:divide-x divide-white/[0.07] overflow-hidden">
            <div className="px-4 py-3.5">
              <div className="text-xs text-zinc-400">Tests taken</div>
              <div className="mt-1.5 text-2xl font-medium font-mono text-white leading-none">
                <AnimatedStatValue value={totalAttempts} />
              </div>
              <div className="mt-1.5 text-[11px] text-zinc-500">Official exam suites</div>
            </div>

            <div className="px-4 py-3.5 border-l border-white/[0.06] sm:border-l-0">
              <div className="text-xs text-zinc-400">Best score</div>
              <div className="mt-1.5 text-2xl font-medium font-mono text-emerald-400 leading-none">
                <AnimatedStatValue value={bestPercentage} suffix="%" />
              </div>
              <div className="mt-1.5 text-[11px] text-zinc-500">Peak mock accuracy</div>
            </div>

            <div className="px-4 py-3.5">
              <div className="text-xs text-zinc-400">Avg accuracy</div>
              <div className="mt-1.5 text-2xl font-medium font-mono text-white leading-none">
                <AnimatedStatValue value={avgPercentage} suffix="%" />
              </div>
              <div className="mt-1.5 text-[11px] text-zinc-500">Across all subjects</div>
            </div>

            <div className="px-4 py-3.5 border-l border-white/[0.06] sm:border-l-0">
              <div className="text-xs text-zinc-400">MCQs solved</div>
              <div className="mt-1.5 text-2xl font-medium font-mono text-emerald-300 leading-none">
                <AnimatedStatValue value={totalCorrect} />
                <span className="text-xs text-zinc-500 font-normal ml-1">/ {totalAttemptedQuestions}</span>
              </div>
              <div className="mt-1.5 text-[11px] text-zinc-500">Verified answers</div>
            </div>
          </div>

          {/* TRANSCRIPT CARDS */}
          <motion.div
            variants={gridStagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-20px' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {attempts.map((attempt) => {
              const badge = getPerformanceBadge(attempt.percentage)
              return (
                <motion.div
                  key={attempt.id || attempt.subjectCode}
                  variants={cardItem}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="h-full"
                >
                  <SpotlightCard className="h-full rounded-xl" spotlightColor="rgba(16, 185, 129, 0.12)">
                    <div className="p-4 sm:p-5 h-full rounded-xl bg-black/35 backdrop-blur-xl border border-white/[0.08] hover:border-emerald-500/35 transition-colors flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span className="text-[11px] font-mono font-medium text-emerald-400">
                            {attempt.subjectCode}
                          </span>
                          <span className={`text-[11px] font-medium px-2 py-0.5 rounded-md border ${badge.bg}`}>
                            {badge.label}
                          </span>
                        </div>

                        <h3 className="text-sm sm:text-[15px] font-medium text-zinc-100 tracking-tight leading-snug">
                          {attempt.subjectName}
                        </h3>

                        {/* Animated Accuracy Progress Bar */}
                        <div className="mt-3 h-1 rounded-full bg-white/[0.06] overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full ${badge.bar}`}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${Math.min(100, Math.max(3, attempt.percentage))}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                          />
                        </div>

                        {/* METRICS ROW */}
                        <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-white/[0.06]">
                          <div>
                            <div className="text-[11px] text-zinc-500">Score</div>
                            <div className="text-sm font-medium font-mono tabular-nums text-white mt-0.5">
                              {attempt.score}
                              <span className="text-xs text-zinc-500 font-normal ml-0.5">/{attempt.totalQuestions}</span>
                            </div>
                            <div className="text-[11px] font-mono text-emerald-400">
                              {attempt.percentage}%
                            </div>
                          </div>

                          <div>
                            <div className="text-[11px] text-zinc-500">Pacing</div>
                            <div className="text-sm font-medium font-mono tabular-nums text-zinc-200 mt-0.5 flex items-center gap-1">
                              <Clock className="w-3 h-3 text-emerald-400/80" strokeWidth={1.6} />
                              <span>{formatDuration(attempt.timeSpentSeconds)}</span>
                            </div>
                            <div className="text-[11px] text-zinc-500">
                              {formatRelativeTime(attempt.updatedAt)}
                            </div>
                          </div>

                          <div>
                            <div className="text-[11px] text-zinc-500">Attempts</div>
                            <div className="text-sm font-medium font-mono tabular-nums text-zinc-200 mt-0.5">
                              {attempt.attemptsCount || 1}x
                            </div>
                            <div className="text-[11px] text-zinc-500">
                              Mock runs
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* ACTION BUTTONS */}
                      <div className="pt-2 border-t border-white/[0.05] flex items-center justify-between gap-2">
                        <Link
                          href={`/cbt/exam?subject=${encodeURIComponent(attempt.subjectCode)}`}
                          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/15 border border-emerald-500/20 text-emerald-300 text-xs font-medium transition-colors"
                        >
                          <RotateCcw className="w-3 h-3" strokeWidth={1.6} />
                          <span>Retake</span>
                        </Link>

                        <Link
                          href="/cbt#leaderboard"
                          className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg text-xs text-zinc-400 hover:text-emerald-300 transition-colors"
                        >
                          <span>Leaderboard</span>
                          <ExternalLink className="w-3 h-3" strokeWidth={1.6} />
                        </Link>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              )
            })}
          </motion.div>
        </>
      )}
    </motion.section>
  )
}
