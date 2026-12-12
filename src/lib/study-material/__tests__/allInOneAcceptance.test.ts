import test from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const utils = require('../allInOneUtils.ts') as typeof import('../allInOneUtils')

const {
  CANONICAL_CATEGORY_ORDER,
  DEFAULT_ALL_IN_ONE_FILTER_STATE,
  classifyResourceCategory,
  getResourceFormat,
  getResourceSemester,
  getResourceYear,
  getResourceExamTypeName,
  getCleanResourceCardTitle,
  normalizeInitialCategoryFilter,
  buildAllInOneStats,
  sortAllInOneResources,
  filterAndSortAllInOneResources,
  groupResourcesBySemester,
  groupResourcesByCategory,
  groupResourcesBySubject,
} = utils

type SyntheticResource = {
  id: string
  exam_year: number | null | undefined
  file_path: string
  file_type: string
  original_filename: string
  title?: string
  resource_format?: string
  external_url?: string
  channel_name?: string
  created_at: string
  download_count: number
  subject_id: number | null
  subjects: {
    id: number
    name: string
    code: string
    semester: number | null | undefined
    year?: number | null
    branch_id?: number | null
  } | null
  exam_types: { id: number; name: string } | Array<{ id: number; name: string }> | null
  users: { name: string; username: string; cu_verified: boolean; role: string } | null
}

/**
 * Generates a deterministic large-scale synthetic catalog (>= 1,250 items)
 * covering all canonical categories, PYQ variants, external formats,
 * unassigned subjects, out-of-range semesters, array exam_types, and tie cases.
 */
function buildLargeSyntheticCatalog(totalTarget = 1260): {
  resources: SyntheticResource[]
  upvoteCounts: Record<string, number>
} {
  const resources: SyntheticResource[] = []
  const upvoteCounts: Record<string, number> = {}

  const subjectsPool = [
    { id: 101, name: 'Mathematics I', code: '22MTH-101', semester: 1, year: 1, branch_id: 1 },
    { id: 102, name: 'Engineering Physics', code: '22PHY-102', semester: 1, year: 1, branch_id: 1 },
    { id: 103, name: 'Programming in C', code: '22CSH-103', semester: 2, year: 1, branch_id: 1 },
    { id: 104, name: 'Digital Electronics', code: '22ECH-104', semester: 2, year: 1, branch_id: 2 },
    { id: 105, name: 'Data Structures & Algorithms', code: '23CSH-241', semester: 3, year: 2, branch_id: 1 },
    { id: 106, name: 'Operating Systems', code: '23CSH-242', semester: 3, year: 2, branch_id: 1 },
    { id: 107, name: 'Database Management Systems', code: '23CSH-243', semester: 4, year: 2, branch_id: 2 },
    { id: 108, name: 'Discrete Mathematics', code: '23MTH-204', semester: 4, year: 2, branch_id: 3 },
    { id: 109, name: 'Design & Analysis of Algorithms', code: '21CSH-311', semester: 5, year: 3, branch_id: 1 },
    { id: 110, name: 'Computer Networks', code: '23CSH-312', semester: 5, year: 3, branch_id: 1 },
    { id: 111, name: 'Theory of Computation', code: '22CST-390', semester: 6, year: 3, branch_id: 2 },
    { id: 112, name: 'Cloud Computing Architecture', code: '23CST-305', semester: 6, year: 3, branch_id: 3 },
    { id: 113, name: 'Machine Learning Systems', code: '21CSH-401', semester: 7, year: 4, branch_id: 2 },
    { id: 114, name: 'Cryptography & Network Security', code: '21CSH-402', semester: 7, year: 4, branch_id: 1 },
    { id: 115, name: 'Big Data Analytics', code: '21CSH-404', semester: 8, year: 4, branch_id: 3 },
    { id: 116, name: 'Software Testing & QA', code: '21CSH-405', semester: 8, year: 4, branch_id: 4 },
  ]

  const pyqExamNames = [
    'EST (60M)',
    'End Sem',
    'Mid Sem 1',
    'MST1',
    'MST2',
    'EST',
    'Sample Paper',
    'Question Paper',
  ]

  for (let i = 0; i < totalTarget; i++) {
    const id = `syn-res-${String(i).padStart(4, '0')}`
    const baseSubj = subjectsPool[i % subjectsPool.length]
    const variant = i % 20

    // Deterministic timestamp with intentional ties on every 5th element
    const dayOffset = Math.floor(i / 5) % 28
    const monthOffset = Math.floor(i / 140) % 12
    const createdAt = new Date(Date.UTC(2024, monthOffset, 1 + dayOffset, 10, 0, 0)).toISOString()

    let subjects: SyntheticResource['subjects'] = { ...baseSubj }
    let subjectId: number | null = baseSubj.id
    let filePath = `vault/sem-${baseSubj.semester}/${id}.pdf`
    let fileType = 'application/pdf'
    let originalFilename = `${baseSubj.code}_Material_${i}.pdf`
    let examTypes: SyntheticResource['exam_types'] = { id: 1, name: 'Notes' }
    let resourceFormat: string | undefined
    let externalUrl: string | undefined
    let channelName: string | undefined
    let examYear: number | null | undefined = 2020 + (i % 6)
    let users: SyntheticResource['users'] = {
      name: i % 4 === 0 ? 'Prevu Team' : `Student ${i % 30}`,
      username: i % 4 === 0 ? 'admin' : `student_${i % 30}`,
      cu_verified: i % 3 !== 0,
      role: i % 4 === 0 ? 'admin' : 'student',
    }

    switch (variant) {
      case 0:
      case 1:
      case 2: {
        // PYQ variants including 'EST (60M)', 'End Sem', 'Mid Sem 1', plus array exam_types
        const pyqLabel = pyqExamNames[i % pyqExamNames.length]
        examTypes = i % 3 === 0 ? [{ id: 10 + (i % 8), name: pyqLabel }] : { id: 10 + (i % 8), name: pyqLabel }
        originalFilename = `${baseSubj.code}_${pyqLabel.replace(/\s+/g, '_')}.pdf`
        break
      }
      case 3:
      case 4: {
        examTypes = { id: 20, name: i % 2 === 0 ? 'Notes' : 'Study Material' }
        originalFilename =
          i % 6 === 0
            ? `WhatsApp Image 2025-01-01 at 10.20.${String(i % 60).padStart(2, '0')}.jpeg`
            : `${baseSubj.name.replace(/\s+/g, '_')}_Unit_${(i % 5) + 1}_Notes.pdf`
        break
      }
      case 5: {
        examTypes = { id: 21, name: i % 2 === 0 ? 'Reference Book' : 'Standard Textbook' }
        originalFilename = `${baseSubj.code} (Part ${(i % 3) + 1} of 3)`
        break
      }
      case 6: {
        examTypes = { id: 22, name: 'Syllabus' }
        originalFilename = `${baseSubj.code}_Syllabus_2025.pdf`
        break
      }
      case 7: {
        examTypes = { id: 23, name: 'Assignment' }
        originalFilename = `${baseSubj.code}_Assignment_${(i % 4) + 1}.pdf`
        break
      }
      case 8: {
        examTypes = { id: 24, name: 'Lab Manual' }
        originalFilename = `${baseSubj.code}_Lab_Manual.pdf`
        break
      }
      case 9: {
        examTypes = { id: 25, name: i % 2 === 0 ? 'Question Bank' : 'Important Questions' }
        originalFilename = `${baseSubj.code}_QBank.pdf`
        break
      }
      case 10: {
        examTypes = { id: 26, name: i % 2 === 0 ? 'Cheatsheet' : 'Formula Sheet' }
        originalFilename = `${baseSubj.code}_Cheatsheet.pdf`
        break
      }
      case 11:
      case 12: {
        fileType = 'link/youtube'
        filePath =
          i % 2 === 0
            ? `https://www.youtube.com/playlist?list=PL_SYN_${i}`
            : `https://youtu.be/vid_${i}`
        examTypes = { id: 27, name: 'YouTube Playlist' }
        channelName = i % 2 === 0 ? 'Gate Smashers' : 'Striver TUF'
        originalFilename = `${baseSubj.name} Full Video Playlist ${i}`
        break
      }
      case 13: {
        fileType = 'link/gdrive'
        filePath = `https://drive.google.com/drive/folders/syn_folder_${i}`
        examTypes = { id: 28, name: 'Google Drive' }
        originalFilename = `${baseSubj.code}_Drive_Archive`
        break
      }
      case 14: {
        examTypes = { id: 29, name: i % 2 === 0 ? 'Reappear PYQ' : 'Remedial Notes' }
        originalFilename = `${baseSubj.code}_Reappear_Pack.pdf`
        break
      }
      case 15: {
        // Unknown / uncategorized exam_types -> 'other'
        examTypes = { id: 99, name: i % 2 === 0 ? 'Academic Calendar' : 'Workshop Flyer' }
        fileType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        filePath = `https://example.com/files/${id}.docx`
        originalFilename = `General_Notice_${i}.docx`
        break
      }
      case 16: {
        // Unassigned subjects: null -> semester 0, year 0
        subjects = null
        subjectId = null
        examTypes = []
        examYear = null
        users = null
        originalFilename = `Cross_Department_Handbook_${i}.pdf`
        break
      }
      case 17: {
        // Invalid semester 0 -> semester 0, year 0
        subjects = { ...baseSubj, semester: 0, year: 0 }
        examTypes = null
        examYear = undefined
        originalFilename = `Orientation_Guide_${i}.pdf`
        break
      }
      case 18: {
        // Out-of-range semester 9 -> semester 0, year fallback 0
        subjects = { ...baseSubj, semester: 9, year: null }
        examTypes = [{ id: 3, name: 'EST (60M)' }]
        originalFilename = `Honors_Elective_EST_${i}.pdf`
        break
      }
      case 19: {
        // Subjects without explicit year, derived from semester
        subjects = { ...baseSubj, year: null }
        resourceFormat = i % 2 === 0 ? 'youtube' : 'gdrive'
        externalUrl =
          resourceFormat === 'youtube'
            ? `https://www.youtube.com/watch?v=abc${i}`
            : `https://drive.google.com/file/d/doc${i}/view`
        filePath = ''
        fileType = ''
        examTypes = { id: 4, name: 'Notes' }
        originalFilename = `${baseSubj.name} Curated Link ${i}`
        break
      }
    }

    resources.push({
      id,
      exam_year: examYear,
      file_path: filePath,
      file_type: fileType,
      original_filename: originalFilename,
      resource_format: resourceFormat,
      external_url: externalUrl,
      channel_name: channelName,
      created_at: createdAt,
      download_count: (i * 17) % 500,
      subject_id: subjectId,
      subjects,
      exam_types: examTypes,
      users,
    })

    if (i % 3 === 0) {
      upvoteCounts[id] = (i * 7) % 120
    }
  }

  return { resources, upvoteCounts }
}

test('Acceptance: 1,260-item mixed catalog satisfies zero-truncation partition invariants across stats and all grouping modes', () => {
  const { resources, upvoteCounts } = buildLargeSyntheticCatalog(1260)
  assert.ok(resources.length >= 1250)

  const stats = buildAllInOneStats(resources)
  assert.equal(stats.totalCount, resources.length)

  const sumCategories = Object.values(stats.categoryCounts).reduce((a, b) => a + b, 0)
  const sumSemesters = Object.values(stats.semesterCounts).reduce((a, b) => a + b, 0)
  const sumYears = Object.values(stats.yearCounts).reduce((a, b) => a + b, 0)
  const sumFormats = Object.values(stats.formatCounts).reduce((a, b) => a + b, 0)

  assert.equal(sumCategories, resources.length, 'Category counts must partition 100% of resources')
  assert.equal(sumSemesters, resources.length, 'Semester counts (1..8 + 0) must partition 100% of resources')
  assert.equal(sumYears, resources.length, 'Year counts (1..4 + 0) must partition 100% of resources')
  assert.equal(sumFormats, resources.length, 'Format counts must partition 100% of resources')

  // Every canonical category should be populated in this synthetic dataset
  for (const cat of CANONICAL_CATEGORY_ORDER) {
    assert.ok(stats.categoryCounts[cat] > 0, `Expected non-zero count for category ${cat}`)
  }

  // Unassigned / sem 0 / sem 9 must all land in bucket 0
  assert.ok(stats.semesterCounts[0] > 0)
  assert.ok(stats.yearCounts[0] > 0)

  // Default filter state must return 100% of resources without truncation
  const unfiltered = filterAndSortAllInOneResources(resources, DEFAULT_ALL_IN_ONE_FILTER_STATE, upvoteCounts)
  assert.equal(unfiltered.length, resources.length)

  // Every grouping mode must be a lossless, non-overlapping partition of the dataset
  const groupedModes = [
    { name: 'semester', groups: groupResourcesBySemester(unfiltered) },
    { name: 'category', groups: groupResourcesByCategory(unfiltered) },
    { name: 'subject', groups: groupResourcesBySubject(unfiltered) },
  ]

  for (const mode of groupedModes) {
    const seenIds = new Set<string>()
    let groupedTotal = 0

    for (const group of mode.groups) {
      groupedTotal += group.items.length
      const breakdownSum = Object.values(group.categoryBreakdown).reduce((a, b) => a + b, 0)
      assert.equal(
        breakdownSum,
        group.items.length,
        `Mode ${mode.name} group ${group.key} categoryBreakdown must equal items.length`
      )
      for (const item of group.items) {
        assert.equal(seenIds.has(item.id), false, `Duplicate item ${item.id} in ${mode.name} grouping`)
        seenIds.add(item.id)
      }
    }

    assert.equal(groupedTotal, resources.length, `Mode ${mode.name} dropped or duplicated items`)
    assert.equal(seenIds.size, resources.length, `Mode ${mode.name} unique ID count mismatch`)
  }
})

test('Acceptance: PYQ variants, external precedence, array exam_types, and unassigned semesters classify deterministically', () => {
  assert.equal(classifyResourceCategory({ exam_types: { name: 'EST (60M)' } }), 'pyq')
  assert.equal(classifyResourceCategory({ exam_types: [{ name: 'EST (60M)' }] }), 'pyq')
  assert.equal(classifyResourceCategory({ exam_types: { name: 'End Sem' } }), 'pyq')
  assert.equal(classifyResourceCategory({ exam_types: [{ name: 'Mid Sem 1' }] }), 'pyq')
  assert.equal(classifyResourceCategory({ exam_types: { name: 'Mid Sem 2' } }), 'pyq')

  // External YouTube / GDrive hints override exam_types labels so format & category stay consistent
  assert.equal(
    classifyResourceCategory({
      resource_format: 'youtube',
      external_url: 'https://www.youtube.com/watch?v=xyz',
      exam_types: { name: 'EST (60M)' },
    }),
    'youtube'
  )
  assert.equal(
    classifyResourceCategory({
      file_type: 'link/gdrive',
      file_path: 'https://drive.google.com/drive/folders/123',
      exam_types: { name: 'Notes' },
    }),
    'gdrive'
  )

  // Unknown exam types and missing subjects fall back safely
  assert.equal(classifyResourceCategory({ exam_types: { name: 'Alumni Talk Deck' }, subjects: null }), 'other')
  assert.equal(classifyResourceCategory({ exam_types: [], subjects: null }), 'other')
  assert.equal(getResourceExamTypeName({ exam_types: [{ name: 'End Sem' }] }), 'End Sem')
  assert.equal(getResourceExamTypeName({ exam_types: [] }), 'Resource')

  assert.equal(getResourceSemester({ subjects: null }), 0)
  assert.equal(getResourceSemester({ subjects: { semester: 0 } }), 0)
  assert.equal(getResourceSemester({ subjects: { semester: 9 } }), 0)
  assert.equal(getResourceYear({ subjects: null }), 0)
  assert.equal(getResourceYear({ subjects: { semester: 0, year: 0 } }), 0)
  assert.equal(getResourceYear({ subjects: { semester: 9, year: null } }), 0)
  assert.equal(getResourceYear({ subjects: { semester: 7, year: null } }), 4)

  assert.equal(getResourceFormat({ file_type: 'application/pdf', file_path: 'a/b.pdf' }), 'pdf')
  assert.equal(getResourceFormat({ external_url: 'https://youtu.be/abc123' }), 'youtube')
  assert.equal(getResourceFormat({ external_url: 'https://drive.google.com/open?id=1' }), 'gdrive')
})

test('Acceptance: Multi-facet filtering, search across all metadata fields, and tie-breaking sort order', () => {
  const { resources, upvoteCounts } = buildLargeSyntheticCatalog(1260)

  // Search by channel_name
  const gateSmashers = filterAndSortAllInOneResources(resources, { search: 'gate smashers' }, upvoteCounts)
  assert.ok(gateSmashers.length > 0)
  assert.ok(gateSmashers.every(r => classifyResourceCategory(r) === 'youtube'))

  // Search by exam_type string (including array exam_types)
  const est60m = filterAndSortAllInOneResources(resources, { search: 'EST (60M)' }, upvoteCounts)
  assert.ok(est60m.length > 0)
  assert.ok(est60m.every(r => getResourceExamTypeName(r) === 'EST (60M)'))

  // Search by subject code & branch intersection
  const branch2Sem4 = filterAndSortAllInOneResources(
    resources,
    { branch: 2, sem: 4, category: 'pyq' },
    upvoteCounts
  )
  assert.ok(branch2Sem4.length > 0)
  assert.ok(
    branch2Sem4.every(
      r =>
        r.subjects?.branch_id === 2 &&
        getResourceSemester(r) === 4 &&
        classifyResourceCategory(r) === 'pyq'
    )
  )

  // General & Unassigned (year: 0, sem: 0) filter returns non-empty unassigned items
  const generalOnly = filterAndSortAllInOneResources(resources, { year: 0, sem: 0 }, upvoteCounts)
  assert.ok(generalOnly.length > 0)
  assert.ok(generalOnly.every(r => getResourceSemester(r) === 0 && getResourceYear(r) === 0))

  // Sort modes check on filtered subset + explicit tie-breaking verification
  const tiedItems = [
    {
      id: 'id-b',
      created_at: '2025-02-01T10:00:00Z',
      download_count: 100,
      exam_year: 2024,
      original_filename: 'Alpha_Notes.pdf',
      subjects: { semester: 3, name: 'OS' },
    },
    {
      id: 'id-a',
      created_at: '2025-02-01T10:00:00Z',
      download_count: 100,
      exam_year: 2024,
      original_filename: 'Alpha_Notes.pdf',
      subjects: { semester: 3, name: 'OS' },
    },
    {
      id: 'id-c',
      created_at: '2025-02-01T10:00:00Z',
      download_count: 100,
      exam_year: 2024,
      original_filename: 'Beta_Notes.pdf',
      subjects: { semester: 3, name: 'OS' },
    },
    {
      id: 'id-d',
      created_at: '2025-02-02T10:00:00Z',
      download_count: 100,
      exam_year: 2024,
      original_filename: 'Zeta_Notes.pdf',
      subjects: { semester: 1, name: 'Math' },
    },
    {
      id: 'id-e',
      created_at: '2025-02-03T10:00:00Z',
      download_count: 50,
      exam_year: 2025,
      original_filename: 'General_Guide.pdf',
      subjects: null,
    },
  ]

  const tiedUpvotes = { 'id-a': 10, 'id-b': 10, 'id-c': 10, 'id-d': 25, 'id-e': 10 }

  // semester_asc puts sem 1 first, then sem 3 (newer timestamp or title asc then id asc), and sem 0 (99) last
  const bySem = sortAllInOneResources(tiedItems, 'semester_asc', tiedUpvotes)
  assert.deepEqual(
    bySem.map(x => x.id),
    ['id-d', 'id-a', 'id-b', 'id-c', 'id-e']
  )

  // upvotes_desc puts id-d (25) first, then ties on 10 broken by created_at desc -> id-e (Feb 3), then Alpha (Feb 1, id-a < id-b), then Beta
  const byUpvotes = sortAllInOneResources(tiedItems, 'upvotes_desc', tiedUpvotes)
  assert.deepEqual(
    byUpvotes.map(x => x.id),
    ['id-d', 'id-e', 'id-a', 'id-b', 'id-c']
  )

  // downloads_desc puts 100s before 50, breaking 100 ties by created_at desc -> id-d (Feb 2), then Alpha (id-a, id-b), then Beta
  const byDownloads = sortAllInOneResources(tiedItems, 'downloads_desc', tiedUpvotes)
  assert.deepEqual(
    byDownloads.map(x => x.id),
    ['id-d', 'id-a', 'id-b', 'id-c', 'id-e']
  )

  // exam_year_desc puts 2025 (id-e) first
  const byExamYear = sortAllInOneResources(tiedItems, 'exam_year_desc', tiedUpvotes)
  assert.equal(byExamYear[0].id, 'id-e')

  // title_asc sorts Alpha before Beta before General before Zeta, breaking Alpha tie by id-a < id-b
  const byTitle = sortAllInOneResources(tiedItems, 'title_asc', tiedUpvotes)
  assert.deepEqual(
    byTitle.map(x => x.id),
    ['id-a', 'id-b', 'id-c', 'id-e', 'id-d']
  )
})

test('Acceptance: clean title normalization and URL category normalization cover all entrypoints', () => {
  assert.equal(
    getCleanResourceCardTitle({
      original_filename: '23CSH-241 (Part 2 of 3)',
      subjects: { name: 'Data Structures & Algorithms' },
    }),
    'Data Structures & Algorithms (Part 2 of 3)'
  )
  assert.equal(
    getCleanResourceCardTitle({
      original_filename: 'IMG_20250101_001.png',
      subjects: { name: 'Computer Networks' },
    }),
    'Computer Networks'
  )

  const urlMappings: Array<[string | undefined, string]> = [
    [undefined, 'ALL'],
    ['ALL', 'ALL'],
    ['all_resources', 'ALL'],
    ['Notes', 'notes'],
    ['Book', 'book'],
    ['PYQ', 'pyq'],
    ['MST1', 'pyq'],
    ['MST2', 'pyq'],
    ['EST', 'pyq'],
    ['Lab Manual', 'lab'],
    ['Question Bank', 'question_bank'],
    ['Cheatsheet', 'cheatsheet'],
    ['Syllabus', 'syllabus'],
    ['Assignment', 'assignment'],
    ['YouTube', 'youtube'],
    ['Drive', 'gdrive'],
    ['Reappear', 'reappear'],
    ['Other', 'other'],
    ['nonexistent-cat', 'ALL'],
  ]

  for (const [raw, expected] of urlMappings) {
    assert.equal(normalizeInitialCategoryFilter(raw), expected, `Failed mapping for ${String(raw)}`)
  }
})
