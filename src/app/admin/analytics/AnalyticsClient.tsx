'use client'

import React, { useMemo, useState, useEffect, useCallback } from 'react'
import {
  BarChart3,
  Download,
  Users,
  FileText,
  TrendingUp,
  Activity,
  RefreshCw,
  Eye,
  Globe,
  Radio,
  Copy,
  Check,
  Smartphone,
  Monitor,
  Flame,
  ArrowUpRight,
  Search,
  AlertTriangle,
  Plus,
  Brain,
  Bookmark,
  Calendar,
  Database
} from 'lucide-react'
import Link from 'next/link'
import { StatCard } from '@/components/admin/ui/StatCard'
import { Button } from '@/components/ui/Button'
import type { LiveAnalyticsSummary } from '@/lib/analytics/tracker'
import { getAnalyticsDayHistory } from '../actions'

interface AnalyticsClientProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  stats: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  resources: any[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  users: any[]
  initialTraffic?: LiveAnalyticsSummary | null
}

export default function AnalyticsClient({
  stats = {},
  resources = [],
  users = [],
  initialTraffic = null
}: AnalyticsClientProps) {
  const safeResources = useMemo(() => Array.isArray(resources) ? resources : [], [resources])
  const safeUsers = useMemo(() => Array.isArray(users) ? users : [], [users])

  const [traffic, setTraffic] = useState<LiveAnalyticsSummary | null>(initialTraffic || null)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [copiedSql, setCopiedSql] = useState(false)
  const [activityFilter, setActivityFilter] = useState<'all' | 'view' | 'download' | 'cbt'>('all')
  const [activitySearch, setActivitySearch] = useState('')
  const [selectedDay, setSelectedDay] = useState<string>('ALL_7D')
  const [dayHistoryLoading, setDayHistoryLoading] = useState(false)
  const [dayOverride, setDayOverride] = useState<{
    dayKey: string
    recentUserActivity: LiveAnalyticsSummary['recentUserActivity']
    searchRadar: LiveAnalyticsSummary['searchRadar']
  } | null>(null)
  const [nowMs, setNowMs] = useState<number>(() =>
    initialTraffic?.lastUpdated ? new Date(initialTraffic.lastUpdated).getTime() : 0
  )

  useEffect(() => {
    const timer = setInterval(() => setNowMs(Date.now()), 15000)
    return () => clearInterval(timer)
  }, [])

  const handleSelectDay = async (dayKey: string) => {
    setSelectedDay(dayKey)
    if (dayKey === 'ALL_7D' && !dayOverride) return
    setDayHistoryLoading(true)
    const res = await getAnalyticsDayHistory(dayKey)
    if (res && 'success' in res && res.success) {
      setDayOverride({
        dayKey,
        recentUserActivity: res.recentUserActivity,
        searchRadar: res.searchRadar,
      })
    }
    setDayHistoryLoading(false)
  }

  const activeSearchRadar = useMemo(() => {
    if (dayOverride && dayOverride.dayKey === selectedDay) {
      return dayOverride.searchRadar
    }
    return traffic?.searchRadar
  }, [dayOverride, selectedDay, traffic?.searchRadar])

  const recentUserActivity = useMemo(() => {
    const baseItems =
      dayOverride && dayOverride.dayKey === selectedDay
        ? dayOverride.recentUserActivity
        : traffic?.recentUserActivity || []
    const term = activitySearch.toLowerCase().trim()
    return baseItems.filter(item => {
      if (activityFilter !== 'all' && item.type !== activityFilter) return false
      if (!term) return true
      return (
        item.userName?.toLowerCase().includes(term) ||
        item.username?.toLowerCase().includes(term) ||
        item.title?.toLowerCase().includes(term) ||
        item.path?.toLowerCase().includes(term)
      )
    })
  }, [dayOverride, selectedDay, traffic?.recentUserActivity, activityFilter, activitySearch])

  const formatTimeAgo = (iso: string) => {
    const diffSec = Math.max(0, Math.floor((nowMs - new Date(iso).getTime()) / 1000))
    if (diffSec < 15) return 'just now'
    if (diffSec < 60) return `${diffSec}s ago`
    const diffMin = Math.floor(diffSec / 60)
    if (diffMin < 60) return `${diffMin}m ago`
    const diffHr = Math.floor(diffMin / 60)
    if (diffHr < 24) return `${diffHr}h ago`
    return `${Math.floor(diffHr / 24)}d ago`
  }

  // Polling function for live metrics
  const refreshTraffic = useCallback(async () => {
    setIsRefreshing(true)
    try {
      const res = await fetch('/api/admin/analytics/live')
      if (res.ok) {
        const data = await res.json()
        setTraffic(data)
        setNowMs(Date.now())
      } else if (res.status === 401) {
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('auth-refresh-needed'))
        }
      }
    } catch (err) {
      console.error('Failed to refresh live traffic analytics:', err)
    } finally {
      setIsRefreshing(false)
    }
  }, [])

  // Auto-refresh timer every 30 seconds when tab is visible
  useEffect(() => {
    if (!autoRefresh) return
    const interval = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return
      refreshTraffic()
    }, 30000)
    return () => clearInterval(interval)
  }, [autoRefresh, refreshTraffic])

  // Calculate Semester Distribution
  const semesterBreakdown = useMemo(() => {
    const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0 }
    safeResources.forEach(r => {
      const sem = r.subjects?.semester
      if (sem && counts[sem] !== undefined) counts[sem]++
    })
    return counts
  }, [safeResources])

  // Calculate Exam Pattern Distribution
  const examTypeBreakdown = useMemo(() => {
    const counts: Record<string, number> = { MST1: 0, MST2: 0, EST: 0, Other: 0 }
    safeResources.forEach(r => {
      const type = r.exam_types?.name
      if (type && counts[type] !== undefined) counts[type]++
      else counts.Other++
    })
    return counts
  }, [safeResources])

  // All Downloaded Papers (Full sorted list)
  const topDownloaded = useMemo(() => {
    return [...safeResources].sort((a, b) => (b.download_count || 0) - (a.download_count || 0))
  }, [safeResources])

  const maxSemCount = Math.max(...Object.values(semesterBreakdown), 1)

  // Max views in daily history for relative bar chart height
  const maxDailyViews = useMemo(() => {
    if (!traffic?.dailyHistory || traffic.dailyHistory.length === 0) return 10
    return Math.max(...traffic.dailyHistory.map(d => d.views), 10)
  }, [traffic])

  const copySqlMigration = () => {
    const sqlText = `-- PREVU Migration: 00010_live_traffic_analytics.sql
CREATE TABLE IF NOT EXISTS active_visitors (
    visitor_id TEXT PRIMARY KEY,
    last_path TEXT NOT NULL DEFAULT '/',
    referrer TEXT,
    device_type TEXT DEFAULT 'desktop',
    last_seen_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_active_visitors_last_seen ON active_visitors (last_seen_at DESC);

CREATE TABLE IF NOT EXISTS site_page_views (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    visitor_id TEXT NOT NULL,
    path TEXT NOT NULL,
    referrer TEXT,
    device_type TEXT DEFAULT 'desktop',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_site_page_views_created_at ON site_page_views (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_site_page_views_visitor_created ON site_page_views (visitor_id, created_at);
CREATE INDEX IF NOT EXISTS idx_site_page_views_path ON site_page_views (path);

ALTER TABLE IF EXISTS active_visitors
    ADD COLUMN IF NOT EXISTS last_path TEXT NOT NULL DEFAULT '/',
    ADD COLUMN IF NOT EXISTS referrer TEXT,
    ADD COLUMN IF NOT EXISTS device_type TEXT DEFAULT 'desktop',
    ADD COLUMN IF NOT EXISTS last_seen_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    ADD COLUMN IF NOT EXISTS created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL;

ALTER TABLE IF EXISTS site_page_views
    ADD COLUMN IF NOT EXISTS visitor_id TEXT,
    ADD COLUMN IF NOT EXISTS path TEXT,
    ADD COLUMN IF NOT EXISTS referrer TEXT,
    ADD COLUMN IF NOT EXISTS device_type TEXT DEFAULT 'desktop',
    ADD COLUMN IF NOT EXISTS created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL;

GRANT ALL ON TABLE active_visitors TO anon, authenticated, service_role;
GRANT ALL ON TABLE site_page_views TO anon, authenticated, service_role;
ALTER TABLE IF EXISTS active_visitors DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS site_page_views DISABLE ROW LEVEL SECURITY;`

    navigator.clipboard.writeText(sqlText)
    setCopiedSql(true)
    setTimeout(() => setCopiedSql(false), 2500)
  }

  return (
    <div className="space-y-8 pb-16">
      {/* Header with Live Sync Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-prevu-surface-light pb-6">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-extrabold text-prevu-text tracking-tight">
              Website Traffic & Live Visitors
            </h1>
            <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Live Telemetry
            </span>
          </div>
          <p className="text-xs text-prevu-text-muted mt-1">
            Real-time viewer counts, daily student traffic, exam format distribution, and repository activity.
          </p>
        </div>

        {/* Live Controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all flex items-center gap-1.5 ${autoRefresh
                ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                : 'bg-prevu-surface border-prevu-surface-light text-prevu-text-muted hover:text-prevu-text'
              }`}
          >
            <Radio className={`w-3.5 h-3.5 ${autoRefresh ? 'text-emerald-400 animate-pulse' : 'text-prevu-text-muted'}`} />
            <span>{autoRefresh ? 'Live Auto-Sync (8s)' : 'Live Sync Paused'}</span>
          </button>

          <Button
            size="sm"
            variant="outline"
            onClick={refreshTraffic}
            disabled={isRefreshing}
            className="h-8 px-3 text-xs border-prevu-surface-light bg-prevu-surface text-prevu-text hover:text-white rounded-xl flex items-center gap-1.5"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-emerald-400' : ''}`} />
            <span>Refresh</span>
          </Button>
        </div>
      </div>

      {traffic?.isFallback && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-amber-200">
                {traffic?.dbWriteError
                  ? 'Supabase analytics write error detected'
                  : 'Analytics database tables are not initialized in Supabase'}
              </p>
              <p className="text-[11px] text-amber-200/80 mt-0.5">
                {traffic?.dbWriteError
                  ? `Database rejected telemetry write (${traffic.dbWriteError}). Re-run the analytics SQL migration to grant write access / disable RLS.`
                  : 'Live visitors, page views, and download tracking are running in per-instance fallback mode. Run the SQL migration in Supabase SQL Editor to enable cross-user live telemetry.'}
              </p>
            </div>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={copySqlMigration}
            className="h-8 px-3 text-xs border-amber-500/40 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20 rounded-xl flex items-center gap-1.5 shrink-0 self-start sm:self-auto"
          >
            {copiedSql ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedSql ? 'Copied SQL!' : 'Copy Analytics SQL'}</span>
          </Button>
        </div>
      )}

      {/* ============================================================ */}
      {/* 1. HERO METRICS: LIVE VIEWERS & TODAY'S TRAFFIC */}
      {/* ============================================================ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Live View Count Card */}
        <div className="relative overflow-hidden p-5 rounded-2xl bg-gradient-to-br from-emerald-950/30 via-prevu-surface to-prevu-surface border border-emerald-500/30 shadow-xl shadow-emerald-950/20">
          <div className="flex items-center justify-between text-xs text-emerald-400/80 mb-2">
            <span className="font-bold uppercase tracking-wider text-[10px] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
              Live Online Right Now
            </span>
            <Activity className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold font-mono text-emerald-400 mt-1 flex items-baseline gap-2">
            <span>{traffic?.liveVisitorsCount ?? 0}</span>
            <span className="text-xs font-sans font-semibold text-emerald-400/70">
              {traffic?.liveVisitorsCount === 1 ? 'visitor active' : 'visitors active'}
            </span>
          </div>
          <p className="text-[11px] text-prevu-text-muted mt-2">
            Active within the last 2 minutes across public pages.
          </p>
          <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
        </div>

        {/* Today's Total Page Views */}
        <div className="p-5 rounded-2xl bg-prevu-surface border border-prevu-surface-light shadow-xl">
          <div className="flex items-center justify-between text-xs text-prevu-text-muted mb-2">
            <span className="font-semibold uppercase tracking-wider text-[10px]">Today&apos;s Total Views</span>
            <Eye className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold font-mono text-prevu-text mt-1 flex items-baseline gap-2">
            <span>{traffic?.todayTotalViews ?? 0}</span>
            <span className="text-xs font-sans font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
              Today
            </span>
          </div>
          <p className="text-[11px] text-prevu-text-muted mt-2">
            Total website screen views since 00:00 midnight.
          </p>
        </div>

        {/* Today's Unique Visitors */}
        <div className="p-5 rounded-2xl bg-prevu-surface border border-prevu-surface-light shadow-xl">
          <div className="flex items-center justify-between text-xs text-prevu-text-muted mb-2">
            <span className="font-semibold uppercase tracking-wider text-[10px]">Unique Visitors Today</span>
            <Users className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold font-mono text-prevu-text mt-1 flex items-baseline gap-2">
            <span>{traffic?.todayUniqueVisitors ?? 0}</span>
            <span className="text-xs font-sans font-bold px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300">
              Students
            </span>
          </div>
          <p className="text-[11px] text-prevu-text-muted mt-2">
            Distinct devices & visitor sessions today.
          </p>
        </div>

        {/* Avg Views per Visitor */}
        <div className="p-5 rounded-2xl bg-prevu-surface border border-prevu-surface-light shadow-xl">
          <div className="flex items-center justify-between text-xs text-prevu-text-muted mb-2">
            <span className="font-semibold uppercase tracking-wider text-[10px]">Engagement Rate</span>
            <Flame className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold font-mono text-prevu-text mt-1 flex items-baseline gap-2">
            <span>{traffic?.avgViewsPerVisitor ?? 0}</span>
            <span className="text-xs font-sans text-prevu-text-muted">pages / visitor</span>
          </div>
          <p className="text-[11px] text-prevu-text-muted mt-2">
            Average papers & pages viewed per visiting student.
          </p>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 2. DAILY TRAFFIC HISTOGRAM (HOW MANY PEOPLE WATCH IN A DAY) */}
      {/* ============================================================ */}
      <div className="p-6 rounded-2xl bg-prevu-surface/90 border border-prevu-surface-light shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-prevu-text">Daily Visitor Traffic (Past 7 Days)</h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                Daily Breakdown
              </span>
            </div>
            <p className="text-xs text-prevu-text-muted mt-0.5">
              Day-by-day comparison of total page views and unique visitors watching your platform.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-md bg-gradient-to-tr from-emerald-600 to-teal-500" />
              <span className="text-prevu-text-muted">Total Views</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-md bg-cyan-400" />
              <span className="text-prevu-text-muted">Unique Visitors</span>
            </div>
          </div>
        </div>

        {/* Bar Chart Representation */}
        <div className="pt-4">
          <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-56 border-b border-prevu-surface-light/60 pb-3">
            {traffic?.dailyHistory?.map((day, idx) => {
              const isToday = idx === (traffic.dailyHistory.length - 1)
              const viewsHeightPercent = Math.max(Math.round((day.views / maxDailyViews) * 100), 8)
              const visitorsHeightPercent = Math.max(Math.round((day.uniqueVisitors / maxDailyViews) * 100), 6)

              return (
                <div key={day.date} className="flex flex-col items-center h-full justify-end group">
                  {/* Tooltip / Counter on top */}
                  <div className="opacity-80 group-hover:opacity-100 transition-opacity text-center mb-2">
                    <span className="text-xs font-mono font-extrabold text-prevu-text block">
                      {day.views}
                    </span>
                    <span className="text-[10px] font-mono text-cyan-400 block sm:hidden">
                      {day.uniqueVisitors}u
                    </span>
                    <span className="text-[10px] font-mono text-cyan-400 hidden sm:block">
                      {day.uniqueVisitors} uniq
                    </span>
                  </div>

                  {/* Dual Bar Container */}
                  <div className="w-full max-w-[48px] flex items-end justify-center gap-1 h-36 bg-prevu-bg/50 rounded-xl p-1 border border-prevu-surface-light/30">
                    {/* Total Views Bar */}
                    <div
                      className={`w-1/2 rounded-lg transition-all duration-500 ${isToday
                          ? 'bg-gradient-to-t from-emerald-600 via-teal-500 to-emerald-400 shadow-lg shadow-emerald-600/30'
                          : 'bg-emerald-600/80 group-hover:bg-emerald-500'
                        }`}
                      style={{ height: `${viewsHeightPercent}%` }}
                      title={`${day.views} views`}
                    />
                    {/* Unique Visitors Bar */}
                    <div
                      className={`w-1/2 rounded-lg transition-all duration-500 ${isToday
                          ? 'bg-cyan-400 shadow-md shadow-cyan-400/30'
                          : 'bg-cyan-500/80 group-hover:bg-cyan-400'
                        }`}
                      style={{ height: `${visitorsHeightPercent}%` }}
                      title={`${day.uniqueVisitors} unique visitors`}
                    />
                  </div>

                  {/* Date Label */}
                  <div className="mt-3 text-center">
                    <span className={`text-[11px] font-mono block ${isToday ? 'font-bold text-emerald-300' : 'text-prevu-text-muted'}`}>
                      {day.label.split(',')[0]}
                    </span>
                    {isToday && (
                      <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider block">
                        Today
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 3. REAL-TIME ACTIVITY & TOP WATCHED PAGES */}
      {/* ============================================================ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Pages Watched Today */}
        <div className="p-5 rounded-2xl bg-prevu-surface/80 border border-prevu-surface-light shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-bold text-prevu-text">Top Watched Pages Today</h3>
            </div>
            <span className="text-[11px] font-mono text-prevu-text-muted">
              {traffic?.topPagesToday?.length || 0} routes tracked
            </span>
          </div>

          <div className="space-y-3 pt-2">
            {(!traffic?.topPagesToday || traffic.topPagesToday.length === 0) ? (
              <div className="py-8 text-center text-xs text-prevu-text-muted font-mono">
                No page views recorded yet today. Visit some pages to see real-time routes!
              </div>
            ) : (
              traffic.topPagesToday.map(page => (
                <div key={page.path} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-prevu-text font-mono truncate max-w-[280px]">
                      {page.path === '/' ? '/ (Home)' : page.path}
                    </span>
                    <div className="flex items-center gap-2 font-mono shrink-0">
                      <span className="text-prevu-text font-bold">{page.views} views</span>
                      <span className="text-prevu-text-muted text-[11px]">({page.percentage}%)</span>
                    </div>
                  </div>
                  <div className="h-2 w-full bg-prevu-bg rounded-full overflow-hidden border border-prevu-surface-light/40">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-600 to-teal-500 rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(page.percentage, 4)}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Live Active Sessions Stream */}
        <div className="p-5 rounded-2xl bg-prevu-surface/80 border border-prevu-surface-light shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-bold text-prevu-text">Current Active Sessions</h3>
            </div>
            <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {traffic?.activeSessions?.length || 0} active
            </span>
          </div>

          <div className="divide-y divide-prevu-surface-light/50 text-xs pt-1">
            {(!traffic?.activeSessions || traffic.activeSessions.length === 0) ? (
              <div className="py-8 text-center text-xs text-prevu-text-muted font-mono">
                No active visitors detected in the last 2 minutes. Open Prevu in another tab or device to test live presence!
              </div>
            ) : (
              traffic.activeSessions.map((session, idx) => (
                <div key={idx} className="py-2.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-prevu-bg border border-prevu-surface-light flex items-center justify-center text-prevu-text-muted shrink-0">
                      {session.deviceType === 'mobile' ? (
                        <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
                      ) : (
                        <Monitor className="w-3.5 h-3.5 text-emerald-400" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <span className="font-semibold text-prevu-text truncate block font-mono">
                        {session.lastPath}
                      </span>
                      <span className="text-[10px] font-mono text-prevu-text-muted">
                        ID: {session.visitorIdMasked} • {session.deviceType || 'desktop'}
                      </span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      {session.secondsAgo < 10 ? 'just now' : `${session.secondsAgo}s ago`}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 2.5 ALL USERS RECENT ACTIVITY — 7-DAY ROLLING HISTORY */}
      {/* ============================================================ */}
      <div className="p-6 rounded-2xl bg-prevu-surface/90 border border-prevu-surface-light shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-prevu-surface-light/60 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Users className="w-4 h-4" />
              </div>
              <h2 className="text-sm font-bold text-prevu-text">
                All Users Recent Activity
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                7-Day Rolling • Auto-Purged Daily
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
                <Database className="w-3 h-3" />
                {traffic?.analyticsBackend === 'turso' ? 'Turso DB' : 'Fallback Store'}
              </span>
            </div>
            <p className="text-xs text-prevu-text-muted mt-1">
              Inspect any day in the last 7 days. Older logs are automatically deleted day-by-day.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {([
              { id: 'all', label: 'All' },
              { id: 'view', label: 'Views' },
              { id: 'download', label: 'Downloads' },
              { id: 'cbt', label: 'CBT' }
            ] as const).map(tab => (
              <button
                key={tab.id}
                onClick={() => setActivityFilter(tab.id)}
                className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition-all border ${
                  activityFilter === tab.id
                    ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-200'
                    : 'bg-prevu-bg/60 border-prevu-surface-light text-prevu-text-muted hover:text-prevu-text'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 7-Day Day-by-Day Selector + Search Filter */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <Calendar className="w-3.5 h-3.5 text-prevu-text-muted shrink-0 mr-1" />
            <button
              onClick={() => handleSelectDay('ALL_7D')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap border transition-colors ${
                selectedDay === 'ALL_7D'
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-200'
                  : 'bg-prevu-bg/60 border-prevu-surface-light text-prevu-text-muted hover:text-prevu-text'
              }`}
            >
              All 7 Days
            </button>
            {(traffic?.availableDays || []).map(day => (
              <button
                key={day.dateKey}
                onClick={() => handleSelectDay(day.dateKey)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap border transition-colors flex items-center gap-1.5 ${
                  selectedDay === day.dateKey
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-200'
                    : 'bg-prevu-bg/60 border-prevu-surface-light text-prevu-text-muted hover:text-prevu-text'
                }`}
              >
                <span>{day.label}</span>
                <span className="text-[10px] font-mono opacity-75">({day.views})</span>
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-64">
            <Search className="w-3.5 h-3.5 text-prevu-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={activitySearch}
              onChange={e => setActivitySearch(e.target.value)}
              placeholder="Filter user, @handle, or query..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-prevu-bg/80 border border-prevu-surface-light text-xs text-prevu-text placeholder:text-prevu-text-muted/60 focus:outline-none focus:border-cyan-500/50"
            />
          </div>
        </div>

        <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
          {dayHistoryLoading ? (
            <div className="py-10 text-center text-xs text-prevu-text-muted bg-prevu-bg/40 rounded-xl border border-dashed border-prevu-surface-light">
              Loading activity history for {selectedDay}...
            </div>
          ) : recentUserActivity.length === 0 ? (
            <div className="py-10 text-center text-xs text-prevu-text-muted bg-prevu-bg/40 rounded-xl border border-dashed border-prevu-surface-light">
              No {activityFilter === 'all' ? 'recent user activity' : `${activityFilter} events`} recorded yet.
            </div>
          ) : (
            recentUserActivity.map(item => {
              const badgeStyles =
                item.type === 'download'
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                  : item.type === 'cbt'
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                  : item.type === 'bookmark'
                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                  : 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'

              const ActionIcon =
                item.type === 'download'
                  ? Download
                  : item.type === 'cbt'
                  ? Brain
                  : item.type === 'bookmark'
                  ? Bookmark
                  : Eye

              return (
                <Link
                  key={item.id}
                  href={item.path || '/'}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-prevu-bg/60 hover:bg-prevu-bg border border-prevu-surface-light/60 hover:border-prevu-surface-light transition-colors group text-xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${badgeStyles}`}>
                      <ActionIcon className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-prevu-text truncate">
                          {item.userName}
                        </span>
                        <span className="text-[10px] font-mono text-prevu-text-muted">
                          @{item.username}
                        </span>
                        <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold uppercase border ${badgeStyles}`}>
                          {item.type}
                        </span>
                      </div>
                      <p className="text-xs text-prevu-text/90 truncate mt-0.5">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-prevu-text-muted truncate">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    {item.deviceType && (
                      <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono text-prevu-text-muted">
                        {item.deviceType === 'mobile' ? (
                          <Smartphone className="w-3 h-3 text-cyan-400" />
                        ) : (
                          <Monitor className="w-3 h-3 text-emerald-400" />
                        )}
                      </span>
                    )}
                    <span className="text-[11px] font-mono text-prevu-text-muted whitespace-nowrap">
                      {formatTimeAgo(item.timestamp)}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-prevu-text-muted group-hover:text-prevu-text transition-colors" />
                  </div>
                </Link>
              )
            })
          )}
        </div>
      </div>

      {/* ============================================================ */}
      {/* 3. LIVE SEARCH QUERY TELEMETRY & MISSING PAPERS RADAR (#2) */}
      {/* ============================================================ */}
      <div className="p-6 rounded-2xl bg-prevu-surface/90 border border-prevu-surface-light shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-prevu-surface-light/60 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Search className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-prevu-text">Search Query Telemetry & Missing Papers Radar</h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Live Intelligence
              </span>
            </div>
            <p className="text-xs text-prevu-text-muted mt-1">
              Tracks what students are searching for in real-time. Immediately flags zero-result searches to alert you of papers that students need right now.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-3 py-1.5 rounded-xl bg-prevu-bg border border-prevu-surface-light text-xs font-mono">
              <span className="text-prevu-text-muted">Total Searches: </span>
              <strong className="text-white">{activeSearchRadar?.totalQueriesToday ?? 0}</strong>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs font-mono text-rose-300">
              <span>Zero-Results: </span>
              <strong>{activeSearchRadar?.zeroResultCount ?? 0}</strong>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Zero-Result Search Radar (Missing Papers) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5 font-mono">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                Missing Paper Radar (0 Results Found)
              </h4>
              <span className="text-[10px] font-mono text-prevu-text-muted">High Priority Uploads</span>
            </div>

            <div className="divide-y divide-prevu-surface-light/50 bg-prevu-bg/50 rounded-2xl border border-prevu-surface-light p-1">
              {(!activeSearchRadar?.topZeroResultQueries || activeSearchRadar.topZeroResultQueries.length === 0) ? (
                <div className="p-6 text-center text-xs text-prevu-text-muted">
                  No zero-result searches logged! All student queries matched papers.
                </div>
              ) : (
                activeSearchRadar.topZeroResultQueries.map((item, idx) => (
                  <div key={idx} className="p-3 flex items-center justify-between gap-3 hover:bg-prevu-surface/60 transition-colors rounded-xl">
                    <div className="min-w-0">
                      <span className="font-semibold text-xs text-white block truncate font-mono">
                        &ldquo;{item.query}&rdquo;
                      </span>
                      <div className="flex items-center gap-2 text-[10px] text-prevu-text-muted mt-0.5">
                        <span className="text-amber-400 font-bold">{item.attempts} student attempts</span>
                        <span>•</span>
                        <span>{item.lastSearched}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <Button size="sm" asChild className="h-7 px-2.5 text-[11px] font-bold bg-amber-500 hover:bg-amber-400 text-black">
                        <Link href={`/upload?subject_name=${encodeURIComponent(item.query)}`}>
                          <Plus className="w-3 h-3 mr-1" /> Upload
                        </Link>
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Popular Search Trends */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5 font-mono">
                <Search className="w-3.5 h-3.5 text-cyan-400" />
                Top Trending Exam Queries
              </h4>
              <span className="text-[10px] font-mono text-prevu-text-muted">Most In-Demand</span>
            </div>

            <div className="divide-y divide-prevu-surface-light/50 bg-prevu-bg/50 rounded-2xl border border-prevu-surface-light p-1">
              {(!activeSearchRadar?.popularQueries || activeSearchRadar.popularQueries.length === 0) ? (
                <div className="p-6 text-center text-xs text-prevu-text-muted">
                  No queries logged yet.
                </div>
              ) : (
                activeSearchRadar.popularQueries.map((item, idx) => (
                  <div key={idx} className="p-3 flex items-center justify-between gap-3 hover:bg-prevu-surface/60 transition-colors rounded-xl">
                    <div className="min-w-0">
                      <span className="font-semibold text-xs text-white block truncate font-mono">
                        {item.query}
                      </span>
                      <span className="text-[10px] text-prevu-text-muted mt-0.5 block">
                        Avg. {item.avgResults} matching papers found
                      </span>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                      {item.count} searches
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 4. DATABASE SYNC & SETUP HELPER */}
      {/* ============================================================ */}
      {traffic?.isFallback && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-prevu-surface to-prevu-surface border border-emerald-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase">
                Supabase SQL Setup
              </span>
              <span className="text-xs text-prevu-text-muted font-mono">Migration 00010</span>
            </div>
            <h4 className="text-sm font-bold text-prevu-text">
              Run SQL Migration to Permanently Store View Analytics in PostgreSQL
            </h4>
            <p className="text-xs text-prevu-text-muted max-w-2xl leading-relaxed">
              Live tracking is currently operating in server memory. To make daily visitor history persistent across server restarts, execute the provided migration script in your Supabase SQL Editor.
            </p>
          </div>

          <Button
            size="sm"
            onClick={copySqlMigration}
            className="shrink-0 h-9 px-4 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl shadow-md shadow-emerald-600/20 flex items-center gap-1.5"
          >
            {copiedSql ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-300" />
                <span>Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy SQL Script</span>
              </>
            )}
          </Button>
        </div>
      )}

      {/* ============================================================ */}
      {/* 5. CURRICULAR STATISTICS (PRESERVED) */}
      {/* ============================================================ */}
      <div className="border-t border-prevu-surface-light pt-8 space-y-6">
        <div>
          <h2 className="text-lg font-extrabold text-prevu-text">
            Curricular Repository Analytics
          </h2>
          <p className="text-xs text-prevu-text-muted">
            Question paper distribution by semester, exam types, and download volume.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            title="Total Published Papers"
            value={safeResources.length}
            icon={FileText}
            description="Verified repository items"
          />
          <StatCard
            title="Student Registrations"
            value={safeUsers.length}
            icon={Users}
            description="Total active accounts"
          />
          <StatCard
            title="CU Verified Students"
            value={safeUsers.filter(u => u.cu_verified).length}
            icon={TrendingUp}
            description="Institutional email verified"
          />
          <StatCard
            title="Curriculum Subjects"
            value={stats?.subjectsCount || 0}
            icon={BarChart3}
            description="Total CSE course catalog"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Semester Distribution Bar Graph */}
          <div className="p-5 rounded-2xl bg-prevu-surface/80 border border-prevu-surface-light shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-prevu-text">Question Papers by Semester</h3>
              <span className="text-[11px] font-mono text-prevu-text-muted">Sem 1 — 8</span>
            </div>

            <div className="space-y-2.5 pt-2">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => {
                const count = semesterBreakdown[sem] || 0
                const percentage = Math.round((count / maxSemCount) * 100)

                return (
                  <div key={sem} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-prevu-text font-mono">Semester {sem}</span>
                      <span className="text-prevu-text-muted font-mono">{count} papers</span>
                    </div>
                    <div className="h-2.5 w-full bg-prevu-bg rounded-full overflow-hidden border border-prevu-surface-light/50">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-600 to-teal-500 rounded-full transition-all duration-500"
                        style={{ width: `${Math.max(percentage, 2)}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Exam Format Distribution & Top Downloads */}
          <div className="p-5 rounded-2xl bg-prevu-surface/80 border border-prevu-surface-light shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-prevu-text">Exam Pattern Distribution</h3>
              <span className="text-[11px] font-mono text-prevu-text-muted">MST 1 / 2 & EST</span>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="p-4 rounded-xl bg-prevu-bg border border-prevu-surface-light text-center space-y-1">
                <div className="text-[10px] font-mono uppercase text-prevu-text-muted">MST 1</div>
                <div className="text-2xl font-bold font-mono text-emerald-400">{examTypeBreakdown.MST1 || 0}</div>
                <div className="text-[10px] text-prevu-text-muted">Mid Sem 1</div>
              </div>

              <div className="p-4 rounded-xl bg-prevu-bg border border-prevu-surface-light text-center space-y-1">
                <div className="text-[10px] font-mono uppercase text-prevu-text-muted">MST 2</div>
                <div className="text-2xl font-bold font-mono text-emerald-400">{examTypeBreakdown.MST2 || 0}</div>
                <div className="text-[10px] text-prevu-text-muted">Mid Sem 2</div>
              </div>

              <div className="p-4 rounded-xl bg-prevu-bg border border-prevu-surface-light text-center space-y-1">
                <div className="text-[10px] font-mono uppercase text-prevu-text-muted">EST</div>
                <div className="text-2xl font-bold font-mono text-emerald-400">{examTypeBreakdown.EST || 0}</div>
                <div className="text-[10px] text-prevu-text-muted">End Semester</div>
              </div>
            </div>

            {/* Full Downloaded List */}
            <div className="pt-3 border-t border-prevu-surface-light space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-bold text-prevu-text flex items-center gap-1.5">
                  <Download className="w-3.5 h-3.5 text-emerald-400" />
                  Most Downloaded Question Papers
                </div>
                <span className="text-[10px] font-mono text-prevu-text-muted">
                  All {topDownloaded.length} resources
                </span>
              </div>

              <div className="max-h-[420px] overflow-y-auto pr-1 divide-y divide-prevu-surface-light/50 text-xs">
                {topDownloaded.map((p, idx) => (
                  <div key={p.id} className="py-2 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-semibold text-prevu-text truncate block">
                        {idx + 1}. {p.subjects?.name || 'Untitled'}
                        {p.unit ? ` (${p.unit})` : ''}
                      </span>
                      <span className="text-[10px] font-mono text-emerald-400 truncate block">
                        {p.subjects?.code} • {p.exam_types?.name}
                        {p.original_filename ? ` • ${p.original_filename}` : ''}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-prevu-text-muted shrink-0">
                      {p.download_count || 0} downloads
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
