import type { Metadata } from 'next'
import { createClient } from '@/utils/supabase/server'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'
import Header from '@/components/Header'
import StudyMaterialClient from '@/app/study-material/StudyMaterialClient'
import { getUserBookmarkIds, getUserUpvotedResourceIds, getResourceUpvoteCounts } from '@/app/dashboard/actions'
import BrowseFilterBar from '@/components/browse/BrowseFilterBar'
import CourseWorkspaceDeck from '@/components/browse/CourseWorkspaceDeck'
import BrowseResourceList from '@/components/browse/BrowseResourceList'
import { Sparkles, MessageSquarePlus, FileQuestion, ChevronLeft, ChevronRight } from 'lucide-react'
import { resolveSearchKeywords } from '@/lib/search/smartSearch'
import { elasticScore } from '@/lib/search/elasticSearch'
import { FALLBACK_SUBJECTS_LIST, FALLBACK_EXAM_TYPES, enrichResourceWithFallback } from '@/lib/constants/fallbackSubjects'
import { getCachedAcademicCatalog } from '@/lib/supabase/catalogCache'

export const dynamic = 'force-dynamic'

const PAGE_SIZE = 12

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{
    year?: string
    sem?: string
    subject?: string
    type?: string
    branch?: string
    search?: string
    course?: string
    page?: string
  }>
}): Promise<Metadata> {
  const params = await searchParams
  const hasQueryNoise = Boolean(
    params.search ||
    params.course ||
    params.year ||
    params.subject ||
    params.type ||
    params.branch ||
    (params.page && parseInt(params.page, 10) > 1)
  )

  return {
    title: 'Browse CU PYQs, Notes & Question Papers (MST-1, MST-2, EST)',
    description:
      'Search and download verified Previous Year Question Papers (PYQs), MST-1, MST-2, EST PDFs, and study notes for BE-CSE at Chandigarh University across all 8 semesters.',
    alternates: {
      canonical: '/browse',
    },
    robots: hasQueryNoise
      ? { index: false, follow: true }
      : { index: true, follow: true },
  }
}

export default async function BrowsePage({
  searchParams,
}: {
  searchParams: Promise<{
    year?: string
    sem?: string
    subject?: string
    type?: string
    branch?: string
    search?: string
    course?: string
    page?: string
  }>
}) {
  const supabase = await createClient(true)
  const [bookmarkIds, userUpvotedIds, upvoteCounts] = await Promise.all([
    getUserBookmarkIds(),
    getUserUpvotedResourceIds(),
    getResourceUpvoteCounts()
  ])

  // Parse filters
  const params = await searchParams
  const yearFilter = params.year ? parseInt(params.year) : undefined
  const semFilter = params.sem ? parseInt(params.sem) : undefined
  const subjectFilter = params.subject ? parseInt(params.subject) : undefined
  const typeGroup = params.type === 'pyq' || params.type === 'drive' ? params.type : undefined
  const typeFilter = params.type && !typeGroup && !isNaN(Number(params.type)) ? parseInt(params.type) : undefined
  const branchFilter = params.branch ? parseInt(params.branch) : undefined
  const searchFilter = params.search?.trim() || params.course?.trim() || ''
  const currentPage = Math.max(1, parseInt(params.page || '1') || 1)

  // Fetch cached branches, subjects, and exam types (1h TTL)
  const {
    branches: branchesData,
    subjects: subjectsData,
    examTypes: examTypesData,
  } = await getCachedAcademicCatalog()

  const branches = branchesData

  // Dedicated compact vault layout for All-Year PYQs (/browse?type=pyq), YouTube Playlists (/browse?type=20), & Google Drive (/browse?type=drive)
  if (typeGroup === 'pyq' || typeGroup === 'drive' || typeFilter === 20) {
    const primaryRes = await supabase
      .from('resources')
      .select(`
        id, exam_year, file_path, file_type, original_filename, thumbnail_path, created_at, download_count, subject_id, exam_type_id, uploaded_by,
        subjects ( id, name, code, semester, year, branch_id ),
        exam_types ( id, name ),
        users ( name, cu_verified, username, role )
      `)
      .eq('status', 'approved')
      .order('created_at', { ascending: false })
      .limit(500)

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const vaultRaw: any[] | null = primaryRes.data

    const enrichedAll = (vaultRaw || []).map(enrichResourceWithFallback)
    const resolvedSubjects = (subjectsData && subjectsData.length > 0) ? subjectsData : FALLBACK_SUBJECTS_LIST
    const vaultMode =
      typeFilter === 20 ? 'youtube_only' : typeGroup === 'drive' ? 'gdrive_only' : 'pyq_only'

    return (
      <div className="min-h-screen flex flex-col bg-prevu-bg">
        <Header />
        <main className="flex-1">
          <StudyMaterialClient
            mode={vaultMode}
            initialMaterials={enrichedAll}
            allResources={enrichedAll}
            subjects={resolvedSubjects}
            branches={branches}
            bookmarkIds={bookmarkIds}
            userUpvotedIds={userUpvotedIds}
            upvoteCounts={upvoteCounts}
            initialYear={yearFilter}
            initialSearch={searchFilter}
          />
        </main>
      </div>
    )
  }

  const resolvedExamTypes = (examTypesData && examTypesData.length > 0) ? examTypesData : FALLBACK_EXAM_TYPES
  const hasDatabaseSubjects = Boolean(subjectsData && subjectsData.length > 0)
  const subjects = hasDatabaseSubjects ? subjectsData! : FALLBACK_SUBJECTS_LIST

  // Resolve search keywords, acronyms, and aliases
  const resolved = resolveSearchKeywords(searchFilter)
  
  // Find matching subject IDs using elastic fuzzy & alias matching on subject title/name
  let matchingSubjectIds: number[] = []
  if (resolved.normalized) {
    const matched = subjects.filter((s) => {
      const sName = s.name.toLowerCase()

      // Exact or partial canonical match
      if (resolved.canonicalNames.some((c) => sName.includes(c.toLowerCase()) || c.toLowerCase().includes(sName))) {
        return true
      }

      // Pattern match against subject title
      if (resolved.searchPatterns.some((p) => sName.includes(p))) {
        return true
      }

      // Elastic fuzzy typo-tolerant match against subject title
      const { score } = elasticScore(resolved.normalized, [
        { value: s.name, weight: 1.5 }
      ], resolved.searchPatterns)

      return score >= 40
    })
    matchingSubjectIds = matched.map((s) => s.id)
  }

  // Cross-semester intelligent handling:
  // If user filtered by semester (e.g. sem=4) but searched for a course in another semester (e.g. OS in Sem 3),
  // expand semester filter so user gets the actual papers instead of an empty screen.
  let effectiveSemFilter = semFilter
  let crossSemesterNotice: { searchedTerm: string; actualSemesters: number[] } | null = null

  if (semFilter && searchFilter && matchingSubjectIds.length > 0) {
    const subjectsInRequestedSem = subjects.filter(
      (s) => s.semester === semFilter && matchingSubjectIds.includes(s.id)
    )

    if (subjectsInRequestedSem.length === 0) {
      const actualSemesters = Array.from(
        new Set(
          subjects
            .filter((s) => matchingSubjectIds.includes(s.id) && s.semester)
            .map((s) => s.semester as number)
        )
      ).sort((a, b) => a - b)

      if (actualSemesters.length > 0) {
        effectiveSemFilter = undefined // Expand so user gets papers
        crossSemesterNotice = {
          searchedTerm: searchFilter,
          actualSemesters,
        }
      }
    }
  }

  // Build Query with resilient Left Joins (never drop rows if unlinked)
  let query = supabase
    .from('resources')
    .select(`
      id, exam_year, file_path, file_type, original_filename, subject_id, exam_type_id, uploaded_by, download_count,
      subjects ( name, code, semester, year, branch_id ),
      exam_types ( name ),
      users ( name, cu_verified, username, role )
    `, { count: 'exact' })
    .eq('status', 'approved')
    .order('created_at', { ascending: false })

  if (hasDatabaseSubjects) {
    if (branchFilter) query = query.eq('subjects.branch_id', branchFilter)
    if (yearFilter) query = query.eq('subjects.year', yearFilter)
    if (effectiveSemFilter) query = query.eq('subjects.semester', effectiveSemFilter)
  } else {
    // Resilient fallback filtering directly on subject_id using verified curriculum map
    if (effectiveSemFilter) {
      const semSubjectIds = subjects
        .filter((s) => s.semester === effectiveSemFilter)
        .map((s) => s.id)
      if (semSubjectIds.length > 0) {
        query = query.in('subject_id', semSubjectIds)
      }
    }
    if (yearFilter) {
      const yearSubjectIds = subjects
        .filter((s) => s.year === yearFilter)
        .map((s) => s.id)
      if (yearSubjectIds.length > 0) {
        query = query.in('subject_id', yearSubjectIds)
      }
    }
  }

  if (subjectFilter) query = query.eq('subject_id', subjectFilter)
  if (typeFilter) {
    query = query.eq('exam_type_id', typeFilter)
  }

  // Server-side elastic keyword search (skipped when an exact subjectFilter is selected)
  if (searchFilter && !subjectFilter) {
    const sanitizedSearch = searchFilter.replace(/[,()]/g, '').trim()
    const patternFilters = resolved.searchPatterns
      .map(p => p.replace(/[,()%]/g, '').trim())
      .filter(p => p.length >= 3)
      .slice(0, 4)
      .map(p => `original_filename.ilike.%${p}%`)

    if (matchingSubjectIds.length > 0) {
      const orClauses = [
        `subject_id.in.(${matchingSubjectIds.join(',')})`,
        `original_filename.ilike.%${sanitizedSearch}%`,
        ...patternFilters
      ]
      query = query.or(Array.from(new Set(orClauses)).join(','))
    } else {
      const isYear = !isNaN(parseInt(sanitizedSearch)) && parseInt(sanitizedSearch) > 2000
      if (isYear) {
        query = query.eq('exam_year', parseInt(sanitizedSearch))
      } else if (patternFilters.length > 0) {
        const orClauses = [`original_filename.ilike.%${sanitizedSearch}%`, ...patternFilters]
        query = query.or(Array.from(new Set(orClauses)).join(','))
      } else {
        query = query.ilike('original_filename', `%${sanitizedSearch}%`)
      }
    }
  }

  // Calculate range pagination
  const from = (currentPage - 1) * PAGE_SIZE
  const to = from + PAGE_SIZE - 1
  query = query.range(from, to)

  const { data: resourcesData, count } = await query
  const rawResources = resourcesData || []
  const resources = rawResources.map(enrichResourceWithFallback)
  const totalCount = count || resources.length
  const totalPages = Math.ceil(totalCount / PAGE_SIZE) || 1

  // Helper function to build page URLs while preserving current filters
  const buildPageUrl = (targetPage: number) => {
    const p = new URLSearchParams()
    if (params.search) p.set('search', params.search)
    if (params.branch) p.set('branch', params.branch)
    if (params.year) p.set('year', params.year)
    if (params.sem) p.set('sem', params.sem)
    if (params.subject) p.set('subject', params.subject)
    if (params.type) p.set('type', params.type)
    p.set('page', String(targetPage))
    return `/browse?${p.toString()}`
  }

  return (
    <div className="min-h-screen flex flex-col bg-prevu-bg overflow-x-clip">
      <Header />
      
      <main className="flex-1">
        {/* RESOURCE ARCHIVE SECTION */}
        <section id="resources" className="container mx-auto px-4 py-8 sm:py-10 max-w-7xl">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4 border-b border-prevu-surface-light pb-6">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-prevu-accent/15 text-prevu-accent border border-prevu-accent/30 uppercase tracking-wider">
                  Verified Archive
                </span>
                <span className="text-xs font-mono text-prevu-text-muted">
                  {totalCount} Question Papers Available
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                Academic Resource Archive
              </h1>
              <p className="text-xs sm:text-sm text-prevu-text-muted mt-1">
                Browse verified Previous Year Questions (MST-1, MST-2, EST) & study materials for Chandigarh University.
              </p>
            </div>

            <Button size="sm" className="shadow-lg shadow-prevu-accent/20 text-xs font-bold" asChild>
              <Link href="/upload">
                <Sparkles className="w-3.5 h-3.5 mr-1.5" /> Contribute Paper
              </Link>
            </Button>
          </div>

          {/* Subject-First Course Workspace Deck */}
          <CourseWorkspaceDeck
            subjects={subjects}
            currentSem={semFilter}
            currentSubject={subjectFilter}
            currentType={typeFilter}
          />

          {/* Interactive Filter Bar */}
          <BrowseFilterBar 
            subjects={subjects}
            examTypes={resolvedExamTypes}
            branches={branches}
            currentBranch={branchFilter}
            currentYear={yearFilter}
            currentSem={semFilter}
            currentSubject={subjectFilter}
            currentType={typeFilter}
            currentSearch={searchFilter}
          />

          {/* Cross-Semester Discovery Notice */}
          {crossSemesterNotice && (
            <div className="my-5 p-4 rounded-2xl bg-gradient-to-r from-emerald-950/70 via-prevu-surface to-emerald-950/70 border border-emerald-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xl backdrop-blur-xl animate-fade-in">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300 shrink-0">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-xs sm:text-sm text-emerald-100">
                  Found question papers for <strong className="text-white">&ldquo;{crossSemesterNotice.searchedTerm}&rdquo;</strong> in <strong className="text-emerald-300">Semester {(crossSemesterNotice.actualSemesters || []).join(' & ')}</strong> (none currently filed under Semester {semFilter}).
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
                <Button size="sm" className="h-8 text-xs font-bold bg-prevu-accent text-white hover:bg-prevu-accent-hover shadow-sm" asChild>
                  <Link href={`/browse?sem=${crossSemesterNotice.actualSemesters[0]}&search=${encodeURIComponent(searchFilter)}`}>
                    Filter to Sem {crossSemesterNotice.actualSemesters[0]}
                  </Link>
                </Button>
                <Button size="sm" variant="outline" className="h-8 text-xs border-emerald-500/40 text-emerald-200 hover:text-white" asChild>
                  <Link href={`/browse?search=${encodeURIComponent(searchFilter)}`}>
                    View All
                  </Link>
                </Button>
              </div>
            </div>
          )}

          {/* Unified Resources List (Supports Grid & Compact Table View) */}
          <section className="mt-6">
            {resources.length > 0 ? (
              <>
                <BrowseResourceList
                  resources={resources}
                  bookmarkIds={bookmarkIds}
                  userUpvotedIds={userUpvotedIds}
                  upvoteCounts={upvoteCounts}
                />

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-prevu-surface-light/80">
                    <div className="text-xs text-prevu-text-muted font-mono">
                      Showing <strong className="text-white">{from + 1}</strong> to <strong className="text-white">{Math.min(to + 1, totalCount)}</strong> of <strong className="text-white">{totalCount}</strong> papers
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={currentPage <= 1}
                        className="h-9 px-3 text-xs border-prevu-surface-light text-prevu-text-muted hover:text-white disabled:opacity-40"
                        asChild={currentPage > 1}
                      >
                        {currentPage > 1 ? (
                          <Link href={buildPageUrl(currentPage - 1)}>
                            <ChevronLeft className="w-3.5 h-3.5 mr-1" /> Previous
                          </Link>
                        ) : (
                          <span><ChevronLeft className="w-3.5 h-3.5 mr-1 inline" /> Previous</span>
                        )}
                      </Button>

                      <div className="flex items-center gap-1 px-2">
                        {Array.from({ length: totalPages }, (_, i) => i + 1)
                          .filter(page => page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1)
                          .map((page, index, array) => {
                            const isCurrent = page === currentPage
                            const prevPage = array[index - 1]
                            const showEllipsis = prevPage && page - prevPage > 1

                            return (
                              <div key={page} className="flex items-center">
                                {showEllipsis && (
                                  <span className="px-1.5 text-prevu-text-muted text-xs">...</span>
                                )}
                                <Button
                                  variant={isCurrent ? 'default' : 'ghost'}
                                  size="sm"
                                  className={`h-8 w-8 p-0 text-xs font-mono font-bold rounded-lg ${
                                    isCurrent 
                                      ? 'bg-prevu-accent text-white shadow-md shadow-prevu-accent/20' 
                                      : 'text-prevu-text-muted hover:text-white'
                                  }`}
                                  asChild={!isCurrent}
                                >
                                  {isCurrent ? (
                                    <span>{page}</span>
                                  ) : (
                                    <Link href={buildPageUrl(page)}>{page}</Link>
                                  )}
                                </Button>
                              </div>
                            )
                          })}
                      </div>

                      <Button
                        variant="outline"
                        size="sm"
                        disabled={currentPage >= totalPages}
                        className="h-9 px-3 text-xs border-prevu-surface-light text-prevu-text-muted hover:text-white disabled:opacity-40"
                        asChild={currentPage < totalPages}
                      >
                        {currentPage < totalPages ? (
                          <Link href={buildPageUrl(currentPage + 1)}>
                            Next <ChevronRight className="w-3.5 h-3.5 ml-1" />
                          </Link>
                        ) : (
                          <span>Next <ChevronRight className="w-3.5 h-3.5 ml-1 inline" /></span>
                        )}
                      </Button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-20 border border-prevu-surface-light bg-prevu-surface/60 rounded-3xl p-8 space-y-4 max-w-xl mx-auto shadow-2xl">
                <div className="w-16 h-16 rounded-2xl bg-prevu-surface border border-prevu-surface-light flex items-center justify-center mx-auto text-prevu-text-muted">
                  <FileQuestion className="w-8 h-8 text-prevu-accent" />
                </div>
                
                <h3 className="text-xl font-bold text-white">
                  No question papers found
                </h3>
                
                <p className="text-xs sm:text-sm text-prevu-text-muted leading-relaxed">
                  {searchFilter 
                    ? `We couldn't find any uploaded papers matching "${searchFilter}". You can request batchmates to upload it!`
                    : "No approved question papers match the selected filters."
                  }
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <Button variant="outline" size="sm" asChild className="border-prevu-surface-light text-xs">
                    <Link href="/browse">Clear All Filters</Link>
                  </Button>
                  
                  <Button size="sm" className="text-xs bg-prevu-accent text-white font-bold" asChild>
                    <Link href="/dashboard?tab=requests&action=new">
                      <MessageSquarePlus className="w-3.5 h-3.5 mr-1.5" /> Request this Paper
                    </Link>
                  </Button>
                </div>
              </div>
            )}
          </section>

        </section>
      </main>
    </div>
  )
}
