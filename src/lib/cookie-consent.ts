export interface CookieConsentPreferences {
  essential: true
  analytics: boolean
  updatedAt: string
}

export const CONSENT_STORAGE_KEY = 'prevu_cookie_consent_v1'
export const CONSENT_COOKIE_NAME = 'prevu_consent'
export const CONSENT_CHANGED_EVENT = 'prevu-cookie-consent-changed'
export const OPEN_COOKIE_SETTINGS_EVENT = 'prevu-open-cookie-settings'

export function readCookieConsent(): CookieConsentPreferences | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<CookieConsentPreferences>
    if (typeof parsed.analytics !== 'boolean') return null
    return {
      essential: true,
      analytics: parsed.analytics,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    }
  } catch {
    return null
  }
}

export function saveCookieConsent(analytics: boolean): CookieConsentPreferences {
  const prefs: CookieConsentPreferences = {
    essential: true,
    analytics,
    updatedAt: new Date().toISOString(),
  }

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(prefs))
    } catch {
      // Ignore storage write errors
    }

    try {
      const value = encodeURIComponent(analytics ? 'all' : 'essential')
      document.cookie = `${CONSENT_COOKIE_NAME}=${value}; path=/; max-age=31536000; SameSite=Lax`
    } catch {
      // Ignore cookie write errors
    }

    if (!analytics) {
      // Clear optional analytics visitor identifier if user opts out
      try {
        localStorage.removeItem('prevu_vid_v1')
        document.cookie = 'prevu_vid=; path=/; max-age=0; SameSite=Lax'
      } catch {
        // Ignore cleanup errors
      }
    }

    try {
      const w = window as unknown as { gtag?: (...args: unknown[]) => void }
      if (typeof w.gtag === 'function') {
        w.gtag('consent', 'update', {
          analytics_storage: analytics ? 'granted' : 'denied',
        })
      }
    } catch {
      // Ignore gtag update errors
    }

    window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: prefs }))
  }

  return prefs
}

export function openCookieSettingsModal() {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT))
}

export async function clearPrevuOfflineCaches(): Promise<number> {
  if (typeof window === 'undefined' || !('caches' in window)) return 0
  const keys = await caches.keys()
  const prevuKeys = keys.filter((k) => k.startsWith('prevu-'))
  await Promise.all(prevuKeys.map((k) => caches.delete(k)))
  return prevuKeys.length
}
