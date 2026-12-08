import React from 'react'
import { LucideIcon } from 'lucide-react'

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
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-950/35 via-prevu-surface/90 to-prevu-surface/90 border border-prevu-surface-light p-5 sm:p-6 shadow-lg">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          {(badge || count !== undefined) && (
            <div className="flex flex-wrap items-center gap-2">
              {badge && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-purple-500/15 text-purple-300 border border-purple-500/30">
                  {Icon && <Icon className="w-3 h-3" />}
                  {badge}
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
