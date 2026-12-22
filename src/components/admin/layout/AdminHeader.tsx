'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Menu,
  Search,
  ChevronRight,
  ShieldCheck,
  Command,
  Plus,
  GraduationCap,
  SlidersHorizontal,
  Bell,
  Keyboard
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import type { AdminNavBadgeCounts } from './AdminSidebar'

interface AdminHeaderProps {
  onOpenMobileSidebar: () => void
  onOpenCommandPalette: () => void
  onOpenShortcuts?: () => void
  badgeCounts?: AdminNavBadgeCounts
}

const ROUTE_TITLES: Record<string, string> = {
  dashboard: 'Dashboard',
  papers: 'Academic Vault Repository',
  moderation: 'Moderation Queue',
  users: 'Users Directory',
  reports: 'Problem Reports',
  requests: 'Requests & Approvals',
  doubts: 'Student Doubts',
  feedback: 'Feedback Inbox',
  'cbt-manager': 'CBT Modification Studio',
  'cbt-moderation': 'CBT Moderation',
  academic: 'Academic Data & Curriculum',
  calendar: 'Academic Calendar',
  analytics: 'Analytics & Insights',
  notifications: 'Notifications',
  security: 'Security Center',
  'audit-log': 'Audit Logs',
  system: 'System Health'
}

export function AdminHeader({
  onOpenMobileSidebar,
  onOpenCommandPalette,
  onOpenShortcuts,
  badgeCounts = {}
}: AdminHeaderProps) {
  const pathname = usePathname()
  const segments = pathname.split('/').filter(Boolean)
  const currentModule = segments[1] || 'dashboard'
  const moduleTitle = ROUTE_TITLES[currentModule] || 'Admin Console'
  const [liveCount, setLiveCount] = useState<number | null>(null)
  const [bellOpen, setBellOpen] = useState(false)
  const bellRef = useRef<HTMLDivElement | null>(null)

  const notificationItems = [
    { label: 'Pending Moderation', count: badgeCounts.pendingReview ?? 0, href: '/admin/moderation', color: 'text-amber-300' },
    { label: 'Feedback Inbox', count: badgeCounts.openFeedback ?? 0, href: '/admin/feedback', color: 'text-emerald-300' },
    { label: 'Open Paper Requests', count: badgeCounts.openRequests ?? 0, href: '/admin/requests', color: 'text-cyan-300' },
    { label: 'Problem Reports', count: badgeCounts.openReports ?? 0, href: '/admin/reports', color: 'text-red-300' },
    { label: 'Student Doubts', count: badgeCounts.openDoubts ?? 0, href: '/admin/doubts', color: 'text-emerald-300' },
    { label: 'Pending CBT MCQs', count: badgeCounts.pendingCbt ?? 0, href: '/admin/requests?tab=cbt', color: 'text-teal-300' },
  ]
  const totalNotifications = notificationItems.reduce((sum, i) => sum + i.count, 0)

  useEffect(() => {
    if (!bellOpen) return
    const onDown = (e: MouseEvent) => {
      if (bellRef.current && !bellRef.current.contains(e.target as Node)) {
        setBellOpen(false)
      }
    }
    window.addEventListener('mousedown', onDown)
    return () => window.removeEventListener('mousedown', onDown)
  }, [bellOpen])

  useEffect(() => {
    let isMounted = true
    const fetchLiveCount = async () => {
      if (typeof document !== 'undefined' && document.hidden) return
      try {
        const res = await fetch('/api/admin/analytics/live')
        if (res.ok) {
          const data = await res.json()
          if (isMounted && typeof data.liveVisitorsCount === 'number') {
            setLiveCount(data.liveVisitorsCount)
          }
        }
      } catch {
        // silent fail
      }
    }

    fetchLiveCount()
    const interval = setInterval(fetchLiveCount, 60000)
    return () => {
      isMounted = false
      clearInterval(interval)
    }
  }, [])

  return (
    <header className="sticky top-0 z-20 h-16 border-b border-white/[0.07] bg-[#07090e]/80 backdrop-blur-xl flex items-center justify-between px-4 sm:px-6">
      {/* Left: Mobile trigger & Breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileSidebar}
          className="md:hidden p-2 rounded-xl text-prevu-text-muted hover:text-prevu-text hover:bg-prevu-surface-light transition-colors"
          aria-label="Open navigation sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs">
          <Link
            href="/admin/dashboard"
            className="text-prevu-text-muted hover:text-prevu-text transition-colors font-medium flex items-center gap-1.5"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Admin</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-prevu-text-muted/60" />
          <span className="font-semibold text-prevu-text capitalize">
            {currentModule.replace('-', ' ')}
          </span>
          <span className="hidden sm:inline text-prevu-text-muted/60">•</span>
          <span className="hidden sm:inline text-prevu-text-muted text-[11px]">
            {moduleTitle}
          </span>
        </nav>
      </div>

      {/* Right: ⌘K trigger, operational indicator, actions */}
      <div className="flex items-center gap-3">
        {/* Global ⌘K Search Button */}
        <button
          onClick={onOpenCommandPalette}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/50 border border-white/[0.08] text-xs text-zinc-400 hover:text-white hover:border-emerald-500/40 transition-all shadow-sm group"
        >
          <Search className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400 transition-colors" />
          <span className="hidden md:inline text-xs">Search vault, users, codes...</span>
          <span className="md:hidden text-xs">Search...</span>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono font-semibold bg-prevu-surface border border-prevu-surface-light text-prevu-text-muted rounded">
            <Command className="w-2.5 h-2.5" /> K
          </kbd>
        </button>

        {/* Live Active Viewers Counter (Admin Only) */}
        <Link
          href="/admin/analytics"
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-mono font-semibold text-emerald-400 hover:bg-emerald-500/20 transition-all cursor-pointer shadow-sm"
          title="Live visitors watching website right now. Click for detailed analytics."
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          <span>{liveCount !== null ? `${liveCount} Live` : 'Live'}</span>
        </Link>

        {/* Operational Indicator */}
        <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-medium text-emerald-300">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Operational</span>
        </div>

        {/* Quick Add Shortcuts */}
        <div className="hidden xl:flex items-center gap-1.5">
          <Link
            href="/admin/academic"
            className="h-8 px-2.5 rounded-xl bg-black/50 border border-white/[0.08] text-[11px] font-medium text-zinc-300 hover:text-white hover:border-emerald-500/40 transition-colors flex items-center gap-1.5"
            title="Add or edit curriculum subjects"
          >
            <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
            <span>+ Subject</span>
          </Link>
          <Link
            href="/admin/cbt-manager"
            className="h-8 px-2.5 rounded-xl bg-black/50 border border-white/[0.08] text-[11px] font-medium text-zinc-300 hover:text-white hover:border-emerald-500/40 transition-colors flex items-center gap-1.5"
            title="Manage CBT Arena subjects & MCQs"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-400" />
            <span>CBT Studio</span>
          </Link>
        </div>

        {/* Global Admin Notification Bell */}
        <div ref={bellRef} className="relative">
          <button
            type="button"
            onClick={() => setBellOpen(prev => !prev)}
            aria-label="Admin notifications"
            className="relative h-8 w-8 rounded-xl bg-black/50 border border-white/[0.08] hover:border-emerald-500/40 text-zinc-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <Bell className="w-3.5 h-3.5" />
            {totalNotifications > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-emerald-500 text-[9px] font-mono font-black text-black flex items-center justify-center shadow-sm">
                {totalNotifications > 99 ? '99+' : totalNotifications}
              </span>
            )}
          </button>

          {bellOpen && (
            <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-[#070a0d]/98 border border-white/[0.1] backdrop-blur-xl shadow-2xl overflow-hidden z-50">
              <div className="px-3.5 py-2.5 border-b border-white/[0.07] flex items-center justify-between">
                <span className="text-xs font-bold text-white">Action Queue</span>
                <span className="text-[10px] font-mono text-emerald-400">
                  {totalNotifications} pending
                </span>
              </div>
              <div className="p-1.5 space-y-0.5">
                {notificationItems.map(item => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setBellOpen(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-xl text-xs text-zinc-300 hover:text-white hover:bg-white/[0.05] transition-colors"
                  >
                    <span>{item.label}</span>
                    <span
                      className={`font-mono text-[11px] font-bold ${
                        item.count > 0 ? item.color : 'text-zinc-600'
                      }`}
                    >
                      {item.count}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Keyboard Shortcuts Guide Trigger */}
        {onOpenShortcuts && (
          <button
            type="button"
            onClick={onOpenShortcuts}
            title="Keyboard shortcuts (?)"
            aria-label="Open keyboard shortcuts guide"
            className="hidden sm:flex h-8 w-8 rounded-xl bg-black/50 border border-white/[0.08] hover:border-emerald-500/40 text-zinc-400 hover:text-white items-center justify-center transition-colors cursor-pointer"
          >
            <Keyboard className="w-3.5 h-3.5" />
          </button>
        )}

        {/* Quick Upload Button */}
        <Button
          size="sm"
          className="h-8 px-3 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl shadow-sm shadow-emerald-900/40 flex items-center gap-1.5"
          asChild
        >
          <Link href="/upload">
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Add Paper</span>
          </Link>
        </Button>
      </div>
    </header>
  )
}
