'use client'

import React, { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Calculator,
  Sparkles,
  RotateCcw,
  Plus,
  Trash2,
  Printer,
  FileDown,
  ArrowRight,
  Zap,
  GraduationCap,
  Target,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Info,
  Lock,
  LogIn,
  UserPlus,
} from 'lucide-react'
import {
  ScoreReportData,
  downloadScoreReportPdf,
  printScoreReport,
} from '@/lib/calculator/reportExport'
import {
  CourseTypeId,
  GRADE_POINTS_MAP,
  GRADE_SCALE,
  MARKING_PATTERNS,
  SgpaCourseRow,
  calculatePatternBreakdown,
  calculateSgpa,
  estimateGradeFromPercentage,
} from '@/lib/calculator/cuMarkingEngine'

export interface CalculatorPresetSubject {
  name: string
  code?: string
  semester?: number
  credits?: number
}

export interface LatestCbtAttemptSummary {
  subjectCode: string
  subjectName: string
  score: number
  totalQuestions: number
  percentage: number
}

interface CalculatorClientProps {
  isAuthenticated?: boolean
  userName?: string
  defaultSemester?: number
  defaultYear?: number
  dbSemesterSubjects?: CalculatorPresetSubject[]
  latestCbtAttempt?: LatestCbtAttemptSummary | null
  initialTab?: 'marks' | 'basket' | 'sgpa' | 'cgpa' | 'rules'
  initialCourseType?: CourseTypeId
  initialPatternId?: string
}

type CalcTab = 'marks' | 'basket' | 'sgpa' | 'cgpa' | 'rules'

const STORAGE_KEY = 'prevu_calculator_state_v1'

function PredictionDisclaimer() {
  return (
    <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.06] px-3 py-2.5 flex items-start gap-2 text-[11px] text-amber-200/90 leading-relaxed">
      <Info className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
      <div>
        <span className="font-semibold text-amber-300">Estimated Prediction Only:</span>{' '}
        These marks, grades, and GPA values are approximate projections based on standard weightages and may vary slightly higher or lower than your official CUIMS result due to relative grading curves, normalization, and rounding.
      </div>
    </div>
  )
}

export default function CalculatorClient({
  isAuthenticated = false,
  userName,
  defaultSemester = 1,
  defaultYear = 1,
  dbSemesterSubjects = [],
  latestCbtAttempt = null,
  initialTab = 'marks',
  initialCourseType = 'theory',
  initialPatternId,
}: CalculatorClientProps) {
  const [activeTab, setActiveTab] = useState<CalcTab>(initialTab)

  // ------------------------------------------------------------------
  // TAB 1: INTERNAL & EXTERNAL MARKS STATE
  // ------------------------------------------------------------------
  const [selectedYearGroup, setSelectedYearGroup] = useState<'1-2' | '3-4'>(() => {
    if (initialPatternId === 'theory-first-year') return '1-2'
    if (initialPatternId === 'theory-senior') return '3-4'
    return defaultYear >= 3 ? '3-4' : '1-2'
  })
  const [courseType, setCourseType] = useState<CourseTypeId>(initialCourseType)
  const defaultPatternForYear = useMemo(() => {
    const list = MARKING_PATTERNS[courseType]
    if (initialPatternId) {
      const exact = list.find(p => p.id === initialPatternId)
      if (exact) return exact.id
    }
    const targetYear = selectedYearGroup === '1-2' ? 1 : 3
    const rec = list.find(p => p.recommendedForYears?.includes(targetYear))
    return (rec || list[0]).id
  }, [courseType, selectedYearGroup, initialPatternId])

  const [patternId, setPatternId] = useState<string>(defaultPatternForYear)
  const [rawValues, setRawValues] = useState<Record<string, string>>({})
  const [topperScale, setTopperScale] = useState<number>(100)
  const [calcSubjectName, setCalcSubjectName] = useState<string>('')
  const [calcSubjectCredits, setCalcSubjectCredits] = useState<number>(3)
  const [selectedDirectGrade, setSelectedDirectGrade] = useState<string>('A')
  const [savedBasket, setSavedBasket] = useState<
    {
      id: string
      name: string
      courseTypeLabel: string
      percentage: number
      grade: string
      point: number
      credits: number
    }[]
  >([])

  const basketSummary = useMemo(() => {
    let totalCredits = 0
    let totalWeighted = 0
    for (const item of savedBasket) {
      totalCredits += item.credits
      totalWeighted += item.credits * item.point
    }
    const sgpa = totalCredits > 0 ? totalWeighted / totalCredits : 0
    return {
      totalCredits,
      totalWeighted,
      sgpa,
      percentage: sgpa * 10,
    }
  }, [savedBasket])

  useEffect(() => {
    const list = MARKING_PATTERNS[courseType]
    if (courseType === 'theory') {
      const targetId = selectedYearGroup === '1-2' ? 'theory-first-year' : 'theory-senior'
      if (patternId !== targetId) setPatternId(targetId)
      return
    }
    if (!list.some(p => p.id === patternId)) {
      const targetYear = selectedYearGroup === '1-2' ? 1 : 3
      const rec = list.find(p => p.recommendedForYears?.includes(targetYear))
      setPatternId((rec || list[0]).id)
    }
  }, [courseType, selectedYearGroup, patternId])

  const handleYearGroupChange = (group: '1-2' | '3-4') => {
    setSelectedYearGroup(group)
    setRawValues({})
    if (courseType === 'theory') {
      setPatternId(group === '1-2' ? 'theory-first-year' : 'theory-senior')
    }
  }

  const activePattern = useMemo(() => {
    const list = MARKING_PATTERNS[courseType]
    return list.find(p => p.id === patternId) || list[0]
  }, [courseType, patternId])

  const numericValues = useMemo(() => {
    const out: Record<string, number> = {}
    for (const f of activePattern.fields) {
      const v = parseFloat(rawValues[f.id] ?? '')
      out[f.id] = isNaN(v) ? 0 : Math.min(f.max, Math.max(0, v))
    }
    return out
  }, [activePattern, rawValues])

  const breakdown = useMemo(() => {
    if (courseType === 'graded') {
      const pt = GRADE_POINTS_MAP[selectedDirectGrade] ?? 0
      const pct = pt * 10
      return {
        internalScore: pct,
        internalMax: 100,
        externalScore: 0,
        externalMax: 0,
        total: pct,
        totalMax: 100,
        percentage: pct,
        marksLost: Math.max(0, 100 - pct),
      }
    }
    return calculatePatternBreakdown(activePattern.fields, numericValues)
  }, [courseType, selectedDirectGrade, activePattern, numericValues])

  const estimatedGrade = useMemo(() => {
    if (courseType === 'graded') {
      return (
        GRADE_SCALE.find(g => g.grade === selectedDirectGrade) ||
        GRADE_SCALE[GRADE_SCALE.length - 1]
      )
    }
    return estimateGradeFromPercentage(breakdown.percentage, topperScale)
  }, [courseType, selectedDirectGrade, breakdown.percentage, topperScale])

  // ------------------------------------------------------------------
  // TAB 2: SGPA STATE
  // ------------------------------------------------------------------
  const [sgpaYear, setSgpaYear] = useState<string>(
    defaultYear >= 1 && defaultYear <= 4 ? `${defaultYear}` : '1'
  )
  const [sgpaRows, setSgpaRows] = useState<SgpaCourseRow[]>([
    { id: 'r1', name: '', credits: '', grade: '' },
    { id: 'r2', name: '', credits: '', grade: '' },
    { id: 'r3', name: '', credits: '', grade: '' },
  ])

  const sgpaSummary = useMemo(() => calculateSgpa(sgpaRows), [sgpaRows])

  // ------------------------------------------------------------------
  // TAB 3: CGPA STATE
  // ------------------------------------------------------------------
  const [cgpaMode, setCgpaMode] = useState<'quick' | 'semester'>('quick')
  const [prevCgpa, setPrevCgpa] = useState<string>('8.00')
  const [completedSems, setCompletedSems] = useState<number>(Math.max(1, Math.min(7, defaultSemester - 1 || 1)))
  const [currSgpaInput, setCurrSgpaInput] = useState<string>('8.50')
  const [semSGPAs, setSemSGPAs] = useState<string[]>(['8.10', '8.35', '8.50', '', '', '', '', ''])
  const [showFourthYearSems, setShowFourthYearSems] = useState<boolean>(defaultYear >= 4)
  const [targetCgpa, setTargetCgpa] = useState<string>('8.50')

  // Load persisted SGPA/CGPA state
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (!saved) return
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed.sgpaRows) && parsed.sgpaRows.length >= 1) setSgpaRows(parsed.sgpaRows)
      if (typeof parsed.prevCgpa === 'string') setPrevCgpa(parsed.prevCgpa)
      if (typeof parsed.completedSems === 'number') setCompletedSems(parsed.completedSems)
      if (typeof parsed.currSgpaInput === 'string') setCurrSgpaInput(parsed.currSgpaInput)
      if (Array.isArray(parsed.semSGPAs) && parsed.semSGPAs.length === 8) setSemSGPAs(parsed.semSGPAs)
      if (typeof parsed.targetCgpa === 'string') setTargetCgpa(parsed.targetCgpa)
      if (Array.isArray(parsed.savedBasket)) setSavedBasket(parsed.savedBasket)
    } catch {
      // Ignore corrupt storage
    }
  }, [])

  // Persist SGPA/CGPA state
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ sgpaRows, prevCgpa, completedSems, currSgpaInput, semSGPAs, targetCgpa, savedBasket })
      )
    } catch {
      // Ignore storage quota errors
    }
  }, [sgpaRows, prevCgpa, completedSems, currSgpaInput, semSGPAs, targetCgpa, savedBasket])

  const cgpaResult = useMemo(() => {
    let baseCgpa = 0
    let completedTotal = 0
    if (cgpaMode === 'quick') {
      const prev = parseFloat(prevCgpa) || 0
      const curr = parseFloat(currSgpaInput) || 0
      const sems = completedSems
      baseCgpa = sems >= 0 ? (prev * sems + curr) / (sems + 1) : curr
      completedTotal = sems + 1
    } else {
      const valid = semSGPAs.map(v => parseFloat(v)).filter(v => !isNaN(v) && v > 0)
      completedTotal = valid.length
      baseCgpa = completedTotal > 0 ? valid.reduce((a, b) => a + b, 0) / completedTotal : 0
    }

    return {
      cgpa: baseCgpa,
      baseCgpa,
      percentage: baseCgpa * 10,
      completedTotal,
    }
  }, [cgpaMode, prevCgpa, completedSems, currSgpaInput, semSGPAs])

  const requiredNextSgpa = useMemo(() => {
    const target = parseFloat(targetCgpa) || 8.5
    const n = cgpaResult.completedTotal
    if (n === 0) return target
    return target * (n + 1) - cgpaResult.cgpa * n
  }, [targetCgpa, cgpaResult])

  // Handlers
  const handlePullCbtScore = () => {
    if (!latestCbtAttempt) return
    const scaledTo160 = Math.round((latestCbtAttempt.percentage / 100) * 160)
    setRawValues(prev => ({ ...prev, ext: String(scaledTo160) }))
  }

  const handleUseSgpaInCgpa = () => {
    if (sgpaSummary.sgpa > 0) {
      setCurrSgpaInput(sgpaSummary.sgpa.toFixed(2))
    }
    setActiveTab('cgpa')
    setCgpaMode('quick')
  }

  const yearLabel = selectedYearGroup === '1-2' ? '1st & 2nd Year' : '3rd & 4th Year'
  const metaLine = `Year: ${yearLabel} | Sem ${defaultSemester}`

  const buildMarksReport = (): ScoreReportData => {
    const subjectTitle = calcSubjectName.trim() || activePattern.title
    const rows =
      courseType === 'graded'
        ? [
            {
              col1: `Grade-Only (${selectedDirectGrade})`,
              col2: `${calcSubjectCredits} Cr`,
              col3: `${estimatedGrade.point} / 10`,
              col4: `${(calcSubjectCredits * estimatedGrade.point).toFixed(1)} pts`,
            },
          ]
        : activePattern.fields.map(f => {
            const raw = numericValues[f.id] ?? 0
            const weighted = f.max > 0 ? (raw / f.max) * f.weight : 0
            return {
              col1: `${f.label} (${f.group === 'internal' ? 'Internal' : 'External'})`,
              col2: `${raw} / ${f.max}`,
              col3: `${f.weight.toFixed(1)} max`,
              col4: `${weighted.toFixed(2)}`,
            }
          })

    return {
      filename: `Prevu_Marks_${subjectTitle.replace(/[^a-zA-Z0-9_-]+/g, '_').slice(0, 32)}`,
      title: `Marks Prediction: ${subjectTitle}`,
      subtitle: activePattern.subtitle,
      studentName: userName,
      metaLine,
      summary: [
        { label: 'Total Score', value: `${breakdown.total.toFixed(2)} / ${Math.round(breakdown.totalMax)}` },
        { label: 'Percentage', value: `${breakdown.percentage.toFixed(1)}%` },
        { label: 'Est. Grade', value: `${estimatedGrade.grade} (${estimatedGrade.point})` },
        { label: 'Internal / Ext', value: `${breakdown.internalScore.toFixed(1)} / ${breakdown.externalScore.toFixed(1)}` },
      ],
      columns: ['Component', 'Obtained', 'Weight Max', 'Weighted'],
      rows,
    }
  }

  const buildBasketReport = (): ScoreReportData => ({
    filename: `Prevu_Approx_SGPA_Sem${defaultSemester}`,
    title: 'Saved Semester Subjects — Approx SGPA',
    subtitle: 'Combined Theory, Practical, Open Elective & Grade-Only subjects',
    studentName: userName,
    metaLine,
    summary: [
      { label: 'Approx SGPA', value: basketSummary.sgpa.toFixed(2) },
      { label: 'Approx %', value: `${basketSummary.percentage.toFixed(1)}%` },
      { label: 'Total Credits', value: `${basketSummary.totalCredits}` },
      { label: 'Subjects', value: `${savedBasket.length}` },
    ],
    columns: ['Subject (Type)', 'Credits', 'Score / Grade', 'Weighted Pts'],
    rows: savedBasket.map(item => ({
      col1: `${item.name} (${item.courseTypeLabel})`,
      col2: `${item.credits}`,
      col3: `${item.percentage.toFixed(1)}% (${item.grade})`,
      col4: `${(item.credits * item.point).toFixed(1)}`,
    })),
  })

  const buildSgpaReport = (): ScoreReportData => {
    const validRows = sgpaRows.filter(r => parseFloat(r.credits) > 0 && r.grade && GRADE_POINTS_MAP[r.grade] !== undefined)
    return {
      filename: `Prevu_SGPA_Year${sgpaYear}`,
      title: `SGPA Report — Year ${sgpaYear}`,
      subtitle: 'Credit-weighted Semester Grade Point Average calculation',
      studentName: userName,
      metaLine: `Academic Year ${sgpaYear}`,
      summary: [
        { label: 'Calculated SGPA', value: sgpaSummary.sgpa.toFixed(2) },
        { label: 'Approx %', value: `${sgpaSummary.percentage.toFixed(1)}%` },
        { label: 'Total Credits', value: `${sgpaSummary.totalCredits}` },
        { label: 'Weighted Pts', value: sgpaSummary.totalWeightedPoints.toFixed(1) },
      ],
      columns: ['Subject', 'Credits', 'Grade (Pt)', 'Credit x Pt'],
      rows: (validRows.length > 0 ? validRows : sgpaRows).map((r, i) => {
        const cr = parseFloat(r.credits) || 0
        const pt = GRADE_POINTS_MAP[r.grade] ?? 0
        return {
          col1: r.name.trim() || `Course ${i + 1}`,
          col2: cr > 0 ? `${cr}` : '-',
          col3: r.grade ? `${r.grade} (${pt})` : '-',
          col4: cr > 0 && r.grade ? `${(cr * pt).toFixed(1)}` : '-',
        }
      }),
    }
  }

  const buildCgpaReport = (): ScoreReportData => {
    const rows =
      cgpaMode === 'quick'
        ? [
            { col1: 'Previous CGPA', col2: `${completedSems} sems`, col3: prevCgpa || '0', col4: '-' },
            { col1: 'Current Semester SGPA', col2: '1 sem', col3: currSgpaInput || '0', col4: '-' },
          ]
        : semSGPAs
            .map((val, idx) => ({ val: parseFloat(val), idx }))
            .filter(x => !isNaN(x.val) && x.val > 0)
            .map(x => ({
              col1: `Semester ${x.idx + 1}`,
              col2: 'Completed',
              col3: x.val.toFixed(2),
              col4: `${(x.val * 10).toFixed(1)}%`,
            }))

    return {
      filename: `Prevu_CGPA_Report_Sem${defaultSemester}`,
      title: 'Cumulative CGPA & Target Planner Report',
      subtitle: cgpaMode === 'quick' ? 'Quick Previous CGPA + Current SGPA Projection' : 'Semester-Wise CGPA Projection',
      studentName: userName,
      metaLine,
      summary: [
        { label: 'Current CGPA', value: cgpaResult.cgpa.toFixed(2) },
        { label: 'Approx %', value: `${cgpaResult.percentage.toFixed(1)}%` },
        { label: 'Target CGPA', value: targetCgpa || '8.50' },
        { label: 'Need Next SGPA', value: requiredNextSgpa > 10 ? '>10.00' : Math.max(0, requiredNextSgpa).toFixed(2) },
      ],
      columns: ['Item / Semester', 'Scope', 'GPA / Grade', 'Approx %'],
      rows,
    }
  }

  return (
    <div className="space-y-5">
      {/* Top Header Banner */}
      <div className="relative rounded-3xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-2xl p-4 sm:p-5 space-y-4 overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src="/images/prevu-icon.svg"
              alt="Prevu"
              className="w-10 h-10 rounded-xl shrink-0 border border-white/[0.08]"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg sm:text-xl font-black tracking-tight text-white">
                  <span>PRE</span>
                  <span className="text-emerald-400">VU_</span> Academic Calculator
                </h1>
                {userName && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[10px] font-mono text-emerald-300">
                    <Sparkles className="w-2.5 h-2.5" />
                    Sem {defaultSemester} · Year {defaultYear}
                  </span>
                )}
              </div>
              <p className="text-xs text-prevu-text-muted">
                Internal &amp; External Predictor · Online CBT · Hybrid &amp; Practical · SGPA &amp; Cumulative CGPA
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width Segmented Mode Dock (No Scrollbar / No Clipping) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {(
            [
              {
                id: 'marks',
                label: 'Internal & External',
                hint: 'Subject marks & EST target',
                icon: Calculator,
              },
              {
                id: 'basket',
                label: 'Marks → Approx SGPA',
                hint: 'Save subjects & live SGPA',
                icon: Sparkles,
                badge: savedBasket.length > 0 ? `${savedBasket.length}` : undefined,
              },
              {
                id: 'sgpa',
                label: 'SGPA Calculator',
                hint: 'Credits × grade table',
                icon: GraduationCap,
              },
              {
                id: 'cgpa',
                label: 'CGPA & Planner',
                hint: 'Cumulative & target GPA',
                icon: Target,
              },
              {
                id: 'rules',
                label: 'Grading Rules',
                hint: 'CU scale & formulas',
                icon: BookOpen,
              },
            ] as {
              id: CalcTab
              label: string
              hint: string
              icon: React.ComponentType<{ className?: string }>
              badge?: string
            }[]
          ).map(tab => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative text-left px-3 py-2.5 rounded-2xl border transition-all cursor-pointer flex items-center gap-2.5 ${
                  isActive
                    ? 'border-emerald-500/50 text-white shadow-[0_0_20px_rgba(16,185,129,0.14)]'
                    : 'border-white/[0.06] bg-white/[0.02] text-prevu-text-muted hover:text-white hover:border-white/[0.14]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="prevu-calc-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/20 via-emerald-600/12 to-teal-500/10"
                  />
                )}
                <div
                  className={`relative z-10 w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border ${
                    isActive
                      ? 'bg-emerald-500 text-white border-emerald-400/50 shadow-sm shadow-emerald-500/30'
                      : 'bg-white/[0.04] text-zinc-400 border-white/[0.07]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="relative z-10 min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-bold truncate">{tab.label}</span>
                    {tab.badge && (
                      <span className="px-1.5 py-0.2 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-[9px] font-mono font-bold text-emerald-300 shrink-0">
                        {tab.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-zinc-400 block truncate">{tab.hint}</span>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* ================================================================= */}
      {/* TAB 1: INTERNAL & EXTERNAL PREDICTOR                              */}
      {/* ================================================================= */}
      <AnimatePresence mode="wait">
        {(activeTab === 'marks' || activeTab === 'basket') && (
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            {activeTab === 'basket' && !isAuthenticated ? (
              <div className="relative rounded-3xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-2xl p-6 sm:p-10 text-center max-w-xl mx-auto space-y-5 overflow-hidden">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                  <Lock className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-300">
                    Account Required · Save Subjects &amp; Live SGPA
                  </span>
                  <h2 className="text-lg sm:text-xl font-black text-white">
                    Sign in or Create Your Prevu Account
                  </h2>
                  <p className="text-xs sm:text-sm text-prevu-text-muted leading-relaxed">
                    Sign in to your existing account or create a free Prevu student account to save subjects, track your live Approx SGPA, and sync your data. All other calculator sections are free for everyone.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
                  <Link
                    href="/login?redirect=%2Fcalculator%3Ftab%3Dbasket"
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 transition-all"
                  >
                    <LogIn className="w-4 h-4" />
                    Sign In to Existing Account
                  </Link>
                  <Link
                    href="/signup?redirect=%2Fcalculator%3Ftab%3Dbasket"
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] text-xs font-bold text-white flex items-center justify-center gap-2 transition-all"
                  >
                    <UserPlus className="w-4 h-4 text-emerald-400" />
                    Create Free Account
                  </Link>
                </div>
              </div>
            ) : (
            <>
            {/* Highlighted Step 1: Academic Year Selector */}
            <div className="relative rounded-2xl border border-amber-400/35 bg-gradient-to-r from-amber-500/[0.08] via-emerald-500/[0.05] to-white/[0.02] backdrop-blur-2xl p-3.5 sm:p-4 shadow-[0_0_24px_rgba(245,158,11,0.08)] overflow-hidden">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-amber-400/60 via-emerald-400/50 to-transparent" />
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/35 text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300">
                      Step 1 · Select Year
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-300">
                      Auto-sets your CU marking scheme
                    </span>
                  </div>
                  <p className="text-xs text-zinc-300">
                    Choose your current year first so internal &amp; external weightages match your exact syllabus without interruption.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleYearGroupChange('1-2')}
                    className={`px-3.5 py-2 rounded-xl text-left transition-all cursor-pointer border ${
                      selectedYearGroup === '1-2'
                        ? 'bg-white text-black border-white ring-2 ring-emerald-400/60 shadow-lg shadow-emerald-500/20'
                        : 'bg-black/40 border-white/10 text-zinc-300 hover:text-white hover:border-white/25'
                    }`}
                  >
                    <div className="text-xs font-bold leading-tight">1st &amp; 2nd Year</div>
                    <div
                      className={`text-[10px] font-mono ${
                        selectedYearGroup === '1-2' ? 'text-emerald-700 font-semibold' : 'text-zinc-400'
                      }`}
                    >
                      50 Internal + 50 External
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleYearGroupChange('3-4')}
                    className={`px-3.5 py-2 rounded-xl text-left transition-all cursor-pointer border ${
                      selectedYearGroup === '3-4'
                        ? 'bg-white text-black border-white ring-2 ring-emerald-400/60 shadow-lg shadow-emerald-500/20'
                        : 'bg-black/40 border-white/10 text-zinc-300 hover:text-white hover:border-white/25'
                    }`}
                  >
                    <div className="text-xs font-bold leading-tight">3rd &amp; 4th Year</div>
                    <div
                      className={`text-[10px] font-mono ${
                        selectedYearGroup === '3-4' ? 'text-emerald-700 font-semibold' : 'text-zinc-400'
                      }`}
                    >
                      40 Internal + 60 External
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Course Type & Pattern Switcher */}
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-2xl p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold mr-1">
                  Course Type:
                </span>
                {(
                  [
                    { id: 'theory', label: 'Theory' },
                    { id: 'open-elective', label: 'Open Elective' },
                    { id: 'aptitude', label: 'Aptitude / Online CBT' },
                    { id: 'hybrid', label: 'Hybrid' },
                    { id: 'practical', label: 'Practical' },
                    { id: 'graded', label: 'Grade-Only (A+..F)' },
                  ] as { id: CourseTypeId; label: string }[]
                ).map(ct => (
                  <button
                    key={ct.id}
                    type="button"
                    onClick={() => {
                      setCourseType(ct.id)
                      setRawValues({})
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      courseType === ct.id
                        ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/30'
                        : 'bg-white/[0.03] border border-white/[0.06] text-zinc-300 hover:text-white'
                    }`}
                  >
                    {ct.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {courseType === 'theory' ? (
                  <span className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-semibold text-emerald-300">
                    Active Scheme: {activePattern.shortLabel}
                  </span>
                ) : (
                  MARKING_PATTERNS[courseType].map(p => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setPatternId(p.id)
                        setRawValues({})
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                        activePattern.id === p.id
                          ? 'bg-white text-black'
                          : 'bg-white/[0.03] border border-white/[0.06] text-zinc-300 hover:text-white'
                      }`}
                    >
                      {p.shortLabel}
                    </button>
                  ))
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              {/* Left: Component Inputs */}
              <div className="lg:col-span-7 relative rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-2xl p-4 sm:p-5 space-y-4 overflow-hidden">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
                  <div>
                    <h2 className="text-sm font-bold text-white">{activePattern.title}</h2>
                    <p className="text-[11px] text-prevu-text-muted">{activePattern.subtitle}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {(courseType === 'aptitude' || courseType === 'open-elective') && latestCbtAttempt && (
                      <button
                        type="button"
                        onClick={handlePullCbtScore}
                        className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-semibold text-emerald-300 hover:bg-emerald-500/25 cursor-pointer flex items-center gap-1"
                        title={`Import your ${latestCbtAttempt.subjectCode} CBT Arena score (${latestCbtAttempt.percentage.toFixed(0)}%)`}
                      >
                        <Zap className="w-3 h-3" />
                        Pull CBT ({latestCbtAttempt.percentage.toFixed(0)}%)
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        const sample: Record<string, string> = {}
                        activePattern.fields.forEach(f => {
                          sample[f.id] = String(Math.round(f.max * 0.82 * 2) / 2)
                        })
                        setRawValues(sample)
                      }}
                      className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[11px] text-emerald-300 hover:border-emerald-500/40 cursor-pointer"
                    >
                      Sample
                    </button>
                    <button
                      type="button"
                      onClick={() => setRawValues({})}
                      className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[11px] text-zinc-400 hover:text-white cursor-pointer flex items-center gap-1"
                    >
                      <RotateCcw className="w-3 h-3" /> Reset
                    </button>
                  </div>
                </div>

                {/* User-Written Subject Name & Credits for One-Flow Approx SGPA */}
                {activeTab === 'basket' && (
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                    <div className="sm:col-span-8">
                      <label className="text-[10px] font-mono text-zinc-400 block mb-1">
                        SUBJECT NAME (WRITE YOUR OWN · OPTIONAL)
                      </label>
                      <input
                        type="text"
                        value={calcSubjectName}
                        onChange={e => setCalcSubjectName(e.target.value)}
                        placeholder="e.g. Operating Systems, Airport Ops, Practical Lab..."
                        className="w-full px-3 py-1.5 rounded-lg bg-[#090d12] border border-white/[0.08] text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <label className="text-[10px] font-mono text-zinc-400 block mb-1">CREDITS</label>
                      <select
                        value={calcSubjectCredits}
                        onChange={e => setCalcSubjectCredits(Number(e.target.value))}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-[#090d12] border border-white/[0.08] text-xs font-mono text-white"
                      >
                        {[1, 2, 3, 4, 5].map(c => (
                          <option key={c} value={c}>
                            {c} {c === 1 ? 'Credit' : 'Credits'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {courseType === 'graded' ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                      {GRADE_SCALE.map(g => {
                        const active = selectedDirectGrade === g.grade
                        return (
                          <button
                            key={g.grade}
                            type="button"
                            onClick={() => setSelectedDirectGrade(g.grade)}
                            className={`rounded-xl py-2.5 px-2 text-center border transition-all cursor-pointer ${
                              active
                                ? 'bg-emerald-600 border-emerald-400 text-white shadow-md shadow-emerald-600/30'
                                : 'bg-white/[0.025] border-white/[0.06] text-zinc-300 hover:border-emerald-500/40 hover:text-white'
                            }`}
                          >
                            <div className="text-sm font-black font-mono">{g.grade}</div>
                            <div className={`text-[10px] font-mono ${active ? 'text-emerald-100' : 'text-zinc-500'}`}>
                              {g.point} pts
                            </div>
                          </button>
                        )
                      })}
                    </div>
                    <div className="rounded-xl bg-white/[0.025] border border-white/[0.05] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                      <span className="text-zinc-400">
                        Formula: <strong className="text-white">Credits × Grade Point</strong>
                      </span>
                      <span className="text-emerald-300 font-bold">
                        {calcSubjectCredits} × {estimatedGrade.point} = {calcSubjectCredits * estimatedGrade.point} Weighted Points
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activePattern.fields.map(field => {
                      const raw = numericValues[field.id] || 0
                      const weighted = field.max > 0 ? (raw / field.max) * field.weight : 0
                      return (
                        <div
                          key={field.id}
                          className="rounded-xl bg-white/[0.025] border border-white/[0.05] p-3 space-y-1.5"
                        >
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-semibold text-zinc-200">
                              {field.label}{' '}
                              <span className="text-zinc-500 font-mono">(/ {field.max})</span>
                            </span>
                            <span className="font-mono text-emerald-400 font-semibold">
                              {weighted.toFixed(2)} / {field.weight}
                            </span>
                          </div>
                          <input
                            type="number"
                            min={0}
                            max={field.max}
                            step="0.5"
                            placeholder={`0 – ${field.max}`}
                            value={rawValues[field.id] ?? ''}
                            onChange={e =>
                              setRawValues(prev => ({ ...prev, [field.id]: e.target.value }))
                            }
                            className="w-full px-3 py-1.5 rounded-lg bg-[#090d12] border border-white/[0.08] text-xs font-mono text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-500 transition-colors"
                          />
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Right: Live Summary + Target External Predictor */}
              <div className="lg:col-span-5 space-y-4">
                <div className="relative rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-2xl p-4 sm:p-5 space-y-4 overflow-hidden">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-bold">
                      Live Score Summary
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                      {estimatedGrade.grade} ({estimatedGrade.point}) · {estimatedGrade.label}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl bg-white/[0.025] border border-white/[0.05] p-2.5">
                      <span className="text-[10px] text-prevu-text-muted block">Internal</span>
                      <span className="text-base font-bold text-white font-mono">
                        {breakdown.internalScore.toFixed(2)}
                      </span>
                      <span className="text-[10px] text-zinc-500 font-mono block">
                        / {Math.round(breakdown.internalMax)}
                      </span>
                    </div>
                    <div className="rounded-xl bg-white/[0.025] border border-white/[0.05] p-2.5">
                      <span className="text-[10px] text-prevu-text-muted block">External</span>
                      <span className="text-base font-bold text-emerald-300 font-mono">
                        {breakdown.externalScore.toFixed(2)}
                      </span>
                      <span className="text-[10px] text-zinc-500 font-mono block">
                        / {Math.round(breakdown.externalMax)}
                      </span>
                    </div>
                    <div className="rounded-xl bg-white/[0.025] border border-white/[0.05] p-2.5">
                      <span className="text-[10px] text-prevu-text-muted block">Total</span>
                      <span className="text-base font-bold text-white font-mono">
                        {breakdown.total.toFixed(2)}
                      </span>
                      <span className="text-[10px] text-zinc-500 font-mono block">
                        / {Math.round(breakdown.totalMax)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-prevu-text-muted">
                        Percentage: <strong className="text-white">{breakdown.percentage.toFixed(1)}%</strong>
                      </span>
                      <span className="text-rose-400">
                        Marks Lost: <strong>{breakdown.marksLost.toFixed(2)}</strong>
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-white/5 overflow-hidden border border-white/10">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300"
                        style={{ width: `${Math.min(100, breakdown.percentage)}%` }}
                      />
                    </div>
                  </div>

                  {breakdown.total > 0 && <PredictionDisclaimer />}

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => printScoreReport(buildMarksReport())}
                      className="flex-1 py-2 px-3 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs font-semibold text-zinc-200 hover:text-white hover:border-white/25 cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Print Score
                    </button>
                    <button
                      type="button"
                      onClick={() => void downloadScoreReportPdf(buildMarksReport())}
                      className="flex-1 py-2 px-3 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25 cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <FileDown className="w-3.5 h-3.5" />
                      Save PDF
                    </button>
                  </div>

                  {activeTab === 'basket' && (
                    <button
                      type="button"
                      disabled={courseType !== 'graded' && breakdown.total <= 0}
                      onClick={() => {
                        const typeLabelMap: Record<CourseTypeId, string> = {
                          theory: 'Theory',
                          'open-elective': 'Open Elective',
                          aptitude: 'Aptitude',
                          hybrid: 'Hybrid',
                          practical: 'Practical',
                          graded: 'Grade-Only',
                        }
                        const label = typeLabelMap[courseType]
                        const countOfType = savedBasket.filter(b => b.courseTypeLabel === label).length + 1
                        const finalName = calcSubjectName.trim() || `${label} Subject #${countOfType}`
                        setSavedBasket(prev => [
                          ...prev,
                          {
                            id: `b-${Date.now()}`,
                            name: finalName,
                            courseTypeLabel: label,
                            percentage: breakdown.percentage,
                            grade: estimatedGrade.grade,
                            point: estimatedGrade.point,
                            credits: calcSubjectCredits,
                          },
                        ])
                        setCalcSubjectName('')
                        setRawValues({})
                      }}
                      className="w-full py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-bold text-white cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-600/20 transition-all"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Save Subject to Approx SGPA</span>
                    </button>
                  )}
                </div>

                {/* Target External Predictor (shown in Internal & External tab) */}
                {activeTab === 'marks' && (
                  <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-2xl p-4 sm:p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white">Target External Marks Predictor</span>
                    <select
                      value={topperScale}
                      onChange={e => setTopperScale(Number(e.target.value))}
                      className="bg-[#090d12] border border-white/10 rounded-lg px-2 py-1 text-[11px] font-mono text-emerald-300"
                    >
                      <option value={100}>Absolute (100)</option>
                      <option value={98}>Topper 98</option>
                      <option value={95}>Topper 95</option>
                      <option value={90}>Topper 90</option>
                    </select>
                  </div>

                  {breakdown.externalMax <= 0 ? (
                    <p className="text-xs text-prevu-text-muted">No external component in this pattern.</p>
                  ) : (
                    <div className="space-y-1.5 text-xs font-mono">
                      {GRADE_SCALE.filter(g => g.point >= 4).map(band => {
                        const extField = activePattern.fields.find(f => f.group === 'external')
                        const targetTotal =
                          (band.minRelPct / 100) * (breakdown.totalMax * (topperScale / 100))
                        const neededWeighted = Math.max(0, targetTotal - breakdown.internalScore)
                        const neededRaw = extField
                          ? (neededWeighted / extField.weight) * extField.max
                          : neededWeighted
                        const achievable = neededWeighted <= breakdown.externalMax
                        return (
                          <div
                            key={band.grade}
                            className="rounded-lg bg-white/[0.025] border border-white/[0.05] px-3 py-1.5 flex items-center justify-between"
                          >
                            <span className="font-bold text-white">
                              {band.grade} ({band.point})
                            </span>
                            <span className={achievable ? 'text-emerald-300' : 'text-rose-400'}>
                              {achievable
                                ? `Need ${neededRaw.toFixed(1)} / ${extField?.max ?? Math.round(breakdown.externalMax)}`
                                : 'Unreachable (> Max)'}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  )}

                  {/* Shortcut to Study Hub / CBT */}
                  <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-prevu-text-muted">Need a boost before EST?</span>
                    <div className="flex items-center gap-2">
                      <Link
                        href="/study-material?category=PYQ"
                        className="text-emerald-300 hover:underline font-semibold flex items-center gap-1"
                      >
                        PYQs <ArrowRight className="w-3 h-3" />
                      </Link>
                      <Link
                        href="/cbt"
                        className="text-teal-300 hover:underline font-semibold flex items-center gap-1"
                      >
                        CBT Arena <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
                )}
              </div>
            </div>

            {/* Live Saved Semester Subjects -> Approx SGPA Basket (dedicated Marks -> Approx SGPA section) */}
            {activeTab === 'basket' && (
            <div className="relative rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-2xl p-4 sm:p-5 space-y-4 overflow-hidden">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/45 to-transparent" />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-emerald-400" />
                    <span>Saved Semester Subjects → Live Approx SGPA</span>
                  </h3>
                  <p className="text-[11px] text-prevu-text-muted">
                    Calculate Theory, Practical &amp; Open Elective subjects one by one and save them here for an instant approximate SGPA.
                  </p>
                </div>

                {savedBasket.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-xs font-mono">
                      Approx SGPA:{' '}
                      <strong className="text-white text-sm">{basketSummary.sgpa.toFixed(2)}</strong>
                      <span className="text-emerald-300 ml-1.5">({basketSummary.percentage.toFixed(1)}%)</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => printScoreReport(buildBasketReport())}
                      className="px-2.5 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs font-semibold text-zinc-200 hover:text-white cursor-pointer flex items-center gap-1"
                    >
                      <Printer className="w-3 h-3" /> Print
                    </button>
                    <button
                      type="button"
                      onClick={() => void downloadScoreReportPdf(buildBasketReport())}
                      className="px-2.5 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25 cursor-pointer flex items-center gap-1"
                    >
                      <FileDown className="w-3 h-3" /> Save PDF
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCurrSgpaInput(basketSummary.sgpa.toFixed(2))
                        setActiveTab('cgpa')
                        setCgpaMode('quick')
                      }}
                      className="px-3 py-1.5 rounded-xl bg-white text-black text-xs font-bold hover:bg-zinc-200 cursor-pointer flex items-center gap-1"
                    >
                      <span>Use in CGPA</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSavedBasket([])}
                      className="px-2.5 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-[11px] text-zinc-400 hover:text-rose-400 cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>
                )}
              </div>

              {savedBasket.length === 0 ? (
                <div className="rounded-xl border border-dashed border-white/[0.08] bg-white/[0.015] p-4 text-center text-xs text-prevu-text-muted">
                  No subjects saved yet. Enter marks above, type your subject name, and click{' '}
                  <strong className="text-emerald-300">+ Save Subject to Approx SGPA</strong>.
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {savedBasket.map(item => (
                      <div
                        key={item.id}
                        className="rounded-xl bg-white/[0.025] border border-white/[0.06] px-3 py-2.5 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 shrink-0">
                              {item.courseTypeLabel}
                            </span>
                            <span className="text-xs font-semibold text-white truncate">{item.name}</span>
                          </div>
                          <div className="text-[11px] font-mono text-zinc-400 mt-1">
                            {item.percentage.toFixed(1)}% ·{' '}
                            <strong className="text-emerald-300">
                              {item.grade} ({item.point})
                            </strong>{' '}
                            · {item.credits} Cr
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSavedBasket(prev => prev.filter(b => b.id !== item.id))}
                          className="p-1 text-zinc-500 hover:text-rose-400 cursor-pointer shrink-0"
                          title="Remove"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                  <PredictionDisclaimer />
                </>
              )}
            </div>
            )}
            </>
            )}
          </motion.div>
        )}

        {/* ================================================================= */}
        {/* TAB 2: SGPA CALCULATOR                                            */}
        {/* ================================================================= */}
        {activeTab === 'sgpa' && (
          <motion.div
            key="sgpa"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-2xl p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold">
                  Academic Year:
                </span>
                <select
                  value={sgpaYear}
                  onChange={e => setSgpaYear(e.target.value)}
                  className="bg-[#090d12] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white"
                >
                  <option value="1">1st Year</option>
                  <option value="2">2nd Year</option>
                  <option value="3">3rd Year</option>
                  <option value="4">4th Year</option>
                  <option value="other">Other / General</option>
                </select>
                {savedBasket.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      setSgpaRows(
                        savedBasket.map(b => ({
                          id: `from-basket-${b.id}`,
                          name: b.name,
                          credits: String(b.credits),
                          grade: b.grade,
                        }))
                      )
                    }
                    className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs font-semibold text-white hover:border-emerald-500/40 cursor-pointer"
                  >
                    Import Saved Basket ({savedBasket.length})
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                  Valid:{' '}
                  <strong className={sgpaSummary.validCount >= 3 ? 'text-emerald-300' : 'text-amber-300'}>
                    {sgpaSummary.validCount} / 3
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() => printScoreReport(buildSgpaReport())}
                  className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06] text-zinc-300 hover:text-white cursor-pointer flex items-center gap-1"
                >
                  <Printer className="w-3 h-3" /> Print
                </button>
                <button
                  type="button"
                  onClick={() => void downloadScoreReportPdf(buildSgpaReport())}
                  className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 hover:bg-emerald-500/25 cursor-pointer flex items-center gap-1"
                >
                  <FileDown className="w-3 h-3" /> Save PDF
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSgpaRows([
                      { id: `r1-${Date.now()}`, name: '', credits: '', grade: '' },
                      { id: `r2-${Date.now()}`, name: '', credits: '', grade: '' },
                      { id: `r3-${Date.now()}`, name: '', credits: '', grade: '' },
                    ])
                  }
                  className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06] text-zinc-400 hover:text-white cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              <div className="lg:col-span-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-2xl p-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="text-[10px] font-mono uppercase text-zinc-400 border-b border-white/[0.06]">
                      <th className="py-2 px-2">#</th>
                      <th className="py-2 px-2">Subject Name</th>
                      <th className="py-2 px-2 w-24">Credits</th>
                      <th className="py-2 px-2 w-28">Grade</th>
                      <th className="py-2 px-2 text-right">Pt</th>
                      <th className="py-2 px-2 text-right">Weighted</th>
                      <th className="py-2 px-2"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.04]">
                    {sgpaRows.map((row, idx) => {
                      const cr = parseFloat(row.credits) || 0
                      const pt = row.grade in GRADE_POINTS_MAP ? GRADE_POINTS_MAP[row.grade] : null
                      const wt = cr > 0 && pt !== null ? (cr * pt).toFixed(1) : '—'
                      return (
                        <tr key={row.id}>
                          <td className="py-2 px-2 font-mono text-zinc-500">{idx + 1}</td>
                          <td className="py-2 px-2">
                            <input
                              type="text"
                              value={row.name}
                              placeholder="e.g. Data Structures & Algorithms"
                              onChange={e =>
                                setSgpaRows(prev =>
                                  prev.map((r, i) => (i === idx ? { ...r, name: e.target.value } : r))
                                )
                              }
                              className="w-full px-2.5 py-1.5 rounded-lg bg-[#090d12] border border-white/[0.08] text-xs text-white focus:outline-none focus:border-emerald-500"
                            />
                          </td>
                          <td className="py-2 px-2">
                            <input
                              type="number"
                              min={1}
                              max={10}
                              value={row.credits}
                              placeholder="1–10"
                              onChange={e =>
                                setSgpaRows(prev =>
                                  prev.map((r, i) => (i === idx ? { ...r, credits: e.target.value } : r))
                                )
                              }
                              className="w-full px-2 py-1.5 rounded-lg bg-[#090d12] border border-white/[0.08] text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
                            />
                          </td>
                          <td className="py-2 px-2">
                            <select
                              value={row.grade}
                              onChange={e =>
                                setSgpaRows(prev =>
                                  prev.map((r, i) => (i === idx ? { ...r, grade: e.target.value } : r))
                                )
                              }
                              className="w-full px-2 py-1.5 rounded-lg bg-[#090d12] border border-white/[0.08] text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
                            >
                              <option value="">Grade…</option>
                              {Object.entries(GRADE_POINTS_MAP).map(([g, p]) => (
                                <option key={g} value={g}>
                                  {g} ({p})
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-2 px-2 text-right font-mono text-zinc-300">
                            {pt !== null ? pt.toFixed(1) : '—'}
                          </td>
                          <td className="py-2 px-2 text-right font-mono text-emerald-300 font-semibold">
                            {wt}
                          </td>
                          <td className="py-2 px-2 text-right">
                            {sgpaRows.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  setSgpaRows(prev => prev.filter((_, i) => i !== idx))
                                }
                                className="p-1 text-zinc-500 hover:text-rose-400 cursor-pointer"
                                title="Remove subject"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>

                <div className="mt-3 pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSgpaRows(prev => [
                          ...prev,
                          { id: `r-${Date.now()}`, name: '', credits: '', grade: '' },
                        ])
                      }
                      className="px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs font-semibold text-emerald-300 hover:border-emerald-500/40 cursor-pointer flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Subject
                    </button>
                  </div>
                  <div className="text-xs font-mono text-zinc-400">
                    Credits: <strong className="text-white">{sgpaSummary.totalCredits}</strong> · Points:{' '}
                    <strong className="text-emerald-300">{sgpaSummary.totalWeightedPoints.toFixed(1)}</strong>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 relative rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-2xl p-5 space-y-4 overflow-hidden">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/45 to-transparent" />
                <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-bold block">
                  Calculated SGPA
                </span>
                <div className="text-4xl font-black text-white font-mono">
                  {sgpaSummary.sgpa.toFixed(2)}{' '}
                  <span className="text-base text-zinc-500 font-normal">/ 10.00</span>
                </div>
                <div className="rounded-xl bg-white/[0.025] border border-white/[0.05] p-3 flex items-center justify-between text-xs font-mono">
                  <span className="text-prevu-text-muted">Stated Percentage</span>
                  <span className="text-emerald-300 font-bold">{sgpaSummary.percentage.toFixed(1)}%</span>
                </div>
                {sgpaSummary.validCount < 3 && (
                  <p className="text-[11px] text-amber-300 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    Enter at least 3 subjects with credits &amp; grade.
                  </p>
                )}
                <p className="text-[11px] text-prevu-text-muted font-mono">
                  SGPA = ∑(Ci × Gi) ÷ ∑Ci
                </p>
                {sgpaSummary.validCount > 0 && <PredictionDisclaimer />}
                <button
                  type="button"
                  onClick={handleUseSgpaInCgpa}
                  className="w-full py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-xs font-bold text-white cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-600/25"
                >
                  <span>Use in CGPA Calculator</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* ================================================================= */}
        {/* TAB 3: CGPA & TARGET PLANNER                                      */}
        {/* ================================================================= */}
        {activeTab === 'cgpa' && (
          <motion.div
            key="cgpa"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-2xl p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCgpaMode('quick')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    cgpaMode === 'quick'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white/[0.03] border border-white/[0.06] text-zinc-300 hover:text-white'
                  }`}
                >
                  Quick Previous CGPA
                </button>
                <button
                  type="button"
                  onClick={() => setCgpaMode('semester')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    cgpaMode === 'semester'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white/[0.03] border border-white/[0.06] text-zinc-300 hover:text-white'
                  }`}
                >
                  Semester-Wise SGPA
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => printScoreReport(buildCgpaReport())}
                  className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-semibold text-zinc-200 hover:text-white cursor-pointer flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" /> Print
                </button>
                <button
                  type="button"
                  onClick={() => void downloadScoreReportPdf(buildCgpaReport())}
                  className="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25 cursor-pointer flex items-center gap-1.5"
                >
                  <FileDown className="w-3.5 h-3.5" /> Save PDF
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPrevCgpa('')
                    setCurrSgpaInput('')
                    setSemSGPAs(['', '', '', '', '', '', '', ''])
                  }}
                  className="px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs text-zinc-400 hover:text-white cursor-pointer"
                >
                  Reset CGPA
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              <div className="lg:col-span-7 rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-2xl p-5 space-y-4">
                {cgpaMode === 'quick' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="text-[11px] text-prevu-text-muted block mb-1">
                        Previous CGPA (0–10)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        min={0}
                        max={10}
                        value={prevCgpa}
                        onChange={e => setPrevCgpa(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#090d12] border border-white/10 text-xs font-mono text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-prevu-text-muted block mb-1">
                        Completed Semesters
                      </label>
                      <select
                        value={completedSems}
                        onChange={e => setCompletedSems(Number(e.target.value))}
                        className="w-full px-3 py-2 rounded-xl bg-[#090d12] border border-white/10 text-xs text-white"
                      >
                        {[1, 2, 3, 4, 5, 6, 7].map(n => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? 'Semester' : 'Semesters'}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-[11px] text-prevu-text-muted block mb-1">
                        Current SGPA
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        min={0}
                        max={10}
                        value={currSgpaInput}
                        onChange={e => setCurrSgpaInput(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#090d12] border border-emerald-500/35 text-xs font-mono text-emerald-300"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {semSGPAs.slice(0, showFourthYearSems ? 8 : 6).map((val, idx) => (
                        <div key={idx}>
                          <label className="text-[10px] font-mono text-zinc-400 block mb-1">
                            SEM {idx + 1} {idx + 1 === defaultSemester ? '•' : ''}
                          </label>
                          <input
                            type="number"
                            step="0.01"
                            min={0}
                            max={10}
                            placeholder="—"
                            value={val}
                            onChange={e =>
                              setSemSGPAs(prev => prev.map((v, i) => (i === idx ? e.target.value : v)))
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg bg-[#090d12] border border-white/10 text-xs font-mono text-white"
                          />
                        </div>
                      ))}
                    </div>
                    {!showFourthYearSems && (
                      <button
                        type="button"
                        onClick={() => setShowFourthYearSems(true)}
                        className="text-xs font-mono text-emerald-300 hover:underline cursor-pointer"
                      >
                        + 4th Year (Sem 7–8)
                      </button>
                    )}
                  </div>
                )}

                {/* Target CGPA Planner */}
                <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-white">Target CGPA:</span>
                    <input
                      type="number"
                      step="0.05"
                      min={4}
                      max={10}
                      value={targetCgpa}
                      onChange={e => setTargetCgpa(e.target.value)}
                      className="w-20 px-2.5 py-1 rounded-lg bg-[#090d12] border border-white/10 text-xs font-mono text-emerald-300"
                    />
                  </div>
                  <div className="text-xs font-mono">
                    Required Next Sem SGPA:{' '}
                    {requiredNextSgpa > 10 ? (
                      <strong className="text-rose-400">{requiredNextSgpa.toFixed(2)} (&gt; 10)</strong>
                    ) : requiredNextSgpa <= 0 ? (
                      <strong className="text-emerald-300">Achieved!</strong>
                    ) : (
                      <strong className="text-emerald-300">{requiredNextSgpa.toFixed(2)}</strong>
                    )}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 relative rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-2xl p-5 space-y-4 overflow-hidden">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/45 to-transparent" />
                <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-bold block">
                  Final Cumulative CGPA
                </span>
                <div className="text-4xl font-black text-white font-mono">
                  {cgpaResult.cgpa.toFixed(2)}{' '}
                  <span className="text-base text-zinc-500 font-normal">/ 10.00</span>
                </div>
                <div className="rounded-xl bg-white/[0.025] border border-white/[0.05] p-3 flex items-center justify-between text-xs font-mono">
                  <span className="text-prevu-text-muted">Percentage (CGPA × 10)</span>
                  <span className="text-emerald-300 font-bold">{cgpaResult.percentage.toFixed(1)}%</span>
                </div>
                <p className="text-[11px] text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Synced &amp; saved locally in your browser.
                </p>
                {cgpaResult.cgpa > 0 && <PredictionDisclaimer />}
              </div>
            </div>
          </motion.div>
        )}

        {/* ================================================================= */}
        {/* TAB 4: OFFICIAL GRADING RULES                                     */}
        {/* ================================================================= */}
        {activeTab === 'rules' && (
          <motion.div
            key="rules"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-2xl p-5 space-y-4"
          >
            <h2 className="text-base font-bold text-white">Official 10-Point CBCS Grading Standards</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-center font-mono text-xs">
              {GRADE_SCALE.map(g => (
                <div key={g.grade} className="rounded-xl bg-white/[0.025] border border-white/[0.05] p-2.5">
                  <div className="text-emerald-400 font-bold text-base">{g.grade}</div>
                  <div className="text-white">{g.point}</div>
                  <div className="text-[10px] text-zinc-400">{g.label}</div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-zinc-300">
              <div className="rounded-xl bg-white/[0.025] border border-white/[0.05] p-3">
                <strong className="text-white block mb-1">SGPA Formula</strong>
                <span className="font-mono text-emerald-300">SGPA = ∑(Credits × GradePoint) ÷ ∑Credits</span>
              </div>
              <div className="rounded-xl bg-white/[0.025] border border-white/[0.05] p-3">
                <strong className="text-white block mb-1">CGPA Formula</strong>
                <span className="font-mono text-emerald-300">CGPA = (PrevCGPA × N + CurrSGPA) ÷ (N + 1)</span>
              </div>
              <div className="rounded-xl bg-white/[0.025] border border-white/[0.05] p-3">
                <strong className="text-white block mb-1">Percentage Conversion</strong>
                <span className="font-mono text-emerald-300">Percentage = CGPA × 10</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
