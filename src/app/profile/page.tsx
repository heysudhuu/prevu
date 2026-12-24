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
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col overflow-x-clip relative">
      {/* Ambient Black & Emerald Atmospheric Fade + Masked Dot Grid */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_65%_55%_at_50%_-10%,rgba(16,185,129,0.14),transparent_72%)]" />
        <div className="absolute top-1/3 -right-24 w-[460px] h-[460px] rounded-full bg-emerald-500/[0.05] blur-[140px]" />
        <div className="absolute bottom-0 left-1/4 w-[480px] h-[480px] rounded-full bg-emerald-600/[0.04] blur-[150px]" />
        <div
          className="absolute inset-x-0 top-0 h-[440px] opacity-[0.2]"
          style={{
            backgroundImage: 'radial-gradient(rgba(16,185,129,0.35) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.9), transparent)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.9), transparent)'
          }}
        />
      </div>

      <Header />

      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-5 max-w-7xl space-y-6 relative z-10 pb-20">
        
        {/* Top Breadcrumb Bar */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <Button variant="outline" size="sm" asChild className="h-9 px-3.5 rounded-lg text-xs bg-[#060908] border border-white/[0.08] text-zinc-400 hover:text-white hover:bg-[#0c1410] hover:border-emerald-500/35 transition-colors">
            <Link href="/dashboard" className="flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
            </Link>
          </Button>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#060908] border border-emerald-500/25">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-65" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="text-[11px] font-mono font-medium text-emerald-300">
              Student Identity Hub
            </span>
          </div>
        </div>

        {/* Profile Editor */}
        <ProfileForm user={userProfile} stats={stats} />

        {/* Official CBT Examination Transcript & Performance Record */}
        <div className="pt-4 border-t border-white/[0.06]">
          <ProfileCbtTranscript attempts={cbtAttempts} />
        </div>

        {/* Continuous Student Study Footprint */}
        <div className="pt-2">
          <RecentlyViewedBar />
        </div>

      </main>

      {/* Minimal Black & Green Footer */}
      <footer className="relative z-10 border-t border-white/[0.06] bg-gradient-to-b from-black to-[#030705]">
        <div className="container mx-auto px-4 max-w-7xl py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-2.5">
            <span className="font-mono font-bold tracking-tight text-white">
              PRE<span className="text-emerald-400">VU_</span>
            </span>
            <span className="text-zinc-700">·</span>
            <span>Student identity &amp; academic transcript</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/dashboard" className="hover:text-emerald-300 transition-colors">Dashboard</Link>
            <Link href="/cbt" className="hover:text-emerald-300 transition-colors">CBT Arena</Link>
            <Link href="/support" className="text-emerald-400/90 hover:text-emerald-300 transition-colors">Buy Prevu a Chai</Link>
            <a href="mailto:prevucu@gmail.com" className="font-mono text-[11px] hover:text-zinc-300 transition-colors">prevucu@gmail.com</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
