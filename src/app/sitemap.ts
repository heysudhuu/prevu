import { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { getSupabaseAdmin } from '@/utils/supabase/admin'

export const dynamic = 'force-dynamic'

async function resolveBaseUrl(): Promise<string> {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '')
  }
  try {
    const h = await headers()
    const host = h.get('x-forwarded-host') || h.get('host')
    const proto = h.get('x-forwarded-proto') || (host?.includes('localhost') ? 'http' : 'https')
    if (host) return `${proto}://${host}`.replace(/\/$/, '')
  } catch {
    // fallback below
  }
  return (process.env.NEXT_PUBLIC_NEW_SITE_URL || 'https://prevutech.in').replace(/\/$/, '')
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = await resolveBaseUrl()
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/browse`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/cbt`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/cbt/notes`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/calculator`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/study-material`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/reappear`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/subjects`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/exam-prep`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/study-planner`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/faculty`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/leaderboard`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/requests`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/cbt/contribute`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/vault`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ]

  try {
    const supabase = getSupabaseAdmin()

    const [{ data: papers }, { data: subjects }] = await Promise.all([
      supabase
        .from('resources')
        .select('id, created_at')
        .eq('status', 'approved')
        .limit(1000),
      supabase
        .from('subjects')
        .select('code')
        .not('code', 'is', null)
        .limit(500),
    ])

    const paperRoutes: MetadataRoute.Sitemap = (papers || []).map((paper) => ({
      url: `${baseUrl}/paper/${paper.id}`,
      lastModified: new Date(paper.created_at || Date.now()),
      changeFrequency: 'weekly',
      priority: 0.8,
    }))

    const seenCodes = new Set<string>()
    const subjectRoutes: MetadataRoute.Sitemap = []
    for (const subject of subjects || []) {
      const code = typeof subject.code === 'string' ? subject.code.trim() : ''
      if (!code) continue
      const normalized = code.toUpperCase()
      if (seenCodes.has(normalized)) continue
      seenCodes.add(normalized)
      subjectRoutes.push({
        url: `${baseUrl}/subject/${encodeURIComponent(normalized)}`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.7,
      })
    }

    return [...staticRoutes, ...subjectRoutes, ...paperRoutes]
  } catch (error) {
    console.error('Error generating dynamic sitemap:', error)
    return staticRoutes
  }
}
