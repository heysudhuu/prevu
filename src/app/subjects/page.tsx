import { unstable_cache } from 'next/cache'
import { getSupabaseAdmin } from '@/utils/supabase/admin'
import { getOrSetCache } from '@/lib/redis/client'
import Header from '@/components/Header'
import SubjectsClient, { SubjectSummary } from './SubjectsClient'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Subjects Directory (Semesters 1–8) | Prevu',
  description: 'Browse all university engineering subjects across Semesters 1 to 8. Access dedicated Subject Hubs, paper archives, syllabi, and study resources.'
}

const getCachedSubjectsDirectory = unstable_cache(
  async () =>
    getOrSetCache('prevu:subjects_directory:v1', 1800, async (): Promise<SubjectSummary[]> => {
      const supabase = getSupabaseAdmin()

      const [{ data: subjectsData }, { data: resourcesData }] = await Promise.all([
        supabase
          .from('subjects')
          .select('id, name, code, semester, year, branch_id, branches(name)')
          .order('semester', { ascending: true })
          .order('name', { ascending: true }),
        supabase
          .from('resources')
          .select('subject_id')
          .eq('status', 'approved')
          .limit(2000),
      ])

      const paperCountMap = new Map<number, number>()
      resourcesData?.forEach((r: { subject_id?: number | null }) => {
        if (r.subject_id) {
          paperCountMap.set(r.subject_id, (paperCountMap.get(r.subject_id) || 0) + 1)
        }
      })

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (subjectsData || []).map((sub: any) => {
        const branchName = Array.isArray(sub.branches) ? sub.branches[0]?.name : sub.branches?.name
        return {
          id: sub.id,
          name: sub.name,
          code: sub.code,
          semester: sub.semester,
          year: sub.year,
          branchName: branchName || 'BE-CSE',
          paperCount: paperCountMap.get(sub.id) || 0,
        }
      })
    }),
  ['subjects-directory-v1'],
  { revalidate: 1800 }
)

export default async function SubjectsPage() {
  const subjects = await getCachedSubjectsDirectory()

  return (
    <div className="min-h-screen flex flex-col bg-prevu-bg text-prevu-text">
      <Header />
      <main className="flex-1">
        <SubjectsClient initialSubjects={subjects} />
      </main>
    </div>
  )
}
