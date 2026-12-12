'use client'

import { useEffect, useMemo, useState } from 'react'
import ExamCountdownTicker from '@/components/exam/ExamCountdownTicker'
import { getUpcomingCuEvents } from '@/lib/cu-academic-calendar'

export default function LiveExamRadarRibbon() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const upcomingTwo = useMemo(() => {
    if (!mounted) return getUpcomingCuEvents(new Date('2026-12-12T00:00:00+05:30').getTime(), 2)
    return getUpcomingCuEvents(Date.now(), 2)
  }, [mounted])

  // Duplicate the 2 upcoming events for a seamless continuous headline marquee
  const marqueeItems = useMemo(() => [...upcomingTwo, ...upcomingTwo], [upcomingTwo])

  return (
    <div className="relative z-[60] bg-[#0d0507] border-b border-red-900/50 px-3 sm:px-4 py-1 text-xs select-none">
      <style jsx>{`
        @keyframes prevuHeadlineMarquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .prevu-headline-track {
          display: flex;
          align-items: center;
          gap: 2rem;
          width: max-content;
          white-space: nowrap;
          will-change: transform;
          animation: prevuHeadlineMarquee 22s linear infinite;
        }
        .prevu-headline-wrap:hover .prevu-headline-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .prevu-headline-track {
            animation: none;
          }
        }
      `}</style>

      <div className="container mx-auto max-w-7xl 2xl:max-w-[1720px] flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-red-950/80 border border-red-800/60 shrink-0">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse shrink-0" />
            <span className="font-mono text-red-400 font-bold text-[10px] uppercase tracking-wider">
              CU Radar
            </span>
          </span>

          {/* GPU-Composited Moving Headline Ticker of Upcoming 2 Events */}
          <div className="prevu-headline-wrap relative flex-1 min-w-0 overflow-hidden h-5 flex items-center">
            <div className="prevu-headline-track">
              {marqueeItems.map((ev, idx) => {
                const isNext = idx % upcomingTwo.length === 0
                return (
                  <div key={`${ev.id}-${idx}`} className="inline-flex items-center gap-2 shrink-0">
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider bg-red-950/90 text-red-400 border border-red-800/60">
                      {isNext ? 'NEXT' : 'UPCOMING'}
                    </span>
                    <span className="text-[#dc2626] font-bold text-[11px] sm:text-xs tracking-wide uppercase">
                      {ev.title}
                    </span>
                    <span className="text-[10px] font-mono font-semibold text-red-300 bg-red-950/60 border border-red-900/60 px-1.5 py-0.5 rounded">
                      {ev.dateRangeLabel}
                    </span>
                    <span className="text-red-800 font-mono text-xs ml-2">///</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="shrink-0 flex items-center gap-2">
          <ExamCountdownTicker />
        </div>
      </div>
    </div>
  )
}
