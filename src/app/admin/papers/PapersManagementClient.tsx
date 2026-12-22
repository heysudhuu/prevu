'use client'

import React, { useState, useMemo, useEffect, useCallback } from 'react'
import Link from 'next/link'
import {
  Search,
  Eye,
  CheckCircle2,
  XCircle,
  Archive,
  Trash2,
  Edit3,
  RotateCcw,
  FileText,
  FolderGit2,
  ExternalLink,
  Layers,
  Sparkles,
  BookOpen,
  GraduationCap,
  X,
  AlertCircle,
  Download
} from 'lucide-react'
import { exportRowsToCsv } from '@/lib/admin/exportCsv'
import { DataTable, Column } from '@/components/admin/ui/DataTable'
import { StatusBadge } from '@/components/admin/ui/StatusBadge'
import { ConfirmDialog } from '@/components/admin/ui/ConfirmDialog'
import { DetailDrawer } from '@/components/admin/ui/DetailDrawer'
import { Button } from '@/components/ui/Button'
import {
  approveResource,
  rejectResource,
  archiveResource,
  deleteResource,
  bulkApprovePapers,
  bulkArchivePapers,
  bulkDeletePapers,
  updateResourceDetails,
  revokeResourceApproval
} from '../actions'
import { getCleanResourceCardTitle } from '@/components/ResourceCard'

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  )
}

export interface PaperItem {
  id: string
  file_path: string
  file_type: string
  original_filename: string
  exam_year: number
  status: string
  download_count: number
  created_at: string
  unit?: string | null
  resource_format?: 'file' | 'gdrive' | 'youtube' | 'external_link' | null
  external_url?: string | null
  bundle_scope?: string | null
  channel_name?: string | null
  youtube_id?: string | null
  admin_note?: string | null
  subjects?: {
    id?: number
    name?: string
    code?: string
    semester?: number
    year?: number
  } | null
  exam_types?: {
    id?: number
    name?: string
  } | null
  users?: {
    id?: string
    name?: string
    username?: string
    email?: string
    cu_verified?: boolean
  } | null
}

interface PapersManagementClientProps {
  initialPapers: PaperItem[]
}

export type SectionType = 'regular_pyq' | 'study_material' | 'reappear'

export function getSectionMeta(examTypeName?: string | null): {
  section: SectionType
  label: string
  badgeClass: string
} {
  const name = (examTypeName || '').toLowerCase()
  if (
    name.includes('80/20') ||
    name.includes('reappear') ||
    name.includes('backlog') ||
    name.includes('passing plan')
  ) {
    return {
      section: 'reappear',
      label: 'Reappear Hub',
      badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30'
    }
  }
  if (
    name.includes('note') ||
    name.includes('syllabus') ||
    name.includes('reference') ||
    name.includes('assignment') ||
    name.includes('bank') ||
    name.includes('manual') ||
    name.includes('book')
  ) {
    return {
      section: 'study_material',
      label: 'Study Material',
      badgeClass: 'bg-blue-500/15 text-blue-300 border-blue-500/30'
    }
  }
  return {
    section: 'regular_pyq',
    label: 'Regular PYQ',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
  }
}

export function getFormatMeta(format?: string | null) {
  switch (format) {
    case 'youtube':
      return {
        label: 'YouTube',
        icon: YouTubeIcon,
        badgeClass: 'bg-red-500/15 text-red-300 border-red-500/30'
      }
    case 'gdrive':
      return {
        label: 'Google Drive',
        icon: FolderGit2,
        badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30'
      }
    default:
      return {
        label: 'File / PDF',
        icon: FileText,
        badgeClass: 'bg-zinc-700/40 text-zinc-300 border-zinc-600/40'
      }
  }
}

const SECTION_CATEGORIES: Record<SectionType, string[]> = {
  regular_pyq: ['MST1', 'MST2', 'EST'],
  study_material: [
    'Notes',
    'Syllabus',
    'Reference Book',
    'Assignment Solution',
    'Question Bank',
    'Lab Manual',
    'Handwritten Notes'
  ],
  reappear: [
    '80/20 High-Yield Notes',
    'Reappear Question Bank',
    'Syllabus & Passing Plan'
  ]
}

const COMMON_CHANNELS = [
  'Gate Smashers',
  'Neso Academy',
  'Knowledge Gate',
  'Abdul Bari',
  'Jenny\'s Lectures',
  'Bhagwan Singh Vishwakarma'
]

export default function PapersManagementClient({
  initialPapers
}: PapersManagementClientProps) {
  const [papers, setPapers] = useState<PaperItem[]>(initialPapers)
  const [searchQuery, setSearchQuery] = useState('')
  const [semFilter, setSemFilter] = useState<string>('ALL')
  const [sectionFilter, setSectionFilter] = useState<string>('ALL')
  const [formatFilter, setFormatFilter] = useState<string>('ALL')
  const [statusFilter, setStatusFilter] = useState<string>('ALL')
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  // Modal / Drawer state
  const [editingPaper, setEditingPaper] = useState<PaperItem | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editSubjectName, setEditSubjectName] = useState('')
  const [editSubjectCode, setEditSubjectCode] = useState('')
  const [editSection, setEditSection] = useState<SectionType>('regular_pyq')
  const [editExamType, setEditExamType] = useState('MST1')
  const [editExamYear, setEditExamYear] = useState<number>(2026)
  const [editSemester, setEditSemester] = useState<number>(1)
  const [editFormat, setEditFormat] = useState<'file' | 'gdrive' | 'youtube'>('file')
  const [editExternalUrl, setEditExternalUrl] = useState('')
  const [editChannelName, setEditChannelName] = useState('')
  const [editUnit, setEditUnit] = useState<string>('')
  const [editStatus, setEditStatus] = useState<string>('approved')
  const [editAdminNote, setEditAdminNote] = useState('')
  const [isSavingEdit, setIsSavingEdit] = useState(false)

  // Confirmation & Reason Modal state
  const [confirmDeletePaper, setConfirmDeletePaper] = useState<PaperItem | null>(null)
  const [isBulkDeleting, setIsBulkDeleting] = useState(false)
  const [actionLoading, setActionLoading] = useState(false)
  const [reasonModal, setReasonModal] = useState<{
    mode: 'revoke' | 'reject'
    paper: PaperItem
  } | null>(null)
  const [reasonInput, setReasonInput] = useState('')
  const [reasonError, setReasonError] = useState<string | null>(null)

  // Toast notification state
  const [toast, setToast] = useState<{
    id: number
    type: 'success' | 'error'
    message: string
  } | null>(null)

  const showToast = useCallback((type: 'success' | 'error', message: string) => {
    setToast({ id: Date.now(), type, message })
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 4500)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    if (!reasonModal) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !actionLoading) {
        setReasonModal(null)
        setReasonInput('')
        setReasonError(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [reasonModal, actionLoading])

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    semFilter !== 'ALL' ||
    sectionFilter !== 'ALL' ||
    formatFilter !== 'ALL' ||
    statusFilter !== 'ALL'

  const resetFilters = () => {
    setSearchQuery('')
    setSemFilter('ALL')
    setSectionFilter('ALL')
    setFormatFilter('ALL')
    setStatusFilter('ALL')
  }

  // Filtered dataset
  const filteredPapers = useMemo(() => {
    return papers.filter(p => {
      const term = searchQuery.toLowerCase().trim()
      const matchesSearch =
        !term ||
        p.original_filename?.toLowerCase().includes(term) ||
        p.subjects?.name?.toLowerCase().includes(term) ||
        p.subjects?.code?.toLowerCase().includes(term) ||
        p.users?.name?.toLowerCase().includes(term) ||
        p.users?.username?.toLowerCase().includes(term) ||
        p.channel_name?.toLowerCase().includes(term) ||
        String(p.exam_year || '').includes(term)

      const matchesSem = semFilter === 'ALL' || String(p.subjects?.semester) === semFilter
      const sectionInfo = getSectionMeta(p.exam_types?.name)
      const matchesSection = sectionFilter === 'ALL' || sectionInfo.section === sectionFilter

      const currentFormat = p.resource_format || 'file'
      const matchesFormat = formatFilter === 'ALL' || currentFormat === formatFilter

      const matchesStatus = statusFilter === 'ALL' || p.status?.toLowerCase() === statusFilter.toLowerCase()

      return matchesSearch && matchesSem && matchesSection && matchesFormat && matchesStatus
    })
  }, [papers, searchQuery, semFilter, sectionFilter, formatFilter, statusFilter])

  // Handlers
  const handleVerify = async (paperId: string) => {
    setActionLoading(true)
    const res = await approveResource(paperId)
    if (res.success) {
      setPapers(prev => prev.map(p => (p.id === paperId ? { ...p, status: 'approved' } : p)))
      showToast('success', 'Resource approved and published.')
    } else {
      showToast('error', res.error || 'Failed to approve resource.')
    }
    setActionLoading(false)
  }

  const openRevokeModal = (paper: PaperItem) => {
    setReasonInput('')
    setReasonError(null)
    setReasonModal({ mode: 'revoke', paper })
  }

  const openRejectModal = (paper: PaperItem) => {
    setReasonInput('')
    setReasonError(null)
    setReasonModal({ mode: 'reject', paper })
  }

  const handleConfirmReasonAction = async () => {
    if (!reasonModal) return
    const trimmedReason = reasonInput.trim()

    if (reasonModal.mode === 'reject' && !trimmedReason) {
      setReasonError('Please provide a reason for rejecting this submission.')
      return
    }

    setActionLoading(true)
    const paperId = reasonModal.paper.id

    if (reasonModal.mode === 'revoke') {
      const res = await revokeResourceApproval(paperId, trimmedReason || undefined)
      if (res.success) {
        setPapers(prev =>
          prev.map(p =>
            p.id === paperId
              ? { ...p, status: 'pending', admin_note: trimmedReason || 'Approval revoked by admin.' }
              : p
          )
        )
        if (editingPaper?.id === paperId) {
          setEditingPaper(null)
        }
        setReasonModal(null)
        setReasonInput('')
        showToast('success', 'Approval revoked. Resource moved back to pending.')
      } else {
        showToast('error', res.error || 'Failed to revoke approval.')
      }
    } else {
      const res = await rejectResource(paperId, trimmedReason)
      if (res.success) {
        setPapers(prev =>
          prev.map(p => (p.id === paperId ? { ...p, status: 'rejected', admin_note: trimmedReason } : p))
        )
        setReasonModal(null)
        setReasonInput('')
        showToast('success', 'Resource rejected.')
      } else {
        showToast('error', res.error || 'Failed to reject resource.')
      }
    }

    setActionLoading(false)
  }

  const handleArchive = async (paperId: string) => {
    setActionLoading(true)
    const res = await archiveResource(paperId)
    if (res.success) {
      setPapers(prev => prev.map(p => (p.id === paperId ? { ...p, status: 'archived' } : p)))
      showToast('success', 'Resource archived.')
    } else {
      showToast('error', res.error || 'Failed to archive resource.')
    }
    setActionLoading(false)
  }

  const handleDeleteConfirmed = async () => {
    if (!confirmDeletePaper) return
    setActionLoading(true)
    const res = await deleteResource(confirmDeletePaper.id, confirmDeletePaper.file_path)
    if (res.success) {
      setPapers(prev => prev.filter(p => p.id !== confirmDeletePaper.id))
      setSelectedIds(prev => prev.filter(id => id !== confirmDeletePaper.id))
      showToast('success', 'Resource deleted permanently.')
    } else {
      showToast('error', res.error || 'Failed to delete resource.')
    }
    setConfirmDeletePaper(null)
    setActionLoading(false)
  }

  // Bulk Actions
  const handleBulkVerify = async () => {
    if (selectedIds.length === 0) return
    setActionLoading(true)
    const count = selectedIds.length
    const res = await bulkApprovePapers(selectedIds)
    if (res.success) {
      setPapers(prev => prev.map(p => (selectedIds.includes(p.id) ? { ...p, status: 'approved' } : p)))
      setSelectedIds([])
      showToast('success', `${count} resource${count > 1 ? 's' : ''} approved.`)
    } else {
      showToast('error', res.error || 'Failed to approve selected resources.')
    }
    setActionLoading(false)
  }

  const handleBulkArchive = async () => {
    if (selectedIds.length === 0) return
    setActionLoading(true)
    const count = selectedIds.length
    const res = await bulkArchivePapers(selectedIds)
    if (res.success) {
      setPapers(prev => prev.map(p => (selectedIds.includes(p.id) ? { ...p, status: 'archived' } : p)))
      setSelectedIds([])
      showToast('success', `${count} resource${count > 1 ? 's' : ''} archived.`)
    } else {
      showToast('error', res.error || 'Failed to archive selected resources.')
    }
    setActionLoading(false)
  }

  const handleBulkDeleteConfirmed = async () => {
    if (selectedIds.length === 0) return
    setActionLoading(true)
    const count = selectedIds.length
    const res = await bulkDeletePapers(selectedIds)
    if (res.success) {
      setPapers(prev => prev.filter(p => !selectedIds.includes(p.id)))
      setSelectedIds([])
      showToast('success', `${count} resource${count > 1 ? 's' : ''} deleted permanently.`)
    } else {
      showToast('error', res.error || 'Failed to delete selected resources.')
    }
    setIsBulkDeleting(false)
    setActionLoading(false)
  }

  // Open Edit Drawer
  const openEditDrawer = (paper: PaperItem) => {
    setEditingPaper(paper)
    setEditTitle(paper.original_filename || '')
    setEditSubjectName(paper.subjects?.name || '')
    setEditSubjectCode(paper.subjects?.code || '')

    const sec = getSectionMeta(paper.exam_types?.name)
    setEditSection(sec.section)
    setEditExamType(paper.exam_types?.name || 'MST1')
    setEditExamYear(paper.exam_year || 2026)
    setEditSemester(paper.subjects?.semester || 1)

    const format = (paper.resource_format as 'file' | 'gdrive' | 'youtube') || 'file'
    setEditFormat(format)
    setEditExternalUrl(paper.external_url || '')
    setEditChannelName(paper.channel_name || '')
    setEditUnit(paper.unit || '')
    setEditStatus(paper.status || 'approved')
    setEditAdminNote(paper.admin_note || '')
  }

  const handleSaveEdit = async () => {
    if (!editingPaper) return
    setIsSavingEdit(true)

    const payload: Parameters<typeof updateResourceDetails>[0] = {
      id: editingPaper.id,
      title: editTitle,
      subject_name: editSubjectName,
      subject_code: editSubjectCode,
      exam_type: editExamType,
      exam_year: Number(editExamYear),
      semester: Number(editSemester),
      year: Math.ceil(Number(editSemester) / 2),
      unit: editUnit ? editUnit : null,
      status: editStatus as any,
      admin_note: editAdminNote ? editAdminNote : null
    }

    if (editFormat !== 'file') {
      payload.resource_format = editFormat
      if (editExternalUrl.trim()) payload.external_url = editExternalUrl.trim()
      if (editFormat === 'youtube' && editChannelName.trim()) {
        payload.channel_name = editChannelName.trim()
      }
    }

    const res = await updateResourceDetails(payload)

    if (res.success) {
      setPapers(prev =>
        prev.map(p =>
          p.id === editingPaper.id
            ? {
                ...p,
                original_filename: editTitle,
                exam_year: Number(editExamYear),
                status: editStatus,
                unit: editUnit || null,
                resource_format: editFormat,
                external_url: editFormat !== 'file' ? editExternalUrl : null,
                channel_name: editFormat === 'youtube' ? editChannelName : null,
                admin_note: editAdminNote || null,
                subjects: {
                  id: p.subjects?.id || 1,
                  name: editSubjectName,
                  code: editSubjectCode,
                  semester: Number(editSemester),
                  year: Math.ceil(Number(editSemester) / 2)
                },
                exam_types: {
                  id: p.exam_types?.id || 1,
                  name: editExamType
                }
              }
            : p
        )
      )
      setEditingPaper(null)
      showToast('success', 'Resource details updated.')
    } else {
      showToast('error', res.error || 'Failed to update resource.')
    }
    setIsSavingEdit(false)
  }

  // Columns definition
  const columns: Column<PaperItem>[] = [
    {
      key: 'subject',
      header: 'Resource & Subject',
      sortable: true,
      sortValue: p => (p.subjects?.name || getCleanResourceCardTitle(p)).toLowerCase(),
      render: p => {
        const sec = getSectionMeta(p.exam_types?.name)
        const fmt = getFormatMeta(p.resource_format)
        const FormatIcon = fmt.icon

        return (
          <div className="space-y-1 py-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${sec.badgeClass}`}
              >
                {sec.label}
              </span>
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium border flex items-center gap-1 ${fmt.badgeClass}`}
              >
                <FormatIcon className="w-3 h-3" />
                {fmt.label}
              </span>
              {p.unit && (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  {p.unit}
                </span>
              )}
            </div>

            <div className="font-bold text-prevu-text text-xs leading-snug">
              {getCleanResourceCardTitle(p)}
            </div>

            <div className="flex items-center gap-2 text-xs text-prevu-text-muted">
              <span className="font-semibold text-zinc-300">{p.subjects?.name || 'Subject'}</span>
              <span>•</span>
              <span className="font-mono text-emerald-400 font-medium">
                {p.subjects?.code || 'CSE'}
              </span>
            </div>
          </div>
        )
      }
    },
    {
      key: 'exam_type',
      header: 'Category / Format',
      sortable: true,
      sortValue: p => (p.exam_types?.name || '').toLowerCase(),
      render: p => (
        <div className="space-y-1">
          <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 block w-max">
            {p.exam_types?.name || 'MST'}
          </span>
          {p.channel_name && (
            <div className="text-xs text-red-400 font-medium truncate max-w-[140px] flex items-center gap-1">
              <YouTubeIcon className="w-3 h-3 shrink-0" />
              <span>{p.channel_name}</span>
            </div>
          )}
        </div>
      )
    },
    {
      key: 'semester',
      header: 'Sem & Year',
      sortable: true,
      sortValue: p => (p.subjects?.semester || 0) * 10000 + (p.exam_year || 0),
      render: p => (
        <span className="font-mono text-prevu-text-muted text-xs">
          Sem {p.subjects?.semester || 1} • {p.exam_year}
        </span>
      )
    },
    {
      key: 'uploaded_by',
      header: 'Uploaded By',
      render: p => (
        <div className="space-y-0.5">
          <span className="text-prevu-text text-xs truncate max-w-[120px] block font-medium">
            @{p.users?.username || p.users?.name || 'student'}
          </span>
          {p.users?.cu_verified ? (
            <span className="text-xs text-emerald-400 font-medium">✓ CU Verified</span>
          ) : (
            <span className="text-xs text-zinc-500">Unverified</span>
          )}
        </div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      sortValue: p => (p.status || '').toLowerCase(),
      render: p => (
        <div className="space-y-1">
          <StatusBadge status={p.status} />
          {p.admin_note && (
            <span
              className="text-xs text-zinc-400 block truncate max-w-[140px]"
              title={p.admin_note}
            >
              Note: {p.admin_note}
            </span>
          )}
        </div>
      )
    },
    {
      key: 'created_at',
      header: 'Date',
      sortable: true,
      sortValue: p => (p.created_at ? new Date(p.created_at).getTime() : 0),
      render: p => (
        <span className="font-mono text-prevu-text-muted text-xs">
          {p.created_at
            ? new Date(p.created_at).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })
            : '—'}
        </span>
      )
    },
    {
      key: 'actions',
      header: <span className="text-right block">Actions</span>,
      className: 'text-right',
      render: p => {
        const isExternal =
          (p.resource_format === 'youtube' || p.resource_format === 'gdrive') && p.external_url

        return (
          <div className="flex items-center justify-end gap-1">
            {/* Preview or External Link */}
            {isExternal ? (
              <Button
                size="sm"
                variant="ghost"
                className="h-9 w-9 sm:h-8 sm:w-8 p-0 text-prevu-text-muted hover:text-prevu-text hover:bg-prevu-surface-light rounded-lg"
                title={`Open Link (${p.resource_format})`}
                asChild
              >
                <a
                  href={p.external_url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open external link for ${getCleanResourceCardTitle(p)}`}
                >
                  <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
                </a>
              </Button>
            ) : (
              <Button
                size="sm"
                variant="ghost"
                className="h-9 w-9 sm:h-8 sm:w-8 p-0 text-prevu-text-muted hover:text-prevu-text hover:bg-prevu-surface-light rounded-lg"
                title="Preview File"
                asChild
              >
                <a
                  href={`/api/preview/${p.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Preview file for ${getCleanResourceCardTitle(p)}`}
                >
                  <Eye className="w-3.5 h-3.5" />
                </a>
              </Button>
            )}

            {/* Quick Edit Details */}
            <button
              type="button"
              onClick={() => openEditDrawer(p)}
              className="h-9 w-9 sm:h-8 sm:w-8 rounded-lg text-prevu-text-muted hover:text-emerald-300 hover:bg-emerald-500/10 flex items-center justify-center transition-colors"
              title="Edit Details & Re-route"
              aria-label={`Edit details for ${getCleanResourceCardTitle(p)}`}
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>

            {/* If approved: Move back to Pending (Mistaken Approval recovery) */}
            {p.status === 'approved' && (
              <button
                type="button"
                onClick={() => openRevokeModal(p)}
                disabled={actionLoading}
                className="h-9 w-9 sm:h-8 sm:w-8 rounded-lg text-prevu-text-muted hover:text-amber-400 hover:bg-amber-500/10 flex items-center justify-center transition-colors"
                title="Revoke approval & Move back to Pending"
                aria-label={`Revoke approval for ${getCleanResourceCardTitle(p)}`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Verify (if not approved) */}
            {p.status !== 'approved' && (
              <button
                type="button"
                onClick={() => handleVerify(p.id)}
                disabled={actionLoading}
                className="h-9 w-9 sm:h-8 sm:w-8 rounded-lg text-prevu-text-muted hover:text-emerald-400 hover:bg-emerald-500/10 flex items-center justify-center transition-colors"
                title="Approve / Publish"
                aria-label={`Approve and publish ${getCleanResourceCardTitle(p)}`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Reject (if pending) */}
            {p.status === 'pending' && (
              <button
                type="button"
                onClick={() => openRejectModal(p)}
                disabled={actionLoading}
                className="h-9 w-9 sm:h-8 sm:w-8 rounded-lg text-prevu-text-muted hover:text-amber-400 hover:bg-amber-500/10 flex items-center justify-center transition-colors"
                title="Reject Submission"
                aria-label={`Reject submission ${getCleanResourceCardTitle(p)}`}
              >
                <XCircle className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Archive */}
            {p.status !== 'archived' && (
              <button
                type="button"
                onClick={() => handleArchive(p.id)}
                disabled={actionLoading}
                className="h-9 w-9 sm:h-8 sm:w-8 rounded-lg text-prevu-text-muted hover:text-zinc-300 hover:bg-zinc-700/30 flex items-center justify-center transition-colors"
                title="Archive Resource"
                aria-label={`Archive ${getCleanResourceCardTitle(p)}`}
              >
                <Archive className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Delete */}
            <button
              type="button"
              onClick={() => setConfirmDeletePaper(p)}
              disabled={actionLoading}
              className="h-9 w-9 sm:h-8 sm:w-8 rounded-lg text-prevu-text-muted hover:text-red-400 hover:bg-red-500/10 flex items-center justify-center transition-colors"
              title="Delete Resource Permanently"
              aria-label={`Delete ${getCleanResourceCardTitle(p)} permanently`}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )
      }
    }
  ]

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-prevu-text tracking-tight flex flex-wrap items-center gap-2">
            <span>Academic Vault Repository</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              {hasActiveFilters
                ? `${filteredPapers.length} of ${papers.length} Resources`
                : `${papers.length} Resources`}
            </span>
          </h1>
          <p className="text-xs text-prevu-text-muted mt-1">
            Comprehensive repository manager for Regular PYQs, Study Material, Reappear Hub items,
            Cloud Drives, and YouTube lectures. Edit details, revoke mistaken approvals, and re-route
            submissions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={filteredPapers.length === 0}
            onClick={() =>
              exportRowsToCsv(
                `prevu-papers-${new Date().toISOString().slice(0, 10)}.csv`,
                [
                  { key: 'title', label: 'Title' },
                  { key: 'original_filename', label: 'Filename' },
                  { key: 'subject_name', label: 'Subject' },
                  { key: 'subject_code', label: 'Code' },
                  { key: 'semester', label: 'Semester' },
                  { key: 'exam_name', label: 'Pattern' },
                  { key: 'exam_year', label: 'Year' },
                  { key: 'status', label: 'Status' },
                  { key: 'download_count', label: 'Downloads' },
                ],
                filteredPapers.map((p: any) => ({
                  title: p.title || '',
                  original_filename: p.original_filename || '',
                  subject_name: p.subjects?.name || '',
                  subject_code: p.subjects?.code || '',
                  semester: p.semester || '',
                  exam_name: p.exam_name || '',
                  exam_year: p.exam_year || '',
                  status: p.status || '',
                  download_count: p.download_count ?? 0,
                }))
              )
            }
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl border border-white/[0.1] bg-black/50 hover:border-emerald-500/45 text-xs font-semibold text-zinc-200 hover:text-emerald-300 disabled:opacity-40 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
          <Button
            size="sm"
            variant="outline"
            className="h-9 px-3.5 text-xs font-semibold border-prevu-surface-light bg-prevu-bg/70 hover:bg-prevu-surface-light/60 text-prevu-text rounded-xl"
            asChild
          >
            <Link href="/admin/moderation">Moderation Queue</Link>
          </Button>
          <Button
            size="sm"
            className="h-9 px-4 text-xs font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl shadow-sm shadow-emerald-600/20"
            asChild
          >
            <Link href="/upload">+ Add Resource</Link>
          </Button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-prevu-surface/80 border border-prevu-surface-light shadow-xl space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-prevu-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              aria-label="Search resources"
              placeholder="Search by title, subject name, course code (e.g. 23CST), uploader, or channel..."
              className="w-full pl-10 pr-4 py-2 bg-prevu-bg/90 border border-prevu-surface-light rounded-xl text-xs text-prevu-text placeholder:text-prevu-text-muted/60 focus:outline-none focus:border-emerald-500/50"
            />
          </div>

          {/* Filter Selectors */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Section Filter */}
            <select
              value={sectionFilter}
              onChange={e => setSectionFilter(e.target.value)}
              aria-label="Filter by section"
              className="px-3 py-2 bg-prevu-bg/90 border border-prevu-surface-light rounded-xl text-xs text-prevu-text focus:outline-none focus:border-emerald-500/50 cursor-pointer font-medium"
            >
              <option value="ALL">All Sections</option>
              <option value="regular_pyq">Regular PYQs</option>
              <option value="study_material">Study Material & Notes</option>
              <option value="reappear">Reappear Hub</option>
            </select>

            {/* Format Filter */}
            <select
              value={formatFilter}
              onChange={e => setFormatFilter(e.target.value)}
              aria-label="Filter by format"
              className="px-3 py-2 bg-prevu-bg/90 border border-prevu-surface-light rounded-xl text-xs text-prevu-text focus:outline-none focus:border-emerald-500/50 cursor-pointer"
            >
              <option value="ALL">All Formats</option>
              <option value="file">File / PDF</option>
              <option value="gdrive">Google Drive</option>
              <option value="youtube">YouTube Lecture</option>
            </select>

            {/* Semester Filter */}
            <select
              value={semFilter}
              onChange={e => setSemFilter(e.target.value)}
              aria-label="Filter by semester"
              className="px-3 py-2 bg-prevu-bg/90 border border-prevu-surface-light rounded-xl text-xs text-prevu-text focus:outline-none focus:border-emerald-500/50 cursor-pointer"
            >
              <option value="ALL">All Semesters</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map(s => (
                <option key={s} value={String(s)}>
                  Semester {s}
                </option>
              ))}
            </select>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
              className="px-3 py-2 bg-prevu-bg/90 border border-prevu-surface-light rounded-xl text-xs text-prevu-text focus:outline-none focus:border-emerald-500/50 cursor-pointer"
            >
              <option value="ALL">All Statuses</option>
              <option value="pending">Pending Review</option>
              <option value="approved">Approved / Live</option>
              <option value="rejected">Rejected</option>
              <option value="archived">Archived</option>
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-emerald-300 bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 transition-colors flex items-center gap-1.5"
              >
                <X className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Primary Data Table */}
      <DataTable
        data={filteredPapers}
        columns={columns}
        keyExtractor={item => item.id}
        selectable={true}
        selectedIds={selectedIds}
        onSelectionChange={setSelectedIds}
        pageSize={15}
        emptyTitle="No resources found"
        emptyDescription="No resources match your search query or active filter settings."
        bulkActions={
          <div className="flex items-center gap-1.5">
            <Button
              size="sm"
              onClick={handleBulkVerify}
              disabled={actionLoading}
              className="h-7 px-2.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg flex items-center gap-1"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Verify Selected</span>
            </Button>

            <Button
              size="sm"
              onClick={handleBulkArchive}
              disabled={actionLoading}
              className="h-7 px-2.5 text-xs font-semibold bg-zinc-700 hover:bg-zinc-600 text-white rounded-lg flex items-center gap-1"
            >
              <Archive className="w-3.5 h-3.5" />
              <span>Archive Selected</span>
            </Button>

            <Button
              size="sm"
              onClick={() => setIsBulkDeleting(true)}
              disabled={actionLoading}
              className="h-7 px-2.5 text-xs font-semibold bg-red-600 hover:bg-red-500 text-white rounded-lg flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete</span>
            </Button>
          </div>
        }
      />

      {/* Comprehensive Edit & Direction Detail Drawer */}
      <DetailDrawer
        isOpen={!!editingPaper}
        title="Edit Resource & Route Direction"
        subtitle={`Resource ID: ${editingPaper?.id}`}
        onClose={() => setEditingPaper(null)}
        footer={
          <div className="flex flex-wrap items-center justify-between gap-2 w-full">
            <div>
              {editingPaper?.status === 'approved' && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => editingPaper && openRevokeModal(editingPaper)}
                  disabled={isSavingEdit || actionLoading}
                  className="border-amber-500/40 text-amber-300 hover:bg-amber-500/10 text-xs flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Move Back to Pending</span>
                </Button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setEditingPaper(null)}
                className="border-prevu-surface-light text-xs"
              >
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={handleSaveEdit}
                disabled={isSavingEdit}
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-4"
              >
                {isSavingEdit ? 'Saving...' : 'Save & Update Details'}
              </Button>
            </div>
          </div>
        }
      >
        <div className="space-y-5 text-xs">
          {/* Section Router (The Direction) */}
          <div
            role="group"
            aria-labelledby="edit-target-section-label"
            className="p-3.5 rounded-2xl bg-prevu-bg/90 border border-prevu-surface-light space-y-2"
          >
            <span
              id="edit-target-section-label"
              className="text-xs font-bold text-prevu-text uppercase tracking-wider flex items-center gap-1.5"
            >
              <Layers className="w-3.5 h-3.5 text-emerald-400" />
              <span>Target Section (Give Perfect Direction)</span>
            </span>
            <p className="text-xs text-prevu-text-muted">
              Choose the exact section where students can access this submission:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setEditSection('regular_pyq')
                  if (!SECTION_CATEGORIES.regular_pyq.includes(editExamType)) {
                    setEditExamType('MST1')
                  }
                }}
                className={`py-2 px-2.5 rounded-xl border text-left flex flex-col gap-1 transition-all ${
                  editSection === 'regular_pyq'
                    ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300 shadow-sm'
                    : 'bg-prevu-surface border-prevu-surface-light text-prevu-text-muted hover:border-zinc-500'
                }`}
              >
                <span className="font-bold text-xs flex items-center gap-1">
                  <GraduationCap className="w-3.5 h-3.5" /> Regular PYQ
                </span>
                <span className="text-[10px] text-zinc-400">Past MST/EST exam papers</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setEditSection('study_material')
                  if (!SECTION_CATEGORIES.study_material.includes(editExamType)) {
                    setEditExamType('Notes')
                  }
                }}
                className={`py-2 px-2.5 rounded-xl border text-left flex flex-col gap-1 transition-all ${
                  editSection === 'study_material'
                    ? 'bg-blue-500/15 border-blue-500 text-blue-300 shadow-sm'
                    : 'bg-prevu-surface border-prevu-surface-light text-prevu-text-muted hover:border-zinc-500'
                }`}
              >
                <span className="font-bold text-xs flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" /> Study Material
                </span>
                <span className="text-[10px] text-zinc-400">Notes, Books, Question Banks</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setEditSection('reappear')
                  if (!SECTION_CATEGORIES.reappear.includes(editExamType)) {
                    setEditExamType('80/20 High-Yield Notes')
                  }
                }}
                className={`py-2 px-2.5 rounded-xl border text-left flex flex-col gap-1 transition-all ${
                  editSection === 'reappear'
                    ? 'bg-amber-500/15 border-amber-500 text-amber-300 shadow-sm'
                    : 'bg-prevu-surface border-prevu-surface-light text-prevu-text-muted hover:border-zinc-500'
                }`}
              >
                <span className="font-bold text-xs flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Reappear Hub
                </span>
                <span className="text-[10px] text-zinc-400">High-yield backlog rescue</span>
              </button>
            </div>
          </div>

          {/* Title / Resource Name */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="edit-resource-title" className="block text-xs text-prevu-text-muted font-medium">
                Resource Title / Name
              </label>
              {editSubjectName?.trim() && (
                <button
                  type="button"
                  onClick={() => {
                    const partMatch = editTitle.match(/\s*(\(Part\s+\d+\s+of\s+\d+\))/i)
                    const partSuffix = partMatch ? ` ${partMatch[1]}` : ''
                    setEditTitle(`${editSubjectName.trim()}${partSuffix}`)
                  }}
                  className="text-[11px] font-semibold text-emerald-300 hover:text-emerald-200 px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 transition-colors"
                >
                  Match Subject Title
                </button>
              )}
            </div>
            <input
              id="edit-resource-title"
              type="text"
              value={editTitle}
              onChange={e => setEditTitle(e.target.value)}
              placeholder="e.g. MST1 Operating Systems Question Paper 2025"
              className="w-full px-3 py-2 bg-prevu-bg border border-prevu-surface-light rounded-xl text-prevu-text focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Exam Type / Category Selection */}
          <div className="space-y-1.5">
            <label htmlFor="edit-exam-type" className="block text-xs text-prevu-text-muted font-medium">
              Category / Exam Type
            </label>
            <div className="flex flex-wrap gap-1.5">
              {SECTION_CATEGORIES[editSection].map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setEditExamType(cat)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium border transition-colors ${
                    editExamType === cat
                      ? 'bg-emerald-600 text-white border-emerald-500'
                      : 'bg-prevu-bg border-prevu-surface-light text-prevu-text hover:border-zinc-500'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="pt-1">
              <input
                id="edit-exam-type"
                type="text"
                value={editExamType}
                onChange={e => setEditExamType(e.target.value)}
                placeholder="Or custom category name..."
                className="w-full px-3 py-1.5 bg-prevu-bg border border-prevu-surface-light rounded-xl text-xs text-prevu-text font-mono focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Format & Links */}
          <div
            role="group"
            aria-labelledby="edit-format-label"
            className="p-3.5 rounded-2xl bg-prevu-bg/90 border border-prevu-surface-light space-y-3"
          >
            <span id="edit-format-label" className="block text-xs font-bold text-prevu-text uppercase tracking-wider">
              Contribution Format
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'file', label: 'File Upload', icon: FileText },
                { id: 'gdrive', label: 'Google Drive', icon: FolderGit2 },
                { id: 'youtube', label: 'YouTube Video/Playlist', icon: YouTubeIcon }
              ].map(fmt => {
                const Icon = fmt.icon
                const active = editFormat === fmt.id
                return (
                  <button
                    key={fmt.id}
                    type="button"
                    onClick={() => setEditFormat(fmt.id as any)}
                    className={`flex-1 min-w-[120px] py-1.5 px-2.5 rounded-xl border text-xs flex items-center justify-center gap-1.5 transition-colors ${
                      active
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-semibold'
                        : 'bg-prevu-surface border-prevu-surface-light text-prevu-text-muted hover:text-prevu-text'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{fmt.label}</span>
                  </button>
                )
              })}
            </div>

            {editFormat !== 'file' && (
              <div className="space-y-1.5 pt-1">
                <label htmlFor="edit-external-url" className="block text-prevu-text-muted font-medium text-xs">
                  {editFormat === 'youtube' ? 'YouTube URL' : 'Cloud Drive Share Link'}
                </label>
                <input
                  id="edit-external-url"
                  type="url"
                  value={editExternalUrl}
                  onChange={e => setEditExternalUrl(e.target.value)}
                  placeholder={
                    editFormat === 'youtube'
                      ? 'https://www.youtube.com/watch?v=... or playlist?list=...'
                      : 'https://drive.google.com/drive/folders/...'
                  }
                  className="w-full px-3 py-2 bg-prevu-surface border border-prevu-surface-light rounded-xl text-prevu-text font-mono text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>
            )}

            {editFormat === 'youtube' && (
              <div className="space-y-1.5 pt-1">
                <label htmlFor="edit-channel-name" className="block text-prevu-text-muted font-medium text-xs">
                  Channel / Educator Name
                </label>
                <input
                  id="edit-channel-name"
                  type="text"
                  value={editChannelName}
                  onChange={e => setEditChannelName(e.target.value)}
                  placeholder="e.g. Gate Smashers, Neso Academy"
                  className="w-full px-3 py-2 bg-prevu-surface border border-prevu-surface-light rounded-xl text-prevu-text text-xs focus:outline-none focus:border-emerald-500"
                />
                <div className="flex flex-wrap gap-1 pt-1">
                  {COMMON_CHANNELS.map(ch => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => setEditChannelName(ch)}
                      className="px-2 py-0.5 rounded text-[11px] bg-prevu-surface border border-prevu-surface-light text-zinc-400 hover:text-zinc-200"
                    >
                      {ch}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Unit Coverage */}
          <div role="group" aria-labelledby="edit-unit-label">
            <span id="edit-unit-label" className="block text-xs text-prevu-text-muted font-medium mb-1.5">
              Unit Coverage (Optional)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {['', 'All Units', 'Unit 1', 'Unit 2', 'Unit 3', 'Unit 4', 'Unit 5'].map(u => (
                <button
                  key={u || 'none'}
                  type="button"
                  onClick={() => setEditUnit(u)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors border ${
                    editUnit === u
                      ? 'bg-emerald-600 text-white border-emerald-500'
                      : 'bg-prevu-bg border-prevu-surface-light text-prevu-text hover:border-zinc-500'
                  }`}
                >
                  {u || 'None / Not Applicable'}
                </button>
              ))}
            </div>
          </div>

          {/* Subject Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="edit-subject-name" className="block text-xs text-prevu-text-muted font-medium mb-1.5">
                Subject Name
              </label>
              <input
                id="edit-subject-name"
                type="text"
                value={editSubjectName}
                onChange={e => setEditSubjectName(e.target.value)}
                className="w-full px-3 py-2 bg-prevu-bg border border-prevu-surface-light rounded-xl text-prevu-text focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label htmlFor="edit-subject-code" className="block text-xs text-prevu-text-muted font-medium mb-1.5">
                Course Code
              </label>
              <input
                id="edit-subject-code"
                type="text"
                value={editSubjectCode}
                onChange={e => setEditSubjectCode(e.target.value)}
                placeholder="23CST-302"
                className="w-full px-3 py-2 bg-prevu-bg border border-prevu-surface-light rounded-xl text-prevu-text font-mono focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Semester & Exam Year */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="edit-semester" className="block text-xs text-prevu-text-muted font-medium mb-1.5">
                Semester
              </label>
              <select
                id="edit-semester"
                value={editSemester}
                onChange={e => setEditSemester(Number(e.target.value))}
                className="w-full px-3 py-2 bg-prevu-bg border border-prevu-surface-light rounded-xl text-prevu-text focus:outline-none focus:border-emerald-500"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map(s => (
                  <option key={s} value={s}>
                    Semester {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="edit-exam-year" className="block text-xs text-prevu-text-muted font-medium mb-1.5">
                Exam Year
              </label>
              <input
                id="edit-exam-year"
                type="number"
                value={editExamYear}
                onChange={e => setEditExamYear(Number(e.target.value))}
                className="w-full px-3 py-2 bg-prevu-bg border border-prevu-surface-light rounded-xl text-prevu-text font-mono focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Status & Feedback Note */}
          <div className="p-3.5 rounded-2xl bg-prevu-bg/90 border border-prevu-surface-light space-y-3">
            <div>
              <label htmlFor="edit-status" className="block text-xs font-bold text-prevu-text uppercase tracking-wider mb-1.5">
                Publication Status
              </label>
              <select
                id="edit-status"
                value={editStatus}
                onChange={e => setEditStatus(e.target.value)}
                className="w-full px-3 py-2 bg-prevu-surface border border-prevu-surface-light rounded-xl text-xs text-prevu-text font-semibold focus:outline-none focus:border-emerald-500"
              >
                <option value="approved">Approved & Live in Vault</option>
                <option value="pending">Pending Moderation Review</option>
                <option value="rejected">Rejected</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div>
              <label htmlFor="edit-admin-note" className="block text-prevu-text-muted font-medium text-xs mb-1">
                Admin Note / Audit Feedback
              </label>
              <input
                id="edit-admin-note"
                type="text"
                value={editAdminNote}
                onChange={e => setEditAdminNote(e.target.value)}
                placeholder="Reason or notes regarding this status change..."
                className="w-full px-3 py-2 bg-prevu-surface border border-prevu-surface-light rounded-xl text-xs text-prevu-text focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {editingPaper && editingPaper.file_path && (
            <div className="pt-2 space-y-2">
              <span className="font-semibold text-prevu-text block text-xs">File Reference</span>
              <div className="p-2.5 rounded-xl bg-prevu-bg border border-prevu-surface-light text-xs text-prevu-text-muted font-mono truncate">
                {editingPaper.file_path}
              </div>
            </div>
          )}
        </div>
      </DetailDrawer>

      {/* Delete Single Resource Confirmation */}
      <ConfirmDialog
        isOpen={!!confirmDeletePaper}
        title="Permanently Delete Resource?"
        description={`Are you sure you want to permanently delete "${
          confirmDeletePaper?.original_filename || confirmDeletePaper?.subjects?.name || 'this resource'
        }"? If it has a file stored in Supabase, the file will be removed. This action cannot be undone.`}
        confirmText="Delete Resource"
        variant="danger"
        isLoading={actionLoading}
        onConfirm={handleDeleteConfirmed}
        onCancel={() => setConfirmDeletePaper(null)}
      />

      {/* Bulk Delete Confirmation */}
      <ConfirmDialog
        isOpen={isBulkDeleting}
        title={`Permanently Delete ${selectedIds.length} Selected Resources?`}
        description={`This will permanently remove ${selectedIds.length} resource files and their database records from Prevu. This action cannot be reversed.`}
        confirmText="Confirm Bulk Deletion"
        variant="danger"
        isLoading={actionLoading}
        onConfirm={handleBulkDeleteConfirmed}
        onCancel={() => setIsBulkDeleting(false)}
      />

      {/* Revoke / Reject Reason Modal */}
      {reasonModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reason-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
            onClick={() => {
              if (!actionLoading) {
                setReasonModal(null)
                setReasonInput('')
                setReasonError(null)
              }
            }}
          />

          <div className="relative w-full max-w-md rounded-2xl bg-prevu-surface border border-prevu-surface-light shadow-2xl p-6 z-10 space-y-4">
            <button
              type="button"
              onClick={() => {
                setReasonModal(null)
                setReasonInput('')
                setReasonError(null)
              }}
              disabled={actionLoading}
              aria-label="Close modal"
              className="absolute top-4 right-4 p-1.5 rounded-lg text-prevu-text-muted hover:text-prevu-text hover:bg-prevu-surface-light/50 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1 pr-6">
              <h3 id="reason-modal-title" className="text-base font-bold text-prevu-text">
                {reasonModal.mode === 'revoke'
                  ? 'Revoke Approval & Return to Pending?'
                  : 'Reject Resource Submission'}
              </h3>
              <p className="text-xs text-prevu-text-muted">
                {reasonModal.mode === 'revoke'
                  ? `Return "${getCleanResourceCardTitle(reasonModal.paper)}" to the pending moderation queue.`
                  : `Provide a clear reason for rejecting "${getCleanResourceCardTitle(reasonModal.paper)}".`}
              </p>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="action-reason-input" className="block text-xs font-medium text-prevu-text-muted">
                {reasonModal.mode === 'revoke' ? 'Reason (Optional)' : 'Rejection Reason (Required)'}
              </label>
              <textarea
                id="action-reason-input"
                rows={3}
                value={reasonInput}
                onChange={e => {
                  setReasonInput(e.target.value)
                  if (reasonError) setReasonError(null)
                }}
                placeholder={
                  reasonModal.mode === 'revoke'
                    ? 'Optional note for moderation queue...'
                    : 'e.g. Blurry scan, duplicate upload, or wrong subject...'
                }
                className="w-full px-3 py-2 bg-prevu-bg border border-prevu-surface-light rounded-xl text-xs text-prevu-text placeholder:text-prevu-text-muted/60 focus:outline-none focus:border-emerald-500 resize-none"
              />
              {reasonError && (
                <p className="text-xs text-red-400 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{reasonError}</span>
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setReasonModal(null)
                  setReasonInput('')
                  setReasonError(null)
                }}
                disabled={actionLoading}
                className="text-xs h-9 px-4 rounded-xl border-prevu-surface-light text-prevu-text-muted hover:text-prevu-text"
              >
                Cancel
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={handleConfirmReasonAction}
                disabled={actionLoading}
                className={
                  reasonModal.mode === 'revoke'
                    ? 'text-xs h-9 px-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-black font-semibold'
                    : 'text-xs h-9 px-4 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold'
                }
              >
                {actionLoading
                  ? 'Processing...'
                  : reasonModal.mode === 'revoke'
                  ? 'Revoke Approval'
                  : 'Reject Submission'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 max-w-sm rounded-xl border px-4 py-3 shadow-2xl flex items-center gap-2.5 text-xs font-medium backdrop-blur-md ${
            toast.type === 'success'
              ? 'bg-emerald-950/90 border-emerald-500/40 text-emerald-200'
              : 'bg-red-950/90 border-red-500/40 text-red-200'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          )}
          <span className="flex-1">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="p-1 rounded-lg hover:bg-white/10 transition-colors shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  )
}
