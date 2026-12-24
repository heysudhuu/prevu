'use client'

import { useSyncExternalStore } from 'react'
import { motion } from 'framer-motion'
import { 
  History, 
  ExternalLink, 
  FileText, 
  FolderOpen, 
  Play, 
  BookOpen, 
  Zap, 
  Clock,
  ArrowRight
} from 'lucide-react'
import Link from 'next/link'
import { 
  subscribeToStudentActivity, 
  getStudentActivitySnapshot, 
  getServerStudentActivitySnapshot, 
  clearStudentActivityStream,
  StudentActivityItem
} from '@/lib/activity/activityTracker'

function formatRelativeTime(timestamp: number): string {
  if (!timestamp) return 'Recently'
  const diffMs = Date.now() - timestamp
  const diffMins = Math.floor(diffMs / 60000)
  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`
  const diffHours = Math.floor(diffMins / 60)
  if (diffHours < 24) return `${diffHours}h ago`
  const diffDays = Math.floor(diffHours / 24)
  return `${diffDays}d ago`
}

export default function RecentlyViewedBar({ compact = false }: { compact?: boolean }) {
  const activities = useSyncExternalStore(
    subscribeToStudentActivity, 
    getStudentActivitySnapshot, 
    getServerStudentActivitySnapshot
  )

  if (!activities || activities.length === 0) return null

  if (compact) {
    return (
      <div className="p-3 rounded-xl bg-[#080c0a] border border-white/[0.07] space-y-2">
        <div className="flex items-center justify-between gap-2 px-2 py-0.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400">
            <History className="w-3.5 h-3.5 text-zinc-500" strokeWidth={1.6} />
            <span>Recent activity</span>
          </span>
          <button
            type="button"
            onClick={clearStudentActivityStream}
            className="text-[11px] text-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer"
          >
            Clear
          </button>
        </div>
        <div className="divide-y divide-white/[0.05]">
          {activities.slice(0, 4).map((item: StudentActivityItem) => {
            const isCbt = item.format === 'cbt'
            const isDrive = item.format === 'gdrive'
            const isYouTube = item.format === 'youtube'
            const href = isCbt
              ? `/cbt?subject=${encodeURIComponent(item.subjectCode || 'ACP-101')}`
              : (isDrive || isYouTube) && item.url
                ? item.url
                : `/paper/${item.id}`
            const isExt = (isDrive || isYouTube) && Boolean(item.url)
            return (
              <Link
                key={item.id}
                href={href}
                target={isExt ? '_blank' : undefined}
                rel={isExt ? 'noopener noreferrer' : undefined}
                className="block px-2 py-2 hover:bg-white/[0.03] first:rounded-t-lg last:rounded-b-lg transition-colors group"
              >
                <div className="flex items-center justify-between gap-1.5 mb-0.5">
                  <span className="text-[10px] font-mono font-medium uppercase text-emerald-400/90">
                    {isCbt ? 'CBT' : isDrive ? 'Drive' : isYouTube ? 'Video' : item.examType || 'PYQ'}
                  </span>
                  <span className="text-[10px] font-mono tabular-nums text-zinc-500">
                    {formatRelativeTime(item.timestamp)}
                  </span>
                </div>
                <p className="text-xs font-medium text-zinc-200 group-hover:text-white truncate transition-colors">
                  {item.title}
                </p>
                {item.subjectCode && (
                  <p className="text-[10px] font-mono text-zinc-500 truncate mt-0.5">
                    {item.subjectCode}
                  </p>
                )}
              </Link>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-3 pt-2">
      <div className="flex items-center justify-between px-0.5">
        <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
          <History className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.6} />
          <span>Recently studied &amp; practiced</span>
        </div>
        <button
          type="button"
          onClick={clearStudentActivityStream}
          className="text-[11px] text-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer"
        >
          Clear history
        </button>
      </div>

      <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 scrollbar-thin lg:grid lg:grid-cols-4 lg:overflow-visible lg:snap-none lg:pb-0">
        {activities.slice(0, 4).map((item: StudentActivityItem, idx: number) => {
          const isDrive = item.format === 'gdrive'
          const isYouTube = item.format === 'youtube'
          const isCbt = item.format === 'cbt'
          const isNotes = item.format === 'notes'

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -2 }}
              className="p-3.5 rounded-xl bg-black/35 backdrop-blur-xl border border-white/[0.08] hover:border-emerald-500/35 transition-colors flex flex-col justify-between group relative overflow-hidden snap-start shrink-0 w-[280px] lg:w-auto lg:shrink"
            >
              <div>
                <div className="flex items-center justify-between gap-1 mb-2">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                    {isCbt ? (
                      <><Zap className="w-3 h-3" strokeWidth={1.6} /> CBT</>
                    ) : isDrive ? (
                      <><FolderOpen className="w-3 h-3" strokeWidth={1.6} /> Drive</>
                    ) : isYouTube ? (
                      <><Play className="w-3 h-3" strokeWidth={1.6} /> Video</>
                    ) : isNotes ? (
                      <><BookOpen className="w-3 h-3" strokeWidth={1.6} /> Notes</>
                    ) : (
                      <><FileText className="w-3 h-3" strokeWidth={1.6} /> {item.examType || 'PYQ'}</>
                    )}
                  </span>

                  <span className="text-[10px] font-mono tabular-nums text-zinc-500 flex items-center gap-1">
                    <Clock className="w-2.5 h-2.5" strokeWidth={1.6} />
                    <span>{formatRelativeTime(item.timestamp)}</span>
                  </span>
                </div>

                <h4 className="font-medium text-xs text-zinc-100 group-hover:text-white transition-colors line-clamp-1" title={item.title}>
                  {item.title}
                </h4>

                <div className="flex items-center gap-2 mt-1 text-[11px] text-zinc-500">
                  {item.subjectCode && (
                    <span className="font-mono text-emerald-400/90">{item.subjectCode}</span>
                  )}
                  {item.score !== undefined && item.totalQuestions !== undefined && (
                    <span className="font-mono text-emerald-300">
                      {item.score}/{item.totalQuestions} ({item.percentage}%)
                    </span>
                  )}
                  {item.channelName && (
                    <span className="truncate max-w-[120px] text-zinc-400">by {item.channelName}</span>
                  )}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-3 mt-2 border-t border-white/[0.06] flex items-center justify-between">
                {isCbt ? (
                  <Link
                    href={`/cbt?subject=${encodeURIComponent(item.subjectCode || 'ACP-101')}`}
                    className="w-full py-1.5 px-2.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/15 text-emerald-300 text-[11px] font-medium flex items-center justify-between border border-emerald-500/20 transition-colors"
                  >
                    <span>Retake mock</span>
                    <ArrowRight className="w-3 h-3" strokeWidth={1.6} />
                  </Link>
                ) : isDrive && item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-1.5 px-2.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/15 text-emerald-300 text-[11px] font-medium flex items-center justify-between border border-emerald-500/20 transition-colors"
                  >
                    <span>Open in Drive</span>
                    <ExternalLink className="w-3 h-3" strokeWidth={1.6} />
                  </a>
                ) : isYouTube && item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-1.5 px-2.5 rounded-lg bg-[#0c1410] hover:bg-white/[0.06] text-zinc-200 text-[11px] font-medium flex items-center justify-between border border-white/[0.08] transition-colors"
                  >
                    <span>Watch lecture</span>
                    <ExternalLink className="w-3 h-3 text-emerald-400" strokeWidth={1.6} />
                  </a>
                ) : (
                  <Link
                    href={`/paper/${item.id}`}
                    className="w-full py-1.5 px-2.5 rounded-lg bg-[#0c1410] hover:bg-white/[0.06] text-zinc-200 hover:text-emerald-300 text-[11px] font-medium flex items-center justify-between border border-white/[0.08] hover:border-emerald-500/30 transition-colors"
                  >
                    <span>Open document</span>
                    <ArrowRight className="w-3 h-3 text-emerald-400" strokeWidth={1.6} />
                  </Link>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
