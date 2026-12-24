'use client'

import { useState, useEffect, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Card, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import SpotlightCard from '@/components/ui/kinetic/SpotlightCard'
import BorderBeam from '@/components/ui/kinetic/BorderBeam'
import {
  BookOpen,
  Bookmark,
  HelpCircle,
  Upload,
  Search,
  X,
  FileQuestion,
  MessageSquarePlus,
  ArrowRight,
  Target,
  GraduationCap,
  Sparkles,
  Zap,
  ChevronDown,
  LayoutGrid,
  List,
  Image as ImageIcon
} from 'lucide-react'
import Link from 'next/link'
import { ResourceCard } from '@/components/ResourceCard'
import DashboardSideRail, { DashboardTabType } from './DashboardSideRail'
import DashboardInsightsStrip from './DashboardInsightsStrip'
import QuickResumeBar from './QuickResumeBar'
import ExamCountdownWidget from './ExamCountdownWidget'
import AcademicCalendarModal from './AcademicCalendarModal'
import ExamBlueprintModal from './ExamBlueprintModal'
import RecentlyViewedBar from './RecentlyViewedBar'
import SavedPapersList from './SavedPapersList'
import PaperRequestsBoard from './PaperRequestsBoard'
import StudentCbtHistoryTab from './StudentCbtHistoryTab'
import { UserCbtHistoryItem } from '@/lib/cbt/actions'

interface StudentDashboardTabsProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  userProfile: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  myResources: any[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  savedResources: any[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  paperRequests: any[]
  cbtAttempts?: UserCbtHistoryItem[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  liveResources?: any[]
  initialTab?: string
  initialAction?: string
}

const gridStagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.05
    }
  }
}

const gridCardItem = {
  hidden: { opacity: 0, y: 14, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring' as const, stiffness: 320, damping: 24 }
  }
}

export default function StudentDashboardTabs({
  userProfile,
  myResources,
  savedResources,
  paperRequests,
  cbtAttempts = [],
  liveResources = [],
  initialTab = 'browse',
  initialAction
}: StudentDashboardTabsProps) {
  const searchParams = useSearchParams()
  const validTabs: DashboardTabType[] = ['browse', 'saved', 'cbt-history', 'requests', 'my-uploads']
  const paramTab = searchParams.get('tab') as DashboardTabType
  const [userSelectedTab, setUserSelectedTab] = useState<DashboardTabType | null>(null)

  // Derive active tab from user selection, URL parameter, or initial tab fallback
  const activeTab: DashboardTabType = userSelectedTab && validTabs.includes(userSelectedTab)
    ? userSelectedTab
    : (paramTab && validTabs.includes(paramTab)
      ? paramTab
      : (validTabs.includes(initialTab as DashboardTabType) ? (initialTab as DashboardTabType) : 'browse'))

  const handleTabChange = (newTab: DashboardTabType) => {
    setUserSelectedTab(newTab)
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      url.searchParams.set('tab', newTab)
      url.searchParams.delete('action')
      window.history.replaceState(null, '', url.toString())
    }
  }

  // Listen for Hero Stat Card click events to jump cleanly between tabs
  useEffect(() => {
    const onSwitchTab = (e: Event) => {
      const detail = (e as CustomEvent<DashboardTabType>).detail
      if (detail && validTabs.includes(detail)) {
        handleTabChange(detail)
      }
    }
    window.addEventListener('prevu-switch-tab', onSwitchTab)
    return () => window.removeEventListener('prevu-switch-tab', onSwitchTab)
  }, [])

  // Dashboard in-page search & filter states
  const userSem = userProfile?.current_semester || 1
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSemester, setSelectedSemester] = useState<number | 'ALL'>(userSem)
  const [selectedPattern, setSelectedPattern] = useState<string>('ALL')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showThumbnails, setShowThumbnails] = useState<boolean>(false)
  const [expandedMobileSubject, setExpandedMobileSubject] = useState<string | null>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const paperGridRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  // Keep paper cards immediately visible (avoids ScrollTrigger opacity:0 blank gaps)
  const _unusedPaperGridRef = paperGridRef
  void _unusedPaperGridRef
  void prefersReduced
  void gsap
  void ScrollTrigger

  // Press '/' anywhere (outside inputs) to focus paper search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== '/' || activeTab !== 'browse') return
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || (e.target as HTMLElement)?.isContentEditable) return
      e.preventDefault()
      searchInputRef.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeTab])

  const hasCustomFilters = Boolean(searchQuery) || selectedSemester !== userSem || selectedPattern !== 'ALL'
  const resetFilters = () => {
    setSearchQuery('')
    setSelectedSemester(userSem)
    setSelectedPattern('ALL')
  }

  // Filter live resources
  const filteredLiveResources = liveResources.filter(r => {
    const term = searchQuery.toLowerCase().trim()
    const matchesSearch = !term ||
      r.subjects?.name?.toLowerCase().includes(term) ||
      r.subjects?.code?.toLowerCase().includes(term) ||
      r.exam_types?.name?.toLowerCase().includes(term) ||
      String(r.exam_year || '').includes(term)

    const matchesSem = selectedSemester === 'ALL' || r.subjects?.semester === selectedSemester
    const matchesPattern = selectedPattern === 'ALL' || r.exam_types?.name === selectedPattern

    return matchesSearch && matchesSem && matchesPattern
  })

  const savedResourceIds = savedResources.map(s => s.id)

  const tabItems: {
    id: DashboardTabType
    label: string
    icon: React.ComponentType<{ className?: string }>
    badge?: string | number
    activeGradient?: string
    iconClass?: string
  }[] = [
    {
      id: 'browse',
      label: 'Study Hub',
      icon: BookOpen,
      badge: liveResources.length > 0 ? `Sem ${userSem} (${liveResources.length})` : undefined
    },
    {
      id: 'saved',
      label: 'Saved Papers',
      icon: Bookmark,
      badge: savedResources.length > 0 ? savedResources.length : undefined
    },
    {
      id: 'cbt-history',
      label: 'CBT Mock Records',
      icon: Zap,
      badge: cbtAttempts.length > 0 ? cbtAttempts.length : undefined,
      activeGradient: 'from-amber-500 to-amber-600 shadow-amber-500/25',
      iconClass: 'text-amber-400'
    },
    {
      id: 'requests',
      label: 'Paper Requests',
      icon: HelpCircle,
      badge: paperRequests.length > 0 ? paperRequests.length : undefined
    },
    {
      id: 'my-uploads',
      label: 'My Contributions',
      icon: Upload,
      badge: myResources.length > 0 ? myResources.length : undefined
    }
  ]

  return (
    <div className="space-y-8">
      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* ZONE B: SMART TWO-COLUMN LAYOUT (SIDEBAR RAIL + MAIN WORKSPACE) */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <div id="workspace-zone" className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Left Navigation & Academic Rail (Desktop 1024px+) */}
        <DashboardSideRail
          activeTab={activeTab}
          onTabChange={handleTabChange}
          userSem={userSem}
          counts={{
            browse: liveResources.length,
            saved: savedResources.length,
            cbt: cbtAttempts.length,
            requests: paperRequests.length,
            uploads: myResources.length
          }}
          footer={<RecentlyViewedBar compact />}
        />

        {/* Right Main Content Column */}
        <div className="flex-1 min-w-0 w-full space-y-6">
          {/* Mobile/Tablet Tab Switcher (hidden on lg+ where Left Sidebar handles navigation) */}
          <div className="lg:hidden p-1 rounded-xl bg-[#080c0a] border border-white/[0.07] overflow-x-auto scrollbar-thin">
            <div className="flex items-center gap-1 min-w-max">
              {tabItems.map((tab) => {
                const Icon = tab.icon
                const isActive = activeTab === tab.id

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabChange(tab.id)}
                    className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'text-white'
                        : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.03]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="top-tab-pill-indicator"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-emerald-500/15 border border-emerald-500/30"
                      />
                    )}
                    <Icon
                      className={`relative z-10 w-3.5 h-3.5 ${
                        isActive ? 'text-emerald-400' : 'text-zinc-500'
                      }`}
                    />
                    <span className="relative z-10">{tab.label}</span>
                    {tab.badge !== undefined && (
                      <span className="relative z-10 text-[10px] font-mono tabular-nums text-zinc-400">
                        {tab.badge}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Animated Tab Content Area */}
          <AnimatePresence mode="wait">
            {/* ------------------------------------------------------------ */}
            {/* TAB 1: LIVE QUESTION PAPERS & IN-DASHBOARD BROWSING */}
            {/* ------------------------------------------------------------ */}
            {activeTab === 'browse' && (
              <motion.div
                key="tab-browse"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                {/* Mobile/Tablet Only: Compact Exam Countdown + Quick Tools (already in Left Rail on lg+) */}
                <div className="lg:hidden space-y-4">
                  <ExamCountdownWidget semester={userSem} compact />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-[#080c0a] border border-white/[0.07]">
                    <div>
                      <h2 className="text-xs font-medium text-white">Quick tools</h2>
                      <p className="text-[11px] text-zinc-500 mt-0.5">
                        CU calendar, blueprints and exam prep
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Button size="sm" variant="outline" asChild className="h-8 text-xs bg-[#0d1210] border-white/[0.09] hover:border-emerald-500/35 text-zinc-200 hover:text-white">
                        <Link href="/exam-prep">
                          <Target className="w-3.5 h-3.5 mr-1 text-emerald-400" strokeWidth={1.6} /> Exam prep
                        </Link>
                      </Button>
                      <Button size="sm" variant="outline" asChild className="h-8 text-xs bg-[#0d1210] border-white/[0.09] hover:border-emerald-500/35 text-zinc-200 hover:text-white">
                        <Link href="/subjects">
                          <GraduationCap className="w-3.5 h-3.5 mr-1 text-emerald-400" strokeWidth={1.6} /> Catalog
                        </Link>
                      </Button>
                      <AcademicCalendarModal semester={userSem} />
                      <ExamBlueprintModal semester={userSem} />
                    </div>
                  </div>
                </div>

                {/* Quick Resume Bar (Latest Paper / CBT Mock) */}
                <QuickResumeBar />

                {/* Real-Data Insights Strip: Vault Breakdown Chart + CBT Readiness Gauge */}
                <DashboardInsightsStrip
                  liveResources={liveResources}
                  cbtAttempts={cbtAttempts}
                  userSem={userSem}
                  onSelectPattern={(pattern) => setSelectedPattern(pattern)}
                  onOpenCbtTab={() => handleTabChange('cbt-history')}
                />

                {/* Search & Filter Command Bar */}
                <div className="relative overflow-hidden space-y-3 p-3.5 sm:p-4 rounded-xl bg-black/35 backdrop-blur-xl border border-white/[0.08]">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/35 to-transparent" />
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    {/* Search Bar */}
                    <div className="relative flex-1 group">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-emerald-400 transition-colors" strokeWidth={1.6} />
                      <input
                        ref={searchInputRef}
                        type="text"
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        placeholder="Search by subject, code (e.g. 23CST-201), or year"
                        className="w-full h-9 pl-9 pr-12 bg-[#0d1210] border border-white/[0.08] hover:border-white/[0.15] focus:border-emerald-500/50 rounded-lg text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none transition-colors"
                      />
                      {searchQuery ? (
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          aria-label="Clear search"
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white p-1 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <kbd className="hidden sm:inline-flex items-center justify-center absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono text-zinc-500 bg-white/[0.04] border border-white/[0.08] rounded pointer-events-none group-focus-within:opacity-0 transition-opacity">
                          /
                        </kbd>
                      )}
                    </div>

                    {/* Full Archive Link */}
                    <Link
                      href="/browse"
                      className="inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-lg bg-[#0d1210] hover:bg-white/[0.05] border border-white/[0.08] hover:border-emerald-500/35 text-xs font-medium text-zinc-200 shrink-0 transition-colors"
                    >
                      <span>Full archive</span>
                      <ArrowRight className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.6} />
                    </Link>
                  </div>

                  {/* Semester & Exam Pattern Filter Strip */}
                  <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-2.5 pt-2.5 border-t border-white/[0.06]">
                    {/* Semester Switcher */}
                    <div className="flex items-center gap-1 overflow-x-auto scrollbar-thin text-xs py-0.5">
                      <span className="text-[11px] font-medium text-zinc-500 shrink-0 mr-1.5">
                        Sem
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedSemester('ALL')}
                        className={`relative px-2.5 h-7 rounded-md text-xs font-medium transition-colors shrink-0 cursor-pointer ${
                          selectedSemester === 'ALL'
                            ? 'text-[#031008]'
                            : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                        }`}
                      >
                        {selectedSemester === 'ALL' && (
                          <motion.span
                            layoutId="dash-sem-pill"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-md bg-emerald-400 shadow-[0_0_12px_-2px_rgba(52,211,153,0.65)]"
                          />
                        )}
                        <span className="relative z-10">All</span>
                      </button>
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSelectedSemester(s)}
                          className={`relative px-2.5 h-7 rounded-md text-xs font-mono tabular-nums font-medium transition-colors shrink-0 cursor-pointer ${
                            selectedSemester === s
                              ? 'text-[#031008]'
                              : userSem === s
                                ? 'text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/15'
                                : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                          }`}
                        >
                          {selectedSemester === s && (
                            <motion.span
                              layoutId="dash-sem-pill"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 rounded-md bg-emerald-400 shadow-[0_0_12px_-2px_rgba(52,211,153,0.65)]"
                            />
                          )}
                          <span className="relative z-10">{s}</span>
                        </button>
                      ))}
                    </div>

                    {/* Pattern Filter Pills */}
                    <div className="flex items-center gap-1 shrink-0 text-xs flex-wrap">
                      {['ALL', 'MST1', 'MST2', 'EST'].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setSelectedPattern(type)}
                          className={`relative px-2.5 h-7 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                            selectedPattern === type
                              ? 'text-emerald-300'
                              : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                          }`}
                        >
                          {selectedPattern === type && (
                            <motion.span
                              layoutId="dash-pattern-pill"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 rounded-md bg-emerald-500/15 border border-emerald-500/30"
                            />
                          )}
                          <span className="relative z-10">
                            {type === 'ALL' ? 'All types' : type === 'MST1' ? 'MST 1' : type === 'MST2' ? 'MST 2' : 'EST'}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Live Papers Grid */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                      <span>Verified question papers</span>
                      <span className="text-xs font-mono tabular-nums text-emerald-400">
                        {filteredLiveResources.length}
                      </span>
                    </h3>

                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={() => setShowThumbnails((v) => !v)}
                        className={`inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                          showThumbnails
                            ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                            : 'bg-[#080c0a] text-zinc-400 border-white/[0.08] hover:text-white'
                        }`}
                      >
                        <ImageIcon className="w-3.5 h-3.5" strokeWidth={1.6} />
                        <span>Thumbnails</span>
                      </button>

                      <div className="hidden md:flex items-center p-0.5 rounded-lg bg-[#080c0a] border border-white/[0.08]">
                        <button
                          type="button"
                          onClick={() => setViewMode('grid')}
                          aria-label="Grid view"
                          className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                            viewMode === 'grid'
                              ? 'bg-emerald-500 text-[#041109]'
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          <LayoutGrid className="w-3.5 h-3.5" strokeWidth={1.6} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setViewMode('list')}
                          aria-label="List view"
                          className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                            viewMode === 'list'
                              ? 'bg-emerald-500 text-[#041109]'
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          <List className="w-3.5 h-3.5" strokeWidth={1.6} />
                        </button>
                      </div>

                      {hasCustomFilters && (
                        <button
                          type="button"
                          onClick={resetFilters}
                          className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg text-xs font-medium text-zinc-400 hover:text-white bg-[#080c0a] border border-white/[0.08] hover:border-emerald-500/35 transition-colors cursor-pointer"
                        >
                          <X className="w-3 h-3" strokeWidth={1.6} />
                          <span>Reset to Sem {userSem}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {filteredLiveResources.length > 0 ? (
                    <>
                      {/* Mobile Subject Folder Accordions (Prevents long duplicate vertical lists) */}
                      <div className="md:hidden space-y-2.5">
                        {Object.entries(
                          filteredLiveResources.reduce<Record<string, typeof filteredLiveResources>>((acc, res) => {
                            const key = res.subjects?.name || 'Other Subject'
                            if (!acc[key]) acc[key] = []
                            acc[key].push(res)
                            return acc
                          }, {})
                        ).map(([subjectName, groupResources], idx) => {
                          const firstCode = groupResources[0]?.subjects?.code
                          const isExpanded =
                            expandedMobileSubject === null ? idx === 0 : expandedMobileSubject === subjectName

                          return (
                            <div
                              key={subjectName}
                              className="rounded-2xl border border-prevu-surface-light bg-prevu-surface/80 overflow-hidden"
                            >
                              <button
                                type="button"
                                onClick={() => setExpandedMobileSubject(isExpanded ? '__none__' : subjectName)}
                                className="w-full p-3.5 flex items-center justify-between gap-2 text-left cursor-pointer hover:bg-prevu-surface-elevated/40 transition-colors"
                              >
                                <div className="min-w-0 flex-1">
                                  <div className="text-xs font-bold text-white truncate">{subjectName}</div>
                                  <div className="text-[10px] font-mono text-prevu-text-muted mt-0.5 flex items-center gap-1.5">
                                    {firstCode && <span className="text-emerald-400">{firstCode}</span>}
                                    {firstCode && <span>•</span>}
                                    <span>
                                      {groupResources.length} {groupResources.length === 1 ? 'File' : 'Files'}
                                    </span>
                                  </div>
                                </div>
                                <ChevronDown
                                  className={`w-4 h-4 text-prevu-text-muted shrink-0 transition-transform duration-200 ${
                                    isExpanded ? 'rotate-180 text-emerald-400' : ''
                                  }`}
                                />
                              </button>

                              <AnimatePresence initial={false}>
                                {isExpanded && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                                    className="overflow-hidden border-t border-prevu-surface-light/50"
                                  >
                                    <div className="p-3 pt-0 space-y-3">
                                      {groupResources.map((resource) => (
                                        <div key={resource.id} className="pt-2.5">
                                          <ResourceCard
                                            resource={resource}
                                            isBookmarked={savedResourceIds.includes(resource.id)}
                                            showThumbnail={showThumbnails}
                                          />
                                        </div>
                                      ))}
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          )
                        })}
                      </div>

                      {/* Desktop Grid / List */}
                      <motion.div
                        ref={paperGridRef}
                        key={`grid-${selectedSemester}-${selectedPattern}-${viewMode}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className={`hidden md:grid gap-4 ${
                          viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'
                        }`}
                      >
                        {filteredLiveResources.map((resource, idx) => (
                          <motion.div
                            key={resource.id}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            whileHover={{ y: -2 }}
                            transition={{ duration: 0.24, delay: Math.min(idx * 0.035, 0.28), ease: [0.22, 1, 0.36, 1] }}
                            className="h-full"
                          >
                            <SpotlightCard
                              className="h-full rounded-xl"
                              spotlightColor="rgba(16, 185, 129, 0.11)"
                            >
                              <ResourceCard
                                resource={resource}
                                isBookmarked={savedResourceIds.includes(resource.id)}
                                showThumbnail={showThumbnails}
                                compact={viewMode === 'list'}
                              />
                            </SpotlightCard>
                          </motion.div>
                        ))}
                      </motion.div>
                    </>
                  ) : (
                    <div className="text-center py-14 border border-dashed border-white/[0.1] bg-[#080c0a] rounded-xl px-6 space-y-3 max-w-md mx-auto">
                      <div className="w-11 h-11 rounded-xl bg-[#0d1210] border border-white/[0.08] flex items-center justify-center mx-auto text-emerald-400">
                        <FileQuestion className="w-5 h-5" strokeWidth={1.6} />
                      </div>
                      <h4 className="text-sm font-semibold text-white">No papers found</h4>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {searchQuery
                          ? `No papers match "${searchQuery}". Post a request to your batchmates.`
                          : 'No question papers found for this semester filter.'}
                      </p>
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => handleTabChange('requests')}
                          className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#041109] text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <MessageSquarePlus className="w-3.5 h-3.5" strokeWidth={1.8} />
                          <span>Request this paper</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* ------------------------------------------------------------ */}
            {/* TAB 2: SAVED PAPERS & BOOKMARKS */}
            {/* ------------------------------------------------------------ */}
            {activeTab === 'saved' && (
              <motion.div
                key="tab-saved"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4"
              >
                <SavedPapersList resources={savedResources} />
              </motion.div>
            )}

            {/* ------------------------------------------------------------ */}
            {/* TAB 3: CBT MOCK EXAMS & ACCURACY HISTORY */}
            {/* ------------------------------------------------------------ */}
            {activeTab === 'cbt-history' && (
              <motion.div
                key="tab-cbt-history"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4"
              >
                <StudentCbtHistoryTab attempts={cbtAttempts} />
              </motion.div>
            )}

            {/* ------------------------------------------------------------ */}
            {/* TAB 4: PAPER REQUESTS BOARD */}
            {/* ------------------------------------------------------------ */}
            {activeTab === 'requests' && (
              <motion.div
                key="tab-requests"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4"
              >
                <PaperRequestsBoard
                  requests={paperRequests}
                  autoOpenModal={initialAction === 'new' || searchParams.get('action') === 'new'}
                />
              </motion.div>
            )}

            {/* ------------------------------------------------------------ */}
            {/* TAB 5: MY UPLOADS & CONTRIBUTIONS */}
            {/* ------------------------------------------------------------ */}
            {activeTab === 'my-uploads' && (
              <motion.div
                key="tab-my-uploads"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between pb-4 border-b border-white/[0.07]">
                  <div>
                    <h2 className="text-sm font-semibold text-white">My contributions</h2>
                    <p className="text-xs text-zinc-400 mt-0.5">Track approval status for papers you uploaded.</p>
                  </div>
                  <Link
                    href="/upload"
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#041109] text-xs font-semibold transition-colors shrink-0"
                  >
                    <Upload className="w-3.5 h-3.5" strokeWidth={1.8} />
                    <span>Upload paper</span>
                  </Link>
                </div>

                {myResources.length === 0 ? (
                  <div className="text-center py-14 border border-dashed border-white/[0.1] bg-[#080c0a] rounded-xl px-6 space-y-3 max-w-md mx-auto">
                    <Upload className="w-6 h-6 text-zinc-500 mx-auto" strokeWidth={1.6} />
                    <h3 className="text-sm font-semibold text-white">No uploads yet</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Share past year question papers or notes to help classmates prepare.
                    </p>
                    <Link
                      href="/upload"
                      className="inline-flex items-center h-9 px-4 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#041109] text-xs font-semibold transition-colors"
                    >
                      Upload first paper
                    </Link>
                  </div>
                ) : (
                  <motion.div
                    variants={gridStagger}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5"
                  >
                    {myResources.map((resource) => (
                      <motion.div
                        key={resource.id}
                        variants={gridCardItem}
                        className="h-full"
                      >
                        <SpotlightCard className="h-full rounded-xl" spotlightColor="rgba(16, 185, 129, 0.09)">
                          <Card className="border-white/[0.07] bg-[#080c0a] h-full rounded-xl">
                            <CardHeader className="pb-4 border-b-0 space-y-2">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white/[0.04] text-zinc-300 border border-white/[0.08]">
                                  {resource.exam_types?.name}
                                </span>
                                <span
                                  className={`text-[11px] font-medium px-2 py-0.5 rounded-md border ${
                                    resource.status === 'approved'
                                      ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                                      : resource.status === 'rejected'
                                        ? 'bg-red-500/10 text-red-300 border-red-500/20'
                                        : 'bg-white/[0.05] text-zinc-300 border-white/[0.1]'
                                  }`}
                                >
                                  {resource.status === 'approved'
                                    ? 'Approved'
                                    : resource.status === 'rejected'
                                      ? 'Rejected'
                                      : 'In review'}
                                </span>
                              </div>

                              <CardTitle className="text-sm font-medium text-zinc-100 leading-snug">
                                {resource.subjects?.name}
                              </CardTitle>
                              <p className="text-[11px] text-zinc-500 font-mono tabular-nums">
                                {resource.subjects?.code} · Sem {resource.subjects?.semester} · {resource.exam_year}
                              </p>
                            </CardHeader>
                          </Card>
                        </SpotlightCard>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
