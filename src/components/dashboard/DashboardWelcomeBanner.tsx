'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { X, BookOpen, MessageSquare, User } from 'lucide-react'

interface DashboardWelcomeBannerProps {
  userProfile: {
    id: string
    name?: string
    current_semester?: number
    branch?: string
  }
}

export default function DashboardWelcomeBanner({ userProfile }: DashboardWelcomeBannerProps) {
  const [dismissed, setDismissed] = useState(true)

  const studentName = userProfile?.name || 'Batchmate'
  const userSem = userProfile?.current_semester || 1
  const storageKey = `prevu_welcome_banner_dismissed_${userProfile?.id || 'guest'}`

  useEffect(() => {
    if (typeof window === 'undefined') return
    const isDismissed = localStorage.getItem(storageKey) === 'true'
    setDismissed(isDismissed)
  }, [storageKey])

  const handleDismiss = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(storageKey, 'true')
    }
    setDismissed(true)
  }

  if (dismissed) return null

  return (
    <div className="rounded-xl border border-emerald-500/20 bg-[#080c0a] px-4 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
      <div className="min-w-0 space-y-0.5">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="text-sm font-medium text-white">
            Welcome to Prevu, {studentName}
          </h3>
          <span className="font-mono text-[11px] text-emerald-400/90">
            BE-CSE · Sem {userSem}
          </span>
        </div>
        <p className="text-xs text-zinc-400 leading-relaxed">
          Start with Semester {userSem} past papers or complete your Digital Student ID in your profile.
        </p>
      </div>

      <div className="flex items-center gap-2 flex-wrap shrink-0">
        <Link
          href={`/browse?semester=${userSem}`}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#041109] text-xs font-semibold transition-colors"
        >
          <BookOpen className="w-3.5 h-3.5" strokeWidth={1.8} />
          <span>Sem {userSem} PYQs</span>
        </Link>

        <Link
          href="/requests"
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-[#0d1210] hover:bg-white/[0.05] border border-white/[0.08] text-zinc-200 text-xs font-medium transition-colors"
        >
          <MessageSquare className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.6} />
          <span>Requests</span>
        </Link>

        <Link
          href="/profile"
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-[#0d1210] hover:bg-white/[0.05] border border-white/[0.08] text-zinc-200 text-xs font-medium transition-colors"
        >
          <User className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.6} />
          <span>Profile</span>
        </Link>

        <button
          type="button"
          onClick={handleDismiss}
          className="p-1.5 rounded-lg text-zinc-500 hover:text-white hover:bg-white/[0.05] transition-colors cursor-pointer"
          title="Dismiss banner"
          aria-label="Dismiss banner"
        >
          <X className="w-4 h-4" strokeWidth={1.6} />
        </button>
      </div>
    </div>
  )
}
