export type CourseTypeId = 'theory' | 'open-elective' | 'aptitude' | 'hybrid' | 'practical' | 'graded'

export const OPEN_ELECTIVE_SUBJECTS = [
  { code: 'AAO-260', name: 'Airport and Ground Staff Operations', credits: 2 },
  { code: 'AEO-381', name: 'Self-Driving Car Technology', credits: 2 },
  { code: 'AEO-382', name: 'Product Design and Innovation', credits: 2 },
  { code: 'AGO-217', name: 'Agroforestry, Ecosystem and Sustainability', credits: 2 },
  { code: 'AGO-218', name: 'Agroprocessing', credits: 2 },
  { code: 'AGO-219', name: 'Sustainable Crop Management', credits: 2 },
  { code: 'AGO-220', name: 'Foundations of Ecology, Evolution, and Biodiversity', credits: 2 },
  { code: 'AGO-221', name: 'Integrated Agriculture Systems', credits: 2 },
  { code: 'AGO-223', name: 'Hydroponics: Soilless Farming', credits: 2 },
  { code: 'AGO-224', name: 'Mushroom Farming for Sustainable Livelihoods', credits: 2 },
  { code: 'ANO-441', name: 'Elements of Animation & Graphic Design', credits: 2 },
  { code: 'FSO-307', name: 'Digital Cyber Forensics & Mobile Security', credits: 2 },
  { code: 'OE-CUSTOM', name: 'Other Open Elective', credits: 2 },
]

export interface MarkingComponentField {
  id: string
  label: string
  max: number
  weight: number
  group: 'internal' | 'external'
}

export interface MarkingPatternConfig {
  id: string
  courseType: CourseTypeId
  shortLabel: string
  title: string
  subtitle: string
  recommendedForYears?: number[]
  fields: MarkingComponentField[]
}

export const MARKING_PATTERNS: Record<CourseTypeId, MarkingPatternConfig[]> = {
  theory: [
    {
      id: 'theory-senior',
      courseType: 'theory',
      shortLabel: '3rd & 4th Year (40+60)',
      title: 'Theory · 3rd & 4th Year (40 Internal + 60 External)',
      subtitle: '68 internal marks scaled to 40 + 60 External Theory (EST) = 100',
      recommendedForYears: [3, 4],
      fields: [
        { id: 'att', label: 'Attendance', max: 2, weight: 1.18, group: 'internal' },
        { id: 'surp', label: 'Surprise Test', max: 12, weight: 7.06, group: 'internal' },
        { id: 'quiz', label: 'Quiz', max: 4, weight: 2.35, group: 'internal' },
        { id: 'assign', label: 'Assignment', max: 10, weight: 5.88, group: 'internal' },
        { id: 'mst1', label: 'MST 1', max: 20, weight: 11.76, group: 'internal' },
        { id: 'mst2', label: 'MST 2', max: 20, weight: 11.76, group: 'internal' },
        { id: 'ext', label: 'External Theory (EST)', max: 60, weight: 60, group: 'external' },
      ],
    },
    {
      id: 'theory-first-year',
      courseType: 'theory',
      shortLabel: '1st & 2nd Year (50+50)',
      title: 'Theory · 1st & 2nd Year (50 Internal + 50 External)',
      subtitle: 'Internal (50) + External Theory 60 scaled to 50 = 100',
      recommendedForYears: [1, 2],
      fields: [
        { id: 'att', label: 'Attendance', max: 2, weight: 2, group: 'internal' },
        { id: 'mst1', label: 'MST 1', max: 20, weight: 10, group: 'internal' },
        { id: 'mst2', label: 'MST 2', max: 20, weight: 10, group: 'internal' },
        { id: 'assign', label: 'Assignment', max: 12, weight: 12, group: 'internal' },
        { id: 'surp', label: 'Surprise Test / Quiz', max: 12, weight: 6, group: 'internal' },
        { id: 'proj', label: 'Case Study / Project', max: 20, weight: 10, group: 'internal' },
        { id: 'ext', label: 'External Theory (EST)', max: 60, weight: 50, group: 'external' },
      ],
    },
  ],
  'open-elective': [
    {
      id: 'oe-shl-20-20-60',
      courseType: 'open-elective',
      shortLabel: 'SHL (80→20 + 80→20 + 160→60)',
      title: 'Open Elective · SHL Pattern (20 + 20 + 60 = 100)',
      subtitle: 'SHL MST1 (80 → 20) + SHL MST2 (80 → 20) + EST Final (160 → 60)',
      fields: [
        { id: 'mst1', label: 'MST 1 (SHL Score)', max: 80, weight: 20, group: 'internal' },
        { id: 'mst2', label: 'MST 2 (SHL Score)', max: 80, weight: 20, group: 'internal' },
        { id: 'ext', label: 'EST Final Exam', max: 160, weight: 60, group: 'external' },
      ],
    },
    {
      id: 'oe-cuims-20-20-60',
      courseType: 'open-elective',
      shortLabel: 'CUIMS (20 + 20 + 160→60)',
      title: 'Open Elective · CUIMS Marks (20 + 20 + 60 = 100)',
      subtitle: 'Already converted MST1 (/20) + MST2 (/20) + EST Final (160 → 60)',
      fields: [
        { id: 'mst1', label: 'MST 1 (CUIMS)', max: 20, weight: 20, group: 'internal' },
        { id: 'mst2', label: 'MST 2 (CUIMS)', max: 20, weight: 20, group: 'internal' },
        { id: 'ext', label: 'EST Final Exam', max: 160, weight: 60, group: 'external' },
      ],
    },
    {
      id: 'oe-est-60',
      courseType: 'open-elective',
      shortLabel: 'EST Only (160→60)',
      title: 'Open Elective · EST Only (Out of 60)',
      subtitle: '160-mark EST scaled directly to 60',
      fields: [
        { id: 'ext', label: 'EST Final Exam', max: 160, weight: 60, group: 'external' },
      ],
    },
  ],
  aptitude: [
    {
      id: 'aptitude-full',
      courseType: 'aptitude',
      shortLabel: 'Aptitude Full (40+60)',
      title: 'Aptitude Full (40 Internal + 60 Online CBT)',
      subtitle: 'MSTs + Assignment + Surprise + Quiz + Attendance + 160-mark Final CBT',
      fields: [
        { id: 'mst1', label: 'MST 1', max: 20, weight: 10, group: 'internal' },
        { id: 'mst2', label: 'MST 2', max: 20, weight: 10, group: 'internal' },
        { id: 'assign', label: 'Assignment / PBL', max: 12, weight: 6, group: 'internal' },
        { id: 'surp', label: 'Surprise Test', max: 12, weight: 4, group: 'internal' },
        { id: 'quiz', label: 'Quiz', max: 6, weight: 6, group: 'internal' },
        { id: 'att', label: 'Attendance', max: 4, weight: 4, group: 'internal' },
        { id: 'ext', label: 'Final CBT / Online Exam', max: 160, weight: 60, group: 'external' },
      ],
    },
    {
      id: 'online-60',
      courseType: 'aptitude',
      shortLabel: 'Out of 60 (?pattern=60)',
      title: 'Online Exam · Out of 60',
      subtitle: '160-mark Online Exam scaled directly to 60',
      fields: [
        { id: 'ext', label: 'Online Exam Score', max: 160, weight: 60, group: 'external' },
      ],
    },
    {
      id: 'online-100',
      courseType: 'aptitude',
      shortLabel: 'Out of 100',
      title: 'Online Exam · Out of 100',
      subtitle: '160-mark Online Exam scaled directly to 100',
      fields: [
        { id: 'ext', label: 'Online Exam Score', max: 160, weight: 100, group: 'external' },
      ],
    },
  ],
  hybrid: [
    {
      id: 'hybrid-worksheet',
      courseType: 'hybrid',
      shortLabel: 'Worksheet Pattern (70)',
      title: 'Hybrid · Worksheet Pattern (Total 70)',
      subtitle: 'Theory Internal + Practical MST + 10 Worksheets (20) + External Practical (20)',
      fields: [
        { id: 'att', label: 'Attendance', max: 2, weight: 2, group: 'internal' },
        { id: 'surp', label: 'Surprise Test', max: 12, weight: 4, group: 'internal' },
        { id: 'quiz', label: 'Quiz', max: 4, weight: 4, group: 'internal' },
        { id: 'assign', label: 'Assignment / PBL', max: 10, weight: 6, group: 'internal' },
        { id: 'mst1', label: 'MST 1 Hybrid', max: 20, weight: 5, group: 'internal' },
        { id: 'mst2', label: 'MST 2 Hybrid', max: 20, weight: 5, group: 'internal' },
        { id: 'pmst', label: 'Practical MST', max: 10, weight: 4, group: 'internal' },
        ...Array.from({ length: 10 }, (_, i) => ({
          id: `ws${i + 1}`,
          label: `Worksheet ${i + 1}`,
          max: 30,
          weight: 2,
          group: 'internal' as const,
        })),
        { id: 'ext', label: 'External Practical', max: 40, weight: 20, group: 'external' },
      ],
    },
    {
      id: 'hybrid-assessment',
      courseType: 'hybrid',
      shortLabel: 'Assessment Pattern (75)',
      title: 'Hybrid · Assessment Pattern (Total 75)',
      subtitle: '3 Practical Assessments + Practical Mid Term + Theory + End Term (20)',
      fields: [
        { id: 'att', label: 'Attendance', max: 2, weight: 2, group: 'internal' },
        { id: 'mst1', label: 'MST 1 Hybrid', max: 20, weight: 5, group: 'internal' },
        { id: 'mst2', label: 'MST 2 Hybrid', max: 20, weight: 5, group: 'internal' },
        { id: 'pa1', label: 'Practical Assessment 1', max: 30, weight: 7.5, group: 'internal' },
        { id: 'pa2', label: 'Practical Assessment 2', max: 30, weight: 7.5, group: 'internal' },
        { id: 'pa3', label: 'Practical Assessment 3', max: 30, weight: 7.5, group: 'internal' },
        { id: 'pmt', label: 'Practical Mid Term', max: 30, weight: 7.5, group: 'internal' },
        { id: 'proj', label: 'Case Study / Project', max: 20, weight: 5, group: 'internal' },
        { id: 'surp', label: 'Surprise Test / Quiz', max: 12, weight: 3, group: 'internal' },
        { id: 'assign', label: 'Assignment', max: 12, weight: 5, group: 'internal' },
        { id: 'ext', label: 'Practical End Term', max: 40, weight: 20, group: 'external' },
      ],
    },
  ],
  practical: [
    {
      id: 'practical-worksheet',
      courseType: 'practical',
      shortLabel: 'Worksheet Pattern (100)',
      title: 'Practical · Worksheet Pattern (Total 100)',
      subtitle: '10 Experiments (45) + Mid-Term (15) + Practical External (40)',
      fields: [
        ...Array.from({ length: 10 }, (_, i) => ({
          id: `exp${i + 1}`,
          label: `Experiment ${i + 1}`,
          max: 30,
          weight: 4.5,
          group: 'internal' as const,
        })),
        { id: 'mid', label: 'Mid-Term Test', max: 15, weight: 15, group: 'internal' },
        { id: 'ext', label: 'Practical External', max: 40, weight: 40, group: 'external' },
      ],
    },
    {
      id: 'practical-assessment',
      courseType: 'practical',
      shortLabel: 'Assessment Pattern (100)',
      title: 'Practical · Assessment Pattern (Total 100)',
      subtitle: '3 Assessments (45) + Practical MST (15) + External Viva (40)',
      fields: [
        { id: 'pa1', label: 'Practical Assessment 1', max: 30, weight: 15, group: 'internal' },
        { id: 'pa2', label: 'Practical Assessment 2', max: 30, weight: 15, group: 'internal' },
        { id: 'pa3', label: 'Practical Assessment 3', max: 30, weight: 15, group: 'internal' },
        { id: 'pmst', label: 'Practical MST', max: 30, weight: 15, group: 'internal' },
        { id: 'ext', label: 'External Viva / Voce', max: 40, weight: 40, group: 'external' },
      ],
    },
  ],
  graded: [
    {
      id: 'graded-100',
      courseType: 'graded',
      shortLabel: 'Letter Grade (A+ to F)',
      title: 'Grade-Only Subject (Out of 100 · Credits × Grade Point)',
      subtitle: 'Select A+, A, B+, B, C+, C, D, or F directly — weighted by subject credits in SGPA',
      fields: [],
    },
  ],
}

export function calculatePatternBreakdown(
  fields: MarkingComponentField[],
  values: Record<string, number>
) {
  let internalScore = 0
  let internalMax = 0
  let externalScore = 0
  let externalMax = 0

  for (const f of fields) {
    const raw = Math.min(f.max, Math.max(0, values[f.id] || 0))
    const weighted = f.max > 0 ? (raw / f.max) * f.weight : 0
    if (f.group === 'internal') {
      internalScore += weighted
      internalMax += f.weight
    } else {
      externalScore += weighted
      externalMax += f.weight
    }
  }

  const total = internalScore + externalScore
  const totalMax = internalMax + externalMax
  const percentage = totalMax > 0 ? (total / totalMax) * 100 : 0
  const marksLost = Math.max(0, totalMax - total)

  return {
    internalScore,
    internalMax,
    externalScore,
    externalMax,
    total,
    totalMax,
    percentage,
    marksLost,
  }
}

export const GRADE_SCALE: { grade: string; point: number; label: string; minRelPct: number }[] = [
  { grade: 'A+', point: 10, label: 'Outstanding', minRelPct: 90 },
  { grade: 'A', point: 9, label: 'Excellent', minRelPct: 80 },
  { grade: 'B+', point: 8, label: 'Very Good', minRelPct: 70 },
  { grade: 'B', point: 7, label: 'Good', minRelPct: 60 },
  { grade: 'C+', point: 6, label: 'Average', minRelPct: 50 },
  { grade: 'C', point: 5, label: 'Satisfactory', minRelPct: 40 },
  { grade: 'D', point: 4, label: 'Marginal / Pass', minRelPct: 35 },
  { grade: 'F', point: 0, label: 'Fail / Reappear', minRelPct: 0 },
]

export const GRADE_POINTS_MAP: Record<string, number> = {
  'A+': 10,
  A: 9,
  'B+': 8,
  B: 7,
  'C+': 6,
  C: 5,
  D: 4,
  E: 0,
  F: 0,
  I: 0,
  X: 0,
}

export function estimateGradeFromPercentage(pct: number, topperScale: number = 100) {
  const rel = topperScale > 0 ? (pct / topperScale) * 100 : pct
  return GRADE_SCALE.find(g => rel >= g.minRelPct) || GRADE_SCALE[GRADE_SCALE.length - 1]
}

export interface SgpaCourseRow {
  id: string
  name: string
  credits: string
  grade: string
}

export function calculateSgpa(rows: SgpaCourseRow[]) {
  let validCount = 0
  let totalCredits = 0
  let totalWeightedPoints = 0

  for (const r of rows) {
    const cr = parseFloat(r.credits)
    if (!isNaN(cr) && cr > 0 && r.grade in GRADE_POINTS_MAP) {
      validCount++
      totalCredits += cr
      totalWeightedPoints += cr * GRADE_POINTS_MAP[r.grade]
    }
  }

  const sgpa = totalCredits > 0 ? totalWeightedPoints / totalCredits : 0
  return {
    validCount,
    totalCredits,
    totalWeightedPoints,
    sgpa,
    percentage: sgpa * 10,
  }
}

export const SEMESTER_PRESET_COURSES: Record<number, { name: string; credits: string }[]> = {
  1: [
    { name: 'Engineering Mathematics-I', credits: '4' },
    { name: 'Basic Electrical & Electronics', credits: '4' },
    { name: 'Programming for Problem Solving', credits: '4' },
    { name: 'Engineering Physics / Chemistry', credits: '4' },
    { name: 'Communication Skills', credits: '2' },
  ],
  2: [
    { name: 'Engineering Mathematics-II', credits: '4' },
    { name: 'Object Oriented Programming (C++/Java)', credits: '4' },
    { name: 'Digital Electronics', credits: '4' },
    { name: 'Environmental Science (UCT-294)', credits: '2' },
    { name: 'Gender Equity & Empowerment (GEE-101)', credits: '2' },
  ],
  3: [
    { name: 'Data Structures & Algorithms', credits: '4' },
    { name: 'Discrete Mathematics', credits: '4' },
    { name: 'Computer Organization & Architecture', credits: '3' },
    { name: 'Object Oriented Programming in Java', credits: '4' },
    { name: 'Aptitude & Reasoning (APT-301)', credits: '2' },
  ],
  4: [
    { name: 'Design & Analysis of Algorithms', credits: '4' },
    { name: 'Operating Systems', credits: '4' },
    { name: 'Database Management Systems', credits: '4' },
    { name: 'Computer Networks', credits: '3' },
    { name: 'Probability & Statistics', credits: '3' },
  ],
  5: [
    { name: 'Theory of Computation', credits: '4' },
    { name: 'Software Engineering', credits: '3' },
    { name: 'Machine Learning / AI', credits: '4' },
    { name: 'Cloud Computing', credits: '3' },
    { name: 'Open Elective', credits: '2' },
  ],
  6: [
    { name: 'Compiler Design', credits: '4' },
    { name: 'Information & Network Security', credits: '3' },
    { name: 'Full Stack Web Development', credits: '4' },
    { name: 'Competitive Coding / Placement Prep', credits: '2' },
    { name: 'Open Elective', credits: '2' },
  ],
  7: [
    { name: 'Artificial Intelligence', credits: '4' },
    { name: 'Internet of Things (IoT)', credits: '3' },
    { name: 'Distributed Systems', credits: '3' },
    { name: 'Digital Cyber Forensics (FSO-307)', credits: '2' },
    { name: 'Capstone Project Phase-I', credits: '3' },
  ],
  8: [
    { name: 'Major Industrial Internship', credits: '8' },
    { name: 'Capstone Project & Viva', credits: '6' },
    { name: 'Advanced Elective Track', credits: '2' },
  ],
}
