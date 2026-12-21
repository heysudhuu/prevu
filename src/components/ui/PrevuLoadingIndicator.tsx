type PrevuLoadingIndicatorProps = {
  label?: string
  className?: string
  compact?: boolean
}

export default function PrevuLoadingIndicator({
  label = 'Loading...',
  className = '',
  compact = false,
}: PrevuLoadingIndicatorProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex items-center ${compact ? 'gap-3' : 'flex-col gap-4'} ${className}`}
    >
      <div
        className={`relative flex shrink-0 items-center justify-center ${
          compact ? 'h-9 w-9' : 'h-16 w-16'
        }`}
      >
        <img
          src="/images/prevu-icon.svg"
          alt="PREVU logo"
          className="h-full w-full select-none drop-shadow-[0_0_18px_rgba(16,185,129,0.28)]"
          draggable={false}
        />
      </div>

      <div className={`flex ${compact ? 'items-center gap-2.5' : 'flex-col items-center gap-1.5'}`}>
        <span
          className={`font-black tracking-[0.06em] select-none leading-none ${
            compact ? 'text-base' : 'text-3xl'
          }`}
        >
          <span className="text-prevu-text">PRE</span>
          <span className="text-emerald-400">VU</span>
          <span className="text-emerald-400 animate-pulse">_</span>
        </span>
        <span className="flex items-center gap-1.5 text-xs font-medium text-prevu-text-muted">
          {label}
          <span aria-hidden="true" className="flex gap-0.5">
            <span className="h-1 w-1 animate-bounce rounded-full bg-emerald-400 [animation-delay:0ms]" />
            <span className="h-1 w-1 animate-bounce rounded-full bg-emerald-400 [animation-delay:120ms]" />
            <span className="h-1 w-1 animate-bounce rounded-full bg-emerald-400 [animation-delay:240ms]" />
          </span>
        </span>
      </div>
    </div>
  )
}
