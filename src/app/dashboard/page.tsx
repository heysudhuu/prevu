import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { authAdmin } from '@/lib/firebase/server'
import { getSupabaseAdmin } from '@/utils/supabase/admin'
import Header from '@/components/Header'
import { getBookmarkedResources, getPaperRequests } from './actions'
import { getUserCbtAttempts } from '@/lib/cbt/actions'
import { isSuperAdminEmail } from '@/lib/auth/admin-check'
import StudentDashboardTabs from '@/components/dashboard/StudentDashboardTabs'
import WelcomeFamilyModal from '@/components/dashboard/WelcomeFamilyModal'
import DashboardWelcomeBanner from '@/components/dashboard/DashboardWelcomeBanner'
import DashboardHero from '@/components/dashboard/DashboardHero'
import ScrollProgressBar from '@/components/ui/kinetic/ScrollProgressBar'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'My Dashboard | Prevu',
  description: 'Manage study materials, exams, saved question papers, and requests on Prevu.',
}

export default async function StudentDashboardPage({
  searchParams
}: {
  searchParams?: Promise<{ tab?: string; action?: string; branch?: string }>
}) {
  const resolvedParams = searchParams ? await searchParams : {}
  const targetTab = resolvedParams.tab || 'browse'
  const targetAction = resolvedParams.action

  const token = (await cookies()).get('firebase-token')?.value
  if (!token) {
    const redirectUrl = resolvedParams.tab 
      ? `/dashboard?tab=${resolvedParams.tab}${targetAction ? `&action=${targetAction}` : ''}`
      : '/dashboard'
    redirect(`/login?redirect=${encodeURIComponent(redirectUrl)}`)
  }

  let decoded
  try {
    decoded = await authAdmin.verifyIdToken(token)
  } catch {
    const redirectUrl = resolvedParams.tab 
      ? `/dashboard?tab=${resolvedParams.tab}${targetAction ? `&action=${targetAction}` : ''}`
      : '/dashboard'
    redirect(`/login?redirect=${encodeURIComponent(redirectUrl)}`)
  }

  const supabase = getSupabaseAdmin()

  // Fetch user profile
  const { data: userProfile } = await supabase
    .from('users')
    .select('*')
    .eq('id', decoded.uid)
    .maybeSingle()

  if (userProfile?.status === 'suspended') {
    const isExpired =
      userProfile.suspended_until && new Date(userProfile.suspended_until) <= new Date()
    if (isExpired) {
      await supabase
        .from('users')
        .update({
          status: 'active',
          suspended_until: null,
          suspended_reason: null,
          suspended_at: null,
          suspended_by: null,
        })
        .eq('id', decoded.uid)
      try {
        await authAdmin.updateUser(decoded.uid, { disabled: false })
      } catch {
        // ignore
      }
    } else {
      redirect('/login?error=suspended')
    }
  }

  const isAdmin = userProfile?.role === 'admin' || userProfile?.role === 'super_admin' || isSuperAdminEmail(decoded.email)

  if (userProfile && !userProfile.student_uid && !isAdmin) {
    redirect('/onboarding?redirect=/dashboard')
  }

  // Fetch resources uploaded by this student
  const { data: myResources } = await supabase
    .from('resources')
    .select(`
      *,
      subjects ( name, code, semester, year ),
      exam_types ( name )
    `)
    .eq('uploaded_by', decoded.uid)
    .order('created_at', { ascending: false })

  const approvedCount = myResources?.filter(r => r.status === 'approved').length || 0

  // Fetch bookmarks, requests, and student CBT mock attempts in parallel
  const [savedResources, paperRequests, cbtAttempts] = await Promise.all([
    getBookmarkedResources(),
    getPaperRequests(),
    getUserCbtAttempts(decoded.uid)
  ])

  // Fetch targeted recommended papers for this student's semester (capped at 12)
  const userSem = userProfile?.current_semester || 1
  const { data: recommendedPapers } = await supabase
    .from('resources')
    .select(`
      id, exam_year, file_path, status, created_at,
      subjects!inner ( name, code, semester, year ),
      exam_types ( name ),
      users ( name, cu_verified, username, role )
    `)
    .eq('status', 'approved')
    .eq('subjects.semester', userSem)
    .order('created_at', { ascending: false })
    .limit(12)

  return (
    <div className="relative min-h-screen bg-black text-zinc-100 flex flex-col overflow-x-clip">
      {/* Ambient Emerald-to-Black Atmospheric Fade & Masked Dot Grid */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_65%_55%_at_50%_-10%,rgba(16,185,129,0.14),transparent_72%)]" />
        <div className="absolute -top-24 right-[10%] h-72 w-72 rounded-full bg-emerald-500/[0.05] blur-[100px]" />
        <div
          className="absolute inset-x-0 top-0 h-[420px] opacity-[0.22]"
          style={{
            backgroundImage: 'radial-gradient(rgba(16,185,129,0.35) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.9), transparent)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.9), transparent)'
          }}
        />
      </div>

      <ScrollProgressBar />
      <Header />

      <main className="relative z-10 flex-1 container mx-auto px-4 py-6 max-w-7xl space-y-6">
        
        {/* Zone A: Hero Command Center (Welcome + Actions + Animated Stat Counters) */}
        <DashboardHero
          userProfile={userProfile}
          isAdmin={isAdmin}
          stats={{
            contributions: myResources?.length || 0,
            saved: savedResources.length,
            cbtMocks: cbtAttempts.length,
            requests: paperRequests.length,
            approved: approvedCount
          }}
        />

        {/* First-Login Welcome Popup / Card (Seen on first visit) */}
        {userProfile && <WelcomeFamilyModal userProfile={userProfile} />}

        {/* Dashboard Welcome Banner (Dismissible) */}
        {userProfile && <DashboardWelcomeBanner userProfile={userProfile} />}

        {/* Zone B & C: Two-Column Interactive Workspace + Activity Discovery Strip */}
        <StudentDashboardTabs 
          userProfile={userProfile}
          myResources={myResources || []}
          savedResources={savedResources}
          paperRequests={paperRequests}
          cbtAttempts={cbtAttempts}
          liveResources={recommendedPapers || []}
          initialTab={targetTab}
          initialAction={targetAction}
        />

      </main>

      {/* Modern Minimal Black & Green Dashboard Footer */}
      <footer className="relative z-10 mt-14 border-t border-white/[0.06] bg-gradient-to-b from-black to-[#030705]">
        <div className="container mx-auto px-4 max-w-7xl py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-2.5">
            <span className="font-mono font-bold tracking-tight text-white">
              PRE<span className="text-emerald-400">VU_</span>
            </span>
            <span className="text-zinc-700">·</span>
            <span>Chandigarh University student workspace</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <a href="/browse" className="hover:text-emerald-300 transition-colors">Archive</a>
            <a href="/cbt" className="hover:text-emerald-300 transition-colors">CBT Arena</a>
            <a href="/contacts" className="hover:text-emerald-300 transition-colors">CU Contacts</a>
            <a href="/support" className="text-emerald-400/90 hover:text-emerald-300 transition-colors">Buy Prevu a Chai</a>
            <a href="mailto:prevucu@gmail.com" className="font-mono text-[11px] hover:text-zinc-300 transition-colors">
              prevucu@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
