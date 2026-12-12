'use client'

import React from 'react'
import {
  Search,
  X,
  RotateCcw,
  SlidersHorizontal,
  FileText,
  BookOpen,
  BookMarked,
  ClipboardList,
  CheckSquare,
  FlaskConical,
  HelpCircle,
  Zap,
  Play,
  FolderOpen,
  RefreshCw,
  Layers,
  ArrowUpDown,
  GitBranch,
  Compass,
} from 'lucide-react'
import { useDebouncedSearchTelemetry } from '@/lib/analytics/trackSearchClient'
import {
  ALL_IN_ONE_FORMAT_OPTIONS,
  ALL_IN_ONE_SORT_OPTIONS,
  AllInOneFilterState,
  AllInOneSortBy,
  AllInOneStats,
  CANONICAL_CATEGORY_ORDER,
  CATEGORY_METADATA,
  CanonicalCategoryId,
  ResourceFormatKind,
} from '@/lib/study-material/allInOneUtils'

export interface QuickJumpSectionItem {
  key: string
  label: string
  sublabel: string
  count: number
}

interface AllInOneFilterSidebarProps {
  filterState: AllInOneFilterState
  stats: AllInOneStats
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  branches: any[]
  filteredCount: number
  hasActiveFilters: boolean
  sections: QuickJumpSectionItem[]
  onUpdateFilter: (patch: Partial<AllInOneFilterState>) => void
  onResetFilters: () => void
  onJumpToSection: (sectionKey: string) => void
}

export function getCategoryIcon(categoryId: CanonicalCategoryId, className = 'w-3.5 h-3.5') {
  switch (categoryId) {
    case 'pyq':
      return <FileText className={className} />
    case 'notes':
      return <BookOpen className={className} />
    case 'book':
      return <BookMarked className={className} />
    case 'syllabus':
      return <ClipboardList className={className} />
    case 'assignment':
      return <CheckSquare className={className} />
    case 'lab':
      return <FlaskConical className={className} />
    case 'question_bank':
      return <HelpCircle className={className} />
    case 'cheatsheet':
      return <Zap className={className} />
    case 'youtube':
      return <Play className={className} />
    case 'gdrive':
      return <FolderOpen className={className} />
    case 'reappear':
      return <RefreshCw className={className} />
    case 'other':
    default:
      return <Layers className={className} />
  }
}

export default function AllInOneFilterSidebar({
  filterState,
  stats,
  branches,
  filteredCount,
  hasActiveFilters,
  sections,
  onUpdateFilter,
  onResetFilters,
  onJumpToSection,
}: AllInOneFilterSidebarProps) {
  useDebouncedSearchTelemetry(filterState.search, filteredCount)

  const yearPills: Array<{ yr: number; label: string; count: number; isGeneral?: boolean }> = [
    { yr: 0, label: 'All', count: stats.totalCount },
    { yr: 1, label: '1st', count: stats.yearCounts[1] || 0 },
    { yr: 2, label: '2nd', count: stats.yearCounts[2] || 0 },
    { yr: 3, label: '3rd', count: stats.yearCounts[3] || 0 },
    { yr: 4, label: '4th', count: stats.yearCounts[4] || 0 },
  ]

  if ((stats.yearCounts[0] || 0) > 0) {
    yearPills.push({ yr: 0, label: 'General', count: stats.yearCounts[0] || 0, isGeneral: true })
  }

  const formatOptions = ALL_IN_ONE_FORMAT_OPTIONS.filter(opt => {
    if (opt.id !== 'other') return true
    return (stats.formatCounts.other || 0) > 0 || filterState.format === 'other'
  })

  const visibleCategories = CANONICAL_CATEGORY_ORDER.filter(catId => {
    return (stats.categoryCounts[catId] || 0) > 0 || filterState.category === catId
  })

  return (
    <aside
      aria-label="All-in-One Vault Filters"
      className="xl:sticky xl:top-20 space-y-4 rounded-2xl bg-prevu-surface/95 border border-prevu-surface-light p-4 shadow-xl backdrop-blur-xl"
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-prevu-surface-light">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-prevu-accent/15 border border-prevu-accent/30 text-prevu-accent-light flex items-center justify-center">
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-prevu-text leading-none">Vault Filters</h2>
            <p className="text-[11px] text-prevu-text-muted mt-0.5 font-mono">
              {filteredCount} / {stats.totalCount} shown
            </p>
          </div>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            data-testid="sidebar-reset-filters"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold text-rose-300 hover:text-rose-200 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Search Input */}
      <div className="space-y-1.5">
        <label htmlFor="all-in-one-search" className="text-[11px] font-mono font-bold uppercase tracking-wider text-prevu-text-muted">
          Search Vault
        </label>
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-prevu-text-muted group-focus-within:text-prevu-accent-light transition-colors" />
          <input
            id="all-in-one-search"
            type="text"
            value={filterState.search}
            onChange={e => onUpdateFilter({ search: e.target.value })}
            placeholder="Subject, code, title, channel..."
            className="w-full pl-8 pr-8 py-2 rounded-xl bg-prevu-bg border border-prevu-surface-light focus:border-prevu-accent text-xs text-prevu-text placeholder:text-prevu-text-muted/60 focus:outline-none transition-colors"
          />
          {filterState.search && (
            <button
              type="button"
              onClick={() => onUpdateFilter({ search: '' })}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-prevu-text-muted hover:text-prevu-text p-0.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Academic Year Pills */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-prevu-text-muted">
            Academic Year
          </span>
          <span className="text-[10px] font-mono text-prevu-text-muted">
            Sum: {stats.totalCount}
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {yearPills.map(pill => {
            const isActive = pill.isGeneral
              ? filterState.year === 0 && filterState.sem === 0
              : pill.yr === 0
                ? filterState.year === 0 && filterState.sem !== 0
                : filterState.year === pill.yr

            return (
              <button
                key={pill.isGeneral ? 'year-general' : `year-${pill.yr}`}
                type="button"
                data-testid={pill.isGeneral ? 'year-pill-0' : `year-pill-${pill.yr}`}
                onClick={() => {
                  if (pill.isGeneral) {
                    onUpdateFilter({ year: 0, sem: 0 })
                  } else if (pill.yr === 0) {
                    onUpdateFilter({ year: 0, sem: filterState.sem === 0 ? 'ALL' : filterState.sem })
                  } else {
                    onUpdateFilter({ year: pill.yr, sem: 'ALL' })
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-prevu-accent text-white border-prevu-accent shadow-sm'
                    : 'bg-prevu-bg/80 text-prevu-text-muted hover:text-prevu-text border-prevu-surface-light hover:border-prevu-accent/40'
                }`}
              >
                <span>{pill.label}</span>
                <span
                  className={`text-[10px] font-mono px-1 py-0.2 rounded ${
                    isActive ? 'bg-black/25 text-white' : 'bg-prevu-surface-light text-prevu-text-muted'
                  }`}
                >
                  {pill.count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Semester 4-Column Pill Grid */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-prevu-text-muted">
            Semester
          </span>
          <span className="text-[10px] font-mono text-prevu-text-muted">
            {stats.activeSemesters} active
          </span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          <button
            type="button"
            data-testid="sem-pill-all"
            onClick={() => onUpdateFilter({ sem: 'ALL' })}
            className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-lg border text-center transition-all cursor-pointer ${
              filterState.sem === 'ALL'
                ? 'bg-prevu-accent text-white border-prevu-accent shadow-sm'
                : 'bg-prevu-bg/80 text-prevu-text-muted hover:text-prevu-text border-prevu-surface-light hover:border-prevu-accent/40'
            }`}
          >
            <span className="text-[11px] font-bold leading-tight">All</span>
            <span className={`text-[9px] font-mono ${filterState.sem === 'ALL' ? 'text-white/90' : 'text-prevu-text-muted'}`}>
              {stats.totalCount}
            </span>
          </button>

          {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => {
            const count = stats.semesterCounts[sem] || 0
            const isActive = filterState.sem === sem
            return (
              <button
                key={sem}
                type="button"
                data-testid={`sem-pill-${sem}`}
                onClick={() =>
                  onUpdateFilter({
                    sem,
                    year: filterState.year !== 0 && Math.ceil(sem / 2) !== filterState.year ? 0 : filterState.year,
                  })
                }
                className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-lg border text-center transition-all cursor-pointer ${
                  isActive
                    ? 'bg-prevu-accent text-white border-prevu-accent shadow-sm'
                    : count === 0
                      ? 'bg-prevu-bg/40 text-prevu-text-muted/50 border-prevu-surface-light/60 hover:text-prevu-text-muted'
                      : 'bg-prevu-bg/80 text-prevu-text-muted hover:text-prevu-text border-prevu-surface-light hover:border-prevu-accent/40'
                }`}
              >
                <span className="text-[11px] font-bold leading-tight">S{sem}</span>
                <span className={`text-[9px] font-mono ${isActive ? 'text-white/90' : 'text-prevu-text-muted'}`}>
                  {count}
                </span>
              </button>
            )
          })}

          {(stats.semesterCounts[0] || 0) > 0 && (
            <button
              type="button"
              data-testid="sem-pill-0"
              onClick={() => onUpdateFilter({ year: 0, sem: 0 })}
              className={`col-span-2 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg border text-center transition-all cursor-pointer ${
                filterState.sem === 0
                  ? 'bg-prevu-accent text-white border-prevu-accent shadow-sm'
                  : 'bg-prevu-bg/80 text-prevu-text-muted hover:text-prevu-text border-prevu-surface-light hover:border-prevu-accent/40'
              }`}
            >
              <span className="text-[11px] font-bold">General</span>
              <span className={`text-[10px] font-mono ${filterState.sem === 0 ? 'text-white/90' : 'text-prevu-text-muted'}`}>
                {stats.semesterCounts[0] || 0}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Category Facet List */}
      <div className="space-y-2">
        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-prevu-text-muted block">
          Categories
        </span>
        <div className="space-y-1 max-h-64 overflow-y-auto pr-0.5">
          <button
            type="button"
            data-testid="sidebar-category-ALL"
            onClick={() => onUpdateFilter({ category: 'ALL' })}
            className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              filterState.category === 'ALL'
                ? 'bg-prevu-accent/15 text-prevu-accent-light border-prevu-accent/40'
                : 'bg-transparent text-prevu-text-muted hover:text-prevu-text hover:bg-prevu-surface-light/60 border-transparent'
            }`}
          >
            <span className="flex items-center gap-2 truncate">
              <Layers className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">All Categories</span>
            </span>
            <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-prevu-bg/80 text-prevu-text-muted shrink-0">
              {stats.totalCount}
            </span>
          </button>

          {visibleCategories.map(catId => {
            const meta = CATEGORY_METADATA[catId]
            const count = stats.categoryCounts[catId] || 0
            const isActive = filterState.category === catId
            return (
              <button
                key={catId}
                type="button"
                data-testid={`sidebar-category-${catId}`}
                onClick={() => onUpdateFilter({ category: isActive ? 'ALL' : catId })}
                className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-prevu-accent/15 text-prevu-accent-light border-prevu-accent/40'
                    : 'bg-transparent text-prevu-text-muted hover:text-prevu-text hover:bg-prevu-surface-light/60 border-transparent'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  {getCategoryIcon(catId, 'w-3.5 h-3.5 shrink-0')}
                  <span className="truncate">{meta.label}</span>
                </span>
                <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-prevu-bg/80 text-prevu-text-muted shrink-0">
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Format Filter */}
      <div className="space-y-2">
        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-prevu-text-muted block">
          Format
        </span>
        <div className="grid grid-cols-2 gap-1.5">
          {formatOptions.map(opt => {
            const isActive = filterState.format === opt.id
            const count =
              opt.id === 'ALL'
                ? stats.totalCount
                : stats.formatCounts[opt.id as ResourceFormatKind] || 0
            return (
              <button
                key={opt.id}
                type="button"
                data-testid={`format-pill-${opt.id}`}
                onClick={() => onUpdateFilter({ format: opt.id })}
                className={`flex items-center justify-between gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-prevu-cyan/15 text-prevu-cyan border-prevu-cyan/40'
                    : 'bg-prevu-bg/80 text-prevu-text-muted hover:text-prevu-text border-prevu-surface-light hover:border-prevu-cyan/30'
                }`}
              >
                <span className="truncate">{opt.id === 'ALL' ? 'All' : opt.label}</span>
                <span className="text-[10px] font-mono opacity-80">{count}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Branch & Sort Dropdowns */}
      <div className="grid grid-cols-1 gap-3 pt-1">
        <div className="space-y-1">
          <label
            htmlFor="all-in-one-branch"
            className="flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-prevu-text-muted"
          >
            <GitBranch className="w-3 h-3" />
            <span>Branch</span>
          </label>
          <select
            id="all-in-one-branch"
            value={filterState.branch === 'ALL' ? 'ALL' : String(filterState.branch)}
            onChange={e =>
              onUpdateFilter({
                branch: e.target.value === 'ALL' ? 'ALL' : Number(e.target.value),
              })
            }
            className="w-full px-2.5 py-2 rounded-xl bg-prevu-bg border border-prevu-surface-light focus:border-prevu-accent text-xs text-prevu-text focus:outline-none cursor-pointer"
          >
            <option value="ALL">All Branches</option>
            {branches.map(branch => (
              <option key={branch.id} value={branch.id}>
                {branch.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label
            htmlFor="all-in-one-sort"
            className="flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-prevu-text-muted"
          >
            <ArrowUpDown className="w-3 h-3" />
            <span>Sort Order</span>
          </label>
          <select
            id="all-in-one-sort"
            value={filterState.sortBy}
            onChange={e => onUpdateFilter({ sortBy: e.target.value as AllInOneSortBy })}
            className="w-full px-2.5 py-2 rounded-xl bg-prevu-bg border border-prevu-surface-light focus:border-prevu-accent text-xs text-prevu-text focus:outline-none cursor-pointer"
          >
            {ALL_IN_ONE_SORT_OPTIONS.map(opt => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Section Quick-Jump Outline */}
      {sections.length > 0 && (
        <div className="space-y-2 pt-2 border-t border-prevu-surface-light">
          <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-prevu-text-muted">
            <Compass className="w-3 h-3 text-prevu-cyan" />
            <span>Quick Jump ({sections.length})</span>
          </div>
          <div className="space-y-1 max-h-48 overflow-y-auto pr-0.5">
            {sections.map(section => (
              <a
                key={section.key}
                href={`#vault-section-${section.key}`}
                onClick={e => {
                  e.preventDefault()
                  onJumpToSection(section.key)
                }}
                className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-xs text-prevu-text-muted hover:text-prevu-text hover:bg-prevu-surface-light/70 transition-colors"
              >
                <span className="truncate">{section.label}</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-prevu-bg border border-prevu-surface-light text-prevu-text-muted shrink-0">
                  {section.count}
                </span>
              </a>
            ))}
          </div>
        </div>
      )}
    </aside>
  )
}
