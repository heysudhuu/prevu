'use client'

import React, { useEffect, useState } from 'react'
import { ArrowRight, Copy, Check, X, Sparkles } from 'lucide-react'

const NEW_SITE_URL =
  process.env.NEXT_PUBLIC_NEW_SITE_URL || 'https://prevu.prevu.workers.dev'

export default function MigrationBanner() {
  const [visible, setVisible] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    try {
      if (sessionStorage.getItem('prevu_migration_banner_dismissed') === '1') {
        return
      }
      const currentHost = window.location.hostname.toLowerCase()
      const targetHost = new URL(NEW_SITE_URL).hostname.toLowerCase()
      // Show on old Vercel domain (or any non-target, non-localhost host)
      if (
        currentHost !== targetHost &&
        currentHost !== 'localhost' &&
        currentHost !== '127.0.0.1'
      ) {
        const t = setTimeout(() => setVisible(true), 0)
        return () => clearTimeout(t)
      }
    } catch {
      // ignore
    }
  }, [])

  if (!visible) return null

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(NEW_SITE_URL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // ignore
    }
  }

  const handleDismiss = () => {
    setVisible(false)
    try {
      sessionStorage.setItem('prevu_migration_banner_dismissed', '1')
    } catch {
      // ignore
    }
  }

  return (
    <div className="relative z-50 bg-gradient-to-r from-emerald-950/95 via-[#0d1117] to-cyan-950/95 border-b border-emerald-500/35 px-3 py-2 text-xs text-emerald-50">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/35 shrink-0">
            <Sparkles className="w-3 h-3" /> New Link
          </span>
          <p className="text-[11px] sm:text-xs text-slate-200 truncate">
            Prevu is moving to a faster new home! Bookmark{' '}
            <strong className="text-emerald-300 font-mono">{NEW_SITE_URL}</strong>{' '}
            in case this old link pauses.
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-[11px] font-semibold text-white transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copy Link</span>
              </>
            )}
          </button>

          <a
            href={NEW_SITE_URL}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-[11px] font-bold text-white transition-colors"
          >
            <span>Open New Site</span>
            <ArrowRight className="w-3 h-3" />
          </a>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss migration notice"
            className="p-1 text-slate-400 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
