import { createClient } from '@/utils/supabase/server'
import Header from '@/components/Header'
import { getUserBookmarkIds, getUserUpvotedResourceIds, getResourceUpvoteCounts } from '@/app/dashboard/actions'
import StudyMaterialClient from './StudyMaterialClient'
import { Metadata } from 'next'
import { FALLBACK_SUBJECTS_LIST, FALLBACK_EXAM_TYPES, enrichResourceWithFallback } from '@/lib/constants/fallbackSubjects'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Study Material & Notes Vault (All Years) | Prevu',
  description: 'Access curated lecture notes, syllabus blueprints, assignments, lab manuals, and revision cheat sheets for all academic years (Year 1 to Year 4) at Chandigarh University.',
}

export default async function StudyMaterialPage({
  searchParams,
}: {
  searchParams: Promise<{
    year?: string
    sem?: string
    category?: string
    branch?: string
    search?: string
    view?: string
  }>
}) {
  const supabase = await createClient(true)
  const params = await searchParams

  const [
    bookmarkIds,
    userUpvotedIds,
    upvoteCounts
  ] = await Promise.all([
    getUserBookmarkIds(),
    getUserUpvotedResourceIds(),
    getResourceUpvoteCounts()
  ])

  const [
    { data: branchesData },
    { data: subjectsData },
    { data: examTypesData },
    primaryResourcesRes
  ] = await Promise.all([
    supabase.from('branches').select('*').order('name'),
    supabase.from('subjects').select('*').order('name'),
    supabase.from('exam_types').select('*').order('id'),
    supabase
      .from('resources')
      .select(`
        id, exam_year, file_path, file_type, original_filename, thumbnail_path, created_at, download_count, subject_id, exam_type_id, uploaded_by,
        subjects ( id, name, code, semester, year, branch_id ),
        exam_types ( id, name ),
        users ( name, cu_verified, username, role )
      `)
      .eq('status', 'approved')
      .order('created_at', { ascending: false })
  ])

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let resourcesData: any[] | null = primaryResourcesRes.data
  if (primaryResourcesRes.error) {
    const fallbackRes = await supabase
      .from('resources')
      .select(`
        id, exam_year, file_path, file_type, original_filename, created_at, download_count, subject_id, exam_type_id, uploaded_by,
        subjects ( id, name, code, semester, year, branch_id ),
        exam_types ( id, name ),
        users ( name, cu_verified, username, role )
      `)
      .eq('status', 'approved')
      .order('created_at', { ascending: false })
    resourcesData = fallbackRes.data
  }

  const defaultBranches = [
    { id: 1, name: 'BE-CSE' },
    { id: 2, name: 'BE-CSE (AI & ML)' },
    { id: 3, name: 'BE-CSE (Data Science)' },
    { id: 4, name: 'BCA' },
    { id: 5, name: 'MCA' }
  ]

  const branches = (branchesData && branchesData.length > 0) ? branchesData : defaultBranches
  const subjects = (subjectsData && subjectsData.length > 0) ? subjectsData : FALLBACK_SUBJECTS_LIST
  const rawResources = resourcesData || []
  const allResources = rawResources.map(enrichResourceWithFallback)

  // Filter resources to identify study materials (anything that is not strictly a PYQ like MST1, MST2, EST)
  // Or if it explicitly matches study material tags
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const studyMaterials = allResources.filter((r: any) => {
    const etName = Array.isArray(r.exam_types) ? r.exam_types[0]?.name : r.exam_types?.name
    const typeName = (etName || '').toUpperCase().replace(/[\s_-]/g, '')
    return !['MST1', 'MST2', 'EST'].includes(typeName)
  })

  // Also pass all resources so users can toggle or see related materials if desired
  return (
    <div className="min-h-screen flex flex-col bg-prevu-bg">
      <Header />
      <main className="flex-1">
        <StudyMaterialClient
          mode={
            params.category?.toLowerCase() === 'notes'
              ? 'notes_only'
              : params.category?.toLowerCase() === 'book'
                ? 'books_only'
                : 'all_in_one'
          }
          initialMaterials={studyMaterials}
          allResources={allResources}
          subjects={subjects}
          branches={branches}
          bookmarkIds={bookmarkIds}
          userUpvotedIds={userUpvotedIds}
          upvoteCounts={upvoteCounts}
          initialYear={params.year ? parseInt(params.year) : undefined}
          initialSem={params.sem ? parseInt(params.sem) : undefined}
          initialCategory={params.category}
          initialBranch={params.branch ? parseInt(params.branch) : undefined}
          initialSearch={params.search || ''}
          initialViewMode={params.view === 'all' ? 'all_vault' : 'materials_only'}
        />
      </main>
    </div>
  )
}
