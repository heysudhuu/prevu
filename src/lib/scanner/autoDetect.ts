/**
 * Intelligent client-side metadata detection from file names and PDF headers.
 * Extracts: Subject, Subject Code, Exam/Material Type, Academic Year, Semester, and Unit.
 */

export interface SubjectOption {
  id: number
  name: string
  code: string
  year: number
  semester: number
  branch_id?: number
}

export interface DetectedMetadata {
  subjectName?: string
  subjectCode?: string
  year?: number
  semester?: number
  examType?: string
  materialType?: string
  category?: 'exam_paper' | 'study_material'
  examYear?: number
  unit?: string
  confidenceScore: number // 0 to 100
  matchedSubjectId?: number
  detectedFrom: string[] // List of fields detected
  sourceName?: string // Filename or relative path analyzed
}

/**
 * Extracts raw ASCII text from the first 48KB of a PDF or text file.
 */
async function extractHeaderSnippet(file: File): Promise<string> {
  try {
    const slice = file.slice(0, 48 * 1024)
    const arrayBuffer = await slice.arrayBuffer()
    const decoder = new TextDecoder('latin1')
    return decoder.decode(arrayBuffer)
  } catch {
    return ''
  }
}

/**
 * Clean & normalize a string for fuzzy token matching.
 */
function normalize(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9]/g, ' ')
}

/**
 * Analyzes the uploaded file (filename + raw header content) and attempts to auto-detect
 * subject, exam type, year, and category against the available subjects in the database.
 */
export async function detectMetadataFromFile(
  file: File,
  knownSubjects: SubjectOption[]
): Promise<DetectedMetadata | null> {
  if (!file) return null

  const fileName = file.name
  const relativePath = (file as File & { webkitRelativePath?: string }).webkitRelativePath || ''
  const pathAndName = relativePath ? `${relativePath} ${fileName}` : fileName
  const headerContent = file.type === 'application/pdf' || file.name.endsWith('.pdf')
    ? await extractHeaderSnippet(file)
    : ''

  // Combine path/filename with header text for comprehensive detection
  const combinedText = `${pathAndName} ${headerContent}`
  const normalizedText = normalize(combinedText)
  const normalizedFileName = normalize(pathAndName)

  const detected: DetectedMetadata = {
    confidenceScore: 0,
    detectedFrom: [],
    sourceName: relativePath || fileName
  }

  // 1. Detect Exam Year (2018 - 2029)
  const yearMatch = pathAndName.match(/\b(201[8-9]|202[0-9])\b/) || combinedText.match(/\b(201[8-9]|202[0-9])\b/)
  if (yearMatch) {
    detected.examYear = parseInt(yearMatch[1], 10)
    detected.confidenceScore += 20
    detected.detectedFrom.push(`Year (${detected.examYear})`)
  }

  // 1b. Detect Semester / Academic Year from filename or folder path
  const semMatch = normalizedFileName.match(/\b(?:sem|semester)\s*([1-8])\b/)
  if (semMatch) {
    const sem = parseInt(semMatch[1], 10)
    detected.semester = sem
    detected.year = Math.ceil(sem / 2)
    detected.confidenceScore += 15
    detected.detectedFrom.push(`Sem ${sem}`)
  } else {
    const acadYrMatch = normalizedFileName.match(/\b(?:([1-4])(?:st|nd|rd|th)?\s*(?:year|yr)|year\s*([1-4]))\b/)
    if (acadYrMatch) {
      const yr = parseInt(acadYrMatch[1] || acadYrMatch[2], 10)
      detected.year = yr
      detected.confidenceScore += 10
      detected.detectedFrom.push(`Year ${yr}`)
    }
  }

  // 2. Detect Category & Exam/Material Type
  const lowerNorm = normalizedFileName
  let isStudy = false

  if (/\b(notes?|handwritten|lecture\s*notes?)\b/.test(lowerNorm)) {
    detected.category = 'study_material'
    detected.materialType = 'Notes'
    isStudy = true
    detected.detectedFrom.push('Material Type (Notes)')
    detected.confidenceScore += 25
  } else if (/\b(syllabus|course\s*blueprint|outline)\b/.test(lowerNorm)) {
    detected.category = 'study_material'
    detected.materialType = 'Syllabus'
    isStudy = true
    detected.detectedFrom.push('Material Type (Syllabus)')
    detected.confidenceScore += 25
  } else if (/\b(assignment|solution|tutorial)\b/.test(lowerNorm)) {
    detected.category = 'study_material'
    detected.materialType = 'Assignment'
    isStudy = true
    detected.detectedFrom.push('Material Type (Assignment)')
    detected.confidenceScore += 25
  } else if (/\b(lab|practical|manual)\b/.test(lowerNorm)) {
    detected.category = 'study_material'
    detected.materialType = 'Lab Manual'
    isStudy = true
    detected.detectedFrom.push('Material Type (Lab Manual)')
    detected.confidenceScore += 25
  } else if (/\b(cheatsheet|formula\s*sheet|summary)\b/.test(lowerNorm)) {
    detected.category = 'study_material'
    detected.materialType = 'Cheatsheet'
    isStudy = true
    detected.detectedFrom.push('Material Type (Cheatsheet)')
    detected.confidenceScore += 25
  }

  // If not study material, check for Exam Papers (MST1, MST2, EST)
  if (!isStudy) {
    if (/\b(mst\s*1|mst1|mid\s*sem\s*1|mid\s*term\s*1|sessional\s*1)\b/.test(normalizedText)) {
      detected.category = 'exam_paper'
      detected.examType = 'MST1'
      detected.detectedFrom.push('Exam Type (MST1)')
      detected.confidenceScore += 25
    } else if (/\b(mst\s*2|mst2|mid\s*sem\s*2|mid\s*term\s*2|sessional\s*2)\b/.test(normalizedText)) {
      detected.category = 'exam_paper'
      detected.examType = 'MST2'
      detected.detectedFrom.push('Exam Type (MST2)')
      detected.confidenceScore += 25
    } else if (/\b(est|end\s*sem|final\s*exam|regular\s*exam)\b/.test(normalizedText)) {
      detected.category = 'exam_paper'
      detected.examType = 'EST'
      detected.detectedFrom.push('Exam Type (EST)')
      detected.confidenceScore += 25
    }
  }

  // 3. Detect Unit / Module (e.g. Unit 1, Unit 2, Unit 3, Unit 4)
  const unitMatch = normalizedFileName.match(/\b(unit\s*([1-4])|module\s*([1-4]))\b/)
  if (unitMatch) {
    const num = unitMatch[2] || unitMatch[3]
    detected.unit = `Unit ${num}`
    detected.detectedFrom.push(detected.unit)
    detected.confidenceScore += 15
  }

  // 4. Match against Known Subjects
  const STOP_TOKENS = new Set([
    'old', 'new', 'notes', 'note', 'paper', 'papers', 'exam', 'unit', 'part',
    'lab', 'book', 'guide', 'intro', 'introduction', 'basics', 'basic',
    'fundamentals', 'theory', 'science', 'engineering', 'management',
    'system', 'systems', 'design', 'technology', 'applications', 'application',
    'and', 'for', 'the', 'with', 'using', 'into', 'from'
  ])

  if (knownSubjects && knownSubjects.length > 0) {
    let bestMatch: SubjectOption | null = null
    let bestScore = 0

    for (const sub of knownSubjects) {
      const subNameNorm = normalize(sub.name)
      const subCodeNorm = normalize(sub.code)

      // Direct exact or code match
      if (subCodeNorm && subCodeNorm.length >= 3 && normalizedText.includes(subCodeNorm)) {
        bestMatch = sub
        bestScore = 100
        break
      }

      // Check meaningful tokens of subject name using word boundaries
      const allTokens = subNameNorm.split(/\s+/).filter(t => t.length > 2)
      const meaningfulTokens = allTokens.filter(t => !STOP_TOKENS.has(t))
      const tokensToCheck = meaningfulTokens.length > 0 ? meaningfulTokens : allTokens
      if (tokensToCheck.length === 0) continue

      let matchCount = 0
      for (const token of tokensToCheck) {
        const tokenRe = new RegExp(`\\b${token}\\b`)
        if (tokenRe.test(normalizedFileName) || tokenRe.test(normalizedText)) {
          matchCount++
        }
      }

      // Require at least 2 meaningful tokens OR 100% of a 1-token subject name
      const minRequired = tokensToCheck.length === 1 ? 1 : 2
      if (matchCount >= minRequired) {
        const ratioScore = Math.round((matchCount / tokensToCheck.length) * 60) + matchCount * 5
        if (ratioScore > bestScore) {
          bestScore = ratioScore
          bestMatch = sub
        }
      }
    }

    if (bestMatch && bestScore > 0) {
      detected.subjectName = bestMatch.name
      detected.subjectCode = bestMatch.code
      if (!detected.year) detected.year = bestMatch.year
      if (!detected.semester) detected.semester = bestMatch.semester
      detected.matchedSubjectId = bestMatch.id
      detected.detectedFrom.push(`Subject (${bestMatch.name})`)
      detected.confidenceScore += bestScore >= 90 ? 45 : 35
    }
  }

  detected.confidenceScore = Math.min(100, detected.confidenceScore)
  return detected.confidenceScore >= 20 ? detected : null
}
