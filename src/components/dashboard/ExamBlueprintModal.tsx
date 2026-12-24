'use client'

import { useState, useEffect } from 'react'
import { FileSpreadsheet, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import ExamBlueprintWidget from './ExamBlueprintWidget'

export default function ExamBlueprintModal({ semester = 1, compact = false }: { semester?: number; compact?: boolean }) {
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
            <FileSpreadsheet className="w-4 h-4 text-zinc-500 group-hover:text-emerald-400 transition-colors" strokeWidth={1.6} />
            <span>Paper Blueprints</span>
          </span>
          <span className="text-[10px] font-mono text-zinc-500">MST/EST</span>
        </button>
      ) : (
        <Button
          type="button"
          onClick={() => setIsOpen(true)}
          className="h-9 px-3.5 rounded-lg bg-[#0d1210] hover:bg-white/[0.05] border border-white/[0.09] hover:border-emerald-500/35 text-xs font-medium text-zinc-200 flex items-center gap-2 transition-colors"
        >
          <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.6} />
          <span>Paper Blueprints</span>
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
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center justify-center">
                    <FileSpreadsheet className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-prevu-text">Official CU Model Question Paper Blueprints</h2>
                    <p className="text-xs text-prevu-text-muted">MST 1 &amp; 2 (20 Marks) • EST Final Theory (60 Marks)</p>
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

              {/* Render Blueprint Inside Modal */}
              <div className="pt-2">
                <ExamBlueprintWidget semester={semester} />
              </div>

              {/* Modal Footer */}
              <div className="pt-3 border-t border-prevu-surface-light/60 flex justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="border-prevu-surface-light text-xs"
                >
                  Close Blueprints
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
