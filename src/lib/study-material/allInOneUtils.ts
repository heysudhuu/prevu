export type CanonicalCategoryId =
  | 'pyq'
  | 'notes'
  | 'syllabus'
  | 'assignment'
  | 'lab'
  | 'question_bank'
  | 'book'
  | 'cheatsheet'
  | 'youtube'
  | 'gdrive'
  | 'reappear'
  | 'other'

export type ResourceFormatKind = 'pdf' | 'youtube' | 'gdrive' | 'other'

export type AllInOneGroupBy = 'semester' | 'category' | 'subject' | 'none'

export type AllInOneDisplayMode = 'cards' | 'table'

export type AllInOneSortBy =
  | 'semester_asc'
  | 'newest'
  | 'upvotes_desc'
  | 'downloads_desc'
  | 'exam_year_desc'
  | 'title_asc'

export interface AllInOneFilterState {
  year: number
  sem: number | 'ALL'
  category: CanonicalCategoryId | 'ALL'
  format: ResourceFormatKind | 'ALL'
  branch: number | 'ALL'
  subjectId: string | 'ALL'
  search: string
  sortBy: AllInOneSortBy
}

export interface CategoryMetadata {
  id: CanonicalCategoryId
  label: string
  shortLabel: string
  description: string
  badgeClass: string
}

export interface SortOptionMetadata {
  id: AllInOneSortBy
  label: string
}

export interface AllInOneStats {
  totalCount: number
  categoryCounts: Record<CanonicalCategoryId, number>
  semesterCounts: Record<number, number>
  yearCounts: Record<number, number>
  formatCounts: Record<ResourceFormatKind, number>
  uniqueSubjectCount: number
  activeSemesters: number
  activeSemesterNumbers: number[]
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export interface AllInOneResourceGroup<T = any> {
  key: string
  label: string
  sublabel: string
  items: T[]
  categoryBreakdown: Record<CanonicalCategoryId, number>
}

export const CANONICAL_CATEGORY_ORDER: readonly CanonicalCategoryId[] = [
  'pyq',
  'notes',
  'book',
  'syllabus',
  'assignment',
  'lab',
  'question_bank',
  'cheatsheet',
  'youtube',
  'gdrive',
  'reappear',
  'other',
]

export const CATEGORY_METADATA: Record<CanonicalCategoryId, CategoryMetadata> = {
  pyq: {
    id: 'pyq',
    label: 'Previous Year Papers',
    shortLabel: 'PYQs',
    description: 'MST1, MST2, EST & Sample Question Papers',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  },
  notes: {
    id: 'notes',
    label: 'Lecture Notes',
    shortLabel: 'Notes',
    description: 'Class notes, unit summaries & study guides',
    badgeClass: 'bg-teal-500/15 text-teal-300 border-teal-500/30',
  },
  book: {
    id: 'book',
    label: 'Reference Books',
    shortLabel: 'Books',
    description: 'Textbooks & standard author references',
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  },
  syllabus: {
    id: 'syllabus',
    label: 'Syllabus & Blueprints',
    shortLabel: 'Syllabus',
    description: 'Official course outlines & unit weightage',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  },
  assignment: {
    id: 'assignment',
    label: 'Assignments',
    shortLabel: 'Assignments',
    description: 'Solved assignments, tutorials & problem sets',
    badgeClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
  },
  lab: {
    id: 'lab',
    label: 'Lab Manuals',
    shortLabel: 'Lab Manuals',
    description: 'Practical files, lab experiments & viva prep',
    badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
  },
  question_bank: {
    id: 'question_bank',
    label: 'Question Banks',
    shortLabel: 'Q-Banks',
    description: 'Important questions & unit-wise practice banks',
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
  },
  cheatsheet: {
    id: 'cheatsheet',
    label: 'Cheatsheets & Formulas',
    shortLabel: 'Cheatsheets',
    description: 'Quick revision sheets & formula compendiums',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  },
  youtube: {
    id: 'youtube',
    label: 'YouTube Lectures',
    shortLabel: 'YouTube',
    description: 'Curated video playlists & topic crash courses',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  },
  gdrive: {
    id: 'gdrive',
    label: 'Google Drive Bundles',
    shortLabel: 'Drive',
    description: 'Shared folders, bulk archives & multi-unit drives',
    badgeClass: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  },
  reappear: {
    id: 'reappear',
    label: 'Reappear & Remedial',
    shortLabel: 'Reappear',
    description: 'Backlog rescue papers, high-yield notes & prep',
    badgeClass: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
  },
  other: {
    id: 'other',
    label: 'Other Academic Files',
    shortLabel: 'Other',
    description: 'Additional academic uploads & uncategorized resources',
    badgeClass: 'bg-zinc-500/15 text-zinc-300 border-zinc-500/30',
  },
}

export const ALL_IN_ONE_SORT_OPTIONS: readonly SortOptionMetadata[] = [
  { id: 'semester_asc', label: 'Semester 1 → 8' },
  { id: 'newest', label: 'Newest First' },
  { id: 'upvotes_desc', label: 'Most Upvoted' },
  { id: 'downloads_desc', label: 'Most Downloaded' },
  { id: 'exam_year_desc', label: 'Exam Year (Latest)' },
  { id: 'title_asc', label: 'Title A–Z' },
]

export const ALL_IN_ONE_GROUP_BY_OPTIONS: readonly { id: AllInOneGroupBy; label: string }[] = [
  { id: 'semester', label: 'Semester' },
  { id: 'category', label: 'Category' },
  { id: 'subject', label: 'Subject' },
  { id: 'none', label: 'Flat' },
]

export const ALL_IN_ONE_FORMAT_OPTIONS: readonly { id: ResourceFormatKind | 'ALL'; label: string }[] = [
  { id: 'ALL', label: 'All Formats' },
  { id: 'pdf', label: 'PDF & Docs' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'gdrive', label: 'Google Drive' },
  { id: 'other', label: 'Other' },
]

export const DEFAULT_ALL_IN_ONE_FILTER_STATE: AllInOneFilterState = {
  year: 0,
  sem: 'ALL',
  category: 'ALL',
  format: 'ALL',
  branch: 'ALL',
  subjectId: 'ALL',
  search: '',
  sortBy: 'semester_asc',
}

export function getCategoryMetadata(id: CanonicalCategoryId): CategoryMetadata {
  return CATEGORY_METADATA[id]
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getCleanResourceCardTitle(resource: any): string {
  const subjectName = (resource?.subjects?.name || resource?.subject_name || '').trim()
  const rawFile = (resource?.title || resource?.original_filename || '').trim()

  if (!rawFile) {
    return subjectName || 'Academic Resource'
  }

  const lower = rawFile.toLowerCase()

  // Detect camera photos, WhatsApp images, scanner outputs, doc hashes, and raw image extensions
  const isAutoGeneratedOrImageName =
    lower.includes('whatsapp') ||
    lower.includes('wa00') ||
    lower.includes('wa01') ||
    lower.includes('wa02') ||
    /^(img|image|screenshot|scan|cam|doc|dsc|pxl|photo|picture|upload)[-_0-9\s]/i.test(lower) ||
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}/i.test(lower) ||
    /\.(jpeg|jpg|png|webp|gif|bmp|heic)$/i.test(rawFile)

  if (isAutoGeneratedOrImageName && subjectName) {
    return subjectName
  }

  // Strip file extensions (including before "(Part X of Y)" suffixes) and clean underscores
  const partMatch = rawFile.match(/\s*(\(Part\s+\d+\s+of\s+\d+\))$/i)
  const partSuffix = partMatch ? ` ${partMatch[1]}` : ''
  const cleaned = rawFile
    .replace(/\.(pdf|docx?|pptx?|xlsx?|jpeg|jpg|png|webp)(\s*\(Part\s+\d+\s+of\s+\d+\))?$/i, '$2')
    .replace(/_/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  // If the stored filename is just a bare course code (e.g. "22SMT-348 (Part 2 of 3)"), use the Subject Name
  const baseWithoutPart = cleaned.replace(/\s*\(Part\s+\d+\s+of\s+\d+\)$/i, '').trim()
  const isBareCourseCode = /^[0-9]{2}[A-Z]{2,5}[-\s]?[0-9]{2,4}$/i.test(baseWithoutPart)
  if (isBareCourseCode && subjectName) {
    return `${subjectName}${partSuffix}`
  }

  return cleaned || subjectName || 'Academic Resource'
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getResourceExamTypeName(resource: any): string {
  const raw = Array.isArray(resource?.exam_types)
    ? resource.exam_types[0]?.name
    : resource?.exam_types?.name
  const trimmed = typeof raw === 'string' ? raw.trim() : ''
  return trimmed || 'Resource'
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getResourceFormat(resource: any): ResourceFormatKind {
  const formatHint = String(resource?.resource_format || '').toLowerCase().trim()
  const fileType = String(resource?.file_type || '').toLowerCase().trim()
  const filePath = String(resource?.external_url || resource?.file_path || '').toLowerCase().trim()

  if (
    formatHint === 'youtube' ||
    fileType === 'link/youtube' ||
    filePath.includes('youtube.com') ||
    filePath.includes('youtu.be')
  ) {
    return 'youtube'
  }

  if (
    formatHint === 'gdrive' ||
    fileType === 'link/gdrive' ||
    filePath.includes('drive.google.com')
  ) {
    return 'gdrive'
  }

  const isExplicitNonPdfExt = /\.(docx?|pptx?|xlsx?|zip|rar|7z|tar|gz|png|jpe?g|webp|gif|bmp|heic|txt|csv)$/i.test(
    filePath
  )
  const isInternalFile = Boolean(filePath) && !filePath.startsWith('http://') && !filePath.startsWith('https://') && !fileType.startsWith('link/')

  if (
    formatHint === 'pdf' ||
    fileType.includes('pdf') ||
    /\.pdf(\?.*)?$/i.test(filePath) ||
    (isInternalFile && !isExplicitNonPdfExt && (!fileType || fileType.includes('octet-stream')))
  ) {
    return 'pdf'
  }

  return 'other'
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getResourceSemester(resource: any): number {
  const raw = resource?.subjects?.semester
  const parsed = typeof raw === 'number' ? raw : Number(raw)
  if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 8) {
    return parsed
  }
  return 0
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getResourceYear(resource: any): number {
  const rawYear = resource?.subjects?.year
  const parsedYear = typeof rawYear === 'number' ? rawYear : Number(rawYear)
  if (Number.isInteger(parsedYear) && parsedYear >= 1 && parsedYear <= 4) {
    return parsedYear
  }

  const sem = getResourceSemester(resource)
  if (sem >= 1 && sem <= 8) {
    return Math.ceil(sem / 2)
  }

  return 0
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function classifyResourceCategory(resource: any): CanonicalCategoryId {
  const examTypeName = getResourceExamTypeName(resource)
  const normType = examTypeName.toLowerCase().replace(/[^a-z0-9]/g, '')
  const filePath = String(resource?.external_url || resource?.file_path || '').toLowerCase()
  const fileType = String(resource?.file_type || '').toLowerCase()
  const formatHint = String(resource?.resource_format || '').toLowerCase()

  // 1. YouTube
  if (
    formatHint === 'youtube' ||
    fileType === 'link/youtube' ||
    filePath.includes('youtube.com') ||
    filePath.includes('youtu.be') ||
    normType.includes('youtube')
  ) {
    return 'youtube'
  }

  // 2. Google Drive
  if (
    formatHint === 'gdrive' ||
    fileType === 'link/gdrive' ||
    filePath.includes('drive.google.com') ||
    normType.includes('drive')
  ) {
    return 'gdrive'
  }

  // 3. Reappear / Remedial
  if (normType.includes('reappear') || normType.includes('remedial')) {
    return 'reappear'
  }

  // 4. PYQ
  if (
    ['mst1', 'mst2', 'est', 'mst', 'samplepaper', 'pyq', 'questionpaper'].includes(normType) ||
    normType.includes('mst1') ||
    normType.includes('mst2') ||
    normType.startsWith('est') ||
    normType.includes('endsem') ||
    normType.includes('midsem') ||
    normType.includes('samplepaper') ||
    normType.includes('pyq')
  ) {
    return 'pyq'
  }

  // 5. Syllabus
  if (normType.includes('syllab')) {
    return 'syllabus'
  }

  // 6. Lab Manual
  if (normType.includes('lab')) {
    return 'lab'
  }

  // 7. Assignment
  if (normType.includes('assign')) {
    return 'assignment'
  }

  // 8. Question Bank
  if (normType.includes('question') || normType.includes('important')) {
    return 'question_bank'
  }

  // 9. Book / Reference
  if (normType.includes('book') || normType.includes('textbook') || normType.includes('reference')) {
    return 'book'
  }

  // 10. Cheatsheet / Formula
  if (normType.includes('cheat') || normType.includes('formula')) {
    return 'cheatsheet'
  }

  // 11. Notes / Study Material
  if (normType.includes('note') || normType.includes('studymaterial') || normType.includes('material')) {
    return 'notes'
  }

  // 12. Fallback catch-all
  return 'other'
}

export function normalizeInitialCategoryFilter(
  rawCategory?: string | string[] | null
): CanonicalCategoryId | 'ALL' {
  const candidate = Array.isArray(rawCategory) ? rawCategory[0] : rawCategory
  if (typeof candidate !== 'string') return 'ALL'
  const norm = candidate.trim().toLowerCase().replace(/[^a-z0-9]/g, '')
  if (!norm || norm === 'all' || norm === 'allmaterials' || norm === 'allresources') {
    return 'ALL'
  }

  if (norm === 'youtube' || norm.includes('youtube') || norm.includes('playlist')) return 'youtube'
  if (norm === 'gdrive' || norm === 'drive' || norm.includes('googledrive')) return 'gdrive'
  if (norm.includes('reappear') || norm.includes('remedial')) return 'reappear'
  if (
    norm === 'pyq' ||
    norm === 'pyqs' ||
    norm === 'mst1' ||
    norm === 'mst2' ||
    norm === 'est' ||
    norm === 'mst' ||
    norm.includes('samplepaper') ||
    norm.includes('questionpaper') ||
    norm.includes('previousyear')
  ) {
    return 'pyq'
  }
  if (norm.includes('syllab')) return 'syllabus'
  if (norm.includes('lab')) return 'lab'
  if (norm.includes('assign')) return 'assignment'
  if (norm.includes('questionbank') || norm === 'qbank' || norm.includes('important')) return 'question_bank'
  if (norm.includes('book') || norm.includes('textbook') || norm.includes('reference')) return 'book'
  if (norm.includes('cheat') || norm.includes('formula')) return 'cheatsheet'
  if (norm.includes('note') || norm.includes('studymaterial') || norm.includes('material')) return 'notes'
  if (norm === 'other') return 'other'

  return 'ALL'
}

export function createEmptyCategoryCounts(): Record<CanonicalCategoryId, number> {
  return {
    pyq: 0,
    notes: 0,
    syllabus: 0,
    assignment: 0,
    lab: 0,
    question_bank: 0,
    book: 0,
    cheatsheet: 0,
    youtube: 0,
    gdrive: 0,
    reappear: 0,
    other: 0,
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getResourceSubjectKey(resource: any): string {
  if (resource?.subjects?.id !== undefined && resource?.subjects?.id !== null) {
    return `id:${String(resource.subjects.id)}`
  }
  if (resource?.subject_id !== undefined && resource?.subject_id !== null && String(resource.subject_id).trim() !== '') {
    return `id:${String(resource.subject_id).trim()}`
  }
  const code = String(resource?.subjects?.code || '').trim().toUpperCase()
  if (code) {
    return `code:${code}`
  }
  const name = String(resource?.subjects?.name || '').trim().toLowerCase()
  if (name) {
    return `name:${name}`
  }
  return 'unassigned'
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function buildAllInOneStats(allResources: readonly any[]): AllInOneStats {
  const categoryCounts = createEmptyCategoryCounts()
  const semesterCounts: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0 }
  const yearCounts: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 }
  const formatCounts: Record<ResourceFormatKind, number> = { pdf: 0, youtube: 0, gdrive: 0, other: 0 }
  const subjectKeys = new Set<string>()

  for (const resource of allResources) {
    const category = classifyResourceCategory(resource)
    categoryCounts[category] += 1

    const sem = getResourceSemester(resource)
    semesterCounts[sem] = (semesterCounts[sem] || 0) + 1

    const yr = getResourceYear(resource)
    yearCounts[yr] = (yearCounts[yr] || 0) + 1

    const fmt = getResourceFormat(resource)
    formatCounts[fmt] += 1

    const subjectKey = getResourceSubjectKey(resource)
    if (subjectKey !== 'unassigned') {
      subjectKeys.add(subjectKey)
    }
  }

  const activeSemesterNumbers = [1, 2, 3, 4, 5, 6, 7, 8].filter(sem => semesterCounts[sem] > 0)

  return {
    totalCount: allResources.length,
    categoryCounts,
    semesterCounts,
    yearCounts,
    formatCounts,
    uniqueSubjectCount: subjectKeys.size,
    activeSemesters: activeSemesterNumbers.length,
    activeSemesterNumbers,
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getCreatedTimestamp(resource: any): number {
  if (!resource?.created_at) return 0
  const parsed = Date.parse(String(resource.created_at))
  return Number.isFinite(parsed) ? parsed : 0
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getNumericExamYear(resource: any): number {
  const raw = Number(resource?.exam_year)
  return Number.isFinite(raw) ? raw : 0
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getNumericDownloadCount(resource: any): number {
  const raw = Number(resource?.download_count)
  return Number.isFinite(raw) ? raw : 0
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getResourceIdString(resource: any): string {
  return String(resource?.id ?? '')
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function sortAllInOneResources<T = any>(
  resources: readonly T[],
  sortBy: AllInOneSortBy,
  upvoteCounts: Record<string, number> = {}
): T[] {
  const copy = [...resources]

  copy.sort((a, b) => {
    if (sortBy === 'semester_asc') {
      const semA = getResourceSemester(a)
      const semB = getResourceSemester(b)
      const orderA = semA === 0 ? 99 : semA
      const orderB = semB === 0 ? 99 : semB
      if (orderA !== orderB) return orderA - orderB
    } else if (sortBy === 'upvotes_desc') {
      const upA = upvoteCounts[getResourceIdString(a)] || 0
      const upB = upvoteCounts[getResourceIdString(b)] || 0
      if (upA !== upB) return upB - upA
    } else if (sortBy === 'downloads_desc') {
      const dlA = getNumericDownloadCount(a)
      const dlB = getNumericDownloadCount(b)
      if (dlA !== dlB) return dlB - dlA
    } else if (sortBy === 'exam_year_desc') {
      const eyA = getNumericExamYear(a)
      const eyB = getNumericExamYear(b)
      if (eyA !== eyB) return eyB - eyA
    } else if (sortBy === 'title_asc') {
      const titleA = getCleanResourceCardTitle(a)
      const titleB = getCleanResourceCardTitle(b)
      const cmp = titleA.localeCompare(titleB, undefined, { sensitivity: 'base' })
      if (cmp !== 0) return cmp
    }

    // Primary for 'newest' & deterministic tie-breakers across all sort modes
    const timeA = getCreatedTimestamp(a)
    const timeB = getCreatedTimestamp(b)
    if (timeA !== timeB) return timeB - timeA

    const titleCmp = getCleanResourceCardTitle(a).localeCompare(getCleanResourceCardTitle(b), undefined, {
      sensitivity: 'base',
    })
    if (titleCmp !== 0) return titleCmp

    return getResourceIdString(a).localeCompare(getResourceIdString(b))
  })

  return copy
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function filterAndSortAllInOneResources<T = any>(
  allResources: readonly T[],
  filterState: Partial<AllInOneFilterState> = {},
  upvoteCounts: Record<string, number> = {}
): T[] {
  const merged: AllInOneFilterState = {
    ...DEFAULT_ALL_IN_ONE_FILTER_STATE,
    ...filterState,
  }

  const rawSearch = Array.isArray(merged.search) ? merged.search[0] : merged.search
  const trimmedQuery = typeof rawSearch === 'string' ? rawSearch.trim().toLowerCase() : ''

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const filtered = allResources.filter((resource: any) => {
    if (merged.year !== 0 && getResourceYear(resource) !== merged.year) {
      return false
    }

    if (merged.sem !== 'ALL' && getResourceSemester(resource) !== merged.sem) {
      return false
    }

    if (merged.category !== 'ALL' && classifyResourceCategory(resource) !== merged.category) {
      return false
    }

    if (merged.format !== 'ALL' && getResourceFormat(resource) !== merged.format) {
      return false
    }

    if (merged.branch !== 'ALL') {
      const branchId = Number(resource?.subjects?.branch_id)
      if (!Number.isFinite(branchId) || branchId !== merged.branch) {
        return false
      }
    }

    if (merged.subjectId !== 'ALL' && getResourceSubjectKey(resource) !== merged.subjectId) {
      return false
    }

    if (trimmedQuery) {
      const fields = [
        resource?.subjects?.name,
        resource?.subjects?.code,
        resource?.original_filename,
        resource?.title,
        getCleanResourceCardTitle(resource),
        getResourceExamTypeName(resource),
        resource?.users?.username,
        resource?.users?.name,
        resource?.channel_name,
        resource?.exam_year !== undefined && resource?.exam_year !== null ? String(resource.exam_year) : '',
      ]

      const matched = fields.some(val => typeof val === 'string' && val.toLowerCase().includes(trimmedQuery))
      if (!matched) {
        return false
      }
    }

    return true
  })

  return sortAllInOneResources(filtered, merged.sortBy, upvoteCounts)
}

function buildCategoryBreakdown(items: readonly unknown[]): Record<CanonicalCategoryId, number> {
  const counts = createEmptyCategoryCounts()
  for (const item of items) {
    counts[classifyResourceCategory(item)] += 1
  }
  return counts
}

function getSemesterSublabel(sem: number): string {
  if (sem === 0) return 'Cross-semester & general material'
  const year = Math.ceil(sem / 2)
  const suffix = year === 1 ? '1st' : year === 2 ? '2nd' : year === 3 ? '3rd' : '4th'
  return `${suffix} Year`
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function groupResourcesBySemester<T = any>(resources: readonly T[]): AllInOneResourceGroup<T>[] {
  const buckets = new Map<number, T[]>()

  for (const item of resources) {
    const sem = getResourceSemester(item)
    const existing = buckets.get(sem)
    if (existing) {
      existing.push(item)
    } else {
      buckets.set(sem, [item])
    }
  }

  const orderedSemesters = [1, 2, 3, 4, 5, 6, 7, 8, 0]
  const groups: AllInOneResourceGroup<T>[] = []

  for (const sem of orderedSemesters) {
    const items = buckets.get(sem)
    if (!items || items.length === 0) continue

    groups.push({
      key: sem === 0 ? 'sem-0' : `sem-${sem}`,
      label: sem === 0 ? 'General & Unassigned' : `Semester ${sem}`,
      sublabel: getSemesterSublabel(sem),
      items,
      categoryBreakdown: buildCategoryBreakdown(items),
    })
  }

  return groups
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function groupResourcesByCategory<T = any>(resources: readonly T[]): AllInOneResourceGroup<T>[] {
  const buckets = new Map<CanonicalCategoryId, T[]>()

  for (const item of resources) {
    const category = classifyResourceCategory(item)
    const existing = buckets.get(category)
    if (existing) {
      existing.push(item)
    } else {
      buckets.set(category, [item])
    }
  }

  const groups: AllInOneResourceGroup<T>[] = []

  for (const categoryId of CANONICAL_CATEGORY_ORDER) {
    const items = buckets.get(categoryId)
    if (!items || items.length === 0) continue
    const meta = CATEGORY_METADATA[categoryId]

    groups.push({
      key: `cat-${categoryId}`,
      label: meta.label,
      sublabel: meta.description,
      items,
      categoryBreakdown: buildCategoryBreakdown(items),
    })
  }

  return groups
}

function fnv1aHex(input: string): string {
  let hash = 0x811c9dc5
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return (hash >>> 0).toString(16).padStart(8, '0')
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function groupResourcesBySubject<T = any>(resources: readonly T[]): AllInOneResourceGroup<T>[] {
  const buckets = new Map<
    string,
    {
      key: string
      label: string
      sublabel: string
      semester: number
      items: T[]
    }
  >()
  const usedKeys = new Set<string>()

  for (const item of resources) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const res = item as any
    const rawKey = getResourceSubjectKey(res)
    const existing = buckets.get(rawKey)
    if (existing) {
      existing.items.push(item)
      continue
    }

    const sem = getResourceSemester(res)
    const subjectName = String(res?.subjects?.name || res?.subject_name || '').trim()
    const subjectCode = String(res?.subjects?.code || '').trim()
    const label = subjectName || (subjectCode ? `Subject ${subjectCode}` : 'General & Unassigned Subject')
    const sublabelParts: string[] = []
    if (subjectCode) sublabelParts.push(subjectCode)
    sublabelParts.push(sem > 0 ? `Semester ${sem}` : 'General')

    const slug = rawKey.replace(/[^a-zA-Z0-9_-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '') || 'subject'
    let key = `sub-${slug}-${fnv1aHex(rawKey)}`
    while (usedKeys.has(key)) {
      key = `${key}-dup`
    }
    usedKeys.add(key)

    buckets.set(rawKey, {
      key,
      label,
      sublabel: sublabelParts.join(' · '),
      semester: sem === 0 ? 99 : sem,
      items: [item],
    })
  }

  const sortedEntries = Array.from(buckets.values()).sort((a, b) => {
    if (a.semester !== b.semester) return a.semester - b.semester
    const nameCmp = a.label.localeCompare(b.label, undefined, { sensitivity: 'base' })
    if (nameCmp !== 0) return nameCmp
    return a.key.localeCompare(b.key)
  })

  return sortedEntries.map(entry => ({
    key: entry.key,
    label: entry.label,
    sublabel: entry.sublabel,
    items: entry.items,
    categoryBreakdown: buildCategoryBreakdown(entry.items),
  }))
}
