import Link from 'next/link'
import { cookies } from 'next/headers'
import { authAdmin } from '@/lib/firebase/server'
import { isSuperAdminEmail } from '@/lib/auth/admin-check'
import { getSupabaseAdmin } from '@/utils/supabase/admin'
import HeaderNav from '@/components/HeaderNav'
import SemesterSwitcherPill from '@/components/navigation/SemesterSwitcherPill'
import LiveExamRadarRibbon from '@/components/navigation/LiveExamRadarRibbon'
import ThemeSwitcherDropdown from '@/components/theme/ThemeSwitcherDropdown'

export default async function Header() {
  const token = (await cookies()).get('firebase-token')?.value
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let user: any = null
  let isAdmin = false

  if (token) {
    try {
      const decoded = await authAdmin.verifyIdToken(token)
      const uid = decoded.uid
      const email = decoded.email || null

      let dbName: string | null = null
      let dbUsername: string | null = null
      let dbRole: string | null = null
      let dbAvatar: string | null = null

      try {
        const supabase = getSupabaseAdmin()
        const { data: dbUser } = await supabase
          .from('users')
          .select('name, username, role, avatar_url')
          .eq('id', uid)
          .maybeSingle()

        if (dbUser) {
          dbName = dbUser.name?.trim() || null
          dbUsername = dbUser.username?.trim() || null
          dbRole = dbUser.role || null
          dbAvatar = dbUser.avatar_url || null
        }
      } catch (dbErr) {
        console.warn('Header user profile fetch error:', dbErr)
      }

      // Priority: Custom DB Name -> Custom DB Username -> Firebase token name -> email prefix
      const resolvedDisplayName = dbName || dbUsername || decoded.name || email?.split('@')[0] || 'Student'

      user = {
        uid,
        email,
        name: resolvedDisplayName,
        displayName: resolvedDisplayName,
        username: dbUsername,
        avatarUrl: dbAvatar
      }

      isAdmin = isSuperAdminEmail(email) || ['admin', 'super_admin', 'moderator'].includes(dbRole || '')
    } catch {
      user = null
    }
  }

  return (
    <>
      {/* 1. TOP LIVE ACADEMIC RADAR RIBBON (High-Attention, Zero Header Bloat) */}
      <LiveExamRadarRibbon />

      {/* 2. MASTER COMPACT HEADER */}
      <header className="border-b border-[#30363d]/70 bg-[#010409]/92 backdrop-blur-2xl sticky top-0 z-50 shadow-xl shadow-black/60">
        <div className="container mx-auto px-2.5 sm:px-4 max-w-7xl 2xl:max-w-[1720px] h-14 flex items-center justify-between gap-1.5 sm:gap-4">
          
          {/* Brand Logo & Compact Semester Compound: [prevu / Sem 1 ▾] */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0 min-w-0">
            <Link 
              href="/" 
              className="group font-mono text-base sm:text-xl font-extrabold tracking-tight text-white flex items-center gap-1.5 sm:gap-2 hover:opacity-90 transition-opacity shrink-0"
              title="Prevu Academic Repository"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/prevu-icon.svg"
                alt="Prevu"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform shrink-0"
              />
              <span className="font-black tracking-tight text-white">
                PRE<span className="text-[#10b981]">VU_</span>
              </span>
            </Link>

            <span className="hidden sm:inline text-[#30363d] font-mono text-xs select-none">/</span>

            {/* Compact Semester Selector: Sem 1, Sem 2... */}
            <SemesterSwitcherPill compact />

            {/* Terminal Theme Switcher on widescreen (accessible inside More menu on compact viewports) */}
            <div className="hidden xl:inline-flex items-center ml-1">
              <ThemeSwitcherDropdown />
            </div>
          </div>

          {/* Dynamic Compact Capsule Navigation & Actions */}
          <HeaderNav user={user} isAdmin={isAdmin} />

        </div>
      </header>
    </>
  )
}
