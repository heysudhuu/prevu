import { NextResponse } from 'next/server'
import { getCachedAcademicCatalog } from '@/lib/supabase/catalogCache'

export const dynamic = 'force-dynamic'

export async function GET() {
  const catalog = await getCachedAcademicCatalog()
  return NextResponse.json(catalog, {
    headers: {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
