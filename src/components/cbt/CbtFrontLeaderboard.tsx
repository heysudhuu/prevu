'use client'

import React, { useState, useTransition, useEffect, useMemo } from 'react'
import { motion, AnimatePresence, animate } from 'framer-motion'
import { CbtLeaderboardEntry, CbtSubject } from '@/lib/cbt/types'
import { CBT_SUBJECTS } from '@/lib/cbt/cbtRegistry'
import {
  Trophy,
  Crown,
  Clock,
  RefreshCw,
  Play,
  Award,
  Sparkles,
  History,
  X,
  Zap,
  Search,
  ChevronDown,
  ChevronUp,
  Target,
  Users,
  Gauge
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import SnowCap from '@/components/ui/kinetic/SnowCap'
import { CollaboratorBadge } from '@/components/ui/CollaboratorBadge'
import { getCbtLeaderboard } from '@/lib/cbt/actions'
import { calculateArenaScore } from '@/lib/cbt/ranking'

interface CbtFrontLeaderboardProps {
  initialLeaderboards: Record<string, CbtLeaderboardEntry[]>
  onSelectSubjectExam?: (subject: CbtSubject) => void
  externalSelectedSubjectCode?: string | null
}

function AnimatedPercent({ value }: { value: number }) {
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest * 10) / 10)
    })
    return () => controls.stop()
  }, [value])

  return <>{Number.isInteger(value) ? Math.round(display) : display.toFixed(1)}%</>
}

function formatDuration(seconds: number): string {
  if (!seconds || seconds <= 0) return '0s'
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  if (mins === 0) return `${secs}s`
  return `${mins}m ${secs}s`
}

function formatPace(seconds: number, totalQuestions: number): string {
  if (!seconds || seconds <= 0 || !totalQuestions) return '—'
  return `${(seconds / Math.max(1, totalQuestions)).toFixed(1)}s/Q`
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

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase()
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase()
}

export default function CbtFrontLeaderboard({
  initialLeaderboards,
  onSelectSubjectExam,
  externalSelectedSubjectCode
}: CbtFrontLeaderboardProps) {
  const [leaderboards, setLeaderboards] = useState<Record<string, CbtLeaderboardEntry[]>>(initialLeaderboards)

  const readySubjects = useMemo(() => CBT_SUBJECTS.filter(s => s.isReady), [])

  const [selectedSubjectCode, setSelectedSubjectCode] = useState<string>(() => {
    const withData = readySubjects.find(
      s => (initialLeaderboards[s.code] || initialLeaderboards[s.code.toUpperCase()] || []).length > 0
    )
    return withData?.code || readySubjects[0]?.code || 'ACP-101'
  })

  const [subjectQuery, setSubjectQuery] = useState<string>('')
  const [scholarSearch, setScholarSearch] = useState<string>('')
  const [showAllRows, setShowAllRows] = useState<boolean>(false)
  const [selectedHistoryEntry, setSelectedHistoryEntry] = useState<CbtLeaderboardEntry | null>(null)
  const [isRefreshing, startTransition] = useTransition()

  useEffect(() => {
    if (externalSelectedSubjectCode && readySubjects.some(s => s.code === externalSelectedSubjectCode)) {
      setSelectedSubjectCode(externalSelectedSubjectCode)
      setShowAllRows(false)
      setScholarSearch('')
    }
  }, [externalSelectedSubjectCode, readySubjects])

  const handleSelectSubject = (code: string) => {
    setSelectedSubjectCode(code)
    setShowAllRows(false)
    setScholarSearch('')
  }

  // Sort: subjects with ranked scholars first (descending count), then alphabetical
  const subjectsWithEntries = useMemo(() => {
    return readySubjects
      .map(subj => {
        const entries = leaderboards[subj.code] || leaderboards[subj.code.toUpperCase()] || []
        return {
          subject: subj,
          entries,
          leader: entries[0] || null
        }
      })
      .sort((a, b) => {
        if (b.entries.length !== a.entries.length) return b.entries.length - a.entries.length
        return a.subject.code.localeCompare(b.subject.code)
      })
  }, [readySubjects, leaderboards])

  const filteredSubjects = useMemo(() => {
    const q = subjectQuery.trim().toLowerCase()
    if (!q) return subjectsWithEntries
    return subjectsWithEntries.filter(
      ({ subject }) =>
        subject.code.toLowerCase().includes(q) ||
        subject.name.toLowerCase().includes(q)
    )
  }, [subjectsWithEntries, subjectQuery])

  const activeLeadingSubjects = useMemo(
    () => subjectsWithEntries.filter(s => s.leader !== null),
    [subjectsWithEntries]
  )

  const currentSubjectObj = readySubjects.find(s => s.code === selectedSubjectCode) || readySubjects[0]
  const currentLeaderboard = leaderboards[selectedSubjectCode] || leaderboards[selectedSubjectCode?.toUpperCase()] || []

  const firstPlace = currentLeaderboard[0] || null
  const secondPlace = currentLeaderboard[1] || null
  const thirdPlace = currentLeaderboard[2] || null

  // Compact telemetry for selected subject
  const subjectStats = useMemo(() => {
    if (currentLeaderboard.length === 0) {
      return { ranked: 0, avgAccuracy: 0, topScore: 0 }
    }
    const avg =
      currentLeaderboard.reduce((acc, e) => acc + e.percentage, 0) / currentLeaderboard.length
    const topPts = firstPlace ? firstPlace.arenaScore ?? calculateArenaScore(firstPlace) : 0
    return {
      ranked: currentLeaderboard.length,
      avgAccuracy: Math.round(avg * 10) / 10,
      topScore: topPts
    }
  }, [currentLeaderboard, firstPlace])

  const filteredLeaderboard = useMemo(() => {
    const query = scholarSearch.trim().toLowerCase()
    if (!query) return currentLeaderboard
    return currentLeaderboard.filter(
      e =>
        e.userName.toLowerCase().includes(query) ||
        e.username.toLowerCase().includes(query)
    )
  }, [currentLeaderboard, scholarSearch])

  const visibleRows = useMemo(() => {
    if (showAllRows || scholarSearch.trim()) return filteredLeaderboard
    return filteredLeaderboard.slice(0, 10)
  }, [filteredLeaderboard, showAllRows, scholarSearch])

  const handleRefresh = (subjectCode: string) => {
    startTransition(async () => {
      try {
        const updated = await getCbtLeaderboard(subjectCode)
        setLeaderboards(prev => ({
          ...prev,
          [subjectCode]: updated
        }))
      } catch (err) {
        console.warn('Failed to refresh leaderboard:', err)
      }
    })
  }

  return (
    <section id="cbt-leaderboard-section" className="space-y-5 scroll-mt-24">
      {/* ========================================================================= */}
      {/* TOP BAR: CLEAN HEADER + REFRESH */}
      {/* ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Subject Leaderboard
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
              </span>
              {activeLeadingSubjects.length} active
            </span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-xl">
            Ranked by accuracy and finish speed. Select a subject to inspect top scorers or click any attempt count for history.
          </p>
        </div>

        <button
          type="button"
          disabled={isRefreshing}
          onClick={() => handleRefresh(selectedSubjectCode)}
          className="inline-flex items-center gap-2 self-start sm:self-auto h-9 px-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.09] text-xs font-semibold text-zinc-200 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-emerald-400' : 'text-zinc-400'}`} />
          <span>{isRefreshing ? 'Refreshing' : 'Refresh'}</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* MODERN 2-COLUMN SPLIT: SUBJECT RAIL (LEFT) + STANDINGS BOARD (RIGHT) */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT RAIL — SUBJECT SWITCHER */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 rounded-2xl bg-[#0b0f14]/90 border border-white/[0.08] overflow-hidden">
          <div className="p-3 border-b border-white/[0.07] space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-semibold text-zinc-200 flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 text-amber-400" />
                Subjects
              </span>
              <span className="text-[11px] font-mono text-zinc-500">
                {readySubjects.length}
              </span>
            </div>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={subjectQuery}
                onChange={(e) => setSubjectQuery(e.target.value)}
                placeholder="Filter subject..."
                className="w-full h-8 pl-8 pr-7 rounded-lg bg-black/40 border border-white/[0.08] text-xs text-white placeholder:text-zinc-500 focus:border-emerald-500/60 focus:outline-none"
              />
              {subjectQuery && (
                <button
                  type="button"
                  onClick={() => setSubjectQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* Mobile Horizontal Chips / Desktop Vertical Rail */}
          <div className="flex lg:flex-col gap-1.5 lg:gap-0.5 p-2 lg:max-h-[580px] overflow-x-auto lg:overflow-y-auto scrollbar-none">
            {filteredSubjects.map(({ subject, entries, leader }) => {
              const isSelected = selectedSubjectCode === subject.code
              return (
                <button
                  key={subject.code}
                  type="button"
                  onClick={() => handleSelectSubject(subject.code)}
                  className={`group shrink-0 lg:w-full text-left px-3 py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-between gap-2.5 border ${
                    isSelected
                      ? 'bg-emerald-500/12 border-emerald-500/40 text-white'
                      : 'bg-transparent border-transparent text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`font-mono text-xs font-bold ${
                          isSelected ? 'text-emerald-400' : 'text-zinc-200'
                        }`}
                      >
                        {subject.code}
                      </span>
                      {leader && (
                        <span className="hidden lg:inline text-[10px] font-mono text-emerald-400/90">
                          {leader.percentage}%
                        </span>
                      )}
                    </div>
                    <div className="hidden lg:block text-[11px] text-zinc-500 truncate mt-0.5 group-hover:text-zinc-400">
                      {subject.name}
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-mono font-semibold ${
                      entries.length > 0
                        ? isSelected
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-white/[0.06] text-zinc-300'
                        : 'bg-white/[0.03] text-zinc-600'
                    }`}
                  >
                    {entries.length}
                  </span>
                </button>
              )
            })}
            {filteredSubjects.length === 0 && (
              <p className="text-xs text-zinc-500 px-2 py-4 text-center w-full">
                No matching subject.
              </p>
            )}
          </div>
        </aside>

        {/* RIGHT BOARD — SELECTED SUBJECT STANDINGS */}
        <div className="lg:col-span-9 rounded-2xl bg-[#0b0f14]/90 border border-white/[0.08] overflow-hidden">
          {/* Subject Title + Telemetry + Actions */}
          <div className="p-5 sm:p-6 border-b border-white/[0.07] space-y-4">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-md bg-emerald-500/12 border border-emerald-500/30 px-2 py-0.5 font-mono font-bold text-emerald-300">
                    {currentSubjectObj.code}
                  </span>
                  <span className="text-zinc-400">{currentSubjectObj.categoryLabel}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                  {currentSubjectObj.name}
                </h3>
              </div>

              {currentSubjectObj.isReady && onSelectSubjectExam && (
                <Button
                  size="sm"
                  onClick={() => onSelectSubjectExam(currentSubjectObj)}
                  className="h-9 px-4 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/30 rounded-xl flex items-center gap-1.5 cursor-pointer shrink-0 self-start"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Take {currentSubjectObj.code} Test</span>
                </Button>
              )}
            </div>

            {/* Inline Telemetry + Search Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                <div className="flex items-center gap-1.5 text-zinc-400">
                  <Users className="w-3.5 h-3.5 text-zinc-500" />
                  <span className="font-mono font-semibold text-white">{subjectStats.ranked}</span>
                  <span>ranked</span>
                </div>
                <div className="flex items-center gap-1.5 text-zinc-400">
                  <Gauge className="w-3.5 h-3.5 text-zinc-500" />
                  <span className="font-mono font-semibold text-white">
                    {subjectStats.ranked > 0 ? `${subjectStats.avgAccuracy}%` : '—'}
                  </span>
                  <span>avg accuracy</span>
                </div>
                <div className="flex items-center gap-1.5 text-zinc-400">
                  <Target className="w-3.5 h-3.5 text-amber-400/80" />
                  <span className="font-mono font-semibold text-amber-300">
                    {subjectStats.topScore > 0 ? `${subjectStats.topScore} pts` : '—'}
                  </span>
                  <span>to beat</span>
                </div>
              </div>

              {currentLeaderboard.length > 0 && (
                <div className="relative w-full sm:w-56">
                  <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={scholarSearch}
                    onChange={(e) => setScholarSearch(e.target.value)}
                    placeholder="Find student or @username"
                    className="w-full h-9 pl-8 pr-7 rounded-xl bg-black/40 border border-white/[0.08] text-xs text-white placeholder:text-zinc-500 focus:border-emerald-500/60 focus:outline-none"
                  />
                  {scholarSearch && (
                    <button
                      type="button"
                      onClick={() => setScholarSearch('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedSubjectCode}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              {/* STEPPED ARCHITECTURAL PODIUM */}
              {firstPlace && !scholarSearch.trim() && (
                <div className="px-5 sm:px-6 pt-6 pb-5 border-b border-white/[0.07] bg-gradient-to-b from-white/[0.015] to-transparent">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                    {/* #2 Silver */}
                    {secondPlace ? (
                      <button
                        type="button"
                        onClick={() => setSelectedHistoryEntry(secondPlace)}
                        className="order-2 sm:order-1 text-left p-4 rounded-2xl bg-gradient-to-b from-slate-300/[0.08] to-white/[0.02] border border-slate-300/20 hover:border-slate-300/40 transition-colors cursor-pointer flex flex-col justify-between gap-3 sm:min-h-[158px]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1 rounded-md bg-slate-200/90 px-2 py-0.5 text-[11px] font-black text-slate-950">
                            #2
                          </span>
                          <span className="text-[11px] font-medium text-slate-300/80">Runner-up</span>
                        </div>
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-9 h-9 rounded-full bg-slate-300/15 border border-slate-300/30 flex items-center justify-center text-xs font-bold text-slate-100 shrink-0">
                            {getInitials(secondPlace.userName)}
                          </div>
                          <div className="min-w-0">
                            <div className="font-bold text-white text-sm truncate flex items-center gap-1">
                              <span className="truncate">{secondPlace.userName}</span>
                              {secondPlace.cuVerified && <CollaboratorBadge karma={20} size="sm" showKarma={false} />}
                            </div>
                            <div className="text-[11px] font-mono text-zinc-400 truncate">@{secondPlace.username}</div>
                          </div>
                        </div>
                        <div className="flex items-baseline justify-between pt-2 border-t border-white/[0.07] font-mono">
                          <div>
                            <span className="text-xl font-black text-slate-100">
                              <AnimatedPercent value={secondPlace.percentage} />
                            </span>
                            <span className="text-[10px] text-zinc-500 ml-1">
                              {secondPlace.score}/{secondPlace.totalQuestions}
                            </span>
                          </div>
                          <span className="text-[11px] text-zinc-400">
                            {formatDuration(secondPlace.timeSpentSeconds)}
                          </span>
                        </div>
                      </button>
                    ) : (
                      <div className="hidden sm:block sm:order-1" />
                    )}

                    {/* #1 Gold Champion */}
                    <SnowCap block depth={8} overhang={2} radius={16} buildTime={7} className="order-1 sm:order-2">
                    <button
                      type="button"
                      onClick={() => setSelectedHistoryEntry(firstPlace)}
                      className="w-full text-left relative overflow-hidden p-5 rounded-2xl bg-gradient-to-b from-amber-400/[0.14] via-amber-500/[0.04] to-transparent border border-amber-400/45 hover:border-amber-300/70 transition-colors cursor-pointer flex flex-col justify-between gap-4 sm:min-h-[192px] shadow-[0_12px_40px_-20px_rgba(251,191,36,0.45)]"
                    >
                      <div
                        aria-hidden="true"
                        className="motion-safe:animate-gold-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-amber-200/[0.10] to-transparent"
                      />
                      <div className="relative flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 rounded-md bg-gradient-to-r from-amber-400 to-yellow-300 px-2.5 py-0.5 text-xs font-black text-black shadow-sm">
                          <Crown className="w-3 h-3 fill-current" />
                          #1
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300">
                          <Sparkles className="w-3 h-3" />
                          {firstPlace.arenaScore ?? calculateArenaScore(firstPlace)} pts
                        </span>
                      </div>
                      <div className="relative flex items-center gap-3 min-w-0">
                        <div className="w-11 h-11 rounded-full bg-amber-400/20 border border-amber-400/50 flex items-center justify-center text-sm font-black text-amber-200 shrink-0">
                          {getInitials(firstPlace.userName)}
                        </div>
                        <div className="min-w-0">
                          <div className="font-extrabold text-white text-base truncate flex items-center gap-1.5">
                            <span className="truncate">{firstPlace.userName}</span>
                            {firstPlace.cuVerified && <CollaboratorBadge karma={30} size="sm" showKarma={false} />}
                          </div>
                          <div className="text-xs font-mono text-amber-200/70 truncate">@{firstPlace.username}</div>
                        </div>
                      </div>
                      <div className="relative flex items-baseline justify-between pt-2.5 border-t border-amber-400/20 font-mono">
                        <div>
                          <span className="text-3xl font-black text-emerald-400">
                            <AnimatedPercent value={firstPlace.percentage} />
                          </span>
                          <span className="text-[11px] text-zinc-400 ml-1.5">
                            {firstPlace.score}/{firstPlace.totalQuestions}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-zinc-200">
                          <Clock className="w-3 h-3 text-amber-400" />
                          {formatDuration(firstPlace.timeSpentSeconds)}
                        </span>
                      </div>
                    </button>
                    </SnowCap>

                    {/* #3 Bronze */}
                    {thirdPlace ? (
                      <button
                        type="button"
                        onClick={() => setSelectedHistoryEntry(thirdPlace)}
                        className="order-3 sm:order-3 text-left p-4 rounded-2xl bg-gradient-to-b from-amber-700/[0.12] to-white/[0.02] border border-amber-600/25 hover:border-amber-500/45 transition-colors cursor-pointer flex flex-col justify-between gap-3 sm:min-h-[146px]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1 rounded-md bg-amber-600/90 px-2 py-0.5 text-[11px] font-black text-white">
                            #3
                          </span>
                          <span className="text-[11px] font-medium text-amber-400/80">3rd place</span>
                        </div>
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-9 h-9 rounded-full bg-amber-600/15 border border-amber-500/30 flex items-center justify-center text-xs font-bold text-amber-200 shrink-0">
                            {getInitials(thirdPlace.userName)}
                          </div>
                          <div className="min-w-0">
                            <div className="font-bold text-white text-sm truncate flex items-center gap-1">
                              <span className="truncate">{thirdPlace.userName}</span>
                              {thirdPlace.cuVerified && <CollaboratorBadge karma={15} size="sm" showKarma={false} />}
                            </div>
                            <div className="text-[11px] font-mono text-zinc-400 truncate">@{thirdPlace.username}</div>
                          </div>
                        </div>
                        <div className="flex items-baseline justify-between pt-2 border-t border-white/[0.07] font-mono">
                          <div>
                            <span className="text-xl font-black text-amber-300">
                              <AnimatedPercent value={thirdPlace.percentage} />
                            </span>
                            <span className="text-[10px] text-zinc-500 ml-1">
                              {thirdPlace.score}/{thirdPlace.totalQuestions}
                            </span>
                          </div>
                          <span className="text-[11px] text-zinc-400">
                            {formatDuration(thirdPlace.timeSpentSeconds)}
                          </span>
                        </div>
                      </button>
                    ) : (
                      <div className="hidden sm:block sm:order-3" />
                    )}
                  </div>
                </div>
              )}

              {/* STANDINGS TABLE */}
              {filteredLeaderboard.length > 0 ? (
                <div>
                  {/* Mobile Cards */}
                  <div className="md:hidden divide-y divide-white/[0.06]">
                    {visibleRows.map((entry) => {
                      const globalRank =
                        currentLeaderboard.findIndex(
                          e => e.userId === entry.userId && e.subjectCode === entry.subjectCode
                        ) + 1
                      const rank = globalRank > 0 ? globalRank : 1
                      return (
                        <button
                          key={`m-${entry.userId}-${entry.subjectCode}-${rank}`}
                          type="button"
                          onClick={() => setSelectedHistoryEntry(entry)}
                          className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-white/[0.03] transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <span
                              className={`w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-mono font-bold shrink-0 ${
                                rank === 1
                                  ? 'bg-amber-400 text-black'
                                  : rank === 2
                                    ? 'bg-slate-200 text-slate-950'
                                    : rank === 3
                                      ? 'bg-amber-600 text-white'
                                      : 'bg-white/[0.05] text-zinc-400'
                              }`}
                            >
                              {rank}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="text-sm font-semibold text-white truncate flex items-center gap-1">
                                <span className="truncate">{entry.userName}</span>
                                {entry.cuVerified && <CollaboratorBadge karma={25} size="sm" showKarma={false} />}
                              </div>
                              <div className="text-[11px] font-mono text-zinc-500 truncate">
                                @{entry.username} · {formatDuration(entry.timeSpentSeconds)} · {entry.attemptsCount}x
                              </div>
                            </div>
                          </div>
                          <div className="text-right font-mono shrink-0">
                            <div
                              className={`text-sm font-bold ${
                                entry.percentage >= 80
                                  ? 'text-emerald-400'
                                  : entry.percentage >= 60
                                    ? 'text-cyan-400'
                                    : 'text-amber-400'
                              }`}
                            >
                              {entry.percentage}%
                            </div>
                            <div className="text-[10px] text-zinc-500">
                              {entry.score}/{entry.totalQuestions}
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>

                  {/* Desktop Hairline Table */}
                  <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="text-[11px] font-medium text-zinc-500 border-b border-white/[0.07]">
                        <tr>
                          <th className="py-3 pl-6 pr-3 w-16 font-medium">Rank</th>
                          <th className="py-3 px-3 font-medium">Scholar</th>
                          <th className="py-3 px-3 font-medium text-right">Score</th>
                          <th className="py-3 px-3 font-medium w-44">Accuracy</th>
                          <th className="py-3 px-3 font-medium text-right">Time &amp; pace</th>
                          <th className="py-3 pl-3 pr-6 font-medium text-right">Attempts</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.05]">
                        {visibleRows.map((entry) => {
                          const globalRank =
                            currentLeaderboard.findIndex(
                              e => e.userId === entry.userId && e.subjectCode === entry.subjectCode
                            ) + 1
                          const rank = globalRank > 0 ? globalRank : 1
                          const isTop = rank === 1

                          return (
                            <tr
                              key={`${entry.userId}-${entry.subjectCode}-${rank}`}
                              onClick={() => setSelectedHistoryEntry(entry)}
                              className={`group cursor-pointer transition-colors hover:bg-white/[0.03] ${
                                isTop ? 'bg-amber-400/[0.025]' : ''
                              }`}
                            >
                              <td className="py-3.5 pl-6 pr-3 font-mono font-bold">
                                <span
                                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs ${
                                    rank === 1
                                      ? 'bg-amber-400 text-black'
                                      : rank === 2
                                        ? 'bg-slate-200 text-slate-950'
                                        : rank === 3
                                          ? 'bg-amber-600 text-white'
                                          : 'text-zinc-500 bg-white/[0.04]'
                                  }`}
                                >
                                  {rank}
                                </span>
                              </td>

                              <td className="py-3.5 px-3">
                                <div className="flex items-center gap-3 min-w-0">
                                  <div className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-[11px] font-bold text-zinc-200 shrink-0">
                                    {getInitials(entry.userName)}
                                  </div>
                                  <div className="min-w-0">
                                    <div className="font-semibold text-white flex items-center gap-1.5 text-sm truncate group-hover:text-emerald-300 transition-colors">
                                      <span className="truncate">{entry.userName}</span>
                                      {entry.cuVerified && <CollaboratorBadge karma={25} size="sm" showKarma={false} />}
                                    </div>
                                    <div className="text-[11px] font-mono text-zinc-500 truncate">
                                      @{entry.username}
                                    </div>
                                  </div>
                                </div>
                              </td>

                              <td className="py-3.5 px-3 text-right font-mono tabular-nums">
                                <span className="font-bold text-white">{entry.score}</span>
                                <span className="text-zinc-500"> / {entry.totalQuestions}</span>
                              </td>

                              <td className="py-3.5 px-3">
                                <div className="space-y-1.5">
                                  <div className="flex items-center justify-between font-mono text-[11px] tabular-nums">
                                    <span
                                      className={`font-bold ${
                                        entry.percentage >= 80
                                          ? 'text-emerald-400'
                                          : entry.percentage >= 60
                                            ? 'text-cyan-400'
                                            : 'text-amber-400'
                                      }`}
                                    >
                                      {entry.percentage}%
                                    </span>
                                    <span className="text-[10px] font-sans text-zinc-500">
                                      {entry.percentage >= 80
                                        ? 'Distinction'
                                        : entry.percentage >= 60
                                          ? 'Cleared'
                                          : 'Practice'}
                                    </span>
                                  </div>
                                  <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                                    <div
                                      style={{ width: `${Math.min(100, entry.percentage)}%` }}
                                      className={`h-full rounded-full ${
                                        entry.percentage >= 80
                                          ? 'bg-emerald-400'
                                          : entry.percentage >= 60
                                            ? 'bg-cyan-400'
                                            : 'bg-amber-400'
                                      }`}
                                    />
                                  </div>
                                </div>
                              </td>

                              <td className="py-3.5 px-3 text-right font-mono tabular-nums">
                                <div className="text-xs font-semibold text-zinc-200">
                                  {formatDuration(entry.timeSpentSeconds)}
                                </div>
                                <div className="text-[10px] text-zinc-500">
                                  {formatPace(entry.timeSpentSeconds, entry.totalQuestions)}
                                </div>
                              </td>

                              <td className="py-3.5 pl-3 pr-6 text-right font-mono">
                                <span className="inline-flex items-center gap-1 rounded-lg bg-white/[0.04] group-hover:bg-emerald-500/15 border border-white/[0.07] group-hover:border-emerald-500/30 px-2.5 py-1 text-[11px] text-zinc-300 group-hover:text-emerald-300 transition-colors">
                                  <History className="w-3 h-3" />
                                  {entry.attemptsCount} {entry.attemptsCount === 1 ? 'try' : 'tries'}
                                </span>
                                <div className="text-[10px] text-zinc-500 mt-1">
                                  {formatRelativeTime(entry.updatedAt)}
                                </div>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>

                  {filteredLeaderboard.length > 10 && !scholarSearch.trim() && (
                    <div className="p-4 border-t border-white/[0.06] flex justify-center">
                      <button
                        type="button"
                        onClick={() => setShowAllRows(prev => !prev)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-semibold text-zinc-300 hover:text-white transition-colors cursor-pointer"
                      >
                        {showAllRows ? (
                          <>
                            <ChevronUp className="w-3.5 h-3.5" />
                            <span>Show top 10</span>
                          </>
                        ) : (
                          <>
                            <ChevronDown className="w-3.5 h-3.5" />
                            <span>Show all {filteredLeaderboard.length} scholars</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              ) : currentLeaderboard.length > 0 ? (
                <div className="p-10 text-center space-y-2">
                  <p className="text-sm font-semibold text-white">No matching student found</p>
                  <p className="text-xs text-zinc-500">Try a different name or clear the search field.</p>
                </div>
              ) : (
                <div className="p-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400 mx-auto">
                    <Award className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-base font-bold text-white">
                      No rankings for {currentSubjectObj.code} yet
                    </h4>
                    <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                      Complete the first mock test in {currentSubjectObj.code} to claim #1 on the board.
                    </p>
                  </div>
                  {currentSubjectObj.isReady && onSelectSubjectExam && (
                    <Button
                      size="sm"
                      onClick={() => onSelectSubjectExam(currentSubjectObj)}
                      className="h-9 px-5 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl cursor-pointer"
                    >
                      Take mock test &amp; claim #1
                    </Button>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ATTEMPT HISTORY MODAL */}
      <AnimatePresence>
        {selectedHistoryEntry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedHistoryEntry(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-[#0d1117] border border-white/[0.1] shadow-2xl overflow-hidden"
            >
              <div className="p-5 border-b border-white/[0.08] flex items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-sm font-bold text-emerald-300 shrink-0">
                    {getInitials(selectedHistoryEntry.userName)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-white truncate flex items-center gap-1.5">
                      <span>{selectedHistoryEntry.userName}</span>
                      {selectedHistoryEntry.cuVerified && <CollaboratorBadge karma={25} size="sm" showKarma={false} />}
                    </h3>
                    <p className="text-xs font-mono text-zinc-400">
                      @{selectedHistoryEntry.username} · {selectedHistoryEntry.subjectCode} · {selectedHistoryEntry.attemptsCount}{' '}
                      {selectedHistoryEntry.attemptsCount === 1 ? 'attempt' : 'attempts'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedHistoryEntry(null)}
                  className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 space-y-4 max-h-[65vh] overflow-y-auto">
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.07] text-center">
                    <div className="text-[11px] text-zinc-400">Arena score</div>
                    <div className="text-lg font-black text-amber-400 font-mono mt-0.5 flex items-center justify-center gap-1">
                      <Zap className="w-3.5 h-3.5" />
                      {selectedHistoryEntry.arenaScore ?? calculateArenaScore(selectedHistoryEntry)}
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.07] text-center">
                    <div className="text-[11px] text-zinc-400">Best score</div>
                    <div className="text-lg font-black text-white font-mono mt-0.5">
                      {selectedHistoryEntry.score}/{selectedHistoryEntry.totalQuestions}
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.07] text-center">
                    <div className="text-[11px] text-zinc-400">Pace</div>
                    <div className="text-lg font-black text-cyan-400 font-mono mt-0.5">
                      {formatPace(selectedHistoryEntry.timeSpentSeconds, selectedHistoryEntry.totalQuestions)}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-medium text-zinc-400">Recorded attempts</div>
                  {(selectedHistoryEntry.history && selectedHistoryEntry.history.length > 0
                    ? selectedHistoryEntry.history
                    : [
                        {
                          score: selectedHistoryEntry.score,
                          totalQuestions: selectedHistoryEntry.totalQuestions,
                          percentage: selectedHistoryEntry.percentage,
                          timeSpentSeconds: selectedHistoryEntry.timeSpentSeconds,
                          arenaScore: selectedHistoryEntry.arenaScore ?? calculateArenaScore(selectedHistoryEntry),
                          attemptedAt: selectedHistoryEntry.updatedAt
                        }
                      ]
                  ).map((rec, i, arr) => {
                    const recArena = rec.arenaScore ?? calculateArenaScore(rec)
                    const bestArena = Math.max(...arr.map(r => r.arenaScore ?? calculateArenaScore(r)))
                    const isBest = recArena === bestArena
                    return (
                      <div
                        key={i}
                        className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 ${
                          isBest ? 'bg-amber-400/[0.08] border-amber-400/35' : 'bg-white/[0.025] border-white/[0.07]'
                        }`}
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-mono text-zinc-400 px-1.5 py-0.5 rounded bg-white/[0.05]">
                              #{arr.length - i}
                            </span>
                            <span className="text-xs font-bold text-white font-mono">
                              {rec.score} / {rec.totalQuestions}
                            </span>
                            <span
                              className={`text-xs font-mono font-bold ${
                                rec.percentage >= 80
                                  ? 'text-emerald-400'
                                  : rec.percentage >= 60
                                    ? 'text-cyan-400'
                                    : 'text-amber-400'
                              }`}
                            >
                              {rec.percentage}%
                            </span>
                            {isBest && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-400/20 text-amber-300 border border-amber-400/30">
                                Personal best
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] font-mono text-zinc-500">
                            {formatDuration(rec.timeSpentSeconds)} · {formatPace(rec.timeSpentSeconds, rec.totalQuestions)} · {formatRelativeTime(rec.attemptedAt)}
                          </div>
                        </div>
                        <div className="text-right font-mono shrink-0">
                          <div className="text-xs font-bold text-amber-300">{recArena} pts</div>
                        </div>
                      </div>
                    )
                  })}
                  {(() => {
                    const loggedCount = selectedHistoryEntry.history?.length || 1
                    if (selectedHistoryEntry.attemptsCount > loggedCount) {
                      return (
                        <p className="text-[11px] text-zinc-500 leading-relaxed pt-1">
                          Showing {loggedCount === 1 ? 'current personal best' : `${loggedCount} recorded attempts`} out of {selectedHistoryEntry.attemptsCount} total attempts.
                        </p>
                      )
                    }
                    return null
                  })()}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
