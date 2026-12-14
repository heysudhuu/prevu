import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { authAdmin } from '@/lib/firebase/server'
import { getSupabaseAdmin } from '@/utils/supabase/admin'
import Header from '@/components/Header'
import ProfileForm from '@/components/profile/ProfileForm'
import ProfileCbtTranscript from '@/components/profile/ProfileCbtTranscript'
import RecentlyViewedBar from '@/components/dashboard/RecentlyViewedBar'
import { getUserCbtAttempts } from '@/lib/cbt/actions'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'My Profile | Prevu',
  description: 'Manage your student profile, academic branch, handle, and contact details on Prevu.',
}

export default async function ProfilePage() {
  const token = (await cookies()).get('firebase-token')?.value
  if (!token) {
    redirect('/login')
  }

  let decoded
  try {
    decoded = await authAdmin.verifyIdToken(token)
  } catch {
    redirect('/login')
  }

  const supabase = getSupabaseAdmin()

  // Fetch full user profile, engagement stats & CBT test attempts in parallel
  const [userProfileRes, uploadsCountRes, bookmarksCountRes, cbtAttempts] = await Promise.all([
    supabase
      .from('users')
      .select('*')
      .eq('id', decoded.uid)
      .maybeSingle(),
    supabase
      .from('resources')
      .select('id', { count: 'exact', head: true })
      .eq('uploaded_by', decoded.uid),
    supabase
      .from('bookmarks')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', decoded.uid),
    getUserCbtAttempts(decoded.uid)
  ])

  const userProfile = userProfileRes.data
  const stats = {
    uploads: uploadsCountRes.count ?? 0,
    bookmarks: bookmarksCountRes.count ?? 0,
  }

  return (
    <div className="min-h-screen bg-[#07070b] text-prevu-text flex flex-col pb-24 md:pb-16 overflow-x-clip relative">
      {/* Ambient Translucent Atmospheric Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-0">
        <div className="absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-emerald-500/[0.08] blur-[140px]" />
        <div className="absolute top-1/3 -right-24 w-[440px] h-[440px] rounded-full bg-teal-500/[0.06] blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 w-[480px] h-[480px] rounded-full bg-emerald-600/[0.05] blur-[150px]" />
      </div>

      <Header />

      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-5 max-w-7xl space-y-5 relative z-10">
        
        {/* Top Breadcrumb Bar */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <Button variant="outline" size="sm" asChild className="h-9 px-3.5 rounded-xl text-xs bg-white/[0.03] border border-white/[0.07] text-prevu-text-muted hover:text-white hover:bg-white/[0.06] hover:border-white/[0.16] backdrop-blur-xl transition-all duration-300">
            <Link href="/dashboard" className="flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
            </Link>
          </Button>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.07] backdrop-blur-xl shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-mono font-semibold text-zinc-200 tracking-wide">
              Student Identity Hub
            </span>
          </div>
        </div>

        {/* Profile Editor */}
        <ProfileForm user={userProfile} stats={stats} />

        {/* Official CBT Examination Transcript & Performance Record */}
        <div className="pt-2 border-t border-white/[0.06]">
          <ProfileCbtTranscript attempts={cbtAttempts} />
        </div>

        {/* Continuous Student Study Footprint */}
        <div className="pt-2">
          <RecentlyViewedBar />
        </div>

      </main>
    </div>
  )
}
