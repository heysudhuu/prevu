import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { getAdminSession, getAdminStats } from './actions'
import { getSupabaseAdmin } from '@/utils/supabase/admin'
import { AdminLayoutShell } from '@/components/admin/layout/AdminLayoutShell'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Prevu Admin Studio | BE-CSE Vault',
  description: 'Enterprise university resource administration platform for Prevu.'
}

export default async function AdminLayout({
  children
}: {
  children: React.ReactNode
}) {
  const session = await getAdminSession()
  if (!session) {
    const token = (await cookies()).get('firebase-token')?.value
    if (!token) {
      redirect('/login?redirect=%2Fadmin%2Fdashboard')
    }
    redirect('/dashboard?error=admin_unauthorized')
  }

  // Fetch real-time badge counts (non-blocking fallback)
  const stats = await getAdminStats().catch(() => null)

  // Fetch search items for ⌘K palette (fast, non-blocking with 1.5s timeout)
  let searchPapers: Array<{ id: string; title: string; code: string; year?: number }> = []
  let searchUsers: Array<{ id: string; name: string; username?: string; email?: string; student_uid?: string }> = []
  let openFeedbackCount = 0

  try {
    const supabase = getSupabaseAdmin()
    const paletteQuery = Promise.all([
      supabase.from('resources').select('id, exam_year, subjects(name, code)').limit(25),
      supabase.from('users').select('id, name, username, email, student_uid').limit(25),
      supabase.from('suggestions').select('id', { count: 'exact', head: true }).eq('status', 'new')
    ])
    const paletteTimeout = new Promise<[{ data: null }, { data: null }, { count: null }]>((resolve) =>
      setTimeout(() => resolve([{ data: null }, { data: null }, { count: null }]), 1500)
    )
    const [{ data: papers }, { data: users }, feedbackRes] = await Promise.race([paletteQuery, paletteTimeout])
    openFeedbackCount = feedbackRes?.count || 0

    if (papers) {
      searchPapers = (papers as any[]).map((item: any) => {
        const sub = Array.isArray(item.subjects) ? item.subjects[0] : item.subjects
        return {
          id: item.id,
          title: sub?.name || 'Untitled Paper',
          code: sub?.code || 'CSE',
          year: item.exam_year
        }
      })
    }

    if (users) {
      searchUsers = (users as any[]).map((u: any) => ({
        id: u.id,
        name: u.name,
        username: u.username,
        email: u.email,
        student_uid: u.student_uid
      }))
    }
  } catch {
    // search palette fallback
  }

  return (
    <AdminLayoutShell
      adminEmail={session.email}
      adminRole={session.isSuperAdmin ? 'Super Admin' : session.role.toUpperCase()}
      badgeCounts={{
        pendingReview: stats?.pendingCount || 0,
        openReports: stats?.openReportsCount || 0,
        openRequests: stats?.openRequestsCount || 0,
        openDoubts: stats?.openDoubtsCount || 0,
        openFeedback: openFeedbackCount,
        pendingCbt: 0
      }}
      searchPapers={searchPapers}
      searchUsers={searchUsers}
    >
      {children}
    </AdminLayoutShell>
  )
}
