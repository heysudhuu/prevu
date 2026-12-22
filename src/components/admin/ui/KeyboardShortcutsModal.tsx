'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Keyboard, X } from 'lucide-react'

interface KeyboardShortcutsModalProps {
  isOpen: boolean
  onClose: () => void
}

const SHORTCUTS = [
  { keys: ['⌘', 'K'], label: 'Open Command Palette' },
  { keys: ['?'], label: 'Toggle Shortcuts Guide' },
  { keys: ['G', 'D'], label: 'Go to Dashboard' },
  { keys: ['G', 'A'], label: 'Go to Analytics' },
  { keys: ['G', 'P'], label: 'Go to Papers Repository' },
  { keys: ['G', 'M'], label: 'Go to Moderation Queue' },
  { keys: ['G', 'U'], label: 'Go to Users Directory' },
  { keys: ['G', 'F'], label: 'Go to Feedback Inbox' },
  { keys: ['Esc'], label: 'Close open modal or drawer' },
]

export function KeyboardShortcutsModal({ isOpen, onClose }: KeyboardShortcutsModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-[#070a0d] border border-white/[0.1] shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Keyboard className="w-4 h-4 text-emerald-400" />
                <span>Admin Keyboard Shortcuts</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shortcuts guide"
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-1.5">
              {SHORTCUTS.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-white/[0.03] text-xs"
                >
                  <span className="text-zinc-300">{item.label}</span>
                  <span className="inline-flex items-center gap-1">
                    {item.keys.map((k) => (
                      <kbd
                        key={k}
                        className="px-1.5 py-0.5 rounded-md bg-black/60 border border-white/[0.12] font-mono text-[10px] font-semibold text-emerald-300"
                      >
                        {k}
                      </kbd>
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
