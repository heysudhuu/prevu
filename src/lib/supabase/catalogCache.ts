import { unstable_cache } from 'next/cache'
import { getSupabaseAdmin } from '@/utils/supabase/admin'
import { getOrSetCache } from '@/lib/redis/client'

export interface CatalogBranch {
  id: number
  name: string
}

export interface CatalogSubject {
  id: number
  name: string
  code: string
  semester: number
  year: number
  branch_id: number | null
}

export interface CatalogExamType {
  id: number
  name: string
}

export interface AcademicCatalog {
  branches: CatalogBranch[]
  subjects: CatalogSubject[]
  examTypes: CatalogExamType[]
}

const DEFAULT_BRANCHES: CatalogBranch[] = [
  { id: 1, name: 'BE-CSE' },
  { id: 2, name: 'BE-CSE (AI & ML)' },
  { id: 3, name: 'BE-CSE (Data Science)' },
  { id: 4, name: 'BCA' },
  { id: 5, name: 'MCA' },
]

async function fetchAcademicCatalogFresh(): Promise<AcademicCatalog> {
  const supabase = getSupabaseAdmin()
  const [{ data: branchesData }, { data: subjectsData }, { data: examTypesData }] =
    await Promise.all([
      supabase.from('branches').select('id, name').order('name'),
      supabase
        .from('subjects')
        .select('id, name, code, semester, year, branch_id')
        .order('semester', { ascending: true })
        .order('name', { ascending: true }),
      supabase.from('exam_types').select('id, name').order('id'),
    ])

  return {
    branches: branchesData && branchesData.length > 0 ? branchesData : DEFAULT_BRANCHES,
    subjects: subjectsData || [],
    examTypes: examTypesData || [],
  }
}

const getCachedAcademicCatalogNext = unstable_cache(
  async () => getOrSetCache('prevu:catalog:v1', 3600, fetchAcademicCatalogFresh),
  ['academic-catalog-v1'],
  { revalidate: 3600, tags: ['academic-catalog'] }
)

/**
 * Returns cached branches, subjects, and exam_types with minimal column selection
 * (1-hour Next.js Data Cache + Redis cache-aside).
 */
export async function getCachedAcademicCatalog(): Promise<AcademicCatalog> {
  try {
    return await getCachedAcademicCatalogNext()
  } catch {
    return fetchAcademicCatalogFresh()
  }
}
