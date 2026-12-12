'use client'

import { useState } from 'react'
import { FolderOpen, FileText } from 'lucide-react'

interface DocumentThumbnailProps {
  src?: string | null
  alt: string
  examName: string
  examYear?: string | number | null
  subjectCode?: string
  semester?: number | string
  docFormatLabel: string
  isGDrive?: boolean
}

export default function DocumentThumbnail({
  src,
  alt,
  examName,
  examYear,
  subjectCode,
  semester,
  docFormatLabel,
  isGDrive = false,
}: DocumentThumbnailProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const showFallback = !src || failedSrc === src

  if (showFallback) {
    if (isGDrive) {
      return (
        <div className="relative aspect-video w-full rounded-lg overflow-hidden border border-emerald-500/25 bg-gradient-to-br from-[#091c16] via-[#0d1814] to-[#08100d] p-3">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:12px_12px]" />
          <div className="relative h-full w-full rounded-md border border-emerald-500/20 bg-prevu-bg/80 p-2.5 flex flex-col justify-between shadow-inner">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-400">
                <FolderOpen className="w-3 h-3 shrink-0" />
                {subjectCode || 'DRIVE'}
              </span>
              <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                DRIVE
              </span>
            </div>

            <div className="flex items-center justify-center gap-2 my-auto py-1">
              <div className="w-10 h-8 rounded-md bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-300">
                <FolderOpen className="w-4 h-4" />
              </div>
              <div className="space-y-1 flex-1 max-w-[120px]">
                <div className="flex items-center gap-1 text-[9px] font-mono text-emerald-200/90">
                  <FileText className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
                  <span className="truncate">Shared Folder</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-emerald-500/20" />
                <div className="h-1.5 w-2/3 rounded-full bg-emerald-500/10" />
              </div>
            </div>

            <div className="flex items-center justify-between text-[9px] font-mono text-prevu-text-muted">
              <span className="truncate">{examName}</span>
              <span>Sem {semester || 1}</span>
            </div>
          </div>
        </div>
      )
    }

    return (
      <div className="relative aspect-video w-full rounded-lg overflow-hidden border border-prevu-surface-light bg-gradient-to-br from-[#0f171e] via-[#10161d] to-[#0a0f14] p-3">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#34d399_1px,transparent_1px)] [background-size:12px_12px]" />
        <div className="relative h-full w-full rounded-md border border-white/10 bg-prevu-bg/85 p-2.5 flex flex-col justify-between shadow-inner">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-mono font-bold text-emerald-400">
              {subjectCode || 'PREVU'}
            </span>
            <span
              className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold border ${
                isGDrive
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                  : 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
              }`}
            >
              {docFormatLabel}
            </span>
          </div>

          <div className="space-y-1.5 my-auto py-1">
            <div className="h-1.5 w-3/4 rounded-full bg-white/15" />
            <div className="h-1.5 w-full rounded-full bg-white/10" />
            <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
          </div>

          <div className="flex items-center justify-between text-[9px] font-mono text-prevu-text-muted">
            <span className="truncate">{examName}</span>
            <span>Sem {semester || 1}</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative aspect-video w-full rounded-lg overflow-hidden border border-white/10 bg-[#0d1117]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={src}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailedSrc(src)}
        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover/thumb:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
      <span className="absolute bottom-2 left-2 px-1.5 py-0.5 rounded bg-black/75 border border-white/10 text-[9px] font-mono font-bold text-emerald-300">
        {examName} · {examYear || docFormatLabel}
      </span>
    </div>
  )
}
