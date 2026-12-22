'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  FileText,
  CheckSquare,
  Users,
  AlertTriangle,
  Inbox,
  GraduationCap,
  Calendar,
  BarChart3,
  Bell,
  Shield,
  ScrollText,
  Activity,
  LogOut,
  Compass,
  X,
  Sparkles,
  SlidersHorizontal,
  MessageSquare
} from 'lucide-react'
import { auth } from '@/lib/firebase/client'
import { signOut } from 'firebase/auth'

export interface AdminNavBadgeCounts {
  pendingReview?: number
  openReports?: number
  openRequests?: number
  openDoubts?: number
  openFeedback?: number
  pendingCbt?: number
}

interface AdminSidebarProps {
  adminEmail?: string
  adminRole?: string
  badgeCounts?: AdminNavBadgeCounts
  isOpenMobile?: boolean
  onCloseMobile?: () => void
}

interface NavItem {
  name: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  badgeKey?: keyof AdminNavBadgeCounts
  badgeColor?: string
}

interface NavGroup {
  label: string
  items: NavItem[]
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
      { name: 'Analytics', href: '/admin/analytics', icon: BarChart3 }
    ]
  },
  {
    label: 'Content & Curriculum',
    items: [
      { name: 'Papers', href: '/admin/papers', icon: FileText },
      {
        name: 'Moderation',
        href: '/admin/moderation',
        icon: CheckSquare,
        badgeKey: 'pendingReview',
        badgeColor: 'bg-amber-500/15 text-amber-300 border-amber-500/30'
      },
      { name: 'Academic Data', href: '/admin/academic', icon: GraduationCap },
      { name: 'Calendar', href: '/admin/calendar', icon: Calendar }
    ]
  },
  {
    label: 'Community & CBT',
    items: [
      { name: 'Users', href: '/admin/users', icon: Users },
      {
        name: 'Requests',
        href: '/admin/requests',
        icon: Inbox,
        badgeKey: 'openRequests',
        badgeColor: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
      },
      {
        name: 'Reports',
        href: '/admin/reports',
        icon: AlertTriangle,
        badgeKey: 'openReports',
        badgeColor: 'bg-red-500/15 text-red-300 border-red-500/30'
      },
      {
        name: 'Student Doubts',
        href: '/admin/doubts',
        icon: MessageSquare,
        badgeKey: 'openDoubts',
        badgeColor: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
      },
      {
        name: 'Feedback Inbox',
        href: '/admin/feedback',
        icon: Inbox,
        badgeKey: 'openFeedback',
        badgeColor: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
      },
      {
        name: 'CBT Arena MCQs',
        href: '/admin/requests?tab=cbt',
        icon: Sparkles,
        badgeKey: 'pendingCbt',
        badgeColor: 'bg-purple-500/15 text-purple-300 border-purple-500/30'
      },
      {
        name: 'CBT Modification',
        href: '/admin/cbt-manager',
        icon: SlidersHorizontal
      }
    ]
  },
  {
    label: 'Platform & Security',
    items: [
      { name: 'Notifications', href: '/admin/notifications', icon: Bell },
      { name: 'Security', href: '/admin/security', icon: Shield },
      { name: 'Audit Logs', href: '/admin/audit-log', icon: ScrollText },
      { name: 'System Health', href: '/admin/system', icon: Activity }
    ]
  }
]

export function AdminSidebar({
  adminEmail = 'admin@prevu.app',
  adminRole = 'Super Admin',
  badgeCounts = {},
  isOpenMobile = false,
  onCloseMobile
}: AdminSidebarProps) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const router = useRouter()
  const currentTab = searchParams.get('tab')

  useEffect(() => {
    if (!isOpenMobile || !onCloseMobile) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpenMobile, onCloseMobile])

  const handleSignOut = async () => {
    try {
      await signOut(auth)
      document.cookie = 'firebase-token=; path=/; max-age=0'
      router.push('/login')
    } catch (err) {
      console.error('Sign out error:', err)
      router.push('/login')
    }
  }

  const sidebarContent = (
    <div className="flex flex-col h-full bg-prevu-surface border-r border-prevu-surface-light text-prevu-text">
      {/* Brand Header */}
      <div className="p-4 sm:p-5 border-b border-white/[0.07] flex items-center justify-between">
        <Link href="/admin/dashboard" className="flex items-center gap-2.5 group">
          <img
            src="/images/prevu-icon.svg"
            alt="PREVU logo"
            className="w-8 h-8 rounded-lg shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform select-none"
            draggable={false}
          />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-black text-sm tracking-[0.04em] leading-none">
                <span className="text-white">PRE</span>
                <span className="text-emerald-400">VU</span>
                <span className="text-emerald-400">_</span>
              </span>
              <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 uppercase">
                Admin
              </span>
            </div>
            <p className="text-[10.5px] text-zinc-400 mt-0.5">Vault Command Studio</p>
          </div>
        </Link>

        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="md:hidden p-1.5 rounded-lg text-prevu-text-muted hover:text-prevu-text hover:bg-prevu-surface-light"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Categorized Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {NAV_GROUPS.map(group => (
          <div key={group.label} className="space-y-1">
            <div className="px-3 pb-1 text-[10px] font-semibold font-mono uppercase tracking-wider text-prevu-text-muted/60">
              {group.label}
            </div>

            {group.items.map(item => {
              const [baseHref, queryPart] = item.href.split('?')
              const targetTab = queryPart ? new URLSearchParams(queryPart).get('tab') : null
              const isActive = targetTab
                ? pathname === baseHref && currentTab === targetTab
                : baseHref === '/admin/requests'
                ? pathname === '/admin/requests' && currentTab !== 'cbt'
                : pathname === baseHref || (baseHref !== '/admin/dashboard' && pathname.startsWith(baseHref))
              const count = item.badgeKey ? badgeCounts[item.badgeKey] ?? 0 : 0
              const Icon = item.icon

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onCloseMobile}
                  className={`relative flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors group ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {isActive && (
                    <>
                      <motion.span
                        layoutId="admin-sidebar-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500/20 via-emerald-500/10 to-transparent border border-emerald-500/35 shadow-sm"
                      />
                      <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-emerald-400 z-10" />
                    </>
                  )}
                  <div className="relative z-10 flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 transition-colors ${
                        isActive ? 'text-emerald-400' : 'text-zinc-500 group-hover:text-zinc-200'
                      }`}
                    />
                    <span className="truncate">{item.name}</span>
                  </div>

                  {count > 0 && (
                    <span
                      className={`relative z-10 px-1.5 py-0.5 rounded-full text-[10px] font-mono font-bold shrink-0 border ${
                        isActive ? 'bg-emerald-500/25 text-emerald-200 border-emerald-400/40' : item.badgeColor
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </Link>
              )
            })}
          </div>
        ))}
      </div>

      {/* Footer Profile & Actions */}
      <div className="p-3 border-t border-prevu-surface-light/80 space-y-2 bg-prevu-bg/40">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-prevu-text-muted hover:text-prevu-text hover:bg-prevu-surface-light/50 transition-colors"
        >
          <Compass className="w-4 h-4 text-emerald-400" />
          <span>Switch to Student View</span>
        </Link>

        <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between gap-2 px-2">
          <div className="min-w-0 flex-1 pl-1">
            <span className="text-[11px] font-semibold text-zinc-100 truncate block" title={adminEmail}>
              {adminEmail}
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="text-[10px] font-mono text-emerald-300 font-medium truncate">
                {adminRole}
              </span>
            </div>
          </div>

          <button
            onClick={handleSignOut}
            title="Sign out of Admin Console"
            aria-label="Sign out of Admin Console"
            className="p-1.5 rounded-lg text-prevu-text-muted hover:text-red-400 hover:bg-red-500/10 transition-colors shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden md:flex w-64 flex-col fixed inset-y-0 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {isOpenMobile && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Admin navigation"
          className="md:hidden fixed inset-0 z-50 flex"
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-prevu-surface">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  )
}
