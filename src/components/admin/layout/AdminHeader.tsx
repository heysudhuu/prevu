'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Menu,
  Search,
  Upload,
  ChevronRight,
  ShieldCheck,
  Command,
  Plus,
  GraduationCap,
  SlidersHorizontal
} from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface AdminHeaderProps {
  onOpenMobileSidebar: () => void
  onOpenCommandPalette: () => void
}

const ROUTE_TITLES: Record<string, string> = {
  dashboard: 'Dashboard',
  papers: 'Academic Vault Repository',
  moderation: 'Moderation Queue',
  users: 'Users Directory',
  reports: 'Problem Reports',
  requests: 'Requests & Approvals',
  doubts: 'Student Doubts',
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
  onOpenCommandPalette
}: AdminHeaderProps) {
  const pathname = usePathname()
  const segments = pathname.split('/').filter(Boolean)
  const currentModule = segments[1] || 'dashboard'
  const moduleTitle = ROUTE_TITLES[currentModule] || 'Admin Console'
  const [liveCount, setLiveCount] = useState<number | null>(null)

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
    const interval = setInterval(fetchLiveCount, 20000)
    return () => {
      isMounted = false
      clearInterval(interval)
    }
  }, [])

  return (
    <header className="sticky top-0 z-20 h-16 border-b border-prevu-surface-light bg-prevu-surface/80 backdrop-blur-xl flex items-center justify-between px-4 sm:px-6">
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
            <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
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
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-prevu-bg/90 border border-prevu-surface-light text-xs text-prevu-text-muted hover:text-prevu-text hover:border-purple-500/40 transition-all shadow-sm group"
        >
          <Search className="w-3.5 h-3.5 text-prevu-text-muted group-hover:text-purple-400 transition-colors" />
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
        <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-[11px] font-medium text-purple-300">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
          <span>Operational</span>
        </div>

        {/* Quick Add Shortcuts */}
        <div className="hidden xl:flex items-center gap-1.5">
          <Link
            href="/admin/academic"
            className="h-8 px-2.5 rounded-xl bg-prevu-bg/80 border border-prevu-surface-light text-[11px] font-medium text-prevu-text-muted hover:text-prevu-text hover:border-purple-500/40 transition-colors flex items-center gap-1.5"
            title="Add or edit curriculum subjects"
          >
            <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
            <span>+ Subject</span>
          </Link>
          <Link
            href="/admin/cbt-manager"
            className="h-8 px-2.5 rounded-xl bg-prevu-bg/80 border border-prevu-surface-light text-[11px] font-medium text-prevu-text-muted hover:text-prevu-text hover:border-purple-500/40 transition-colors flex items-center gap-1.5"
            title="Manage CBT Arena subjects & MCQs"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-400" />
            <span>CBT Studio</span>
          </Link>
        </div>

        {/* Quick Upload Button */}
        <Button
          size="sm"
          className="h-8 px-3 text-xs font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl shadow-sm shadow-purple-600/20 flex items-center gap-1.5"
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
