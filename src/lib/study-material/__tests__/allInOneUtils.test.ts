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
  filterAndSortAllInOneResources,
  groupResourcesBySemester,
  groupResourcesByCategory,
  groupResourcesBySubject,
} = utils

function buildSampleDataset() {
  return [
    {
      id: 'res-pyq-mst1',
      exam_year: 2024,
      file_path: 'papers/mst1-dsa.pdf',
      file_type: 'application/pdf',
      original_filename: '23CSH-241_MST1.pdf',
      created_at: '2025-01-10T10:00:00Z',
      download_count: 120,
      subject_id: 31,
      subjects: { id: 31, name: 'Data Structure & ADS', code: '23CSH-241', semester: 3, year: 2, branch_id: 1 },
      exam_types: { id: 1, name: 'MST1' },
      users: { name: 'Aarav', username: 'aarav_cu', cu_verified: true, role: 'student' },
    },
    {
      id: 'res-pyq-est60',
      exam_year: 2023,
      file_path: 'papers/est-os.pdf',
      file_type: 'application/pdf',
      original_filename: 'Operating_Systems_EST.pdf',
      created_at: '2025-01-08T10:00:00Z',
      download_count: 250,
      subject_id: 11,
      subjects: { id: 11, name: 'Operating System', code: '23CSH-242', semester: 3, year: 2, branch_id: 1 },
      exam_types: [{ id: 3, name: 'EST (60M)' }],
      users: { name: 'Prevu Team', username: 'admin', cu_verified: true, role: 'admin' },
    },
    {
      id: 'res-notes-1',
      exam_year: 2024,
      file_path: 'notes/unit1-notes.pdf',
      file_type: 'application/pdf',
      original_filename: 'WhatsApp Image 2025-01-01 at 10.20.30.jpeg',
      created_at: '2025-01-12T10:00:00Z',
      download_count: 85,
      subject_id: 3,
      subjects: { id: 3, name: 'Mathematics 1', code: '22MTH101', semester: 1, year: 1, branch_id: 1 },
      exam_types: { id: 4, name: 'Notes' },
      users: { name: 'Riya', username: 'riya_m', cu_verified: true, role: 'student' },
    },
    {
      id: 'res-book-1',
      exam_year: 2022,
      file_path: 'books/clrs.pdf',
      file_type: 'application/pdf',
      original_filename: 'Introduction_to_Algorithms_CLRS.pdf',
      created_at: '2025-01-05T10:00:00Z',
      download_count: 340,
      subject_id: 18,
      subjects: { id: 18, name: 'Design & Analysis of Algorithms', code: '21CSH-311', semester: 5, year: 3, branch_id: 1 },
      exam_types: { id: 5, name: 'Reference Book' },
      users: { name: 'Karan', username: 'karan_dev', cu_verified: false, role: 'student' },
    },
    {
      id: 'res-syllabus-1',
      exam_year: 2024,
      file_path: 'syllabus/sem7-syllabus.pdf',
      file_type: 'application/pdf',
      original_filename: 'Cloud_Syllabus.pdf',
      created_at: '2025-01-04T10:00:00Z',
      download_count: 45,
      subject_id: 45,
      subjects: { id: 45, name: 'Cloud Computing Architecture', code: '23CST-305', semester: 6, year: 3, branch_id: 2 },
      exam_types: { id: 6, name: 'Syllabus' },
      users: { name: 'Neha', username: 'neha_ai', cu_verified: true, role: 'student' },
    },
    {
      id: 'res-assign-1',
      exam_year: 2024,
      file_path: 'assignments/java-a1.pdf',
      file_type: 'application/pdf',
      original_filename: 'Java_Assignment_1.pdf',
      created_at: '2025-01-03T10:00:00Z',
      download_count: 30,
      subject_id: 16,
      subjects: { id: 16, name: 'Java Programming & OOPS', code: '22CSH-201', semester: 3, year: 2, branch_id: 1 },
      exam_types: { id: 8, name: 'Assignment' },
      users: { name: 'Vikram', username: 'vikram99', cu_verified: true, role: 'student' },
    },
    {
      id: 'res-lab-1',
      exam_year: 2024,
      file_path: 'labs/dbms-lab.pdf',
      file_type: 'application/pdf',
      original_filename: 'DBMS_Lab_Manual.pdf',
      created_at: '2025-01-02T10:00:00Z',
      download_count: 64,
      subject_id: 29,
      subjects: { id: 29, name: 'Database Management System', code: '23CSH-243', semester: 3, year: 2, branch_id: 1 },
      exam_types: { id: 10, name: 'Lab Manual' },
      users: { name: 'Simran', username: 'simran', cu_verified: true, role: 'student' },
    },
    {
      id: 'res-qbank-1',
      exam_year: 2024,
      file_path: 'qbank/cn-imp.pdf',
      file_type: 'application/pdf',
      original_filename: 'CN_Important_Questions.pdf',
      created_at: '2025-01-01T10:00:00Z',
      download_count: 91,
      subject_id: 33,
      subjects: { id: 33, name: 'Computer Network', code: '23CSH-312', semester: 5, year: 3, branch_id: 1 },
      exam_types: { id: 11, name: 'Question Bank' },
      users: { name: 'Ananya', username: 'ananya', cu_verified: true, role: 'student' },
    },
    {
      id: 'res-cheat-1',
      exam_year: 2024,
      file_path: 'cheatsheets/toc-formulas.pdf',
      file_type: 'application/pdf',
      original_filename: 'TOC_Cheatsheet.pdf',
      created_at: '2024-12-30T10:00:00Z',
      download_count: 150,
      subject_id: 17,
      subjects: { id: 17, name: 'Theory Of Computation', code: '22CST-390', semester: 6, year: 3, branch_id: 1 },
      exam_types: { id: 12, name: 'Cheatsheet' },
      users: { name: 'Dev', username: 'dev_cs', cu_verified: true, role: 'student' },
    },
    {
      id: 'res-yt-1',
      exam_year: 2025,
      file_path: 'https://www.youtube.com/playlist?list=PL123456',
      file_type: 'link/youtube',
      original_filename: 'DSA Complete Playlist',
      channel_name: 'Striver',
      created_at: '2025-01-15T10:00:00Z',
      download_count: 12,
      subject_id: 36,
      subjects: { id: 36, name: 'Data Structures & Algorithms', code: '22CS201', semester: 2, year: 1, branch_id: 1 },
      exam_types: { id: 20, name: 'YouTube Playlist' },
      users: { name: 'Prevu Team', username: 'admin', cu_verified: true, role: 'admin' },
    },
    {
      id: 'res-gdrive-1',
      exam_year: 2025,
      file_path: 'https://drive.google.com/drive/folders/abc123',
      file_type: 'link/gdrive',
      original_filename: 'Sem 8 Complete Drive Archive',
      created_at: '2025-01-14T10:00:00Z',
      download_count: 200,
      subject_id: 99,
      subjects: { id: 99, name: 'Big Data Analytics', code: '21CS404', semester: 8, year: 4, branch_id: 3 },
      exam_types: { id: 21, name: 'Google Drive' },
      users: { name: 'Prevu Team', username: 'admin', cu_verified: true, role: 'admin' },
    },
    {
      id: 'res-reappear-1',
      exam_year: 2023,
      file_path: 'reappear/mth2-reappear.pdf',
      file_type: 'application/pdf',
      original_filename: 'Math_2_Reappear_Solved.pdf',
      created_at: '2024-12-20T10:00:00Z',
      download_count: 77,
      subject_id: 41,
      subjects: { id: 41, name: 'Engineering Mathematics 2', code: '22MTH201', semester: 2, year: 1, branch_id: 1 },
      exam_types: { id: 22, name: 'Reappear PYQ' },
      users: { name: 'Kabir', username: 'kabir', cu_verified: true, role: 'student' },
    },
    {
      id: 'res-other-unmapped',
      exam_year: null,
      file_path: 'https://example.com/resource.docx',
      file_type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      original_filename: 'General_Academic_Calendar.docx',
      created_at: '2024-12-01T10:00:00Z',
      download_count: 5,
      subject_id: null,
      subjects: null,
      exam_types: { id: 99, name: 'Academic Calendar' },
      users: null,
    },
    {
      id: 'res-edge-sem9',
      exam_year: undefined,
      file_path: 'misc/elective-seminar.pdf',
      file_type: 'application/pdf',
      original_filename: '22SMT-348 (Part 2 of 3)',
      created_at: '2024-11-15T10:00:00Z',
      download_count: 9,
      subject_id: 105,
      subjects: { id: 105, name: 'Seminar & Research', code: '22SMT-348', semester: 9, year: 0, branch_id: 4 },
      exam_types: [],
      users: { name: 'Guest', username: 'guest_u', cu_verified: false, role: 'student' },
    },
  ]
}

test('classifyResourceCategory covers every format, PYQ variant, study material, reappear, and fallback', () => {
  const cases: Array<{ name: string; input: unknown; expected: string }> = [
    { name: 'YouTube via link/youtube', input: { file_type: 'link/youtube', file_path: 'https://youtu.be/abc' }, expected: 'youtube' },
    { name: 'YouTube via resource_format', input: { resource_format: 'youtube', file_path: 'x', exam_types: { name: 'Notes' } }, expected: 'youtube' },
    { name: 'GDrive via drive.google.com', input: { file_path: 'https://drive.google.com/file/d/123', exam_types: { name: 'MST1' } }, expected: 'gdrive' },
    { name: 'Reappear', input: { exam_types: { name: 'Reappear Crash Notes' } }, expected: 'reappear' },
    { name: 'Remedial', input: { exam_types: { name: 'Remedial Paper' } }, expected: 'reappear' },
    { name: 'MST1', input: { exam_types: { name: 'MST1' } }, expected: 'pyq' },
    { name: 'MST2', input: { exam_types: { name: 'MST2' } }, expected: 'pyq' },
    { name: 'EST', input: { exam_types: { name: 'EST' } }, expected: 'pyq' },
    { name: 'EST (60M)', input: { exam_types: { name: 'EST (60M)' } }, expected: 'pyq' },
    { name: 'End Sem', input: { exam_types: { name: 'End Sem' } }, expected: 'pyq' },
    { name: 'Mid Sem 1', input: { exam_types: { name: 'Mid Sem 1' } }, expected: 'pyq' },
    { name: 'Sample Paper', input: { exam_types: { name: 'Sample Paper' } }, expected: 'pyq' },
    { name: 'Question Paper', input: { exam_types: { name: 'Question Paper' } }, expected: 'pyq' },
    { name: 'Syllabus', input: { exam_types: { name: 'Syllabus' } }, expected: 'syllabus' },
    { name: 'Lab Manual', input: { exam_types: { name: 'Lab Manual' } }, expected: 'lab' },
    { name: 'Assignment', input: { exam_types: { name: 'Assignment' } }, expected: 'assignment' },
    { name: 'Question Bank', input: { exam_types: { name: 'Question Bank' } }, expected: 'question_bank' },
    { name: 'Important Questions', input: { exam_types: { name: 'Important Topics' } }, expected: 'question_bank' },
    { name: 'Book', input: { exam_types: { name: 'Book' } }, expected: 'book' },
    { name: 'Textbook', input: { exam_types: { name: 'Standard Textbook' } }, expected: 'book' },
    { name: 'Cheatsheet', input: { exam_types: { name: 'Cheatsheet' } }, expected: 'cheatsheet' },
    { name: 'Formula sheet', input: { exam_types: { name: 'Formula Compendium' } }, expected: 'cheatsheet' },
    { name: 'Notes', input: { exam_types: { name: 'Notes' } }, expected: 'notes' },
    { name: 'Study Material', input: { exam_types: { name: 'Study Material' } }, expected: 'notes' },
    { name: 'Unknown/custom', input: { exam_types: { name: 'Workshop Flyer' } }, expected: 'other' },
    { name: 'Missing exam_types', input: { exam_types: null }, expected: 'other' },
  ]

  for (const tc of cases) {
    const actual = classifyResourceCategory(tc.input)
    assert.equal(actual, tc.expected, `Failed case: ${tc.name}`)
    assert.ok(CANONICAL_CATEGORY_ORDER.includes(actual))
  }
})

test('getResourceFormat, getResourceSemester, getResourceYear, and getResourceExamTypeName handle edge cases', () => {
  assert.equal(getResourceFormat({ file_type: 'link/youtube', file_path: 'https://youtu.be/x' }), 'youtube')
  assert.equal(getResourceFormat({ file_type: 'link/gdrive', file_path: 'https://drive.google.com/x' }), 'gdrive')
  assert.equal(getResourceFormat({ file_type: 'application/pdf', file_path: 'a/b.pdf' }), 'pdf')
  assert.equal(getResourceFormat({ file_type: '', file_path: 'storage/key-123' }), 'pdf')
  assert.equal(getResourceFormat({ file_type: 'text/plain', file_path: 'https://example.com/a.txt' }), 'other')

  assert.equal(getResourceSemester({ subjects: { semester: 4 } }), 4)
  assert.equal(getResourceSemester({ subjects: { semester: 0 } }), 0)
  assert.equal(getResourceSemester({ subjects: { semester: 9 } }), 0)
  assert.equal(getResourceSemester({ subjects: null }), 0)

  assert.equal(getResourceYear({ subjects: { year: 3, semester: 5 } }), 3)
  assert.equal(getResourceYear({ subjects: { semester: 6 } }), 3)
  assert.equal(getResourceYear({ subjects: { semester: 9, year: 0 } }), 0)
  assert.equal(getResourceYear({ subjects: null }), 0)

  assert.equal(getResourceExamTypeName({ exam_types: { name: 'MST2' } }), 'MST2')
  assert.equal(getResourceExamTypeName({ exam_types: [{ name: 'EST (60M)' }] }), 'EST (60M)')
  assert.equal(getResourceExamTypeName({ exam_types: [] }), 'Resource')
  assert.equal(getResourceExamTypeName({ exam_types: null }), 'Resource')
})

test('getCleanResourceCardTitle matches existing filename, camera/WhatsApp, and bare course code rules', () => {
  assert.equal(
    getCleanResourceCardTitle({
      original_filename: 'WhatsApp Image 2025-01-01 at 10.20.30.jpeg',
      subjects: { name: 'Mathematics 1' },
    }),
    'Mathematics 1'
  )
  assert.equal(
    getCleanResourceCardTitle({
      original_filename: 'IMG_20250101_1234.jpg',
      subjects: { name: 'Engineering Physics' },
    }),
    'Engineering Physics'
  )
  assert.equal(
    getCleanResourceCardTitle({
      original_filename: '22SMT-348 (Part 2 of 3)',
      subjects: { name: 'Seminar & Research' },
    }),
    'Seminar & Research (Part 2 of 3)'
  )
  assert.equal(
    getCleanResourceCardTitle({
      original_filename: 'Operating_Systems_Unit_2.pdf',
      subjects: { name: 'Operating System' },
    }),
    'Operating Systems Unit 2'
  )
  assert.equal(
    getCleanResourceCardTitle({
      original_filename: 'Lecture_Notes.pdf (Part 1 of 2)',
      subjects: { name: 'DBMS' },
    }),
    'Lecture Notes (Part 1 of 2)'
  )
  assert.equal(getCleanResourceCardTitle({ original_filename: '', subjects: null }), 'Academic Resource')
})

test('normalizeInitialCategoryFilter maps all HeaderNav and StudyMaterialClient query params accurately', () => {
  assert.equal(normalizeInitialCategoryFilter(undefined), 'ALL')
  assert.equal(normalizeInitialCategoryFilter(''), 'ALL')
  assert.equal(normalizeInitialCategoryFilter('ALL'), 'ALL')
  assert.equal(normalizeInitialCategoryFilter('Notes'), 'notes')
  assert.equal(normalizeInitialCategoryFilter('Book'), 'book')
  assert.equal(normalizeInitialCategoryFilter('PYQ'), 'pyq')
  assert.equal(normalizeInitialCategoryFilter('MST1'), 'pyq')
  assert.equal(normalizeInitialCategoryFilter('Sample Paper'), 'pyq')
  assert.equal(normalizeInitialCategoryFilter('Lab Manual'), 'lab')
  assert.equal(normalizeInitialCategoryFilter('Question Bank'), 'question_bank')
  assert.equal(normalizeInitialCategoryFilter('Cheatsheet'), 'cheatsheet')
  assert.equal(normalizeInitialCategoryFilter('Syllabus'), 'syllabus')
  assert.equal(normalizeInitialCategoryFilter('Assignment'), 'assignment')
  assert.equal(normalizeInitialCategoryFilter('YouTube'), 'youtube')
  assert.equal(normalizeInitialCategoryFilter('Drive'), 'gdrive')
  assert.equal(normalizeInitialCategoryFilter('Reappear'), 'reappear')
  assert.equal(normalizeInitialCategoryFilter('Other'), 'other')
})

test('buildAllInOneStats preserves exact partition sums equal to allResources.length', () => {
  const dataset = buildSampleDataset()
  const stats = buildAllInOneStats(dataset)

  assert.equal(stats.totalCount, dataset.length)

  const sumCategories = Object.values(stats.categoryCounts).reduce((a, b) => a + b, 0)
  const sumSemesters = Object.values(stats.semesterCounts).reduce((a, b) => a + b, 0)
  const sumYears = Object.values(stats.yearCounts).reduce((a, b) => a + b, 0)
  const sumFormats = Object.values(stats.formatCounts).reduce((a, b) => a + b, 0)

  assert.equal(sumCategories, dataset.length)
  assert.equal(sumSemesters, dataset.length)
  assert.equal(sumYears, dataset.length)
  assert.equal(sumFormats, dataset.length)

  assert.equal(stats.semesterCounts[0], 2)
  assert.equal(stats.yearCounts[0], 2)
  assert.equal(stats.categoryCounts.other, 2)
  assert.ok(stats.uniqueSubjectCount > 0)
  assert.ok(stats.activeSemesters > 0)
})

test('filterAndSortAllInOneResources returns 100% of items at default state and filters/sorts accurately', () => {
  const dataset = buildSampleDataset()
  const upvotes = { 'res-pyq-mst1': 15, 'res-yt-1': 30, 'res-book-1': 5 }

  const allDefault = filterAndSortAllInOneResources(dataset, DEFAULT_ALL_IN_ONE_FILTER_STATE, upvotes)
  assert.equal(allDefault.length, dataset.length)

  // Search across channel_name, exam_types, subject code, and clean title
  const byChannel = filterAndSortAllInOneResources(dataset, { search: 'striver' }, upvotes)
  assert.equal(byChannel.length, 1)
  assert.equal(byChannel[0].id, 'res-yt-1')

  const byExamType = filterAndSortAllInOneResources(dataset, { search: 'EST (60M)' }, upvotes)
  assert.equal(byExamType.length, 1)
  assert.equal(byExamType[0].id, 'res-pyq-est60')

  const byBranch = filterAndSortAllInOneResources(dataset, { branch: 2 }, upvotes)
  assert.equal(byBranch.length, 1)
  assert.equal(byBranch[0].id, 'res-syllabus-1')

  const byUpvotes = filterAndSortAllInOneResources(dataset, { sortBy: 'upvotes_desc' }, upvotes)
  assert.equal(byUpvotes[0].id, 'res-yt-1')
  assert.equal(byUpvotes[1].id, 'res-pyq-mst1')

  const byDownloads = filterAndSortAllInOneResources(dataset, { sortBy: 'downloads_desc' }, upvotes)
  assert.equal(byDownloads[0].id, 'res-book-1')
})

test('groupResourcesBySemester, groupResourcesByCategory, and groupResourcesBySubject preserve 100% of items', () => {
  const dataset = buildSampleDataset()
  const sorted = filterAndSortAllInOneResources(dataset, DEFAULT_ALL_IN_ONE_FILTER_STATE)

  const bySem = groupResourcesBySemester(sorted)
  const byCat = groupResourcesByCategory(sorted)
  const bySub = groupResourcesBySubject(sorted)

  const semTotal = bySem.reduce((sum, g) => sum + g.items.length, 0)
  const catTotal = byCat.reduce((sum, g) => sum + g.items.length, 0)
  const subTotal = bySub.reduce((sum, g) => sum + g.items.length, 0)

  assert.equal(semTotal, sorted.length)
  assert.equal(catTotal, sorted.length)
  assert.equal(subTotal, sorted.length)

  // General & Unassigned semester group sits at the end
  assert.equal(bySem[bySem.length - 1].key, 'sem-0')
  assert.equal(bySem[bySem.length - 1].items.length, 2)

  // Verify categoryBreakdown inside every group sums to group.items.length
  for (const group of [...bySem, ...byCat, ...bySub]) {
    assert.ok(group.key.length > 0)
    assert.ok(group.label.length > 0)
    assert.ok(group.sublabel.length > 0)
    const breakdownSum = Object.values(group.categoryBreakdown).reduce((a, b) => a + b, 0)
    assert.equal(breakdownSum, group.items.length)
  }
})
