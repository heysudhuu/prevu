import React from 'react'
import { LucideIcon } from 'lucide-react'
import DecryptedText from '@/components/ui/kinetic/DecryptedText'

interface AdminPageHeaderProps {
  badge?: string
  title: string
  description?: string
  count?: number | string
  countLabel?: string
  icon?: LucideIcon
  actions?: React.ReactNode
}

export function AdminPageHeader({
  badge,
  title,
  description,
  count,
  countLabel,
  icon: Icon,
  actions
}: AdminPageHeaderProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#0b0f14]/90 border border-white/[0.08] p-5 sm:p-6 shadow-xl">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-emerald-500/[0.08] via-transparent to-emerald-950/[0.15]" />
      <div
        aria-hidden="true"
        className="motion-safe:animate-gold-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-emerald-400/[0.05] to-transparent"
      />
      <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-emerald-500/15 blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/55 to-transparent" />
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          {(badge || count !== undefined) && (
            <div className="flex flex-wrap items-center gap-2">
              {badge && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  {Icon && <Icon className="w-3 h-3" />}
                  <DecryptedText text={badge} speed={28} stepSize={0.6} />
                </span>
              )}
              {count !== undefined && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-prevu-bg/80 text-prevu-text-muted border border-prevu-surface-light">
                  {count} {countLabel || 'items'}
                </span>
              )}
            </div>
          )}

          <h1 className="text-xl sm:text-2xl font-extrabold text-prevu-text tracking-tight">
            {title}
          </h1>

          {description && (
            <p className="text-xs sm:text-sm text-prevu-text-muted max-w-2xl leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {actions && (
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {actions}
          </div>
        )}
      </div>
    </div>
  )
}
