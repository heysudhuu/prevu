import { Redis } from '@upstash/redis'
import { Ratelimit } from '@upstash/ratelimit'

let cachedRedis: Redis | null = null
const limiterCache = new Map<string, Ratelimit>()
const memoryFallbackCounters = new Map<string, { count: number; resetAt: number }>()

export function isRedisConfigured(): boolean {
  return Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN)
}

export function getRedisClient(): Redis | null {
  if (!isRedisConfigured()) return null
  if (!cachedRedis) {
    cachedRedis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL!,
      token: process.env.UPSTASH_REDIS_REST_TOKEN!,
    })
  }
  return cachedRedis
}

/**
 * Distributed sliding-window rate limiter backed by Upstash Redis,
 * with a safe in-memory fallback when Redis env vars are absent.
 */
export async function checkRateLimit(params: {
  namespace: string
  identifier: string
  limit: number
  windowSeconds: number
}): Promise<{ allowed: boolean; remaining: number; resetAt: number }> {
  const { namespace, identifier, limit, windowSeconds } = params
  const redis = getRedisClient()

  if (redis) {
    try {
      const limiterKey = `${namespace}:${limit}:${windowSeconds}`
      let limiter = limiterCache.get(limiterKey)
      if (!limiter) {
        limiter = new Ratelimit({
          redis,
          limiter: Ratelimit.slidingWindow(limit, `${windowSeconds} s`),
          prefix: `prevu:rl:${namespace}`,
          analytics: false,
        })
        limiterCache.set(limiterKey, limiter)
      }
      const res = await limiter.limit(identifier)
      return {
        allowed: res.success,
        remaining: res.remaining,
        resetAt: res.reset,
      }
    } catch (err) {
      console.warn('[REDIS RATELIMIT WARN]', err)
    }
  }

  // In-memory fallback
  const now = Date.now()
  const key = `${namespace}:${identifier}`
  const existing = memoryFallbackCounters.get(key)
  if (!existing || existing.resetAt <= now) {
    const resetAt = now + windowSeconds * 1000
    memoryFallbackCounters.set(key, { count: 1, resetAt })
    return { allowed: true, remaining: Math.max(0, limit - 1), resetAt }
  }
  existing.count += 1
  return {
    allowed: existing.count <= limit,
    remaining: Math.max(0, limit - existing.count),
    resetAt: existing.resetAt,
  }
}

/**
 * Cache-aside helper using Upstash Redis JSON storage.
 * Falls back directly to `fetcher()` if Redis is not configured or errors.
 */
export async function getOrSetCache<T>(
  key: string,
  ttlSeconds: number,
  fetcher: () => Promise<T>
): Promise<T> {
  const redis = getRedisClient()
  if (!redis) {
    return fetcher()
  }

  try {
    const cached = await redis.get<T>(key)
    if (cached !== null && cached !== undefined) {
      return cached
    }
  } catch (err) {
    console.warn('[REDIS CACHE GET WARN]', err)
  }

  const fresh = await fetcher()

  try {
    await redis.set(key, fresh, { ex: ttlSeconds })
  } catch (err) {
    console.warn('[REDIS CACHE SET WARN]', err)
  }

  return fresh
}

export async function invalidateCache(...keys: string[]): Promise<void> {
  const redis = getRedisClient()
  if (!redis || keys.length === 0) return
  try {
    await redis.del(...keys)
  } catch (err) {
    console.warn('[REDIS CACHE DEL WARN]', err)
  }
}
