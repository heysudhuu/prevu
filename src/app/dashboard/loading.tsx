import PrevuLoadingIndicator from '@/components/ui/PrevuLoadingIndicator'
import Ribbons from '@/components/animations/Ribbons'

export default function DashboardLoading() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-zinc-100">
      {/* Subtle Emerald Ribbons Loader */}
      <div className="pointer-events-none fixed inset-0 z-0 opacity-35">
        <Ribbons
          colors={['#064e3b', '#10b981', '#34d399']}
          shape="lens"
          thickness={18}
          pointCount={28}
          spread={14}
          softness={6}
          opacity={0.65}
          fade
          autoAnimate
        />
      </div>

      {/* Top Emerald Atmospheric Fade */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(16,185,129,0.12),transparent_75%)] z-0" />

      <div className="relative z-10">
        {/* Header Bar Skeleton */}
        <div className="h-14 border-b border-white/[0.07] bg-black/80 backdrop-blur-xl flex items-center px-4">
          <PrevuLoadingIndicator compact label="Loading workspace" className="py-0" />
        </div>

        <main className="container mx-auto px-4 py-6 max-w-7xl space-y-6">
          {/* Hero Card Skeleton */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#060908]/90 p-5 sm:p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-emerald-500/10 border border-emerald-500/20 animate-pulse" />
                <div className="space-y-2">
                  <div className="h-6 w-44 rounded-lg bg-white/[0.07] animate-pulse" />
                  <div className="h-3.5 w-60 rounded bg-white/[0.04] animate-pulse" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-9 w-28 rounded-lg bg-emerald-500/20 animate-pulse" />
                <div className="h-9 w-28 rounded-lg bg-white/[0.06] animate-pulse" />
              </div>
            </div>

            {/* 5-Column Stat Ledger Skeleton */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 rounded-xl border border-white/[0.06] bg-black/50 divide-y sm:divide-y-0 lg:divide-x divide-white/[0.05]">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="px-4 py-3.5 space-y-2">
                  <div className="h-3 w-20 rounded bg-white/[0.05] animate-pulse" />
                  <div className="h-7 w-12 rounded bg-white/[0.08] animate-pulse" />
                  <div className="h-2.5 w-24 rounded bg-white/[0.04] animate-pulse" />
                </div>
              ))}
            </div>
          </div>

          {/* Two-Column Workspace Skeleton */}
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            {/* Sidebar Rail Skeleton */}
            <div className="hidden lg:flex flex-col gap-4 w-[256px] xl:w-[268px] shrink-0">
              <div className="h-56 rounded-xl border border-white/[0.07] bg-[#060908]/90 animate-pulse" />
              <div className="h-44 rounded-xl border border-white/[0.07] bg-[#060908]/90 animate-pulse" />
              <div className="h-60 rounded-xl border border-white/[0.07] bg-[#060908]/90 animate-pulse" />
            </div>

            {/* Main Content Skeleton */}
            <div className="flex-1 min-w-0 w-full space-y-5">
              <div className="h-24 rounded-xl border border-white/[0.07] bg-[#060908]/90 animate-pulse" />
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    className="h-72 rounded-xl border border-white/[0.07] bg-[#060908]/90 p-3 space-y-3 animate-pulse"
                    style={{ animationDelay: `${i * 75}ms` }}
                  >
                    <div className="flex justify-between">
                      <div className="h-5 w-14 rounded bg-emerald-500/15" />
                      <div className="h-5 w-16 rounded bg-white/[0.05]" />
                    </div>
                    <div className="aspect-video w-full rounded-lg bg-white/[0.04]" />
                    <div className="h-4 w-3/4 rounded bg-white/[0.07]" />
                    <div className="h-3 w-1/2 rounded bg-white/[0.04]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
