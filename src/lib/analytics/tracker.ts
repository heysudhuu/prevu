import { getSupabaseAdmin } from '@/utils/supabase/admin'
import fs from 'fs'
import path from 'path'
import {
  isTursoConfigured,
  toIstDateKey,
  tursoRecordPageViewOrHeartbeat,
  tursoRecordDownload,
  tursoRecordSearchQuery,
  tursoGet7DayOverview,
  tursoGetPageViewsForWindow,
  tursoGetSearchRadarForWindow,
} from './turso'

export interface AnalyticsEvent {
  visitorId: string
  userId?: string
  path: string
  referrer?: string
  deviceType?: string
  action: 'pageview' | 'heartbeat' | 'leave'
}

export interface UserPageViewRecord {
  userId: string
  path: string
  deviceType?: string
  timestamp: number
}

export interface AllUserActivityItem {
  id: string
  type: 'view' | 'download' | 'cbt' | 'bookmark'
  userName: string
  username: string
  userId?: string
  title: string
  subtitle: string
  path: string
  deviceType?: string
  timestamp: string
}

export interface LiveAnalyticsSummary {
  liveVisitorsCount: number
  todayTotalViews: number
  todayUniqueVisitors: number
  avgViewsPerVisitor: number
  dailyHistory: Array<{
    date: string
    label: string
    views: number
    uniqueVisitors: number
  }>
  topPagesToday: Array<{
    path: string
    views: number
    percentage: number
  }>
  activeSessions: Array<{
    visitorIdMasked: string
    lastPath: string
    secondsAgo: number
    deviceType?: string
  }>
  searchRadar: {
    totalQueriesToday: number
    zeroResultCount: number
    topZeroResultQueries: Array<{
      query: string
      attempts: number
      lastSearched: string
    }>
    popularQueries: Array<{
      query: string
      count: number
      avgResults: number
    }>
  }
  recentUserActivity: AllUserActivityItem[]
  analyticsBackend?: 'turso' | 'supabase' | 'memory'
  retentionDays?: number
  availableDays?: Array<{
    dateKey: string
    label: string
    views: number
    uniqueVisitors: number
    searches: number
  }>
  dbWriteError?: string | null
  isFallback: boolean
  lastUpdated: string
}

interface MemoryVisitor {
  visitorId: string
  lastPath: string
  referrer?: string
  deviceType?: string
  lastSeenAt: number
}

interface MemoryView {
  visitorId: string
  path: string
  timestamp: number
}

interface MemorySearchQuery {
  query: string
  resultCount: number
  timestamp: number
}

const STORE_DIR = path.join(process.cwd(), 'src', 'lib', 'analytics', 'data')
const STORE_FILE = path.join(STORE_DIR, 'analytics_store.json')

function toLocalDateKey(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function loadPersistedFallback(): {
  pageViews: MemoryView[]
  searchQueries: MemorySearchQuery[]
  userViews: UserPageViewRecord[]
} {
  try {
    if (!fs.existsSync(STORE_FILE)) {
      return { pageViews: [], searchQueries: [], userViews: [] }
    }
    const raw = fs.readFileSync(STORE_FILE, 'utf-8')
    const parsed = JSON.parse(raw)
    return {
      pageViews: Array.isArray(parsed.pageViews) ? parsed.pageViews : [],
      searchQueries: Array.isArray(parsed.searchQueries) ? parsed.searchQueries : [],
      userViews: Array.isArray(parsed.userViews) ? parsed.userViews : []
    }
  } catch {
    return { pageViews: [], searchQueries: [], userViews: [] }
  }
}

let lastPersistAt = 0
function persistFallbackToDisk(force = false) {
  const now = Date.now()
  if (!force && now - lastPersistAt < 3000) return
  lastPersistAt = now
  try {
    if (!fs.existsSync(STORE_DIR)) {
      fs.mkdirSync(STORE_DIR, { recursive: true })
    }
    const cutoff = now - 14 * 24 * 60 * 60 * 1000
    const cleanViews = memoryStore.pageViews.filter(v => v.timestamp > cutoff).slice(-25000)
    const cleanSearches = memoryStore.searchQueries.filter(q => q.timestamp > cutoff).slice(0, 2000)
    const cleanUserViews = memoryStore.userViews.filter(u => u.timestamp > cutoff).slice(-10000)
    fs.writeFileSync(
      STORE_FILE,
      JSON.stringify({ pageViews: cleanViews, searchQueries: cleanSearches, userViews: cleanUserViews }),
      'utf-8'
    )
  } catch {
    // Serverless read-only filesystems are ignored gracefully; Supabase handles production persistence
  }
}

const initialDisk = loadPersistedFallback()

const memoryStore = {
  activeVisitors: new Map<string, MemoryVisitor>(),
  pageViews: initialDisk.pageViews as MemoryView[],
  searchQueries: initialDisk.searchQueries as MemorySearchQuery[],
  userViews: initialDisk.userViews as UserPageViewRecord[],
  tableCheckAt: 0,
  tablesExist: false,
  inFlightTableCheck: null as Promise<boolean> | null,
  dbWriteError: null as string | null
}

function formatAnonHandle(visitorId?: string | null): string {
  const raw = String(visitorId || 'guest').replace(/[^a-zA-Z0-9]/g, '')
  const suffix = raw.slice(-6).toLowerCase() || 'guest'
  return `anon_${suffix}`
}

export async function recordSearchQueryEvent(
  query: string,
  resultCount: number = 0,
  visitorId?: string,
  userId?: string
) {
  if (!query || query.trim().length < 3) return
  const cleanQuery = query.trim().replace(/\s+/g, ' ').slice(0, 100)
  const searchPath = `/search?q=${encodeURIComponent(cleanQuery)}`.slice(0, 150)
  const cleanVisitor = (visitorId || (userId ? `user_${userId}` : 'search_anon')).slice(0, 64)

  if (isTursoConfigured()) {
    try {
      await tursoRecordSearchQuery({
        query: cleanQuery,
        resultCount,
        visitorId: cleanVisitor,
        userId,
      })
      return
    } catch (err) {
      console.warn('Turso search log warning:', err)
    }
  }
  memoryStore.searchQueries.unshift({
    query: cleanQuery,
    resultCount,
    timestamp: Date.now()
  })
  if (memoryStore.searchQueries.length > 5000) {
    memoryStore.searchQueries = memoryStore.searchQueries.slice(0, 5000)
  }
  memoryStore.userViews.push({
    userId: userId || cleanVisitor,
    path: searchPath,
    deviceType: 'web',
    timestamp: Date.now()
  })
  persistFallbackToDisk(true)

  try {
    const hasTables = await checkTablesExist()
    if (hasTables) {
      const supabase = getSupabaseAdmin()
      const { error } = await supabase.from('site_page_views').insert({
        visitor_id: cleanVisitor,
        path: searchPath,
        referrer: userId ? `uid:${userId}|results:${resultCount}` : `results:${resultCount}`,
        device_type: 'search',
        created_at: new Date().toISOString()
      })
      if (error) {
        memoryStore.dbWriteError = error.message
        console.warn('site_page_views search insert warning:', error.message)
      }
    }
  } catch {
    // non-fatal
  }
}

export async function recordDownloadEvent(params: {
  visitorId: string
  userId?: string
  resourceId: string
  subjectName?: string | null
  deviceType?: string
}) {
  if (isTursoConfigured()) {
    try {
      await tursoRecordDownload({
        visitorId: params.visitorId,
        userId: params.userId,
        resourceId: params.resourceId,
        deviceType: params.deviceType,
      })
      return
    } catch (err) {
      console.warn('Turso download log warning:', err)
    }
  }

  const now = Date.now()
  const dlPath = `/download/${params.resourceId}`.slice(0, 150)
  memoryStore.userViews.push({
    userId: params.userId || params.visitorId,
    path: dlPath,
    deviceType: params.deviceType || 'desktop',
    timestamp: now
  })
  persistFallbackToDisk()

  try {
    const hasTables = await checkTablesExist()
    if (hasTables) {
      const supabase = getSupabaseAdmin()
      const { error } = await supabase.from('site_page_views').insert({
        visitor_id: params.visitorId.slice(0, 64),
        path: dlPath,
        referrer: params.userId ? `uid:${params.userId}` : 'guest',
        device_type: params.deviceType || 'desktop',
        created_at: new Date(now).toISOString()
      })
      if (error) {
        memoryStore.dbWriteError = error.message
        console.warn('site_page_views download insert warning:', error.message)
      }
    }
  } catch {
    // non-fatal
  }
}

function pruneMemoryStore() {
  const now = Date.now()
  const cutoff = now - 14 * 24 * 60 * 60 * 1000
  if (memoryStore.pageViews.length > 50000) {
    memoryStore.pageViews = memoryStore.pageViews.filter(v => v.timestamp > cutoff)
  }
  const visitorCutoff = now - 10 * 60 * 1000
  for (const [id, v] of memoryStore.activeVisitors.entries()) {
    if (v.lastSeenAt < visitorCutoff) {
      memoryStore.activeVisitors.delete(id)
    }
  }
}

/**
 * Checks whether Supabase analytics tables exist.
 * Coalesces concurrent checks and backs off for 10 minutes when tables are missing
 * so Supabase REST logs aren't flooded with repeated 404 probes.
 */
async function checkTablesExist(): Promise<boolean> {
  const now = Date.now()
  if (memoryStore.tablesExist) {
    return true
  }
  if (now - memoryStore.tableCheckAt < 10 * 60 * 1000) {
    return false
  }
  if (memoryStore.inFlightTableCheck) {
    return memoryStore.inFlightTableCheck
  }

  memoryStore.tableCheckAt = now
  memoryStore.inFlightTableCheck = (async () => {
    try {
      const supabase = getSupabaseAdmin()
      const [activeRes, viewsRes] = await Promise.all([
        supabase.from('active_visitors').select('visitor_id', { count: 'exact', head: true }),
        supabase.from('site_page_views').select('id', { count: 'exact', head: true })
      ])
      if (!activeRes.error && !viewsRes.error) {
        memoryStore.tablesExist = true
        return true
      }
      memoryStore.tablesExist = false
      return false
    } catch {
      memoryStore.tablesExist = false
      return false
    } finally {
      memoryStore.inFlightTableCheck = null
    }
  })()

  return memoryStore.inFlightTableCheck
}

/**
 * Retrieve recent page & material views for a specific signed-in user
 */
export function getUserRecentPageViews(userId: string, limit: number = 25): UserPageViewRecord[] {
  if (!userId) return []
  return memoryStore.userViews
    .filter(v => v.userId === userId)
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, limit)
}

/**
 * Record a visitor pageview, heartbeat, or leave event.
 */
export async function recordVisitorEvent(event: AnalyticsEvent): Promise<{ success: boolean }> {
  const now = Date.now()
  const sanitizedPath = (event.path || '/').split('?')[0].slice(0, 150)

  // Exclude internal admin routes from student traffic telemetry
  if (sanitizedPath.startsWith('/admin')) {
    return { success: true }
  }

  const sanitizedVisitorId = (event.visitorId || 'anon').slice(0, 64)
  const deviceType = event.deviceType || 'desktop'

  if (isTursoConfigured()) {
    try {
      await tursoRecordPageViewOrHeartbeat({
        visitorId: sanitizedVisitorId,
        userId: event.userId,
        path: sanitizedPath,
        referrer: event.referrer,
        deviceType,
        action: event.action,
      })
      return { success: true }
    } catch (err) {
      console.warn('Turso visitor event warning:', err)
    }
  }

  // Update memory + disk backup store immediately
  if (event.action === 'leave') {
    memoryStore.activeVisitors.delete(sanitizedVisitorId)
  } else {
    memoryStore.activeVisitors.set(sanitizedVisitorId, {
      visitorId: sanitizedVisitorId,
      lastPath: sanitizedPath,
      referrer: event.referrer?.slice(0, 200),
      deviceType,
      lastSeenAt: now
    })

    if (event.action === 'pageview') {
      memoryStore.pageViews.push({
        visitorId: sanitizedVisitorId,
        path: sanitizedPath,
        timestamp: now
      })
      memoryStore.userViews.push({
        userId: event.userId || sanitizedVisitorId,
        path: sanitizedPath,
        deviceType,
        timestamp: now
      })
      pruneMemoryStore()
      persistFallbackToDisk()
    }
  }

  // Attempt Supabase synchronization
  try {
    const hasTables = await checkTablesExist()
    if (!hasTables) {
      return { success: true }
    }

    const supabase = getSupabaseAdmin()

    if (event.action === 'leave') {
      await supabase.from('active_visitors').delete().eq('visitor_id', sanitizedVisitorId)
      return { success: true }
    }

    const { error: upsertErr } = await supabase.from('active_visitors').upsert(
      {
        visitor_id: sanitizedVisitorId,
        last_path: sanitizedPath,
        referrer: event.userId ? `uid:${event.userId}` : event.referrer?.slice(0, 200) || null,
        device_type: deviceType,
        last_seen_at: new Date().toISOString()
      },
      { onConflict: 'visitor_id' }
    )
    if (upsertErr) {
      memoryStore.dbWriteError = upsertErr.message
      console.warn('active_visitors upsert warning:', upsertErr.message)
    } else {
      memoryStore.dbWriteError = null
    }

    if (event.action === 'pageview') {
      const { error: insertErr } = await supabase.from('site_page_views').insert({
        visitor_id: sanitizedVisitorId,
        path: sanitizedPath,
        referrer: event.userId ? `uid:${event.userId}` : event.referrer?.slice(0, 200) || null,
        device_type: deviceType,
        created_at: new Date().toISOString()
      })
      if (insertErr) {
        memoryStore.dbWriteError = insertErr.message
        console.warn('site_page_views insert warning:', insertErr.message)
      }
    }
  } catch (err) {
    // Reset table cache if table was dropped/unavailable so fallback takes over cleanly
    memoryStore.tablesExist = false
    console.warn('Analytics database sync warning (using persistent fallback):', err)
  }

  return { success: true }
}

/**
 * Fetches Live Traffic and View Statistics (Admin Only).
 */
export async function getLiveTrafficAnalyticsData(): Promise<LiveAnalyticsSummary> {
  const now = Date.now()
  const twoMinutesAgo = now - 2 * 60 * 1000

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const todayStartTs = today.getTime()

  if (isTursoConfigured()) {
    try {
      const todayKey = toIstDateKey(new Date(now))
      const [overview, todayRawViews, all7dViews, todaySearchRadar] = await Promise.all([
        tursoGet7DayOverview(),
        tursoGetPageViewsForWindow(todayKey, 500),
        tursoGetPageViewsForWindow('ALL_7D', 80),
        tursoGetSearchRadarForWindow(todayKey),
      ])

      if (overview && todayRawViews) {
        const filteredViews = todayRawViews.filter(
          v => !v.path.startsWith('/admin') && !v.path.startsWith('/search?q=') && !v.path.startsWith('/download/')
        )
        const todayTotalViews = filteredViews.length
        const todayUniqueVisitors = new Set(filteredViews.map(v => v.visitor_id)).size

        const pathCounts: Record<string, number> = {}
        for (const row of filteredViews) {
          pathCounts[row.path] = (pathCounts[row.path] || 0) + 1
        }
        const topPagesToday = Object.entries(pathCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 8)
          .map(([p, views]) => ({
            path: p,
            views,
            percentage: todayTotalViews > 0 ? Math.round((views / todayTotalViews) * 100) : 0,
          }))

        const dailyHistory = [...overview.days]
          .reverse()
          .map(d => ({
            date: d.dateKey,
            label: d.label,
            views: d.views,
            uniqueVisitors: d.uniqueVisitors,
          }))

        const activeSessions = overview.activeSessions
          .filter(s => !s.lastPath.startsWith('/admin'))
          .slice(0, 10)
          .map(s => ({
            visitorIdMasked:
              s.visitorId.length > 8
                ? `${s.visitorId.slice(0, 4)}...${s.visitorId.slice(-4)}`
                : s.visitorId,
            lastPath: s.lastPath,
            secondsAgo: s.secondsAgo,
            deviceType: s.deviceType || 'desktop',
          }))

        const recentUserActivity = await getAllUsersRecentActivity(60, all7dViews || undefined)

        return {
          liveVisitorsCount: activeSessions.length,
          todayTotalViews,
          todayUniqueVisitors,
          avgViewsPerVisitor:
            todayUniqueVisitors > 0 ? Number((todayTotalViews / todayUniqueVisitors).toFixed(1)) : 0,
          dailyHistory,
          topPagesToday,
          activeSessions,
          searchRadar: todaySearchRadar || {
            totalQueriesToday: 0,
            zeroResultCount: 0,
            topZeroResultQueries: [],
            popularQueries: [],
          },
          recentUserActivity,
          analyticsBackend: 'turso',
          retentionDays: 7,
          availableDays: overview.days,
          dbWriteError: null,
          isFallback: false,
          lastUpdated: new Date().toISOString(),
        }
      }
    } catch (err) {
      console.warn('Turso analytics read failed, falling back:', err)
    }
  }

  function computeSearchRadar() {
    const todayQueries = memoryStore.searchQueries.filter(q => q.timestamp >= todayStartTs)
    const zeroResultQueries = todayQueries.filter(q => q.resultCount === 0)

    const zeroMap: Record<string, { count: number; lastSearchedTs: number }> = {}
    for (const q of zeroResultQueries) {
      if (!zeroMap[q.query]) {
        zeroMap[q.query] = { count: 0, lastSearchedTs: q.timestamp }
      }
      zeroMap[q.query].count++
      if (q.timestamp > zeroMap[q.query].lastSearchedTs) {
        zeroMap[q.query].lastSearchedTs = q.timestamp
      }
    }

    const topZeroResultQueries = Object.entries(zeroMap)
      .sort((a, b) => b[1].count - a[1].count)
      .slice(0, 8)
      .map(([query, data]) => {
        const diffMin = Math.round((now - data.lastSearchedTs) / 60000)
        const lastSearched = diffMin < 1 ? 'Just now' : diffMin < 60 ? `${diffMin}m ago` : `${Math.round(diffMin / 60)}h ago`
        return { query, attempts: data.count, lastSearched }
      })

    const queryMap: Record<string, { count: number; totalResults: number }> = {}
    for (const q of todayQueries) {
      if (!queryMap[q.query]) {
        queryMap[q.query] = { count: 0, totalResults: 0 }
      }
      queryMap[q.query].count++
      queryMap[q.query].totalResults += q.resultCount
    }

    const popularQueries = Object.entries(queryMap)
      .sort((a, b) => b[1].count - a[1].count)
      .slice(0, 6)
      .map(([query, data]) => ({
        query,
        count: data.count,
        avgResults: Math.round(data.totalResults / data.count)
      }))

    return {
      totalQueriesToday: todayQueries.length,
      zeroResultCount: zeroResultQueries.length,
      topZeroResultQueries,
      popularQueries
    }
  }

  const hasDbTables = await checkTablesExist()

  if (hasDbTables) {
    try {
      const supabase = getSupabaseAdmin()
      const twoMinAgoIso = new Date(twoMinutesAgo).toISOString()
      const todayStartIso = today.toISOString()

      const { data: liveData } = await supabase
        .from('active_visitors')
        .select('visitor_id, last_path, last_seen_at, device_type')
        .gte('last_seen_at', twoMinAgoIso)
        .order('last_seen_at', { ascending: false })

      const liveSessions = (liveData || []).filter(s => !s.last_path?.startsWith('/admin'))
      const liveVisitorsCount = liveSessions.length

      const { data: todayViewsData } = await supabase
        .from('site_page_views')
        .select('visitor_id, path, referrer, device_type, created_at')
        .gte('created_at', todayStartIso)
        .order('created_at', { ascending: false })

      const todaySearchRows = (todayViewsData || []).filter(v => v.path?.startsWith('/search?q='))
      const todayViews = (todayViewsData || []).filter(
        v => !v.path?.startsWith('/admin') && !v.path?.startsWith('/search?q=') && !v.path?.startsWith('/download/')
      )
      const todayTotalViews = todayViews.length
      const uniqueVisitorsSet = new Set(todayViews.map(v => v.visitor_id))
      const todayUniqueVisitors = uniqueVisitorsSet.size

      const pathCounts: Record<string, number> = {}
      for (const row of todayViews) {
        pathCounts[row.path] = (pathCounts[row.path] || 0) + 1
      }

      const topPagesToday = Object.entries(pathCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6)
        .map(([p, count]) => ({
          path: p,
          views: count,
          percentage: todayTotalViews > 0 ? Math.round((count / todayTotalViews) * 100) : 0
        }))

      const sevenDaysAgo = new Date()
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6)
      sevenDaysAgo.setHours(0, 0, 0, 0)

      const { data: recentViewsData } = await supabase
        .from('site_page_views')
        .select('visitor_id, path, created_at')
        .gte('created_at', sevenDaysAgo.toISOString())

      const dailyMap: Record<string, { label: string; views: number; visitors: Set<string> }> = {}

      for (let i = 6; i >= 0; i--) {
        const d = new Date()
        d.setDate(d.getDate() - i)
        const key = toLocalDateKey(d)
        const label = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
        dailyMap[key] = { label, views: 0, visitors: new Set() }
      }

      for (const row of recentViewsData || []) {
        if (row.path?.startsWith('/admin')) continue
        const key = toLocalDateKey(new Date(row.created_at))
        if (dailyMap[key]) {
          dailyMap[key].views++
          dailyMap[key].visitors.add(row.visitor_id)
        }
      }

      const dailyHistory = Object.entries(dailyMap).map(([dateStr, data]) => ({
        date: dateStr,
        label: data.label,
        views: data.views,
        uniqueVisitors: data.visitors.size
      }))

      const activeSessions = liveSessions.slice(0, 10).map(s => {
        const seenTs = new Date(s.last_seen_at).getTime()
        const diffSecs = Math.max(0, Math.floor((now - seenTs) / 1000))
        const masked = s.visitor_id.length > 8 ? `${s.visitor_id.slice(0, 4)}...${s.visitor_id.slice(-4)}` : s.visitor_id
        return {
          visitorIdMasked: masked,
          lastPath: s.last_path,
          secondsAgo: diffSecs,
          deviceType: s.device_type || 'desktop'
        }
      })

      const dbSearchQueries = todaySearchRows.map(r => {
        let qStr = ''
        try {
          qStr = decodeURIComponent((r.path || '').replace('/search?q=', ''))
        } catch {
          qStr = (r.path || '').replace('/search?q=', '')
        }
        const resMatch = (r.referrer || '').match(/results:(\d+)/)
        const resCount = resMatch ? Number(resMatch[1]) || 0 : 0
        return { query: qStr, resultCount: resCount, timestamp: new Date(r.created_at).getTime() }
      }).filter(q => q.query)

      const searchRadar = (() => {
        const merged = dbSearchQueries.length > 0 ? dbSearchQueries : memoryStore.searchQueries.filter(q => q.timestamp >= todayStartTs)
        const zeroResultQueries = merged.filter(q => q.resultCount === 0)
        const zeroMap: Record<string, { count: number; lastSearchedTs: number }> = {}
        for (const q of zeroResultQueries) {
          if (!zeroMap[q.query]) zeroMap[q.query] = { count: 0, lastSearchedTs: q.timestamp }
          zeroMap[q.query].count++
          if (q.timestamp > zeroMap[q.query].lastSearchedTs) zeroMap[q.query].lastSearchedTs = q.timestamp
        }
        const topZeroResultQueries = Object.entries(zeroMap)
          .sort((a, b) => b[1].count - a[1].count)
          .slice(0, 8)
          .map(([query, data]) => {
            const diffMin = Math.round((now - data.lastSearchedTs) / 60000)
            const lastSearched = diffMin < 1 ? 'Just now' : diffMin < 60 ? `${diffMin}m ago` : `${Math.round(diffMin / 60)}h ago`
            return { query, attempts: data.count, lastSearched }
          })
        const queryMap: Record<string, { count: number; totalResults: number }> = {}
        for (const q of merged) {
          if (!queryMap[q.query]) queryMap[q.query] = { count: 0, totalResults: 0 }
          queryMap[q.query].count++
          queryMap[q.query].totalResults += q.resultCount
        }
        const popularQueries = Object.entries(queryMap)
          .sort((a, b) => b[1].count - a[1].count)
          .slice(0, 6)
          .map(([query, data]) => ({
            query,
            count: data.count,
            avgResults: Math.round(data.totalResults / data.count)
          }))
        return {
          totalQueriesToday: merged.length,
          zeroResultCount: zeroResultQueries.length,
          topZeroResultQueries,
          popularQueries
        }
      })()

      const recentUserActivity = await getAllUsersRecentActivity(
        35,
        todayViewsData && todayViewsData.length >= 25 ? todayViewsData : undefined
      )

      return {
        liveVisitorsCount,
        todayTotalViews,
        todayUniqueVisitors,
        avgViewsPerVisitor: todayUniqueVisitors > 0 ? Number((todayTotalViews / todayUniqueVisitors).toFixed(1)) : 0,
        dailyHistory,
        topPagesToday,
        activeSessions,
        searchRadar,
        recentUserActivity,
        dbWriteError: memoryStore.dbWriteError,
        isFallback: Boolean(memoryStore.dbWriteError),
        lastUpdated: new Date().toISOString()
      }
    } catch (err) {
      console.warn('Falling back to persistent local analytics:', err)
    }
  }

  // Persistent fallback store calculation
  let memoryLiveCount = 0
  const activeSessions: LiveAnalyticsSummary['activeSessions'] = []

  for (const [id, v] of memoryStore.activeVisitors.entries()) {
    if (v.lastSeenAt >= twoMinutesAgo && !v.lastPath.startsWith('/admin')) {
      memoryLiveCount++
      const diffSecs = Math.max(0, Math.floor((now - v.lastSeenAt) / 1000))
      const masked = id.length > 8 ? `${id.slice(0, 4)}...${id.slice(-4)}` : id
      activeSessions.push({
        visitorIdMasked: masked,
        lastPath: v.lastPath,
        secondsAgo: diffSecs,
        deviceType: v.deviceType || 'desktop'
      })
    }
  }

  activeSessions.sort((a, b) => a.secondsAgo - b.secondsAgo)

  const todayViews = memoryStore.pageViews.filter(
    v => v.timestamp >= todayStartTs && !v.path.startsWith('/admin')
  )
  const todayTotalViews = todayViews.length
  const uniqueVisitorsTodaySet = new Set(todayViews.map(v => v.visitorId))
  const todayUniqueVisitors = uniqueVisitorsTodaySet.size

  const pathCounts: Record<string, number> = {}
  for (const v of todayViews) {
    pathCounts[v.path] = (pathCounts[v.path] || 0) + 1
  }

  const topPagesToday = Object.entries(pathCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([p, count]) => ({
      path: p,
      views: count,
      percentage: todayTotalViews > 0 ? Math.round((count / todayTotalViews) * 100) : 0
    }))

  const dailyHistory: LiveAnalyticsSummary['dailyHistory'] = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    d.setHours(0, 0, 0, 0)
    const dayStart = d.getTime()
    const dayEnd = dayStart + 24 * 60 * 60 * 1000 - 1
    const dayViews = memoryStore.pageViews.filter(
      v => v.timestamp >= dayStart && v.timestamp <= dayEnd && !v.path.startsWith('/admin')
    )
    const dayVisitors = new Set(dayViews.map(v => v.visitorId)).size
    const label = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
    const dateStr = toLocalDateKey(d)

    dailyHistory.push({
      date: dateStr,
      label,
      views: dayViews.length,
      uniqueVisitors: dayVisitors
    })
  }

  const recentUserActivity = await getAllUsersRecentActivity(35)

  return {
    liveVisitorsCount: memoryLiveCount,
    todayTotalViews,
    todayUniqueVisitors,
    avgViewsPerVisitor: todayUniqueVisitors > 0 ? Number((todayTotalViews / todayUniqueVisitors).toFixed(1)) : 0,
    dailyHistory,
    topPagesToday,
    activeSessions: activeSessions.slice(0, 10),
    searchRadar: computeSearchRadar(),
    recentUserActivity,
    isFallback: true,
    lastUpdated: new Date().toISOString()
  }
}

/**
 * Aggregates recent user views, downloads, CBT attempts, and bookmarks across all users
 */
export async function getAllUsersRecentActivity(
  limit: number = 35,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  preloadedPageViews?: any[]
): Promise<AllUserActivityItem[]> {
  const events: AllUserActivityItem[] = []
  const userIds = new Set<string>()
  const paperIds = new Set<string>()

  try {
    const supabase = getSupabaseAdmin()

    // 1. Recent CBT Attempts + Recent Bookmarks (always available in Supabase)
    const [{ data: recentCbt }, { data: recentBookmarks }, dbViewsRes] = await Promise.all([
      supabase
        .from('cbt_attempts')
        .select('id, user_id, subject_code, score, total_questions, percentage, updated_at')
        .order('updated_at', { ascending: false })
        .limit(15),
      supabase
        .from('bookmarks')
        .select('id, user_id, resource_id, created_at, resources(id, exam_year, subjects(name), exam_types(name))')
        .order('created_at', { ascending: false })
        .limit(15),
      preloadedPageViews
        ? Promise.resolve({ data: preloadedPageViews })
        : isTursoConfigured()
          ? tursoGetPageViewsForWindow('ALL_7D', limit).then(rows => ({ data: rows || [] }))
          : (await checkTablesExist())
            ? supabase
                .from('site_page_views')
                .select('visitor_id, path, referrer, device_type, created_at')
                .order('created_at', { ascending: false })
                .limit(60)
            : Promise.resolve({ data: [] })
    ])

    const memViews = memoryStore.userViews.slice(-40).reverse().map(v => ({
      visitor_id: v.userId,
      path: v.path,
      referrer: v.userId && !v.userId.startsWith('pv_') && !v.userId.startsWith('dl_') && !v.userId.startsWith('search_')
        ? `uid:${v.userId}`
        : null,
      device_type: v.deviceType || 'desktop',
      created_at: new Date(v.timestamp).toISOString()
    }))

    const rawViews = dbViewsRes?.data && dbViewsRes.data.length > 0
      ? dbViewsRes.data
      : memViews

    for (const v of rawViews) {
      if (!v.path || v.path.startsWith('/admin')) continue
      const uidMatch = typeof v.referrer === 'string' ? v.referrer.match(/uid:([^|]+)/) : null
      const uid = uidMatch?.[1]
      if (uid) userIds.add(uid)
      const paperMatch = v.path.match(/^\/(?:paper|download)\/([^/?#]+)/)
      if (paperMatch?.[1]) paperIds.add(paperMatch[1])
    }

    for (const c of recentCbt || []) {
      if (c.user_id) userIds.add(c.user_id)
    }
    for (const b of recentBookmarks || []) {
      if (b.user_id) userIds.add(b.user_id)
    }

    const userMap = new Map<string, { name: string; username: string }>()
    if (userIds.size > 0) {
      const { data: profiles } = await supabase
        .from('users')
        .select('id, name, username')
        .in('id', Array.from(userIds))
      for (const u of profiles || []) {
        userMap.set(u.id, { name: u.name || 'Student', username: u.username || 'scholar' })
      }
    }

    const paperMap = new Map<string, { title: string; subtitle: string }>()
    if (paperIds.size > 0) {
      const { data: papers } = await supabase
        .from('resources')
        .select('id, exam_year, subjects(name, code), exam_types(name)')
        .in('id', Array.from(paperIds))
      for (const p of papers || []) {
        const subj = (p as { subjects?: { name?: string; code?: string } | null }).subjects
        const examType = (p as { exam_types?: { name?: string } | null }).exam_types
        const year = (p as { exam_year?: number | null }).exam_year
        paperMap.set(String(p.id), {
          title: subj?.name || 'Academic Document',
          subtitle: [examType?.name, year, subj?.code].filter(Boolean).join(' • ')
        })
      }
    }

    for (const v of rawViews) {
      if (!v.path || v.path.startsWith('/admin')) continue
      const isDownload = v.path.startsWith('/download/')
      const isSearch = v.path.startsWith('/search?q=')
      const paperMatch = v.path.match(/^\/(?:paper|download)\/([^/?#]+)/)
      const paperMeta = paperMatch?.[1] ? paperMap.get(paperMatch[1]) : undefined
      const uidMatch = typeof v.referrer === 'string' ? v.referrer.match(/uid:([^|]+)/) : null
      const uid = uidMatch?.[1]
      const profile = uid ? userMap.get(uid) : undefined
      const anonHandle = formatAnonHandle(v.visitor_id)

      let title = v.path === '/' ? 'Opened Home Terminal' : `Visited ${v.path}`
      if (isDownload) {
        title = `Downloaded: ${paperMeta?.title || 'Study Paper'}`
      } else if (isSearch) {
        let qText = ''
        try {
          qText = decodeURIComponent(v.path.replace('/search?q=', ''))
        } catch {
          qText = v.path.replace('/search?q=', '')
        }
        title = `Searched: "${qText}"`
      } else if (paperMeta) {
        title = `Viewed: ${paperMeta.title}`
      }

      events.push({
        id: `${isDownload ? 'dl' : 'vw'}-${v.visitor_id}-${v.created_at}-${v.path}`,
        type: isDownload ? 'download' : 'view',
        userName: profile?.name || (uid ? 'Registered Student' : 'Anonymous Visitor'),
        username: profile?.username || anonHandle,
        userId: uid,
        title,
        subtitle: paperMeta?.subtitle || v.path,
        path: isDownload && paperMatch?.[1] ? `/paper/${paperMatch[1]}` : isSearch ? '/browse' : v.path,
        deviceType: v.device_type || 'desktop',
        timestamp: v.created_at
      })
    }

    for (const c of recentCbt || []) {
      const profile = c.user_id ? userMap.get(c.user_id) : undefined
      events.push({
        id: `cbt-${c.id}`,
        type: 'cbt',
        userName: profile?.name || 'Student',
        username: profile?.username || 'scholar',
        userId: c.user_id,
        title: `Completed CBT: ${c.subject_code}`,
        subtitle: `Score ${c.score}/${c.total_questions} (${c.percentage}%)`,
        path: `/cbt?subject=${encodeURIComponent(c.subject_code)}`,
        deviceType: 'web',
        timestamp: c.updated_at
      })
    }

    for (const b of recentBookmarks || []) {
      const profile = b.user_id ? userMap.get(b.user_id) : undefined
      const res = (b as { resources?: { exam_year?: number; subjects?: { name?: string } | null; exam_types?: { name?: string } | null } | null }).resources
      events.push({
        id: `bm-${b.id}`,
        type: 'bookmark',
        userName: profile?.name || 'Student',
        username: profile?.username || 'scholar',
        userId: b.user_id,
        title: `Saved: ${res?.subjects?.name || 'Study Paper'}`,
        subtitle: [res?.exam_types?.name || 'PYQ', res?.exam_year].filter(Boolean).join(' • '),
        path: `/paper/${b.resource_id}`,
        deviceType: 'web',
        timestamp: b.created_at
      })
    }
  } catch (err) {
    console.warn('Error assembling all-users activity:', err)
  }

  return events
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, limit)
}

/**
 * Fetches activity + search radar for a specific day (YYYY-MM-DD) or all 7 days ('ALL_7D').
 */
export async function getAnalyticsHistoryByDay(dayKey: string | 'ALL_7D' = 'ALL_7D') {
  if (isTursoConfigured()) {
    const [rawViews, searchRadar] = await Promise.all([
      tursoGetPageViewsForWindow(dayKey, 120),
      tursoGetSearchRadarForWindow(dayKey),
    ])
    const recentUserActivity = await getAllUsersRecentActivity(120, rawViews || [])
    return {
      dayKey,
      backend: 'turso' as const,
      recentUserActivity,
      searchRadar: searchRadar || {
        totalQueriesToday: 0,
        zeroResultCount: 0,
        topZeroResultQueries: [],
        popularQueries: [],
      },
    }
  }

  // Fallback when Turso env vars are not set yet
  const summary = await getLiveTrafficAnalyticsData()
  return {
    dayKey,
    backend: 'fallback' as const,
    recentUserActivity: summary.recentUserActivity,
    searchRadar: summary.searchRadar,
  }
}
