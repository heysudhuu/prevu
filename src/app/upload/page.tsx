'use client'

import { useState, useEffect, useRef, useCallback, Suspense } from 'react'
import SnowCap from '@/components/ui/kinetic/SnowCap'
import { useSearchParams } from 'next/navigation'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { getFormDataOptions, checkHashExists, uploadResource, prepareDirectUpload, completeDirectUpload, uploadExternalLinkResource } from './actions'
import { createClient } from '@/utils/supabase/client'
import { generateResourceThumbnailBlob } from '@/lib/pdf/browserThumbnail'
import { 
  Upload, AlertCircle, Sparkles, BookOpen, Layers, Eye, FileText, 
  CheckCircle2, CloudUpload, Clipboard, Loader2, ShieldCheck, Check, 
  Wand2, AlertTriangle, Sparkle, Calendar, ShieldAlert,
  Link as LinkIcon, ExternalLink, FolderOpen, Play, Video
} from 'lucide-react'
import UploadCelebrationMascot from '@/components/animations/UploadCelebrationMascot'
import FigmaDropdown, { FigmaDropdownOption } from '@/components/ui/FigmaDropdown'
import { analyzeImageQuality, autoEnhanceDocumentScan, type QualityAnalysisResult } from '@/lib/scanner/scanQuality'
import { detectMetadataFromFile, type DetectedMetadata } from '@/lib/scanner/autoDetect'
import { parseGDriveUrl, parseYouTubeUrl, type ParsedYouTubeUrl, type ParsedGDriveUrl } from '@/lib/links/urlParsers'
import { auth } from '@/lib/firebase/client'
import { refreshAuthCookie } from '@/app/login/actions'

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  )
}

type Subject = { id: number, name: string, code: string, year: number, semester: number, branch_id: number }

const STUDY_MATERIAL_TYPES = [
  { value: 'Notes', label: 'Lecture & Handwritten Notes', icon: '📝' },
  { value: 'Syllabus', label: 'Syllabus & Course Blueprint', icon: '📑' },
  { value: 'Assignment', label: 'Assignment & Solutions', icon: '📋' },
  { value: 'Lab Manual', label: 'Lab Manual & Practical Guide', icon: '🔬' },
  { value: 'Question Bank', label: 'Question Bank & Important Questions', icon: '❓' },
  { value: 'Book', label: 'Reference Book / Textbook PDF', icon: '📚' },
  { value: 'Cheatsheet', label: 'Formula Sheet & Quick Cheatsheet', icon: '⚡' },
  { value: 'Study Material', label: 'General Study Material / Slides', icon: '💡' },
]

const EXAM_TYPE_OPTIONS: FigmaDropdownOption[] = [
  { 
    value: 'MST1', 
    label: 'MST 1 (Mid Semester 1)', 
    subtitle: 'Units 1 & 2 · 20 Marks', 
    icon: '📑',
    badge: 'Mid Term' 
  },
  { 
    value: 'MST2', 
    label: 'MST 2 (Mid Semester 2)', 
    subtitle: 'Units 3 & 4 · 20 Marks', 
    icon: '📊',
    badge: 'Mid Term' 
  },
  { 
    value: 'EST', 
    label: 'EST (End Semester Test)', 
    subtitle: 'Comprehensive Final Exam · 60 Marks', 
    icon: '🎓',
    badge: 'Final Exam' 
  },
]

const STUDY_MATERIAL_OPTIONS: FigmaDropdownOption[] = [
  { value: 'Notes', label: 'Lecture & Handwritten Notes', subtitle: 'Topper handwritten summaries & derivations', icon: '📝', badge: 'Popular' },
  { value: 'Syllabus', label: 'Syllabus & Blueprint', subtitle: 'Official CU marking distribution roadmap', icon: '📑' },
  { value: 'Assignment', label: 'Assignment & Solutions', subtitle: 'Step-by-step tutorial problem solutions', icon: '📋' },
  { value: 'Lab Manual', label: 'Lab Manual & Viva Guide', subtitle: 'Code implementations & viva questions', icon: '🔬' },
  { value: 'Question Bank', label: 'Question Bank & High-Yield', subtitle: 'Frequently repeated exam questions', icon: '❓', badge: 'High Yield' },
  { value: 'Book', label: 'Reference Book / Textbook', subtitle: 'Prescribed standard textbook PDF', icon: '📚' },
  { value: 'Cheatsheet', label: 'Formula Sheet & Cheatsheet', subtitle: 'Quick memory formulas & theorems', icon: '⚡', badge: 'Quick' },
  { value: 'Study Material', label: 'General Slides & PPTs', subtitle: 'Department lecture presentation slides', icon: '💡' },
]

const REAPPEAR_PYQ_OPTIONS: FigmaDropdownOption[] = [
  { value: 'Reappear Question Paper', label: 'Reappear Question Paper (Official Archive)', subtitle: 'Full remedial test paper with marking schemes', icon: '📄', badge: 'Official' },
  { value: 'Reappear PYQ', label: 'Reappear PYQ (Solved Paper)', subtitle: 'High-frequency repeated remedial examination papers', icon: '⚡', badge: 'High Repeat' },
]

const REAPPEAR_STUDY_MATERIAL_OPTIONS: FigmaDropdownOption[] = [
  { value: 'Reappear Important Questions', label: 'Important Questions Bank (Imp Ques)', subtitle: 'High-yield repeating 10-mark problems & solution steps', icon: '❓', badge: 'High Yield' },
  { value: 'Reappear Assignment', label: 'Assignments & Tutorial Solutions', subtitle: 'Class assignments & semester tutorial problem sheets', icon: '📋', badge: 'Assignment' },
  { value: 'Reappear Study Material', label: '80/20 Crash Notes & Formulas', subtitle: 'One-night essential revision notes & derivations', icon: '📝', badge: 'One-Night' },
  { value: 'Reappear Syllabus', label: 'Syllabus & Passing Plan (24/60 Threshold)', subtitle: 'Official remedial marking roadmap & unit weightage blueprint', icon: '📑', badge: 'Blueprint' },
]

const REAPPEAR_TYPE_OPTIONS: FigmaDropdownOption[] = [
  ...REAPPEAR_PYQ_OPTIONS,
  ...REAPPEAR_STUDY_MATERIAL_OPTIONS,
]

const EXAM_YEAR_OPTIONS: FigmaDropdownOption[] = [
  { value: 2026, label: '2026 Session', subtitle: 'Current Academic Term', icon: '✨', badge: 'Active' },
  { value: 2025, label: '2025 Session', subtitle: 'Recent Examination Papers', icon: '📅' },
  { value: 2024, label: '2024 Session', subtitle: 'Verified Past Year Archive', icon: '📚' },
  { value: 2023, label: '2023 Session', subtitle: 'Previous Syllabus Cohort', icon: '🏛️' },
  { value: 2022, label: '2022 Session', subtitle: 'Archived Reference Papers', icon: '📂' },
]

function formatBytes(bytes: number, decimals = 1): string {
  if (bytes <= 0) return '0 B'
  const k = 1024
  const dm = decimals < 0 ? 0 : decimals
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`
}

/**
 * Uploads a file directly to Supabase storage signed URL with live byte-level progress reporting via XHR,
 * with automatic fallback to Supabase client / fetch in case of network variance.
 */
function uploadFileWithProgress(
  prepared: { filePath: string; token: string; signedUrl: string; mimeType: string },
  file: File,
  supabase: ReturnType<typeof createClient>,
  onProgress: (loadedBytes: number, totalBytes: number) => void
): Promise<void> {
  return new Promise((resolve, reject) => {
    try {
      const xhr = new XMLHttpRequest()
      xhr.open('PUT', prepared.signedUrl, true)

      // Supabase storage signed upload URLs expect multipart FormData with file body
      const formData = new FormData()
      formData.append('cacheControl', '3600')
      formData.append('', file)

      xhr.upload.onprogress = (evt) => {
        if (evt.lengthComputable && evt.total > 0) {
          onProgress(evt.loaded, evt.total)
        }
      }

      xhr.onload = async () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          onProgress(file.size, file.size)
          resolve()
        } else {
          console.warn(`XHR direct upload returned HTTP ${xhr.status}, falling back to Supabase client:`, xhr.responseText)
          try {
            const { error: uploadError } = await supabase.storage
              .from('resources')
              .uploadToSignedUrl(prepared.filePath, prepared.token, file, {
                contentType: prepared.mimeType,
                cacheControl: '31536000',
                upsert: false
              })

            if (uploadError) {
              const putRes = await fetch(prepared.signedUrl, {
                method: 'PUT',
                headers: { 'Content-Type': prepared.mimeType || 'application/octet-stream' },
                body: file
              })
              if (!putRes.ok) {
                throw new Error(`Upload failed with status ${putRes.status}`)
              }
            }
            onProgress(file.size, file.size)
            resolve()
          } catch (fallbackErr: any) {
            reject(new Error(fallbackErr?.message || `Failed to upload ${file.name}`))
          }
        }
      }

      xhr.onerror = async () => {
        console.warn('XHR network event error, attempting Supabase client fallback')
        try {
          const { error: uploadError } = await supabase.storage
            .from('resources')
            .uploadToSignedUrl(prepared.filePath, prepared.token, file, {
              contentType: prepared.mimeType,
              cacheControl: '31536000',
              upsert: false
            })

          if (uploadError) {
            const putRes = await fetch(prepared.signedUrl, {
              method: 'PUT',
              headers: { 'Content-Type': prepared.mimeType || 'application/octet-stream' },
              body: file
            })
            if (!putRes.ok) {
              throw new Error(`Upload failed with status ${putRes.status}`)
            }
          }
          onProgress(file.size, file.size)
          resolve()
        } catch (fallbackErr: any) {
          reject(new Error(fallbackErr?.message || 'Network error during upload. Please check your connection.'))
        }
      }

      xhr.ontimeout = () => reject(new Error('Upload request timed out. Please try again.'))

      xhr.send(formData)
    } catch (err) {
      reject(err)
    }
  })
}

function UploadFormContent() {
  const searchParams = useSearchParams()
  const initialCategoryParam = searchParams.get('category') || searchParams.get('type')
  const isInitialReappear = initialCategoryParam === 'reappear' || initialCategoryParam === 'remedial' || initialCategoryParam === 'backlog'

  const [resourceClassification, setResourceClassification] = useState<'regular' | 'reappear'>(
    isInitialReappear ? 'reappear' : 'regular'
  )

  const initialRegularCategory = (initialCategoryParam === 'study-material' || initialCategoryParam === 'notes')
    ? 'study_material' 
    : 'exam_paper'

  const [uploadCategory, setUploadCategory] = useState<'exam_paper' | 'study_material'>(initialRegularCategory)
  const [reappearSubCategory, setReappearSubCategory] = useState<'pyq' | 'study_material'>('pyq')
  const [reappearType, setReappearType] = useState<string>('Reappear Question Paper')
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [selectedYear, setSelectedYear] = useState<number>(1)
  const [selectedSemester, setSelectedSemester] = useState<number>(1)
  
  const [subjectName, setSubjectName] = useState('')
  const [subjectCode, setSubjectCode] = useState('')
  const [examType, setExamType] = useState('MST1')
  const [materialType, setMaterialType] = useState('Notes')
  const [unitNumber, setUnitNumber] = useState<string>('Unit 1')
  const [examYear, setExamYear] = useState<number>(new Date().getFullYear())

  // Contribution format state: 'file' | 'gdrive' | 'youtube'
  const initialFormatParam = searchParams.get('format')
  const [contributionFormat, setContributionFormat] = useState<'file' | 'gdrive' | 'youtube'>(
    initialFormatParam === 'gdrive' ? 'gdrive' : initialFormatParam === 'youtube' ? 'youtube' : 'file'
  )
  const [gdriveScope, setGdriveScope] = useState<'subject' | 'semester_bundle'>('subject')
  const [gdriveUrl, setGdriveUrl] = useState('')
  const [gdriveTitle, setGdriveTitle] = useState('')
  const [gdriveDescription, setGdriveDescription] = useState('')
  const [youtubeUrl, setYoutubeUrl] = useState('')
  const [youtubeTitle, setYoutubeTitle] = useState('')
  const [youtubeChannel, setYoutubeChannel] = useState('')
  const [youtubeDescription, setYoutubeDescription] = useState('')

  const [files, setFiles] = useState<File[]>([])
  const [fileHash, setFileHash] = useState<string>('')
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [duplicateData, setDuplicateData] = useState<any | null>(null)
  const [duplicateAcknowledged, setDuplicateAcknowledged] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploadStage, setUploadStage] = useState<'idle' | 'preparing' | 'uploading' | 'finalizing' | 'complete'>('idle')
  const [totalBytesUploaded, setTotalBytesUploaded] = useState(0)
  const [totalBytesOverall, setTotalBytesOverall] = useState(0)
  const [currentFileIndex, setCurrentFileIndex] = useState(0)
  const [fileProgressMap, setFileProgressMap] = useState<Record<string, number>>({})
  const [autoDetected, setAutoDetected] = useState<DetectedMetadata | null>(null)
  const [autoAppliedFields, setAutoAppliedFields] = useState<string[]>([])
  const [preservedUserFields, setPreservedUserFields] = useState<string[]>([])
  const touchedFieldsRef = useRef<Set<string>>(new Set())
  const preAutoFillSnapshotRef = useRef<{
    subjectName: string
    subjectCode: string
    selectedYear: number
    selectedSemester: number
    examYear: number
    uploadCategory: 'exam_paper' | 'study_material'
    examType: string
    materialType: string
    unitNumber: string
  } | null>(null)
  const formValuesRef = useRef({
    subjectName,
    subjectCode,
    selectedYear,
    selectedSemester,
    examYear,
    uploadCategory,
    examType,
    materialType,
    unitNumber,
  })
  formValuesRef.current = {
    subjectName,
    subjectCode,
    selectedYear,
    selectedSemester,
    examYear,
    uploadCategory,
    examType,
    materialType,
    unitNumber,
  }
  const markFieldTouched = useCallback((field: string) => {
    touchedFieldsRef.current.add(field)
  }, [])
  const [qualityMap, setQualityMap] = useState<Record<string, QualityAnalysisResult>>({})
  const [enhancingIndex, setEnhancingIndex] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [isAdminUpload, setIsAdminUpload] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [uploadProgressText, setUploadProgressText] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const dropZoneRef = useRef<HTMLDivElement>(null)
  // Mirror of files state — lets addFiles read current value without functional updaters
  const filesRef = useRef<File[]>([])

  useEffect(() => {
    async function loadOptions() {
      const data = await getFormDataOptions()
      if (data.subjects) setSubjects(data.subjects as Subject[])
    }
    loadOptions()
  }, [])

  // Proactive Session Keep-Alive: Keep authentication valid indefinitely while student is on the upload page
  useEffect(() => {
    const keepSessionAlive = async () => {
      if (typeof window !== 'undefined' && auth.currentUser) {
        try {
          const freshToken = await auth.currentUser.getIdToken(false)
          await refreshAuthCookie(freshToken)
        } catch {
          try {
            const forcedToken = await auth.currentUser.getIdToken(true)
            await refreshAuthCookie(forcedToken)
          } catch {}
        }
      }
    }

    keepSessionAlive()
    // Proactively refresh every 2 minutes while user is preparing documents / watching previews
    const intervalId = setInterval(keepSessionAlive, 2 * 60 * 1000)
    return () => clearInterval(intervalId)
  }, [])

  // Sync category and semester if query param changes
  useEffect(() => {
    const cat = searchParams.get('category') || searchParams.get('type')
    const sub = searchParams.get('sub') || searchParams.get('kind') || searchParams.get('filter')
    if (cat === 'reappear' || cat === 'remedial' || cat === 'backlog') {
      setResourceClassification('reappear')
      if (sub === 'notes' || sub === 'material' || sub === 'study_material' || sub === 'questions' || sub === 'assignments') {
        setReappearSubCategory('study_material')
        if (sub === 'questions') setReappearType('Reappear Important Questions')
        else if (sub === 'assignments') setReappearType('Reappear Assignment')
      } else {
        setReappearSubCategory('pyq')
        setReappearType('Reappear Question Paper')
      }
    } else if (cat === 'study-material' || cat === 'notes') {
      setResourceClassification('regular')
      setUploadCategory('study_material')
    } else if (cat === 'exam-paper' || cat === 'pyq') {
      setResourceClassification('regular')
      setUploadCategory('exam_paper')
    }

    const semParam = searchParams.get('semester') || searchParams.get('sem')
    if (semParam && !isNaN(parseInt(semParam))) {
      const s = parseInt(semParam)
      setSelectedSemester(s)
      setSelectedYear(Math.ceil(s / 2))
    }
  }, [searchParams])

  // Accepted extensions check
  const ACCEPTED_EXTS = ['pdf','jpg','jpeg','png','webp','doc','docx','xls','xlsx','ppt','pptx']
  const isAcceptedFile = (file: File) => {
    const ext = file.name.split('.').pop()?.toLowerCase() || ''
    return ACCEPTED_EXTS.includes(ext) || file.type.startsWith('image/')
  }

  // Keep filesRef in sync with files state so addFiles always has the latest snapshot
  useEffect(() => { filesRef.current = files }, [files])

  // Shared handler to process incoming files for smart auto-detection & quality inspection
  const processIncomingFiles = useCallback(async (incomingFiles: File[]) => {
    const primary = incomingFiles[0]
    if (primary && subjects.length > 0) {
      try {
        const detected = await detectMetadataFromFile(primary, subjects)
        if (detected) {
          const cur = formValuesRef.current
          preAutoFillSnapshotRef.current = { ...cur }
          const touched = touchedFieldsRef.current
          const applied: string[] = []
          const preserved: string[] = []

          // Only fill fields the user hasn't manually edited/filled yet
          if (detected.subjectName) {
            if (!touched.has('subjectName') && !cur.subjectName.trim()) {
              setSubjectName(detected.subjectName)
              applied.push('subjectName')
            } else if (cur.subjectName.trim().toLowerCase() !== detected.subjectName.toLowerCase()) {
              preserved.push('Subject')
            }
          }
          if (detected.subjectCode) {
            if (!touched.has('subjectCode') && !cur.subjectCode.trim()) {
              setSubjectCode(detected.subjectCode)
              applied.push('subjectCode')
            } else if (cur.subjectCode.trim().toUpperCase() !== detected.subjectCode.toUpperCase()) {
              preserved.push('Code')
            }
          }
          if (detected.year) {
            if (!touched.has('year')) {
              setSelectedYear(detected.year)
              applied.push('year')
            } else if (cur.selectedYear !== detected.year) {
              preserved.push('Year')
            }
          }
          if (detected.semester) {
            if (!touched.has('semester')) {
              setSelectedSemester(detected.semester)
              applied.push('semester')
            } else if (cur.selectedSemester !== detected.semester) {
              preserved.push('Semester')
            }
          }
          if (detected.examYear) {
            if (!touched.has('examYear')) {
              setExamYear(detected.examYear)
              applied.push('examYear')
            } else if (cur.examYear !== detected.examYear) {
              preserved.push('Exam Year')
            }
          }
          if (detected.category) {
            if (!touched.has('category')) {
              setUploadCategory(detected.category)
              applied.push('category')
            } else if (cur.uploadCategory !== detected.category) {
              preserved.push('Category')
            }
          }
          if (detected.examType) {
            if (!touched.has('examType')) {
              setExamType(detected.examType)
              applied.push('examType')
            } else if (cur.examType !== detected.examType) {
              preserved.push('Exam Type')
            }
          }
          if (detected.materialType) {
            if (!touched.has('materialType')) {
              setMaterialType(detected.materialType)
              applied.push('materialType')
            } else if (cur.materialType !== detected.materialType) {
              preserved.push('Material Type')
            }
          }
          if (detected.unit) {
            if (!touched.has('unit')) {
              setUnitNumber(detected.unit)
              applied.push('unit')
            } else if (cur.unitNumber !== detected.unit) {
              preserved.push('Unit')
            }
          }

          setAutoAppliedFields(applied)
          setPreservedUserFields(preserved)
          setAutoDetected(detected)
        }
      } catch (detectErr) {
        console.warn('Auto-detection error:', detectErr)
      }
    }

    // Inspect image sharpness & readability
    for (const f of incomingFiles) {
      if (f.type.startsWith('image/')) {
        try {
          const quality = await analyzeImageQuality(f)
          setQualityMap(prev => ({ ...prev, [f.name]: quality }))
        } catch (qualErr) {
          console.warn('Scan quality error:', qualErr)
        }
      }
    }
  }, [subjects])

  // One-click adaptive contrast enhancer for scans
  const handleEnhanceFile = async (index: number) => {
    const targetFile = files[index]
    if (!targetFile || !targetFile.type.startsWith('image/')) return

    setEnhancingIndex(index)
    try {
      const enhancedFile = await autoEnhanceDocumentScan(targetFile)
      
      const updatedFiles = [...files]
      updatedFiles[index] = enhancedFile
      setFiles(updatedFiles)

      const newQuality = await analyzeImageQuality(enhancedFile)
      setQualityMap(prev => {
        const next = { ...prev }
        delete next[targetFile.name]
        next[enhancedFile.name] = newQuality
        return next
      })
    } catch (enhErr) {
      console.error('Enhancement failed:', enhErr)
    } finally {
      setEnhancingIndex(null)
    }
  }

  // Shared handler to add files from any source (drag, paste, click)
  const MAX_FILE_SIZE = 50 * 1024 * 1024 // 50MB

  const addFiles = useCallback((incoming: File[]) => {
    const oversized = incoming.find(f => f.size > MAX_FILE_SIZE)
    if (oversized) {
      setError(`"${oversized.name}" exceeds the 50MB size limit. Please choose a smaller file.`)
      return
    }

    const valid = incoming.filter(isAcceptedFile)
    if (valid.length === 0) {
      setError('No accepted file types found. Accepted: PDF, JPG, PNG, DOC, DOCX, XLS, XLSX, PPT, PPTX')
      return
    }
    const combined = [...filesRef.current, ...valid]
    if (combined.length > 3) {
      setError('You can upload a maximum of 3 files at one time. First 3 files have been selected.')
      setFiles(combined.slice(0, 3))
    } else {
      setError(null)
      setFiles(combined)
    }

    processIncomingFiles(valid)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [processIncomingFiles])


  // Ctrl+V paste handler
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      if (!e.clipboardData) return
      const pastedFiles = Array.from(e.clipboardData.files)
      if (pastedFiles.length > 0) {
        addFiles(pastedFiles)
      }
    }
    window.addEventListener('paste', handlePaste)
    return () => window.removeEventListener('paste', handlePaste)
  }, [addFiles])

  // Drag-and-drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }
  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    // Only reset if leaving the zone entirely
    if (!dropZoneRef.current?.contains(e.relatedTarget as Node)) {
      setIsDragging(false)
    }
  }
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
    const dropped = Array.from(e.dataTransfer.files)
    addFiles(dropped)
  }

  // Filter subjects for the selected semester/year as suggestions
  const suggestedSubjects = subjects.filter(
    s => s.year === selectedYear && s.semester === selectedSemester
  )

  // Compute SHA-256 hash using native Web Crypto API for files
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const incoming = Array.from(e.target.files || [])
    if (incoming.length === 0) return

    const oversized = incoming.find(f => f.size > MAX_FILE_SIZE)
    if (oversized) {
      setError(`"${oversized.name}" exceeds the 50MB size limit. Please choose a smaller file.`)
      e.target.value = ''
      return
    }

    let updatedFiles: File[] = []
    const combined = [...files, ...incoming]
    if (combined.length > 3) {
      setError('You can upload a maximum of 3 files at one time. First 3 files have been selected.')
      updatedFiles = combined.slice(0, 3)
    } else {
      setError(null)
      updatedFiles = combined
    }
    setFiles(updatedFiles)

    const targetFile = incoming[0] || updatedFiles[0]
    if (targetFile) {
      try {
        const arrayBuffer = await targetFile.arrayBuffer()
        if (typeof window !== 'undefined' && window.crypto && window.crypto.subtle) {
          const hashBuffer = await crypto.subtle.digest('SHA-256', arrayBuffer)
          const hashArray = Array.from(new Uint8Array(hashBuffer))
          const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
          
          setFileHash(hashHex)
          
          // Check for duplicates with error boundary
          try {
            const duplicate = await checkHashExists(hashHex)
            if (duplicate) {
              setDuplicateData(duplicate)
              setDuplicateAcknowledged(false)
            }
          } catch (dupErr) {
            console.warn('Duplicate check failed:', dupErr)
          }
        } else {
          setFileHash(`fallback-hash-${Date.now()}-${Math.random()}`)
        }
      } catch (err) {
        console.error('Hash calculation failed:', err)
        setFileHash(`error-hash-${Date.now()}`)
      }
    }

    // Run smart auto-detect and quality checks
    processIncomingFiles(incoming)

    // Reset input so user can add another file
    e.target.value = ''
  }

  const handleRemoveFile = (index: number) => {
    const targetFile = files[index]
    setFiles(prev => {
      const updated = prev.filter((_, i) => i !== index)
      if (updated.length === 0) {
        setFileHash('')
        setDuplicateData(null)
        setDuplicateAcknowledged(false)
        setAutoDetected(null)
      }
      return updated
    })
    if (targetFile) {
      setQualityMap(prev => {
        const next = { ...prev }
        delete next[targetFile.name]
        return next
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Proactively refresh and sync Firebase auth cookie before submission
    if (typeof window !== 'undefined' && auth.currentUser) {
      try {
        const freshToken = await auth.currentUser.getIdToken(false)
        await refreshAuthCookie(freshToken)
      } catch (authErr) {
        console.warn('Proactive token sync error:', authErr)
      }
    }

    // 1. LINK CONTRIBUTION FLOW (Google Drive / YouTube)
    if (contributionFormat === 'gdrive' || contributionFormat === 'youtube') {
      const isGdrive = contributionFormat === 'gdrive'
      const targetUrl = isGdrive ? gdriveUrl.trim() : youtubeUrl.trim()
      const targetTitle = isGdrive ? gdriveTitle.trim() : youtubeTitle.trim()

      if (!targetUrl) {
        setError(`Please enter a valid ${isGdrive ? 'Google Drive' : 'YouTube'} link.`)
        return
      }

      if (!targetTitle) {
        setError(`Please provide a descriptive title for this ${isGdrive ? 'Drive folder/file' : 'YouTube video/playlist'}.`)
        return
      }

      if (isGdrive) {
        const parsed = parseGDriveUrl(targetUrl)
        if (!parsed.isValid) {
          setError('Please provide a valid Google Drive link (e.g. drive.google.com/drive/folders/... or drive.google.com/file/...)')
          return
        }
      } else {
        const parsed = parseYouTubeUrl(targetUrl)
        if (!parsed.isValid) {
          setError('Please provide a valid YouTube video (youtube.com/watch?v=...) or playlist link.')
          return
        }
      }

      const isSemBundle = isGdrive && gdriveScope === 'semester_bundle'
      if (!isSemBundle && !subjectName.trim()) {
        setError('Please enter or select the subject name.')
        return
      }

      setError(null)
      setIsUploading(true)
      setUploadStage('uploading')
      setUploadProgress(40)
      setUploadProgressText(`Publishing ${isGdrive ? 'Google Drive resource' : 'YouTube recommendation'} to Prevu...`)

      try {
        let res = await uploadExternalLinkResource({
          format: contributionFormat,
          title: targetTitle,
          url: targetUrl,
          bundle_scope: isSemBundle ? 'semester_bundle' : 'subject',
          year: selectedYear,
          semester: selectedSemester,
          subject_name: isSemBundle ? undefined : subjectName.trim(),
          subject_code: isSemBundle ? undefined : subjectCode.trim(),
          resource_category: isReappear ? 'reappear' : 'regular',
          exam_type: isReappear ? reappearType : (isStudy ? materialType : examType),
          material_type: isStudy ? materialType : undefined,
          channel_name: !isGdrive ? youtubeChannel.trim() : undefined,
          description: isGdrive ? gdriveDescription.trim() : youtubeDescription.trim(),
          unit: isStudy ? unitNumber : null
        })

        // Auto-recovery: If session expired on the server, force refresh token and retry submission once
        if (res.error && (res.error.toLowerCase().includes('log in') || res.error.toLowerCase().includes('expired'))) {
          if (auth.currentUser) {
            try {
              const forcedToken = await auth.currentUser.getIdToken(true)
              const refResult = await refreshAuthCookie(forcedToken)
              if (refResult.success) {
                res = await uploadExternalLinkResource({
                  format: contributionFormat,
                  title: targetTitle,
                  url: targetUrl,
                  bundle_scope: isSemBundle ? 'semester_bundle' : 'subject',
                  year: selectedYear,
                  semester: selectedSemester,
                  subject_name: isSemBundle ? undefined : subjectName.trim(),
                  subject_code: isSemBundle ? undefined : subjectCode.trim(),
                  resource_category: isReappear ? 'reappear' : 'regular',
                  exam_type: isReappear ? reappearType : (isStudy ? materialType : examType),
                  material_type: isStudy ? materialType : undefined,
                  channel_name: !isGdrive ? youtubeChannel.trim() : undefined,
                  description: isGdrive ? gdriveDescription.trim() : youtubeDescription.trim(),
                  unit: isStudy ? unitNumber : null
                })
              }
            } catch (retryErr) {
              console.warn('Auth retry failed:', retryErr)
            }
          }
        }

        if (res.error) {
          setError(res.error)
          setIsUploading(false)
          setUploadStage('idle')
          return
        }

        setUploadProgress(100)
        setIsAdminUpload(!!res.isAdminUpload)
        setSuccess(true)
        setIsUploading(false)
        setUploadStage('complete')
      } catch (err: unknown) {
        console.error('External link contribution error:', err)
        setError(err instanceof Error ? err.message : 'An error occurred while sharing link.')
        setIsUploading(false)
        setUploadStage('idle')
      }
      return
    }

    // 2. STANDARD FILE UPLOAD FLOW
    if (files.length === 0) {
      setError('Please select at least 1 file (up to 3) to upload.')
      return
    }

    if (!subjectName.trim()) {
      setError('Please enter the subject name.')
      return
    }
    
    setError(null)
    setIsUploading(true)
    setUploadProgress(5)
    setUploadStage('preparing')
    setUploadProgressText('Verifying file details & initializing secure session...')
    
    const totalBytes = files.reduce((acc, f) => acc + (f.size || 0), 0)
    setTotalBytesOverall(totalBytes)
    setTotalBytesUploaded(0)
    setFileProgressMap({})
    setCurrentFileIndex(0)
    
    try {
      // 1. Prepare direct upload session (metadata only, fast & lightweight JSON, bypasses 6MB payload limits)
      const isReappear = resourceClassification === 'reappear'
      const prepareResult = await prepareDirectUpload({
        subject_name: subjectName.trim(),
        subject_code: subjectCode.trim(),
        year: selectedYear,
        semester: selectedSemester,
        resource_category: isReappear ? 'reappear' : uploadCategory,
        material_type: isReappear
          ? (reappearSubCategory === 'study_material' ? reappearType : undefined)
          : (uploadCategory === 'study_material' ? materialType : undefined),
        exam_type: isReappear ? reappearType : (uploadCategory === 'exam_paper' ? examType : undefined),
        exam_year: examYear,
        unit: (!isReappear && uploadCategory === 'study_material') ? unitNumber : null,
        file_hash: fileHash || `hash-${Date.now()}`,
        files: files.map(f => ({
          name: f.name,
          size: f.size,
          type: f.type
        }))
      })

      if (prepareResult.error || !prepareResult.preparedFiles) {
        setError(prepareResult.error || 'Failed to prepare upload session. Please try again.')
        return
      }

      setUploadStage('uploading')
      setUploadProgress(12)

      // 2. Direct upload each file from browser straight to Supabase Storage with real-time byte progress
      const supabase = createClient()
      let accumulatedBytesFromCompletedFiles = 0
      const uploadedThumbnailPaths: Record<string, string> = {}

      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        const prepared = prepareResult.preparedFiles[i]
        setCurrentFileIndex(i)

        setUploadProgressText(
          files.length > 1
            ? `Uploading part ${i + 1} of ${files.length}: ${file.name}...`
            : `Uploading ${file.name}...`
        )

        await uploadFileWithProgress(
          prepared,
          file,
          supabase,
          (fileLoaded, fileTotal) => {
            const currentTotalLoaded = accumulatedBytesFromCompletedFiles + fileLoaded
            setTotalBytesUploaded(currentTotalLoaded)

            // Map byte transfer to the 12% - 88% overall progress range
            const byteFraction = totalBytes > 0 ? (currentTotalLoaded / totalBytes) : (fileLoaded / fileTotal)
            const mappedPercent = Math.min(88, Math.max(12, Math.round(12 + byteFraction * 76)))
            setUploadProgress(mappedPercent)

            const singleFilePercent = Math.min(100, Math.round((fileLoaded / (fileTotal || 1)) * 100))
            setFileProgressMap(prev => ({
              ...prev,
              [file.name]: singleFilePercent
            }))
          }
        )

        accumulatedBytesFromCompletedFiles += file.size
        setTotalBytesUploaded(accumulatedBytesFromCompletedFiles)

        // Generate & upload page-1 JPEG thumbnail in the browser (non-blocking fallback)
        if (prepared.thumbnailPath && prepared.thumbnailSignedUrl && prepared.thumbnailToken) {
          setUploadProgressText(`Generating thumbnail for ${file.name}...`)
          const thumbBlob = await generateResourceThumbnailBlob(file)
          if (thumbBlob) {
            const thumbFile = new File([thumbBlob], 'thumbnail.jpg', { type: 'image/jpeg' })
            const { error: thumbErr } = await supabase.storage
              .from('resources')
              .uploadToSignedUrl(prepared.thumbnailPath, prepared.thumbnailToken, thumbFile, {
                contentType: 'image/jpeg',
                cacheControl: '31536000',
                upsert: false,
              })
            if (!thumbErr) {
              uploadedThumbnailPaths[prepared.filePath] = prepared.thumbnailPath
            } else {
              const putThumb = await fetch(prepared.thumbnailSignedUrl, {
                method: 'PUT',
                headers: { 'Content-Type': 'image/jpeg' },
                body: thumbBlob,
              })
              if (putThumb.ok) {
                uploadedThumbnailPaths[prepared.filePath] = prepared.thumbnailPath
              }
            }
          }
        }

        setFileProgressMap(prev => ({
          ...prev,
          [file.name]: 100
        }))
      }

      // 3. Complete upload by recording resource in database
      setUploadStage('finalizing')
      setUploadProgress(92)
      setUploadProgressText('Recording resource in Prevu database & indexing tags...')

      const completeResult = await completeDirectUpload({
        resolvedSubjectId: prepareResult.resolvedSubjectId!,
        resolvedExamTypeId: prepareResult.resolvedExamTypeId!,
        examYear: prepareResult.examYear!,
        unit: prepareResult.unit,
        fileHash: prepareResult.fileHash || `hash-${Date.now()}`,
        files: prepareResult.preparedFiles.map(p => ({
          filePath: p.filePath,
          displayName: p.displayName,
          mimeType: p.mimeType,
          thumbnailPath: uploadedThumbnailPaths[p.filePath] || null
        }))
      })

      if (completeResult.error) {
        setError(completeResult.error)
      } else if (completeResult.success) {
        setUploadProgress(100)
        setUploadStage('complete')
        setUploadProgressText('Upload completed successfully!')
        setIsAdminUpload(!!completeResult.isAdminUpload)

        // Short celebration transition delay
        setTimeout(() => {
          setSuccess(true)
        }, 500)
      }
    } catch (err: unknown) {
      console.error('Upload submission failed:', err)
      const message = err instanceof Error ? err.message : 'An unexpected error occurred during upload. Please check your network or try again.'
      setError(message)
    } finally {
      setIsUploading(false)
    }
  }

  const isReappear = resourceClassification === 'reappear'
  const isStudy = !isReappear && uploadCategory === 'study_material'

  if (success) {
    return (
      <div className="flex min-h-[85vh] items-center justify-center p-4 py-12">
        <UploadCelebrationMascot 
          subjectName={subjectName}
          subjectCode={subjectCode}
          examType={isReappear ? reappearType : (uploadCategory === 'study_material' ? materialType : examType)}
          examYear={examYear}
          fileName={files.length > 1 ? `${files.length} files: ${files.map(f => f?.name || 'file').join(', ')}` : files[0]?.name || ''}
          isAdminUpload={isAdminUpload}
          isStudyMaterial={isStudy}
          onUploadAnother={() => {
            setSuccess(false)
            setFiles([])
            setFileHash('')
            setSubjectName('')
            setSubjectCode('')
            setDuplicateData(null)
            setDuplicateAcknowledged(false)
            setIsAdminUpload(false)
            setUploadProgress(0)
            setUploadStage('idle')
            setTotalBytesUploaded(0)
            setTotalBytesOverall(0)
            setFileProgressMap({})
            setAutoDetected(null)
            setAutoAppliedFields([])
            setPreservedUserFields([])
            touchedFieldsRef.current.clear()
            preAutoFillSnapshotRef.current = null
            setQualityMap({})
            setEnhancingIndex(null)
          }}
        />
      </div>
    )
  }

  return (
    <div className="relative flex min-h-[85vh] items-center justify-center p-4 py-10 overflow-hidden bg-prevu-bg">
      {/* Background ambient lighting */}
      <div className={`absolute top-10 left-1/2 -translate-x-1/2 w-[550px] h-[550px] rounded-full blur-[150px] pointer-events-none transition-colors duration-700 ${
        isReappear ? 'bg-amber-500/15' : (isStudy ? 'bg-emerald-500/15' : 'bg-prevu-accent/15')
      }`} />
      
      <div className="relative z-10 w-full max-w-xl">
        <Card className="w-full backdrop-blur-2xl bg-prevu-surface/90 border-prevu-surface-light shadow-2xl">
          <CardHeader className="space-y-1 pb-4">
            <div className="flex items-center justify-between gap-2">
              <div className={`flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider ${
                isReappear ? 'text-amber-400' : (isStudy ? 'text-emerald-400' : 'text-prevu-accent')
              }`}>
                {isReappear ? <ShieldAlert className="w-4 h-4 text-amber-400" /> : <Sparkles className="w-4 h-4" />}
                <span>{isReappear ? 'Prevu Reappear Rescue Desk' : 'Prevu Academic Vault'}</span>
              </div>
              <span className={`text-[11px] font-mono px-2 py-0.5 rounded-full border ${
                isReappear 
                  ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' 
                  : 'bg-prevu-surface-light text-prevu-text-muted border-prevu-surface-light'
              }`}>
                {isReappear ? '⚡ Remedial & Backlog' : 'BE-CSE All Years'}
              </span>
            </div>

            <CardTitle className="text-2xl font-bold tracking-tight text-white">
              {isReappear 
                ? 'Upload Reappear / Remedial Resource' 
                : (isStudy ? 'Upload Study Material & Notes' : 'Upload Past Exam Paper')}
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm text-prevu-text-muted">
              {isReappear
                ? 'Contribute reappear syllabus blueprints, repeated PYQs, crash notes, and remedial test papers to help students pass backlogs.'
                : (isStudy 
                    ? 'Share notes, syllabus guides, assignments, and revision materials for fellow students.' 
                    : 'Share past exam papers (MST 1, MST 2, EST) for BE-CSE students.')}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            {/* 1. Resource Classification: Regular Resource vs Reappear Resource */}
            <div className="space-y-2">
              <label className="text-[11px] font-mono font-medium text-prevu-text-muted uppercase tracking-wider">
                1. Resource Classification
              </label>
              <div className="p-1 bg-prevu-bg/95 rounded-2xl border border-prevu-surface-light flex items-center gap-1.5 shadow-inner">
                <button
                  type="button"
                  onClick={() => setResourceClassification('regular')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                    !isReappear
                      ? 'bg-prevu-surface-light text-white shadow-md border border-prevu-accent/40'
                      : 'text-prevu-text-muted hover:text-white hover:bg-prevu-surface/40'
                  }`}
                >
                  <FileText className="w-4 h-4 text-prevu-accent" />
                  <span>Regular Resource</span>
                </button>

                <button
                  type="button"
                  onClick={() => setResourceClassification('reappear')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                    isReappear
                      ? 'bg-gradient-to-r from-amber-500/25 to-orange-500/20 text-amber-300 border border-amber-500/50 shadow-lg shadow-amber-500/10'
                      : 'text-prevu-text-muted hover:text-white hover:bg-prevu-surface/40'
                  }`}
                >
                  <ShieldAlert className="w-4 h-4 text-amber-400" />
                  <span>Reappear Resource</span>
                </button>
              </div>
            </div>

            {/* 2. Contribution Format: File Upload vs Google Drive vs YouTube Recommendation */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-mono font-medium text-prevu-text-muted uppercase tracking-wider">
                  2. Contribution Format
                </label>
                <span className="text-[10px] font-mono text-prevu-accent">Direct Files · Google Drive · YouTube</span>
              </div>
              <div className="p-1 bg-prevu-bg/95 rounded-2xl border border-prevu-surface-light grid grid-cols-3 gap-1 shadow-inner">
                <button
                  type="button"
                  onClick={() => setContributionFormat('file')}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                    contributionFormat === 'file'
                      ? 'bg-prevu-surface-light text-white shadow-md border border-prevu-accent/40'
                      : 'text-prevu-text-muted hover:text-white hover:bg-prevu-surface/40'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5 text-prevu-accent shrink-0" />
                  <span className="truncate">File Upload</span>
                </button>

                <button
                  type="button"
                  onClick={() => setContributionFormat('gdrive')}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                    contributionFormat === 'gdrive'
                      ? 'bg-gradient-to-r from-blue-600/30 to-emerald-600/30 text-emerald-300 border border-emerald-500/50 shadow-md font-extrabold'
                      : 'text-prevu-text-muted hover:text-white hover:bg-prevu-surface/40'
                  }`}
                >
                  <FolderOpen className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="truncate">Google Drive</span>
                </button>

                <button
                  type="button"
                  onClick={() => setContributionFormat('youtube')}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                    contributionFormat === 'youtube'
                      ? 'bg-gradient-to-r from-red-600/30 to-rose-600/30 text-rose-300 border border-red-500/50 shadow-md font-extrabold'
                      : 'text-prevu-text-muted hover:text-white hover:bg-prevu-surface/40'
                  }`}
                >
                  <YouTubeIcon className="w-3.5 h-3.5 text-red-400 shrink-0" />
                  <span className="truncate">YouTube Video</span>
                </button>
              </div>
            </div>

            {/* Sub-Category Selector for Regular Resources */}
            {!isReappear && (
              <div className="space-y-2 animate-in fade-in duration-200">
                <label className="text-[11px] font-mono font-medium text-prevu-text-muted uppercase tracking-wider">
                  2. Regular Category
                </label>
                <div className="p-1 bg-prevu-bg/90 rounded-2xl border border-prevu-surface-light flex items-center gap-1 shadow-inner">
                  <button
                    type="button"
                    onClick={() => {
                      markFieldTouched('category')
                      setUploadCategory('exam_paper')
                    }}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                      !isStudy
                        ? 'bg-prevu-accent text-white shadow-lg shadow-prevu-accent/30'
                        : 'text-prevu-text-muted hover:text-white hover:bg-prevu-surface-light/40'
                    }`}
                  >
                    <FileText className="w-4 h-4" />
                    <span>Question Paper (PYQ)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      markFieldTouched('category')
                      setUploadCategory('study_material')
                    }}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                      isStudy
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-500/25'
                        : 'text-prevu-text-muted hover:text-white hover:bg-prevu-surface-light/40'
                    }`}
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Study Material & Notes</span>
                  </button>
                </div>
              </div>
            )}

            {/* Sub-Category Selector for Reappear Resources */}
            {isReappear && (
              <div className="space-y-2 animate-in fade-in duration-200">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-mono font-medium text-amber-400 uppercase tracking-wider">
                    2. Reappear Resource Kind
                  </label>
                  <span className="text-[10px] font-mono text-amber-400/80">Select PYQ or Study Material</span>
                </div>
                <div className="p-1 bg-prevu-bg/90 rounded-2xl border border-amber-500/30 flex items-center gap-1 shadow-inner">
                  <button
                    type="button"
                    onClick={() => {
                      setReappearSubCategory('pyq')
                      setReappearType('Reappear Question Paper')
                    }}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                      reappearSubCategory === 'pyq'
                        ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30 font-extrabold'
                        : 'text-prevu-text-muted hover:text-white hover:bg-prevu-surface-light/40'
                    }`}
                  >
                    <FileText className="w-4 h-4" />
                    <span>Reappear PYQ (Question Paper)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setReappearSubCategory('study_material')
                      setReappearType('Reappear Important Questions')
                    }}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                      reappearSubCategory === 'study_material'
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-black shadow-lg shadow-emerald-500/30 font-extrabold'
                        : 'text-prevu-text-muted hover:text-white hover:bg-prevu-surface-light/40'
                    }`}
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Study Material (Imp Ques, Notes, Assignment)</span>
                  </button>
                </div>
              </div>
            )}

            {/* Reappear Info Alert */}
            {isReappear && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 animate-in fade-in duration-200">
                <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-200/90 leading-relaxed">
                  <span className="font-semibold text-amber-300">Reappear Rescue Desk:</span> Your upload will appear live in the Reappear section under {reappearSubCategory === 'pyq' ? 'Reappear PYQs' : 'Reappear Study Material'} for Semester {selectedSemester}.
                </div>
              </div>
            )}

            <form id="upload-form" onSubmit={handleSubmit} className="space-y-5">
              
              {/* Smart Auto-Detected Metadata Alert & Suggestion Chips */}
              {autoDetected && (
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-prevu-accent/10 to-prevu-bg border border-prevu-accent/35 space-y-2.5 shadow-lg shadow-emerald-500/5 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-xl bg-prevu-accent/20 text-prevu-accent flex items-center justify-center shrink-0 border border-prevu-accent/30 mt-0.5">
                        <Wand2 className="w-4 h-4 text-prevu-accent" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-bold text-white">
                            {autoAppliedFields.length > 0
                              ? 'Smart Auto-Fill Applied'
                              : 'File Suggestions (Your Inputs Kept)'}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-prevu-accent/20 text-prevu-accent font-semibold border border-prevu-accent/30">
                            {autoDetected.confidenceScore}% Match
                          </span>
                        </div>
                        <p className="text-[11px] text-prevu-text-muted truncate max-w-[260px] sm:max-w-lg mt-0.5">
                          {autoDetected.sourceName ? `From "${autoDetected.sourceName}" • ` : ''}
                          {preservedUserFields.length > 0
                            ? `Kept your filled ${preservedUserFields.join(', ')}. Click a suggestion below to override.`
                            : `Detected ${(autoDetected.detectedFrom || []).join(' • ') || 'from document'}.`}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {autoAppliedFields.length > 0 && preAutoFillSnapshotRef.current && (
                        <button
                          type="button"
                          onClick={() => {
                            const snap = preAutoFillSnapshotRef.current
                            if (!snap) return
                            setSubjectName(snap.subjectName)
                            setSubjectCode(snap.subjectCode)
                            setSelectedYear(snap.selectedYear)
                            setSelectedSemester(snap.selectedSemester)
                            setExamYear(snap.examYear)
                            setUploadCategory(snap.uploadCategory)
                            setExamType(snap.examType)
                            setMaterialType(snap.materialType)
                            setUnitNumber(snap.unitNumber)
                            setAutoAppliedFields([])
                          }}
                          className="text-[11px] font-semibold text-amber-300 hover:text-amber-200 px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 transition-colors cursor-pointer"
                        >
                          Undo
                        </button>
                      )}
                      {preservedUserFields.length > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            if (autoDetected.subjectName) setSubjectName(autoDetected.subjectName)
                            if (autoDetected.subjectCode) setSubjectCode(autoDetected.subjectCode)
                            if (autoDetected.year) setSelectedYear(autoDetected.year)
                            if (autoDetected.semester) setSelectedSemester(autoDetected.semester)
                            if (autoDetected.examYear) setExamYear(autoDetected.examYear)
                            if (autoDetected.category) setUploadCategory(autoDetected.category)
                            if (autoDetected.examType) setExamType(autoDetected.examType)
                            if (autoDetected.materialType) setMaterialType(autoDetected.materialType)
                            if (autoDetected.unit) setUnitNumber(autoDetected.unit)
                            setPreservedUserFields([])
                            setAutoAppliedFields(['all'])
                          }}
                          className="text-[11px] font-semibold text-prevu-accent hover:text-white px-2.5 py-1 rounded-lg bg-prevu-accent/15 hover:bg-prevu-accent/25 border border-prevu-accent/30 transition-colors cursor-pointer"
                        >
                          Apply All
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setAutoDetected(null)}
                        className="text-[11px] text-prevu-text-muted hover:text-white px-2 py-1 rounded-lg hover:bg-prevu-surface transition-colors cursor-pointer"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>

                  {/* Clickable Suggestion Chips from Filename / Path */}
                  <div className="flex flex-wrap gap-1.5 pl-10">
                    {autoDetected.subjectName && (
                      <button
                        type="button"
                        onClick={() => {
                          setSubjectName(autoDetected.subjectName!)
                          if (autoDetected.subjectCode) setSubjectCode(autoDetected.subjectCode)
                        }}
                        className={`text-[10px] font-medium px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                          subjectName === autoDetected.subjectName
                            ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                            : 'bg-prevu-bg/80 border-prevu-surface-light text-prevu-text-muted hover:text-white hover:border-prevu-accent/50'
                        }`}
                      >
                        {subjectName === autoDetected.subjectName ? '✓ ' : '+ '}Subject: {autoDetected.subjectName}
                      </button>
                    )}
                    {autoDetected.category && (
                      <button
                        type="button"
                        onClick={() => {
                          setUploadCategory(autoDetected.category!)
                          if (autoDetected.materialType) setMaterialType(autoDetected.materialType)
                          if (autoDetected.examType) setExamType(autoDetected.examType)
                        }}
                        className={`text-[10px] font-medium px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                          uploadCategory === autoDetected.category
                            ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                            : 'bg-prevu-bg/80 border-prevu-surface-light text-prevu-text-muted hover:text-white hover:border-prevu-accent/50'
                        }`}
                      >
                        {uploadCategory === autoDetected.category ? '✓ ' : '+ '}
                        {autoDetected.materialType || autoDetected.examType || (autoDetected.category === 'study_material' ? 'Study Material' : 'Exam Paper')}
                      </button>
                    )}
                    {autoDetected.semester && (
                      <button
                        type="button"
                        onClick={() => {
                          if (autoDetected.year) setSelectedYear(autoDetected.year)
                          setSelectedSemester(autoDetected.semester!)
                        }}
                        className={`text-[10px] font-medium px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                          selectedSemester === autoDetected.semester
                            ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                            : 'bg-prevu-bg/80 border-prevu-surface-light text-prevu-text-muted hover:text-white hover:border-prevu-accent/50'
                        }`}
                      >
                        {selectedSemester === autoDetected.semester ? '✓ ' : '+ '}Year {autoDetected.year || Math.ceil(autoDetected.semester / 2)} · Sem {autoDetected.semester}
                      </button>
                    )}
                    {autoDetected.examYear && (
                      <button
                        type="button"
                        onClick={() => setExamYear(autoDetected.examYear!)}
                        className={`text-[10px] font-medium px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                          examYear === autoDetected.examYear
                            ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                            : 'bg-prevu-bg/80 border-prevu-surface-light text-prevu-text-muted hover:text-white hover:border-prevu-accent/50'
                        }`}
                      >
                        {examYear === autoDetected.examYear ? '✓ ' : '+ '}Year: {autoDetected.examYear}
                      </button>
                    )}
                    {autoDetected.unit && (
                      <button
                        type="button"
                        onClick={() => setUnitNumber(autoDetected.unit!)}
                        className={`text-[10px] font-medium px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                          unitNumber === autoDetected.unit
                            ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                            : 'bg-prevu-bg/80 border-prevu-surface-light text-prevu-text-muted hover:text-white hover:border-prevu-accent/50'
                        }`}
                      >
                        {unitNumber === autoDetected.unit ? '✓ ' : '+ '}{autoDetected.unit}
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Year & Semester Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-prevu-text-muted" htmlFor="year">
                    Academic Year
                  </label>
                  <select 
                    id="year" 
                    value={selectedYear}
                    onChange={(e) => {
                      const yr = Number(e.target.value)
                      markFieldTouched('year')
                      markFieldTouched('semester')
                      setSelectedYear(yr)
                      setSelectedSemester(yr * 2 - 1)
                    }}
                    className="w-full px-3 py-2.5 bg-prevu-bg border border-prevu-surface-light rounded-xl text-sm text-prevu-text focus:outline-none focus:border-prevu-accent transition-colors cursor-pointer"
                  >
                    {[1, 2, 3, 4].map(y => (
                      <option key={y} value={y}>Year {y}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-prevu-text-muted" htmlFor="semester">
                    Semester
                  </label>
                  <select 
                    id="semester" 
                    value={selectedSemester}
                    onChange={(e) => {
                      markFieldTouched('semester')
                      setSelectedSemester(Number(e.target.value))
                    }}
                    className="w-full px-3 py-2.5 bg-prevu-bg border border-prevu-surface-light rounded-xl text-sm text-prevu-text focus:outline-none focus:border-prevu-accent transition-colors cursor-pointer"
                  >
                    {[selectedYear * 2 - 1, selectedYear * 2].map(s => (
                      <option key={s} value={s}>Semester {s}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Subject Name & Subject Code */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-prevu-text-muted" htmlFor="subject_name">
                      Subject Name
                    </label>
                    <span className="text-[11px] text-prevu-accent font-medium">Write or select</span>
                  </div>
                  <div className="relative">
                    <BookOpen className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-prevu-text-muted" />
                    <input 
                      type="text"
                      id="subject_name"
                      value={subjectName}
                      onChange={(e) => {
                        markFieldTouched('subjectName')
                        setSubjectName(e.target.value)
                      }}
                      placeholder="e.g. Operating Systems, DBMS, DSA..."
                      list="subjects-datalist"
                      required
                      className="w-full pl-10 pr-3 py-2.5 bg-prevu-bg border border-prevu-surface-light rounded-xl text-sm text-prevu-text placeholder:text-prevu-text-muted/40 focus:outline-none focus:border-prevu-accent transition-colors"
                    />
                    <datalist id="subjects-datalist">
                      {suggestedSubjects.map(s => (
                        <option key={s.id} value={s.name}>{s.code}</option>
                      ))}
                    </datalist>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-prevu-text-muted" htmlFor="subject_code">
                    Code <span className="text-prevu-text-muted/60 font-normal">(Optional)</span>
                  </label>
                  <input 
                    type="text"
                    id="subject_code"
                    value={subjectCode}
                    onChange={(e) => {
                      markFieldTouched('subjectCode')
                      setSubjectCode(e.target.value.toUpperCase())
                    }}
                    placeholder="e.g. 21CS201"
                    className="w-full px-3 py-2.5 bg-prevu-bg border border-prevu-surface-light rounded-xl text-sm text-prevu-text placeholder:text-prevu-text-muted/40 focus:outline-none focus:border-prevu-accent transition-colors font-mono uppercase"
                  />
                </div>
              </div>

              {/* Dynamic Row: Reappear Type OR Study Material Type OR Regular Exam Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {isReappear ? (
                  /* Figma-style Reappear Resource Type Selector */
                  <div className="space-y-1.5 sm:col-span-1">
                    <FigmaDropdown
                      label={reappearSubCategory === 'pyq' ? 'Reappear PYQ Type' : 'Study Material Category'}
                      value={reappearType}
                      onChange={(val) => setReappearType(val)}
                      options={reappearSubCategory === 'pyq' ? REAPPEAR_PYQ_OPTIONS : REAPPEAR_STUDY_MATERIAL_OPTIONS}
                      variant={reappearSubCategory === 'pyq' ? 'amber' : 'emerald'}
                      icon={reappearSubCategory === 'pyq' ? <FileText className="w-4 h-4 text-amber-400" /> : <BookOpen className="w-4 h-4 text-emerald-400" />}
                      required
                    />
                  </div>
                ) : isStudy ? (
                  /* Figma-style Study Material Type Selector */
                  <div className="space-y-1.5 sm:col-span-1">
                    <FigmaDropdown
                      label="Study Material Type"
                      value={materialType}
                      onChange={(val) => {
                        markFieldTouched('materialType')
                        setMaterialType(val)
                      }}
                      options={STUDY_MATERIAL_OPTIONS}
                      variant="emerald"
                      icon={<BookOpen className="w-4 h-4 text-emerald-400" />}
                      required
                    />
                  </div>
                ) : (
                  /* Figma-style Exam Type Selector (MST1, MST2, EST) */
                  <div className="space-y-1.5 sm:col-span-1">
                    <FigmaDropdown
                      label="Exam Type"
                      value={examType}
                      onChange={(val) => {
                        markFieldTouched('examType')
                        setExamType(val)
                      }}
                      options={EXAM_TYPE_OPTIONS}
                      variant="violet"
                      icon={<Layers className="w-4 h-4 text-prevu-accent" />}
                      required
                    />
                  </div>
                )}

                {/* Academic Session / Exam Year with Figma Dropdown */}
                <div className="space-y-1.5 sm:col-span-1">
                  <FigmaDropdown
                    label={isReappear ? 'Target Academic Year' : (isStudy ? 'Academic Session / Year' : 'Exam Year')}
                    value={examYear}
                    onChange={(val) => {
                      markFieldTouched('examYear')
                      setExamYear(Number(val))
                    }}
                    options={EXAM_YEAR_OPTIONS}
                    variant={isReappear ? 'amber' : (isStudy ? 'emerald' : 'violet')}
                    icon={<Calendar className="w-4 h-4 text-prevu-text-muted" />}
                    required
                  />
                </div>
              </div>

              {/* Unit Selector — only for Study Material */}
              {isStudy && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-emerald-400" htmlFor="unit_number">
                      Unit
                    </label>
                    <span className="text-[10px] font-mono text-emerald-400/80">Which unit does this cover?</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['Unit 1', 'Unit 2', 'Unit 3', 'Unit 4', 'Unit 5', 'All Units'].map((u) => (
                      <button
                        key={u}
                        type="button"
                        onClick={() => {
                          markFieldTouched('unit')
                          setUnitNumber(u)
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-150 cursor-pointer ${
                          unitNumber === u
                            ? 'bg-emerald-600 border-emerald-500 text-white shadow-md shadow-emerald-500/20'
                            : 'bg-prevu-bg border-prevu-surface-light text-prevu-text-muted hover:border-emerald-500/50 hover:text-emerald-300'
                        }`}
                      >
                        {u}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 3A. File Upload Box (Active when contributionFormat === 'file') */}
              {contributionFormat === 'file' && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <label className="text-xs font-semibold text-prevu-text-muted" htmlFor="file">
                        {isStudy ? 'Document / Notes Files' : 'Question Paper Files'}
                      </label>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        {files.length} / 3 Files Selected
                      </span>
                    </div>
                    <span className="text-[10px] text-prevu-text-muted font-mono">Upload 1 to 3 files (Max 50MB each)</span>
                  </div>

                  {/* Selected Files List */}
                  {files.length > 0 && (
                    <div className="space-y-2 p-3 rounded-2xl bg-prevu-bg/90 border border-prevu-surface-light">
                      {files.map((f, idx) => {
                        const quality = qualityMap[f.name]
                        const isImage = f.type.startsWith('image/')
                        return (
                          <div
                            key={idx}
                            className="p-3 rounded-xl bg-prevu-surface/60 border border-emerald-500/30 text-xs space-y-2 transition-all"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="w-6 h-6 rounded-lg bg-emerald-600/30 text-emerald-300 flex items-center justify-center text-[10px] font-mono font-bold shrink-0">
                                  #{idx + 1}
                                </span>
                                <div className="min-w-0">
                                  <p className="font-semibold text-white truncate max-w-[220px] sm:max-w-xs">{f.name}</p>
                                  <p className="text-[10px] font-mono text-prevu-text-muted">{(f.size / (1024 * 1024)).toFixed(2)} MB</p>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleRemoveFile(idx)}
                                className="p-1 rounded-lg text-prevu-text-muted hover:text-red-400 hover:bg-red-500/10 transition-colors text-xs font-bold cursor-pointer"
                                title="Remove file"
                              >
                                ✕
                              </button>
                            </div>

                            {/* Scan Quality & Readability Indicator (Feature 5) */}
                            {isImage && quality && (
                              <div className="pt-2 border-t border-prevu-surface-light/60">
                                {!quality.isAcceptable ? (
                                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 p-2 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-300">
                                    <div className="flex items-start gap-1.5 min-w-0 text-[11px]">
                                      <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                                      <span>
                                        {quality.issues[0]} <span className="font-mono text-[10px] text-amber-400">({quality.score}% Score)</span>
                                      </span>
                                    </div>
                                    <Button
                                      type="button"
                                      size="sm"
                                      variant="outline"
                                      onClick={() => handleEnhanceFile(idx)}
                                      disabled={enhancingIndex === idx}
                                      className="h-7 text-[10px] font-bold border-amber-500/40 text-amber-300 hover:bg-amber-500/20 shrink-0"
                                    >
                                      {enhancingIndex === idx ? (
                                        <>
                                          <Loader2 className="w-3 h-3 animate-spin mr-1" />
                                          <span>Enhancing...</span>
                                        </>
                                      ) : (
                                        <>
                                          <Sparkles className="w-3 h-3 mr-1 text-amber-400" />
                                          <span>Auto-Enhance Contrast</span>
                                        </>
                                      )}
                                    </Button>
                                  </div>
                                ) : (
                                  <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 px-1 font-medium">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                    <span>Scan sharpness & readability verified (Clarity: {quality.score}%)</span>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  )}

                  {/* Drag-and-drop zone / file picker */}
                  {files.length < 3 ? (
                    <SnowCap block depth={8} overhang={2.5} radius={16} buildTime={7}>
                    <div
                      ref={dropZoneRef}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className={`relative w-full group flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-200 select-none ${
                        isDragging
                          ? isStudy
                            ? 'border-emerald-400 bg-emerald-500/10 scale-[1.01]'
                            : 'border-prevu-accent bg-prevu-accent/10 scale-[1.01]'
                          : 'border-prevu-surface-light bg-prevu-bg/60 hover:border-prevu-accent/50 hover:bg-prevu-surface/30'
                      }`}
                    >
                      {/* Hidden real file input */}
                      <input
                        ref={fileInputRef}
                        type="file"
                        id="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
                        onChange={handleFileChange}
                        className="hidden"
                      />

                      {/* Icon */}
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-200 ${
                        isDragging
                          ? isStudy ? 'bg-emerald-500/20 text-emerald-300' : 'bg-prevu-accent/20 text-prevu-accent'
                          : 'bg-prevu-surface-light text-prevu-text-muted group-hover:text-prevu-accent group-hover:bg-prevu-accent/10'
                      }`}>
                        <CloudUpload className="w-6 h-6" />
                      </div>

                      {/* Text */}
                      <div className="text-center space-y-1 pointer-events-none">
                        <p className={`text-sm font-bold transition-colors ${
                          isDragging
                            ? isStudy ? 'text-emerald-300' : 'text-prevu-accent'
                            : 'text-prevu-text group-hover:text-white'
                        }`}>
                          {isDragging ? 'Release to add files' : 'Drag & drop files here'}
                        </p>
                        <p className="text-[11px] text-prevu-text-muted">
                          or <span className={`font-semibold ${ isStudy ? 'text-emerald-400' : 'text-prevu-accent' }`}>click to browse</span>
                        </p>
                      </div>

                      {/* Hints row */}
                      <div className="flex items-center gap-3 mt-1">
                        <span className="flex items-center gap-1 px-2 py-1 rounded-lg bg-prevu-surface-light/60 text-[10px] text-prevu-text-muted font-mono">
                          <Clipboard className="w-3 h-3" /> Ctrl+V to paste
                        </span>
                        <span className="flex items-center gap-1 px-2 py-1 rounded-lg bg-prevu-surface-light/60 text-[10px] text-prevu-text-muted font-mono">
                          Max 50 MB · up to 3 files
                        </span>
                      </div>

                      {/* Accepted types */}
                      <p className="text-[10px] text-prevu-text-muted/60 font-mono">
                        PDF · JPG · PNG · DOC · XLS · PPT
                      </p>
                    </div>
                    </SnowCap>
                  ) : (
                    <div className="p-2.5 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-center text-xs text-emerald-300">
                      Maximum 3 files reached. Remove a file above to replace it.
                    </div>
                  )}

                  {/* Duplicate Detection Alert */}
                  {duplicateData && !duplicateAcknowledged && (
                    <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl space-y-3">
                      <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>Possible Duplicate Resource Detected</span>
                      </div>
                      
                      <div className="text-xs text-prevu-text-muted space-y-1 bg-prevu-bg/80 p-3 rounded-xl border border-prevu-surface-light">
                        <p className="text-white font-semibold">
                          {duplicateData.subjects?.name || 'Resource'} {duplicateData.subjects?.code ? `(${duplicateData.subjects.code})` : ''} — {duplicateData.exam_year} {duplicateData.exam_types?.name || 'File'}
                        </p>
                        <p className="text-[11px] font-mono text-prevu-text-muted truncate">
                          File: {duplicateData.original_filename}
                        </p>
                      </div>

                      <p className="text-[11px] text-prevu-text-muted leading-relaxed">
                        A file with the identical fingerprint already exists in the vault. If this is a revised version, clearer scan, or additional chapter notes, click <strong>Upload Anyway</strong> to proceed.
                      </p>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <Button size="sm" variant="outline" asChild className="h-8 text-xs border-amber-500/40 text-amber-300 hover:bg-amber-500/15">
                          <a href={`/paper/${duplicateData.id}`} target="_blank" rel="noopener noreferrer">
                            <Eye className="w-3.5 h-3.5 mr-1" /> View Existing
                          </a>
                        </Button>
                        <Button 
                          type="button" 
                          size="sm" 
                          onClick={() => setDuplicateAcknowledged(true)} 
                          className="h-8 text-xs bg-amber-500 text-black font-bold hover:bg-amber-400"
                        >
                          Upload Anyway
                        </Button>
                        <Button 
                          type="button" 
                          size="sm" 
                          variant="ghost" 
                          onClick={() => {
                            setFiles([])
                            setFileHash('')
                            setDuplicateData(null)
                            setDuplicateAcknowledged(false)
                            const el = document.getElementById('file') as HTMLInputElement
                            if (el) el.value = ''
                          }} 
                          className="h-8 text-xs text-prevu-text-muted hover:text-white"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}

                  {duplicateData && duplicateAcknowledged && (
                    <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-between text-xs text-amber-300">
                      <span className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-amber-400" />
                        <span>Duplicate acknowledged. Your upload will be submitted for moderation review.</span>
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* 3B. Google Drive Contribution Box (Active when contributionFormat === 'gdrive') */}
              {contributionFormat === 'gdrive' && (
                <div className="space-y-4 p-4 rounded-2xl bg-[#090d13] border border-emerald-500/30">
                  <div className="flex items-center justify-between pb-2 border-b border-prevu-surface-light/50">
                    <div className="flex items-center gap-2">
                      <FolderOpen className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                        Google Drive Resource Sharing
                      </span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                      Direct Access
                    </span>
                  </div>

                  {/* Drive Scope: Single Subject vs Semester All-in-One Mega Drive */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-prevu-text-muted uppercase">
                      Drive Coverage Scope
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setGdriveScope('subject')}
                        className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                          gdriveScope === 'subject'
                            ? 'bg-emerald-500/15 border-emerald-500/50 text-white shadow-sm'
                            : 'bg-prevu-bg border-prevu-surface-light text-prevu-text-muted hover:text-white'
                        }`}
                      >
                        <div className="font-bold flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Single Subject Drive</span>
                        </div>
                        <div className="text-[10px] text-prevu-text-muted font-normal mt-0.5">
                          Files or folders for chosen course
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setGdriveScope('semester_bundle')}
                        className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                          gdriveScope === 'semester_bundle'
                            ? 'bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border-cyan-500/50 text-white shadow-sm'
                            : 'bg-prevu-bg border-prevu-surface-light text-prevu-text-muted hover:text-white'
                        }`}
                      >
                        <div className="font-bold flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Semester All-in-One Mega Drive</span>
                        </div>
                        <div className="text-[10px] text-prevu-text-muted font-normal mt-0.5">
                          Complete notes &amp; PYQs for Sem {selectedSemester}
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Google Drive Link Input with Live Validation */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-mono text-prevu-text-muted uppercase" htmlFor="gdrive-url">
                        Google Drive URL *
                      </label>
                      {gdriveUrl && (
                        <span className={`text-[10px] font-mono flex items-center gap-1 font-bold ${
                          parseGDriveUrl(gdriveUrl).isValid ? 'text-emerald-400' : 'text-amber-400'
                        }`}>
                          {parseGDriveUrl(gdriveUrl).isValid ? (
                            <>
                              <CheckCircle2 className="w-3 h-3" />
                              <span>Valid Drive Link</span>
                            </>
                          ) : (
                            <>
                              <AlertCircle className="w-3 h-3" />
                              <span>drive.google.com required</span>
                            </>
                          )}
                        </span>
                      )}
                    </div>

                    <div className="relative">
                      <input
                        id="gdrive-url"
                        type="url"
                        value={gdriveUrl}
                        onChange={(e) => setGdriveUrl(e.target.value)}
                        placeholder="https://drive.google.com/drive/folders/... or /file/d/..."
                        className="w-full px-3 py-2 text-xs rounded-xl bg-prevu-bg border border-prevu-surface-light text-white placeholder:text-prevu-text-muted/50 focus:outline-none focus:border-emerald-500/60 font-mono"
                      />
                    </div>

                    {/* Sharing Permission Notice Banner */}
                    <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-2 text-[11px] text-amber-300">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        <strong>Sharing setting required:</strong> Right-click folder in Google Drive &rarr; Share &rarr; Set General Access to <strong>&ldquo;Anyone with the link can view&rdquo;</strong> so peers can access it.
                      </span>
                    </div>
                  </div>

                  {/* Resource Title Input */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-prevu-text-muted uppercase" htmlFor="gdrive-title">
                      Folder / Resource Title *
                    </label>
                    <input
                      id="gdrive-title"
                      type="text"
                      value={gdriveTitle}
                      onChange={(e) => setGdriveTitle(e.target.value)}
                      placeholder={gdriveScope === 'semester_bundle' ? `e.g. Semester ${selectedSemester} CSE All Subjects Notes & PYQs Mega Drive` : 'e.g. Operating Systems Complete Lecture Slides & Handwritten Notes'}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-prevu-bg border border-prevu-surface-light text-white placeholder:text-prevu-text-muted/50 focus:outline-none focus:border-emerald-500/60"
                    />
                  </div>

                  {/* Description / Contents Overview */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-prevu-text-muted uppercase" htmlFor="gdrive-desc">
                      Included Topics &amp; Contents (Optional)
                    </label>
                    <textarea
                      id="gdrive-desc"
                      rows={2}
                      value={gdriveDescription}
                      onChange={(e) => setGdriveDescription(e.target.value)}
                      placeholder="e.g. Contains Unit 1 to 5 PPTs, 2021-2024 solved EST papers, and lab manual solutions."
                      className="w-full px-3 py-2 text-xs rounded-xl bg-prevu-bg border border-prevu-surface-light text-white placeholder:text-prevu-text-muted/50 focus:outline-none focus:border-emerald-500/60 resize-none font-mono"
                    />
                  </div>
                </div>
              )}

              {/* 3C. YouTube Recommendation Box (Active when contributionFormat === 'youtube') */}
              {contributionFormat === 'youtube' && (
                <div className="space-y-4 p-4 rounded-2xl bg-[#090d13] border border-red-500/30">
                  <div className="flex items-center justify-between pb-2 border-b border-prevu-surface-light/50">
                    <div className="flex items-center gap-2">
                      <YouTubeIcon className="w-4 h-4 text-red-400" />
                      <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                        YouTube Video / Playlist Recommendation
                      </span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-red-500/10 text-red-300 border border-red-500/30">
                      Peer Curated
                    </span>
                  </div>

                  {/* YouTube Link Input with Live Preview */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-mono text-prevu-text-muted uppercase" htmlFor="youtube-url">
                        YouTube Video or Playlist URL *
                      </label>
                      {youtubeUrl && (
                        <span className={`text-[10px] font-mono flex items-center gap-1 font-bold ${
                          parseYouTubeUrl(youtubeUrl).isValid ? 'text-emerald-400' : 'text-amber-400'
                        }`}>
                          {parseYouTubeUrl(youtubeUrl).isValid ? (
                            <>
                              <CheckCircle2 className="w-3 h-3" />
                              <span>{parseYouTubeUrl(youtubeUrl).isPlaylist ? 'Valid Playlist' : 'Valid Video'}</span>
                            </>
                          ) : (
                            <>
                              <AlertCircle className="w-3 h-3" />
                              <span>youtube.com/watch or youtu.be required</span>
                            </>
                          )}
                        </span>
                      )}
                    </div>

                    <input
                      id="youtube-url"
                      type="url"
                      value={youtubeUrl}
                      onChange={(e) => setYoutubeUrl(e.target.value)}
                      placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
                      className="w-full px-3 py-2 text-xs rounded-xl bg-prevu-bg border border-prevu-surface-light text-white placeholder:text-prevu-text-muted/50 focus:outline-none focus:border-red-500/60 font-mono"
                    />
                  </div>

                  {/* Live Video Preview Card */}
                  {parseYouTubeUrl(youtubeUrl).isValid && (
                    <div className="p-3 rounded-xl bg-prevu-bg border border-prevu-surface-light flex items-center gap-3">
                      {parseYouTubeUrl(youtubeUrl).thumbnailUrl ? (
                        <div className="relative w-28 h-16 rounded-lg overflow-hidden bg-black shrink-0 border border-white/10">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={parseYouTubeUrl(youtubeUrl).thumbnailUrl!}
                            alt="Video thumbnail"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                            <Play className="w-5 h-5 text-white drop-shadow-md" />
                          </div>
                        </div>
                      ) : (
                        <div className="w-28 h-16 rounded-lg bg-red-950/40 border border-red-500/30 flex items-center justify-center shrink-0">
                          <YouTubeIcon className="w-6 h-6 text-red-400" />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-white truncate">
                          {youtubeTitle || 'Ready to embed in subject hub'}
                        </div>
                        <div className="text-[10px] font-mono text-prevu-text-muted mt-0.5">
                          {youtubeChannel ? `Channel: ${youtubeChannel}` : 'Select or enter channel name below'}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Popular Channel Quick Select Pills */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-prevu-text-muted uppercase">
                      Channel / Creator Name
                    </label>
                    <input
                      type="text"
                      value={youtubeChannel}
                      onChange={(e) => setYoutubeChannel(e.target.value)}
                      placeholder="e.g. Gate Smashers, Neso Academy, Abdul Bari"
                      className="w-full px-3 py-2 text-xs rounded-xl bg-prevu-bg border border-prevu-surface-light text-white placeholder:text-prevu-text-muted/50 focus:outline-none focus:border-red-500/60"
                    />
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="text-[10px] font-mono text-prevu-text-muted">Quick select:</span>
                      {['Gate Smashers', 'Neso Academy', 'Knowledge Gate', 'Abdul Bari', "Jenny's Lectures", 'Bhagwan Singh Vishwakarma'].map(ch => (
                        <button
                          key={ch}
                          type="button"
                          onClick={() => setYoutubeChannel(ch)}
                          className={`px-2 py-0.5 rounded-md text-[10px] font-mono border transition-colors cursor-pointer ${
                            youtubeChannel === ch
                              ? 'bg-red-500/20 border-red-500/50 text-red-300 font-bold'
                              : 'bg-prevu-surface/60 border-prevu-surface-light text-prevu-text-muted hover:text-white'
                          }`}
                        >
                          {ch}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Lecture Title Input */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-prevu-text-muted uppercase" htmlFor="youtube-title">
                      Lecture / Playlist Title *
                    </label>
                    <input
                      id="youtube-title"
                      type="text"
                      value={youtubeTitle}
                      onChange={(e) => setYoutubeTitle(e.target.value)}
                      placeholder="e.g. CPU Scheduling Algorithms (FCFS, SJF, Round Robin) with Solved Numericals"
                      className="w-full px-3 py-2 text-xs rounded-xl bg-prevu-bg border border-prevu-surface-light text-white placeholder:text-prevu-text-muted/50 focus:outline-none focus:border-red-500/60"
                    />
                  </div>

                  {/* Covered Units / Notes */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-prevu-text-muted uppercase" htmlFor="youtube-desc">
                      Key Concepts Covered (Optional)
                    </label>
                    <textarea
                      id="youtube-desc"
                      rows={2}
                      value={youtubeDescription}
                      onChange={(e) => setYoutubeDescription(e.target.value)}
                      placeholder="e.g. Covers Unit 2 processes and thread states with clear diagrams. Perfect for MST exam."
                      className="w-full px-3 py-2 text-xs rounded-xl bg-prevu-bg border border-prevu-surface-light text-white placeholder:text-prevu-text-muted/50 focus:outline-none focus:border-red-500/60 resize-none font-mono"
                    />
                  </div>
                </div>
              )}
              
              {/* Active Upload Processing & Percentage Card */}
              {isUploading && (
                <div className="p-4 rounded-2xl bg-prevu-bg/95 border border-prevu-surface-light shadow-2xl space-y-3.5 backdrop-blur-xl animate-in fade-in duration-300">
                  {/* Top Status Header & Percent Badge */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                        uploadProgress >= 100
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : isStudy
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : 'bg-prevu-accent/15 text-prevu-accent'
                      }`}>
                        {uploadProgress >= 100 ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 animate-bounce" />
                        ) : (
                          <Loader2 className="w-5 h-5 animate-spin" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <h4 className="text-xs font-bold text-white">
                            {uploadProgress >= 100 
                              ? 'Upload Complete!' 
                              : uploadStage === 'preparing'
                                ? 'Initializing Vault Session'
                                : uploadStage === 'finalizing'
                                  ? 'Cataloging Resource'
                                  : 'Transferring to Prevu Vault'}
                          </h4>
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-mono font-medium bg-prevu-surface-light text-prevu-text-muted border border-prevu-surface-light/60">
                            {uploadStage === 'preparing' ? 'Step 1 of 3' : uploadStage === 'uploading' ? 'Step 2 of 3' : 'Step 3 of 3'}
                          </span>
                        </div>
                        <p className="text-[11px] text-prevu-text-muted truncate max-w-[260px] sm:max-w-md">
                          {uploadProgressText}
                        </p>
                      </div>
                    </div>

                    {/* Prominent Real-Time Percentage Display */}
                    <div className="text-right shrink-0">
                      <span className={`text-2xl sm:text-3xl font-black font-mono tracking-tight ${
                        uploadProgress >= 100
                          ? 'text-emerald-400'
                          : isStudy
                            ? 'text-emerald-400'
                            : 'text-prevu-accent'
                      }`}>
                        {uploadProgress}%
                      </span>
                    </div>
                  </div>

                  {/* Primary Progress Bar with Live Shimmer */}
                  <div className="space-y-1.5">
                    <div className="w-full h-3 bg-prevu-surface rounded-full overflow-hidden p-0.5 border border-prevu-surface-light relative">
                      <div 
                        className={`h-full rounded-full transition-all duration-300 ease-out relative overflow-hidden ${
                          uploadProgress >= 100
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                            : isStudy
                              ? 'bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-400'
                              : 'bg-gradient-to-r from-emerald-600 via-prevu-accent to-fuchsia-500'
                        }`}
                        style={{ width: `${Math.max(4, uploadProgress)}%` }}
                      >
                        {/* Animated striped shimmer on the progress bar */}
                        <div className="absolute inset-0 animate-progress-stripes opacity-30" />
                      </div>
                    </div>

                    {/* Real-time Byte Stats & Secure Notice */}
                    <div className="flex items-center justify-between text-[10px] font-mono text-prevu-text-muted pt-0.5">
                      <span>
                        {totalBytesOverall > 0 ? (
                          `${formatBytes(totalBytesUploaded)} of ${formatBytes(totalBytesOverall)} transferred`
                        ) : (
                          'Calculating payload size...'
                        )}
                      </span>
                      <span className="flex items-center gap-1 text-prevu-text-muted/80">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Secure SSL Stream
                      </span>
                    </div>
                  </div>

                  {/* Multi-file Progress Breakdown */}
                  {files.length > 1 && (
                    <div className="space-y-1.5 pt-1.5 border-t border-prevu-surface-light/60">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-prevu-text-muted flex items-center justify-between">
                        <span>Documents Progress</span>
                        <span>{files.length} Files Total</span>
                      </div>
                      {files.map((file, idx) => {
                        const filePercent = fileProgressMap[file.name] ?? 0
                        const isDone = filePercent >= 100
                        const isCurrent = idx === currentFileIndex && uploadStage === 'uploading'
                        return (
                          <div 
                            key={idx} 
                            className={`flex items-center justify-between text-[11px] p-2 rounded-xl transition-colors ${
                              isCurrent
                                ? 'bg-prevu-surface/80 border border-prevu-accent/40 shadow-sm'
                                : 'bg-prevu-surface/40 border border-prevu-surface-light/40'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span className={`w-4 h-4 rounded flex items-center justify-center text-[9px] font-mono font-bold shrink-0 ${
                                isDone 
                                  ? 'bg-emerald-500/20 text-emerald-400' 
                                  : isCurrent 
                                    ? isStudy ? 'bg-emerald-500/20 text-emerald-300 animate-pulse' : 'bg-prevu-accent/20 text-prevu-accent animate-pulse' 
                                    : 'bg-prevu-surface text-prevu-text-muted'
                              }`}>
                                {isDone ? '✓' : idx + 1}
                              </span>
                              <span className="text-white truncate max-w-[200px] sm:max-w-xs">{file.name}</span>
                            </div>
                            <span className={`font-mono text-[10px] font-semibold shrink-0 ml-2 ${
                              isDone 
                                ? 'text-emerald-400' 
                                : isCurrent 
                                  ? isStudy ? 'text-emerald-300' : 'text-prevu-accent' 
                                  : 'text-prevu-text-muted'
                            }`}>
                              {isDone ? '100% ✓' : isCurrent ? `${filePercent}%` : 'Queued'}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  )}

                  {/* Friendly Reassurance Note */}
                  <div className="flex items-center gap-2 text-[10px] text-prevu-text-muted/80 bg-prevu-surface/40 px-3 py-2 rounded-xl border border-prevu-surface-light/40">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
                    <span>Please keep this window open while processing and uploading to the cloud.</span>
                  </div>
                </div>
              )}

              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/25 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs text-red-400">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                  {(error.toLowerCase().includes('log in') || error.toLowerCase().includes('expired')) && (
                    <a
                      href="/login?redirect=/upload"
                      className="px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-500/40 font-bold text-xs shrink-0 transition-colors inline-flex items-center gap-1 self-start sm:self-auto"
                    >
                      <span>Log In Again</span>
                      <span>&rarr;</span>
                    </a>
                  )}
                </div>
              )}
            </form>
          </CardContent>

          <CardFooter className="pt-2">
            <Button 
              type="submit" 
              form="upload-form" 
              className={`w-full py-3 text-sm flex items-center justify-center gap-2 font-bold shadow-lg transition-all ${
                contributionFormat === 'gdrive'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-500/25 cursor-pointer'
                  : contributionFormat === 'youtube'
                    ? 'bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white shadow-red-500/25 cursor-pointer'
                    : isReappear
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black shadow-amber-500/25 cursor-pointer'
                      : isStudy 
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-500/25 cursor-pointer' 
                        : 'shadow-prevu-accent/25 cursor-pointer'
              }`}
              disabled={
                isUploading ||
                (contributionFormat === 'file' && (files.length === 0 || !subjectName.trim() || (!!duplicateData && !duplicateAcknowledged))) ||
                (contributionFormat === 'gdrive' && (!gdriveUrl.trim() || !gdriveTitle.trim() || (gdriveScope !== 'semester_bundle' && !subjectName.trim()))) ||
                (contributionFormat === 'youtube' && (!youtubeUrl.trim() || !youtubeTitle.trim() || !subjectName.trim()))
              }
            >
              {isUploading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Processing Upload ({uploadProgress}%)...</span>
                </>
              ) : contributionFormat === 'gdrive' ? (
                <>
                  <FolderOpen className="w-4 h-4" />
                  <span>Publish Google Drive Resource</span>
                </>
              ) : contributionFormat === 'youtube' ? (
                <>
                  <YouTubeIcon className="w-4 h-4" />
                  <span>Recommend YouTube Lecture</span>
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4" />
                  <span>
                    {isReappear
                      ? `Submit Reappear Resource (${files.length} file${files.length === 1 ? '' : 's'})`
                      : isStudy 
                        ? `Submit Study Material (${files.length} file${files.length === 1 ? '' : 's'})` 
                        : `Submit Question Paper (${files.length} file${files.length === 1 ? '' : 's'})`}
                  </span>
                </>
              )}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}

export default function UploadPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-[80vh] items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-prevu-accent" />
      </div>
    }>
      <UploadFormContent />
    </Suspense>
  )
}
