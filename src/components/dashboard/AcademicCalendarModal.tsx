'use client'

import { useState, useEffect } from 'react'
import { Calendar, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import AcademicCalendarWidget from './AcademicCalendarWidget'

export default function AcademicCalendarModal({ semester = 1, compact = false }: { semester?: number; compact?: boolean }) {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  return (
    <>
      {compact ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="w-full h-8.5 flex items-center justify-between px-2.5 rounded-lg hover:bg-white/[0.035] text-[13px] text-zinc-300 hover:text-white transition-colors cursor-pointer group"
        >
          <span className="flex items-center gap-2.5">
            <Calendar className="w-4 h-4 text-zinc-500 group-hover:text-emerald-400 transition-colors" strokeWidth={1.6} />
            <span>Academic Calendar</span>
          </span>
          <span className="text-[10px] font-mono tabular-nums text-zinc-500">26-27</span>
        </button>
      ) : (
        <Button
          type="button"
          onClick={() => setIsOpen(true)}
          className="h-9 px-3.5 rounded-lg bg-[#0d1210] hover:bg-white/[0.05] border border-white/[0.09] hover:border-emerald-500/35 text-xs font-medium text-zinc-200 flex items-center gap-2 transition-colors"
        >
          <Calendar className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.6} />
          <span>Academic Calendar (2026-27)</span>
        </Button>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto scrollbar-thin rounded-3xl border border-prevu-surface-light bg-prevu-bg shadow-2xl p-6 space-y-4"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-prevu-surface-light/80 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 flex items-center justify-center">
                    <Calendar className="w-4 h-4" strokeWidth={1.6} />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-prevu-text">Official Chandigarh University Academic Calendar</h2>
                    <p className="text-xs text-prevu-text-muted">Session 2026-27 [Version: 1.3] • Odd Semester (Jul-Dec 2026)</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close modal"
                  className="p-2 rounded-xl text-prevu-text-muted hover:text-prevu-text hover:bg-prevu-surface border border-prevu-surface-light transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Render Academic Calendar Inside Modal */}
              <div className="pt-2">
                <AcademicCalendarWidget semester={semester} />
              </div>

              {/* Modal Footer */}
              <div className="pt-3 border-t border-prevu-surface-light/60 flex justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="border-prevu-surface-light text-xs"
                >
                  Close Calendar
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
