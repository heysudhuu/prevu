import {
  getPendingCbtQuestions,
  getPendingCbtSubjects,
  getApprovedContributedQuestions,
  getCbtOverrides,
  getAllCbtQuestionReports
} from '@/lib/cbt/actions'
import CbtModerationClient from '@/components/admin/CbtModerationClient'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'CBT Studio & Moderation | Prevu Studio',
  description: 'Manage live CBT subjects, edit or add MCQs, review student reports, and approve contributed questions.'
}

export default async function AdminCbtModerationPage() {
  const [pendingQuestions, pendingSubjects, approvedQuestions, overrides, questionReports] = await Promise.all([
    getPendingCbtQuestions(),
    getPendingCbtSubjects(),
    getApprovedContributedQuestions().catch(() => []),
    getCbtOverrides().catch(() => ({ subjectOverrides: [], questionOverrides: [] })),
    getAllCbtQuestionReports().catch(() => [])
  ])

  return (
    <div className="space-y-6 pb-12">
      <CbtModerationClient 
            initialQuestions={JSON.parse(JSON.stringify(pendingQuestions || []))} 
            initialSubjects={JSON.parse(JSON.stringify(pendingSubjects || []))}
            approvedQuestions={JSON.parse(JSON.stringify(approvedQuestions || []))}
            initialSubjectOverrides={JSON.parse(JSON.stringify(overrides.subjectOverrides || []))}
            initialQuestionOverrides={JSON.parse(JSON.stringify(overrides.questionOverrides || []))}
        questionReports={JSON.parse(JSON.stringify(questionReports || []))}
      />
    </div>
  )
}
