import { cookies } from 'next/headers'
import Header from '@/components/Header'
import CalculatorClient, {
  CalculatorPresetSubject,
  LatestCbtAttemptSummary,
} from '@/components/calculator/CalculatorClient'
import { authAdmin } from '@/lib/firebase/server'
import { getSupabaseAdmin } from '@/utils/supabase/admin'
import { getUserCbtAttempts } from '@/lib/cbt/actions'
import { CourseTypeId } from '@/lib/calculator/cuMarkingEngine'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Academic Marks, SGPA & CGPA Calculator | Prevu',
  description:
    'Calculate internal, external, online CBT, hybrid, and practical marks along with SGPA & cumulative CGPA for Chandigarh University.',
}

export default async function CalculatorPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; type?: string; pattern?: string }>
}) {
  const params = await searchParams
  let isAuthenticated = false
  let userName: string | undefined
  let defaultSemester = 1
  let defaultYear = 1
  let dbSemesterSubjects: CalculatorPresetSubject[] = []
  let latestCbtAttempt: LatestCbtAttemptSummary | null = null

  const token = (await cookies()).get('firebase-token')?.value
  if (token) {
    try {
      const decoded = await authAdmin.verifyIdToken(token)
      isAuthenticated = Boolean(decoded?.uid)
      const supabase = getSupabaseAdmin()
      const [userRes, subjectsRes, cbtAttempts] = await Promise.all([
        supabase
          .from('users')
          .select('name, current_semester')
          .eq('id', decoded.uid)
          .maybeSingle(),
        supabase.from('subjects').select('name, code, semester').order('name'),
        getUserCbtAttempts(decoded.uid),
      ])

      if (userRes.data) {
        userName = userRes.data.name || undefined
        if (userRes.data.current_semester) {
          defaultSemester = userRes.data.current_semester
          defaultYear = Math.ceil(defaultSemester / 2)
        }
      }

      if (subjectsRes.data) {
        dbSemesterSubjects = subjectsRes.data.map(s => ({
          name: s.name,
          code: s.code,
          semester: s.semester,
        }))
      }

      if (cbtAttempts && cbtAttempts.length > 0) {
        const latest = cbtAttempts[0]
        latestCbtAttempt = {
          subjectCode: latest.subjectCode,
          subjectName: latest.subjectName,
          score: latest.score,
          totalQuestions: latest.totalQuestions,
          percentage: latest.percentage,
        }
      }
    } catch {
      // Guest / unauthenticated fallback
    }
  }

  const initialTab =
    params.tab === 'basket' || params.tab === 'sgpa' || params.tab === 'cgpa' || params.tab === 'rules'
      ? params.tab
      : 'marks'
  const initialCourseType: CourseTypeId =
    params.type === 'aptitude' ||
    params.type === 'open-elective' ||
    params.type === 'hybrid' ||
    params.type === 'practical'
      ? params.type
      : params.pattern === '60'
        ? 'aptitude'
        : 'theory'
  const initialPatternId = params.pattern === '60' ? 'online-60' : undefined

  return (
    <div className="min-h-screen bg-[#07070b] text-prevu-text flex flex-col pb-24 md:pb-16 overflow-x-clip relative">
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-0">
        <div className="absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-emerald-500/[0.08] blur-[140px]" />
        <div className="absolute top-1/3 -right-24 w-[440px] h-[440px] rounded-full bg-teal-500/[0.06] blur-[140px]" />
      </div>

      <Header />

      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-6 max-w-7xl relative z-10">
        <CalculatorClient
          isAuthenticated={isAuthenticated}
          userName={userName}
          defaultSemester={defaultSemester}
          defaultYear={defaultYear}
          dbSemesterSubjects={dbSemesterSubjects}
          latestCbtAttempt={latestCbtAttempt}
          initialTab={initialTab}
          initialCourseType={initialCourseType}
          initialPatternId={initialPatternId}
        />
      </main>
    </div>
  )
}
