import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ShieldCheck, CheckCircle, FileText, FolderOpen, ExternalLink, Play } from 'lucide-react'
import BookmarkButton from '@/components/BookmarkButton'
import PreviewButton from '@/components/PreviewButton'
import SharePaperButton from '@/components/SharePaperButton'
import ResourceUpvoteButton from '@/components/ResourceUpvoteButton'
import DownloadButtonWithProgress from '@/components/ui/DownloadButtonWithProgress'
import ExternalResourceButton from '@/components/ExternalResourceButton'
import YouTubeThumbnail from '@/components/YouTubeThumbnail'
import DocumentThumbnail from '@/components/DocumentThumbnail'
import Link from 'next/link'
import { formatPrevuDownloadFilename } from '@/lib/utils/formatDownloadFilename'
import { getYouTubeThumbnailUrl } from '@/lib/utils/youtubeThumbnail'
import { getCleanResourceCardTitle } from '@/lib/study-material/allInOneUtils'

export { getCleanResourceCardTitle }

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ResourceCard({ resource, isBookmarked = false, initialUpvoted = false, upvoteCount = 0, compact = false, showThumbnail = true }: { resource: any; isBookmarked?: boolean; initialUpvoted?: boolean; upvoteCount?: number; compact?: boolean; showThumbnail?: boolean }) {
  const isVerified = resource.users?.cu_verified
  const isAdmin = resource.users?.role === 'admin'
  const examName = resource.exam_types?.name || 'MST'
  const normalizedType = (examName || '').toLowerCase().replace(/[\s_-]/g, '')
  const displayTitle = getCleanResourceCardTitle(resource)

  // External link / format detection
  const isGDrive = 
    resource.resource_format === 'gdrive' || 
    resource.file_type === 'link/gdrive' || 
    resource.file_path?.includes('drive.google.com')

  const isYouTube = 
    resource.resource_format === 'youtube' || 
    resource.file_type === 'link/youtube' || 
    resource.file_path?.includes('youtube.com') || 
    resource.file_path?.includes('youtu.be')

  const externalUrl = resource.external_url || (resource.file_path?.startsWith('http') ? resource.file_path : null)
  const ytThumbUrl = isYouTube ? getYouTubeThumbnailUrl(externalUrl) : null
  const isYtPlaylist = Boolean(externalUrl?.includes('list='))

  const examBadgeVariant = 
    examName === 'MST1' ? 'mst1' : 
    examName === 'MST2' ? 'mst2' : 
    examName === 'EST' ? 'est' : 
    normalizedType.includes('note') ? 'notes' :
    normalizedType.includes('syllab') ? 'syllabus' :
    normalizedType.includes('assign') ? 'assignment' :
    normalizedType.includes('lab') ? 'lab-manual' :
    normalizedType.includes('question') ? 'question-bank' :
    normalizedType.includes('book') ? 'book' :
    normalizedType.includes('cheat') ? 'cheatsheet' :
    normalizedType.includes('material') ? 'study-material' : 'stamp'
  
  const subjectCode = resource.subjects?.code || resource.subject_id
  const subjectUrl = subjectCode ? `/subject/${encodeURIComponent(String(subjectCode))}` : '/subjects'
  const isSeniorRecommended = upvoteCount >= 3 || (isVerified && normalizedType.includes('note'))

  const isNotes = normalizedType.includes('note') || normalizedType.includes('syllab') || normalizedType.includes('material')

  const rawFileName = (resource.original_filename || resource.file_path || '').replace(/\s*\([^)]*\)\s*$/, '').trim()
  const fileExt = (rawFileName.split('.').pop() || '').toLowerCase()
  const isLocalStaticPdf = Boolean(typeof resource.file_path === 'string' && resource.file_path.startsWith('/cbt-notes/'))
  const hasGeneratedThumb = Boolean(resource.thumbnail_path)
  const isImageDoc = !externalUrl && ['jpg', 'jpeg', 'png', 'webp'].includes(fileExt)
  const showRealThumb = !isYouTube && !isGDrive && (hasGeneratedThumb || isImageDoc)
  const docThumbUrl =
    typeof resource.thumbnail_path === 'string' && resource.thumbnail_path.startsWith('/')
      ? resource.thumbnail_path
      : `/api/preview/${resource.id}?thumb=1${hasGeneratedThumb ? '&hasThumb=1' : ''}`
  const docFormatLabel = isGDrive
    ? 'DRIVE'
    : ['docx', 'doc'].includes(fileExt)
      ? 'DOCX'
      : ['pptx', 'ppt'].includes(fileExt)
        ? 'PPT'
        : isImageDoc
          ? 'IMG'
          : 'PDF'

  if (compact) {
    const compactPrimaryLabel = isYouTube
      ? isYtPlaylist
        ? 'Playlist'
        : 'YouTube'
      : isGDrive
        ? 'Drive'
        : examName

    return (
      <Card
        className={`w-full flex flex-col justify-between h-full group transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:-translate-y-1 active:scale-[0.99] motion-reduce:transition-none motion-reduce:hover:translate-y-0 bg-prevu-surface/85 border border-prevu-surface-light/90 hover:border-prevu-accent/45 rounded-xl ${
          isAdmin ? 'hover:shadow-lg hover:shadow-purple-500/10' : 'hover:shadow-lg hover:shadow-black/30'
        }`}
      >
        <div className="p-3.5 pb-2.5 space-y-2">
          {/* Top row: single-line badge + year + quick actions */}
          <div className="flex items-center justify-between gap-2 min-h-[24px]">
            <div className="flex items-center gap-1.5 min-w-0">
              {isYouTube ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold whitespace-nowrap bg-red-500/12 text-red-300 border border-red-500/25">
                  <Play className="w-3 h-3 text-red-400 fill-red-400/30 shrink-0" />
                  {compactPrimaryLabel}
                </span>
              ) : isGDrive ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold whitespace-nowrap bg-emerald-500/12 text-emerald-300 border border-emerald-500/25">
                  <FolderOpen className="w-3 h-3 text-emerald-400 shrink-0" />
                  {compactPrimaryLabel}
                </span>
              ) : (
                <Badge variant={examBadgeVariant} className="text-[11px] px-2 py-0.5 whitespace-nowrap">
                  {compactPrimaryLabel}
                </Badge>
              )}

              {!isYouTube && !isGDrive && resource.exam_year && (
                <span className="text-[11px] font-mono px-1.5 py-0.5 rounded-md bg-prevu-bg/90 border border-prevu-surface-light text-prevu-text-muted whitespace-nowrap">
                  {resource.exam_year}
                </span>
              )}
            </div>

            <div className="flex items-center gap-0.5 shrink-0 opacity-85 group-hover:opacity-100 transition-opacity">
              <ResourceUpvoteButton resourceId={resource.id} initialUpvoted={initialUpvoted} initialCount={upvoteCount} />
              <BookmarkButton resourceId={resource.id} initialBookmarked={isBookmarked} />
            </div>
          </div>

          {/* Uniform 16:9 Thumbnail: YouTube, Real Image Doc, or Stylized Document Sheet */}
          {isYouTube && externalUrl && ytThumbUrl ? (
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block relative aspect-video w-full rounded-lg overflow-hidden border border-white/10 bg-[#0d1117] group/thumb"
            >
              <YouTubeThumbnail
                src={ytThumbUrl}
                alt={displayTitle}
                className="w-full h-full object-cover transition-transform duration-300 group-hover/thumb:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-9 h-9 rounded-full bg-red-600/90 group-hover/thumb:bg-red-500 text-white flex items-center justify-center shadow-lg transition-transform duration-200 group-hover/thumb:scale-110">
                  <Play className="w-4 h-4 fill-white ml-0.5" />
                </div>
              </div>
            </a>
          ) : (
            <Link
              href={externalUrl || (isLocalStaticPdf ? resource.file_path : `/paper/${resource.id}`)}
              target={externalUrl || isLocalStaticPdf ? '_blank' : undefined}
              rel={externalUrl || isLocalStaticPdf ? 'noopener noreferrer' : undefined}
              className="block group/thumb"
            >
              <DocumentThumbnail
                resourceId={resource.id}
                pdfUrl={isLocalStaticPdf ? resource.file_path : undefined}
                src={showRealThumb ? docThumbUrl : null}
                alt={displayTitle}
                examName={examName}
                examYear={resource.exam_year}
                subjectCode={resource.subjects?.code}
                semester={resource.subjects?.semester}
                docFormatLabel={docFormatLabel}
                isGDrive={isGDrive}
              />
            </Link>
          )}

          {/* Title, Resource Name & Uploader */}
          <div className="space-y-1.5 pt-0.5">
            <CardTitle className="text-sm font-bold line-clamp-2 text-white/95 group-hover:text-emerald-300 transition-colors leading-snug">
              {externalUrl ? (
                <a href={externalUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {displayTitle}
                </a>
              ) : isLocalStaticPdf ? (
                <a href={resource.file_path} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {displayTitle}
                </a>
              ) : (
                <Link href={`/paper/${resource.id}`} className="hover:underline">
                  {displayTitle}
                </Link>
              )}
            </CardTitle>

            {resource.subjects?.name && displayTitle !== resource.subjects.name && (
              <p className="text-[11px] text-prevu-text-muted line-clamp-1" title={resource.subjects.name}>
                {resource.subjects.name}
              </p>
            )}

            {!externalUrl && resource.original_filename && resource.original_filename !== displayTitle && (
              <p
                className="text-[11px] text-prevu-text-muted/80 line-clamp-1 flex items-center gap-1"
                title={resource.original_filename}
              >
                <FileText className="w-3 h-3 shrink-0 opacity-70" />
                <span className="truncate">{resource.original_filename}</span>
              </p>
            )}

            <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-prevu-surface-light/40 text-[11px] font-mono text-prevu-text-muted">
              <div className="flex items-center gap-1.5 min-w-0">
                <Link
                  href={subjectUrl}
                  className="font-semibold text-emerald-400/90 hover:text-emerald-300 hover:underline truncate"
                >
                  {resource.subjects?.code || 'CSE'}
                </Link>
                <span className="opacity-50">·</span>
                <span className="whitespace-nowrap">Sem {resource.subjects?.semester || 1}</span>
              </div>

              <span className="shrink-0 text-[10px] opacity-75">
                {isYouTube ? 'YouTube' : isGDrive ? 'Drive' : 'PDF'}
              </span>
            </div>

            {/* Uploaded By */}
            <div className="flex items-center gap-1.5 text-[11px] text-prevu-text-muted truncate">
              {isAdmin ? (
                <span className="inline-flex items-center gap-1 font-semibold text-purple-300 truncate">
                  <ShieldCheck className="w-3 h-3 shrink-0 text-purple-400" />
                  <span>Uploaded by Prevu Team</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 truncate">
                  <span className="truncate">
                    Uploaded by @{resource.users?.username || resource.users?.name || 'student'}
                  </span>
                  {isVerified && (
                    <CheckCircle className="w-3 h-3 text-emerald-400 shrink-0" aria-label="CU Verified Student" />
                  )}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-3.5 pb-3.5 pt-0 flex items-center gap-2">
          {isGDrive && externalUrl ? (
            <ExternalResourceButton
              resource={resource}
              type="gdrive"
              url={externalUrl}
              compact
              className="w-full !bg-none !bg-emerald-500/12 hover:!bg-emerald-500/22 !text-emerald-300 border border-emerald-500/25 hover:border-emerald-400/45 !shadow-none h-9 text-xs"
            />
          ) : isYouTube && externalUrl ? (
            <ExternalResourceButton
              resource={resource}
              type="youtube"
              url={externalUrl}
              compact
              className="w-full !bg-none !bg-red-500/12 hover:!bg-red-500/22 !text-red-300 border border-red-500/25 hover:border-red-400/45 !shadow-none h-9 text-xs"
            />
          ) : (
            <>
              <PreviewButton
                resource={resource}
                variant="secondary"
                label="Preview"
                className="flex-1 h-9 text-xs font-semibold bg-prevu-bg/80 hover:bg-prevu-surface-light border border-prevu-surface-light hover:border-emerald-500/40"
              />
              <DownloadButtonWithProgress
                resourceId={resource.id}
                fileName={formatPrevuDownloadFilename({
                  subjectName: resource.subjects?.name || resource.subject_name,
                  originalFilename: resource.original_filename,
                  filePath: resource.file_path,
                  fallbackId: resource.id
                })}
                variant="outline"
                size="sm"
                className="flex-1 h-9 text-xs border-prevu-surface-light hover:border-emerald-500/40 font-semibold"
              />
            </>
          )}
        </div>
      </Card>
    )
  }

  return (
    <Card className={`w-full flex flex-col h-full group transition-all duration-300 card-hover-lift bg-prevu-surface/90 border border-prevu-surface-light hover:border-prevu-accent/50 ${
      isAdmin 
        ? 'hover:shadow-xl hover:shadow-purple-500/15' 
        : 'hover:shadow-xl hover:shadow-prevu-accent/10'
    }`}>
      <div className="flex flex-col flex-none p-3 pb-1.5">
        {/* Top Header: Single-Line Badges & Quick Action Icons (locked baseline across rows) */}
        <div className="flex items-center justify-between gap-2 mb-1.5 min-h-[24px]">
          <div className="flex items-center gap-1.5 flex-nowrap overflow-hidden min-w-0">
            <Badge variant={examBadgeVariant} className="shrink-0">
              {isYouTube ? 'YouTube' : isGDrive ? 'Drive' : examName}
            </Badge>

            <span className="shrink-0 text-[10px] font-mono px-2 py-0.5 rounded-md bg-prevu-bg border border-prevu-surface-light text-prevu-text-muted">
              {resource.exam_year}
            </span>
          </div>

          {/* Quick Actions (Upvote, Share, Bookmark) */}
          <div className="flex items-center gap-1 shrink-0">
            <ResourceUpvoteButton resourceId={resource.id} initialUpvoted={initialUpvoted} initialCount={upvoteCount} />
            <SharePaperButton resource={resource} />
            <BookmarkButton resourceId={resource.id} initialBookmarked={isBookmarked} />
          </div>
        </div>

        {/* Unified 16:9 Thumbnail: YouTube or Document 1st-page / Stylized Preview */}
        {showThumbnail && (
          isYouTube && externalUrl ? (
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block relative aspect-video w-full rounded-lg overflow-hidden border border-prevu-surface-light/80 bg-[#0d1117] mb-2 group/thumb"
            >
              <YouTubeThumbnail
                src={ytThumbUrl}
                alt={displayTitle}
                className="w-full h-full object-cover transition-transform duration-300 group-hover/thumb:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-11 h-11 rounded-full bg-red-600/90 group-hover/thumb:bg-red-500 text-white flex items-center justify-center shadow-lg shadow-black/50 transition-transform duration-200 group-hover/thumb:scale-110">
                  <Play className="w-5 h-5 fill-white ml-0.5" />
                </div>
              </div>
              <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between gap-2">
                <span className="px-2 py-0.5 rounded bg-black/75 backdrop-blur-sm border border-white/10 text-[10px] font-mono font-bold text-white uppercase tracking-wider">
                  {isYtPlaylist ? 'Playlist' : 'Lecture'}
                </span>
                <span className="px-1.5 py-0.5 rounded bg-red-600/85 text-[9px] font-mono font-bold text-white">
                  YouTube
                </span>
              </div>
            </a>
          ) : (
            <Link
              href={externalUrl || (isLocalStaticPdf ? resource.file_path : `/paper/${resource.id}`)}
              target={externalUrl || isLocalStaticPdf ? '_blank' : undefined}
              rel={externalUrl || isLocalStaticPdf ? 'noopener noreferrer' : undefined}
              className="block mb-2 group/thumb"
            >
              <DocumentThumbnail
                resourceId={resource.id}
                pdfUrl={isLocalStaticPdf ? resource.file_path : undefined}
                src={showRealThumb ? docThumbUrl : null}
                alt={displayTitle}
                examName={examName}
                examYear={resource.exam_year}
                subjectCode={resource.subjects?.code}
                semester={resource.subjects?.semester}
                docFormatLabel={docFormatLabel}
                isGDrive={isGDrive}
              />
            </Link>
          )
        )}

        <CardTitle className="text-[13px] sm:text-sm font-bold line-clamp-1 text-white group-hover:text-emerald-300 transition-colors leading-snug">
          {externalUrl ? (
            <a href={externalUrl} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1.5">
              <span>{displayTitle}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70" />
            </a>
          ) : (
            <Link href={`/paper/${resource.id}`} className="hover:underline">
              {displayTitle}
            </Link>
          )}
        </CardTitle>

        {/* Code & Semester Pill */}
        <div className="flex items-center gap-1.5 mt-1">
          <Link 
            href={subjectUrl}
            className="text-[10px] font-mono font-bold text-prevu-accent bg-prevu-accent/10 hover:bg-prevu-accent/20 px-2 py-0.5 rounded border border-prevu-accent/25 transition-colors"
          >
            {resource.subjects?.code || 'CSE'}
          </Link>
          <span className="text-[11px] font-mono text-prevu-text-muted">
            Sem {resource.subjects?.semester || 1}
          </span>
          {resource.subjects?.name && displayTitle !== resource.subjects.name && (
            <span className="text-[10px] text-zinc-400 truncate max-w-[140px]" title={resource.subjects.name}>
              {resource.subjects.name}
            </span>
          )}
          {resource.channel_name && (
            <span className="text-[10px] font-mono text-red-300 bg-red-500/10 px-1.5 py-0.5 rounded border border-red-500/20 truncate max-w-[120px]">
              {resource.channel_name}
            </span>
          )}
        </div>
      </div>
      
      <div className="flex-1 flex flex-col justify-end px-3 pt-1 pb-1.5">
        <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-prevu-surface-light/50 text-xs text-prevu-text-muted">
          <div className="flex items-center gap-1.5 truncate text-[11px]">
            {isAdmin ? (
              <span className="inline-flex items-center gap-1.5 truncate">
                <span className="font-semibold text-purple-300 truncate">Prevu Team</span>
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/35 shrink-0">
                  <ShieldCheck className="w-2.5 h-2.5" /> Official
                </span>
              </span>
            ) : (
              <span className="truncate">
                By @{resource.users?.username || resource.users?.name || 'student'}
              </span>
            )}

            {isVerified && !isAdmin && (
              <span className="inline-flex items-center text-emerald-400 shrink-0" title="CU Verified Student">
                <CheckCircle className="w-3.5 h-3.5" />
              </span>
            )}

            {!isAdmin && (
              <span className="text-[9px] px-1.5 py-0.5 rounded font-mono font-bold bg-amber-500/10 text-amber-300 border border-amber-500/25 shrink-0" title="Verified Peer Collaborator">
                ★ Contributor
              </span>
            )}
          </div>

          <span className="text-[10px] text-prevu-text-muted font-mono shrink-0 flex items-center gap-1">
            {isGDrive ? (
              <span className="text-emerald-400 font-bold">Drive Link</span>
            ) : isYouTube ? (
              <span className="text-red-400 font-bold">YouTube</span>
            ) : (
              <>
                <FileText className="w-3 h-3 text-prevu-text-muted" />
                <span>PDF</span>
              </>
            )}
          </span>
        </div>
      </div>
      
      <div className="flex-none flex items-center p-3 pt-1.5 gap-2">
        {isGDrive && externalUrl ? (
          <ExternalResourceButton
            resource={resource}
            type="gdrive"
            url={externalUrl}
          />
        ) : isYouTube && externalUrl ? (
          <ExternalResourceButton
            resource={resource}
            type="youtube"
            url={externalUrl}
          />
        ) : (
          <>
            <PreviewButton 
              resource={resource} 
              variant="secondary"
              label="Preview"
              className="flex-1 h-8 text-[11px] font-semibold border border-prevu-surface-light hover:border-prevu-accent/50 hover:bg-prevu-surface-elevated transition-all"
            />
            <DownloadButtonWithProgress
              resourceId={resource.id}
              fileName={formatPrevuDownloadFilename({
                subjectName: resource.subjects?.name || resource.subject_name,
                originalFilename: resource.original_filename,
                filePath: resource.file_path,
                fallbackId: resource.id
              })}
              variant="outline"
              size="sm"
              className="flex-1 h-8 text-[11px] border-prevu-surface-light hover:border-prevu-accent/40 font-semibold"
            />
          </>
        )}
      </div>
    </Card>
  )
}
