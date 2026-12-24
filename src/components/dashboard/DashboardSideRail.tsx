'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  BookOpen,
  Bookmark,
  Zap,
  HelpCircle,
  Upload,
  Target,
  GraduationCap,
  ChevronRight,
  Compass,
  Mail,
  Coffee
} from 'lucide-react'
import ExamCountdownWidget from './ExamCountdownWidget'
import AcademicCalendarModal from './AcademicCalendarModal'
import ExamBlueprintModal from './ExamBlueprintModal'
import BorderBeam from '@/components/ui/kinetic/BorderBeam'

export type DashboardTabType = 'browse' | 'saved' | 'cbt-history' | 'requests' | 'my-uploads'

interface DashboardSideRailProps {
  activeTab: DashboardTabType
  onTabChange: (tab: DashboardTabType) => void
  userSem: number
  counts: {
    browse: number
    saved: number
    cbt: number
    requests: number
    uploads: number
  }
  footer?: React.ReactNode
}

export default function DashboardSideRail({
  activeTab,
  onTabChange,
  userSem,
  counts,
  footer
}: DashboardSideRailProps) {
  const navItems: {
    id: DashboardTabType
    label: string
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>
    count: number
  }[] = [
    { id: 'browse', label: 'Study Hub', icon: BookOpen, count: counts.browse },
    { id: 'saved', label: 'Saved Papers', icon: Bookmark, count: counts.saved },
    { id: 'cbt-history', label: 'CBT Records', icon: Zap, count: counts.cbt },
    { id: 'requests', label: 'Paper Requests', icon: HelpCircle, count: counts.requests },
    { id: 'my-uploads', label: 'My Contributions', icon: Upload, count: counts.uploads }
  ]

  const quickLinks = [
    { href: '/exam-prep', label: 'Exam Prep', icon: Target },
    { href: '/subjects', label: 'Subject Catalog', icon: GraduationCap },
    { href: '/cbt', label: 'CBT Arena', icon: Compass },
    { href: '/contacts', label: 'CU Contacts', icon: Mail }
  ]

  return (
    <motion.aside
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.34, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="relative hidden lg:flex flex-col w-[248px] xl:w-[260px] shrink-0 self-start rounded-xl bg-black/35 backdrop-blur-2xl border border-white/[0.08] divide-y divide-white/[0.06] overflow-hidden"
    >
      <BorderBeam duration={16} colorFrom="#10b981" colorTo="#064e3b" borderWidth={1} />
      {/* 1. Primary Workspace Navigation */}
      <div className="p-3 space-y-1.5">
        <div className="px-2 py-1 flex items-center justify-between">
          <span className="text-[11px] font-medium text-zinc-500">Workspace</span>
          <span className="text-[11px] font-mono tabular-nums text-emerald-400">Sem {userSem}</span>
        </div>

        <nav className="space-y-0.5" aria-label="Dashboard workspace sections">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`relative w-full h-9 flex items-center justify-between px-2.5 rounded-lg text-[13px] transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white font-medium'
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.03]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="side-rail-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-emerald-500/12 border border-emerald-500/25"
                  />
                )}

                <span className="relative z-10 flex items-center gap-2.5">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${isActive ? 'text-emerald-400' : 'text-zinc-500'}`}
                    strokeWidth={1.6}
                  />
                  <span>{item.label}</span>
                </span>

                {item.count > 0 && (
                  <span
                    className={`relative z-10 font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-emerald-300' : 'text-zinc-500'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            )
          })}
        </nav>
      </div>

      {/* 2. Exam Radar Countdown (Borderless inner slot) */}
      <div className="p-0 [&>div]:border-0 [&>div]:rounded-none [&>div]:bg-transparent">
        <ExamCountdownWidget semester={userSem} compact />
      </div>

      {/* 3. Quick Tools */}
      <div className="p-3 space-y-1.5">
        <div className="px-2 py-1 text-[11px] font-medium text-zinc-500">Quick tools</div>

        <div className="space-y-0.5">
          {quickLinks.map((link) => {
            const Icon = link.icon
            return (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between h-8.5 px-2.5 rounded-lg hover:bg-white/[0.035] text-[13px] text-zinc-300 hover:text-white transition-colors group"
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-zinc-500 group-hover:text-emerald-400 transition-colors" strokeWidth={1.6} />
                  <span>{link.label}</span>
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-[color,transform]" strokeWidth={1.6} />
              </Link>
            )
          })}

          <AcademicCalendarModal semester={userSem} compact />
          <ExamBlueprintModal semester={userSem} compact />

          <Link
            href="/support"
            className="flex items-center justify-between h-8.5 px-2.5 rounded-lg hover:bg-emerald-500/10 text-[13px] text-emerald-300 transition-colors group mt-1"
          >
            <span className="flex items-center gap-2.5">
              <Coffee className="w-4 h-4 text-emerald-400" strokeWidth={1.6} />
              <span>Buy Prevu a Chai</span>
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-emerald-500/70 group-hover:text-emerald-300 group-hover:translate-x-0.5 transition-[color,transform]" strokeWidth={1.6} />
          </Link>
        </div>
      </div>

      {/* 4. Optional Recent Activity Slot */}
      {footer && (
        <div className="[&>div]:border-0 [&>div]:rounded-none [&>div]:bg-transparent">
          {footer}
        </div>
      )}
    </motion.aside>
  )
}
