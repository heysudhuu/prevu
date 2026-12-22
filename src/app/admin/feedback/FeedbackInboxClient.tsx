'use client'

import React, { useMemo, useState } from 'react'
import {
  Bug,
  Lightbulb,
  MessageSquare,
  CheckCircle2,
  Eye,
  Trash2,
  Mail,
  ExternalLink,
  Search,
  Inbox,
  Download,
} from 'lucide-react'
import { AdminPageHeader } from '@/components/admin/ui/AdminPageHeader'
import { exportRowsToCsv } from '@/lib/admin/exportCsv'
import {
  AdminSuggestionItem,
  updateFeedbackStatus,
  deleteFeedbackItem,
} from './actions'

function parseMessageAndMeta(raw: string): { body: string; pageUrl?: string; viewport?: string } {
  const parts = raw.split('\n\n---\n')
  if (parts.length < 2) return { body: raw }
  const body = parts[0]
  const metaLine = parts.slice(1).join(' ')
  const pageMatch = metaLine.match(/Page:\s*([^\s•]+)/)
  const vpMatch = metaLine.match(/Viewport:\s*([^\s•]+)/)
  return {
    body,
    pageUrl: pageMatch?.[1],
    viewport: vpMatch?.[1],
  }
}

export default function FeedbackInboxClient({
  initialItems,
}: {
  initialItems: AdminSuggestionItem[]
}) {
  const [items, setItems] = useState<AdminSuggestionItem[]>(initialItems)
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'bug' | 'idea' | 'other'>('all')
  const [statusFilter, setStatusFilter] = useState<'all' | 'new' | 'reviewed' | 'resolved'>('all')
  const [search, setSearch] = useState('')
  const [busyId, setBusyId] = useState<string | null>(null)

  const newCount = items.filter((i) => (i.status || 'new') === 'new').length
  const bugCount = items.filter((i) => (i.category || '').toLowerCase() === 'bug').length
  const ideaCount = items.filter((i) => (i.category || '').toLowerCase() === 'idea').length

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return items.filter((item) => {
      const cat = (item.category || 'other').toLowerCase()
      const st = (item.status || 'new').toLowerCase()
      if (categoryFilter !== 'all' && cat !== categoryFilter) return false
      if (statusFilter !== 'all' && st !== statusFilter) return false
      if (!q) return true
      return (
        item.message.toLowerCase().includes(q) ||
        (item.title || '').toLowerCase().includes(q) ||
        (item.name || '').toLowerCase().includes(q) ||
        (item.email || '').toLowerCase().includes(q)
      )
    })
  }, [items, categoryFilter, statusFilter, search])

  const handleStatus = async (id: string, status: 'new' | 'reviewed' | 'resolved') => {
    setBusyId(id)
    const res = await updateFeedbackStatus(id, status)
    if (res.success) {
      setItems((prev) => prev.map((it) => (it.id === id ? { ...it, status } : it)))
    }
    setBusyId(null)
  }

  const handleDelete = async (id: string) => {
    setBusyId(id)
    const res = await deleteFeedbackItem(id)
    if (res.success) {
      setItems((prev) => prev.filter((it) => it.id !== id))
    }
    setBusyId(null)
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        badge="Inbox"
        title="Feedback Inbox"
        description="Messages, bug reports, and ideas sent from the floating Send feedback widget."
        count={filtered.length}
        countLabel="shown"
        actions={
          <button
            type="button"
            disabled={filtered.length === 0}
            onClick={() =>
              exportRowsToCsv(
                `prevu-feedback-${new Date().toISOString().slice(0, 10)}.csv`,
                [
                  { key: 'created_at', label: 'Date' },
                  { key: 'category', label: 'Category' },
                  { key: 'status', label: 'Status' },
                  { key: 'name', label: 'Name' },
                  { key: 'email', label: 'Email' },
                  { key: 'title', label: 'Title' },
                  { key: 'message', label: 'Message' },
                ],
                filtered as unknown as Record<string, unknown>[]
              )
            }
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-black/50 border border-white/[0.1] hover:border-emerald-500/45 text-xs font-semibold text-zinc-200 hover:text-emerald-300 disabled:opacity-40 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        }
      />

      {/* Quick KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-prevu-surface/85 border border-prevu-surface-light">
          <p className="text-[11px] font-mono text-prevu-text-muted uppercase">Total Messages</p>
          <p className="text-2xl font-extrabold text-white mt-1">{items.length}</p>
        </div>
        <div className="p-4 rounded-2xl bg-prevu-surface/85 border border-emerald-500/30">
          <p className="text-[11px] font-mono text-emerald-400 uppercase">New / Unread</p>
          <p className="text-2xl font-extrabold text-emerald-300 mt-1">{newCount}</p>
        </div>
        <div className="p-4 rounded-2xl bg-prevu-surface/85 border border-rose-500/30">
          <p className="text-[11px] font-mono text-rose-400 uppercase">Bugs</p>
          <p className="text-2xl font-extrabold text-rose-300 mt-1">{bugCount}</p>
        </div>
        <div className="p-4 rounded-2xl bg-prevu-surface/85 border border-amber-500/30">
          <p className="text-[11px] font-mono text-amber-400 uppercase">Ideas</p>
          <p className="text-2xl font-extrabold text-amber-300 mt-1">{ideaCount}</p>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 flex-wrap">
          {(['all', 'bug', 'idea', 'other'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold border transition-colors cursor-pointer capitalize ${
                categoryFilter === cat
                  ? 'bg-emerald-600 text-white border-emerald-500'
                  : 'bg-prevu-surface text-prevu-text-muted border-prevu-surface-light hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
          <span className="w-px h-5 bg-prevu-surface-light mx-1 hidden sm:block" />
          {(['all', 'new', 'reviewed', 'resolved'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-2.5 py-1.5 rounded-full text-[11px] font-mono font-semibold border transition-colors cursor-pointer capitalize ${
                statusFilter === st
                  ? 'bg-prevu-accent/25 text-white border-prevu-accent'
                  : 'bg-prevu-bg text-prevu-text-muted border-prevu-surface-light hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="relative sm:w-64">
          <Search className="w-3.5 h-3.5 text-prevu-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search feedback..."
            className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-prevu-surface border border-prevu-surface-light text-xs text-white placeholder:text-prevu-text-muted focus:outline-none focus:border-emerald-500/50"
          />
        </div>
      </div>

      {/* Messages List */}
      {filtered.length === 0 ? (
        <div className="p-12 rounded-2xl bg-prevu-surface/70 border border-prevu-surface-light text-center space-y-2">
          <Inbox className="w-8 h-8 text-prevu-text-muted mx-auto" />
          <p className="text-sm font-bold text-white">No feedback messages found</p>
          <p className="text-xs text-prevu-text-muted">
            Messages sent through the right-edge Send feedback widget will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const cat = (item.category || 'other').toLowerCase()
            const st = (item.status || 'new').toLowerCase()
            const parsed = parseMessageAndMeta(item.message)
            const isBusy = busyId === item.id

            return (
              <div
                key={item.id}
                className={`p-4 sm:p-5 rounded-2xl bg-prevu-surface/85 border transition-colors space-y-3 ${
                  st === 'new'
                    ? 'border-emerald-500/40'
                    : 'border-prevu-surface-light'
                }`}
              >
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase border ${
                        cat === 'bug'
                          ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                          : cat === 'idea'
                            ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                            : 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
                      }`}
                    >
                      {cat === 'bug' ? (
                        <Bug className="w-3 h-3" />
                      ) : cat === 'idea' ? (
                        <Lightbulb className="w-3 h-3" />
                      ) : (
                        <MessageSquare className="w-3 h-3" />
                      )}
                      {cat}
                    </span>

                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase border ${
                        st === 'new'
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                          : st === 'resolved'
                            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                            : 'bg-zinc-500/15 text-zinc-300 border-zinc-500/30'
                      }`}
                    >
                      {st}
                    </span>

                    <span className="text-xs font-semibold text-white">
                      {item.name || 'Anonymous Student'}
                    </span>

                    {item.email && (
                      <a
                        href={`mailto:${item.email}`}
                        className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 hover:underline"
                      >
                        <Mail className="w-3 h-3" />
                        {item.email}
                      </a>
                    )}
                  </div>

                  <span className="text-[11px] font-mono text-prevu-text-muted">
                    {new Date(item.created_at).toLocaleString()}
                  </span>
                </div>

                <p className="text-sm text-white/95 whitespace-pre-wrap leading-relaxed">
                  {parsed.body}
                </p>

                <div className="pt-2.5 border-t border-prevu-surface-light/60 flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-3 text-[11px] font-mono text-prevu-text-muted min-w-0">
                    {parsed.pageUrl && (
                      <a
                        href={parsed.pageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-cyan-400 hover:underline truncate max-w-xs"
                      >
                        <ExternalLink className="w-3 h-3 shrink-0" />
                        <span className="truncate">{parsed.pageUrl}</span>
                      </a>
                    )}
                    {parsed.viewport && <span>Viewport: {parsed.viewport}</span>}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {st === 'new' && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleStatus(item.id, 'reviewed')}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-prevu-bg hover:bg-prevu-surface-light text-white border border-prevu-surface-light cursor-pointer disabled:opacity-50"
                      >
                        <Eye className="w-3 h-3" />
                        Mark Read
                      </button>
                    )}
                    {st !== 'resolved' && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleStatus(item.id, 'resolved')}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-600/20 hover:bg-emerald-600/35 text-emerald-300 border border-emerald-500/35 cursor-pointer disabled:opacity-50"
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        Resolve
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleDelete(item.id)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold bg-rose-500/10 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 cursor-pointer disabled:opacity-50"
                      aria-label="Delete feedback"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
