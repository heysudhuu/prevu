'use client'

import React, { useState, useMemo, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  ensureSubjectQuestionsLoaded,
  generateTestQuestions,
  mergeSubjectsWithOverrides,
} from '@/lib/cbt/cbtRegistry'
import { resolveSearchKeywords } from '@/lib/search/smartSearch'
import { elasticScore } from '@/lib/search/elasticSearch'
import { useDebouncedSearchTelemetry } from '@/lib/analytics/trackSearchClient'
import { CbtSubject, CbtExamConfig, CbtLeaderboardEntry, CbtSubjectOverride, CbtQuestionOverride } from '@/lib/cbt/types'
import {
  Play,
  PlusCircle,
  Clock,
  Layers,
  Search,
  ArrowRight,
  ShieldCheck,
  Zap,
  Trophy,
  CheckCircle2,
  Compass,
  GraduationCap,
  X,
  FileText,
  Share2,
  RotateCcw,
  Crown,
  BookOpen,
  Shuffle,
  HelpCircle,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  Download,
  ExternalLink
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import AuroraShader from '@/components/ui/kinetic/AuroraShader'
import SpotlightCard from '@/components/ui/kinetic/SpotlightCard'
import DecryptedText from '@/components/ui/kinetic/DecryptedText'
import SnowCap from '@/components/ui/kinetic/SnowCap'
import DocumentThumbnail from '@/components/DocumentThumbnail'
import CbtExamConfigModal from './CbtExamConfigModal'
import CbtExamRunner from './CbtExamRunner'
import CbtFrontLeaderboard from './CbtFrontLeaderboard'
import CbtShareModal from './CbtShareModal'
import Link from 'next/link'
import type { CbtNoteResource } from '@/lib/cbt/actions'
import { getClientCache, setClientCache, DEFAULT_CATALOG_TTL_MS } from '@/lib/cache/clientCache'

interface CbtArenaHubProps {
  isAuthenticated?: boolean
  initialLeaderboards?: Record<string, CbtLeaderboardEntry[]>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  approvedQuestions?: any[]
  subjectOverrides?: CbtSubjectOverride[]
  questionOverrides?: CbtQuestionOverride[]
  cbtNotes?: CbtNoteResource[]
}

type WorkspaceTab = 'portal' | 'notes' | 'leaderboard' | 'contribute'

export default function CbtArenaHub({
  isAuthenticated = false,
  initialLeaderboards = {},
  approvedQuestions = [],
  subjectOverrides = [],
  questionOverrides = [],
  cbtNotes = []
}: CbtArenaHubProps) {
  const [activeWorkspace, setActiveWorkspace] = useState<WorkspaceTab>('portal')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [subjectsView, setSubjectsView] = useState<'grid' | 'compact'>('grid')
  const [subjectSort, setSubjectSort] = useState<'popular' | 'alpha' | 'mcqs'>('popular')
  const [subjectsPage, setSubjectsPage] = useState<number>(1)
  const [showAllSubjects, setShowAllSubjects] = useState<boolean>(false)
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [notesPage, setNotesPage] = useState<number>(1)
  const [notesSearch, setNotesSearch] = useState('')
  const [notesCategory, setNotesCategory] = useState<string>('All')
  const prefersReducedMotion = useReducedMotion()

  const [drawerSubjectCode, setDrawerSubjectCode] = useState<string | null>(null)
  const [leaderboardTargetCode, setLeaderboardTargetCode] = useState<string | null>(null)

  const [showAuthModal, setShowAuthModal] = useState<boolean>(false)
  const [activeSubject, setActiveSubject] = useState<CbtSubject | null>(null)
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all')
  const [isConfigOpen, setIsConfigOpen] = useState<boolean>(false)
  const [sharingSubject, setSharingSubject] = useState<CbtSubject | null>(null)
  const [runningExam, setRunningExam] = useState<{
    subject: CbtSubject
    config: CbtExamConfig
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    questions: any[]
  } | null>(null)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    if (approvedQuestions.length > 0 || subjectOverrides.length > 0 || cbtNotes.length > 0) {
      setClientCache(
        'cbt_arena_bundle',
        {
          approvedQuestions,
          subjectOverrides,
          questionOverrides,
          cbtNotes,
        },
        DEFAULT_CATALOG_TTL_MS,
        'local'
      )
    } else {
      const cached = getClientCache<{
        approvedQuestions: typeof approvedQuestions
        subjectOverrides: typeof subjectOverrides
        questionOverrides: typeof questionOverrides
        cbtNotes: typeof cbtNotes
      }>('cbt_arena_bundle', 'local')
      if (cached) {
        // Hydrate fallback if SSR returned empty
        if (approvedQuestions.length === 0 && cached.approvedQuestions?.length) {
          approvedQuestions.push(...cached.approvedQuestions)
        }
      }
    }
  }, [approvedQuestions, subjectOverrides, questionOverrides, cbtNotes])

  useEffect(() => {
    if (!drawerSubjectCode && !showAuthModal) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [drawerSubjectCode, showAuthModal])

  const subjects = useMemo(() => {
    return mergeSubjectsWithOverrides(subjectOverrides, questionOverrides, approvedQuestions, false)
  }, [subjectOverrides, questionOverrides, approvedQuestions])

  const readySubjectsList = useMemo(
    () =>
      subjects
        .filter(s => s.isReady)
        .sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' })),
    [subjects]
  )
  const upcomingSubjectsList = useMemo(() => subjects.filter(s => !s.isReady), [subjects])

  const totalVerifiedQuestions = useMemo(
    () => subjects.reduce((sum, s) => sum + (s.totalQuestions || 0), 0),
    [subjects]
  )

  const totalRankedEntries = useMemo(
    () => Object.values(initialLeaderboards).reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0),
    [initialLeaderboards]
  )

  const categories = useMemo(
    () => [
      { id: 'all', label: 'All Subjects', badge: `${readySubjectsList.length}`, icon: LayoutGrid },
      {
        id: 'core',
        label: 'Career & Tech',
        badge: `${subjects.filter(s => s.category === 'core' && s.isReady).length}`,
        icon: GraduationCap
      },
      {
        id: 'aptitude',
        label: 'Placement Aptitude',
        badge: `${subjects.filter(s => s.category === 'aptitude' && s.isReady).length}`,
        icon: Zap
      },
      {
        id: 'open-elective',
        label: 'Open Electives',
        badge: `${subjects.filter(s => s.category === 'open-elective' && s.isReady).length}`,
        icon: Compass
      },
      {
        id: 'uhv',
        label: 'Humanities & Ethics',
        badge: `${subjects.filter(s => s.category === 'uhv' && s.isReady).length}`,
        icon: ShieldCheck
      }
    ],
    [subjects, readySubjectsList.length]
  )

  const liveFilteredSubjects = useMemo(() => {
    const q = searchQuery.trim()
    const categoryList = readySubjectsList.filter(
      s => selectedCategory === 'all' || s.category === selectedCategory
    )
    if (!q) {
      const sorted = [...categoryList]
      if (subjectSort === 'popular') {
        sorted.sort((a, b) => {
          const countA = (initialLeaderboards[a.code] || initialLeaderboards[a.code.toUpperCase()] || []).length
          const countB = (initialLeaderboards[b.code] || initialLeaderboards[b.code.toUpperCase()] || []).length
          if (countB !== countA) return countB - countA
          return (b.totalQuestions || 0) - (a.totalQuestions || 0)
        })
      } else if (subjectSort === 'mcqs') {
        sorted.sort((a, b) => (b.totalQuestions || 0) - (a.totalQuestions || 0))
      } else {
        sorted.sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }))
      }
      return sorted
    }

    const resolved = resolveSearchKeywords(q)
    return categoryList
      .map(s => {
        const { score } = elasticScore(
          q,
          [
            { value: s.name, weight: 1.6 },
            { value: s.categoryLabel, weight: 0.9 },
            { value: s.topics.join(' '), weight: 0.8 }
          ],
          resolved.searchPatterns
        )
        return { subject: s, score }
      })
      .filter(x => x.score >= 28)
      .sort((a, b) => b.score - a.score)
      .map(x => x.subject)
  }, [readySubjectsList, selectedCategory, searchQuery, subjectSort, initialLeaderboards])

  useDebouncedSearchTelemetry(searchQuery, liveFilteredSubjects.length)

  // Reset subject page when filter/search/sort changes
  useEffect(() => {
    setSubjectsPage(1)
  }, [selectedCategory, searchQuery, subjectSort, subjectsView])

  const SUBJECTS_PER_PAGE = subjectsView === 'compact' ? 20 : 12
  const totalSubjectPages = Math.max(1, Math.ceil(liveFilteredSubjects.length / SUBJECTS_PER_PAGE))
  const safeSubjectPage = Math.min(subjectsPage, totalSubjectPages)
  const subjectStartIdx = (safeSubjectPage - 1) * SUBJECTS_PER_PAGE
  const pagedSubjects = showAllSubjects
    ? liveFilteredSubjects
    : liveFilteredSubjects.slice(subjectStartIdx, subjectStartIdx + SUBJECTS_PER_PAGE)

  const drawerSubject = useMemo(
    () => (drawerSubjectCode ? subjects.find(s => s.code === drawerSubjectCode) || null : null),
    [subjects, drawerSubjectCode]
  )

  const handleOpenConfig = (subject: CbtSubject, topicId: string = 'all') => {
    if (!isAuthenticated) {
      setShowAuthModal(true)
      return
    }
    setActiveSubject(subject)
    setSelectedTopicId(topicId)
    setIsConfigOpen(true)
  }

  const handleJumpToLeaderboard = (subjectCode: string) => {
    setDrawerSubjectCode(null)
    setLeaderboardTargetCode(subjectCode)
    setActiveWorkspace('leaderboard')
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.location.hash === '#cbt-leaderboard-section') {
      setActiveWorkspace('leaderboard')
    }
    const params = new URLSearchParams(window.location.search)
    const codeParam = params.get('subject')
    if (codeParam) {
      const clean = codeParam.trim().toUpperCase()
      const match = subjects.find(
        s =>
          s.code.toUpperCase() === clean ||
          s.code.replace(/[^a-zA-Z0-9]/g, '').toUpperCase() === clean.replace(/[^a-zA-Z0-9]/g, '')
      )
      if (match) {
        setDrawerSubjectCode(match.code)
        handleOpenConfig(match, 'all')
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subjects])

  // Close drawer on Escape
  useEffect(() => {
    if (!drawerSubjectCode) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerSubjectCode(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [drawerSubjectCode])

  const handleStartExam = async (config: {
    questionCount: number
    timeLimitMinutes: number
    shuffleQuestions: boolean
    selectedTopic?: string
  }) => {
    if (!activeSubject) return
    setIsConfigOpen(false)
    setDrawerSubjectCode(null)

    await ensureSubjectQuestionsLoaded(activeSubject.code)

    const generated = generateTestQuestions(
      activeSubject.code,
      config.questionCount,
      config.shuffleQuestions,
      config.selectedTopic,
      approvedQuestions,
      questionOverrides
    )

    setRunningExam({
      subject: activeSubject,
      config: {
        ...config,
        shuffleOptions: true
      },
      questions: generated.questions
    })
  }

  if (runningExam) {
    return (
      <CbtExamRunner
        subject={runningExam.subject}
        questions={runningExam.questions}
        config={runningExam.config}
        onExit={() => setRunningExam(null)}
        onRetake={async () => {
          await ensureSubjectQuestionsLoaded(runningExam.subject.code)
          const generated = generateTestQuestions(
            runningExam.subject.code,
            runningExam.config.questionCount,
            runningExam.config.shuffleQuestions,
            runningExam.config.selectedTopic,
            approvedQuestions,
            questionOverrides
          )
          setRunningExam({
            ...runningExam,
            questions: generated.questions
          })
        }}
      />
    )
  }

  const categoryColors: Record<
    string,
    { bg: string; text: string; border: string; bar: string; gradient: string; glow: string }
  > = {
    'open-elective': {
      bg: 'bg-cyan-500/10',
      text: 'text-cyan-300',
      border: 'border-cyan-500/30',
      bar: 'bg-cyan-400',
      gradient: 'from-cyan-400 via-sky-500 to-indigo-500',
      glow: 'rgba(6, 182, 212, 0.16)'
    },
    aptitude: {
      bg: 'bg-amber-500/10',
      text: 'text-amber-300',
      border: 'border-amber-500/30',
      bar: 'bg-amber-400',
      gradient: 'from-amber-400 via-orange-500 to-emerald-400',
      glow: 'rgba(245, 158, 11, 0.16)'
    },
    uhv: {
      bg: 'bg-purple-500/10',
      text: 'text-purple-300',
      border: 'border-purple-500/30',
      bar: 'bg-purple-400',
      gradient: 'from-purple-400 via-fuchsia-500 to-indigo-500',
      glow: 'rgba(168, 85, 247, 0.16)'
    },
    core: {
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-300',
      border: 'border-emerald-500/30',
      bar: 'bg-emerald-400',
      gradient: 'from-emerald-400 via-teal-400 to-cyan-400',
      glow: 'rgba(16, 185, 129, 0.16)'
    }
  }

  const drawerLeaderboard = drawerSubject
    ? initialLeaderboards[drawerSubject.code] || initialLeaderboards[drawerSubject.code.toUpperCase()] || []
    : []
  const drawerTopics = drawerSubject?.topicsList?.filter(t => t.id !== 'all') || []
  const drawerTheme = drawerSubject
    ? categoryColors[drawerSubject.category] || categoryColors.core
    : categoryColors.core

  return (
    <div className="space-y-6 pb-24">
      {/* ========================================================================= */}
      {/* 1. MODERN HERO BANNER + WORKSPACE SWITCHER                                */}
      {/* ========================================================================= */}
      <SnowCap block depth={9} overhang={2.5} radius={24} buildTime={8}>
      <section className="relative w-full rounded-3xl bg-[#0b0f14]/95 border border-white/[0.08] p-5 sm:p-7 shadow-2xl overflow-hidden">
        <div className="pointer-events-none absolute inset-0 z-0 opacity-45">
          <AuroraShader opacity={0.85} speed={0.8} />
        </div>
        <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[#0b0f14]/90 via-[#0b0f14]/65 to-[#0b0f14]/45" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Prevu CBT Arena
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-prevu-bg/80 border border-prevu-surface-light text-prevu-text-muted">
                <BookOpen className="w-3 h-3 text-cyan-400" />
                <strong className="text-white">{readySubjectsList.length}</strong> Subjects
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-prevu-bg/80 border border-prevu-surface-light text-prevu-text-muted">
                <FileText className="w-3 h-3 text-emerald-400" />
                <strong className="text-emerald-400">{totalVerifiedQuestions.toLocaleString()}</strong> MCQs
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              Practice Smarter.{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-purple-400 bg-clip-text text-transparent">
                <DecryptedText text="Ace Every CBT." speed={30} stepSize={0.55} />
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-prevu-text-muted leading-relaxed">
              Launch a full timed mock test in one tap or open any subject to practice chapter-by-chapter with instant explanations and live campus rankings.
            </p>
          </div>

          {/* Clean 4-Tab Segmented Switcher */}
          <div className="grid grid-cols-2 sm:flex items-center gap-1.5 p-1.5 rounded-2xl bg-prevu-bg/95 border border-prevu-surface-light shadow-inner shrink-0">
            <button
              type="button"
              onClick={() => setActiveWorkspace('portal')}
              className={`relative px-3 sm:px-4 py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 ${
                activeWorkspace === 'portal'
                  ? 'text-white'
                  : 'text-prevu-text-muted hover:text-white hover:bg-white/5'
              }`}
            >
              {activeWorkspace === 'portal' && (
                <motion.span
                  layoutId="cbt-workspace-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-prevu-accent shadow-lg shadow-prevu-accent/25"
                />
              )}
              <LayoutGrid className="relative z-10 w-3.5 h-3.5 shrink-0" />
              <span className="relative z-10">Subjects</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveWorkspace('notes')}
              className={`relative px-3 sm:px-4 py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 ${
                activeWorkspace === 'notes'
                  ? 'text-black'
                  : 'text-prevu-text-muted hover:text-white hover:bg-white/5'
              }`}
            >
              {activeWorkspace === 'notes' && (
                <motion.span
                  layoutId="cbt-workspace-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-cyan-500 shadow-lg shadow-cyan-500/25"
                />
              )}
              <BookOpen className="relative z-10 w-3.5 h-3.5 shrink-0" />
              <span className="relative z-10">CBT Notes</span>
              {cbtNotes.length > 0 && (
                <span
                  className={`relative z-10 hidden sm:inline-block px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                    activeWorkspace === 'notes'
                      ? 'bg-black/15 text-black font-bold'
                      : 'bg-prevu-surface text-cyan-300'
                  }`}
                >
                  {cbtNotes.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveWorkspace('leaderboard')}
              className={`relative px-3 sm:px-4 py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 ${
                activeWorkspace === 'leaderboard'
                  ? 'text-black'
                  : 'text-prevu-text-muted hover:text-white hover:bg-white/5'
              }`}
            >
              {activeWorkspace === 'leaderboard' && (
                <motion.span
                  layoutId="cbt-workspace-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-amber-500 shadow-lg shadow-amber-500/25"
                />
              )}
              <Trophy className="relative z-10 w-3.5 h-3.5 shrink-0" />
              <span className="relative z-10">Rankings</span>
              {totalRankedEntries > 0 && (
                <span
                  className={`relative z-10 hidden sm:inline-block px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                    activeWorkspace === 'leaderboard'
                      ? 'bg-black/15 text-black font-bold'
                      : 'bg-prevu-surface text-amber-300'
                  }`}
                >
                  {totalRankedEntries}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveWorkspace('contribute')}
              className={`relative px-3 sm:px-4 py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 ${
                activeWorkspace === 'contribute'
                  ? 'text-white'
                  : 'text-prevu-text-muted hover:text-white hover:bg-white/5'
              }`}
            >
              {activeWorkspace === 'contribute' && (
                <motion.span
                  layoutId="cbt-workspace-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-purple-600 shadow-lg shadow-purple-600/25"
                />
              )}
              <PlusCircle className="relative z-10 w-3.5 h-3.5 shrink-0" />
              <span className="relative z-10">Add MCQs</span>
              <span
                className={`relative z-10 hidden md:inline-block px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                  activeWorkspace === 'contribute' ? 'bg-white/20 text-white' : 'bg-prevu-surface text-purple-300'
                }`}
              >
                +5
              </span>
            </button>
          </div>
        </div>
      </section>
      </SnowCap>

      {/* ========================================================================= */}
      {/* VIEW 1: NEW CARD-GRID SUBJECT EXPLORER + SLIDE-OVER CHAPTER STUDIO        */}
      {/* ========================================================================= */}
      <AnimatePresence mode="wait">
        {activeWorkspace === 'portal' && (
          <motion.div
            key="workspace-portal"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-5"
          >
            {/* Search & Category Filter Bar */}
            <div className="p-2.5 sm:p-3 rounded-2xl bg-[#0b0f14]/90 border border-white/[0.08] backdrop-blur-xl flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-2.5 shadow-lg">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
                {categories.map(cat => {
                  const isSelected = selectedCategory === cat.id
                  const Icon = cat.icon
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 shrink-0 border ${
                        isSelected
                          ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                          : 'border-transparent text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{cat.label}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold ${
                          isSelected
                            ? 'bg-emerald-500/20 text-emerald-200'
                            : 'bg-white/[0.05] text-zinc-500'
                        }`}
                      >
                        {cat.badge}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="relative flex-1 lg:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search subject or topic..."
                    className="w-full h-9 pl-9 pr-8 bg-black/40 border border-white/[0.08] rounded-xl text-xs text-white placeholder:text-zinc-500 focus:border-emerald-500/60 focus:outline-none transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Sort Selector */}
                <select
                  aria-label="Sort subjects"
                  value={subjectSort}
                  onChange={(e) => setSubjectSort(e.target.value as 'popular' | 'alpha' | 'mcqs')}
                  className="hidden md:block h-9 px-2.5 rounded-xl bg-black/40 border border-white/[0.08] text-xs font-medium text-zinc-200 focus:border-emerald-500/60 focus:outline-none cursor-pointer shrink-0"
                >
                  <option value="popular">Popular first</option>
                  <option value="mcqs">Most MCQs</option>
                  <option value="alpha">A – Z</option>
                </select>

                {/* Grid / Compact View Toggle */}
                <div className="hidden sm:flex items-center p-0.5 rounded-xl bg-black/40 border border-white/[0.08] shrink-0">
                  <button
                    type="button"
                    onClick={() => setSubjectsView('grid')}
                    title="Card Grid view"
                    aria-label="Grid view"
                    className={`h-8 w-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                      subjectsView === 'grid'
                        ? 'bg-white/[0.1] text-white'
                        : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubjectsView('compact')}
                    title="Compact List view"
                    aria-label="Compact view"
                    className={`h-8 w-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                      subjectsView === 'compact'
                        ? 'bg-white/[0.1] text-white'
                        : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    <List className="w-3.5 h-3.5" />
                  </button>
                </div>

                {(selectedCategory !== 'all' || searchQuery) && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('all')
                      setSearchQuery('')
                    }}
                    className="h-9 px-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-semibold text-zinc-300 hover:text-white flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Reset</span>
                  </button>
                )}
              </div>
            </div>

            {/* Responsive Subject Cards Grid / Compact List */}
            {liveFilteredSubjects.length > 0 ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-mono text-zinc-400">
                  <span>
                    Showing{' '}
                    <strong className="text-white tabular-nums">
                      {showAllSubjects ? `1–${liveFilteredSubjects.length}` : `${subjectStartIdx + 1}–${Math.min(subjectStartIdx + SUBJECTS_PER_PAGE, liveFilteredSubjects.length)}`}
                    </strong>{' '}
                    of <strong className="text-white tabular-nums">{liveFilteredSubjects.length}</strong> subjects
                  </span>
                  <div className="flex items-center gap-3">
                    {!showAllSubjects && totalSubjectPages > 1 && (
                      <span className="text-emerald-400 tabular-nums">
                        Page {safeSubjectPage} of {totalSubjectPages}
                      </span>
                    )}
                    {liveFilteredSubjects.length > SUBJECTS_PER_PAGE && (
                      <button
                        type="button"
                        onClick={() => setShowAllSubjects(prev => !prev)}
                        className="text-zinc-300 hover:text-emerald-400 underline underline-offset-4 cursor-pointer transition-colors"
                      >
                        {showAllSubjects ? 'Paginate' : 'Show all'}
                      </button>
                    )}
                  </div>
                </div>

              {subjectsView === 'compact' ? (
                <div className="rounded-2xl bg-[#0b0f14]/90 border border-white/[0.08] divide-y divide-white/[0.06] overflow-hidden">
                  {pagedSubjects.map((subject) => {
                    const theme = categoryColors[subject.category] || categoryColors.core
                    const entries = initialLeaderboards[subject.code] || initialLeaderboards[subject.code.toUpperCase()] || []
                    const topEntry = entries[0] || null
                    const moduleCount = subject.topicsList?.filter(t => t.id !== 'all').length || 0

                    return (
                      <div
                        key={subject.code}
                        className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 hover:bg-white/[0.03] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <span className="px-2 py-1 rounded-md text-[11px] font-mono font-bold bg-black/40 text-emerald-400 border border-white/[0.08] shrink-0 w-[86px] text-center">
                            {subject.code}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 min-w-0">
                              <button
                                type="button"
                                onClick={() => setDrawerSubjectCode(subject.code)}
                                className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors truncate cursor-pointer text-left"
                              >
                                {subject.name}
                              </button>
                              <span
                                className={`hidden md:inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium border shrink-0 ${theme.bg} ${theme.text} ${theme.border}`}
                              >
                                {subject.categoryLabel}
                              </span>
                            </div>
                            <div className="text-[11px] font-mono text-zinc-500 flex items-center gap-2 mt-0.5">
                              <span className="text-emerald-400/90">{subject.totalQuestions} MCQs</span>
                              {moduleCount > 0 && <span>· {moduleCount} chapters</span>}
                              {topEntry && (
                                <button
                                  type="button"
                                  onClick={() => handleJumpToLeaderboard(subject.code)}
                                  className="text-amber-300/90 hover:text-amber-200 cursor-pointer"
                                >
                                  · #1 {topEntry.percentage}%
                                </button>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                          <button
                            type="button"
                            onClick={() => setDrawerSubjectCode(subject.code)}
                            className="h-8 px-3 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer"
                          >
                            Chapters
                          </button>
                          <Button
                            type="button"
                            size="sm"
                            onClick={() => handleOpenConfig(subject, 'all')}
                            className="h-8 px-3.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg cursor-pointer flex items-center gap-1"
                          >
                            <Play className="w-3 h-3 fill-current" />
                            Start
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
                {pagedSubjects.map((subject) => {
                  const theme = categoryColors[subject.category] || categoryColors.core
                  const entries = initialLeaderboards[subject.code] || initialLeaderboards[subject.code.toUpperCase()] || []
                  const topEntry = entries[0] || null
                  const moduleCount = subject.topicsList?.filter(t => t.id !== 'all').length || 0

                  return (
                    <SpotlightCard
                      key={subject.code}
                      spotlightColor={theme.glow}
                      className="rounded-2xl bg-[#0b0f14]/90 border border-white/[0.08] hover:border-emerald-500/45 transition-colors duration-200 flex flex-col justify-between"
                    >
                      <div className="p-4 space-y-3">
                        {/* Top Badges Row */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className={`w-2 h-2 rounded-full shrink-0 ${theme.bar}`} />
                            <span className="font-mono text-[11px] font-bold text-zinc-200 shrink-0">
                              {subject.code}
                            </span>
                            <span className="text-[11px] text-zinc-500 truncate">
                              {subject.categoryLabel}
                            </span>
                          </div>

                          {topEntry ? (
                            <button
                              type="button"
                              onClick={() => handleJumpToLeaderboard(subject.code)}
                              title="View subject rankings"
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/25 text-[10px] font-mono font-bold text-amber-300 shrink-0 cursor-pointer transition-colors"
                            >
                              <Crown className="w-2.5 h-2.5 text-amber-400" />
                              <span>{topEntry.percentage}%</span>
                            </button>
                          ) : (
                            <span className="text-[10px] font-mono text-zinc-500 shrink-0">
                              Sem {subject.semester}
                            </span>
                          )}
                        </div>

                        {/* Subject Title & Description */}
                        <div className="space-y-1">
                          <h2
                            onClick={() => setDrawerSubjectCode(subject.code)}
                            className="text-[15px] font-bold text-white group-hover:text-emerald-300 transition-colors leading-snug cursor-pointer line-clamp-1"
                            title={subject.name}
                          >
                            {subject.name}
                          </h2>
                          <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">
                            {subject.description}
                          </p>
                        </div>

                        {/* Inline Meta */}
                        <div className="flex items-center gap-3 text-[11px] font-mono text-zinc-400 pt-0.5">
                          <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                            <FileText className="w-3 h-3" />
                            {subject.totalQuestions} MCQs
                          </span>
                          {moduleCount > 0 && (
                            <span className="inline-flex items-center gap-1">
                              <Layers className="w-3 h-3 text-zinc-500" />
                              {moduleCount} ch
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1 text-zinc-500">
                            <Clock className="w-3 h-3" />
                            ~1.5m/Q
                          </span>
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="px-4 pb-4 pt-2.5 border-t border-white/[0.06] flex items-center gap-2">
                        <Button
                          type="button"
                          onClick={() => handleOpenConfig(subject, 'all')}
                          className="flex-1 h-9 px-3 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>Start Test</span>
                        </Button>

                        <button
                          type="button"
                          onClick={() => setDrawerSubjectCode(subject.code)}
                          className="h-9 px-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-semibold text-zinc-200 hover:text-white transition-colors cursor-pointer flex items-center gap-1 shrink-0"
                        >
                          <span>{moduleCount > 0 ? 'Chapters' : 'Details'}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => setSharingSubject(subject)}
                          title="Share with friends"
                          aria-label={`Share ${subject.name}`}
                          className="h-9 w-9 rounded-xl bg-white/[0.04] hover:bg-emerald-500/15 border border-white/[0.08] text-zinc-400 hover:text-emerald-400 transition-colors cursor-pointer flex items-center justify-center shrink-0"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </SpotlightCard>
                  )
                })}
              </div>
              )}

              {/* Crisp Subject Pagination Bar */}
              {!showAllSubjects && totalSubjectPages > 1 && (
                <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07]">
                  <button
                    type="button"
                    disabled={safeSubjectPage <= 1}
                    onClick={() => {
                      setSubjectsPage(p => Math.max(1, p - 1))
                      if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-[#0b0f14] border border-white/[0.09] text-xs font-medium text-zinc-200 hover:border-emerald-500/45 hover:text-emerald-300 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Previous
                  </button>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {Array.from({ length: totalSubjectPages }, (_, i) => i + 1).map(pageNum => (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => {
                          setSubjectsPage(pageNum)
                          if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
                        }}
                        className={`h-8 min-w-[32px] px-2 rounded-lg font-mono text-xs font-bold transition-colors cursor-pointer border tabular-nums ${
                          pageNum === safeSubjectPage
                            ? 'bg-emerald-500 text-[#04110b] border-emerald-400'
                            : 'bg-[#0b0f14] border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/[0.2]'
                        }`}
                      >
                        {pageNum}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    disabled={safeSubjectPage >= totalSubjectPages}
                    onClick={() => {
                      setSubjectsPage(p => Math.min(totalSubjectPages, p + 1))
                      if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-[#0b0f14] border border-white/[0.09] text-xs font-medium text-zinc-200 hover:border-emerald-500/45 hover:text-emerald-300 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    Next
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
              </div>
            ) : (
              <div className="p-12 rounded-3xl bg-prevu-surface/60 border border-prevu-surface-light text-center space-y-3">
                <Search className="w-9 h-9 text-prevu-text-muted mx-auto" />
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-white">No Subject Matched Your Search</h3>
                  <p className="text-xs text-prevu-text-muted">
                    Try another keyword or show all {readySubjectsList.length} available subjects.
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setSelectedCategory('all')
                    setSearchQuery('')
                  }}
                  className="text-xs font-bold border-prevu-surface-light hover:border-prevu-accent cursor-pointer"
                >
                  Show All Subjects
                </Button>
              </div>
            )}
          </motion.div>
        )}

        {/* ===================================================================== */}
        {/* VIEW 1.5: CBT NOTES (AMCAT SYLLABUS, WEEKLY GUIDES, PRACTICE & SQPs) */}
        {/* ===================================================================== */}
        {activeWorkspace === 'notes' && (
          <motion.div
            key="workspace-notes"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            {cbtNotes.length === 0 ? (
              <div className="p-10 rounded-2xl border border-prevu-surface-light bg-prevu-surface/60 text-center text-sm text-prevu-text-muted">
                No CBT notes available yet.
              </div>
            ) : (
              (() => {
                const NOTES_PER_PAGE = 40
                const searchNeedle = notesSearch.trim().toLowerCase()
                const allGroups = [
                  {
                    title: 'Syllabus & Weekly Preparation Guides',
                    badge: 'Guides',
                    accent: 'text-cyan-300 border-cyan-500/30 bg-cyan-500/10',
                    items: cbtNotes.filter(
                      n => n.unit === 'Syllabus' || (n.unit && n.unit.startsWith('Week '))
                    )
                  },
                  {
                    title: 'Weekly Practice Papers',
                    badge: 'Practice',
                    accent: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
                    items: cbtNotes.filter(n => n.unit && n.unit.startsWith('Practice Week'))
                  },
                  {
                    title: 'Sample Question Papers & Answer Key',
                    badge: 'Sample Papers',
                    accent: 'text-amber-300 border-amber-500/30 bg-amber-500/10',
                    items: cbtNotes.filter(
                      n => n.unit === 'Sample Paper' || n.unit === 'Answer Key'
                    )
                  },
                  {
                    title: 'Core CS & GATE Preparation Notes',
                    badge: 'Core CS',
                    accent: 'text-purple-300 border-purple-500/30 bg-purple-500/10',
                    items: cbtNotes.filter(n => n.unit === 'GATE CS')
                  },
                  {
                    title: 'Core CS Practice Worksheets',
                    badge: 'Worksheets',
                    accent: 'text-indigo-300 border-indigo-500/30 bg-indigo-500/10',
                    items: cbtNotes.filter(n => n.unit === 'Practice Worksheet')
                  },
                  {
                    title: 'Subject MCQ Compendiums & Question Banks',
                    badge: 'MCQ Banks',
                    accent: 'text-teal-300 border-teal-500/30 bg-teal-500/10',
                    items: cbtNotes.filter(
                      n =>
                        n.unit === 'CBT Question Bank' ||
                        (!n.unit ||
                          (n.unit !== 'Syllabus' &&
                            !n.unit.startsWith('Week ') &&
                            !n.unit.startsWith('Practice Week') &&
                            n.unit !== 'Sample Paper' &&
                            n.unit !== 'Answer Key' &&
                            n.unit !== 'GATE CS' &&
                            n.unit !== 'Practice Worksheet'))
                    )
                  }
                ].filter(group => group.items.length > 0)

                const categoryTabs = [
                  { label: 'All', count: allGroups.reduce((sum, g) => sum + g.items.length, 0) },
                  ...allGroups.map(g => ({ label: g.badge, count: g.items.length })),
                ]

                const groups = allGroups
                  .filter(g => notesCategory === 'All' || g.badge === notesCategory)
                  .map(g => ({
                    ...g,
                    items: searchNeedle
                      ? g.items.filter(n => {
                          const name = n.original_filename.replace(/\.pdf$/i, '').replace(/_/g, ' ').toLowerCase()
                          const unit = (n.unit || '').toLowerCase()
                          const code = (n.subject_code || '').toLowerCase()
                          return name.includes(searchNeedle) || unit.includes(searchNeedle) || code.includes(searchNeedle)
                        })
                      : g.items,
                  }))
                  .filter(group => group.items.length > 0)

                const flattened = groups.flatMap(g =>
                  g.items.map(note => ({
                    note,
                    groupTitle: g.title,
                    accent: g.accent,
                    totalInGroup: g.items.length
                  }))
                )

                const totalPages = Math.max(1, Math.ceil(flattened.length / NOTES_PER_PAGE))
                const currentPage = Math.min(notesPage, totalPages)
                const startIndex = (currentPage - 1) * NOTES_PER_PAGE
                const pageSlice = flattened.slice(startIndex, startIndex + NOTES_PER_PAGE)

                const pagedGroups: Array<{
                  title: string
                  accent: string
                  totalInGroup: number
                  items: CbtNoteResource[]
                }> = []
                for (const entry of pageSlice) {
                  const existing = pagedGroups.find(pg => pg.title === entry.groupTitle)
                  if (existing) {
                    existing.items.push(entry.note)
                  } else {
                    pagedGroups.push({
                      title: entry.groupTitle,
                      accent: entry.accent,
                      totalInGroup: entry.totalInGroup,
                      items: [entry.note]
                    })
                  }
                }

                const goToPage = (page: number) => {
                  const clamped = Math.max(1, Math.min(totalPages, page))
                  setNotesPage(clamped)
                  if (typeof window !== 'undefined') {
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                }

                return (
                  <div className="space-y-6">
                    {/* Quick Search & Category Filter Pills */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 p-3.5 rounded-2xl border border-prevu-surface-light bg-prevu-surface/70">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {categoryTabs.map(tab => {
                          const active = notesCategory === tab.label
                          return (
                            <button
                              key={tab.label}
                              type="button"
                              onClick={() => {
                                setNotesCategory(tab.label)
                                setNotesPage(1)
                              }}
                              className={`relative px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                                active
                                  ? 'text-white'
                                  : 'text-prevu-text-muted hover:text-white bg-prevu-bg/60 border border-prevu-surface-light/70'
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="cbt-notes-category-pill"
                                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                  className="absolute inset-0 rounded-xl bg-cyan-500/20 border border-cyan-400/50 shadow-[0_0_16px_rgba(34,211,238,0.18)]"
                                />
                              )}
                              <span className="relative z-10">{tab.label}</span>
                              <span className="relative z-10 text-[10px] font-mono opacity-80">{tab.count}</span>
                            </button>
                          )
                        })}
                      </div>

                      <div className="relative w-full lg:w-72 shrink-0">
                        <Search className="w-3.5 h-3.5 text-prevu-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          value={notesSearch}
                          onChange={(e) => {
                            setNotesSearch(e.target.value)
                            setNotesPage(1)
                          }}
                          placeholder="Filter PDFs by code or topic..."
                          className="w-full h-9 pl-8 pr-8 rounded-xl bg-prevu-bg border border-prevu-surface-light text-xs text-white placeholder:text-prevu-text-muted focus:outline-none focus:border-cyan-400/60 transition-colors"
                        />
                        {notesSearch && (
                          <button
                            type="button"
                            onClick={() => {
                              setNotesSearch('')
                              setNotesPage(1)
                            }}
                            aria-label="Clear search"
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-prevu-text-muted hover:text-white cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {flattened.length === 0 ? (
                      <div className="p-10 rounded-2xl border border-prevu-surface-light bg-prevu-surface/60 text-center space-y-2">
                        <p className="text-sm font-semibold text-white">No matching CBT PDFs found</p>
                        <p className="text-xs text-prevu-text-muted">Try clearing your search or switching back to All categories.</p>
                      </div>
                    ) : (
                      <>
                    <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl border border-prevu-surface-light bg-prevu-surface/60">
                      <span className="text-xs font-mono text-prevu-text-muted">
                        Showing{' '}
                        <span className="text-white font-semibold">
                          {startIndex + 1}–{Math.min(startIndex + NOTES_PER_PAGE, flattened.length)}
                        </span>{' '}
                        of <span className="text-white font-semibold">{flattened.length}</span> PDFs
                      </span>
                      <span className="text-xs font-mono font-semibold text-cyan-300">
                        Page {currentPage} of {totalPages}
                      </span>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`cbt-notes-page-${currentPage}-${notesCategory}-${searchNeedle}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="space-y-6"
                      >
                        {pagedGroups.map((group) => (
                          <div
                            key={group.title}
                            className="space-y-3"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2.5">
                                <span className="relative flex h-2 w-2">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-60" />
                                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
                                </span>
                                <h3 className="text-base sm:text-lg font-bold text-white">{group.title}</h3>
                              </div>
                              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${group.accent}`}>
                                {group.totalInGroup} PDF{group.totalInGroup > 1 ? 's' : ''}
                              </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                              {group.items.map((note, noteIdx) => {
                                const displayTitle = note.original_filename
                                  .replace(/\.pdf$/i, '')
                                  .replace(/_/g, ' ')
                                const isLocalStaticPdf = Boolean(note.file_path?.startsWith('/cbt-notes/'))
                                const previewHref = isLocalStaticPdf
                                  ? note.file_path!
                                  : `/api/preview/${note.id}`
                                const thumbSrc = note.thumbnail_path
                                  ? note.thumbnail_path.startsWith('/')
                                    ? note.thumbnail_path
                                    : `/api/preview/${note.id}?thumb=1&hasThumb=1`
                                  : null
                                const subjectCode =
                                  note.subject_code ||
                                  displayTitle.match(/^[A-Z]{2,5}-?\d{2,4}/)?.[0] ||
                                  'CBT'
                                return (
                                  <motion.div
                                    key={note.id}
                                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                                    transition={{
                                      opacity: { duration: 0.2, ease: [0.23, 1, 0.32, 1], delay: Math.min((noteIdx % 8) * 0.025, 0.16) },
                                      y: { type: 'spring', stiffness: 380, damping: 28 },
                                    }}
                                    className="group relative p-4 rounded-2xl border border-white/[0.08] bg-[#0b0f14]/90 hover:border-cyan-400/50 hover:shadow-[0_14px_32px_-16px_rgba(34,211,238,0.3)] transition-[border-color,box-shadow] duration-200 flex flex-col justify-between gap-3 overflow-hidden"
                                  >
                                    {/* Top animated accent beam */}
                                    <div className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                                    {/* Ambient hover glow */}
                                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/[0.08] via-transparent to-emerald-500/[0.05] opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

                                    <a
                                      href={previewHref}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="relative block group/thumb overflow-hidden rounded-lg"
                                      title={`Preview ${displayTitle}`}
                                    >
                                      <DocumentThumbnail
                                        resourceId={note.id}
                                        pdfUrl={isLocalStaticPdf ? note.file_path! : undefined}
                                        src={thumbSrc}
                                        alt={displayTitle}
                                        examName={note.unit || 'CBT Note'}
                                        examYear={note.exam_year || 2026}
                                        subjectCode={subjectCode}
                                        semester={note.semester || 1}
                                        docFormatLabel="PDF"
                                      />
                                      <span className="pointer-events-none absolute top-2 right-2 px-2 py-0.5 rounded-md bg-black/75 border border-cyan-400/40 text-[10px] font-mono font-semibold text-cyan-200 opacity-0 -translate-y-1 group-hover/thumb:opacity-100 group-hover/thumb:translate-y-0 transition-[transform,opacity] duration-200 flex items-center gap-1">
                                        <ExternalLink className="w-2.5 h-2.5" />
                                        Open PDF
                                      </span>
                                    </a>

                                    <div className="relative space-y-2">
                                      <div className="flex items-center justify-between gap-2">
                                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold border ${group.accent}`}>
                                          {note.unit || 'CBT Note'}
                                        </span>
                                        <span className="text-[11px] font-mono text-prevu-text-muted">
                                          {note.exam_year || 2026}
                                        </span>
                                      </div>
                                      <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-cyan-200 transition-colors leading-snug line-clamp-2">
                                        {displayTitle}
                                      </h4>
                                    </div>

                                    <div className="relative pt-3 border-t border-prevu-surface-light/60 flex items-center gap-2">
                                      <a
                                        href={previewHref}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group/btn flex-1 h-9 px-3 rounded-xl text-xs font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/25 hover:text-white active:scale-[0.96] transition-[transform,background-color,border-color,color] duration-150 flex items-center justify-center gap-1.5"
                                      >
                                        <ExternalLink className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                                        <span>Preview</span>
                                      </a>
                                      <a
                                        href={`/api/download/${note.id}`}
                                        className="group/dl h-9 px-3 rounded-xl text-xs font-semibold bg-prevu-bg text-prevu-text-muted border border-prevu-surface-light hover:text-white hover:border-white/25 active:scale-[0.96] transition-[transform,background-color,border-color,color] duration-150 flex items-center justify-center gap-1.5"
                                      >
                                        <Download className="w-3.5 h-3.5 transition-transform duration-200 group-hover/dl:translate-y-0.5" />
                                        <span>Download</span>
                                      </a>
                                    </div>
                                  </motion.div>
                                )
                              })}
                            </div>
                          </div>
                        ))}
                      </motion.div>
                    </AnimatePresence>

                    </>
                    )}

                    {totalPages > 1 && (
                      <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-prevu-surface-light/60">
                        <button
                          type="button"
                          onClick={() => goToPage(currentPage - 1)}
                          disabled={currentPage <= 1}
                          className="h-10 px-4 rounded-xl text-xs sm:text-sm font-semibold border border-prevu-surface-light bg-prevu-surface text-white hover:border-cyan-500/50 hover:text-cyan-300 disabled:opacity-40 disabled:pointer-events-none transition-colors inline-flex items-center gap-1.5"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          <span>Previous</span>
                        </button>

                        <div className="flex flex-wrap items-center justify-center gap-1.5">
                          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(pageNum => (
                            <button
                              key={pageNum}
                              type="button"
                              onClick={() => goToPage(pageNum)}
                              className={`h-9 min-w-[36px] px-2.5 rounded-xl text-xs font-mono font-bold transition-colors border ${
                                pageNum === currentPage
                                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                                  : 'bg-prevu-surface/70 text-prevu-text-muted border-prevu-surface-light hover:text-white hover:border-white/20'
                              }`}
                            >
                              {pageNum}
                            </button>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => goToPage(currentPage + 1)}
                          disabled={currentPage >= totalPages}
                          className="h-10 px-4 rounded-xl text-xs sm:text-sm font-semibold border border-prevu-surface-light bg-prevu-surface text-white hover:border-cyan-500/50 hover:text-cyan-300 disabled:opacity-40 disabled:pointer-events-none transition-colors inline-flex items-center gap-1.5"
                        >
                          <span>Next</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                )
              })()
            )}
          </motion.div>
        )}

        {/* ===================================================================== */}
        {/* VIEW 2: RANKINGS                                                      */}
        {/* ===================================================================== */}
        {activeWorkspace === 'leaderboard' && (
          <motion.div
            key="workspace-leaderboard"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <CbtFrontLeaderboard
              initialLeaderboards={initialLeaderboards}
              onSelectSubjectExam={handleOpenConfig}
              externalSelectedSubjectCode={leaderboardTargetCode}
            />
          </motion.div>
        )}

        {/* ===================================================================== */}
        {/* VIEW 3: ADD QUESTIONS & UPCOMING SUBJECTS                             */}
        {/* ===================================================================== */}
        {activeWorkspace === 'contribute' && (
          <motion.div
            key="workspace-contribute"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            <div className="relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-[#0b0f14]/95 border border-white/[0.08] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-purple-500/[0.08] via-transparent to-emerald-500/[0.08]" />
              <div
                aria-hidden="true"
                className="motion-safe:animate-gold-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-emerald-300/[0.07] to-transparent"
              />
              <div className="relative z-10 space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/12 text-emerald-300 border border-emerald-500/30">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Earn +5 Karma Per Question</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Help Add Questions for Other Subjects
                </h2>
                <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl leading-relaxed">
                  Have practice MCQs from class or previous tests? Submit them here so everyone can practice, and earn{' '}
                  <strong className="text-emerald-400">+5 Scholar Karma</strong> for each approved question.
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1.5 text-[11px] font-mono">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 text-emerald-300">
                    <Zap className="w-3 h-3" />
                    +5 Karma / MCQ
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 text-cyan-300">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified Review
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 text-amber-300">
                    <Trophy className="w-3 h-3" />
                    Hall of Fame Points
                  </span>
                </div>
              </div>

              <Button
                size="lg"
                asChild
                className="w-full sm:w-auto h-11 px-6 text-xs sm:text-sm font-bold bg-prevu-accent hover:bg-prevu-accent-hover text-white rounded-xl shadow-lg shadow-prevu-accent/25 shrink-0 cursor-pointer"
              >
                <Link href="/cbt/contribute" className="flex items-center justify-center gap-2">
                  <span>Add Questions Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>

            {upcomingSubjectsList.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Upcoming Subjects Needed
                  </h3>
                  <span className="text-xs text-emerald-400 font-semibold">
                    +5 Karma per approved MCQ
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {upcomingSubjectsList.map(subject => {
                    const theme = categoryColors[subject.category] || categoryColors.core
                    return (
                      <div
                        key={subject.code}
                        className="p-5 rounded-2xl border border-prevu-surface-light bg-prevu-surface/80 flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-prevu-bg text-cyan-400 border border-prevu-surface-light">
                              {subject.code}
                            </span>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${theme.bg} ${theme.text} ${theme.border}`}>
                              {subject.categoryLabel}
                            </span>
                          </div>
                          <h4 className="text-base font-bold text-white">{subject.name}</h4>
                          <p className="text-xs text-prevu-text-muted line-clamp-2">{subject.description}</p>
                        </div>

                        <div className="pt-3 border-t border-prevu-surface-light/60 flex items-center justify-between gap-2">
                          <span className="text-xs text-prevu-text-muted">
                            {subject.totalQuestions} questions added so far
                          </span>
                          <Button
                            variant="outline"
                            size="sm"
                            asChild
                            className="h-9 px-3.5 text-xs font-semibold border-purple-500/35 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 hover:text-white rounded-xl cursor-pointer"
                          >
                            <Link href={`/cbt/contribute?subject=${encodeURIComponent(subject.code)}`}>
                              <PlusCircle className="w-3.5 h-3.5 mr-1.5" />
                              <span>Add MCQs</span>
                            </Link>
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* SUBJECT CHAPTERS & STUDIO DRAWER (Slide-over on Desktop, Sheet on Mobile) */}
      {/* ========================================================================= */}
      {isMounted &&
        createPortal(
          <AnimatePresence>
            {drawerSubject && (
              <div className="fixed inset-0 z-[90] flex justify-end items-end sm:items-stretch">
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setDrawerSubjectCode(null)}
                  className="fixed inset-0 bg-black/80 backdrop-blur-sm"
                />

                {/* Drawer / Bottom Sheet Panel */}
                <motion.aside
                  initial={{ opacity: 0, x: 40, y: 20 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  exit={{ opacity: 0, x: 40, y: 20 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                  className="relative z-10 w-full sm:max-w-xl max-h-[92dvh] sm:max-h-full sm:h-full bg-prevu-surface border-t sm:border-t-0 sm:border-l border-prevu-surface-light rounded-t-3xl sm:rounded-none shadow-2xl flex flex-col overflow-hidden"
                >
                  {/* Top Color Accent */}
                  <div className={`h-1.5 w-full bg-gradient-to-r ${drawerTheme.gradient} shrink-0`} />

                  {/* Mobile Drag Handle */}
                  <div className="flex justify-center pt-2 pb-0.5 bg-prevu-bg/60 sm:hidden shrink-0">
                    <div className="w-10 h-1 rounded-full bg-white/20" />
                  </div>

                  {/* Drawer Header */}
                  <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-b border-prevu-surface-light/80 bg-prevu-bg/60 flex items-center justify-between gap-2.5 shrink-0">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-prevu-surface text-cyan-400 border border-prevu-surface-light shrink-0">
                        {drawerSubject.code}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border truncate ${drawerTheme.bg} ${drawerTheme.text} ${drawerTheme.border}`}
                      >
                        {drawerSubject.categoryLabel}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setSharingSubject(drawerSubject)}
                        title="Share subject"
                        className="h-8 px-2.5 rounded-xl bg-prevu-surface hover:bg-emerald-500/15 border border-prevu-surface-light text-xs text-prevu-text-muted hover:text-emerald-400 flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Share</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setDrawerSubjectCode(null)}
                        aria-label="Close panel"
                        className="w-8 h-8 rounded-xl bg-prevu-surface hover:bg-white/10 border border-prevu-surface-light text-prevu-text-muted hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Scrollable Content */}
                  <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:pb-6 space-y-5 sm:space-y-6">
                    <div className="space-y-2">
                      <h2 className="text-xl sm:text-2xl font-black text-white leading-snug">
                        {drawerSubject.name}
                      </h2>
                      <p className="text-xs sm:text-sm text-prevu-text-muted leading-relaxed">
                        {drawerSubject.description}
                      </p>
                    </div>

                    {/* Quick Metrics */}
                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="p-3 rounded-2xl bg-prevu-bg/80 border border-prevu-surface-light">
                        <div className="text-[11px] text-prevu-text-muted">Total MCQs</div>
                        <div className="text-lg font-black text-white mt-0.5">{drawerSubject.totalQuestions}</div>
                      </div>
                      <div className="p-3 rounded-2xl bg-prevu-bg/80 border border-prevu-surface-light">
                        <div className="text-[11px] text-prevu-text-muted">Chapters</div>
                        <div className="text-lg font-black text-white mt-0.5">
                          {drawerTopics.length || drawerSubject.topics.length}
                        </div>
                      </div>
                      <div className="p-3 rounded-2xl bg-prevu-bg/80 border border-prevu-surface-light">
                        <div className="text-[11px] text-prevu-text-muted">Semester</div>
                        <div className="text-lg font-black text-white mt-0.5">Sem {drawerSubject.semester}</div>
                      </div>
                    </div>

                    {/* Full Subject Practice CTA */}
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-prevu-accent/20 via-prevu-bg to-prevu-bg border border-prevu-accent/45 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-prevu-accent text-white flex items-center justify-center shrink-0 mt-0.5">
                          <Shuffle className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">Full Subject Mock Test</div>
                          <p className="text-[11px] text-prevu-text-muted leading-relaxed">
                            Mix of all {drawerSubject.totalQuestions} questions. Pick count &amp; timer next.
                          </p>
                        </div>
                      </div>

                      <Button
                        type="button"
                        onClick={() => handleOpenConfig(drawerSubject, 'all')}
                        className="w-full sm:w-auto h-10 px-5 text-xs font-bold bg-prevu-accent hover:bg-prevu-accent-hover text-white rounded-xl shadow-md shadow-prevu-accent/25 cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Start Full Test</span>
                      </Button>
                    </div>

                    {/* Chapter-by-Chapter List */}
                    {drawerTopics.length > 0 && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-bold text-white">Practice by Chapter / Topic</h3>
                          <span className="text-[11px] font-mono text-cyan-300">{drawerTopics.length} Topics</span>
                        </div>

                        <div className="space-y-2.5">
                          {drawerTopics.map(topic => (
                            <button
                              key={topic.id}
                              type="button"
                              onClick={() => handleOpenConfig(drawerSubject, topic.id)}
                              className="w-full p-3.5 sm:p-4 rounded-2xl bg-prevu-bg/75 border border-prevu-surface-light hover:border-cyan-400/60 hover:bg-prevu-bg text-left transition-all cursor-pointer flex flex-col gap-1.5 group"
                            >
                              <div className="flex items-start justify-between gap-2.5 w-full">
                                <div className="text-xs sm:text-sm font-bold text-white group-hover:text-cyan-200 transition-colors leading-snug">
                                  {topic.name}
                                </div>
                                <span className="px-2.5 py-1 rounded-xl text-[11px] font-semibold bg-prevu-surface border border-prevu-surface-light text-cyan-300 group-hover:bg-cyan-500/15 group-hover:border-cyan-400/50 shrink-0 whitespace-nowrap">
                                  {topic.count} Qs →
                                </span>
                              </div>
                              {topic.description && (
                                <div className="text-[11px] sm:text-xs text-prevu-text-muted leading-relaxed">
                                  {topic.description}
                                </div>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Subject Rankings Preview */}
                    <div className="p-4 rounded-2xl bg-prevu-bg/70 border border-prevu-surface-light/80 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                          <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
                          Top Scorers ({drawerLeaderboard.length})
                        </span>
                        <button
                          type="button"
                          onClick={() => handleJumpToLeaderboard(drawerSubject.code)}
                          className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer shrink-0"
                        >
                          <span>Full Rankings</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {drawerLeaderboard.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {drawerLeaderboard.slice(0, 3).map((entry, idx) => (
                            <span
                              key={entry.userId + idx}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-prevu-surface border border-prevu-surface-light text-xs text-white max-w-full"
                            >
                              <span className="shrink-0">{idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'}</span>
                              <span className="font-medium break-words">{entry.userName}</span>
                              <strong className="text-emerald-400 shrink-0">{entry.percentage}%</strong>
                            </span>
                          ))}
                        </div>
                      ) : (
                        <div className="text-xs text-prevu-text-muted flex items-center gap-1.5">
                          <HelpCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          <span>No scores yet for {drawerSubject.code} — be the first to rank #1!</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}

      {/* ========================================================================= */}
      {/* MODALS                                                                    */}
      {/* ========================================================================= */}
      {activeSubject && (
        <CbtExamConfigModal
          subject={activeSubject}
          isOpen={isConfigOpen}
          initialTopicId={selectedTopicId}
          onClose={() => setIsConfigOpen(false)}
          onStartExam={handleStartExam}
        />
      )}

      {/* Auth Gate Modal */}
      {isMounted &&
        createPortal(
          <AnimatePresence>
            {showAuthModal && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[105] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 12 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="relative w-full max-w-md p-6 sm:p-8 rounded-3xl bg-prevu-surface border border-prevu-surface-light shadow-2xl text-center space-y-5 overflow-hidden"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 to-prevu-accent flex items-center justify-center text-white mx-auto shadow-lg shadow-purple-600/30">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-xl font-extrabold text-white tracking-tight">Sign In to Start Practice</h3>
                    <p className="text-xs text-prevu-text-muted leading-relaxed">
                      Create a free student account or sign in so we can save your scores, track your attempts, and add you to the campus rankings.
                    </p>
                  </div>

                  <div className="flex flex-col gap-2.5 pt-2">
                    <Button
                      asChild
                      className="w-full h-11 text-xs font-bold bg-prevu-accent text-white hover:bg-prevu-accent-hover shadow-lg rounded-2xl cursor-pointer"
                    >
                      <Link href="/signup?redirect=/cbt" className="flex items-center justify-center gap-2">
                        <span>Create Free Student Account</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </Button>

                    <Button
                      variant="outline"
                      asChild
                      className="w-full h-11 text-xs font-bold border-prevu-surface-light text-prevu-text-muted hover:text-white rounded-2xl cursor-pointer"
                    >
                      <Link href="/login?redirect=/cbt">
                        <span>Already Have an Account? Sign In</span>
                      </Link>
                    </Button>

                    <button
                      type="button"
                      onClick={() => setShowAuthModal(false)}
                      className="text-xs text-prevu-text-muted/70 hover:text-white transition-colors cursor-pointer pt-1"
                    >
                      Keep Browsing
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      {/* WhatsApp Share Modal */}
      {sharingSubject && (
        <CbtShareModal isOpen={!!sharingSubject} onClose={() => setSharingSubject(null)} subject={sharingSubject} />
      )}
    </div>
  )
}
