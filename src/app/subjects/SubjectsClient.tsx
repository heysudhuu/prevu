'use client'

import React, { useState, useMemo, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useDebouncedSearchTelemetry } from '@/lib/analytics/trackSearchClient'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  GraduationCap,
  LayoutGrid,
  List,
  Search,
  Target,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'

export interface SubjectSummary {
  id: number
  name: string
  code: string
  semester: number
  year: number
  branchName?: string
  paperCount: number
}

interface SubjectsClientProps {
  initialSubjects: SubjectSummary[]
}

const ITEMS_PER_PAGE = 16

const YEAR_TABS = [
  { yr: 0, label: 'All Years' },
  { yr: 1, label: '1st Year' },
  { yr: 2, label: '2nd Year' },
  { yr: 3, label: '3rd Year' },
  { yr: 4, label: '4th Year' },
] as const

const ALL_SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8]

export default function SubjectsClient({ initialSubjects }: SubjectsClientProps) {
  const [selectedYear, setSelectedYear] = useState<number>(0)
  const [selectedSem, setSelectedSem] = useState<number | 'ALL'>('ALL')
  const [searchQuery, setSearchQuery] = useState('')
  const [displayMode, setDisplayMode] = useState<'grid' | 'list'>('grid')
  const [currentPage, setCurrentPage] = useState(1)
  const searchInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault()
        searchInputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const availableSemesters = useMemo(() => {
    if (selectedYear === 0) return ALL_SEMESTERS
    return [selectedYear * 2 - 1, selectedYear * 2]
  }, [selectedYear])

  // Year counts respecting current search
  const yearCounts = useMemo(() => {
    const counts: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 }
    const q = searchQuery.trim().toLowerCase()
    initialSubjects.forEach(sub => {
      if (q && !sub.name.toLowerCase().includes(q) && !sub.code.toLowerCase().includes(q)) return
      const yr = sub.year || Math.ceil((sub.semester || 1) / 2)
      counts[0] += 1
      if (yr >= 1 && yr <= 4) counts[yr] += 1
    })
    return counts
  }, [initialSubjects, searchQuery])

  // Year + Search filtered list for semester counts
  const yearAndSearchFiltered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return initialSubjects.filter(sub => {
      const yr = sub.year || Math.ceil((sub.semester || 1) / 2)
      if (selectedYear !== 0 && yr !== selectedYear) return false
      if (q && !sub.name.toLowerCase().includes(q) && !sub.code.toLowerCase().includes(q)) return false
      return true
    })
  }, [initialSubjects, selectedYear, searchQuery])

  const semesterCounts = useMemo(() => {
    const counts: Record<number, number> = {}
    ALL_SEMESTERS.forEach(s => {
      counts[s] = 0
    })
    yearAndSearchFiltered.forEach(sub => {
      if (sub.semester >= 1 && sub.semester <= 8) {
        counts[sub.semester] = (counts[sub.semester] || 0) + 1
      }
    })
    return counts
  }, [yearAndSearchFiltered])

  const filteredSubjects = useMemo(() => {
    if (selectedSem === 'ALL') return yearAndSearchFiltered
    return yearAndSearchFiltered.filter(sub => sub.semester === selectedSem)
  }, [yearAndSearchFiltered, selectedSem])

  useDebouncedSearchTelemetry(searchQuery, filteredSubjects.length)

  useEffect(() => {
    setCurrentPage(1)
  }, [selectedYear, selectedSem, searchQuery])

  const totalPages = Math.max(1, Math.ceil(filteredSubjects.length / ITEMS_PER_PAGE))
  const safePage = Math.min(currentPage, totalPages)

  const paginatedSubjects = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE
    return filteredSubjects.slice(start, start + ITEMS_PER_PAGE)
  }, [filteredSubjects, safePage])

  const pageNumbers = useMemo(() => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1)
    const pages: (number | 'ellipsis')[] = [1]
    if (safePage > 3) pages.push('ellipsis')
    const start = Math.max(2, safePage - 1)
    const end = Math.min(totalPages - 1, safePage + 1)
    for (let p = start; p <= end; p++) pages.push(p)
    if (safePage < totalPages - 2) pages.push('ellipsis')
    pages.push(totalPages)
    return pages
  }, [totalPages, safePage])

  const goToPage = (page: number) => {
    const next = Math.max(1, Math.min(totalPages, page))
    setCurrentPage(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const totalPapersInView = useMemo(
    () => filteredSubjects.reduce((acc, curr) => acc + curr.paperCount, 0),
    [filteredSubjects]
  )

  return (
    <div className="min-h-screen bg-prevu-bg pb-24 text-prevu-text">
      {/* ============================================================ */}
      {/* 1. COMPACT STICKY HEADER: SUBJECTS DIRECTORY + SEARCH + YEAR + SEM */}
      {/* ============================================================ */}
      <section className="sticky top-16 z-30 border-b border-prevu-surface-light bg-prevu-bg/92 backdrop-blur-xl shadow-sm shadow-black/20">
        <div className="container mx-auto px-4 max-w-7xl pt-4 pb-3 space-y-3">
          {/* Title Row */}
          <div className="flex items-center justify-between gap-3">
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
              SUBJECTS <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">DIRECTORY</span>
            </h1>
            <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-prevu-surface border border-prevu-surface-light text-prevu-text-muted">
              {filteredSubjects.length} subjects · {totalPapersInView} papers
            </span>
          </div>

          {/* Search Bar */}
          <div className="relative group">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-prevu-text-muted group-focus-within:text-emerald-400 transition-colors" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by subject name or course code (e.g. 21CS201, Operating Systems)..."
              className="w-full h-11 pl-10 pr-16 bg-prevu-surface/90 border border-prevu-surface-light hover:border-emerald-500/40 focus:border-emerald-400 rounded-xl text-sm text-prevu-text placeholder:text-prevu-text-muted/60 focus:outline-none transition-all shadow-sm"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-prevu-text-muted hover:text-white p-1 rounded-md cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-prevu-text-muted bg-prevu-bg border border-prevu-surface-light rounded absolute right-3 top-1/2 -translate-y-1/2">
                /
              </kbd>
            )}
          </div>

          {/* Year Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {YEAR_TABS.map(tab => {
              const isActive = selectedYear === tab.yr
              const count = yearCounts[tab.yr] || 0
              return (
                <button
                  key={tab.yr}
                  type="button"
                  onClick={() => {
                    setSelectedYear(tab.yr)
                    setSelectedSem('ALL')
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-emerald-500 text-black font-bold shadow-sm shadow-emerald-500/25'
                      : 'bg-prevu-surface/80 hover:bg-prevu-surface-light text-prevu-text-muted hover:text-white border border-prevu-surface-light'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${
                      isActive ? 'bg-black/20 text-black font-bold' : 'bg-prevu-bg text-prevu-text-muted'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Semester Tabs + Grid/List Toggle */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              <button
                type="button"
                onClick={() => setSelectedSem('ALL')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap transition-all cursor-pointer ${
                  selectedSem === 'ALL'
                    ? 'border-emerald-400 text-emerald-300 bg-emerald-500/10'
                    : 'border-transparent bg-prevu-surface/50 hover:bg-prevu-surface text-prevu-text-muted hover:text-white'
                }`}
              >
                <span>All Semesters</span>
                <span className="text-[10px] font-mono opacity-75">{yearAndSearchFiltered.length}</span>
              </button>

              {availableSemesters.map(sem => {
                const isActive = selectedSem === sem
                return (
                  <button
                    key={sem}
                    type="button"
                    onClick={() => setSelectedSem(sem)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? 'border-cyan-400 text-cyan-300 bg-cyan-500/10'
                        : 'border-transparent bg-prevu-surface/50 hover:bg-prevu-surface text-prevu-text-muted hover:text-white'
                    }`}
                  >
                    <span>Sem {sem}</span>
                    <span className="text-[10px] font-mono opacity-75">{semesterCounts[sem] || 0}</span>
                  </button>
                )
              })}
            </div>

            {/* Grid / List Toggle */}
            <div className="hidden sm:flex items-center gap-1 bg-prevu-surface p-0.5 rounded-lg border border-prevu-surface-light shrink-0">
              <button
                type="button"
                onClick={() => setDisplayMode('grid')}
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  displayMode === 'grid'
                    ? 'bg-prevu-surface-light text-white'
                    : 'text-prevu-text-muted hover:text-white'
                }`}
                title="Compact Grid"
                aria-label="Compact Grid"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setDisplayMode('list')}
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  displayMode === 'list'
                    ? 'bg-prevu-surface-light text-white'
                    : 'text-prevu-text-muted hover:text-white'
                }`}
                title="Compact List"
                aria-label="Compact List"
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. COMPACT RESULTS AREA                                      */}
      {/* ============================================================ */}
      <section className="container mx-auto px-4 max-w-7xl mt-4">
        {filteredSubjects.length > 0 ? (
          <>
            {displayMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
                {paginatedSubjects.map(sub => (
                  <SubjectCard key={sub.id} subject={sub} />
                ))}
              </div>
            ) : (
              <div className="bg-prevu-surface/70 border border-prevu-surface-light rounded-xl divide-y divide-prevu-surface-light overflow-hidden">
                {paginatedSubjects.map(sub => {
                  const subjectUrl = `/subject/${encodeURIComponent(sub.code)}`
                  const examPrepUrl = `/exam-prep?sem=${sub.semester}&subject=${sub.id}`
                  return (
                    <div
                      key={sub.id}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 hover:bg-prevu-surface-light/40 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 shrink-0">
                          {sub.code}
                        </span>
                        <div className="min-w-0 flex-1">
                          <Link
                            href={subjectUrl}
                            className="text-xs sm:text-sm font-semibold text-white hover:text-emerald-300 truncate block"
                          >
                            {sub.name}
                          </Link>
                          <div className="flex items-center gap-2 text-[10px] font-mono text-prevu-text-muted">
                            <span>Sem {sub.semester}</span>
                            <span>·</span>
                            <span>Year {sub.year}</span>
                            <span>·</span>
                            <span>{sub.paperCount} Papers</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <Link
                          href={examPrepUrl}
                          title="Exam Prep"
                          className="p-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 transition-colors"
                        >
                          <Target className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          href={subjectUrl}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-prevu-surface-light hover:bg-emerald-500 hover:text-black text-white transition-colors"
                        >
                          <span>Hub</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Pagination Bar (16 per page) */}
            {totalPages > 1 && (
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-prevu-surface-light/60">
                <p className="text-xs font-mono text-prevu-text-muted">
                  Showing{' '}
                  <span className="text-white font-semibold">
                    {(safePage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(safePage * ITEMS_PER_PAGE, filteredSubjects.length)}
                  </span>{' '}
                  of <span className="text-white font-semibold">{filteredSubjects.length}</span>
                </p>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => goToPage(safePage - 1)}
                    disabled={safePage <= 1}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-prevu-surface border border-prevu-surface-light text-prevu-text-muted hover:text-white hover:border-emerald-500/40 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Previous</span>
                  </button>

                  <div className="flex items-center gap-1">
                    {pageNumbers.map((p, idx) =>
                      p === 'ellipsis' ? (
                        <span key={`e-${idx}`} className="px-1.5 text-xs text-prevu-text-muted">
                          …
                        </span>
                      ) : (
                        <button
                          key={p}
                          type="button"
                          onClick={() => goToPage(p)}
                          className={`min-w-[30px] h-8 px-2 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
                            p === safePage
                              ? 'bg-emerald-500 text-black font-bold'
                              : 'bg-prevu-surface border border-prevu-surface-light text-prevu-text-muted hover:text-white hover:border-emerald-500/40'
                          }`}
                        >
                          {p}
                        </button>
                      )
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => goToPage(safePage + 1)}
                    disabled={safePage >= totalPages}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-prevu-surface border border-prevu-surface-light text-prevu-text-muted hover:text-white hover:border-emerald-500/40 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="bg-prevu-surface/60 border border-prevu-surface-light rounded-2xl p-8 text-center max-w-lg mx-auto space-y-4 mt-6">
            <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center justify-center mx-auto text-emerald-400">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white">No subjects found</h3>
              <p className="text-xs text-prevu-text-muted">
                No university courses match your selected year, semester, or search query.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSelectedYear(0)
                setSelectedSem('ALL')
                setSearchQuery('')
              }}
              className="text-xs border-prevu-surface-light"
            >
              Reset Filters
            </Button>
          </div>
        )}
      </section>
    </div>
  )
}

function SubjectCard({ subject }: { subject: SubjectSummary }) {
  const subjectUrl = `/subject/${encodeURIComponent(subject.code)}`
  const examPrepUrl = `/exam-prep?sem=${subject.semester}&subject=${subject.id}`

  return (
    <div className="p-3.5 rounded-xl bg-prevu-surface/85 border border-prevu-surface-light/90 hover:border-emerald-500/45 transition-all group flex flex-col justify-between h-full">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-emerald-500/12 text-emerald-400 border border-emerald-500/25">
            {subject.code}
          </span>
          <span className="text-[11px] font-mono text-prevu-text-muted">
            Sem {subject.semester} · Yr {subject.year}
          </span>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white/95 group-hover:text-emerald-300 transition-colors line-clamp-2 min-h-[2.25rem] leading-snug">
            <Link href={subjectUrl}>{subject.name}</Link>
          </h3>
          <p className="text-[11px] text-prevu-text-muted/80 mt-0.5 line-clamp-1">
            {subject.branchName || 'BE-CSE Program'}
          </p>
        </div>
      </div>

      <div className="pt-2.5 mt-3 border-t border-prevu-surface-light/50 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-prevu-text-muted">
          <FileText className="w-3.5 h-3.5 text-emerald-400" />
          <span className={subject.paperCount > 0 ? 'text-white font-semibold' : 'opacity-60'}>
            {subject.paperCount} Papers
          </span>
        </span>

        <div className="flex items-center gap-1.5">
          <Link
            href={examPrepUrl}
            title="Open Exam Prep workspace"
            className="p-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 transition-colors"
          >
            <Target className="w-3.5 h-3.5" />
          </Link>
          <Link
            href={subjectUrl}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-prevu-surface-light hover:bg-emerald-500 hover:text-black text-white transition-all"
          >
            <span>Hub</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  )
}
