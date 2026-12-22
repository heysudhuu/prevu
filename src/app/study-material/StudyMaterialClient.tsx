'use client'

import React, { useState, useMemo, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useDebouncedSearchTelemetry } from '@/lib/analytics/trackSearchClient'
import {
  BookMarked,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FileText,
  FolderOpen,
  LayoutGrid,
  List,
  Play,
  Search,
  Sparkles,
  Upload,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ResourceCard, getCleanResourceCardTitle } from '@/components/ResourceCard'
import PreviewButton from '@/components/PreviewButton'
import DownloadButtonWithProgress from '@/components/ui/DownloadButtonWithProgress'
import ExternalResourceButton from '@/components/ExternalResourceButton'
import { formatPrevuDownloadFilename } from '@/lib/utils/formatDownloadFilename'

type SectionTabId =
  | 'ALL'
  | 'PYQ'
  | 'NOTES'
  | 'BOOKS'
  | 'YOUTUBE'
  | 'GDRIVE'
  | 'MST1'
  | 'MST2'
  | 'EST'
  | 'REAPPEAR'
  | 'YT_PLAYLIST'
  | 'YT_LECTURE'
  | 'DRIVE_MEGA'
  | 'DRIVE_SUBJECT'
  | 'NOTE_LECTURE'
  | 'NOTE_ASSIGNMENT'
  | 'NOTE_LAB'
  | 'NOTE_SYLLABUS'
  | 'NOTE_QBANK'
  | 'BOOK_TEXTBOOK'
  | 'BOOK_REFERENCE'
  | 'CBT_MCQ'
  | 'CBT_QBANK'
type DisplayMode = 'grid' | 'list'

const ITEMS_PER_PAGE = 16

const YEAR_TABS = [
  { yr: 0, label: 'All Years' },
  { yr: 1, label: '1st Year' },
  { yr: 2, label: '2nd Year' },
  { yr: 3, label: '3rd Year' },
  { yr: 4, label: '4th Year' },
] as const

const SECTION_TABS: {
  id: SectionTabId
  label: string
  icon: React.ComponentType<{ className?: string }>
  activeClass: string
}[] = [
  {
    id: 'ALL',
    label: 'All',
    icon: Sparkles,
    activeClass: 'border-emerald-400 text-emerald-300 bg-emerald-500/10',
  },
  {
    id: 'PYQ',
    label: 'PYQ',
    icon: FileText,
    activeClass: 'border-cyan-400 text-cyan-300 bg-cyan-500/10',
  },
  {
    id: 'NOTES',
    label: 'NOTES',
    icon: BookOpen,
    activeClass: 'border-emerald-400 text-emerald-300 bg-emerald-500/10',
  },
  {
    id: 'BOOKS',
    label: 'BOOKS',
    icon: BookMarked,
    activeClass: 'border-amber-400 text-amber-300 bg-amber-500/10',
  },
  {
    id: 'YOUTUBE',
    label: 'YOUTUBE VIDEO',
    icon: Play,
    activeClass: 'border-red-400 text-red-300 bg-red-500/10',
  },
  {
    id: 'GDRIVE',
    label: 'GOOGLE DRIVE',
    icon: FolderOpen,
    activeClass: 'border-teal-400 text-teal-300 bg-teal-500/10',
  },
]

const PYQ_SECTION_TABS: {
  id: SectionTabId
  label: string
  icon: React.ComponentType<{ className?: string }>
  activeClass: string
}[] = [
  {
    id: 'ALL',
    label: 'All PYQ',
    icon: Sparkles,
    activeClass: 'border-emerald-400 text-emerald-300 bg-emerald-500/10',
  },
  {
    id: 'MST1',
    label: 'MST 1',
    icon: FileText,
    activeClass: 'border-cyan-400 text-cyan-300 bg-cyan-500/10',
  },
  {
    id: 'MST2',
    label: 'MST 2',
    icon: FileText,
    activeClass: 'border-sky-400 text-sky-300 bg-sky-500/10',
  },
  {
    id: 'EST',
    label: 'EST',
    icon: BookOpen,
    activeClass: 'border-emerald-400 text-emerald-300 bg-emerald-500/10',
  },
  {
    id: 'REAPPEAR',
    label: 'Reappear',
    icon: FileText,
    activeClass: 'border-amber-400 text-amber-300 bg-amber-500/10',
  },
]

const YOUTUBE_SECTION_TABS: {
  id: SectionTabId
  label: string
  icon: React.ComponentType<{ className?: string }>
  activeClass: string
}[] = [
  {
    id: 'ALL',
    label: 'All Videos',
    icon: Play,
    activeClass: 'border-red-400 text-red-300 bg-red-500/10',
  },
  {
    id: 'YT_PLAYLIST',
    label: 'Playlists',
    icon: Sparkles,
    activeClass: 'border-emerald-400 text-emerald-300 bg-emerald-500/10',
  },
  {
    id: 'YT_LECTURE',
    label: 'Lectures',
    icon: BookOpen,
    activeClass: 'border-cyan-400 text-cyan-300 bg-cyan-500/10',
  },
]

const GDRIVE_SECTION_TABS: {
  id: SectionTabId
  label: string
  icon: React.ComponentType<{ className?: string }>
  activeClass: string
}[] = [
  {
    id: 'ALL',
    label: 'All Drive',
    icon: FolderOpen,
    activeClass: 'border-emerald-400 text-emerald-300 bg-emerald-500/10',
  },
  {
    id: 'DRIVE_MEGA',
    label: 'Semester Mega',
    icon: Sparkles,
    activeClass: 'border-teal-400 text-teal-300 bg-teal-500/10',
  },
  {
    id: 'DRIVE_SUBJECT',
    label: 'Subject Bundles',
    icon: BookOpen,
    activeClass: 'border-cyan-400 text-cyan-300 bg-cyan-500/10',
  },
]

const NOTES_SECTION_TABS: {
  id: SectionTabId
  label: string
  icon: React.ComponentType<{ className?: string }>
  activeClass: string
}[] = [
  {
    id: 'ALL',
    label: 'All Notes',
    icon: BookOpen,
    activeClass: 'border-emerald-400 text-emerald-300 bg-emerald-500/10',
  },
  {
    id: 'NOTE_LECTURE',
    label: 'Lecture Notes',
    icon: FileText,
    activeClass: 'border-cyan-400 text-cyan-300 bg-cyan-500/10',
  },
  {
    id: 'NOTE_ASSIGNMENT',
    label: 'Assignments',
    icon: Sparkles,
    activeClass: 'border-amber-400 text-amber-300 bg-amber-500/10',
  },
  {
    id: 'NOTE_LAB',
    label: 'Lab Manuals',
    icon: FolderOpen,
    activeClass: 'border-teal-400 text-teal-300 bg-teal-500/10',
  },
  {
    id: 'NOTE_SYLLABUS',
    label: 'Syllabus & Cheatsheets',
    icon: FileText,
    activeClass: 'border-sky-400 text-sky-300 bg-sky-500/10',
  },
  {
    id: 'NOTE_QBANK',
    label: 'Question Banks',
    icon: BookMarked,
    activeClass: 'border-emerald-400 text-emerald-300 bg-emerald-500/10',
  },
]

const BOOKS_SECTION_TABS: {
  id: SectionTabId
  label: string
  icon: React.ComponentType<{ className?: string }>
  activeClass: string
}[] = [
  {
    id: 'ALL',
    label: 'All Books',
    icon: BookMarked,
    activeClass: 'border-amber-400 text-amber-300 bg-amber-500/10',
  },
  {
    id: 'BOOK_TEXTBOOK',
    label: 'Textbooks',
    icon: BookOpen,
    activeClass: 'border-emerald-400 text-emerald-300 bg-emerald-500/10',
  },
  {
    id: 'BOOK_REFERENCE',
    label: 'Reference Guides',
    icon: Sparkles,
    activeClass: 'border-cyan-400 text-cyan-300 bg-cyan-500/10',
  },
]

const CBT_NOTES_SECTION_TABS: {
  id: SectionTabId
  label: string
  icon: React.ComponentType<{ className?: string }>
  activeClass: string
}[] = [
  {
    id: 'ALL',
    label: 'All MCQ PDFs',
    icon: Sparkles,
    activeClass: 'border-cyan-400 text-cyan-300 bg-cyan-500/10',
  },
  {
    id: 'CBT_MCQ',
    label: 'MCQs',
    icon: FileText,
    activeClass: 'border-emerald-400 text-emerald-300 bg-emerald-500/10',
  },
  {
    id: 'CBT_QBANK',
    label: 'Question Banks',
    icon: BookOpen,
    activeClass: 'border-emerald-400 text-emerald-300 bg-emerald-500/10',
  },
]

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isYouTubeResource(item: any): boolean {
  return Boolean(
    item.resource_format === 'youtube' ||
      item.file_type === 'link/youtube' ||
      item.file_path?.includes('youtube.com') ||
      item.file_path?.includes('youtu.be') ||
      item.external_url?.includes('youtube.com') ||
      item.external_url?.includes('youtu.be')
  )
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isGDriveResource(item: any): boolean {
  return Boolean(
    item.resource_format === 'gdrive' ||
      item.file_type === 'link/gdrive' ||
      item.file_path?.includes('drive.google.com') ||
      item.external_url?.includes('drive.google.com')
  )
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getNormExamType(item: any): string {
  const rawType = Array.isArray(item.exam_types) ? item.exam_types[0]?.name : item.exam_types?.name
  return (rawType || '').toUpperCase().replace(/[\s_-]/g, '')
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isPyqResource(item: any): boolean {
  const norm = getNormExamType(item)
  return ['MST1', 'MST2', 'EST', 'PYQ', 'REAPPEAR', 'SAMPLEPAPER'].includes(norm) || norm.includes('PYQ')
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isBookResource(item: any): boolean {
  const rawType = Array.isArray(item.exam_types) ? item.exam_types[0]?.name : item.exam_types?.name
  const norm = (rawType || '').toLowerCase().replace(/[\s_-]/g, '')
  return norm.includes('book') || norm.includes('reference')
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isYouTubePlaylist(item: any): boolean {
  const url = item.external_url || item.file_path || ''
  return url.includes('list=')
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isDriveMegaResource(item: any): boolean {
  const norm = getNormExamType(item)
  return norm.includes('MEGA') || norm.includes('SEMESTER')
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isNoteCategoryResource(item: any): boolean {
  return !isPyqResource(item) && !isBookResource(item) && !isYouTubeResource(item) && !isGDriveResource(item)
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isCbtMcqNoteResource(item: any): boolean {
  if (isYouTubeResource(item) || isGDriveResource(item)) return false
  const fileName = (item.original_filename || '').toLowerCase()
  const subName = (item.subjects?.name || '').toLowerCase()
  const examNorm = getNormExamType(item)
  return (
    fileName.includes('mcq') ||
    fileName.includes('prevu') ||
    fileName.includes('cbt') ||
    subName.includes('mcq') ||
    examNorm.includes('QUESTION') ||
    examNorm.includes('MCQ') ||
    examNorm.includes('CBT')
  )
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function matchesSection(item: any, section: SectionTabId): boolean {
  if (section === 'ALL') return true
  if (section === 'CBT_MCQ') {
    const f = (item.original_filename || '').toLowerCase()
    return f.includes('mcq') || f.includes('prevu') || getNormExamType(item).includes('MCQ')
  }
  if (section === 'CBT_QBANK') {
    return getNormExamType(item).includes('QUESTION')
  }
  if (section === 'NOTE_LECTURE') {
    const n = getNormExamType(item)
    return n.includes('NOTE') || n.includes('STUDYMATERIAL')
  }
  if (section === 'NOTE_ASSIGNMENT') return getNormExamType(item).includes('ASSIGN')
  if (section === 'NOTE_LAB') return getNormExamType(item).includes('LAB')
  if (section === 'NOTE_SYLLABUS') {
    const n = getNormExamType(item)
    return n.includes('SYLLAB') || n.includes('CHEAT')
  }
  if (section === 'NOTE_QBANK') return getNormExamType(item).includes('QUESTION')
  if (section === 'BOOK_REFERENCE') return getNormExamType(item).includes('REFERENCE')
  if (section === 'BOOK_TEXTBOOK') return !getNormExamType(item).includes('REFERENCE')
  if (section === 'DRIVE_MEGA') return isDriveMegaResource(item)
  if (section === 'DRIVE_SUBJECT') return !isDriveMegaResource(item)
  if (section === 'YT_PLAYLIST') return isYouTubePlaylist(item)
  if (section === 'YT_LECTURE') return !isYouTubePlaylist(item)
  if (section === 'MST1') return getNormExamType(item) === 'MST1'
  if (section === 'MST2') return getNormExamType(item) === 'MST2'
  if (section === 'EST') return getNormExamType(item) === 'EST'
  if (section === 'REAPPEAR') {
    const norm = getNormExamType(item)
    return norm.includes('REAPPEAR') || norm.includes('SAMPLE')
  }
  if (section === 'YOUTUBE') return isYouTubeResource(item)
  if (section === 'GDRIVE') return isGDriveResource(item)
  if (section === 'PYQ') return isPyqResource(item)
  if (section === 'BOOKS') return isBookResource(item) && !isYouTubeResource(item) && !isGDriveResource(item)
  // NOTES: non-PYQ, non-Book study documents (excluding external links)
  return !isPyqResource(item) && !isBookResource(item) && !isYouTubeResource(item) && !isGDriveResource(item)
}

function mapInitialCategoryToSection(initialCategory?: string): SectionTabId {
  if (!initialCategory || initialCategory === 'ALL') return 'ALL'
  const norm = initialCategory.toLowerCase().replace(/[\s_-]/g, '')
  if (norm === 'pyq' || norm === 'mst1' || norm === 'mst2' || norm === 'est') return 'PYQ'
  if (norm.includes('book') || norm.includes('reference')) return 'BOOKS'
  if (norm === 'youtube' || norm === 'video') return 'YOUTUBE'
  if (norm === 'gdrive' || norm === 'drive') return 'GDRIVE'
  return 'NOTES'
}

interface StudyMaterialClientProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  initialMaterials: any[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  allResources: any[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  subjects: any[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  branches: any[]
  bookmarkIds: string[]
  userUpvotedIds?: string[]
  upvoteCounts?: Record<string, number>
  initialYear?: number
  initialSem?: number
  initialCategory?: string
  initialBranch?: number
  initialSearch?: string
  initialViewMode?: 'materials_only' | 'all_vault'
  mode?: 'all_in_one' | 'pyq_only' | 'youtube_only' | 'gdrive_only' | 'notes_only' | 'books_only' | 'cbt_notes'
}

export default function StudyMaterialClient({
  initialMaterials,
  allResources,
  bookmarkIds,
  userUpvotedIds = [],
  upvoteCounts = {},
  initialYear,
  initialCategory = 'ALL',
  initialSearch = '',
  mode = 'all_in_one',
}: StudyMaterialClientProps) {
  const isPyqOnly = mode === 'pyq_only'
  const isYoutubeOnly = mode === 'youtube_only'
  const isGDriveOnly = mode === 'gdrive_only'
  const isNotesOnly = mode === 'notes_only'
  const isBooksOnly = mode === 'books_only'
  const isCbtNotes = mode === 'cbt_notes'
  const rawSource = allResources && allResources.length > 0 ? allResources : initialMaterials
  const sourceResources = useMemo(() => {
    if (isPyqOnly) return rawSource.filter(item => isPyqResource(item))
    if (isYoutubeOnly) return rawSource.filter(item => isYouTubeResource(item))
    if (isGDriveOnly) return rawSource.filter(item => isGDriveResource(item))
    if (isNotesOnly) return rawSource.filter(item => isNoteCategoryResource(item))
    if (isBooksOnly) return rawSource.filter(item => isBookResource(item) && !isYouTubeResource(item) && !isGDriveResource(item))
    if (isCbtNotes) return rawSource.filter(item => isCbtMcqNoteResource(item))
    return rawSource
  }, [rawSource, isPyqOnly, isYoutubeOnly, isGDriveOnly, isNotesOnly, isBooksOnly, isCbtNotes])
  const activeSectionTabs = isPyqOnly
    ? PYQ_SECTION_TABS
    : isYoutubeOnly
      ? YOUTUBE_SECTION_TABS
      : isGDriveOnly
        ? GDRIVE_SECTION_TABS
        : isNotesOnly
          ? NOTES_SECTION_TABS
          : isBooksOnly
            ? BOOKS_SECTION_TABS
            : isCbtNotes
              ? CBT_NOTES_SECTION_TABS
              : SECTION_TABS

  const [selectedYear, setSelectedYear] = useState<number>(initialYear || 0)
  const [selectedSection, setSelectedSection] = useState<SectionTabId>(() =>
    mode === 'all_in_one' ? mapInitialCategoryToSection(initialCategory) : 'ALL'
  )
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch)
  const [displayMode, setDisplayMode] = useState<DisplayMode>('grid')
  const searchInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setSelectedYear(initialYear || 0)
    setSelectedSection(mode === 'all_in_one' ? mapInitialCategoryToSection(initialCategory) : 'ALL')
    setSearchQuery(initialSearch || '')
  }, [initialYear, initialCategory, initialSearch, mode])

  // Press '/' to focus the search bar
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault()
        searchInputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const bookmarkSet = useMemo(() => new Set(bookmarkIds.map(String)), [bookmarkIds])
  const upvotedSet = useMemo(() => new Set(userUpvotedIds.map(String)), [userUpvotedIds])

  // Count resources per year (respecting current search)
  const yearCounts = useMemo(() => {
    const counts: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 }
    const q = searchQuery.toLowerCase().trim()

    sourceResources.forEach(item => {
      if (q) {
        const subName = (item.subjects?.name || '').toLowerCase()
        const subCode = (item.subjects?.code || '').toLowerCase()
        const fileName = (item.original_filename || '').toLowerCase()
        const title = getCleanResourceCardTitle(item).toLowerCase()
        if (!subName.includes(q) && !subCode.includes(q) && !fileName.includes(q) && !title.includes(q)) {
          return
        }
      }

      const yr = item.subjects?.year || Math.ceil((item.subjects?.semester || 1) / 2)
      counts[0] = (counts[0] || 0) + 1
      if (yr >= 1 && yr <= 4) {
        counts[yr] = (counts[yr] || 0) + 1
      }
    })
    return counts
  }, [sourceResources, searchQuery])

  // Filter by search + year first so section tab counts stay accurate
  const yearAndSearchFiltered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim()
    return sourceResources.filter(item => {
      const subYear = item.subjects?.year || Math.ceil((item.subjects?.semester || 1) / 2)
      if (selectedYear !== 0 && subYear !== selectedYear) return false

      if (q) {
        const subName = (item.subjects?.name || '').toLowerCase()
        const subCode = (item.subjects?.code || '').toLowerCase()
        const fileName = (item.original_filename || '').toLowerCase()
        const title = getCleanResourceCardTitle(item).toLowerCase()
        const typeName = (item.exam_types?.name || '').toLowerCase()
        if (
          !subName.includes(q) &&
          !subCode.includes(q) &&
          !fileName.includes(q) &&
          !title.includes(q) &&
          !typeName.includes(q)
        ) {
          return false
        }
      }
      return true
    })
  }, [sourceResources, selectedYear, searchQuery])

  const sectionCounts = useMemo(() => {
    const counts: Record<SectionTabId, number> = {
      ALL: yearAndSearchFiltered.length,
      PYQ: 0,
      NOTES: 0,
      BOOKS: 0,
      YOUTUBE: 0,
      GDRIVE: 0,
      MST1: 0,
      MST2: 0,
      EST: 0,
      REAPPEAR: 0,
      YT_PLAYLIST: 0,
      YT_LECTURE: 0,
      DRIVE_MEGA: 0,
      DRIVE_SUBJECT: 0,
      NOTE_LECTURE: 0,
      NOTE_ASSIGNMENT: 0,
      NOTE_LAB: 0,
      NOTE_SYLLABUS: 0,
      NOTE_QBANK: 0,
      BOOK_TEXTBOOK: 0,
      BOOK_REFERENCE: 0,
      CBT_MCQ: 0,
      CBT_QBANK: 0,
    }
    yearAndSearchFiltered.forEach(item => {
      if (isPyqOnly) {
        if (matchesSection(item, 'MST1')) counts.MST1 += 1
        if (matchesSection(item, 'MST2')) counts.MST2 += 1
        if (matchesSection(item, 'EST')) counts.EST += 1
        if (matchesSection(item, 'REAPPEAR')) counts.REAPPEAR += 1
      } else if (isYoutubeOnly) {
        if (matchesSection(item, 'YT_PLAYLIST')) counts.YT_PLAYLIST += 1
        if (matchesSection(item, 'YT_LECTURE')) counts.YT_LECTURE += 1
      } else if (isGDriveOnly) {
        if (matchesSection(item, 'DRIVE_MEGA')) counts.DRIVE_MEGA += 1
        if (matchesSection(item, 'DRIVE_SUBJECT')) counts.DRIVE_SUBJECT += 1
      } else if (isNotesOnly) {
        if (matchesSection(item, 'NOTE_LECTURE')) counts.NOTE_LECTURE += 1
        if (matchesSection(item, 'NOTE_ASSIGNMENT')) counts.NOTE_ASSIGNMENT += 1
        if (matchesSection(item, 'NOTE_LAB')) counts.NOTE_LAB += 1
        if (matchesSection(item, 'NOTE_SYLLABUS')) counts.NOTE_SYLLABUS += 1
        if (matchesSection(item, 'NOTE_QBANK')) counts.NOTE_QBANK += 1
      } else if (isBooksOnly) {
        if (matchesSection(item, 'BOOK_TEXTBOOK')) counts.BOOK_TEXTBOOK += 1
        if (matchesSection(item, 'BOOK_REFERENCE')) counts.BOOK_REFERENCE += 1
      } else if (isCbtNotes) {
        if (matchesSection(item, 'CBT_MCQ')) counts.CBT_MCQ += 1
        if (matchesSection(item, 'CBT_QBANK')) counts.CBT_QBANK += 1
      } else {
        if (matchesSection(item, 'PYQ')) counts.PYQ += 1
        if (matchesSection(item, 'NOTES')) counts.NOTES += 1
        if (matchesSection(item, 'BOOKS')) counts.BOOKS += 1
        if (matchesSection(item, 'YOUTUBE')) counts.YOUTUBE += 1
        if (matchesSection(item, 'GDRIVE')) counts.GDRIVE += 1
      }
    })
    return counts
  }, [yearAndSearchFiltered, isPyqOnly, isYoutubeOnly, isGDriveOnly, isNotesOnly, isBooksOnly, isCbtNotes])

  const filteredResources = useMemo(
    () => yearAndSearchFiltered.filter(item => matchesSection(item, selectedSection)),
    [yearAndSearchFiltered, selectedSection]
  )

  const [currentPage, setCurrentPage] = useState(1)

  // Reset to page 1 whenever filters or search change
  useEffect(() => {
    setCurrentPage(1)
  }, [selectedYear, selectedSection, searchQuery])

  const totalPages = Math.max(1, Math.ceil(filteredResources.length / ITEMS_PER_PAGE))
  const safePage = Math.min(currentPage, totalPages)

  const paginatedResources = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE
    return filteredResources.slice(start, start + ITEMS_PER_PAGE)
  }, [filteredResources, safePage])

  const pageNumbers = useMemo(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }
    const pages: (number | 'ellipsis')[] = [1]
    if (safePage > 3) pages.push('ellipsis')
    const start = Math.max(2, safePage - 1)
    const end = Math.min(totalPages - 1, safePage + 1)
    for (let p = start; p <= end; p++) pages.push(p)
    if (safePage < totalPages - 2) pages.push('ellipsis')
    pages.push(totalPages)
    return pages
  }, [totalPages, safePage])

  const goToPage = (page: number) => {
    const next = Math.max(1, Math.min(totalPages, page))
    setCurrentPage(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useDebouncedSearchTelemetry(searchQuery, filteredResources.length)

  const hasActiveFilters = selectedYear !== 0 || selectedSection !== 'ALL' || searchQuery.trim().length > 0

  const handleResetFilters = () => {
    setSelectedYear(0)
    setSelectedSection('ALL')
    setSearchQuery('')
  }

  return (
    <div className="min-h-screen bg-prevu-bg pb-28 text-prevu-text">
      {/* ============================================================ */}
      {/* 1. COMPACT STICKY HEADER: ALL IN ONE + SEARCH + YEAR + SECTIONS */}
      {/* ============================================================ */}
      <section className="sticky top-16 z-30 border-b border-prevu-surface-light bg-prevu-bg/92 backdrop-blur-xl shadow-sm shadow-black/20">
        <div className="container mx-auto px-4 max-w-7xl pt-4 pb-3 space-y-3">
          {/* Title Row */}
          <div className="flex items-center justify-between gap-3">
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
              {isPyqOnly ? (
                <>
                  ALL <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">PYQs</span>
                </>
              ) : isYoutubeOnly ? (
                <>
                  YOUTUBE <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-400">PLAYLISTS</span>
                </>
              ) : isGDriveOnly ? (
                <>
                  GOOGLE <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">DRIVE</span>
                </>
              ) : isNotesOnly ? (
                <>
                  NOTES &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">ASSIGNMENTS</span>
                </>
              ) : isBooksOnly ? (
                <>
                  REFERENCE <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">BOOKS</span>
                </>
              ) : isCbtNotes ? (
                <>
                  CBT MCQ <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">NOTES</span>
                </>
              ) : (
                <>
                  ALL IN <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">ONE</span>
                </>
              )}
            </h1>
            <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-prevu-surface border border-prevu-surface-light text-prevu-text-muted">
              {filteredResources.length} results
            </span>
          </div>

          {/* Search Bar */}
          <div className="relative group">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-prevu-text-muted group-focus-within:text-emerald-400 transition-colors" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by subject name, course code (e.g. 21CS201), or topic..."
              className="w-full h-11 pl-10 pr-16 bg-prevu-surface/90 border border-prevu-surface-light hover:border-emerald-500/40 focus:border-emerald-400 rounded-xl text-sm text-prevu-text placeholder:text-prevu-text-muted/60 focus:outline-none transition-all shadow-sm"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-prevu-text-muted hover:text-white p-1 rounded-md cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-prevu-text-muted bg-prevu-bg border border-prevu-surface-light rounded absolute right-3 top-1/2 -translate-y-1/2">
                /
              </kbd>
            )}
          </div>

          {/* Year-wise Divided Part */}
          <div className="flex flex-wrap items-center gap-1.5">
            {YEAR_TABS.map(tab => {
              const isActive = selectedYear === tab.yr
              const count = yearCounts[tab.yr] || 0
              return (
                <button
                  key={tab.yr}
                  type="button"
                  onClick={() => setSelectedYear(tab.yr)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-emerald-500 text-black font-bold shadow-sm shadow-emerald-500/25'
                      : 'bg-prevu-surface/80 hover:bg-prevu-surface-light text-prevu-text-muted hover:text-white border border-prevu-surface-light'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${
                      isActive ? 'bg-black/20 text-black font-bold' : 'bg-prevu-bg text-prevu-text-muted'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Section Tabs: All, PYQ, NOTES, YOUTUBE VIDEO, GOOGLE DRIVE + Layout Toggle */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {activeSectionTabs.map(sec => {
                const Icon = sec.icon
                const isActive = selectedSection === sec.id
                const count = sectionCounts[sec.id] || 0
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setSelectedSection(sec.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? sec.activeClass
                        : 'border-transparent bg-prevu-surface/50 hover:bg-prevu-surface text-prevu-text-muted hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{sec.label}</span>
                    <span className="text-[10px] font-mono opacity-75">{count}</span>
                  </button>
                )
              })}
            </div>

            {/* Compact Grid / List Toggle */}
            <div className="hidden sm:flex items-center gap-1 bg-prevu-surface p-0.5 rounded-lg border border-prevu-surface-light shrink-0">
              <button
                type="button"
                onClick={() => setDisplayMode('grid')}
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  displayMode === 'grid'
                    ? 'bg-prevu-surface-light text-white'
                    : 'text-prevu-text-muted hover:text-white'
                }`}
                title="Compact Grid"
                aria-label="Compact Grid"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setDisplayMode('list')}
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  displayMode === 'list'
                    ? 'bg-prevu-surface-light text-white'
                    : 'text-prevu-text-muted hover:text-white'
                }`}
                title="Compact List"
                aria-label="Compact List"
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. COMPACT RESULTS AREA                                      */}
      {/* ============================================================ */}
      <section className="container mx-auto px-4 max-w-7xl mt-4">
        {filteredResources.length > 0 ? (
          <>
            {displayMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
                {paginatedResources.map(resource => (
                  <ResourceCard
                    key={resource.id}
                    resource={resource}
                    compact
                    isBookmarked={bookmarkSet.has(String(resource.id))}
                    initialUpvoted={upvotedSet.has(String(resource.id))}
                    upvoteCount={upvoteCounts[resource.id] || 0}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-prevu-surface/70 border border-prevu-surface-light rounded-xl divide-y divide-prevu-surface-light overflow-hidden">
                {paginatedResources.map(resource => {
                const isYT = isYouTubeResource(resource)
                const isDrive = isGDriveResource(resource)
                const externalUrl =
                  resource.external_url || (resource.file_path?.startsWith('http') ? resource.file_path : null)
                const examName = resource.exam_types?.name || 'Resource'
                const title = getCleanResourceCardTitle(resource)

                return (
                  <div
                    key={resource.id}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 hover:bg-prevu-surface-light/40 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <Badge variant="stamp" className="text-[10px] px-1.5 py-0 shrink-0">
                        {examName}
                      </Badge>
                      <div className="min-w-0 flex-1">
                        {externalUrl ? (
                          <a
                            href={externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs sm:text-sm font-semibold text-white hover:text-emerald-300 truncate block"
                          >
                            {title}
                          </a>
                        ) : (
                          <Link
                            href={`/paper/${resource.id}`}
                            className="text-xs sm:text-sm font-semibold text-white hover:text-emerald-300 truncate block"
                          >
                            {title}
                          </Link>
                        )}
                        <div className="flex items-center gap-2 text-[10px] font-mono text-prevu-text-muted">
                          <span className="text-prevu-accent font-semibold">{resource.subjects?.code || 'CSE'}</span>
                          <span>·</span>
                          <span>Sem {resource.subjects?.semester || 1}</span>
                          {resource.exam_year && (
                            <>
                              <span>·</span>
                              <span>{resource.exam_year}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {isDrive && externalUrl ? (
                        <ExternalResourceButton resource={resource} type="gdrive" url={externalUrl} compact />
                      ) : isYT && externalUrl ? (
                        <ExternalResourceButton resource={resource} type="youtube" url={externalUrl} compact />
                      ) : (
                        <>
                          <PreviewButton
                            resource={resource}
                            variant="secondary"
                            label="Preview"
                            className="h-7 px-2.5 text-[11px] font-semibold border border-prevu-surface-light"
                          />
                          <DownloadButtonWithProgress
                            resourceId={resource.id}
                            fileName={formatPrevuDownloadFilename({
                              subjectName: resource.subjects?.name || resource.subject_name,
                              originalFilename: resource.original_filename,
                              filePath: resource.file_path,
                              fallbackId: resource.id,
                            })}
                            variant="outline"
                            size="sm"
                            className="h-7 px-2.5 text-[11px] border-prevu-surface-light font-semibold"
                          />
                        </>
                      )}
                    </div>
                  </div>
                )
              })}
              </div>
            )}

            {/* Pagination Bar (16 per page) */}
            {totalPages > 1 && (
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-prevu-surface-light/60">
                <p className="text-xs font-mono text-prevu-text-muted">
                  Showing{' '}
                  <span className="text-white font-semibold">
                    {(safePage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(safePage * ITEMS_PER_PAGE, filteredResources.length)}
                  </span>{' '}
                  of <span className="text-white font-semibold">{filteredResources.length}</span>
                </p>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => goToPage(safePage - 1)}
                    disabled={safePage <= 1}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-prevu-surface border border-prevu-surface-light text-prevu-text-muted hover:text-white hover:border-emerald-500/40 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Previous</span>
                  </button>

                  <div className="flex items-center gap-1">
                    {pageNumbers.map((p, idx) =>
                      p === 'ellipsis' ? (
                        <span key={`e-${idx}`} className="px-1.5 text-xs text-prevu-text-muted">
                          …
                        </span>
                      ) : (
                        <button
                          key={p}
                          type="button"
                          onClick={() => goToPage(p)}
                          className={`min-w-[30px] h-8 px-2 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
                            p === safePage
                              ? 'bg-emerald-500 text-black font-bold'
                              : 'bg-prevu-surface border border-prevu-surface-light text-prevu-text-muted hover:text-white hover:border-emerald-500/40'
                          }`}
                        >
                          {p}
                        </button>
                      )
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => goToPage(safePage + 1)}
                    disabled={safePage >= totalPages}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-prevu-surface border border-prevu-surface-light text-prevu-text-muted hover:text-white hover:border-emerald-500/40 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="bg-prevu-surface/60 border border-prevu-surface-light rounded-2xl p-8 text-center max-w-lg mx-auto space-y-4 mt-6">
            <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center justify-center mx-auto text-emerald-400">
              <BookOpen className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white">No matching resources</h3>
              <p className="text-xs text-prevu-text-muted">
                Try clearing your search or switching year/section tabs.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2.5">
              {hasActiveFilters && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleResetFilters}
                  className="border-prevu-surface-light text-xs"
                >
                  Reset Filters
                </Button>
              )}
              <Button asChild size="sm" className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold">
                <Link href="/upload?category=study-material">
                  <Upload className="w-3.5 h-3.5 mr-1.5" />
                  Upload Material
                </Link>
              </Button>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
