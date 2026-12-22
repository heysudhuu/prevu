'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Coffee, X, Copy, Check, ArrowRight, Smartphone } from 'lucide-react'

const UPI_ID = 'sudhuydv@ptyes'
const QUICK_AMOUNTS = [20, 50, 100] as const

/**
 * Right-edge floating Buy a Chai tab on the homepage.
 * Opens a compact overview drawer with quick UPI copy, QR preview,
 * and a Full view link to /support.
 */
export default function FloatingChaiTab() {
  const [open, setOpen] = useState(false)
  const [amount, setAmount] = useState<number>(50)
  const [copied, setCopied] = useState(false)
  const wrapperRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDown)
    }
  }, [open])

  const upiHref = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=Prevu&am=${amount}&cu=INR&tn=${encodeURIComponent('Support Prevu - Chai')}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <div
      ref={wrapperRef}
      className="fixed right-0 bottom-24 sm:top-[64%] sm:bottom-auto z-40 flex items-center"
    >
      {/* Compact Slide-Out Overview Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: 18, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 18, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            role="dialog"
            aria-label="Buy Prevu a chai overview"
            className="mr-2 w-[272px] rounded-2xl border border-white/[0.1] bg-[#070a0d]/95 p-4 shadow-2xl backdrop-blur-xl space-y-3.5"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-zinc-100 leading-snug">
                  Buy Prevu a chai
                </h3>
                <p className="text-[11px] text-zinc-400 mt-0.5 leading-snug">
                  Helps keep domain, database &amp; PDFs free.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chai overview"
                className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Compact QR Preview + Amount Pills */}
            <div className="flex items-center gap-3">
              <div className="w-20 h-20 rounded-xl bg-white p-1 shrink-0 overflow-hidden">
                <img
                  src="/images/support-upi-qr.jpg"
                  alt={`UPI QR code for ${UPI_ID}`}
                  className="w-full h-full object-contain rounded-lg select-none"
                  draggable={false}
                />
              </div>
              <div className="flex-1 space-y-1.5 min-w-0">
                <div className="text-[10px] text-zinc-500">Pick amount</div>
                <div className="grid grid-cols-3 gap-1">
                  {QUICK_AMOUNTS.map((val) => {
                    const active = amount === val
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setAmount(val)}
                        className={`h-7 rounded-lg font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-emerald-400 text-[#04110b]'
                            : 'bg-white/[0.05] text-zinc-300 hover:bg-white/[0.1]'
                        }`}
                      >
                        ₹{val}
                      </button>
                    )
                  })}
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="w-full h-7 rounded-lg border border-white/[0.08] bg-black/40 hover:border-emerald-500/40 px-2 flex items-center justify-between gap-1 text-[10.5px] font-mono text-zinc-300 transition-colors cursor-pointer"
                >
                  <span className="truncate">{UPI_ID}</span>
                  {copied ? (
                    <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                  ) : (
                    <Copy className="w-3 h-3 text-zinc-500 shrink-0" />
                  )}
                </button>
              </div>
            </div>

            {/* Direct Pay + Full View Link */}
            <div className="space-y-2 pt-0.5">
              <a
                href={upiHref}
                className="w-full h-9 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#04110b] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors tabular-nums"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Pay ₹{amount} in UPI app</span>
              </a>

              <Link
                href="/support"
                onClick={() => setOpen(false)}
                className="w-full h-8 rounded-xl border border-white/[0.08] hover:border-emerald-500/40 text-xs font-medium text-zinc-300 hover:text-emerald-300 flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Full view</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Right-Edge Docked Tab Trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Buy Prevu a cup of chai"
        className="flex flex-col items-center gap-2 rounded-l-2xl border border-r-0 border-emerald-500/35 bg-[#070a0d]/95 px-2.5 py-3.5 text-emerald-300 backdrop-blur-md transition-colors hover:border-emerald-400/70 hover:bg-[#0b1318] hover:text-emerald-200 cursor-pointer"
      >
        {open ? (
          <X className="h-4 w-4 shrink-0 text-emerald-400" />
        ) : (
          <Coffee className="h-4 w-4 shrink-0 text-emerald-400" />
        )}
        <span className="whitespace-nowrap font-mono text-[11px] font-semibold tracking-wide [writing-mode:vertical-rl] rotate-180">
          Buy a Chai
        </span>
      </button>
    </div>
  )
}
