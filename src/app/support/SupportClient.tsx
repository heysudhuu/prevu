'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Copy,
  Check,
  ArrowLeft,
  Smartphone,
  Mail,
  ShieldCheck,
} from 'lucide-react'
import ChaiTrayIllustration from './ChaiTrayIllustration'
import SnowCap from '@/components/ui/kinetic/SnowCap'

const UPI_ID = 'sudhuydv@ptyes'
const PAYEE_NAME = 'Prevu'

const TIERS = [
  {
    amount: 20,
    short: '₹20',
    label: 'Cutting Chai',
    impact: 'Fuels a late-night bug fix & keeps the vault humming.',
  },
  {
    amount: 50,
    short: '₹50',
    label: 'Chai + Samosa',
    impact: 'Covers bandwidth for roughly 450 PDF downloads.',
  },
  {
    amount: 100,
    short: '₹100',
    label: 'Server Week',
    impact: 'Helps keep CBT mock tests & instant search fast all week.',
  },
  {
    amount: 250,
    short: '₹250',
    label: 'Vault Supporter',
    impact: 'Directly offsets yearly domain & database renewal fees.',
  },
]

const LEDGER = [
  {
    label: 'Domain & DNS',
    detail: 'prevutech.in · SSL & edge routing',
    cadence: 'Yearly',
  },
  {
    label: 'Database & Storage',
    detail: 'Supabase · Turso · 600+ verified PDFs',
    cadence: 'Monthly',
  },
  {
    label: 'Hosting & Compute',
    detail: 'Zero-downtime during MST & EST weeks',
    cadence: 'Monthly',
  },
]

export default function SupportClient() {
  const [selectedAmount, setSelectedAmount] = useState<number | 'custom'>(50)
  const [customAmount, setCustomAmount] = useState('30')
  const [copied, setCopied] = useState(false)

  const numericAmount =
    selectedAmount === 'custom'
      ? Math.max(1, parseInt(customAmount, 10) || 0)
      : selectedAmount

  const activeTier =
    selectedAmount === 'custom'
      ? {
          label: 'Custom treat',
          impact: `Every rupee counts — ₹${numericAmount} goes straight toward infrastructure.`,
        }
      : TIERS.find((t) => t.amount === selectedAmount) || TIERS[1]

  const upiHref =
    numericAmount > 0
      ? `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(PAYEE_NAME)}&am=${numericAmount}&cu=INR&tn=${encodeURIComponent('Support Prevu - Chai')}`
      : `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(PAYEE_NAME)}&cu=INR&tn=${encodeURIComponent('Support Prevu - Chai')}`

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 max-w-5xl pb-24">
      {/* Minimal Top Breadcrumb */}
      <div className="mb-8 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Prevu
        </Link>
        <span className="text-xs font-mono text-zinc-500">0% platform fee · UPI direct</span>
      </div>

      {/* Main Open Asymmetric Split (No Box-Inside-Box) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* LEFT COLUMN: Editorial Headline + Serving Tray + Hairline Tier Picker + Ledger */}
        <div className="lg:col-span-7 space-y-10">
          {/* Open Headline */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-zinc-100 leading-[1.08]">
              Keep Prevu free
              <br />
              <span className="text-emerald-400">Buy us a chai</span>
            </h1>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-lg">
              Prevu is run by students with zero ads and zero locked papers. If it helped you before an exam, a small cup of chai helps pay for the domain, database, and PDF hosting.
            </p>
          </div>

          {/* Interactive Serving Tray Showcase (Open Canvas) */}
          <div className="py-4 border-y border-white/[0.07]">
            <ChaiTrayIllustration
              selectedAmount={selectedAmount}
              customAmount={numericAmount}
            />
          </div>

          {/* Tactile Segmented Tier Selector */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-300">Select an amount</span>
              <span className="text-xs font-mono text-emerald-400">{activeTier.label}</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#070a0d] border border-white/[0.08]">
              {TIERS.map((tier) => {
                const isSelected = selectedAmount === tier.amount
                return (
                  <button
                    key={tier.amount}
                    type="button"
                    onClick={() => setSelectedAmount(tier.amount)}
                    className={`relative flex-1 min-w-[68px] h-10 rounded-xl font-mono text-sm font-bold transition-colors cursor-pointer ${
                      isSelected ? 'text-black' : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="support-tier-glider"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-emerald-400"
                      />
                    )}
                    <span className="relative z-10 tabular-nums">{tier.short}</span>
                  </button>
                )
              })}

              <button
                type="button"
                onClick={() => setSelectedAmount('custom')}
                className={`relative flex-1 min-w-[78px] h-10 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                  selectedAmount === 'custom' ? 'text-black' : 'text-zinc-300 hover:text-white'
                }`}
              >
                {selectedAmount === 'custom' && (
                  <motion.span
                    layoutId="support-tier-glider"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-emerald-400"
                  />
                )}
                <span className="relative z-10">Custom</span>
              </button>
            </div>

            {selectedAmount === 'custom' && (
              <div className="flex items-center gap-3 pt-1">
                <label htmlFor="custom-chai-amount" className="text-xs text-zinc-400">
                  Enter INR
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono text-sm text-emerald-400">
                    ₹
                  </span>
                  <input
                    id="custom-chai-amount"
                    type="number"
                    min={1}
                    max={50000}
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-32 h-9 pl-7 pr-3 rounded-xl bg-[#070a0d] border border-white/[0.12] font-mono text-sm font-bold text-white focus:border-emerald-400 focus:outline-none"
                  />
                </div>
              </div>
            )}

            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed min-h-[20px]">
              {activeTier.impact}
            </p>
          </div>

          {/* Hairline Cost Ledger (Zero Nested Boxes) */}
          <div className="space-y-2 pt-2">
            <div className="text-xs font-medium text-zinc-300 pb-2 border-b border-white/[0.08]">
              Where contributions go
            </div>
            <div className="divide-y divide-white/[0.06]">
              {LEDGER.map((row) => (
                <div
                  key={row.label}
                  className="py-3.5 flex items-center justify-between gap-4 text-xs sm:text-sm"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <div className="min-w-0">
                      <div className="font-semibold text-white">{row.label}</div>
                      <div className="text-xs text-zinc-500 truncate">{row.detail}</div>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-zinc-400 shrink-0">{row.cadence}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex items-center gap-2 text-xs text-zinc-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>PYQs, notes, and CBT tests stay 100% free — supporting is completely voluntary.</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Minimalist Terminal-Receipt QR Card with PREVU_ Corner Brackets & Winter SnowCap */}
        <motion.aside
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 lg:sticky lg:top-24"
        >
          <SnowCap block depth={10} overhang={3} radius={24} buildTime={7}>
          <div className="w-full rounded-3xl bg-[#070a0d] border border-white/[0.09] overflow-hidden shadow-2xl">
          {/* Receipt Header */}
          <div className="px-6 py-4 border-b border-dashed border-white/[0.1] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src="/images/prevu-icon.svg"
                alt="PREVU logo"
                className="w-6 h-6 rounded-md select-none"
                draggable={false}
              />
              <span className="text-sm font-black tracking-[0.04em]">
                <span className="text-white">PRE</span>
                <span className="text-emerald-400">VU_</span>
              </span>
            </div>
            <span className="font-mono text-xs font-bold text-emerald-400">
              ₹{numericAmount}
            </span>
          </div>

          <div className="p-6 space-y-5">
            {/* QR Frame with Brand Emerald Corner Brackets */}
            <div className="relative mx-auto max-w-[268px] p-3">
              {/* Top-left bracket */}
              <span className="pointer-events-none absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-emerald-400 rounded-tl-lg" />
              {/* Top-right bracket */}
              <span className="pointer-events-none absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-emerald-400 rounded-tr-lg" />
              {/* Bottom-left bracket */}
              <span className="pointer-events-none absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-emerald-400 rounded-bl-lg" />
              {/* Bottom-right bracket */}
              <span className="pointer-events-none absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-emerald-400 rounded-br-lg" />

              <div className="rounded-xl bg-white p-2 shadow-inner overflow-hidden">
                <img
                  src="/images/support-upi-qr.jpg"
                  alt={`UPI QR code for ${UPI_ID}`}
                  className="w-full h-auto rounded-lg object-contain select-none"
                  draggable={false}
                />
              </div>
            </div>

            <div className="text-center text-[11px] font-mono text-zinc-500">
              Scan with GPay, PhonePe, Paytm, or BHIM
            </div>

            {/* Dashed divider */}
            <div className="border-t border-dashed border-white/[0.1]" />

            {/* UPI ID Row */}
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[11px] text-zinc-500">UPI ID</div>
                <div className="font-mono text-sm font-semibold text-white truncate">
                  {UPI_ID}
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyUpi}
                aria-label={`Copy UPI ID ${UPI_ID}`}
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-white/[0.05] hover:bg-emerald-500/15 border border-white/[0.1] hover:border-emerald-500/40 text-xs font-medium text-zinc-200 hover:text-emerald-300 transition-colors cursor-pointer shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* Direct Mobile UPI Action */}
            <a
              href={upiHref}
              className="w-full h-11 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#04110b] font-semibold text-sm flex items-center justify-center gap-2 transition-colors active:scale-[0.99] tabular-nums"
            >
              <Smartphone className="w-4 h-4" />
              <span>Pay ₹{numericAmount} in UPI app</span>
            </a>
          </div>

          {/* Receipt Footer */}
          <div className="px-6 py-3.5 border-t border-white/[0.07] bg-white/[0.015] flex items-center justify-between text-[11px] text-zinc-400">
            <span>Questions or shoutout?</span>
            <a
              href="mailto:prevucu@gmail.com"
              className="inline-flex items-center gap-1.5 font-mono text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <Mail className="w-3 h-3" />
              prevucu@gmail.com
            </a>
          </div>
          </div>
          </SnowCap>
        </motion.aside>
      </div>
    </div>
  )
}
