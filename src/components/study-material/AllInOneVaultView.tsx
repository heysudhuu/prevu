'use client'

import React, { useMemo, useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Compass,
  FolderKanban,
  HelpCircle,
  LayoutGrid,
  Layers,
  List,
  RotateCcw,
  Sparkles,
  Table2,
  Upload,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { ResourceCard } from '@/components/ResourceCard'
import AllInOneFilterSidebar, {
  QuickJumpSectionItem,
  getCategoryIcon,
} from '@/components/study-material/AllInOneFilterSidebar'
import AllInOneResourceTable from '@/components/study-material/AllInOneResourceTable'
import {
  ALL_IN_ONE_GROUP_BY_OPTIONS,
  AllInOneDisplayMode,
  AllInOneFilterState,
  AllInOneGroupBy,
  AllInOneResourceGroup,
  CANONICAL_CATEGORY_ORDER,
  CATEGORY_METADATA,
  CanonicalCategoryId,
  DEFAULT_ALL_IN_ONE_FILTER_STATE,
  buildAllInOneStats,
  filterAndSortAllInOneResources,
  groupResourcesByCategory,
  groupResourcesBySemester,
  groupResourcesBySubject,
  normalizeInitialCategoryFilter,
} from '@/lib/study-material/allInOneUtils'

interface AllInOneVaultViewProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  allResources: any[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  subjects: any[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  branches: any[]
  bookmarkIds: string[]
  userUpvotedIds?: string[]
  upvoteCounts?: Record<string, number>
  initialYear?: number
  initialSem?: number
  initialCategory?: string
  initialBranch?: number
  initialSearch?: string
  onSwitchToMaterialsOnly: (currentFilters: AllInOneFilterState) => void
}

const CORE_BREAKDOWN_CATEGORIES: readonly CanonicalCategoryId[] = [
  'pyq',
  'notes',
  'book',
  'syllabus',
  'assignment',
  'lab',
  'question_bank',
  'cheatsheet',
  'youtube',
  'gdrive',
  'reappear',
]

export default function AllInOneVaultView({
  allResources,
  subjects,
  branches,
  bookmarkIds,
  userUpvotedIds = [],
  upvoteCounts = {},
  initialYear,
  initialSem,
  initialCategory = 'ALL',
  initialBranch,
  initialSearch = '',
  onSwitchToMaterialsOnly,
}: AllInOneVaultViewProps) {
  const buildInitialFilterState = (): AllInOneFilterState => ({
    ...DEFAULT_ALL_IN_ONE_FILTER_STATE,
    year: initialYear || 0,
    sem: initialSem ?? 'ALL',
    category: normalizeInitialCategoryFilter(initialCategory),
    branch: initialBranch ?? 'ALL',
    search: initialSearch || '',
  })

  const [filterState, setFilterState] = useState<AllInOneFilterState>(buildInitialFilterState)
  const [groupBy, setGroupBy] = useState<AllInOneGroupBy>('semester')
  const [displayMode, setDisplayMode] = useState<AllInOneDisplayMode>('cards')
  const [collapsedKeys, setCollapsedKeys] = useState<Set<string>>(() => new Set())

  const initialSig = `${initialYear ?? ''}|${initialSem ?? ''}|${initialCategory ?? ''}|${initialBranch ?? ''}|${initialSearch ?? ''}`
  const prevInitialSigRef = useRef(initialSig)

  useEffect(() => {
    if (prevInitialSigRef.current === initialSig) return
    prevInitialSigRef.current = initialSig
    setFilterState({
      ...DEFAULT_ALL_IN_ONE_FILTER_STATE,
      year: initialYear || 0,
      sem: initialSem ?? 'ALL',
      category: normalizeInitialCategoryFilter(initialCategory),
      branch: initialBranch ?? 'ALL',
      search: initialSearch || '',
    })
  }, [initialSig, initialYear, initialSem, initialCategory, initialBranch, initialSearch])

  const bookmarkSet = useMemo(() => new Set(bookmarkIds.map(String)), [bookmarkIds])
  const upvotedSet = useMemo(() => new Set(userUpvotedIds.map(String)), [userUpvotedIds])

  const stats = useMemo(() => buildAllInOneStats(allResources), [allResources])

  const filteredResources = useMemo(
    () => filterAndSortAllInOneResources(allResources, filterState, upvoteCounts),
    [allResources, filterState, upvoteCounts]
  )

  const groupedSections: AllInOneResourceGroup[] = useMemo(() => {
    if (groupBy === 'semester') return groupResourcesBySemester(filteredResources)
    if (groupBy === 'category') return groupResourcesByCategory(filteredResources)
    if (groupBy === 'subject') return groupResourcesBySubject(filteredResources)
    return []
  }, [filteredResources, groupBy])

  const quickJumpSections: QuickJumpSectionItem[] = useMemo(() => {
    if (groupBy === 'none') {
      return filteredResources.length > 0
        ? [
            {
              key: 'all',
              label: 'All Matching Resources',
              sublabel: 'Flat list',
              count: filteredResources.length,
            },
          ]
        : []
    }
    return groupedSections.map(g => ({
      key: g.key,
      label: g.label,
      sublabel: g.sublabel,
      count: g.items.length,
    }))
  }, [groupBy, groupedSections, filteredResources.length])

  const breakdownCategories = useMemo(() => {
    return CANONICAL_CATEGORY_ORDER.filter(catId => {
      if ((stats.categoryCounts[catId] || 0) > 0) return true
      return CORE_BREAKDOWN_CATEGORIES.includes(catId)
    })
  }, [stats.categoryCounts])

  const hasActiveFilters = useMemo(() => {
    return (
      filterState.year !== 0 ||
      filterState.sem !== 'ALL' ||
      filterState.category !== 'ALL' ||
      filterState.format !== 'ALL' ||
      filterState.branch !== 'ALL' ||
      filterState.subjectId !== 'ALL' ||
      filterState.search.trim().length > 0
    )
  }, [filterState])

  const handleUpdateFilter = (patch: Partial<AllInOneFilterState>) => {
    setFilterState(prev => ({ ...prev, ...patch }))
  }

  const handleResetFilters = () => {
    setFilterState(prev => ({
      ...DEFAULT_ALL_IN_ONE_FILTER_STATE,
      sortBy: prev.sortBy,
    }))
  }

  const handleToggleSection = (key: string) => {
    setCollapsedKeys(prev => {
      const next = new Set(prev)
      if (next.has(key)) {
        next.delete(key)
      } else {
        next.add(key)
      }
      return next
    })
  }

  const handleExpandAll = () => {
    setCollapsedKeys(new Set())
  }

  const handleCollapseAll = () => {
    setCollapsedKeys(new Set(groupedSections.map(g => g.key)))
  }

  const handleJumpToSection = (key: string) => {
    setCollapsedKeys(prev => {
      if (!prev.has(key)) return prev
      const next = new Set(prev)
      next.delete(key)
      return next
    })
    if (typeof document !== 'undefined') {
      requestAnimationFrame(() => {
        const el = document.getElementById(`vault-section-${key}`)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      })
    }
  }

  const activeFilterPills = useMemo(() => {
    const pills: Array<{ id: string; label: string; onRemove: () => void }> = []

    if (filterState.year !== 0) {
      pills.push({
        id: 'year',
        label: `Year ${filterState.year}`,
        onRemove: () => handleUpdateFilter({ year: 0 }),
      })
    }

    if (filterState.sem !== 'ALL') {
      pills.push({
        id: 'sem',
        label: filterState.sem === 0 ? 'General (Sem 0)' : `Semester ${filterState.sem}`,
        onRemove: () => handleUpdateFilter({ sem: 'ALL' }),
      })
    }

    if (filterState.category !== 'ALL') {
      pills.push({
        id: 'category',
        label: CATEGORY_METADATA[filterState.category].shortLabel,
        onRemove: () => handleUpdateFilter({ category: 'ALL' }),
      })
    }

    if (filterState.format !== 'ALL') {
      pills.push({
        id: 'format',
        label: `Format: ${filterState.format.toUpperCase()}`,
        onRemove: () => handleUpdateFilter({ format: 'ALL' }),
      })
    }

    if (filterState.branch !== 'ALL') {
      const branchObj = branches.find(b => b.id === filterState.branch)
      pills.push({
        id: 'branch',
        label: `Branch: ${branchObj?.name || filterState.branch}`,
        onRemove: () => handleUpdateFilter({ branch: 'ALL' }),
      })
    }

    if (filterState.subjectId !== 'ALL') {
      const subjectMatch = subjects.find(s => `id:${s.id}` === filterState.subjectId)
      pills.push({
        id: 'subject',
        label: `Subject: ${subjectMatch?.code || subjectMatch?.name || filterState.subjectId}`,
        onRemove: () => handleUpdateFilter({ subjectId: 'ALL' }),
      })
    }

    if (filterState.search.trim()) {
      pills.push({
        id: 'search',
        label: `Search: "${filterState.search.trim()}"`,
        onRemove: () => handleUpdateFilter({ search: '' }),
      })
    }

    return pills
  }, [filterState, branches, subjects])

  const renderSectionItems = (items: typeof filteredResources) => {
    if (displayMode === 'table') {
      return (
        <AllInOneResourceTable
          resources={items}
          bookmarkSet={bookmarkSet}
          upvotedSet={upvotedSet}
          upvoteCounts={upvoteCounts}
        />
      )
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
        {items.map(resource => {
          const idStr = String(resource.id)
          return (
            <div
              key={idStr}
              data-testid="vault-resource-card"
              style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 340px' }}
              className="h-full"
            >
              <ResourceCard
                resource={resource}
                isBookmarked={bookmarkSet.has(idStr)}
                initialUpvoted={upvotedSet.has(idStr)}
                upvoteCount={upvoteCounts[idStr] || 0}
              />
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-prevu-bg text-prevu-text pb-32">
      {/* ============================================================ */}
      {/* 1. COMMAND HEADER & DATASET BREAKDOWN STRIP                  */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden border-b border-prevu-surface-light bg-prevu-surface/40">
        <div className="absolute inset-0 z-0 grid-pattern opacity-25 pointer-events-none" />
        <div className="absolute -top-24 left-1/4 h-72 w-96 rounded-full bg-prevu-accent/10 blur-[120px] pointer-events-none" />
        <div className="absolute top-0 right-12 h-64 w-80 rounded-full bg-prevu-cyan/10 blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 py-7 space-y-6">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-prevu-text-muted">
                <Link href="/browse" className="hover:text-prevu-text transition-colors font-medium">
                  Study Hub
                </Link>
                <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                <span className="text-prevu-accent-light font-semibold">All-in-One Section</span>
              </nav>

              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl sm:text-3xl xl:text-4xl font-extrabold tracking-tight text-prevu-text">
                  All-in-One Academic Vault
                </h1>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-prevu-accent/15 text-prevu-accent-light border border-prevu-accent/30">
                  <Sparkles className="w-3 h-3" />
                  <span>Full Archive · Zero Truncation</span>
                </span>
              </div>

              <p className="text-sm text-prevu-text-muted leading-relaxed">
                Complete unified access to Previous Year Papers (MST1, MST2, EST), Lecture Notes, Reference Books, Lab Manuals, Syllabus Blueprints, YouTube Playlists, Google Drive Bundles, and Reappear resources across Semesters 1–8.
              </p>
            </div>

            {/* Primary Actions & Segmented Mode Switcher */}
            <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
              <div className="inline-flex items-center gap-1 bg-prevu-surface p-1 rounded-xl border border-prevu-surface-light text-xs">
                <button
                  type="button"
                  data-testid="mode-switch-materials"
                  onClick={() => onSwitchToMaterialsOnly(filterState)}
                  className="px-3 py-1.5 rounded-lg font-semibold text-prevu-text-muted hover:text-prevu-text transition-colors cursor-pointer"
                >
                  Study Materials Only
                </button>
                <button
                  type="button"
                  data-testid="mode-switch-all"
                  aria-pressed="true"
                  className="px-3 py-1.5 rounded-lg font-bold bg-prevu-accent/20 text-prevu-accent-light border border-prevu-accent/35 cursor-default"
                >
                  All Resources ({allResources.length})
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button asChild size="sm" variant="emerald">
                  <Link href="/upload" className="flex items-center gap-1.5">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Resource</span>
                  </Link>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <Link href="/requests" className="flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Request Material</span>
                  </Link>
                </Button>
                <Button asChild size="sm" variant="ghost">
                  <Link href="/browse" className="flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5" />
                    <span>Browse PYQs</span>
                  </Link>
                </Button>
                <Button asChild size="sm" variant="ghost">
                  <Link href="/subjects" className="flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Subjects Directory</span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Dataset Breakdown Strip */}
          <div
            data-testid="all-in-one-breakdown-strip"
            className="rounded-2xl bg-prevu-surface/90 border border-prevu-surface-light p-4 shadow-lg space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-prevu-surface-light/80">
              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <div className="text-xl font-extrabold font-mono text-prevu-text">
                    {allResources.length}
                  </div>
                  <div className="text-[11px] text-prevu-text-muted font-medium">
                    Total Approved Resources
                  </div>
                </div>

                <div className="h-8 w-px bg-prevu-surface-light hidden sm:block" />

                <div>
                  <div className="text-xl font-extrabold font-mono text-prevu-cyan">
                    {stats.uniqueSubjectCount}
                  </div>
                  <div className="text-[11px] text-prevu-text-muted font-medium">
                    Unique Subjects
                  </div>
                </div>

                <div className="h-8 w-px bg-prevu-surface-light hidden sm:block" />

                <div>
                  <div className="text-xl font-extrabold font-mono text-prevu-accent-light">
                    {stats.activeSemesters}
                  </div>
                  <div className="text-[11px] text-prevu-text-muted font-medium">
                    Active Semesters
                  </div>
                </div>
              </div>

              <div className="text-[11px] font-mono text-prevu-text-muted">
                Click any category tile below to filter the vault
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
              {breakdownCategories.map(catId => {
                const meta = CATEGORY_METADATA[catId]
                const count = stats.categoryCounts[catId] || 0
                const isActive = filterState.category === catId
                return (
                  <button
                    key={catId}
                    type="button"
                    data-testid={`category-tile-${catId}`}
                    onClick={() =>
                      handleUpdateFilter({ category: isActive ? 'ALL' : catId })
                    }
                    className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                      isActive
                        ? 'bg-prevu-accent/20 border-prevu-accent text-prevu-text shadow-sm'
                        : 'bg-prevu-bg/70 hover:bg-prevu-surface-light/80 border-prevu-surface-light text-prevu-text-muted hover:text-prevu-text'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span className="shrink-0 opacity-85">
                        {getCategoryIcon(catId, 'w-3.5 h-3.5')}
                      </span>
                      <span className="text-xs font-semibold truncate">{meta.shortLabel}</span>
                    </span>
                    <span
                      data-testid={`category-count-${catId}`}
                      className={`text-xs font-mono font-bold px-1.5 py-0.5 rounded-md shrink-0 ${
                        isActive
                          ? 'bg-prevu-accent text-white'
                          : 'bg-prevu-surface-light text-prevu-text'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. TWO-PANE DESKTOP EXPLORER                                 */}
      {/* ============================================================ */}
      <section className="max-w-[1440px] mx-auto px-6 pt-6">
        <div className="grid grid-cols-1 xl:grid-cols-[300px_minmax(0,1fr)] gap-6 items-start">
          {/* Left Sticky Filter & Navigation Rail */}
          <AllInOneFilterSidebar
            filterState={filterState}
            stats={stats}
            branches={branches}
            filteredCount={filteredResources.length}
            hasActiveFilters={hasActiveFilters}
            sections={quickJumpSections}
            onUpdateFilter={handleUpdateFilter}
            onResetFilters={handleResetFilters}
            onJumpToSection={handleJumpToSection}
          />

          {/* Right Main Catalog Canvas */}
          <div className="min-w-0 space-y-5">
            {/* Workspace Toolbar */}
            <div
              data-testid="all-in-one-toolbar"
              className="rounded-2xl bg-prevu-surface/90 border border-prevu-surface-light p-4 shadow-md space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <FolderKanban className="w-4 h-4 text-prevu-accent-light shrink-0" />
                  <span
                    data-testid="all-in-one-result-count"
                    className="text-sm font-bold text-prevu-text"
                  >
                    Showing {filteredResources.length} of {allResources.length} resources
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Group By Segmented Control */}
                  <div
                    role="group"
                    aria-label="Group resources by"
                    className="inline-flex items-center gap-0.5 bg-prevu-bg p-1 rounded-xl border border-prevu-surface-light text-xs"
                  >
                    {ALL_IN_ONE_GROUP_BY_OPTIONS.map(opt => {
                      const isActive = groupBy === opt.id
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          data-testid={`group-by-${opt.id}`}
                          onClick={() => setGroupBy(opt.id)}
                          className={`px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-prevu-accent text-white shadow-sm'
                              : 'text-prevu-text-muted hover:text-prevu-text'
                          }`}
                        >
                          {opt.label}
                        </button>
                      )
                    })}
                  </div>

                  {/* Display Mode Toggle */}
                  <div
                    role="group"
                    aria-label="Display mode"
                    className="inline-flex items-center gap-0.5 bg-prevu-bg p-1 rounded-xl border border-prevu-surface-light text-xs"
                  >
                    <button
                      type="button"
                      data-testid="display-mode-cards"
                      onClick={() => setDisplayMode('cards')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${
                        displayMode === 'cards'
                          ? 'bg-prevu-cyan/20 text-prevu-cyan border border-prevu-cyan/30'
                          : 'text-prevu-text-muted hover:text-prevu-text'
                      }`}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                      <span>Cards</span>
                    </button>
                    <button
                      type="button"
                      data-testid="display-mode-table"
                      onClick={() => setDisplayMode('table')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${
                        displayMode === 'table'
                          ? 'bg-prevu-cyan/20 text-prevu-cyan border border-prevu-cyan/30'
                          : 'text-prevu-text-muted hover:text-prevu-text'
                      }`}
                    >
                      <Table2 className="w-3.5 h-3.5" />
                      <span>Table</span>
                    </button>
                  </div>

                  {/* Expand / Collapse All */}
                  {groupBy !== 'none' && groupedSections.length > 0 && (
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        data-testid="expand-all-sections"
                        onClick={handleExpandAll}
                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-prevu-bg hover:bg-prevu-surface-light border border-prevu-surface-light text-prevu-text-muted hover:text-prevu-text transition-colors cursor-pointer"
                      >
                        Expand All
                      </button>
                      <button
                        type="button"
                        data-testid="collapse-all-sections"
                        onClick={handleCollapseAll}
                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-prevu-bg hover:bg-prevu-surface-light border border-prevu-surface-light text-prevu-text-muted hover:text-prevu-text transition-colors cursor-pointer"
                      >
                        Collapse All
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Active Filter Pills */}
              {activeFilterPills.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-prevu-surface-light/70">
                  <span className="text-[11px] font-mono text-prevu-text-muted mr-1">Active:</span>
                  {activeFilterPills.map(pill => (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={pill.onRemove}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-prevu-accent/15 text-prevu-accent-light border border-prevu-accent/30 hover:bg-prevu-accent/25 transition-colors cursor-pointer"
                    >
                      <span>{pill.label}</span>
                      <X className="w-3 h-3" />
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="text-xs font-semibold text-rose-300 hover:text-rose-200 ml-1 cursor-pointer"
                  >
                    Clear all
                  </button>
                </div>
              )}
            </div>

            {/* Grouped / Flat Resource Renderer */}
            {filteredResources.length === 0 ? (
              <div
                data-testid="all-in-one-empty-state"
                className="rounded-3xl bg-prevu-surface/75 border border-prevu-surface-light p-10 text-center space-y-5 shadow-xl"
              >
                <div className="w-14 h-14 rounded-2xl bg-prevu-accent/15 border border-prevu-accent/30 text-prevu-accent-light flex items-center justify-center mx-auto">
                  <BookOpen className="w-7 h-7" />
                </div>
                <div className="space-y-1.5 max-w-md mx-auto">
                  <h3 className="text-lg font-bold text-prevu-text">
                    {allResources.length === 0
                      ? 'No Approved Resources Available Yet'
                      : 'No Resources Match Active Filters'}
                  </h3>
                  <p className="text-sm text-prevu-text-muted">
                    {allResources.length === 0
                      ? 'Contribute lecture notes, PYQs, or curated links to build the academic vault.'
                      : 'Try removing one or more filters or resetting your search query to browse the full vault.'}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {hasActiveFilters && (
                    <Button type="button" variant="default" size="sm" onClick={handleResetFilters}>
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset All Filters</span>
                    </Button>
                  )}
                  <Button asChild variant="emerald" size="sm">
                    <Link href="/upload">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Resource</span>
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <Link href="/requests">
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>Request Material</span>
                    </Link>
                  </Button>
                </div>
              </div>
            ) : groupBy === 'none' ? (
              <section
                id="vault-section-all"
                data-testid="vault-section-all"
                className="space-y-4 scroll-mt-24"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-prevu-surface/90 border border-prevu-surface-light">
                  <div className="flex items-center gap-2.5">
                    <List className="w-4 h-4 text-prevu-accent-light" />
                    <h2 className="text-base font-bold text-prevu-text">All Matching Resources</h2>
                    <span className="text-xs text-prevu-text-muted">Flat view</span>
                  </div>
                  <span
                    data-testid="vault-section-count-all"
                    className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-prevu-accent/15 text-prevu-accent-light border border-prevu-accent/30"
                  >
                    {filteredResources.length}
                  </span>
                </div>

                {renderSectionItems(filteredResources)}
              </section>
            ) : (
              <div className="space-y-6">
                {groupedSections.map(group => {
                  const isCollapsed = collapsedKeys.has(group.key)
                  const nonZeroCategories = CANONICAL_CATEGORY_ORDER.filter(
                    catId => (group.categoryBreakdown[catId] || 0) > 0
                  )

                  return (
                    <section
                      key={group.key}
                      id={`vault-section-${group.key}`}
                      data-testid={`vault-section-${group.key}`}
                      className="space-y-4 scroll-mt-24"
                    >
                      {/* Section Header */}
                      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-prevu-surface/95 border border-prevu-surface-light shadow-sm">
                        <div className="flex flex-wrap items-center gap-3 min-w-0">
                          <button
                            type="button"
                            aria-expanded={!isCollapsed}
                            onClick={() => handleToggleSection(group.key)}
                            className="inline-flex items-center gap-2 text-left group cursor-pointer"
                          >
                            <span className="w-6 h-6 rounded-lg bg-prevu-bg border border-prevu-surface-light flex items-center justify-center text-prevu-text-muted group-hover:text-prevu-text transition-colors">
                              {isCollapsed ? (
                                <ChevronRight className="w-3.5 h-3.5" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5" />
                              )}
                            </span>
                            <span className="text-base font-bold text-prevu-text group-hover:text-prevu-accent-light transition-colors">
                              {group.label}
                            </span>
                          </button>

                          <span className="text-xs text-prevu-text-muted">{group.sublabel}</span>

                          <span
                            data-testid={`vault-section-count-${group.key}`}
                            className="text-xs font-mono font-bold px-2 py-0.5 rounded-lg bg-prevu-accent/15 text-prevu-accent-light border border-prevu-accent/30"
                          >
                            {group.items.length}
                          </span>
                        </div>

                        {/* Mini Category Breakdown Pills */}
                        <div className="flex flex-wrap items-center gap-1.5">
                          {nonZeroCategories.map(catId => {
                            const meta = CATEGORY_METADATA[catId]
                            return (
                              <span
                                key={catId}
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold border ${meta.badgeClass}`}
                              >
                                <Layers className="w-2.5 h-2.5 opacity-75" />
                                <span>{meta.shortLabel}</span>
                                <span>{group.categoryBreakdown[catId]}</span>
                              </span>
                            )
                          })}
                        </div>
                      </div>

                      {/* Expanded Content */}
                      {!isCollapsed && renderSectionItems(group.items)}
                    </section>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
