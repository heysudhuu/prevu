import { createClient, Client } from '@libsql/client'

let cachedClient: Client | null = null
let schemaReady = false
let schemaPromise: Promise<void> | null = null
let lastPurgeAt = 0

export function isTursoConfigured(): boolean {
  return Boolean(process.env.TURSO_DATABASE_URL && process.env.TURSO_AUTH_TOKEN)
}

export function getTursoClient(): Client | null {
  if (!isTursoConfigured()) return null
  if (!cachedClient) {
    cachedClient = createClient({
      url: process.env.TURSO_DATABASE_URL!,
      authToken: process.env.TURSO_AUTH_TOKEN!,
    })
  }
  return cachedClient
}

export function toIstDateKey(date: Date = new Date()): string {
  // Format YYYY-MM-DD in Asia/Kolkata so day-by-day buckets match IST midnight
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date)
  const y = parts.find(p => p.type === 'year')?.value || '2026'
  const m = parts.find(p => p.type === 'month')?.value || '01'
  const d = parts.find(p => p.type === 'day')?.value || '01'
  return `${y}-${m}-${d}`
}

export function getLast7DayKeys(): Array<{ dateKey: string; label: string }> {
  const days: Array<{ dateKey: string; label: string }> = []
  const now = Date.now()
  for (let i = 0; i < 7; i++) {
    const dt = new Date(now - i * 86_400_000)
    const dateKey = toIstDateKey(dt)
    const label =
      i === 0
        ? 'Today'
        : i === 1
          ? 'Yesterday'
          : dt.toLocaleDateString('en-IN', {
              weekday: 'short',
              day: 'numeric',
              month: 'short',
              timeZone: 'Asia/Kolkata',
            })
    days.push({ dateKey, label })
  }
  return days
}

export async function ensureTursoSchema(): Promise<Client | null> {
  const client = getTursoClient()
  if (!client) return null
  if (schemaReady) return client

  if (!schemaPromise) {
    schemaPromise = (async () => {
      await client.batch(
        [
          `CREATE TABLE IF NOT EXISTS turso_page_views (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            visitor_id TEXT NOT NULL,
            user_id TEXT,
            path TEXT NOT NULL,
            referrer TEXT,
            device_type TEXT DEFAULT 'desktop',
            created_at TEXT NOT NULL,
            date_key TEXT NOT NULL
          )`,
          `CREATE INDEX IF NOT EXISTS idx_tpv_date_created ON turso_page_views (date_key, created_at DESC)`,
          `CREATE INDEX IF NOT EXISTS idx_tpv_created ON turso_page_views (created_at DESC)`,
          `CREATE TABLE IF NOT EXISTS turso_search_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            visitor_id TEXT NOT NULL,
            user_id TEXT,
            query TEXT NOT NULL,
            normalized_query TEXT NOT NULL,
            result_count INTEGER NOT NULL DEFAULT 0,
            created_at TEXT NOT NULL,
            date_key TEXT NOT NULL
          )`,
          `CREATE INDEX IF NOT EXISTS idx_tsl_date_created ON turso_search_logs (date_key, created_at DESC)`,
          `CREATE INDEX IF NOT EXISTS idx_tsl_norm ON turso_search_logs (normalized_query)`,
          `CREATE TABLE IF NOT EXISTS turso_active_sessions (
            visitor_id TEXT PRIMARY KEY,
            last_path TEXT NOT NULL,
            device_type TEXT DEFAULT 'desktop',
            last_seen_at INTEGER NOT NULL
          )`,
        ],
        'write'
      )
      schemaReady = true
    })().catch(err => {
      schemaPromise = null
      console.warn('[TURSO SCHEMA ERROR]', err)
    })
  }

  await schemaPromise
  return schemaReady ? client : null
}

/**
 * Deletes rows older than 7 days (day-by-day rolling retention), throttled to once every 30 min.
 */
export async function purgeOldTursoAnalytics(force = false): Promise<void> {
  const now = Date.now()
  if (!force && now - lastPurgeAt < 30 * 60_000) return
  lastPurgeAt = now

  const client = await ensureTursoSchema()
  if (!client) return

  const cutoffDateKey = toIstDateKey(new Date(now - 6 * 86_400_000)) // keep today + 6 previous days = 7 days
  const staleSessionCutoff = now - 5 * 60_000

  try {
    await client.batch(
      [
        {
          sql: `DELETE FROM turso_page_views WHERE date_key < ?`,
          args: [cutoffDateKey],
        },
        {
          sql: `DELETE FROM turso_search_logs WHERE date_key < ?`,
          args: [cutoffDateKey],
        },
        {
          sql: `DELETE FROM turso_active_sessions WHERE last_seen_at < ?`,
          args: [staleSessionCutoff],
        },
      ],
      'write'
    )
  } catch (err) {
    console.warn('[TURSO PURGE WARN]', err)
  }
}

export async function tursoRecordPageViewOrHeartbeat(params: {
  visitorId: string
  userId?: string
  path: string
  referrer?: string
  deviceType?: string
  action: 'pageview' | 'heartbeat' | 'leave'
}) {
  const client = await ensureTursoSchema()
  if (!client) return false

  const now = Date.now()
  const nowIso = new Date(now).toISOString()
  const dateKey = toIstDateKey(new Date(now))
  const cleanVisitor = params.visitorId.slice(0, 64)
  const cleanPath = (params.path || '/').slice(0, 150)
  const cleanDevice = (params.deviceType || 'desktop').slice(0, 24)

  if (params.action === 'leave') {
    await client.execute({
      sql: `DELETE FROM turso_active_sessions WHERE visitor_id = ?`,
      args: [cleanVisitor],
    })
    return true
  }

  await client.execute({
    sql: `INSERT INTO turso_active_sessions (visitor_id, last_path, device_type, last_seen_at)
          VALUES (?, ?, ?, ?)
          ON CONFLICT(visitor_id) DO UPDATE SET
            last_path = excluded.last_path,
            device_type = excluded.device_type,
            last_seen_at = excluded.last_seen_at`,
    args: [cleanVisitor, cleanPath, cleanDevice, now],
  })

  if (params.action === 'pageview') {
    const refVal = params.userId
      ? `uid:${params.userId}|${params.referrer || ''}`.slice(0, 200)
      : (params.referrer || '').slice(0, 200) || null

    await client.execute({
      sql: `INSERT INTO turso_page_views (visitor_id, user_id, path, referrer, device_type, created_at, date_key)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
      args: [cleanVisitor, params.userId || null, cleanPath, refVal, cleanDevice, nowIso, dateKey],
    })
  }

  void purgeOldTursoAnalytics()
  return true
}

export async function tursoRecordDownload(params: {
  visitorId: string
  userId?: string
  resourceId: string
  deviceType?: string
}) {
  const client = await ensureTursoSchema()
  if (!client) return false

  const now = Date.now()
  const nowIso = new Date(now).toISOString()
  const dateKey = toIstDateKey(new Date(now))
  const dlPath = `/download/${params.resourceId}`.slice(0, 150)

  await client.execute({
    sql: `INSERT INTO turso_page_views (visitor_id, user_id, path, referrer, device_type, created_at, date_key)
          VALUES (?, ?, ?, ?, ?, ?, ?)`,
    args: [
      params.visitorId.slice(0, 64),
      params.userId || null,
      dlPath,
      params.userId ? `uid:${params.userId}` : 'guest',
      (params.deviceType || 'desktop').slice(0, 24),
      nowIso,
      dateKey,
    ],
  })
  void purgeOldTursoAnalytics()
  return true
}

/**
 * Records a search query with prefix collapsing so typing "digital electronic"
 * replaces partial prefixes ("di", "digi", "digital electr") instead of spamming history.
 */
export async function tursoRecordSearchQuery(params: {
  query: string
  resultCount: number
  visitorId: string
  userId?: string
}) {
  const cleanQuery = params.query.replace(/[\u0000-\u001F\u007F]/g, '').trim().replace(/\s+/g, ' ').slice(0, 100)
  if (cleanQuery.length < 3) return false

  // Skip accidental PII-like strings (emails / long phone numbers)
  if (cleanQuery.includes('@') || /\d{10,}/.test(cleanQuery)) return false

  const client = await ensureTursoSchema()
  if (!client) return false

  const normalized = cleanQuery.toLowerCase()
  const cleanVisitor = params.visitorId.slice(0, 64)
  const searchPath = `/search?q=${encodeURIComponent(cleanQuery)}`.slice(0, 150)
  const now = Date.now()
  const nowIso = new Date(now).toISOString()
  const dateKey = toIstDateKey(new Date(now))
  const windowCutoffIso = new Date(now - 20_000).toISOString()

  // Check if the same visitor logged a prefix query in the last 20 seconds
  const recentSearch = await client.execute({
    sql: `SELECT id, normalized_query FROM turso_search_logs
          WHERE visitor_id = ? AND created_at >= ?
          ORDER BY id DESC LIMIT 1`,
    args: [cleanVisitor, windowCutoffIso],
  })

  const prevRow = recentSearch.rows[0] as unknown as { id?: number; normalized_query?: string } | undefined
  if (prevRow?.id && prevRow.normalized_query) {
    const prev = prevRow.normalized_query
    if (normalized === prev || normalized.startsWith(prev) || prev.startsWith(normalized)) {
      // Update existing search log + matching recent pageview instead of creating keystroke spam
      await client.execute({
        sql: `UPDATE turso_search_logs
              SET query = ?, normalized_query = ?, result_count = ?, created_at = ?, date_key = ?, user_id = COALESCE(?, user_id)
              WHERE id = ?`,
        args: [cleanQuery, normalized, params.resultCount, nowIso, dateKey, params.userId || null, prevRow.id],
      })

      await client.execute({
        sql: `UPDATE turso_page_views
              SET path = ?, referrer = ?, created_at = ?, date_key = ?, user_id = COALESCE(?, user_id)
              WHERE id = (
                SELECT id FROM turso_page_views
                WHERE visitor_id = ? AND path LIKE '/search?q=%' AND created_at >= ?
                ORDER BY id DESC LIMIT 1
              )`,
        args: [
          searchPath,
          params.userId ? `uid:${params.userId}|results:${params.resultCount}` : `results:${params.resultCount}`,
          nowIso,
          dateKey,
          params.userId || null,
          cleanVisitor,
          windowCutoffIso,
        ],
      })
      return true
    }
  }

  await client.batch(
    [
      {
        sql: `INSERT INTO turso_search_logs (visitor_id, user_id, query, normalized_query, result_count, created_at, date_key)
              VALUES (?, ?, ?, ?, ?, ?, ?)`,
        args: [cleanVisitor, params.userId || null, cleanQuery, normalized, params.resultCount, nowIso, dateKey],
      },
      {
        sql: `INSERT INTO turso_page_views (visitor_id, user_id, path, referrer, device_type, created_at, date_key)
              VALUES (?, ?, ?, ?, 'search', ?, ?)`,
        args: [
          cleanVisitor,
          params.userId || null,
          searchPath,
          params.userId ? `uid:${params.userId}|results:${params.resultCount}` : `results:${params.resultCount}`,
          nowIso,
          dateKey,
        ],
      },
    ],
    'write'
  )

  void purgeOldTursoAnalytics()
  return true
}

export async function tursoGet7DayOverview(): Promise<{
  days: Array<{ dateKey: string; label: string; views: number; uniqueVisitors: number; searches: number }>
  activeSessions: Array<{ visitorId: string; lastPath: string; secondsAgo: number; deviceType?: string }>
} | null> {
  const client = await ensureTursoSchema()
  if (!client) return null

  void purgeOldTursoAnalytics()
  const dayList = getLast7DayKeys()
  const minDateKey = dayList[dayList.length - 1].dateKey
  const activeCutoff = Date.now() - 90_000

  const [viewsRes, searchesRes, sessionsRes] = await Promise.all([
    client.execute({
      sql: `SELECT date_key, COUNT(*) as views, COUNT(DISTINCT visitor_id) as unique_visitors
            FROM turso_page_views
            WHERE date_key >= ?
            GROUP BY date_key`,
      args: [minDateKey],
    }),
    client.execute({
      sql: `SELECT date_key, COUNT(*) as searches
            FROM turso_search_logs
            WHERE date_key >= ?
            GROUP BY date_key`,
      args: [minDateKey],
    }),
    client.execute({
      sql: `SELECT visitor_id, last_path, device_type, last_seen_at
            FROM turso_active_sessions
            WHERE last_seen_at >= ?
            ORDER BY last_seen_at DESC
            LIMIT 25`,
      args: [activeCutoff],
    }),
  ])

  const viewMap = new Map<string, { views: number; uniqueVisitors: number }>()
  for (const r of viewsRes.rows) {
    viewMap.set(String(r.date_key), {
      views: Number(r.views || 0),
      uniqueVisitors: Number(r.unique_visitors || 0),
    })
  }
  const searchMap = new Map<string, number>()
  for (const r of searchesRes.rows) {
    searchMap.set(String(r.date_key), Number(r.searches || 0))
  }

  const now = Date.now()
  return {
    days: dayList.map(d => ({
      dateKey: d.dateKey,
      label: d.label,
      views: viewMap.get(d.dateKey)?.views || 0,
      uniqueVisitors: viewMap.get(d.dateKey)?.uniqueVisitors || 0,
      searches: searchMap.get(d.dateKey)?.valueOf() || 0,
    })),
    activeSessions: sessionsRes.rows.map(r => ({
      visitorId: String(r.visitor_id),
      lastPath: String(r.last_path || '/'),
      deviceType: r.device_type ? String(r.device_type) : undefined,
      secondsAgo: Math.max(0, Math.floor((now - Number(r.last_seen_at || now)) / 1000)),
    })),
  }
}

export async function tursoGetPageViewsForWindow(
  dateKey: string | 'ALL_7D' = 'ALL_7D',
  limit: number = 100
) {
  const client = await ensureTursoSchema()
  if (!client) return null

  const dayList = getLast7DayKeys()
  const minDateKey = dayList[dayList.length - 1].dateKey

  const res =
    dateKey === 'ALL_7D'
      ? await client.execute({
          sql: `SELECT visitor_id, user_id, path, referrer, device_type, created_at, date_key
                FROM turso_page_views
                WHERE date_key >= ?
                ORDER BY created_at DESC
                LIMIT ?`,
          args: [minDateKey, limit],
        })
      : await client.execute({
          sql: `SELECT visitor_id, user_id, path, referrer, device_type, created_at, date_key
                FROM turso_page_views
                WHERE date_key = ?
                ORDER BY created_at DESC
                LIMIT ?`,
          args: [dateKey, limit],
        })

  return res.rows.map(r => ({
    visitor_id: String(r.visitor_id),
    user_id: r.user_id ? String(r.user_id) : null,
    path: String(r.path),
    referrer: r.referrer ? String(r.referrer) : null,
    device_type: r.device_type ? String(r.device_type) : 'desktop',
    created_at: String(r.created_at),
    date_key: String(r.date_key),
  }))
}

export async function tursoGetSearchRadarForWindow(dateKey: string | 'ALL_7D' = 'ALL_7D') {
  const client = await ensureTursoSchema()
  if (!client) return null

  const dayList = getLast7DayKeys()
  const minDateKey = dayList[dayList.length - 1].dateKey

  const res =
    dateKey === 'ALL_7D'
      ? await client.execute({
          sql: `SELECT query, normalized_query, result_count, created_at
                FROM turso_search_logs
                WHERE date_key >= ?
                ORDER BY created_at DESC
                LIMIT 500`,
          args: [minDateKey],
        })
      : await client.execute({
          sql: `SELECT query, normalized_query, result_count, created_at
                FROM turso_search_logs
                WHERE date_key = ?
                ORDER BY created_at DESC
                LIMIT 500`,
          args: [dateKey],
        })

  const totalQueries = res.rows.length
  const zeroMap = new Map<string, { query: string; attempts: number; lastSearched: string }>()
  const popMap = new Map<string, { query: string; count: number; totalResults: number }>()

  for (const r of res.rows) {
    const q = String(r.query || '')
    const norm = String(r.normalized_query || q.toLowerCase())
    const count = Number(r.result_count || 0)
    const ts = String(r.created_at || new Date().toISOString())

    if (count === 0) {
      const ex = zeroMap.get(norm)
      if (ex) {
        ex.attempts += 1
        if (ts > ex.lastSearched) ex.lastSearched = ts
      } else {
        zeroMap.set(norm, { query: q, attempts: 1, lastSearched: ts })
      }
    }

    const pEx = popMap.get(norm)
    if (pEx) {
      pEx.count += 1
      pEx.totalResults += count
    } else {
      popMap.set(norm, { query: q, count: 1, totalResults: count })
    }
  }

  const nowMs = Date.now()
  const formatRelative = (iso: string) => {
    const diffMin = Math.max(0, Math.round((nowMs - new Date(iso).getTime()) / 60000))
    if (diffMin < 1) return 'Just now'
    if (diffMin < 60) return `${diffMin}m ago`
    const diffHr = Math.round(diffMin / 60)
    if (diffHr < 24) return `${diffHr}h ago`
    return `${Math.round(diffHr / 24)}d ago`
  }

  return {
    totalQueriesToday: totalQueries,
    zeroResultCount: zeroMap.size,
    topZeroResultQueries: Array.from(zeroMap.values())
      .sort((a, b) => b.attempts - a.attempts)
      .slice(0, 8)
      .map(item => ({
        ...item,
        lastSearched: formatRelative(item.lastSearched),
      })),
    popularQueries: Array.from(popMap.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 10)
      .map(p => ({
        query: p.query,
        count: p.count,
        avgResults: Math.round(p.totalResults / Math.max(1, p.count)),
      })),
  }
}
