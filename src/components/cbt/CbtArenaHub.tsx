'use client'

import React, { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { generateTestQuestions, mergeSubjectsWithOverrides } from '@/lib/cbt/cbtRegistry'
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
  SlidersHorizontal,
  ChevronRight,
  Crown,
  BookOpen,
  Shuffle,
  HelpCircle,
  Sparkles
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import CbtExamConfigModal from './CbtExamConfigModal'
import CbtExamRunner from './CbtExamRunner'
import CbtFrontLeaderboard from './CbtFrontLeaderboard'
import CbtShareModal from './CbtShareModal'
import Link from 'next/link'

interface CbtArenaHubProps {
  isAuthenticated?: boolean
  initialLeaderboards?: Record<string, CbtLeaderboardEntry[]>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  approvedQuestions?: any[]
  subjectOverrides?: CbtSubjectOverride[]
  questionOverrides?: CbtQuestionOverride[]
}

type WorkspaceTab = 'portal' | 'leaderboard' | 'contribute'

export default function CbtArenaHub({
  isAuthenticated = false,
  initialLeaderboards = {},
  approvedQuestions = [],
  subjectOverrides = [],
  questionOverrides = []
}: CbtArenaHubProps) {
  const [activeWorkspace, setActiveWorkspace] = useState<WorkspaceTab>('portal')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState<string>('')

  const [inspectedSubjectCode, setInspectedSubjectCode] = useState<string>('')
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

  const subjects = useMemo(() => {
    return mergeSubjectsWithOverrides(subjectOverrides, questionOverrides, approvedQuestions, false)
  }, [subjectOverrides, questionOverrides, approvedQuestions])

  const readySubjectsList = useMemo(() => subjects.filter(s => s.isReady), [subjects])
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
      { id: 'all', label: 'All Subjects', badge: `${readySubjectsList.length}`, icon: Layers },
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
    const q = searchQuery.trim().toLowerCase()
    return readySubjectsList.filter(s => {
      const matchesCat = selectedCategory === 'all' || s.category === selectedCategory
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.categoryLabel.toLowerCase().includes(q) ||
        s.topics.some(t => t.toLowerCase().includes(q))
      return matchesCat && matchesQuery
    })
  }, [readySubjectsList, selectedCategory, searchQuery])

  useEffect(() => {
    if (liveFilteredSubjects.length === 0) return
    const existsInFiltered = liveFilteredSubjects.some(s => s.code === inspectedSubjectCode)
    if (!existsInFiltered) {
      setInspectedSubjectCode(liveFilteredSubjects[0].code)
    }
  }, [liveFilteredSubjects, inspectedSubjectCode])

  const inspectedSubject = useMemo(
    () => liveFilteredSubjects.find(s => s.code === inspectedSubjectCode) || liveFilteredSubjects[0] || null,
    [liveFilteredSubjects, inspectedSubjectCode]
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
        setInspectedSubjectCode(match.code)
        handleOpenConfig(match, 'all')
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subjects])

  const handleStartExam = (config: {
    questionCount: number
    timeLimitMinutes: number
    shuffleQuestions: boolean
    selectedTopic?: string
  }) => {
    if (!activeSubject) return
    setIsConfigOpen(false)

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
        onRetake={() => {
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

  const categoryColors: Record<string, { bg: string; text: string; border: string; bar: string; gradient: string }> = {
    'open-elective': {
      bg: 'bg-cyan-500/10',
      text: 'text-cyan-300',
      border: 'border-cyan-500/30',
      bar: 'bg-cyan-400',
      gradient: 'from-cyan-400 via-sky-500 to-indigo-500'
    },
    aptitude: {
      bg: 'bg-amber-500/10',
      text: 'text-amber-300',
      border: 'border-amber-500/30',
      bar: 'bg-amber-400',
      gradient: 'from-amber-400 via-orange-500 to-emerald-400'
    },
    uhv: {
      bg: 'bg-purple-500/10',
      text: 'text-purple-300',
      border: 'border-purple-500/30',
      bar: 'bg-purple-400',
      gradient: 'from-purple-400 via-fuchsia-500 to-indigo-500'
    },
    core: {
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-300',
      border: 'border-emerald-500/30',
      bar: 'bg-emerald-400',
      gradient: 'from-emerald-400 via-teal-400 to-cyan-400'
    }
  }

  const inspectedLeaderboard = inspectedSubject
    ? initialLeaderboards[inspectedSubject.code] || initialLeaderboards[inspectedSubject.code.toUpperCase()] || []
    : []
  const inspectedTopics = inspectedSubject?.topicsList?.filter(t => t.id !== 'all') || []
  const inspectedTheme = inspectedSubject
    ? categoryColors[inspectedSubject.category] || categoryColors.core
    : categoryColors.core

  return (
    <div className="space-y-6 pb-14">
      {/* ========================================================================= */}
      {/* 1. FRIENDLY HEADER + 3-STEP QUICK GUIDE + MAIN TABS */}
      {/* ========================================================================= */}
      <header className="rounded-3xl bg-prevu-surface/90 border border-prevu-surface-light p-5 sm:p-7 shadow-2xl backdrop-blur-2xl space-y-5 relative overflow-hidden">
        <div
          className="absolute -top-24 right-0 w-96 h-64 pointer-events-none rounded-full blur-[110px] opacity-25"
          style={{ background: 'radial-gradient(circle, rgba(139, 92, 246, 0.45), transparent 70%)' }}
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                CBT Practice &amp; Mock Tests
              </span>
              <span className="text-xs text-prevu-text-muted">
                <strong className="text-white">{readySubjectsList.length} Subjects Ready</strong> •{' '}
                <strong className="text-emerald-400">{totalVerifiedQuestions.toLocaleString()} Practice Questions</strong>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Choose a Subject &amp; Start Your Practice Test
            </h1>
            <p className="text-xs sm:text-sm text-prevu-text-muted max-w-2xl">
              Practice full timed mock exams or pick a single chapter at your own pace, then see where you rank among classmates.
            </p>
          </div>

          {/* 3 Simple Top Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-prevu-bg/90 border border-prevu-surface-light self-start lg:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setActiveWorkspace('portal')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeWorkspace === 'portal'
                  ? 'bg-prevu-accent text-white shadow-lg shadow-prevu-accent/25'
                  : 'text-prevu-text-muted hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Practice Tests</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                  activeWorkspace === 'portal' ? 'bg-white/20 text-white' : 'bg-prevu-surface text-emerald-400'
                }`}
              >
                {readySubjectsList.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveWorkspace('leaderboard')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeWorkspace === 'leaderboard'
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/25'
                  : 'text-prevu-text-muted hover:text-white'
              }`}
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>Rankings</span>
              {totalRankedEntries > 0 && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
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
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeWorkspace === 'contribute'
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25'
                  : 'text-prevu-text-muted hover:text-white'
              }`}
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Add MCQs</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                  activeWorkspace === 'contribute' ? 'bg-white/20 text-white' : 'bg-prevu-surface text-purple-300'
                }`}
              >
                +5 Karma
              </span>
            </button>
          </div>
        </div>

        {/* Plain-English 3-Step Guide (Only shown on Practice Tests tab for instant clarity) */}
        {activeWorkspace === 'portal' && (
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 border-t border-prevu-surface-light/60">
            <div className="px-3.5 py-2.5 rounded-2xl bg-prevu-bg/65 border border-prevu-surface-light/80 flex items-center gap-3">
              <span className="w-7 h-7 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 text-xs font-bold flex items-center justify-center shrink-0">
                1
              </span>
              <div className="text-xs">
                <span className="font-bold text-white">Pick a subject on the left</span>
                <span className="text-prevu-text-muted block text-[11px]">Use search or category buttons to find yours</span>
              </div>
            </div>

            <div className="px-3.5 py-2.5 rounded-2xl bg-prevu-bg/65 border border-prevu-surface-light/80 flex items-center gap-3">
              <span className="w-7 h-7 rounded-xl bg-purple-500/15 text-purple-300 border border-purple-500/30 text-xs font-bold flex items-center justify-center shrink-0">
                2
              </span>
              <div className="text-xs">
                <span className="font-bold text-white">Start full test or one topic</span>
                <span className="text-prevu-text-muted block text-[11px]">Choose how many questions &amp; minutes you want</span>
              </div>
            </div>

            <div className="px-3.5 py-2.5 rounded-2xl bg-prevu-bg/65 border border-prevu-surface-light/80 flex items-center gap-3">
              <span className="w-7 h-7 rounded-xl bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold flex items-center justify-center shrink-0">
                3
              </span>
              <div className="text-xs">
                <span className="font-bold text-white">Get instant answers &amp; rank</span>
                <span className="text-prevu-text-muted block text-[11px]">Review explanations and climb the rankings</span>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ========================================================================= */}
      {/* VIEW 1: FRIENDLY LANDSCAPE PRACTICE PORTAL */}
      {/* ========================================================================= */}
      <AnimatePresence mode="wait">
        {activeWorkspace === 'portal' && (
          <motion.div
            key="workspace-portal"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            {/* Friendly Category & Search Bar */}
            <div className="p-2.5 rounded-2xl bg-prevu-surface/80 border border-prevu-surface-light flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-2.5">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
                {categories.map(cat => {
                  const isSelected = selectedCategory === cat.id
                  const Icon = cat.icon
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
                        isSelected
                          ? 'bg-prevu-accent text-white shadow-md shadow-prevu-accent/25'
                          : 'text-prevu-text-muted hover:text-white hover:bg-prevu-bg/60'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{cat.label}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-prevu-bg border border-prevu-surface-light text-prevu-text-muted'
                        }`}
                      >
                        {cat.badge}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="relative w-full lg:w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-prevu-text-muted" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Type subject name (e.g. Excel, Psychology)..."
                    className="w-full h-9 pl-9 pr-8 bg-prevu-bg border border-prevu-surface-light rounded-xl text-xs text-white placeholder:text-prevu-text-muted/60 focus:border-prevu-accent focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-prevu-text-muted hover:text-white cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {(selectedCategory !== 'all' || searchQuery) && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('all')
                      setSearchQuery('')
                    }}
                    className="h-9 px-3 rounded-xl bg-prevu-bg border border-prevu-surface-light text-xs font-semibold text-purple-300 hover:text-white flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Show All</span>
                  </button>
                )}
              </div>
            </div>

            {/* LANDSCAPE SPLIT: LEFT SUBJECT LIST | RIGHT FRIENDLY SUBJECT DETAILS */}
            {liveFilteredSubjects.length > 0 && inspectedSubject ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* LEFT COLUMN: Clean Subject Picker */}
                <aside className="lg:col-span-5 rounded-3xl bg-prevu-surface/85 border border-prevu-surface-light overflow-hidden shadow-xl">
                  <div className="px-4 py-3.5 border-b border-prevu-surface-light/80 bg-prevu-bg/50 flex items-center justify-between">
                    <span className="text-xs font-bold text-white">
                      Step 1: Select Your Subject ({liveFilteredSubjects.length})
                    </span>
                    <span className="text-[11px] text-prevu-text-muted hidden sm:inline">
                      Tap any subject
                    </span>
                  </div>

                  <div className="p-2.5 space-y-2 max-h-[650px] overflow-y-auto scrollbar-thin scrollbar-thumb-prevu-surface-light">
                    {liveFilteredSubjects.map(subject => {
                      const isActive = subject.code === inspectedSubject.code
                      const theme = categoryColors[subject.category] || categoryColors.core
                      const entries = initialLeaderboards[subject.code] || initialLeaderboards[subject.code.toUpperCase()] || []
                      const topEntry = entries[0] || null
                      const moduleCount = subject.topicsList?.filter(t => t.id !== 'all').length || 0

                      return (
                        <button
                          key={subject.code}
                          type="button"
                          onClick={() => setInspectedSubjectCode(subject.code)}
                          className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                            isActive
                              ? 'bg-prevu-accent/15 border-prevu-accent shadow-md shadow-prevu-accent/10 ring-1 ring-prevu-accent/50'
                              : 'bg-prevu-bg/55 border-prevu-surface-light/70 hover:bg-prevu-bg/90 hover:border-prevu-surface-light'
                          }`}
                        >
                          <span className={`w-1.5 self-stretch rounded-full shrink-0 ${theme.bar}`} />

                          <div className="min-w-0 flex-1 space-y-1">
                            {/* Put human subject name FIRST so it's immediately readable */}
                            <div className={`text-sm font-bold leading-snug line-clamp-1 ${isActive ? 'text-white' : 'text-prevu-text'}`}>
                              {subject.name}
                            </div>

                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-prevu-text-muted">
                              <span className="font-mono font-semibold text-cyan-400">{subject.code}</span>
                              <span>•</span>
                              <span className="text-emerald-400 font-semibold">{subject.totalQuestions} Questions</span>
                              {moduleCount > 0 && (
                                <>
                                  <span>•</span>
                                  <span>{moduleCount} Topics</span>
                                </>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {topEntry && (
                              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-semibold bg-amber-500/10 border border-amber-500/25 text-amber-300">
                                <Crown className="w-3 h-3 text-amber-400" />
                                {topEntry.percentage}%
                              </span>
                            )}
                            <ChevronRight
                              className={`w-4 h-4 transition-transform ${
                                isActive ? 'text-white translate-x-0.5' : 'text-prevu-text-muted/60'
                              }`}
                            />
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </aside>

                {/* RIGHT COLUMN: Friendly Exam Setup & Topics */}
                <main className="lg:col-span-7 rounded-3xl bg-prevu-surface/90 border border-prevu-surface-light overflow-hidden shadow-2xl">
                  <div className={`h-1.5 w-full bg-gradient-to-r ${inspectedTheme.gradient}`} />

                  <div className="p-5 sm:p-7 space-y-6">
                    {/* Subject Title + Helpful Info */}
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${inspectedTheme.bg} ${inspectedTheme.text} ${inspectedTheme.border}`}
                          >
                            {inspectedSubject.categoryLabel}
                          </span>
                          <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-prevu-bg text-cyan-400 border border-prevu-surface-light">
                            {inspectedSubject.code}
                          </span>
                          <span className="text-xs text-prevu-text-muted">
                            Semester {inspectedSubject.semester}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleJumpToLeaderboard(inspectedSubject.code)}
                            className="h-8 px-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-xs font-semibold text-amber-300 flex items-center gap-1.5 cursor-pointer transition-colors"
                          >
                            <Trophy className="w-3.5 h-3.5 text-amber-400" />
                            <span>View Rankings ({inspectedLeaderboard.length})</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setSharingSubject(inspectedSubject)}
                            title="Share with friends"
                            className="h-8 px-2.5 rounded-xl bg-prevu-bg hover:bg-emerald-500/15 border border-prevu-surface-light text-xs text-prevu-text-muted hover:text-emerald-400 flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            <Share2 className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Share</span>
                          </button>
                        </div>
                      </div>

                      <div>
                        <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                          {inspectedSubject.name}
                        </h2>
                        <p className="text-xs sm:text-sm text-prevu-text-muted leading-relaxed mt-1">
                          {inspectedSubject.description}
                        </p>
                      </div>
                    </div>

                    {/* 3 Simple At-a-Glance Numbers */}
                    <div className="grid grid-cols-3 gap-3">
                      <div className="p-3.5 rounded-2xl bg-prevu-bg/75 border border-prevu-surface-light">
                        <div className="text-[11px] text-prevu-text-muted flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Total MCQs</span>
                        </div>
                        <div className="text-lg sm:text-xl font-black text-white mt-0.5">
                          {inspectedSubject.totalQuestions}
                        </div>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-prevu-bg/75 border border-prevu-surface-light">
                        <div className="text-[11px] text-prevu-text-muted flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Topics</span>
                        </div>
                        <div className="text-lg sm:text-xl font-black text-white mt-0.5">
                          {inspectedTopics.length || inspectedSubject.topics.length}
                        </div>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-prevu-bg/75 border border-prevu-surface-light">
                        <div className="text-[11px] text-prevu-text-muted flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-purple-400" />
                          <span>Suggested Pace</span>
                        </div>
                        <div className="text-sm sm:text-base font-bold text-white mt-1">
                          ~1.5 min / Q
                        </div>
                      </div>
                    </div>

                    {/* STEP 2A: BIG OBVIOUS PRIMARY START BOX */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-prevu-accent/20 via-prevu-bg/90 to-prevu-bg border border-prevu-accent/45 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-prevu-accent text-white flex items-center justify-center shrink-0 shadow-md shadow-prevu-accent/30 mt-0.5">
                          <Shuffle className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm sm:text-base font-bold text-white">
                            Start Full Subject Mock Test
                          </div>
                          <p className="text-xs text-prevu-text-muted mt-0.5">
                            Practices a mix of all {inspectedSubject.totalQuestions} questions. You can pick question count and time next.
                          </p>
                        </div>
                      </div>

                      <Button
                        type="button"
                        onClick={() => handleOpenConfig(inspectedSubject, 'all')}
                        className="h-11 px-6 text-xs sm:text-sm font-bold bg-prevu-accent hover:bg-prevu-accent-hover text-white rounded-xl shadow-lg shadow-prevu-accent/25 cursor-pointer flex items-center justify-center gap-2 shrink-0"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        <span>Start Full Test</span>
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>

                    {/* STEP 2B: PRACTICE ONE SPECIFIC CHAPTER / TOPIC */}
                    {inspectedTopics.length > 0 && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-sm font-bold text-white">
                              Or Practice Just One Chapter / Topic
                            </h3>
                            <p className="text-[11px] text-prevu-text-muted">
                              Click any topic below to start a test with questions only from that chapter.
                            </p>
                          </div>
                          <span className="text-xs font-mono text-cyan-300 font-semibold shrink-0">
                            {inspectedTopics.length} Topics
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {inspectedTopics.map(topic => (
                            <button
                              key={topic.id}
                              type="button"
                              onClick={() => handleOpenConfig(inspectedSubject, topic.id)}
                              className="p-3.5 rounded-2xl bg-prevu-bg/70 border border-prevu-surface-light hover:border-cyan-400/60 hover:bg-prevu-bg text-left transition-all cursor-pointer flex items-center justify-between gap-3 group"
                            >
                              <div className="min-w-0 space-y-0.5">
                                <div className="text-xs font-bold text-white group-hover:text-cyan-200 transition-colors leading-snug">
                                  {topic.name}
                                </div>
                                {topic.description && (
                                  <div className="text-[11px] text-prevu-text-muted line-clamp-1">
                                    {topic.description}
                                  </div>
                                )}
                              </div>
                              <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-prevu-surface border border-prevu-surface-light text-cyan-300 group-hover:bg-cyan-500/15 group-hover:border-cyan-400/50 shrink-0">
                                {topic.count} Qs →
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Friendly Topper Preview Footer */}
                    <div className="pt-4 border-t border-prevu-surface-light/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      {inspectedLeaderboard.length > 0 ? (
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-bold text-amber-300 flex items-center gap-1.5">
                            <Trophy className="w-4 h-4 text-amber-400" />
                            Top Scorers:
                          </span>
                          {inspectedLeaderboard.slice(0, 3).map((entry, idx) => (
                            <span
                              key={entry.userId + idx}
                              className="px-2.5 py-1 rounded-lg bg-prevu-bg border border-prevu-surface-light text-xs text-white"
                            >
                              {idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'} {entry.userName}{' '}
                              <strong className="text-emerald-400">{entry.percentage}%</strong>
                            </span>
                          ))}
                        </div>
                      ) : (
                        <div className="text-xs text-prevu-text-muted flex items-center gap-1.5">
                          <HelpCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                          <span>No scores yet for {inspectedSubject.name} — be the first to rank #1!</span>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => handleJumpToLeaderboard(inspectedSubject.code)}
                        className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 shrink-0 cursor-pointer"
                      >
                        <span>Open Full Rankings</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </main>
              </div>
            ) : (
              <div className="p-10 rounded-3xl bg-prevu-surface/60 border border-prevu-surface-light text-center space-y-3">
                <Search className="w-8 h-8 text-prevu-text-muted mx-auto" />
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
        {/* VIEW 2: RANKINGS */}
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
        {/* VIEW 3: ADD QUESTIONS & UPCOMING SUBJECTS */}
        {/* ========================================================================= */}
        {activeWorkspace === 'contribute' && (
          <motion.div
            key="workspace-contribute"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-purple-950/60 via-prevu-surface to-prevu-bg border border-purple-500/35 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Earn +5 Karma Per Question</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white">
                  Help Add Questions for Other Subjects
                </h2>
                <p className="text-xs sm:text-sm text-prevu-text-muted max-w-2xl leading-relaxed">
                  Have practice MCQs from class or previous tests? Submit them here so everyone can practice, and earn{' '}
                  <strong className="text-emerald-400">+5 Scholar Karma</strong> for each approved question.
                </p>
              </div>

              <Button
                size="lg"
                asChild
                className="h-11 px-6 text-xs sm:text-sm font-bold bg-prevu-accent hover:bg-prevu-accent-hover text-white rounded-xl shadow-lg shadow-prevu-accent/25 shrink-0 cursor-pointer"
              >
                <Link href="/cbt/contribute" className="flex items-center gap-2">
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
      {/* MODALS */}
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
      <AnimatePresence>
        {showAuthModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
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
      </AnimatePresence>

      {/* WhatsApp Share Modal */}
      {sharingSubject && (
        <CbtShareModal isOpen={!!sharingSubject} onClose={() => setSharingSubject(null)} subject={sharingSubject} />
      )}
    </div>
  )
}
