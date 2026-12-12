'use client'

import React from 'react'
import Link from 'next/link'
import {
  CheckCircle,
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
  Play,
  ShieldCheck,
} from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import BookmarkButton from '@/components/BookmarkButton'
import SharePaperButton from '@/components/SharePaperButton'
import ResourceUpvoteButton from '@/components/ResourceUpvoteButton'
import PreviewButton from '@/components/PreviewButton'
import DownloadButtonWithProgress from '@/components/ui/DownloadButtonWithProgress'
import ExternalResourceButton from '@/components/ExternalResourceButton'
import { formatPrevuDownloadFilename } from '@/lib/utils/formatDownloadFilename'
import {
  classifyResourceCategory,
  getCleanResourceCardTitle,
  getResourceExamTypeName,
  getResourceFormat,
  getResourceSemester,
} from '@/lib/study-material/allInOneUtils'

interface AllInOneResourceTableProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  resources: any[]
  bookmarkSet: Set<string>
  upvotedSet: Set<string>
  upvoteCounts: Record<string, number>
}

function getBadgeVariant(examName: string) {
  const normalizedType = (examName || '').toLowerCase().replace(/[\s_-]/g, '')
  if (examName === 'MST1') return 'mst1'
  if (examName === 'MST2') return 'mst2'
  if (examName === 'EST' || normalizedType.startsWith('est') || normalizedType.includes('endsem')) return 'est'
  if (normalizedType.includes('note')) return 'notes'
  if (normalizedType.includes('syllab')) return 'syllabus'
  if (normalizedType.includes('assign')) return 'assignment'
  if (normalizedType.includes('lab')) return 'lab-manual'
  if (normalizedType.includes('question') || normalizedType.includes('important')) return 'question-bank'
  if (normalizedType.includes('book') || normalizedType.includes('reference')) return 'book'
  if (normalizedType.includes('cheat') || normalizedType.includes('formula')) return 'cheatsheet'
  if (normalizedType.includes('material')) return 'study-material'
  return 'stamp'
}

export default function AllInOneResourceTable({
  resources,
  bookmarkSet,
  upvotedSet,
  upvoteCounts,
}: AllInOneResourceTableProps) {
  return (
    <div className="rounded-2xl border border-prevu-surface-light bg-prevu-surface/90 shadow-lg overflow-x-auto xl:overflow-visible">
      <table className="w-full min-w-[780px] xl:min-w-0 xl:table-fixed text-left border-collapse">
        <thead>
          <tr className="border-b border-prevu-surface-light bg-prevu-surface-light/50 text-[11px] font-mono uppercase tracking-wider text-prevu-text-muted">
            <th className="py-3 px-3 xl:w-[15%]">Type &amp; Format</th>
            <th className="py-3 px-3 xl:w-[32%]">Resource Title &amp; Subject</th>
            <th className="py-3 px-3 xl:w-[10%]">Sem / Year</th>
            <th className="py-3 px-3 xl:w-[13%]">Uploader</th>
            <th className="py-3 px-3 xl:w-[8%]">Karma</th>
            <th className="py-3 px-3 xl:w-[22%] text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-prevu-surface-light/70">
          {resources.map(resource => {
            const idStr = String(resource.id)
            const examName = getResourceExamTypeName(resource)
            const formatKind = getResourceFormat(resource)
            const categoryId = classifyResourceCategory(resource)
            const displayTitle = getCleanResourceCardTitle(resource)
            const semester = getResourceSemester(resource)
            const isVerified = Boolean(resource.users?.cu_verified)
            const isAdmin = resource.users?.role === 'admin'
            const externalUrl =
              resource.external_url ||
              (typeof resource.file_path === 'string' && resource.file_path.startsWith('http')
                ? resource.file_path
                : null)
            const subjectCode = String(resource.subjects?.code || '').trim()
            const subjectIdFallback =
              resource.subject_id !== undefined && resource.subject_id !== null
                ? String(resource.subject_id).trim()
                : ''
            const subjectTarget = subjectCode || subjectIdFallback
            const subjectName = String(resource.subjects?.name || '').trim()

            const shareResource = {
              id: idStr,
              exam_year: Number(resource.exam_year) || new Date().getFullYear(),
              subjects: resource.subjects || undefined,
              exam_types: Array.isArray(resource.exam_types)
                ? resource.exam_types[0]
                : resource.exam_types,
            }

            return (
              <tr
                key={idStr}
                data-testid="vault-resource-row"
                data-category={categoryId}
                className="group hover:bg-prevu-surface-light/40 transition-colors align-middle"
              >
                {/* 1. Type & Format */}
                <td className="py-3 px-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge variant={getBadgeVariant(examName)} className="text-[10px] px-2 py-0.5">
                      {examName}
                    </Badge>

                    {formatKind === 'youtube' ? (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-500/15 text-rose-300 border border-rose-500/30">
                        <Play className="w-2.5 h-2.5" />
                        <span>YouTube</span>
                      </span>
                    ) : formatKind === 'gdrive' ? (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                        <FolderOpen className="w-2.5 h-2.5" />
                        <span>Drive</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-prevu-bg text-prevu-text-muted border border-prevu-surface-light">
                        <FileText className="w-2.5 h-2.5" />
                        <span>{formatKind === 'pdf' ? 'PDF' : 'File'}</span>
                      </span>
                    )}

                    {isAdmin && (
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/35">
                        <ShieldCheck className="w-2.5 h-2.5" />
                        <span>Official</span>
                      </span>
                    )}
                  </div>
                </td>

                {/* 2. Resource Title & Subject */}
                <td className="py-3 px-3 min-w-0">
                  <div className="space-y-1 min-w-0">
                    {externalUrl ? (
                      <a
                        href={externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-prevu-text hover:text-prevu-accent-light hover:underline inline-flex items-center gap-1 max-w-full leading-snug"
                      >
                        <span className="truncate">{displayTitle}</span>
                        <ExternalLink className="w-3 h-3 shrink-0 opacity-75" />
                      </a>
                    ) : (
                      <Link
                        href={`/paper/${idStr}`}
                        className="text-xs font-bold text-prevu-text hover:text-prevu-accent-light hover:underline block truncate leading-snug"
                        title={displayTitle}
                      >
                        {displayTitle}
                      </Link>
                    )}

                    <div className="flex items-center gap-1.5 min-w-0">
                      {subjectTarget ? (
                        <Link
                          href={`/subject/${encodeURIComponent(subjectTarget)}`}
                          className="text-[10px] font-mono font-bold text-prevu-accent-light bg-prevu-accent/10 hover:bg-prevu-accent/20 px-1.5 py-0.5 rounded border border-prevu-accent/25 shrink-0 transition-colors"
                        >
                          {subjectCode || 'SUBJECT'}
                        </Link>
                      ) : (
                        <span className="text-[10px] font-mono font-semibold text-prevu-text-muted bg-prevu-bg px-1.5 py-0.5 rounded border border-prevu-surface-light shrink-0">
                          GENERAL
                        </span>
                      )}

                      {subjectName && (
                        <span className="text-[11px] text-prevu-text-muted truncate" title={subjectName}>
                          {subjectName}
                        </span>
                      )}

                      {resource.channel_name && (
                        <span className="text-[10px] font-mono text-rose-300 bg-rose-500/10 px-1.5 py-0.5 rounded border border-rose-500/20 truncate max-w-[110px]">
                          {resource.channel_name}
                        </span>
                      )}
                    </div>
                  </div>
                </td>

                {/* 3. Sem / Year */}
                <td className="py-3 px-3 whitespace-nowrap">
                  <div className="text-xs font-mono font-semibold text-prevu-text">
                    {semester > 0 ? `Sem ${semester}` : 'General'}
                  </div>
                  <div className="text-[10px] font-mono text-prevu-text-muted">
                    {resource.exam_year ? String(resource.exam_year) : '—'}
                  </div>
                </td>

                {/* 4. Uploader */}
                <td className="py-3 px-3 min-w-0">
                  <div className="flex items-center gap-1 min-w-0 text-xs">
                    {isAdmin ? (
                      <span className="font-semibold text-purple-300 truncate">Prevu Team</span>
                    ) : (
                      <span className="text-prevu-text-muted truncate" title={resource.users?.username || resource.users?.name || 'student'}>
                        @{resource.users?.username || resource.users?.name || 'student'}
                      </span>
                    )}
                    {isVerified && !isAdmin && (
                      <span className="inline-flex items-center text-emerald-400 shrink-0" title="CU Verified Student">
                        <CheckCircle className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                </td>

                {/* 5. Karma */}
                <td className="py-3 px-3 whitespace-nowrap">
                  <ResourceUpvoteButton
                    resourceId={idStr}
                    initialUpvoted={upvotedSet.has(idStr)}
                    initialCount={upvoteCounts[idStr] || 0}
                  />
                </td>

                {/* 6. Actions */}
                <td className="py-3 px-3">
                  <div className="flex items-center justify-end gap-1 flex-nowrap">
                    <BookmarkButton
                      resourceId={idStr}
                      initialBookmarked={bookmarkSet.has(idStr)}
                    />
                    <SharePaperButton resource={shareResource} />

                    {formatKind === 'gdrive' && externalUrl ? (
                      <ExternalResourceButton
                        resource={resource}
                        type="gdrive"
                        url={externalUrl}
                        compact
                      />
                    ) : formatKind === 'youtube' && externalUrl ? (
                      <ExternalResourceButton
                        resource={resource}
                        type="youtube"
                        url={externalUrl}
                        compact
                      />
                    ) : (
                      <>
                        <PreviewButton
                          resource={resource}
                          variant="secondary"
                          size="sm"
                          label="View"
                          className="!flex-none h-7 px-2 text-[11px] border border-prevu-surface-light hover:border-prevu-accent/50"
                        />
                        <DownloadButtonWithProgress
                          resourceId={idStr}
                          fileName={formatPrevuDownloadFilename({
                            subjectName: resource.subjects?.name || resource.subject_name,
                            originalFilename: resource.original_filename,
                            filePath: resource.file_path,
                            fallbackId: idStr,
                          })}
                          variant="outline"
                          size="sm"
                          className="h-7 px-2 text-[11px] border-prevu-surface-light hover:border-prevu-accent/40 font-semibold"
                        >
                          <Download className="w-3 h-3 shrink-0" />
                          <span>Save</span>
                        </DownloadButtonWithProgress>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
