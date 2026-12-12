import { createClient } from '@/utils/supabase/server'
import Header from '@/components/Header'
import { getUserBookmarkIds, getUserUpvotedResourceIds, getResourceUpvoteCounts } from '@/app/dashboard/actions'
import StudyMaterialClient from '@/app/study-material/StudyMaterialClient'
import { Metadata } from 'next'
import { FALLBACK_SUBJECTS_LIST, enrichResourceWithFallback } from '@/lib/constants/fallbackSubjects'
import { CBT_NOTES_LOCAL_RESOURCES } from '@/lib/cbt/cbtNotesResources'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'CBT MCQ Notes & Question Banks | Prevu',
  description: 'Access all MCQ PDFs, CBT question banks, and quick revision sheets for Chandigarh University.',
}

export default async function CbtNotesPage({
  searchParams,
}: {
  searchParams: Promise<{
    year?: string
    search?: string
  }>
}) {
  const supabase = await createClient(true)
  const params = await searchParams

  const [bookmarkIds, userUpvotedIds, upvoteCounts] = await Promise.all([
    getUserBookmarkIds(),
    getUserUpvotedResourceIds(),
    getResourceUpvoteCounts(),
  ])

  const [{ data: branchesData }, { data: subjectsData }, primaryRes] = await Promise.all([
    supabase.from('branches').select('*').order('name'),
    supabase.from('subjects').select('*').order('name'),
    supabase
      .from('resources')
      .select(`
        id, exam_year, file_path, file_type, original_filename, thumbnail_path, created_at, download_count, subject_id, exam_type_id, uploaded_by,
        subjects ( id, name, code, semester, year, branch_id ),
        exam_types ( id, name ),
        users ( name, cu_verified, username, role )
      `)
      .eq('status', 'approved')
      .order('created_at', { ascending: false }),
  ])

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let resourcesData: any[] | null = primaryRes.data
  if (primaryRes.error) {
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

  const branches =
    branchesData && branchesData.length > 0
      ? branchesData
      : [
          { id: 1, name: 'BE-CSE' },
          { id: 2, name: 'BE-CSE (AI & ML)' },
          { id: 3, name: 'BE-CSE (Data Science)' },
          { id: 4, name: 'BCA' },
          { id: 5, name: 'MCA' },
        ]
  const subjects = subjectsData && subjectsData.length > 0 ? subjectsData : FALLBACK_SUBJECTS_LIST
  const dbResources = (resourcesData || []).map(enrichResourceWithFallback)
  const existingFilenames = new Set(
    dbResources.map(r => (r.original_filename || '').toLowerCase())
  )
  const missingLocalCbtNotes = CBT_NOTES_LOCAL_RESOURCES.filter(
    r => !existingFilenames.has(r.original_filename.toLowerCase())
  )
  const allResources = [...missingLocalCbtNotes, ...dbResources]

  return (
    <div className="min-h-screen flex flex-col bg-prevu-bg">
      <Header />
      <main className="flex-1">
        <StudyMaterialClient
          mode="cbt_notes"
          initialMaterials={allResources}
          allResources={allResources}
          subjects={subjects}
          branches={branches}
          bookmarkIds={bookmarkIds}
          userUpvotedIds={userUpvotedIds}
          upvoteCounts={upvoteCounts}
          initialYear={params.year ? parseInt(params.year) : undefined}
          initialSearch={params.search || ''}
        />
      </main>
    </div>
  )
}
