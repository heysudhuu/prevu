import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import { authAdmin } from '@/lib/firebase/server'
import { CBT_SUBJECTS } from '@/lib/cbt/cbtRegistry'
import { FALLBACK_SUBJECTS_LIST, enrichResourceWithFallback } from '@/lib/constants/fallbackSubjects'
import { resolveSearchKeywords } from '@/lib/search/smartSearch'
import { elasticScore } from '@/lib/search/elasticSearch'
import { recordSearchQueryEvent } from '@/lib/analytics/tracker'

export const dynamic = 'force-dynamic'

interface CachedResourceRow {
  id: string
  exam_year: number | null
  original_filename: string | null
  subject_id: number | null
  exam_type_id: number | null
  download_count: number | null
  resource_link_type: string | null
  subjects?: { name?: string; code?: string; semester?: number } | null
  exam_types?: { name?: string } | null
}

let cachedResources: CachedResourceRow[] = []
let cacheTimestamp = 0
const CACHE_TTL_MS = 60_000

async function getApprovedResourcesIndex(): Promise<CachedResourceRow[]> {
  const now = Date.now()
  if (cachedResources.length > 0 && now - cacheTimestamp < CACHE_TTL_MS) {
    return cachedResources
  }

  try {
    const supabase = await createClient(true)
    const { data, error } = await supabase
      .from('resources')
      .select(`
        id, exam_year, original_filename, subject_id, exam_type_id, download_count, resource_link_type,
        subjects ( name, code, semester ),
        exam_types ( name )
      `)
      .eq('status', 'approved')
      .order('download_count', { ascending: false })
      .limit(800)

    if (!error && Array.isArray(data)) {
      cachedResources = data.map(enrichResourceWithFallback) as CachedResourceRow[]
      cacheTimestamp = now
    }
  } catch {
    // Keep previous cache or empty array on transient error
  }

  return cachedResources
}

export async function GET(request: NextRequest) {
  const startedAt = performance.now()
  const q = request.nextUrl.searchParams.get('q')?.trim() || ''
  const limitParam = parseInt(request.nextUrl.searchParams.get('limit') || '6', 10)
  const limit = Number.isFinite(limitParam) ? Math.min(Math.max(limitParam, 1), 15) : 6

  if (!q) {
    return NextResponse.json({ query: '', papers: [], cbt: [], courses: [], tookMs: 0 })
  }

  const resolved = resolveSearchKeywords(q)
  const resources = await getApprovedResourcesIndex()

  // 1. Score Papers / Study Materials by subject name & title
  const scoredPapers = resources
    .map(r => {
      const subjName = r.subjects?.name || ''
      const examType = r.exam_types?.name || ''
      const filename = r.original_filename || ''
      const yearStr = r.exam_year ? String(r.exam_year) : ''
      const semStr = r.subjects?.semester ? `sem ${r.subjects.semester}` : ''

      const { score, matchedTokens } = elasticScore(
        q,
        [
          { value: subjName, weight: 1.6 },
          { value: filename, weight: 1.35 },
          { value: examType, weight: 0.9 },
          { value: `${yearStr} ${semStr}`, weight: 0.6 }
        ],
        resolved.searchPatterns
      )

      const popularityBoost = Math.min((r.download_count || 0) * 0.15, 12)
      return {
        resource: r,
        score: score > 0 ? score + popularityBoost : 0,
        matchedTokens
      }
    })
    .filter(x => x.score >= 30)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ resource, score }) => ({
      id: resource.id,
      title: resource.original_filename || `${resource.subjects?.name || 'Study Resource'}`,
      subjectName: resource.subjects?.name || 'General',
      subjectCode: resource.subjects?.code || '',
      semester: resource.subjects?.semester || null,
      examType: resource.exam_types?.name || 'PYQ',
      examYear: resource.exam_year || null,
      linkType: resource.resource_link_type || 'pdf',
      score: Math.round(score),
      href: `/paper/${resource.id}`
    }))

  // 2. Score CBT Subjects by title & topics
  const scoredCbt = CBT_SUBJECTS.filter(s => s.isReady !== false)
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
    .filter(x => x.score >= 30)
    .sort((a, b) => b.score - a.score)
    .slice(0, Math.min(limit, 4))
    .map(({ subject, score }) => ({
      code: subject.code,
      name: subject.name,
      semester: subject.semester,
      totalQuestions: subject.totalQuestions,
      categoryLabel: subject.categoryLabel,
      score,
      href: `/cbt?subject=${encodeURIComponent(subject.code)}`
    }))

  // 3. Score Curriculum Courses (deduplicated by code + name)
  const seenCourseKeys = new Set<string>()
  const uniqueCourses = FALLBACK_SUBJECTS_LIST.filter(s => {
    const key = `${s.code.toLowerCase()}::${s.name.toLowerCase()}`
    if (seenCourseKeys.has(key)) return false
    seenCourseKeys.add(key)
    return true
  })

  const scoredCourses = uniqueCourses
    .map(c => {
      const { score } = elasticScore(
        q,
        [
          { value: c.name, weight: 1.6 },
          { value: `sem ${c.semester}`, weight: 0.5 }
        ],
        resolved.searchPatterns
      )
      return { course: c, score }
    })
    .filter(x => x.score >= 30)
    .sort((a, b) => b.score - a.score)
    .slice(0, Math.min(limit, 4))
    .map(({ course, score }) => ({
      id: course.id,
      code: course.code,
      name: course.name,
      semester: course.semester,
      score,
      href: `/browse?subject=${encodeURIComponent(String(course.id))}&search=${encodeURIComponent(course.name)}`
    }))

  const tookMs = Math.max(1, Math.round(performance.now() - startedAt))

  const cookieVid = request.cookies.get('prevu_vid')?.value
  let searchUserId: string | undefined
  const token = request.cookies.get('firebase-token')?.value
  if (token) {
    try {
      const decoded = await authAdmin.verifyIdToken(token)
      searchUserId = decoded.uid
    } catch {
      // Anonymous visitor
    }
  }

  void recordSearchQueryEvent(
    q,
    scoredPapers.length + scoredCbt.length + scoredCourses.length,
    cookieVid,
    searchUserId
  )

  return NextResponse.json(
    {
      query: q,
      papers: scoredPapers,
      cbt: scoredCbt,
      courses: scoredCourses,
      tookMs,
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    }
  )
}
