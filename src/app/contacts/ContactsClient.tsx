'use client'

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  Mail,
  Phone,
  Copy,
  Check,
  Search,
  ArrowLeft,
  ShieldAlert,
  Building2,
  GraduationCap,
  Wallet,
  HeadphonesIcon,
  FileCheck2,
  Lock,
  ExternalLink,
  X,
} from 'lucide-react'
import {
  CU_CONTACTS,
  CU_CONTACT_CATEGORIES,
  ContactCategory,
} from '@/lib/data/cuContacts'

const CATEGORY_META: Record<
  ContactCategory,
  { icon: React.ReactNode; badgeClass: string; borderClass: string }
> = {
  cumail: {
    icon: <Lock className="w-4 h-4 text-emerald-400" />,
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    borderClass: 'hover:border-emerald-500/40',
  },
  cse: {
    icon: <GraduationCap className="w-4 h-4 text-cyan-400" />,
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    borderClass: 'hover:border-cyan-500/40',
  },
  exams: {
    icon: <FileCheck2 className="w-4 h-4 text-amber-400" />,
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    borderClass: 'hover:border-amber-500/40',
  },
  fees: {
    icon: <Wallet className="w-4 h-4 text-emerald-400" />,
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    borderClass: 'hover:border-emerald-500/40',
  },
  support: {
    icon: <HeadphonesIcon className="w-4 h-4 text-sky-400" />,
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    borderClass: 'hover:border-sky-500/40',
  },
  authorities: {
    icon: <Building2 className="w-4 h-4 text-rose-400" />,
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    borderClass: 'hover:border-rose-500/40',
  },
}

const SECTION_TITLES: Record<ContactCategory, { title: string; subtitle: string }> = {
  cumail: {
    title: 'CU Mail Login Issues',
    subtitle: 'Password resets, account lockouts, and login recovery',
  },
  cse: {
    title: 'Academic Contacts — CSE Department',
    subtitle: 'Year-wise HOD and Associate Dean contacts',
  },
  exams: {
    title: 'Examination Queries',
    subtitle: 'Exam conduct, feedback, Controller & Dean Examination',
  },
  fees: {
    title: 'Accounts & Fees',
    subtitle: 'General fee queries and accounts office contacts',
  },
  support: {
    title: 'Student Help & Support',
    subtitle: 'DSW, Student Care, and toll-free campus helpline',
  },
  authorities: {
    title: 'University Higher Authorities',
    subtitle: 'Official escalation contacts for urgent matters',
  },
}

export default function ContactsClient() {
  const [category, setCategory] = useState<'all' | ContactCategory>('all')
  const [search, setSearch] = useState('')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedId(id)
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800)
    } catch {
      // Fallback ignored
    }
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return CU_CONTACTS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false
      if (!q) return true
      return (
        item.role.toLowerCase().includes(q) ||
        item.value.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        (item.group || '').toLowerCase().includes(q) ||
        (item.note || '').toLowerCase().includes(q)
      )
    })
  }, [category, search])

  const grouped = useMemo(() => {
    const order: ContactCategory[] = [
      'cumail',
      'cse',
      'exams',
      'fees',
      'support',
      'authorities',
    ]
    return order
      .map((cat) => ({
        category: cat,
        items: filtered.filter((i) => i.category === cat),
      }))
      .filter((g) => g.items.length > 0)
  }, [filtered])

  return (
    <main className="flex-1 container mx-auto px-4 max-w-6xl py-8 space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-prevu-text-muted hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Dashboard</span>
        </Link>

        <a
          href="tel:18002571800"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 hover:bg-emerald-500/25 transition-colors"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Toll-Free: 1800-257-1800</span>
        </a>
      </div>

      {/* Hero */}
      <section className="p-6 sm:p-8 rounded-3xl bg-prevu-surface/85 border border-prevu-surface-light backdrop-blur-xl shadow-xl space-y-3">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
          Vital Student Directory • CU
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Important Email IDs &amp; Contacts
        </h1>
        <p className="text-sm text-prevu-text-muted max-w-2xl leading-relaxed">
          Quick official contacts for Chandigarh University students — CU Mail login issues,
          CSE Department HODs &amp; Associate Deans, fees, exams, student welfare, and escalations.
        </p>

        {/* Search & Filters */}
        <div className="pt-3 space-y-3">
          <div className="relative max-w-xl">
            <Search className="w-4 h-4 text-prevu-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder='Search "hod", "exam", "fees", "password", or email...'
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-prevu-bg border border-prevu-surface-light focus:border-emerald-500/60 focus:outline-none text-sm text-white placeholder:text-prevu-text-muted/70"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-prevu-text-muted hover:text-white cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {CU_CONTACT_CATEGORIES.map((cat) => {
              const active = category === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-emerald-600 text-white border-emerald-500'
                      : 'bg-prevu-bg/70 text-prevu-text-muted border-prevu-surface-light hover:text-white hover:border-emerald-500/40'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Grouped Contact Cards */}
      {grouped.length === 0 ? (
        <div className="p-10 rounded-2xl bg-prevu-surface/70 border border-prevu-surface-light text-center space-y-2">
          <p className="text-sm font-bold text-white">No contacts matched &ldquo;{search}&rdquo;</p>
          <p className="text-xs text-prevu-text-muted">Try clearing your search or switching category.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {grouped.map((group) => {
            const meta = CATEGORY_META[group.category]
            const heading = SECTION_TITLES[group.category]
            return (
              <section key={group.category} className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-prevu-surface border border-prevu-surface-light flex items-center justify-center shrink-0">
                    {meta.icon}
                  </div>
                  <div>
                    <h2 className="text-sm sm:text-base font-bold text-white">
                      {heading.title}
                    </h2>
                    <p className="text-[11px] text-prevu-text-muted">{heading.subtitle}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {group.items.map((item) => {
                    const isCopied = copiedId === item.id
                    const href =
                      item.type === 'phone'
                        ? `tel:${item.value.replace(/[^0-9+]/g, '')}`
                        : `mailto:${item.value}`
                    return (
                      <div
                        key={item.id}
                        className={`p-4 rounded-2xl bg-prevu-surface/85 border border-prevu-surface-light ${meta.borderClass} transition-all flex flex-col justify-between gap-3`}
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className="text-sm font-bold text-white">{item.role}</span>
                            {item.group && (
                              <span
                                className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${meta.badgeClass}`}
                              >
                                {item.group}
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-mono text-emerald-300 break-all">
                            {item.value}
                          </p>
                          {item.note && (
                            <p className="text-[11px] text-prevu-text-muted">{item.note}</p>
                          )}
                        </div>

                        <div className="flex items-center gap-2 pt-2 border-t border-prevu-surface-light/60">
                          <button
                            type="button"
                            onClick={() => handleCopy(item.id, item.value)}
                            className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                              isCopied
                                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                : 'bg-prevu-bg/80 text-white border-prevu-surface-light hover:border-emerald-500/40'
                            }`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>

                          <a
                            href={href}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                          >
                            {item.type === 'phone' ? (
                              <>
                                <Phone className="w-3.5 h-3.5" />
                                <span>Call</span>
                              </>
                            ) : (
                              <>
                                <Mail className="w-3.5 h-3.5" />
                                <span>Email</span>
                                <ExternalLink className="w-3 h-3 opacity-80" />
                              </>
                            )}
                          </a>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>
            )
          })}
        </div>
      )}

      {/* Disclaimer */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
        <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <p className="text-xs text-amber-200/90 leading-relaxed">
          <strong>Note:</strong> Always verify the latest official contact email IDs and department
          assignments on CUIMS before sending sensitive academic or fee documents.
        </p>
      </div>
    </main>
  )
}
