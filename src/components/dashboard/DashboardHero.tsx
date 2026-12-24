'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import {
  Upload,
  Search,
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight,
  User
} from 'lucide-react'
import type { DashboardTabType } from './DashboardSideRail'
import AuroraShader from '@/components/ui/kinetic/AuroraShader'
import BorderBeam from '@/components/ui/kinetic/BorderBeam'
import DecryptedText from '@/components/ui/kinetic/DecryptedText'

function AnimatedCounter({ value }: { value: number }) {
  const [display, setDisplay] = useState(value)
  const mv = useMotionValue(value)
  const spring = useSpring(mv, { stiffness: 120, damping: 24 })
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value)
      return
    }
    mv.set(value)
  }, [value, mv, prefersReduced])

  useEffect(() => {
    if (prefersReduced) return
    const unsub = spring.on('change', v => setDisplay(Math.round(v)))
    return unsub
  }, [spring, prefersReduced])

  return <span className="tabular-nums">{display}</span>
}

interface DashboardHeroProps {
  userProfile: {
    name?: string
    username?: string
    avatar_url?: string
    cu_verified?: boolean
    student_uid?: string
    branch?: string
    current_semester?: number
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [key: string]: any
  } | null
  isAdmin: boolean
  stats: {
    contributions: number
    saved: number
    cbtMocks: number
    requests: number
    approved: number
  }
}

export default function DashboardHero({ userProfile, isAdmin, stats }: DashboardHeroProps) {
  const jumpToWorkspaceTab = (tab: DashboardTabType) => {
    if (typeof window === 'undefined') return
    window.dispatchEvent(new CustomEvent('prevu-switch-tab', { detail: tab }))
    document.getElementById('workspace-zone')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const statItems: {
    label: string
    value: number
    sub: string
    targetTab: DashboardTabType
    highlight?: boolean
  }[] = [
    {
      label: 'Contributions',
      value: stats.contributions,
      sub: 'Uploaded papers',
      targetTab: 'my-uploads'
    },
    {
      label: 'Saved papers',
      value: stats.saved,
      sub: 'Bookmarks',
      targetTab: 'saved'
    },
    {
      label: 'CBT mocks',
      value: stats.cbtMocks,
      sub: 'Attempts logged',
      targetTab: 'cbt-history'
    },
    {
      label: 'Requests',
      value: stats.requests,
      sub: 'Open paper asks',
      targetTab: 'requests'
    },
    {
      label: 'Approved live',
      value: stats.approved,
      sub: 'Published in vault',
      targetTab: 'browse',
      highlight: true
    }
  ]

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-black/35 backdrop-blur-2xl p-4 sm:p-5 space-y-5 shadow-[0_20px_60px_-30px_rgba(16,185,129,0.25)]"
    >
      {/* Real WebGL Aurora Shader Backdrop (subtle black & emerald) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl opacity-55">
        <AuroraShader opacity={0.42} speed={0.75} />
      </div>

      {/* Orbiting Emerald Perimeter Light Beam */}
      <BorderBeam duration={10} colorFrom="#10b981" colorTo="#34d399" borderWidth={1.25} />

      {/* Top Emerald Hairline Sheen + Animated Scan Beam */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/45 to-transparent" />
      <motion.div
        aria-hidden="true"
        initial={{ x: '-100%' }}
        animate={{ x: '200%' }}
        transition={{ duration: 4.5, repeat: Infinity, repeatDelay: 3.5, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-0 left-0 h-px w-1/3 bg-gradient-to-r from-transparent via-emerald-300 to-transparent opacity-90"
      />
      {/* Subtle Internal Radial Glow */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.65, 1, 0.65], scale: [1, 1.04, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 left-12 h-56 w-80 rounded-full bg-emerald-500/[0.1] blur-3xl"
      />

      {/* Workspace Hero Header Row */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <Link
            href="/profile"
            className="relative shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-xl"
            title="View profile"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden bg-black border border-emerald-500/20 group-hover:border-emerald-400/50 flex items-center justify-center text-white text-lg font-medium transition-colors shadow-[0_0_24px_-8px_rgba(16,185,129,0.45)]">
              {userProfile?.avatar_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={userProfile.avatar_url} alt={userProfile.name || 'Profile'} className="w-full h-full object-cover" />
              ) : (
                <span>{userProfile?.name ? userProfile.name.charAt(0).toUpperCase() : 'S'}</span>
              )}
            </div>
            <span
              className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#050806] shadow-[0_0_8px_rgba(52,211,153,0.8)]"
              title="Active session"
            />
          </Link>

          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl sm:text-2xl font-semibold tracking-tight bg-gradient-to-r from-white via-zinc-100 to-emerald-200 bg-clip-text text-transparent truncate">
                <DecryptedText
                  text={userProfile?.name || 'Student workspace'}
                  speed={28}
                  stepSize={0.6}
                />
              </h1>
              {isAdmin ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-emerald-500/12 text-emerald-300 border border-emerald-500/30">
                  <ShieldCheck className="w-3 h-3" strokeWidth={1.75} /> Admin
                </span>
              ) : userProfile?.cu_verified ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-emerald-500/12 text-emerald-300 border border-emerald-500/30">
                  <CheckCircle2 className="w-3 h-3" strokeWidth={1.75} /> Verified CU
                </span>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-zinc-400">
              <span className="text-zinc-200 font-medium">{userProfile?.branch || 'BE-CSE'}</span>
              <span className="text-zinc-700">/</span>
              <span className="font-mono text-[11px] tabular-nums">Sem {userProfile?.current_semester || 1}</span>
              <span className="text-zinc-700">/</span>
              <span className="font-mono text-[11px] text-emerald-400">@{userProfile?.username || 'student'}</span>
              {userProfile?.student_uid && (
                <>
                  <span className="text-zinc-700">/</span>
                  <span className="font-mono text-[11px] text-zinc-500">{userProfile.student_uid}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Focused Action Strip */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link
            href="/browse"
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-white hover:bg-zinc-200 text-[#050806] text-xs font-semibold transition-colors"
          >
            <Search className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Browse archive</span>
          </Link>

          <Link
            href="/profile"
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-black/70 hover:bg-[#0c1410] border border-white/[0.1] hover:border-emerald-500/35 text-zinc-200 text-xs font-medium transition-colors"
          >
            <User className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.75} />
            <span>My profile</span>
          </Link>

          <Link
            href="/upload"
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-black/70 hover:bg-[#0c1410] border border-white/[0.1] hover:border-emerald-500/35 text-zinc-200 text-xs font-medium transition-colors"
          >
            <Upload className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.75} />
            <span>Upload paper</span>
          </Link>

          {isAdmin && (
            <Link
              href="/admin/dashboard"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-emerald-950/35 hover:bg-emerald-900/45 border border-emerald-500/25 hover:border-emerald-400/45 text-emerald-300 text-xs font-medium transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Admin portal</span>
            </Link>
          )}
        </div>
      </div>

      {/* Unified Black & Green Metric Ledger */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 rounded-xl border border-white/[0.07] bg-black/65 divide-y sm:divide-y-0 lg:divide-x divide-white/[0.06] overflow-hidden">
        {statItems.map((stat, idx) => {
          const isLastOdd = idx === statItems.length - 1
          return (
            <motion.button
              key={stat.label}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.08 + idx * 0.055, ease: [0.22, 1, 0.36, 1] }}
              whileTap={{ scale: 0.985 }}
              onClick={() => jumpToWorkspaceTab(stat.targetTab)}
              className={`group relative text-left px-4 py-3.5 hover:bg-gradient-to-b hover:from-emerald-500/[0.08] hover:to-transparent transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-emerald-500/50 ${
                idx > 0 && idx % 2 === 1 ? 'border-l border-white/[0.06] sm:border-l-0' : ''
              } ${idx >= 2 ? 'sm:border-t lg:border-t-0 border-white/[0.06]' : ''} ${
                isLastOdd ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400 group-hover:text-zinc-100 transition-colors">
                  {stat.highlight && (
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]" />
                    </span>
                  )}
                  <span>{stat.label}</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-600 opacity-0 -translate-x-0.5 translate-y-0.5 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-emerald-400 transition-[opacity,color,transform] duration-200" strokeWidth={1.75} />
              </div>

              <div
                className={`mt-1.5 text-2xl font-medium font-mono tracking-tight leading-none ${
                  stat.highlight ? 'text-emerald-400' : 'text-white'
                }`}
              >
                <AnimatedCounter value={stat.value} />
              </div>

              <div className="mt-1.5 text-[11px] text-zinc-500">{stat.sub}</div>
            </motion.button>
          )
        })}
      </div>
    </motion.section>
  )
}
