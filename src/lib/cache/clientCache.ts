/**
 * Lightweight client-side storage cache (localStorage / sessionStorage) with TTL
 * and manual version-based invalidation to avoid redundant Supabase/API reads
 * across page loads and refreshes.
 */

export const CLIENT_CACHE_VERSION = 'v1'
const CACHE_PREFIX = `prevu_cache_${CLIENT_CACHE_VERSION}:`

export const DEFAULT_CATALOG_TTL_MS = 12 * 60 * 60 * 1000 // 12 hours
export const LONG_STATIC_TTL_MS = 24 * 60 * 60 * 1000 // 24 hours

interface CacheEnvelope<T> {
  value: T
  expiresAt: number
  version: string
}

function getStorage(type: 'local' | 'session'): Storage | null {
  if (typeof window === 'undefined') return null
  try {
    return type === 'session' ? window.sessionStorage : window.localStorage
  } catch {
    return null
  }
}

export function getClientCache<T>(
  key: string,
  storageType: 'local' | 'session' = 'local'
): T | null {
  const storage = getStorage(storageType)
  if (!storage) return null

  try {
    const raw = storage.getItem(`${CACHE_PREFIX}${key}`)
    if (!raw) return null
    const parsed = JSON.parse(raw) as CacheEnvelope<T>
    if (
      !parsed ||
      parsed.version !== CLIENT_CACHE_VERSION ||
      typeof parsed.expiresAt !== 'number' ||
      Date.now() > parsed.expiresAt
    ) {
      storage.removeItem(`${CACHE_PREFIX}${key}`)
      return null
    }
    return parsed.value
  } catch {
    return null
  }
}

export function setClientCache<T>(
  key: string,
  value: T,
  ttlMs: number = DEFAULT_CATALOG_TTL_MS,
  storageType: 'local' | 'session' = 'local'
): void {
  const storage = getStorage(storageType)
  if (!storage) return

  const envelope: CacheEnvelope<T> = {
    value,
    expiresAt: Date.now() + ttlMs,
    version: CLIENT_CACHE_VERSION,
  }

  try {
    storage.setItem(`${CACHE_PREFIX}${key}`, JSON.stringify(envelope))
  } catch {
    // Storage quota exceeded: prune expired Prevu cache entries and retry once
    pruneExpiredClientCache(storageType)
    try {
      storage.setItem(`${CACHE_PREFIX}${key}`, JSON.stringify(envelope))
    } catch {
      // Ignore if still full
    }
  }
}

export async function getOrFetchClientCache<T>(
  key: string,
  fetcher: () => Promise<T>,
  options?: {
    ttlMs?: number
    storageType?: 'local' | 'session'
  }
): Promise<T> {
  const storageType = options?.storageType ?? 'local'
  const ttlMs = options?.ttlMs ?? DEFAULT_CATALOG_TTL_MS

  const cached = getClientCache<T>(key, storageType)
  if (cached !== null) {
    return cached
  }

  const fresh = await fetcher()
  setClientCache(key, fresh, ttlMs, storageType)
  return fresh
}

export function invalidateClientCache(
  key?: string,
  storageType: 'local' | 'session' = 'local'
): void {
  const storage = getStorage(storageType)
  if (!storage) return

  try {
    if (key) {
      storage.removeItem(`${CACHE_PREFIX}${key}`)
      return
    }
    const keysToRemove: string[] = []
    for (let i = 0; i < storage.length; i++) {
      const k = storage.key(i)
      if (k && k.startsWith('prevu_cache_')) {
        keysToRemove.push(k)
      }
    }
    keysToRemove.forEach((k) => storage.removeItem(k))
  } catch {
    // ignore
  }
}

export function pruneExpiredClientCache(
  storageType: 'local' | 'session' = 'local'
): void {
  const storage = getStorage(storageType)
  if (!storage) return

  try {
    const now = Date.now()
    const keysToRemove: string[] = []
    for (let i = 0; i < storage.length; i++) {
      const k = storage.key(i)
      if (!k || !k.startsWith('prevu_cache_')) continue
      if (!k.startsWith(CACHE_PREFIX)) {
        keysToRemove.push(k)
        continue
      }
      try {
        const raw = storage.getItem(k)
        if (!raw) continue
        const parsed = JSON.parse(raw) as CacheEnvelope<unknown>
        if (!parsed.expiresAt || now > parsed.expiresAt) {
          keysToRemove.push(k)
        }
      } catch {
        keysToRemove.push(k)
      }
    }
    keysToRemove.forEach((k) => storage.removeItem(k))
  } catch {
    // ignore
  }
}
