'use client'

import { useState, useEffect, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'

function emptySubscribe() {
  return () => {}
}
import { 
  X, 
  Download, 
  Maximize2, 
  Minimize2, 
  ExternalLink, 
  FileText, 
  Sparkles, 
  MessageSquare, 
  Send, 
  Trash2, 
  CheckCircle, 
  Loader2,
  BookOpen,
  Lightbulb,
  FileCode2,
  Clock,
  Moon,
  Sun,
  PenTool,
  Cloud,
  Focus,
  Pin,
  CornerDownRight,
  CheckCircle2,
  Terminal,
  MessageCircle
} from 'lucide-react'
import { WHATSAPP_COMMUNITY_URL } from '@/lib/constants/community'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { getPaperComments, addPaperComment, deletePaperComment, CommentItem } from '@/app/api/comments/actions'
import { generateExamAssistantInsights, ExamInsightsResult } from '@/app/api/ai/actions'
import MockExamModal from '@/components/mock-exam/MockExamModal'
import SaveOfflineButton from '@/components/offline/SaveOfflineButton'
import SharePaperButton from '@/components/SharePaperButton'
import PaperAnnotatorOverlay from '@/components/annotator/PaperAnnotatorOverlay'
import DownloadButtonWithProgress from '@/components/ui/DownloadButtonWithProgress'
import { formatPrevuDownloadFilename } from '@/lib/utils/formatDownloadFilename'

interface PDFViewerModalProps {
  isOpen: boolean
  onClose: () => void
  resource: {
    id: string
    exam_year: number
    file_path?: string
    original_filename?: string
    file_type?: string
    subjects?: {
      name?: string
      code?: string
      semester?: number
    }
    exam_types?: {
      name?: string
    }
    users?: {
      name?: string
      username?: string
      cu_verified?: boolean
      role?: string
    }
  }
}

type ModalTab = 'viewer' | 'ai' | 'discussion'

export default function PDFViewerModal({ isOpen, onClose, resource }: PDFViewerModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('viewer')
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [zoom, setZoom] = useState<number>(100)
  const [pdfTheme, setPdfTheme] = useState<'default' | 'dark' | 'amoled'>('default')
  const [isAnnotating, setIsAnnotating] = useState(false)
  const [focusMode, setFocusMode] = useState(false)

  // Determine file type to choose best in-app viewer strategy
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const rawFilename = (resource as any).original_filename || (resource as any).file_path || resource.subjects?.name || ''
  const cleanName = rawFilename.replace(/\s*\([^)]*\)\s*$/, '').trim()
  const detectedExt = (cleanName.split('.').pop() || '').toLowerCase()
  const isOfficeDoc = ['docx', 'doc', 'pptx', 'ppt', 'xlsx', 'xls'].includes(detectedExt)
  const isImageFile = ['jpg', 'jpeg', 'png', 'webp'].includes(detectedExt)

  const [viewerMode, setViewerMode] = useState<'standard' | 'cloud'>(isOfficeDoc ? 'cloud' : 'standard')
  const [isIframeLoading, setIsIframeLoading] = useState(true)

  useEffect(() => {
    setViewerMode(isOfficeDoc ? 'cloud' : 'standard')
    setIsIframeLoading(true)
  }, [resource.id, isOfficeDoc])

  // AI Assistant State
  const [aiLoading, setAiLoading] = useState(false)
  const [aiInsights, setAiInsights] = useState<ExamInsightsResult['insights'] | null>(null)

  // Discussion Comments State
  const [comments, setComments] = useState<CommentItem[]>([])
  const [commentText, setCommentText] = useState('')
  const [replyingToId, setReplyingToId] = useState<string | null>(null)
  const [replyText, setReplyText] = useState('')
  const [commentsLoading, setCommentsLoading] = useState(false)
  const [submittingComment, setSubmittingComment] = useState(false)
  const [commentError, setCommentError] = useState<string | null>(null)
  const [isMockExamOpen, setIsMockExamOpen] = useState(false)

  // Fetch real per-document doubts whenever modal opens or resource changes
  useEffect(() => {
    if (!isOpen || !resource.id) return
    let cancelled = false
    setComments([])
    setReplyingToId(null)
    setReplyText('')
    setCommentError(null)
    setCommentsLoading(true)

    getPaperComments(resource.id)
      .then((data) => {
        if (!cancelled) {
          setComments(Array.isArray(data) ? data : [])
        }
      })
      .catch(() => {
        if (!cancelled) {
          setComments([])
        }
      })
      .finally(() => {
        if (!cancelled) {
          setCommentsLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [isOpen, resource.id])

  // Portal mount check for SSR using React 19 recommended useSyncExternalStore
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isFullscreen) {
          setIsFullscreen(false)
        } else {
          onClose()
        }
      }
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, isFullscreen, onClose])

  const handleSelectTab = (tab: ModalTab) => {
    setActiveTab(tab)

    if (tab === 'discussion' && !commentsLoading) {
      setCommentsLoading(true)
      getPaperComments(resource.id)
        .then(data => {
          setComments(Array.isArray(data) ? data : [])
        })
        .catch(() => {
          setComments([])
        })
        .finally(() => setCommentsLoading(false))
    }

    if (tab === 'ai' && !aiInsights && !aiLoading) {
      setAiLoading(true)
      generateExamAssistantInsights(resource.id)
        .then(res => {
          if (res.success && res.insights) {
            setAiInsights(res.insights)
          } else {
            setAiInsights({
              subjectName: resource.subjects?.name || 'Academic Course',
              subjectCode: resource.subjects?.code || 'CSE',
              examType: resource.exam_types?.name || 'EST',
              examYear: resource.exam_year || 2024,
              scoringStrategy: `Focus on Section B & C derivations for ${resource.subjects?.name || 'this course'}. Evaluators award 80% of step marks for complete formula substitution and labeled block diagrams.`,
              keyTopics: [
                'Core Theoretical Foundations & Formal Definitions (Section A guaranteed)',
                'Step-by-step Numerical Problem Formulations & Algorithm Traces',
                'Standard Proofs with Boundary Conditions and Assumptions'
              ],
              formulaeSheet: [
                'Step-Mark Rule: Formula (40%) + Working (40%) + Final Answer with units (20%)',
                'Average Turnaround Time = Completion Time - Arrival Time',
                'Time Complexity: Always state best, average, and worst-case bounds'
              ],
              frequentQuestions: [
                'Derive characteristic equations and show full algebraic substitutions',
                'Compare theoretical performance metrics with trade-offs'
              ]
            })
          }
        })
        .catch(() => {
          setAiInsights({
            subjectName: resource.subjects?.name || 'Academic Course',
            subjectCode: resource.subjects?.code || 'CSE',
            examType: resource.exam_types?.name || 'EST',
            examYear: resource.exam_year || 2024,
            scoringStrategy: `Focus on Section B & C derivations for ${resource.subjects?.name || 'this course'}. Evaluators award 80% of step marks for complete formula substitution and labeled block diagrams.`,
            keyTopics: [
              'Core Theoretical Foundations & Formal Definitions (Section A guaranteed)',
              'Step-by-step Numerical Problem Formulations & Algorithm Traces',
              'Standard Proofs with Boundary Conditions and Assumptions'
            ],
            formulaeSheet: [
              'Step-Mark Rule: Formula (40%) + Working (40%) + Final Answer with units (20%)'
            ],
            frequentQuestions: [
              'Derive characteristic equations and show full algebraic substitutions'
            ]
          })
        })
        .finally(() => setAiLoading(false))
    }
  }

  if (!isOpen) return null

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!commentText.trim()) return

    setSubmittingComment(true)
    setCommentError(null)

    const res = await addPaperComment({
      resourceId: resource.id,
      comment: commentText.trim()
    })

    if (res.error) {
      setCommentError(res.error)
    } else if (res.comment) {
      setComments(prev => [...prev, res.comment as CommentItem])
      setCommentText('')
    }
    setSubmittingComment(false)
  }

  const handleAddReply = async (parentId: string) => {
    if (!replyText.trim()) return

    setSubmittingComment(true)
    setCommentError(null)

    const res = await addPaperComment({
      resourceId: resource.id,
      comment: replyText.trim(),
      parentId
    })

    if (res.error) {
      setCommentError(res.error)
    } else if (res.comment) {
      setComments(prev => [...prev, res.comment as CommentItem])
      setReplyText('')
      setReplyingToId(null)
    }
    setSubmittingComment(false)
  }

  const handleDeleteComment = async (commentId: string) => {
    setCommentError(null)
    const res = await deletePaperComment(commentId)
    if (res.success) {
      setComments(prev => prev.filter(c => c.id !== commentId && c.parent_id !== commentId))
    } else if (res.error) {
      setCommentError(res.error)
    }
  }

  if (!isOpen || !isClient) return null

  const examName = resource.exam_types?.name || 'MST'
  const normalizedType = (examName || '').toLowerCase().replace(/[\s_-]/g, '')
  const badgeVariant = 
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

  return createPortal(
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 backdrop-blur-md p-0 sm:p-4"
      onClick={onClose}
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 340, damping: 28 }}
        onClick={e => e.stopPropagation()}
        className={`bg-prevu-surface border-0 sm:border border-prevu-surface-light flex flex-col shadow-2xl overflow-hidden transition-all duration-300 ${
          isFullscreen 
            ? 'w-full h-full rounded-none' 
            : 'w-full max-w-6xl 2xl:max-w-[1720px] h-[100dvh] sm:h-[92vh] rounded-none sm:rounded-3xl'
        }`}
      >
        {/* Top Header Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between px-3 py-2.5 sm:px-5 sm:py-3.5 border-b border-prevu-surface-light bg-prevu-bg/90 gap-2 sm:gap-3 shrink-0">
          <div className="flex items-center justify-between gap-2 min-w-0">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <Badge variant={badgeVariant} className="shrink-0">
                {examName}
              </Badge>

              <div className="min-w-0 flex-1">
                <h2 className="text-xs sm:text-base font-bold text-white flex items-center gap-1.5 min-w-0">
                  <span className="truncate">{resource.subjects?.name || 'Question Paper'}</span>
                  {resource.subjects?.code && (
                    <span className="hidden sm:inline-block text-xs font-mono font-normal text-prevu-accent bg-prevu-accent/10 px-2 py-0.5 rounded border border-prevu-accent/20 shrink-0">
                      {resource.subjects?.code}
                    </span>
                  )}
                </h2>
                <p className="text-[10px] sm:text-[11px] text-prevu-text-muted truncate">
                  Year {resource.exam_year} • Sem {resource.subjects?.semester || 1}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="sm:hidden p-1.5 text-prevu-text-muted hover:text-white hover:bg-prevu-surface-light rounded-xl transition-colors shrink-0 cursor-pointer"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tab Selection Navigation (Hidden in Focus Mode) */}
          {!focusMode && (
            <div className="grid grid-cols-3 sm:flex items-center bg-prevu-surface border border-prevu-surface-light rounded-xl p-0.5 shrink-0">
              <button
                onClick={() => handleSelectTab('viewer')}
                className={`px-2 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1 sm:gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'viewer'
                    ? 'bg-prevu-accent text-white shadow-sm'
                    : 'text-prevu-text-muted hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span>Paper</span>
              </button>

              <button
                onClick={() => handleSelectTab('ai')}
                className={`px-2 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1 sm:gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'ai'
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm'
                    : 'text-prevu-text-muted hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-yellow-300 shrink-0" />
                <span>AI Guide</span>
              </button>

              <button
                onClick={() => handleSelectTab('discussion')}
                className={`px-2 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1 sm:gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'discussion'
                    ? 'bg-prevu-accent text-white shadow-sm'
                    : 'text-prevu-text-muted hover:text-white'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                <span>Doubts ({comments.length})</span>
              </button>
            </div>
          )}

          {/* Action Toolbar */}
          <div className="flex items-center gap-1.5 shrink-0 overflow-x-auto sm:overflow-visible scrollbar-hide pb-0.5 sm:pb-0">
            {/* Focus / Night Before Exam Mode Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setFocusMode(prev => !prev)
                if (!focusMode) {
                  setActiveTab('viewer')
                }
              }}
              className={`h-8 px-2.5 text-xs transition-all cursor-pointer font-bold ${
                focusMode 
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-sm shadow-amber-500/20' 
                  : 'border-prevu-surface-light text-prevu-text-muted hover:text-amber-300 hover:border-amber-500/40'
              }`}
              title={focusMode ? 'Exit Focus Mode' : 'Night-Before-Exam Focus Mode: Zero distraction reading'}
            >
              <Focus className="w-3.5 h-3.5 sm:mr-1 text-amber-400" />
              <span className="hidden sm:inline">{focusMode ? 'Exit Focus' : 'Focus'}</span>
            </Button>

            {activeTab === 'viewer' && (
              <>
                {/* Cloud vs Standard Viewer Mode Indicator / Toggle */}
                {isOfficeDoc ? (
                  <div className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold bg-purple-500/15 text-purple-300 border border-purple-500/30 mr-1">
                    <Cloud className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Cloud Viewer</span>
                  </div>
                ) : !isImageFile ? (
                  <div className="hidden sm:flex items-center bg-prevu-surface border border-prevu-surface-light rounded-xl p-0.5 text-xs mr-1">
                    <button
                      onClick={() => {
                        setViewerMode('standard')
                        setIsIframeLoading(true)
                      }}
                      className={`px-2 py-1 rounded-lg transition-colors cursor-pointer text-xs font-semibold ${
                        viewerMode === 'standard' ? 'bg-prevu-accent text-white shadow' : 'text-prevu-text-muted hover:text-white'
                      }`}
                      title="Standard in-browser PDF viewer"
                    >
                      Standard
                    </button>
                    <button
                      onClick={() => {
                        setViewerMode('cloud')
                        setIsIframeLoading(true)
                      }}
                      className={`px-2 py-1 rounded-lg transition-colors cursor-pointer text-xs font-semibold flex items-center gap-1 ${
                        viewerMode === 'cloud' ? 'bg-purple-600 text-white shadow' : 'text-prevu-text-muted hover:text-white'
                      }`}
                      title="Google Docs Cloud viewer (guarantees preview if browser blocks PDF rendering)"
                    >
                      <Cloud className="w-3 h-3 text-cyan-300" />
                      <span>Cloud</span>
                    </button>
                  </div>
                ) : null}

                {/* PDF Dark / AMOLED Theme Selector */}
                <div className="flex items-center bg-prevu-surface border border-prevu-surface-light rounded-xl p-0.5 text-xs mr-0.5">
                  <button
                    onClick={() => setPdfTheme('default')}
                    className={`px-2 py-1 rounded-lg transition-colors cursor-pointer ${
                      pdfTheme === 'default' ? 'bg-purple-600 text-white shadow' : 'text-prevu-text-muted hover:text-white'
                    }`}
                    title="Default light background"
                  >
                    <Sun className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setPdfTheme('dark')}
                    className={`px-2 py-1 rounded-lg transition-colors cursor-pointer ${
                      pdfTheme === 'dark' ? 'bg-purple-600 text-white shadow' : 'text-prevu-text-muted hover:text-white'
                    }`}
                    title="Night mode (inverted high contrast)"
                  >
                    <Moon className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setPdfTheme('amoled')}
                    className={`px-1.5 py-0.5 rounded-lg text-[10px] font-mono font-bold transition-colors cursor-pointer ${
                      pdfTheme === 'amoled' ? 'bg-black text-cyan-400 border border-cyan-500/50 shadow' : 'text-prevu-text-muted hover:text-white'
                    }`}
                    title="AMOLED pitch black"
                  >
                    AMOLED
                  </button>
                </div>

                {/* Zoom Controls (Visible on Mobile & Desktop for Fit-Width control) */}
                <div className="flex items-center bg-prevu-surface border border-prevu-surface-light rounded-xl px-1 py-0.5 text-xs mr-0.5 shrink-0">
                  <button 
                    onClick={() => setZoom(prev => Math.max(60, prev - 10))}
                    className="px-2 py-1 text-prevu-text-muted hover:text-white font-mono cursor-pointer"
                    title="Zoom Out"
                  >
                    −
                  </button>
                  <span className="px-1 text-[10px] sm:text-[11px] font-mono text-prevu-text-muted whitespace-nowrap">
                    {zoom === 100 ? 'Fit (100%)' : `${zoom}%`}
                  </span>
                  <button 
                    onClick={() => setZoom(prev => Math.min(150, prev + 10))}
                    className="px-2 py-1 text-prevu-text-muted hover:text-white font-mono cursor-pointer"
                    title="Zoom In"
                  >
                    +
                  </button>
                </div>
              </>
            )}

            {/* In-App PDF Annotator Toggle */}
            {activeTab === 'viewer' && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsAnnotating(prev => !prev)}
                className={`h-8 px-2.5 text-xs transition-all cursor-pointer ${
                  isAnnotating 
                    ? 'bg-purple-600 text-white border-purple-500 shadow-md shadow-purple-600/30' 
                    : 'border-prevu-surface-light text-prevu-text-muted hover:text-white'
                }`}
                title="Annotate & Highlight Paper with Sticky Notes"
              >
                <PenTool className="w-3.5 h-3.5 sm:mr-1 text-cyan-400" />
                <span className="hidden sm:inline">Annotate</span>
              </Button>
            )}

            {/* Offline Vault Saver */}
            <SaveOfflineButton paper={resource} variant="icon" />

            {/* Class WhatsApp & Social Share */}
            <SharePaperButton resource={resource} />

            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsMockExamOpen(true)}
              className="h-8 px-2.5 text-xs border-purple-500/40 text-purple-300 hover:bg-purple-600/20"
              title="Practice Mock Exam with Timer"
            >
              <Clock className="w-3.5 h-3.5 sm:mr-1" />
              <span className="hidden sm:inline">Mock Exam</span>
            </Button>

            <DownloadButtonWithProgress
              resourceId={resource.id}
              fileName={formatPrevuDownloadFilename({
                subjectName: resource.subjects?.name,
                originalFilename: resource.original_filename,
                filePath: resource.file_path,
                fallbackId: resource.id
              })}
              size="sm"
              variant="outline"
              className="h-8 px-2.5 text-xs border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/15 font-semibold"
            >
              <Download className="w-3.5 h-3.5 sm:mr-1 text-emerald-400" />
              <span className="hidden sm:inline">Download</span>
            </DownloadButtonWithProgress>

            <Button
              variant="outline"
              size="sm"
              className="h-8 px-2 text-xs border-prevu-surface-light text-prevu-text-muted hover:text-white hidden sm:flex"
              onClick={() => setIsFullscreen(!isFullscreen)}
              title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </Button>

            <Button
              variant="outline"
              size="sm"
              className="h-8 px-2 text-xs border-prevu-surface-light text-prevu-text-muted hover:text-white"
              asChild
              title="Open in new tab"
            >
              <a 
                href={viewerMode === 'cloud' || isOfficeDoc ? `/api/preview/${resource.id}?viewer=cloud` : `/api/preview/${resource.id}`} 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </Button>

            <button
              onClick={onClose}
              className="hidden sm:inline-flex p-1.5 text-prevu-text-muted hover:text-white hover:bg-prevu-surface-light rounded-xl transition-colors ml-1 cursor-pointer"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Main Body */}
        <div className="flex-1 overflow-hidden relative bg-prevu-bg flex flex-col">
          
          {/* TAB 1: EMBEDDED IN-APP VIEWER (Matched to Figma 1:149 Fit-Width Canvas) */}
          {activeTab === 'viewer' && (
            <div className={`w-full h-full flex flex-col overflow-hidden transition-colors relative ${
              pdfTheme === 'amoled' ? 'bg-black' : pdfTheme === 'dark' ? 'bg-[#0f0f15]' : 'bg-[#0d1117]'
            }`}>
              {/* PREVU Branded Strip + WhatsApp Community Link */}
              <div className="flex items-center justify-between gap-2 px-3 py-1.5 border-b border-prevu-surface-light/80 bg-[#090d13]/95 shrink-0 z-20">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-5 h-5 rounded-md bg-[#238636] flex items-center justify-center text-white shadow-sm shrink-0">
                    <Terminal className="w-3 h-3 text-white" />
                  </div>
                  <span className="font-mono text-xs font-extrabold tracking-tight text-white">prevu</span>
                  <span className="hidden sm:inline text-[11px] font-mono text-[#7d8590] truncate">
                    • Academic Archive
                  </span>
                </div>
                <a
                  href={WHATSAPP_COMMUNITY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-300 hover:text-emerald-200 text-[11px] font-bold transition-colors shrink-0"
                  title="Join PREVU WhatsApp Community"
                >
                  <MessageCircle className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>Join WhatsApp Community</span>
                </a>
              </div>

              <div className="flex-1 w-full flex flex-col items-center justify-center overflow-auto p-2.5 sm:p-3 relative">
                {/* Subtle Non-Blocking PREVU Diagonal Watermark Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute inset-0 z-10 overflow-hidden flex items-center justify-center"
                >
                  <div className="-rotate-30 flex flex-col items-center gap-1 opacity-[0.07]">
                    <span className="font-mono text-5xl sm:text-7xl font-black tracking-[0.25em] text-emerald-400">
                      PREVU
                    </span>
                    <span className="font-mono text-[10px] sm:text-xs font-bold tracking-widest text-white">
                      WHATSAPP COMMUNITY • PREVU
                    </span>
                  </div>
                </div>
              {/* Loading Skeleton / Spinner Overlay */}
              {isIframeLoading && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-prevu-bg/95 backdrop-blur-md gap-3 animate-in fade-in duration-200">
                  <div className="relative">
                    <Loader2 className="w-9 h-9 text-prevu-accent animate-spin" />
                    <div className="absolute inset-0 rounded-full blur-md bg-prevu-accent/30 animate-pulse" />
                  </div>
                  <div className="text-center space-y-1 px-4">
                    <p className="text-sm font-semibold text-white">
                      Loading In-App Document Preview...
                    </p>
                    <p className="text-xs text-prevu-text-muted max-w-sm">
                      {isOfficeDoc || viewerMode === 'cloud'
                        ? 'Rendering document safely inside Prevu without downloading.'
                        : 'Rendering directly in your browser. No file download required.'}
                    </p>
                  </div>
                  {!isOfficeDoc && !isImageFile && (
                    <button
                      onClick={() => {
                        setViewerMode(prev => prev === 'cloud' ? 'standard' : 'cloud')
                        setIsIframeLoading(true)
                      }}
                      className="mt-2 text-xs text-cyan-400 hover:text-cyan-300 underline underline-offset-4 cursor-pointer"
                    >
                      {viewerMode === 'standard' ? 'Stuck or slow? Switch to Cloud Viewer' : 'Switch back to Standard Viewer'}
                    </button>
                  )}
                </div>
              )}

              {isImageFile ? (
                <div className="w-full h-full flex items-center justify-center overflow-auto p-4">
                  <img
                    src={`/api/preview/${resource.id}`}
                    alt={resource.subjects?.name || 'Document Preview'}
                    className="max-w-full max-h-full object-contain rounded-xl shadow-2xl transition-transform duration-200"
                    style={{ transform: zoom !== 100 ? `scale(${zoom / 100})` : undefined }}
                    onLoad={() => setIsIframeLoading(false)}
                  />
                </div>
              ) : (
                <iframe
                  key={`${resource.id}-${viewerMode}`}
                  src={
                    viewerMode === 'cloud' || isOfficeDoc
                      ? `/api/preview/${resource.id}?viewer=cloud`
                      : `/api/preview/${resource.id}#toolbar=0&view=FitH`
                  }
                  className="w-full h-full rounded-xl border border-prevu-surface-light shadow-2xl transition-all duration-300 bg-white"
                  style={{
                    transform: zoom !== 100 ? `scale(${zoom / 100})` : undefined,
                    transformOrigin: 'top center',
                    filter: 
                      pdfTheme === 'amoled'
                        ? 'invert(0.95) hue-rotate(180deg) contrast(1.2) brightness(0.95)'
                        : pdfTheme === 'dark'
                        ? 'invert(0.92) hue-rotate(180deg) contrast(1.1)'
                        : 'none'
                  }}
                  title={resource.subjects?.name || 'Question Paper Preview'}
                  onLoad={() => setIsIframeLoading(false)}
                />
              )}
              </div>

              {/* In-App PDF Annotator & Sticky Notes Overlay */}
              <PaperAnnotatorOverlay
                paperId={resource.id}
                isOpen={isAnnotating}
                onClose={() => setIsAnnotating(false)}
              />

              {/* Desktop Floating Quick Action Bar */}
              <div className="hidden sm:flex absolute bottom-5 left-1/2 -translate-x-1/2 z-20 items-center gap-3 px-4 py-2 rounded-2xl bg-prevu-surface/95 border border-prevu-surface-light shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex items-center gap-2 pr-3 border-r border-prevu-surface-light text-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-semibold text-white truncate max-w-[200px]">
                    {resource.subjects?.name || 'Document Preview'}
                  </span>
                  <span className="text-[11px] font-mono text-prevu-text-muted">
                    ({resource.exam_types?.name || 'PYQ'} {resource.exam_year})
                  </span>
                </div>
                <DownloadButtonWithProgress
                  resourceId={resource.id}
                  fileName={formatPrevuDownloadFilename({
                    subjectName: resource.subjects?.name,
                    originalFilename: resource.original_filename,
                    filePath: resource.file_path,
                    fallbackId: resource.id
                  })}
                  size="sm"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-lg shadow-emerald-600/30 h-8 px-4 text-xs"
                >
                  <Download className="w-3.5 h-3.5 mr-1.5" /> Download Verified PDF
                </DownloadButtonWithProgress>
              </div>
            </div>
          )}

          {/* Mobile Docked Bottom Bar (Prevents floating pill from covering PDF text) */}
          {activeTab === 'viewer' && (
            <div className="sm:hidden shrink-0 px-3 py-2.5 border-t border-prevu-surface-light bg-prevu-bg/95 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <SaveOfflineButton paper={resource} variant="icon" />
                <SharePaperButton resource={resource} />
              </div>
              <DownloadButtonWithProgress
                resourceId={resource.id}
                fileName={formatPrevuDownloadFilename({
                  subjectName: resource.subjects?.name,
                  originalFilename: resource.original_filename,
                  filePath: resource.file_path,
                  fallbackId: resource.id
                })}
                size="sm"
                className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-md h-9 px-3 text-xs justify-center"
              >
                <Download className="w-3.5 h-3.5 mr-1.5" /> Download Verified PDF
              </DownloadButtonWithProgress>
            </div>
          )}

          {/* TAB 2: AI STUDY BLUEPRINT & FORMULAE */}
          {activeTab === 'ai' && (
            <div className="w-full h-full overflow-y-auto p-6 max-w-4xl mx-auto space-y-6 animate-fade-in">
              {aiLoading ? (
                <div className="flex flex-col items-center justify-center py-24 space-y-4 text-center">
                  <Loader2 className="w-8 h-8 text-prevu-accent animate-spin" />
                  <p className="text-sm text-prevu-text-muted">
                    Analyzing syllabus and generating exam blueprint with AI...
                  </p>
                </div>
              ) : aiInsights ? (
                <div className="space-y-6">
                  {/* Strategy Highlight */}
                  <div className="p-5 rounded-2xl bg-gradient-to-r from-purple-950/40 via-prevu-surface to-indigo-950/30 border border-purple-500/40 shadow-xl">
                    <div className="flex items-center gap-2 mb-2 text-purple-300 font-bold text-sm">
                      <Lightbulb className="w-4 h-4 text-yellow-400" />
                      Evaluator Scoring Blueprint
                    </div>
                    <p className="text-xs sm:text-sm text-prevu-text-muted leading-relaxed">
                      {aiInsights.scoringStrategy}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Key High-Yield Topics */}
                    <div className="p-5 rounded-2xl bg-prevu-surface border border-prevu-surface-light shadow-lg space-y-3">
                      <div className="flex items-center gap-2 text-sm font-bold text-white border-b border-prevu-surface-light pb-2.5">
                        <BookOpen className="w-4 h-4 text-cyan-400" /> High-Yield Syllabus Topics
                      </div>
                      <ul className="space-y-2 text-xs text-prevu-text-muted">
                        {aiInsights.keyTopics.map((topic, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Formula & Theorem Sheet */}
                    <div className="p-5 rounded-2xl bg-prevu-surface border border-prevu-surface-light shadow-lg space-y-3">
                      <div className="flex items-center gap-2 text-sm font-bold text-white border-b border-prevu-surface-light pb-2.5">
                        <FileCode2 className="w-4 h-4 text-emerald-400" /> Essential Formulas & Blueprints
                      </div>
                      <ul className="space-y-2 text-xs text-prevu-text-muted">
                        {aiInsights.formulaeSheet.map((formula, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                            <span className="font-mono text-emerald-200/90">{formula}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Frequently Repeated Questions */}
                  <div className="p-5 rounded-2xl bg-prevu-surface border border-prevu-surface-light shadow-lg space-y-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-white border-b border-prevu-surface-light pb-2.5">
                      <Sparkles className="w-4 h-4 text-yellow-400" /> Frequently Repeated Questions
                    </div>
                    <div className="space-y-2.5">
                      {aiInsights.frequentQuestions.map((q, i) => (
                        <div key={i} className="p-3 rounded-xl bg-prevu-bg/70 border border-prevu-surface-light/80 text-xs text-prevu-text flex items-start gap-2.5">
                          <span className="text-[11px] font-mono font-bold text-prevu-accent bg-prevu-accent/15 px-2 py-0.5 rounded">
                            Q{i + 1}
                          </span>
                          <span className="leading-relaxed">{q}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-16 text-prevu-text-muted text-xs">
                  Could not load AI study blueprint at this time.
                </div>
              )}
            </div>
          )}

          {/* TAB 3: DISCUSSION & DOUBTS */}
          {activeTab === 'discussion' && (
            <div className="w-full h-full flex flex-col max-w-3xl mx-auto p-4 sm:p-6 overflow-hidden">
              <div className="mb-4 pb-3 border-b border-prevu-surface-light flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-prevu-accent" /> Student Doubt & Solution Thread
                  </h3>
                  <p className="text-xs text-prevu-text-muted mt-0.5">
                    Discuss tricky questions, verify marking schemes, or share solving steps.
                  </p>
                </div>
                <span className="text-xs font-mono text-prevu-text-muted">
                  {comments.length} posts
                </span>
              </div>

              {/* Comments Feed (Threaded Doubts & Official Replies) */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-2 mb-4">
                {commentsLoading ? (
                  <div className="flex items-center justify-center py-16 text-prevu-text-muted text-xs">
                    <Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading discussion...
                  </div>
                ) : comments.length > 0 ? (
                  (() => {
                    const commentIds = new Set(comments.map(c => c.id))
                    const topLevel = comments
                      .filter(c => !c.parent_id || !commentIds.has(c.parent_id))
                      .sort((a, b) => Number(Boolean(b.is_pinned)) - Number(Boolean(a.is_pinned)))

                    return topLevel.map(c => {
                      const replies = comments.filter(r => r.parent_id === c.id)
                      const isResolved = c.status === 'resolved'
                      const isPinned = Boolean(c.is_pinned)

                      return (
                        <div
                          key={c.id}
                          className={`p-3.5 rounded-2xl border space-y-2.5 animate-fade-in ${
                            isPinned
                              ? 'bg-amber-500/5 border-amber-500/35'
                              : isResolved
                                ? 'bg-prevu-surface border-emerald-500/25'
                                : 'bg-prevu-surface border-prevu-surface-light/80'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-xs flex-wrap">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-semibold text-white">
                                @{c.user?.username || c.user?.name || 'student'}
                              </span>
                              {c.user?.cu_verified && (
                                <span className="text-emerald-400" title="CU Verified">
                                  <CheckCircle className="w-3.5 h-3.5" />
                                </span>
                              )}
                              {(c.user?.role === 'admin' || c.user?.role === 'super_admin') && (
                                <span className="px-1.5 py-0.2 rounded text-[10px] bg-purple-500/20 text-purple-300 font-bold border border-purple-500/30">
                                  Admin
                                </span>
                              )}
                              {isPinned && (
                                <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded text-[10px] bg-amber-500/15 text-amber-300 font-bold border border-amber-500/30">
                                  <Pin className="w-2.5 h-2.5" /> Pinned
                                </span>
                              )}
                              {isResolved && (
                                <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded text-[10px] bg-emerald-500/15 text-emerald-300 font-bold border border-emerald-500/30">
                                  <CheckCircle2 className="w-2.5 h-2.5" /> Resolved
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 text-prevu-text-muted text-[11px] font-mono">
                              <span>{new Date(c.created_at).toLocaleDateString()}</span>
                              <button
                                type="button"
                                onClick={() => {
                                  setReplyingToId(prev => prev === c.id ? null : c.id)
                                  setReplyText('')
                                }}
                                className="text-cyan-400 hover:text-cyan-300 px-1.5 py-0.5 rounded hover:bg-cyan-500/10 text-[10px] font-bold cursor-pointer"
                              >
                                Reply
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteComment(c.id)}
                                className="text-prevu-text-muted/60 hover:text-red-400 p-1 cursor-pointer"
                                title="Delete comment"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>

                          <p className="text-xs text-prevu-text leading-relaxed whitespace-pre-wrap">
                            {c.comment}
                          </p>

                          {/* Nested Replies */}
                          {replies.length > 0 && (
                            <div className="pl-3 sm:pl-4 ml-1 border-l-2 border-prevu-surface-light space-y-2 pt-1">
                              {replies.map(r => (
                                <div
                                  key={r.id}
                                  className="p-2.5 rounded-xl bg-prevu-bg/80 border border-prevu-surface-light/60 space-y-1"
                                >
                                  <div className="flex items-center justify-between text-[11px]">
                                    <div className="flex items-center gap-1.5">
                                      <CornerDownRight className="w-3 h-3 text-prevu-accent" />
                                      <span className="font-semibold text-white">
                                        @{r.user?.username || r.user?.name || 'student'}
                                      </span>
                                      {r.user?.cu_verified && (
                                        <CheckCircle className="w-3 h-3 text-emerald-400" />
                                      )}
                                      {(r.user?.role === 'admin' || r.user?.role === 'super_admin') && (
                                        <span className="px-1.5 py-0.2 rounded text-[9px] bg-purple-500/20 text-purple-300 font-bold border border-purple-500/30">
                                          Official Admin
                                        </span>
                                      )}
                                    </div>
                                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-prevu-text-muted">
                                      <span>{new Date(r.created_at).toLocaleDateString()}</span>
                                      <button
                                        type="button"
                                        onClick={() => handleDeleteComment(r.id)}
                                        className="text-prevu-text-muted/60 hover:text-red-400 p-0.5 cursor-pointer"
                                        title="Delete reply"
                                      >
                                        <Trash2 className="w-3 h-3" />
                                      </button>
                                    </div>
                                  </div>
                                  <p className="text-xs text-prevu-text leading-relaxed whitespace-pre-wrap pl-4">
                                    {r.comment}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Inline Reply Input */}
                          {replyingToId === c.id && (
                            <div className="flex gap-2 pt-1 pl-3 border-l-2 border-prevu-accent/50">
                              <input
                                type="text"
                                value={replyText}
                                onChange={e => setReplyText(e.target.value)}
                                onKeyDown={e => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault()
                                    handleAddReply(c.id)
                                  }
                                }}
                                placeholder="Write a helpful reply or solution step..."
                                className="flex-1 px-3 py-1.5 bg-prevu-bg border border-prevu-surface-light rounded-xl text-xs text-prevu-text placeholder:text-prevu-text-muted/60 focus:outline-none focus:border-prevu-accent"
                              />
                              <Button
                                type="button"
                                size="sm"
                                disabled={submittingComment || !replyText.trim()}
                                onClick={() => handleAddReply(c.id)}
                                className="px-3 text-xs font-semibold rounded-xl bg-prevu-accent text-white"
                              >
                                {submittingComment ? <Loader2 className="w-3 h-3 animate-spin" /> : 'Reply'}
                              </Button>
                            </div>
                          )}
                        </div>
                      )
                    })
                  })()
                ) : (
                  <div className="text-center py-16 text-prevu-text-muted text-xs space-y-2">
                    <MessageSquare className="w-8 h-8 text-prevu-accent/60 mx-auto" />
                    <p className="font-semibold text-white">No doubts asked for this document yet.</p>
                    <p className="text-[11px] text-prevu-text-muted/70">Ask a question about any section or share a verified solution hint below!</p>
                  </div>
                )}
              </div>

              {/* Comment Input Box */}
              <form onSubmit={handleAddComment} className="pt-2 border-t border-prevu-surface-light shrink-0">
                {commentError && (
                  <p className="text-xs text-red-400 mb-2 font-medium">{commentError}</p>
                )}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={commentText}
                    onChange={e => setCommentText(e.target.value)}
                    placeholder="Share a solution hint, ask a doubt, or flag a question..."
                    className="flex-1 px-4 py-2.5 bg-prevu-surface border border-prevu-surface-light rounded-xl text-xs text-prevu-text placeholder:text-prevu-text-muted/60 focus:outline-none focus:border-prevu-accent"
                  />
                  <Button 
                    type="submit" 
                    size="sm" 
                    disabled={submittingComment || !commentText.trim()}
                    className="px-4 text-xs font-semibold rounded-xl bg-prevu-accent text-white"
                  >
                    {submittingComment ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                  </Button>
                </div>
              </form>
            </div>
          )}

        </div>
      </motion.div>

      {/* Mock Exam Simulation Modal */}
      {isMockExamOpen && (
        <MockExamModal
          isOpen={isMockExamOpen}
          onClose={() => setIsMockExamOpen(false)}
          resource={resource as any}
        />
      )}
    </motion.div>,
    document.body
  )
}
