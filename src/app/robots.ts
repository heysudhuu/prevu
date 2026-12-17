import { MetadataRoute } from 'next'
import { headers } from 'next/headers'

export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
  let baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || '').replace(/\/$/, '')

  if (!baseUrl) {
    try {
      const h = await headers()
      const host = h.get('x-forwarded-host') || h.get('host')
      const proto = h.get('x-forwarded-proto') || (host?.includes('localhost') ? 'http' : 'https')
      if (host) baseUrl = `${proto}://${host}`.replace(/\/$/, '')
    } catch {
      // fallback below
    }
  }

  if (!baseUrl) {
    baseUrl = (process.env.NEXT_PUBLIC_NEW_SITE_URL || 'https://prevutech.in').replace(/\/$/, '')
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/', '/dashboard', '/profile', '/onboarding', '/verify-email', '/upload', '/auth/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
