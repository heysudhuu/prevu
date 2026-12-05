'use client'

import React, { useState, useEffect, useMemo, useRef } from 'react'
import { useRouter } from 'next/navigation'
import {
  Search,
  X,
  ArrowRight,
  FileText,
  GraduationCap,
  BookOpen,
  Zap,
  Command
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { CBT_SUBJECTS } from '@/lib/cbt/cbtRegistry'
import { FALLBACK_SUBJECTS_LIST } from '@/lib/constants/fallbackSubjects'
import { resolveSearchKeywords } from '@/lib/search/smartSearch'
import { elasticScore } from '@/lib/search/elasticSearch'
import { trackSearchQueryClient } from '@/lib/analytics/trackSearchClient'

interface ElasticPaperHit {
  id: string
  title: string
  subjectName: string
  subjectCode: string
  semester: number | null
  examType: string
  examYear: number | null
  linkType: string
  score: number
  href: string
}

interface ElasticCbtHit {
  code: string
  name: string
  semester: number
  totalQuestions: number
  categoryLabel: string
  score: number
  href: string
}

interface ElasticCourseHit {
  id: number
  code: string
  name: string
  semester: number
  score: number
  href: string
}

interface ElasticSearchBarProps {
  variant?: 'hero' | 'browse'
  value?: string
  onValueChange?: (val: string) => void
  onSubmitSearch: (query: string) => void
  onClearSearch?: () => void
  placeholder?: string
  showCtrlK?: boolean
}

type FlatItem =
  | { kind: 'paper'; href: string; data: ElasticPaperHit }
  | { kind: 'cbt'; href: string; data: ElasticCbtHit }
  | { kind: 'course'; href: string; data: ElasticCourseHit }

export default function ElasticSearchBar({
  variant = 'hero',
  value,
  onValueChange,
  onSubmitSearch,
  onClearSearch,
  placeholder,
  showCtrlK = false
}: ElasticSearchBarProps) {
  const router = useRouter()
  const containerRef = useRef<HTMLDivElement>(null)

  const [internalValue, setInternalValue] = useState('')
  const query = value !== undefined ? value : internalValue

  const setQuery = (next: string) => {
    setActiveIndex(-1)
    if (next.trim().length < 2) {
      setRemotePapers([])
      setRemoteCbt(null)
      setRemoteCourses(null)
      setIsFetching(false)
      setTookMs(null)
    }
    if (onValueChange) onValueChange(next)
    else setInternalValue(next)
  }

  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [remotePapers, setRemotePapers] = useState<ElasticPaperHit[]>([])
  const [remoteCbt, setRemoteCbt] = useState<ElasticCbtHit[] | null>(null)
  const [remoteCourses, setRemoteCourses] = useState<ElasticCourseHit[] | null>(null)
  const [isFetching, setIsFetching] = useState(false)
  const [tookMs, setTookMs] = useState<number | null>(null)

  // Instant 0ms local elastic index for Courses & CBT Subjects
  const localIndex = useMemo(() => {
    const trimmed = query.trim()
    if (!trimmed) {
      return { cbt: [] as ElasticCbtHit[], courses: [] as ElasticCourseHit[] }
    }

    const resolved = resolveSearchKeywords(trimmed)

    const cbtHits: ElasticCbtHit[] = CBT_SUBJECTS.filter(s => s.isReady !== false)
      .map(s => {
        const { score } = elasticScore(
          trimmed,
          [
            { value: s.name, weight: 1.6 },
            { value: s.categoryLabel, weight: 0.9 },
            { value: s.topics.join(' '), weight: 0.8 }
          ],
          resolved.searchPatterns
        )
        return {
          code: s.code,
          name: s.name,
          semester: s.semester,
          totalQuestions: s.totalQuestions,
          categoryLabel: s.categoryLabel,
          score,
          href: `/cbt?subject=${encodeURIComponent(s.code)}`
        }
      })
      .filter(h => h.score >= 30)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)

    const seen = new Set<string>()
    const courseHits: ElasticCourseHit[] = []
    for (const c of FALLBACK_SUBJECTS_LIST) {
      const key = `${c.code.toLowerCase()}::${c.name.toLowerCase()}`
      if (seen.has(key)) continue
      seen.add(key)

      const { score } = elasticScore(
        trimmed,
        [
          { value: c.name, weight: 1.6 },
          { value: `sem ${c.semester}`, weight: 0.5 }
        ],
        resolved.searchPatterns
      )
      if (score >= 30) {
        courseHits.push({
          id: c.id,
          code: c.code,
          name: c.name,
          semester: c.semester,
          score,
          href: `/browse?search=${encodeURIComponent(c.name)}`
        })
      }
    }

    courseHits.sort((a, b) => b.score - a.score)
    return {
      cbt: cbtHits,
      courses: courseHits.slice(0, 4)
    }
  }, [query])

  // Debounced live paper search via /api/search
  useEffect(() => {
    const trimmed = query.trim()
    if (trimmed.length < 2) {
      return
    }

    const controller = new AbortController()

    const timer = setTimeout(async () => {
      setIsFetching(true)
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}&limit=5`, {
          signal: controller.signal
        })
        if (!res.ok) throw new Error('Search failed')
        const data = await res.json()
        setRemotePapers(Array.isArray(data.papers) ? data.papers : [])
        setRemoteCbt(Array.isArray(data.cbt) ? data.cbt : null)
        setRemoteCourses(Array.isArray(data.courses) ? data.courses : null)
        setTookMs(typeof data.tookMs === 'number' ? data.tookMs : null)
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') return
      } finally {
        setIsFetching(false)
      }
    }, 140)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query])

  // Close on outside click
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  const displayCbt = remoteCbt && remoteCbt.length > 0 ? remoteCbt : localIndex.cbt
  const displayCourses = remoteCourses && remoteCourses.length > 0 ? remoteCourses : localIndex.courses

  const flatItems: FlatItem[] = useMemo(() => {
    const list: FlatItem[] = []
    remotePapers.forEach(p => list.push({ kind: 'paper', href: p.href, data: p }))
    displayCbt.forEach(c => list.push({ kind: 'cbt', href: c.href, data: c }))
    displayCourses.forEach(c => list.push({ kind: 'course', href: c.href, data: c }))
    return list
  }, [remotePapers, displayCbt, displayCourses])

  const hasDropdownContent =
    isOpen &&
    query.trim().length >= 1 &&
    (flatItems.length > 0 || isFetching)

  const handleNavigate = (href: string) => {
    setIsOpen(false)
    router.push(href)
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (activeIndex >= 0 && flatItems[activeIndex]) {
      handleNavigate(flatItems[activeIndex].href)
      return
    }
    setIsOpen(false)
    const trimmed = query.trim()
    if (trimmed.length >= 2) {
      trackSearchQueryClient(trimmed, flatItems.length)
    }
    onSubmitSearch(trimmed)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!hasDropdownContent) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex(prev => (prev + 1 < flatItems.length ? prev + 1 : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex(prev => (prev - 1 >= 0 ? prev - 1 : flatItems.length - 1))
    } else if (e.key === 'Escape') {
      setIsOpen(false)
      setActiveIndex(-1)
    }
  }

  const isHero = variant === 'hero'

  return (
    <div ref={containerRef} className="relative w-full">
      {isHero ? (
        <form
          onSubmit={handleFormSubmit}
          className="flex flex-row items-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-[#161b22] border border-[#30363d] focus-within:border-[#3fb950] focus-within:ring-2 focus-within:ring-[#3fb950]/20 shadow-2xl transition-all"
        >
          <div className="flex items-center gap-2 sm:gap-3 px-2.5 sm:px-3.5 py-1.5 sm:py-2 flex-1 min-w-0">
            <span className="text-emerald-400 font-bold shrink-0">$</span>
            <input
              type="text"
              value={query}
              onChange={e => {
                setQuery(e.target.value)
                setIsOpen(true)
              }}
              onFocus={() => setIsOpen(true)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder || 'Search by subject name (e.g. Computer Org, Biology, OS)...'}
              aria-label="Elastic academic search"
              autoComplete="off"
              className="w-full min-w-0 bg-transparent text-xs sm:text-sm text-white placeholder:text-[#7d8590] focus:outline-none font-mono"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setIsOpen(false)
                  onClearSearch?.()
                }}
                aria-label="Clear search"
                className="text-[#7d8590] hover:text-white p-1 shrink-0 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {showCtrlK && (
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
                className="hidden md:inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#21262d] hover:bg-[#30363d] text-[#7d8590] hover:text-white border border-[#30363d] text-[10px] font-mono shrink-0 transition-all cursor-pointer"
                title="Open Command Palette (Ctrl+K)"
              >
                <Command className="w-3 h-3 text-emerald-400" />
                <span>Ctrl+K</span>
              </button>
            )}
          </div>

          <div className="flex items-center shrink-0">
            <Button
              type="submit"
              className="px-3.5 sm:px-6 h-9 sm:h-10 text-xs font-bold rounded-xl bg-[#238636] hover:bg-[#2ea44f] text-white border border-[#2ea44f]/40 shadow-lg shadow-[#238636]/30 transition-all flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer font-mono"
            >
              <span className="sm:hidden">Go</span>
              <span className="hidden sm:inline">Explore Vault</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleFormSubmit} className="relative w-full group">
          <Search className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-prevu-text-muted group-focus-within:text-prevu-accent transition-colors" />
          <input
            type="text"
            value={query}
            onChange={e => {
              setQuery(e.target.value)
              setIsOpen(true)
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder || 'Search by subject name (e.g. Computer Org, Biology, Operating System)...'}
            aria-label="Elastic vault search"
            autoComplete="off"
            className="w-full pl-9 sm:pl-11 pr-20 sm:pr-24 py-2.5 sm:py-3 bg-prevu-surface/90 border border-prevu-surface-light hover:border-prevu-accent/50 focus:border-prevu-accent rounded-2xl text-xs sm:text-sm text-prevu-text placeholder:text-prevu-text-muted/60 focus:outline-none transition-all shadow-lg"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setIsOpen(false)
                  onClearSearch?.()
                }}
                aria-label="Clear search"
                className="p-1 text-prevu-text-muted hover:text-prevu-text cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <Button
              type="submit"
              size="sm"
              className="h-7.5 sm:h-8 px-2.5 sm:px-3.5 text-xs font-semibold rounded-xl cursor-pointer"
            >
              <span className="hidden sm:inline">Search</span>
              <span className="sm:hidden">Go</span>
            </Button>
          </div>
        </form>
      )}

      {/* Elastic Instant Dropdown */}
      {hasDropdownContent && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-[#0d1117] border border-[#30363d] rounded-2xl p-2 shadow-2xl shadow-black/80 z-50 text-left max-h-[70vh] overflow-y-auto overscroll-contain space-y-2">
          {/* Status / Speed Header */}
          <div className="px-2.5 py-1 flex items-center justify-between text-[10px] font-mono text-[#7d8590] border-b border-[#30363d]/60">
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <Zap className="w-3 h-3" />
              <span>Elastic Instant Search</span>
              {tookMs !== null && <span className="text-[#7d8590]">• {tookMs}ms</span>}
            </span>
            <span>{isFetching ? 'Indexing papers…' : '↑↓ navigate • Enter'}</span>
          </div>

          {/* 1. Direct Material / Paper Hits */}
          {remotePapers.length > 0 && (
            <div className="space-y-1">
              <div className="px-2.5 pt-0.5 text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold">
                Study Materials &amp; PYQs
              </div>
              {remotePapers.map((paper, idx) => {
                const isActive = activeIndex === idx
                return (
                  <button
                    key={paper.id}
                    type="button"
                    onClick={() => handleNavigate(paper.href)}
                    className={`w-full px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-xs transition-all cursor-pointer text-left ${
                      isActive ? 'bg-[#21262d] ring-1 ring-emerald-500/50' : 'hover:bg-[#161b22]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FileText className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <div className="min-w-0">
                        <div className="font-semibold text-white truncate">{paper.title}</div>
                        <div className="text-[11px] font-mono text-[#7d8590] truncate">
                          {paper.subjectName}
                          {paper.subjectCode ? ` • ${paper.subjectCode}` : ''}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {paper.examType && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                          {paper.examType}
                        </span>
                      )}
                      {paper.semester && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#21262d] text-[#7d8590] border border-[#30363d]">
                          S{paper.semester}
                        </span>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          )}

          {/* 2. CBT Mock Test Hits */}
          {displayCbt.length > 0 && (
            <div className="space-y-1">
              <div className="px-2.5 pt-0.5 text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">
                CBT Mock Tests
              </div>
              {displayCbt.map((subj, idx) => {
                const flatIdx = remotePapers.length + idx
                const isActive = activeIndex === flatIdx
                return (
                  <button
                    key={subj.code}
                    type="button"
                    onClick={() => handleNavigate(subj.href)}
                    className={`w-full px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-xs transition-all cursor-pointer text-left ${
                      isActive ? 'bg-[#21262d] ring-1 ring-emerald-500/50' : 'hover:bg-[#161b22]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <GraduationCap className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <div className="min-w-0">
                        <div className="font-semibold text-white truncate">{subj.name}</div>
                        <div className="text-[11px] font-mono text-[#7d8590] truncate">
                          {subj.code} • {subj.categoryLabel}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/30 shrink-0">
                      {subj.totalQuestions} MCQs
                    </span>
                  </button>
                )
              })}
            </div>
          )}

          {/* 3. Curriculum Course Hits */}
          {displayCourses.length > 0 && (
            <div className="space-y-1">
              <div className="px-2.5 pt-0.5 text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold">
                Courses &amp; Subjects
              </div>
              {displayCourses.map((course, idx) => {
                const flatIdx = remotePapers.length + displayCbt.length + idx
                const isActive = activeIndex === flatIdx
                return (
                  <button
                    key={`${course.id}-${course.code}`}
                    type="button"
                    onClick={() => handleNavigate(course.href)}
                    className={`w-full px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-xs transition-all cursor-pointer text-left ${
                      isActive ? 'bg-[#21262d] ring-1 ring-emerald-500/50' : 'hover:bg-[#161b22]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <BookOpen className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <div className="min-w-0">
                        <div className="font-semibold text-white truncate">{course.name}</div>
                        <div className="text-[11px] font-mono text-[#7d8590] truncate">{course.code}</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#21262d] text-emerald-400 border border-[#30363d] shrink-0">
                      Sem {course.semester}
                    </span>
                  </button>
                )
              })}
            </div>
          )}

          {/* Footer: Search All in Vault */}
          <button
            type="button"
            onClick={() => {
              setIsOpen(false)
              onSubmitSearch(query.trim())
            }}
            className="w-full px-3 py-2 rounded-xl bg-[#161b22] hover:bg-[#21262d] border border-[#30363d] text-xs font-mono text-emerald-400 flex items-center justify-between cursor-pointer transition-colors"
          >
            <span className="truncate">Search all vault files for &ldquo;{query.trim()}&rdquo;</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      )}
    </div>
  )
}
