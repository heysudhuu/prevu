import test from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const utils = require('../allInOneUtils.ts') as typeof import('../allInOneUtils')

const {
  DEFAULT_ALL_IN_ONE_FILTER_STATE,
  buildAllInOneStats,
  filterAndSortAllInOneResources,
  groupResourcesByCategory,
  groupResourcesBySemester,
  groupResourcesBySubject,
  normalizeInitialCategoryFilter,
} = utils

test('regression: normalizeInitialCategoryFilter and search filter handle Next.js string[] params without throwing', () => {
  const asUnknownCategory = normalizeInitialCategoryFilter as (raw?: unknown) => string
  assert.doesNotThrow(() => {
    const mapped = asUnknownCategory(['Notes', 'Book'])
    assert.equal(mapped, 'notes')
  })

  const dataset = [
    {
      id: 'r1',
      original_filename: 'Notes_DSA.pdf',
      subjects: { id: 1, name: 'DSA', code: 'CS201', semester: 3, year: 2, branch_id: 1 },
      exam_types: { name: 'Notes' },
    },
  ]

  assert.doesNotThrow(() => {
    const res = filterAndSortAllInOneResources(dataset, {
      search: ['DSA', 'OS'] as unknown as string,
    })
    assert.equal(res.length, 1)
  })
})

test('regression: groupResourcesBySubject produces unique group keys for distinct fallback-named subjects', () => {
  const dataset = [
    {
      id: 'sub-a',
      original_filename: 'A.pdf',
      subjects: { name: 'C++ Programming', semester: 3 },
      exam_types: { name: 'Notes' },
    },
    {
      id: 'sub-b',
      original_filename: 'B.pdf',
      subjects: { name: 'C#  Programming', semester: 3 },
      exam_types: { name: 'Notes' },
    },
  ]

  const groups = groupResourcesBySubject(dataset)
  assert.equal(groups.length, 2)
  const keys = groups.map(g => g.key)
  assert.equal(new Set(keys).size, keys.length, `Duplicate subject group keys detected: ${keys.join(', ')}`)
})

test('boundary: duplicate IDs, null joins, regex metacharacter search, and 2500-item stress zero-truncation', () => {
  const edgeDataset = [
    {
      id: 'dup-1',
      exam_year: 2024,
      original_filename: 'C++_[Notes]*(2024).pdf',
      file_path: 'notes/cpp.pdf',
      file_type: 'application/pdf',
      subjects: { id: 10, name: 'C++ & DSA', code: '23CSH-241', semester: 3, year: 2, branch_id: 1 },
      exam_types: { name: 'Notes' },
      users: { name: 'A', username: 'user_a' },
    },
    {
      id: 'dup-1',
      exam_year: 2024,
      original_filename: 'Duplicate_Row_B.pdf',
      file_path: 'notes/cpp-b.pdf',
      file_type: 'application/pdf',
      subjects: { id: 10, name: 'C++ & DSA', code: '23CSH-241', semester: 3, year: 2, branch_id: 1 },
      exam_types: { name: 'Notes' },
      users: { name: 'B', username: 'user_b' },
    },
    {
      id: 'null-joins',
      exam_year: null,
      original_filename: null,
      file_path: null,
      file_type: null,
      subjects: null,
      exam_types: null,
      users: null,
    },
    {
      id: 'invalid-sem-year',
      exam_year: 2025,
      original_filename: 'Elective_Guide.pdf',
      file_path: 'storage/elective.pdf',
      file_type: 'application/pdf',
      subjects: { id: 99, name: 'Elective', code: 'EL-999', semester: 9, year: -1 },
      exam_types: { name: 'UnknownCustomType' },
      users: null,
    },
  ]

  assert.equal(filterAndSortAllInOneResources(edgeDataset, DEFAULT_ALL_IN_ONE_FILTER_STATE).length, 4)
  assert.equal(filterAndSortAllInOneResources(edgeDataset, { search: '[Notes]*' }).length, 1)
  assert.equal(filterAndSortAllInOneResources(edgeDataset, { search: '   \t\n  ' }).length, 4)
  assert.equal(filterAndSortAllInOneResources(edgeDataset, { search: '2024' }).length, 2)
  assert.equal(filterAndSortAllInOneResources(edgeDataset, { search: '.*+?^${}()|\\' }).length, 0)

  const stats = buildAllInOneStats(edgeDataset)
  assert.equal(stats.totalCount, 4)
  assert.equal(stats.semesterCounts[0], 2)
  assert.equal(stats.yearCounts[0], 2)
  assert.equal(stats.categoryCounts.other, 2)

  // 2500-item stress check
  const bigDataset = Array.from({ length: 2500 }, (_, i) => ({
    id: `res-${i}`,
    exam_year: 2020 + (i % 6),
    file_path: i % 10 === 0 ? `https://youtu.be/abcdefghij${i % 10}` : `docs/file-${i}.pdf`,
    file_type: i % 10 === 0 ? 'link/youtube' : 'application/pdf',
    original_filename: `Resource_${i}.pdf`,
    created_at: new Date(1700000000000 + i * 1000).toISOString(),
    download_count: i * 3,
    subject_id: (i % 80) + 1,
    subjects: {
      id: (i % 80) + 1,
      name: `Subject ${(i % 80) + 1}`,
      code: `CS${(i % 80) + 100}`,
      semester: i % 9,
      year: Math.ceil((i % 9) / 2),
      branch_id: (i % 3) + 1,
    },
    exam_types: {
      name: [
        'MST1',
        'MST2',
        'EST',
        'Notes',
        'Book',
        'Syllabus',
        'Assignment',
        'Lab Manual',
        'Question Bank',
        'Cheatsheet',
        'Reappear PYQ',
        'Custom',
      ][i % 12],
    },
    users: { name: `User ${i}`, username: `u_${i}`, cu_verified: i % 2 === 0, role: i % 50 === 0 ? 'admin' : 'student' },
  }))

  const bigStats = buildAllInOneStats(bigDataset)
  const bigFiltered = filterAndSortAllInOneResources(bigDataset, DEFAULT_ALL_IN_ONE_FILTER_STATE)
  const bigBySem = groupResourcesBySemester(bigFiltered)
  const bigByCat = groupResourcesByCategory(bigFiltered)
  const bigBySub = groupResourcesBySubject(bigFiltered)

  assert.equal(bigStats.totalCount, 2500)
  assert.equal(bigFiltered.length, 2500)
  assert.equal(bigBySem.reduce((s, g) => s + g.items.length, 0), 2500)
  assert.equal(bigByCat.reduce((s, g) => s + g.items.length, 0), 2500)
  assert.equal(bigBySub.reduce((s, g) => s + g.items.length, 0), 2500)
})
