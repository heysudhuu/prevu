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
  ChevronUp
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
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
      duration: 0.75,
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

export default function CbtFrontLeaderboard({
  initialLeaderboards,
  onSelectSubjectExam,
  externalSelectedSubjectCode
}: CbtFrontLeaderboardProps) {
  const [leaderboards, setLeaderboards] = useState<Record<string, CbtLeaderboardEntry[]>>(initialLeaderboards)

  const readySubjects = useMemo(() => CBT_SUBJECTS.filter(s => s.isReady), [])

  // Default to first subject that actually has leaderboard entries, or fallback to first ready subject
  const [selectedSubjectCode, setSelectedSubjectCode] = useState<string>(() => {
    const withData = readySubjects.find(
      s => (initialLeaderboards[s.code] || initialLeaderboards[s.code.toUpperCase()] || []).length > 0
    )
    return withData?.code || readySubjects[0]?.code || 'ACP-101'
  })

  const [scholarSearch, setScholarSearch] = useState<string>('')
  const [showAllRows, setShowAllRows] = useState<boolean>(false)
  const [selectedHistoryEntry, setSelectedHistoryEntry] = useState<CbtLeaderboardEntry | null>(null)
  const [isRefreshing, startTransition] = useTransition()

  // Sync when user clicks a specific subject leaderboard link from a card above
  useEffect(() => {
    if (externalSelectedSubjectCode && readySubjects.some(s => s.code === externalSelectedSubjectCode)) {
      setSelectedSubjectCode(externalSelectedSubjectCode)
      setShowAllRows(false)
      setScholarSearch('')
    }
  }, [externalSelectedSubjectCode, readySubjects])

  // Reset row expansion and search when changing subjects
  const handleSelectSubject = (code: string) => {
    setSelectedSubjectCode(code)
    setShowAllRows(false)
    setScholarSearch('')
  }

  // Subjects ordered: those with active ranked entries first, then alphabetical
  const subjectsWithEntries = useMemo(() => {
    return readySubjects.map(subj => {
      const entries = leaderboards[subj.code] || leaderboards[subj.code.toUpperCase()] || []
      return {
        subject: subj,
        entries,
        leader: entries[0] || null
      }
    })
  }, [readySubjects, leaderboards])

  const activeLeadingSubjects = useMemo(
    () => subjectsWithEntries.filter(s => s.leader !== null),
    [subjectsWithEntries]
  )

  const currentSubjectObj = readySubjects.find(s => s.code === selectedSubjectCode) || readySubjects[0]
  const currentLeaderboard = leaderboards[selectedSubjectCode] || leaderboards[selectedSubjectCode?.toUpperCase()] || []

  // Top 3 Podium entries
  const firstPlace = currentLeaderboard[0] || null
  const secondPlace = currentLeaderboard[1] || null
  const thirdPlace = currentLeaderboard[2] || null

  // Filtered table rows by scholar name or @username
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
    <section id="cbt-leaderboard-section" className="space-y-6 scroll-mt-24">
      {/* ========================================================================= */}
      {/* SECTION HEADER */}
      {/* ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/25">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>Campus Toppers &amp; Rankings</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2.5">
            <span>Subject Leaderboard</span>
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-prevu-text-muted max-w-2xl">
            Rankings score both how accurately and how quickly you finish. Pick any subject below to see top scorers or click a student&apos;s attempt count to view all their tries.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isRefreshing}
          onClick={() => handleRefresh(selectedSubjectCode)}
          className="h-9 px-4 text-xs font-bold border-prevu-surface-light bg-prevu-surface/80 text-prevu-text-muted hover:text-white hover:border-amber-500/40 rounded-xl cursor-pointer self-start sm:self-auto shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 mr-2 ${isRefreshing ? 'animate-spin text-cyan-400' : 'text-amber-400'}`} />
          <span>{isRefreshing ? 'Refreshing...' : 'Refresh'}</span>
        </Button>
      </div>

      {/* ========================================================================= */}
      {/* COMPACT CHAMPIONS STRIP (Horizontally Scrollable Chips) */}
      {/* ========================================================================= */}
      {activeLeadingSubjects.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-prevu-text-muted px-0.5">
            <span className="flex items-center gap-1.5 font-semibold text-amber-300/90">
              <Crown className="w-3.5 h-3.5 text-amber-400" />
              Current #1 Rank Holders ({activeLeadingSubjects.length} Active)
            </span>
            <span className="hidden sm:inline text-prevu-text-muted">Click any chip to view its full table</span>
          </div>

          <div className="flex items-center gap-2.5 overflow-x-auto pb-1.5 scrollbar-none">
            {activeLeadingSubjects.map(({ subject, leader, entries }) => {
              if (!leader) return null
              const isSelected = selectedSubjectCode === subject.code

              return (
                <button
                  key={`leader-${subject.code}`}
                  type="button"
                  onClick={() => handleSelectSubject(subject.code)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl border text-left transition-all cursor-pointer shrink-0 ${
                    isSelected
                      ? 'bg-amber-500/15 border-amber-400/60 ring-1 ring-amber-400/30 shadow-md'
                      : 'bg-prevu-surface/80 border-prevu-surface-light hover:border-amber-500/40'
                  }`}
                >
                  <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-300 text-black font-black flex items-center justify-center text-xs shrink-0">
                    🥇
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono">
                      <span className="text-cyan-400 font-bold">{subject.code}</span>
                      <span className="text-prevu-text-muted">•</span>
                      <span className="text-prevu-text-muted">{entries.length} ranked</span>
                    </div>
                    <div className="text-xs font-bold text-white flex items-center gap-1.5 truncate max-w-[170px]">
                      <span className="truncate">{leader.userName}</span>
                      <span className="text-emerald-400 font-mono">{leader.percentage}%</span>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MAIN LEADERBOARD CONTAINER */}
      {/* ========================================================================= */}
      <div className="p-5 sm:p-7 rounded-3xl bg-prevu-surface/90 border border-prevu-surface-light shadow-2xl backdrop-blur-2xl space-y-6">
        {/* Clean Subject Selector + Challenge Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-prevu-surface-light/80">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1 min-w-0">
            <div className="w-full sm:w-80 shrink-0">
              <label htmlFor="leaderboard-subject-select" className="sr-only">
                Select CBT Subject Leaderboard
              </label>
              <select
                id="leaderboard-subject-select"
                value={selectedSubjectCode}
                onChange={(e) => handleSelectSubject(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-prevu-bg border border-prevu-surface-light hover:border-cyan-400/50 focus:border-cyan-400 focus:outline-none text-xs sm:text-sm font-semibold text-white cursor-pointer"
              >
                {subjectsWithEntries.map(({ subject, entries }) => (
                  <option key={subject.code} value={subject.code}>
                    {subject.code} — {subject.name} ({entries.length} {entries.length === 1 ? 'scholar' : 'scholars'})
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <div className="text-[11px] font-mono text-cyan-400 font-bold">
                {currentSubjectObj.code} • {currentSubjectObj.categoryLabel}
              </div>
              <div className="text-sm font-bold text-white truncate">
                {currentSubjectObj.name}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {currentLeaderboard.length > 0 && (
              <div className="relative w-full sm:w-52">
                <Search className="w-3.5 h-3.5 text-prevu-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={scholarSearch}
                  onChange={(e) => setScholarSearch(e.target.value)}
                  placeholder="Find student or @uid..."
                  className="w-full h-9 pl-8 pr-7 rounded-xl bg-prevu-bg border border-prevu-surface-light text-xs text-white placeholder:text-prevu-text-muted/60 focus:border-prevu-accent focus:outline-none"
                />
                {scholarSearch && (
                  <button
                    type="button"
                    onClick={() => setScholarSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-prevu-text-muted hover:text-white cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            )}

            {currentSubjectObj.isReady && onSelectSubjectExam && (
              <Button
                size="sm"
                onClick={() => onSelectSubjectExam(currentSubjectObj)}
                className="h-9 px-4 text-xs font-bold bg-prevu-accent text-white hover:bg-prevu-accent-hover shadow-md shadow-prevu-accent/25 rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Take {currentSubjectObj.code} Test</span>
              </Button>
            )}
          </div>
        </div>

        {/* STEPPED PODIUM + RANKINGS TABLE */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedSubjectCode}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            {/* TRUE STEPPED OLYMPIC PODIUM (#1 Full-Width on Mobile, #2/#3 Side-by-Side; #2 | #1 | #3 on Desktop) */}
            {firstPlace && !scholarSearch.trim() && (
              <div className="grid grid-cols-2 sm:grid-cols-3 items-end gap-2.5 sm:gap-4 pt-2">
                {/* #2 SILVER */}
                {secondPlace ? (
                  <div className="order-2 sm:order-1 p-3 sm:p-5 rounded-2xl bg-gradient-to-b from-slate-400/15 via-prevu-bg/95 to-prevu-bg border border-slate-400/40 flex flex-col justify-between space-y-2.5 sm:space-y-3 min-h-[140px] sm:min-h-[168px] relative overflow-hidden">
                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-slate-400 via-zinc-200 to-slate-500 opacity-75" />
                    <div className="flex items-center justify-between pt-1 gap-1">
                      <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-zinc-200 text-black font-black text-[11px] sm:text-xs">
                        🥈 #2
                      </span>
                      <span className="text-[9px] sm:text-[10px] uppercase font-mono font-bold text-zinc-300 truncate">
                        Runner-Up
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-white text-xs sm:text-base flex items-center gap-1 min-w-0">
                        <span className="truncate">{secondPlace.userName}</span>
                        {secondPlace.cuVerified && <CollaboratorBadge karma={20} size="sm" showKarma={false} />}
                      </div>
                      <div className="text-[10px] sm:text-[11px] text-prevu-text-muted font-mono truncate">@{secondPlace.username}</div>
                    </div>
                    <div className="pt-2 sm:pt-2.5 border-t border-slate-500/20 flex flex-wrap items-center justify-between gap-1 text-xs font-mono">
                      <div>
                        <span className="text-base sm:text-xl font-black text-cyan-300">
                          <AnimatedPercent value={secondPlace.percentage} />
                        </span>
                        <span className="text-[9px] sm:text-[10px] text-prevu-text-muted ml-1">
                          ({secondPlace.score}/{secondPlace.totalQuestions})
                        </span>
                      </div>
                      <div className="text-prevu-text-muted text-[10px] sm:text-[11px] flex items-center gap-1">
                        <Clock className="w-3 h-3 text-cyan-400" />
                        <span className="text-white">{formatDuration(secondPlace.timeSpentSeconds)}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="hidden sm:block sm:order-1" />
                )}

                {/* #1 GOLD CHAMPION */}
                <div className="col-span-2 sm:col-span-1 order-1 sm:order-2 p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-amber-500/25 via-prevu-bg/95 to-prevu-bg border-2 border-amber-400/65 relative overflow-hidden flex flex-col justify-between space-y-3 sm:space-y-4 shadow-xl shadow-amber-500/10 min-h-[168px] sm:min-h-[200px]">
                  <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-500 via-yellow-300 to-amber-500" />
                  <div className="flex items-center justify-between pt-1">
                    <span className="px-2.5 py-1 rounded-lg bg-gradient-to-tr from-amber-500 to-yellow-300 text-black font-black text-xs shadow">
                      🥇 #1
                    </span>
                    <span className="text-[10px] uppercase font-mono font-bold text-amber-300 flex items-center gap-1 bg-amber-500/15 px-2.5 py-0.5 rounded-full border border-amber-400/35">
                      <Crown className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <span>Champion</span>
                    </span>
                  </div>
                  <div>
                    <div className="font-extrabold text-white text-base sm:text-lg flex items-center gap-1.5">
                      <span className="truncate">{firstPlace.userName}</span>
                      {firstPlace.cuVerified && <CollaboratorBadge karma={30} size="sm" showKarma={false} />}
                    </div>
                    <div className="text-xs text-amber-200/75 font-mono mt-0.5 flex items-center gap-1.5">
                      <span>@{firstPlace.username}</span>
                      <span>•</span>
                      <span className="text-emerald-400 font-semibold inline-flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> {firstPlace.arenaScore ?? calculateArenaScore(firstPlace)} pts
                      </span>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-amber-500/25 flex items-center justify-between text-xs font-mono">
                    <div>
                      <span className="text-2xl sm:text-3xl font-black text-emerald-400">
                        <AnimatedPercent value={firstPlace.percentage} />
                      </span>
                      <span className="text-[11px] text-prevu-text-muted ml-1">
                        ({firstPlace.score}/{firstPlace.totalQuestions})
                      </span>
                    </div>
                    <div className="text-prevu-text-muted text-[11px] flex items-center gap-1 bg-prevu-surface/80 border border-amber-500/25 px-2.5 py-1 rounded-lg">
                      <Clock className="w-3 h-3 text-amber-400" />
                      <span className="text-white font-bold">{formatDuration(firstPlace.timeSpentSeconds)}</span>
                    </div>
                  </div>
                </div>

                {/* #3 BRONZE */}
                {thirdPlace ? (
                  <div className="order-3 sm:order-3 p-3 sm:p-5 rounded-2xl bg-gradient-to-b from-amber-700/15 via-prevu-bg/95 to-prevu-bg border border-amber-700/45 flex flex-col justify-between space-y-2.5 sm:space-y-3 min-h-[140px] sm:min-h-[154px] relative overflow-hidden">
                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-800 via-orange-400 to-amber-700 opacity-75" />
                    <div className="flex items-center justify-between pt-1 gap-1">
                      <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-amber-700 text-white font-black text-[11px] sm:text-xs">
                        🥉 #3
                      </span>
                      <span className="text-[9px] sm:text-[10px] uppercase font-mono font-bold text-amber-400 truncate">
                        3rd Place
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-white text-xs sm:text-base flex items-center gap-1 min-w-0">
                        <span className="truncate">{thirdPlace.userName}</span>
                        {thirdPlace.cuVerified && <CollaboratorBadge karma={15} size="sm" showKarma={false} />}
                      </div>
                      <div className="text-[10px] sm:text-[11px] text-prevu-text-muted font-mono truncate">@{thirdPlace.username}</div>
                    </div>
                    <div className="pt-2 sm:pt-2.5 border-t border-amber-700/20 flex flex-wrap items-center justify-between gap-1 text-xs font-mono">
                      <div>
                        <span className="text-base sm:text-xl font-black text-amber-300">
                          <AnimatedPercent value={thirdPlace.percentage} />
                        </span>
                        <span className="text-[9px] sm:text-[10px] text-prevu-text-muted ml-1">
                          ({thirdPlace.score}/{thirdPlace.totalQuestions})
                        </span>
                      </div>
                      <div className="text-prevu-text-muted text-[10px] sm:text-[11px] flex items-center gap-1">
                        <Clock className="w-3 h-3 text-cyan-400" />
                        <span className="text-white">{formatDuration(thirdPlace.timeSpentSeconds)}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="hidden sm:block sm:order-3" />
                )}
              </div>
            )}

            {/* CLEAN COMPACT RANKINGS TABLE (Mobile Cards + Desktop Table) */}
            {filteredLeaderboard.length > 0 ? (
              <div className="space-y-3">
                {/* Mobile Leaderboard List (Prevents clipped Accuracy/Time/Tries columns) */}
                <div className="md:hidden space-y-2">
                  {visibleRows.map((entry, idx) => {
                    const globalRank = currentLeaderboard.findIndex(
                      e => e.userId === entry.userId && e.subjectCode === entry.subjectCode
                    ) + 1
                    const rank = globalRank > 0 ? globalRank : 1
                    const isGold = rank === 1
                    const isSilver = rank === 2
                    const isBronze = rank === 3

                    return (
                      <motion.div
                        key={`mobile-${entry.userId}-${entry.subjectCode}-${rank}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, delay: Math.min(idx * 0.035, 0.28) }}
                        whileTap={{ scale: 0.985 }}
                        className={`p-3 rounded-2xl border border-prevu-surface-light bg-prevu-bg/75 flex items-center justify-between gap-2.5 ${
                          isGold ? 'border-amber-500/40 bg-amber-500/5' : ''
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0 flex-1">
                          <span
                            className={`w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-mono font-bold shrink-0 ${
                              isGold
                                ? 'bg-amber-500 text-black font-extrabold'
                                : isSilver
                                  ? 'bg-zinc-300 text-black font-bold'
                                  : isBronze
                                    ? 'bg-amber-700 text-white font-bold'
                                    : 'bg-prevu-surface border border-prevu-surface-light text-prevu-text-muted'
                            }`}
                          >
                            #{rank}
                          </span>

                          <div className="min-w-0 flex-1">
                            <div className="font-bold text-white flex items-center gap-1 text-xs min-w-0">
                              <span className="truncate">{entry.userName}</span>
                              {entry.cuVerified && <CollaboratorBadge karma={25} size="sm" showKarma={false} />}
                            </div>
                            <div className="text-[10px] font-mono text-prevu-text-muted flex items-center gap-1.5 truncate">
                              <span className="truncate">@{entry.username}</span>
                              <span>•</span>
                              <span className="shrink-0">{formatDuration(entry.timeSpentSeconds)}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <div className="text-right font-mono">
                            <div
                              className={`text-xs font-extrabold ${
                                entry.percentage >= 80
                                  ? 'text-emerald-400'
                                  : entry.percentage >= 60
                                    ? 'text-cyan-400'
                                    : 'text-amber-400'
                              }`}
                            >
                              {entry.percentage}%
                            </div>
                            <div className="text-[10px] text-prevu-text-muted">
                              {entry.score}/{entry.totalQuestions}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedHistoryEntry(entry)}
                            title="View attempt record"
                            className="px-2 py-1 rounded-lg bg-prevu-surface border border-prevu-surface-light text-[10px] font-mono text-prevu-text-muted hover:text-white cursor-pointer shrink-0"
                          >
                            {entry.attemptsCount}x
                          </button>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>

                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto rounded-2xl border border-prevu-surface-light bg-prevu-bg/65">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-prevu-surface/90 text-prevu-text-muted uppercase text-[10px] font-mono border-b border-prevu-surface-light">
                      <tr>
                        <th className="py-3 px-4 w-16">Rank</th>
                        <th className="py-3 px-4">Student Name</th>
                        <th className="py-3 px-4 text-center">Marks</th>
                        <th className="py-3 px-4">Accuracy</th>
                        <th className="py-3 px-4 text-right">Time Taken</th>
                        <th className="py-3 px-4 text-right">Past Tries</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-prevu-surface-light/40">
                      {visibleRows.map((entry) => {
                        const globalRank = currentLeaderboard.findIndex(
                          e => e.userId === entry.userId && e.subjectCode === entry.subjectCode
                        ) + 1
                        const rank = globalRank > 0 ? globalRank : 1
                        const isGold = rank === 1
                        const isSilver = rank === 2
                        const isBronze = rank === 3

                        return (
                          <tr
                            key={`${entry.userId}-${entry.subjectCode}-${rank}`}
                            className={`transition-colors hover:bg-white/[0.03] ${isGold ? 'bg-amber-500/5' : ''}`}
                          >
                            <td className="py-3 px-4 font-mono font-bold">
                              <span
                                className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono font-bold ${
                                  isGold
                                    ? 'bg-amber-500 text-black font-extrabold'
                                    : isSilver
                                      ? 'bg-zinc-300 text-black font-bold'
                                      : isBronze
                                        ? 'bg-amber-700 text-white font-bold'
                                        : 'bg-prevu-surface border border-prevu-surface-light text-prevu-text-muted'
                                }`}
                              >
                                #{rank}
                              </span>
                            </td>

                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500/20 to-prevu-accent/20 border border-prevu-accent/30 flex items-center justify-center text-xs font-bold text-white shrink-0">
                                  {entry.userName.charAt(0)}
                                </div>
                                <div>
                                  <div className="font-bold text-white flex items-center gap-1.5 text-xs sm:text-sm">
                                    <span>{entry.userName}</span>
                                    {entry.cuVerified && <CollaboratorBadge karma={25} size="sm" showKarma={false} />}
                                  </div>
                                  <div className="text-[11px] font-mono text-prevu-text-muted">@{entry.username}</div>
                                </div>
                              </div>
                            </td>

                            <td className="py-3 px-4 text-center font-mono font-bold text-white">
                              <span>{entry.score}</span>
                              <span className="text-prevu-text-muted text-[11px]"> / {entry.totalQuestions}</span>
                            </td>

                            <td className="py-3 px-4 min-w-[140px]">
                              <div className="space-y-1">
                                <div className="flex items-center justify-between font-mono text-[11px]">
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
                                  <span className="text-[10px] text-prevu-text-muted font-sans">
                                    {entry.percentage >= 80 ? 'Distinction' : entry.percentage >= 60 ? 'Cleared' : 'Practice'}
                                  </span>
                                </div>
                                <div className="w-full h-1.5 rounded-full bg-prevu-surface overflow-hidden">
                                  <div
                                    style={{ width: `${Math.min(100, entry.percentage)}%` }}
                                    className={`h-full rounded-full ${
                                      entry.percentage >= 80
                                        ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                                        : entry.percentage >= 60
                                          ? 'bg-gradient-to-r from-cyan-500 to-blue-400'
                                          : 'bg-gradient-to-r from-amber-500 to-orange-400'
                                    }`}
                                  />
                                </div>
                              </div>
                            </td>

                            <td className="py-3 px-4 text-right font-mono text-xs text-white font-semibold">
                              {formatDuration(entry.timeSpentSeconds)}
                            </td>

                            <td className="py-3 px-4 text-right font-mono text-[11px] text-prevu-text-muted">
                              <button
                                type="button"
                                onClick={() => setSelectedHistoryEntry(entry)}
                                title="View attempt record"
                                className="inline-flex flex-col items-end group cursor-pointer rounded-lg px-2 py-1 -mr-2 hover:bg-prevu-surface/80 transition-colors"
                              >
                                <span className="inline-flex items-center gap-1 group-hover:text-prevu-accent transition-colors">
                                  <History className="w-3 h-3 text-prevu-text-muted group-hover:text-prevu-accent" />
                                  <span className="font-semibold text-white group-hover:text-prevu-accent">{entry.attemptsCount}</span>
                                  <span>{entry.attemptsCount === 1 ? 'try' : 'tries'}</span>
                                </span>
                                <span className="text-[10px] text-prevu-text-muted/70">
                                  {formatRelativeTime(entry.updatedAt)}
                                </span>
                              </button>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>

                {filteredLeaderboard.length > 10 && !scholarSearch.trim() && (
                  <div className="flex justify-center pt-1">
                    <button
                      type="button"
                      onClick={() => setShowAllRows(prev => !prev)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-prevu-bg/85 border border-prevu-surface-light hover:border-cyan-400/50 text-xs font-semibold text-prevu-text-muted hover:text-white transition-colors cursor-pointer"
                    >
                      {showAllRows ? (
                        <>
                          <ChevronUp className="w-3.5 h-3.5" />
                          <span>Show Top 10 Only</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-3.5 h-3.5" />
                          <span>Show All {filteredLeaderboard.length} Scholars</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            ) : currentLeaderboard.length > 0 ? (
              <div className="p-8 rounded-2xl bg-prevu-bg/50 border border-prevu-surface-light text-center space-y-2">
                <p className="text-sm font-bold text-white">No matching student found</p>
                <p className="text-xs text-prevu-text-muted">Try another name or clear the search input.</p>
              </div>
            ) : (
              <div className="p-8 rounded-2xl bg-prevu-bg/50 border border-prevu-surface-light text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400 mx-auto">
                  <Award className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-bold text-white">
                    No Leaderboard Scores for {currentSubjectObj.code} Yet
                  </h4>
                  <p className="text-xs text-prevu-text-muted max-w-md mx-auto">
                    Be the first student to complete a mock test in {currentSubjectObj.code} and claim Rank #1!
                  </p>
                </div>
                {currentSubjectObj.isReady && onSelectSubjectExam && (
                  <Button
                    size="sm"
                    onClick={() => onSelectSubjectExam(currentSubjectObj)}
                    className="h-9 px-5 text-xs font-bold bg-prevu-accent text-white hover:bg-prevu-accent-hover shadow-md rounded-xl cursor-pointer"
                  >
                    <span>Take Mock Test &amp; Claim #1</span>
                  </Button>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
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
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-prevu-surface border border-prevu-surface-light shadow-2xl overflow-hidden"
            >
              <div className="p-5 border-b border-prevu-surface-light flex items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-prevu-accent/15 border border-prevu-accent/30 flex items-center justify-center text-sm font-bold text-white shrink-0">
                    {selectedHistoryEntry.userName.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-white truncate flex items-center gap-1.5">
                      <span>{selectedHistoryEntry.userName}</span>
                      {selectedHistoryEntry.cuVerified && <CollaboratorBadge karma={25} size="sm" showKarma={false} />}
                    </h3>
                    <p className="text-xs font-mono text-prevu-text-muted">
                      @{selectedHistoryEntry.username} • {selectedHistoryEntry.subjectCode} • {selectedHistoryEntry.attemptsCount}{' '}
                      {selectedHistoryEntry.attemptsCount === 1 ? 'attempt' : 'attempts'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedHistoryEntry(null)}
                  className="p-2 rounded-xl text-prevu-text-muted hover:text-white hover:bg-prevu-bg transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 space-y-4 max-h-[65vh] overflow-y-auto">
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 rounded-2xl bg-prevu-bg/80 border border-prevu-surface-light text-center">
                    <div className="text-[10px] font-mono uppercase text-prevu-text-muted">Arena Score</div>
                    <div className="text-lg font-black text-amber-400 font-mono mt-0.5 flex items-center justify-center gap-1">
                      <Zap className="w-3.5 h-3.5" />
                      {selectedHistoryEntry.arenaScore ?? calculateArenaScore(selectedHistoryEntry)}
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-prevu-bg/80 border border-prevu-surface-light text-center">
                    <div className="text-[10px] font-mono uppercase text-prevu-text-muted">Best Score</div>
                    <div className="text-lg font-black text-white font-mono mt-0.5">
                      {selectedHistoryEntry.score}/{selectedHistoryEntry.totalQuestions}
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-prevu-bg/80 border border-prevu-surface-light text-center">
                    <div className="text-[10px] font-mono uppercase text-prevu-text-muted">Pace / MCQ</div>
                    <div className="text-lg font-black text-cyan-400 font-mono mt-0.5">
                      {(selectedHistoryEntry.timeSpentSeconds / Math.max(1, selectedHistoryEntry.totalQuestions)).toFixed(1)}s
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-prevu-text-muted">
                    Recorded Attempts
                  </div>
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
                          isBest ? 'bg-amber-500/10 border-amber-500/35' : 'bg-prevu-bg/60 border-prevu-surface-light'
                        }`}
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-mono text-prevu-text-muted px-1.5 py-0.5 rounded bg-prevu-surface border border-prevu-surface-light">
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
                              ({rec.percentage}%)
                            </span>
                            {isBest && (
                              <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/35">
                                Personal Best
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] font-mono text-prevu-text-muted">
                            {formatDuration(rec.timeSpentSeconds)} • {(rec.timeSpentSeconds / Math.max(1, rec.totalQuestions)).toFixed(1)}s/Q • {formatRelativeTime(rec.attemptedAt)}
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
                        <p className="text-[11px] text-prevu-text-muted/80 leading-relaxed pt-1">
                          Showing {loggedCount === 1 ? 'current Personal Best record' : `${loggedCount} recorded attempts`} across {selectedHistoryEntry.attemptsCount} total attempts (earlier attempts predate per-attempt history logging).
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
