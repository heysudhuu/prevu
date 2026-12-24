'use client'

import { useSyncExternalStore } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, FileText, FolderOpen, Play, Zap, BookOpen, Clock } from 'lucide-react'
import {
  subscribeToStudentActivity,
  getStudentActivitySnapshot,
  getServerStudentActivitySnapshot,
  type StudentActivityItem
} from '@/lib/activity/activityTracker'

function formatRelativeTime(timestamp: number): string {
  if (!timestamp) return 'Recently'
  const diffMins = Math.floor((Date.now() - timestamp) / 60000)
  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`
  const diffHours = Math.floor(diffMins / 60)
  if (diffHours < 24) return `${diffHours}h ago`
  const diffDays = Math.floor(diffHours / 24)
  return `${diffDays}d ago`
}

export default function QuickResumeBar() {
  const activities = useSyncExternalStore(
    subscribeToStudentActivity,
    getStudentActivitySnapshot,
    getServerStudentActivitySnapshot
  )

  const latest: StudentActivityItem | undefined = activities?.[0]
  if (!latest) return null

  const isCbt = latest.format === 'cbt'
  const isDrive = latest.format === 'gdrive'
  const isYouTube = latest.format === 'youtube'
  const isNotes = latest.format === 'notes'

  const href = isCbt
    ? `/cbt?subject=${encodeURIComponent(latest.subjectCode || 'ACP-101')}`
    : (isDrive || isYouTube) && latest.url
      ? latest.url
      : `/paper/${latest.id}`

  const isExternal = (isDrive || isYouTube) && Boolean(latest.url)
  const formatLabel = isCbt
    ? 'CBT Mock'
    : isDrive
      ? 'Drive'
      : isYouTube
        ? 'Lecture'
        : isNotes
          ? 'Notes'
          : latest.examType || 'PYQ'

  const Icon = isCbt
    ? Zap
    : isDrive
      ? FolderOpen
      : isYouTube
        ? Play
        : isNotes
          ? BookOpen
          : FileText

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-xl border border-emerald-500/20 hover:border-emerald-500/35 bg-black/35 backdrop-blur-xl px-4 py-3 flex items-center justify-between gap-3 transition-colors group"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/45 to-transparent" />

      <div className="flex items-center gap-3 min-w-0">
        <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0">
          <Icon className="w-4 h-4" strokeWidth={1.6} />
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[11px] text-zinc-400">
            <span className="font-mono font-medium text-emerald-400">{formatLabel}</span>
            {latest.subjectCode && (
              <>
                <span className="text-zinc-700">·</span>
                <span className="font-mono text-zinc-400 truncate">{latest.subjectCode}</span>
              </>
            )}
            <span className="text-zinc-700 hidden sm:inline">·</span>
            <span className="hidden sm:inline-flex items-center gap-1 font-mono text-zinc-500 tabular-nums">
              <Clock className="w-3 h-3" strokeWidth={1.6} />
              {formatRelativeTime(latest.timestamp)}
            </span>
          </div>

          <p className="text-xs sm:text-[13px] font-medium text-zinc-100 group-hover:text-white truncate transition-colors mt-0.5">
            {latest.title}
          </p>
        </div>
      </div>

      {isExternal ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-[#238636] hover:bg-[#2ea043] text-white text-xs font-semibold shrink-0 transition-colors"
        >
          <span>Resume</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" strokeWidth={2} />
        </a>
      ) : (
        <Link
          href={href}
          className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-[#238636] hover:bg-[#2ea043] text-white text-xs font-semibold shrink-0 transition-colors"
        >
          <span>Resume</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" strokeWidth={2} />
        </Link>
      )}
    </motion.div>
  )
}
