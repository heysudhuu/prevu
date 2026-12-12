'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { Cookie, ShieldCheck, SlidersHorizontal, Trash2, X, Check } from 'lucide-react'
import {
  clearPrevuOfflineCaches,
  OPEN_COOKIE_SETTINGS_EVENT,
  readCookieConsent,
  saveCookieConsent,
} from '@/lib/cookie-consent'

export default function CookieConsent() {
  const [bannerOpen, setBannerOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true)
  const [cacheClearedMsg, setCacheClearedMsg] = useState<string | null>(null)
  const [clearingCache, setClearingCache] = useState(false)

  useEffect(() => {
    const existing = readCookieConsent()
    if (!existing) {
      setBannerOpen(true)
    } else {
      setAnalyticsEnabled(existing.analytics)
    }

    const handleOpenSettings = () => {
      const current = readCookieConsent()
      setAnalyticsEnabled(current ? current.analytics : true)
      setCacheClearedMsg(null)
      setModalOpen(true)
    }

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings)
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings)
  }, [])

  const handleAcceptAll = () => {
    saveCookieConsent(true)
    setAnalyticsEnabled(true)
    setBannerOpen(false)
    setModalOpen(false)
  }

  const handleEssentialOnly = () => {
    saveCookieConsent(false)
    setAnalyticsEnabled(false)
    setBannerOpen(false)
    setModalOpen(false)
  }

  const handleSavePreferences = () => {
    saveCookieConsent(analyticsEnabled)
    setBannerOpen(false)
    setModalOpen(false)
  }

  const handleClearCache = async () => {
    setClearingCache(true)
    setCacheClearedMsg(null)
    try {
      const removed = await clearPrevuOfflineCaches()
      setCacheClearedMsg(
        removed > 0
          ? `Cleared ${removed} offline cache store${removed > 1 ? 's' : ''}.`
          : 'Offline cache is already empty.'
      )
    } catch {
      setCacheClearedMsg('Could not clear browser cache in this context.')
    } finally {
      setClearingCache(false)
    }
  }

  return (
    <>
      <AnimatePresence>
        {bannerOpen && !modalOpen && (
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.22 }}
            aria-label="Cookie and cache notice"
            className="fixed bottom-20 md:bottom-5 right-4 left-4 md:left-auto md:max-w-md z-50 rounded-2xl border border-white/15 bg-neutral-950/95 backdrop-blur-md p-4 sm:p-5 text-white shadow-2xl"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0 mt-0.5">
                <Cookie className="w-4 h-4 text-white" />
              </div>
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xs sm:text-sm font-semibold text-white">
                    Cookies &amp; Offline Cache
                  </h2>
                  <button
                    type="button"
                    onClick={handleEssentialOnly}
                    className="p-1 rounded-md text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
                    aria-label="Dismiss with essential cookies only"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[11px] sm:text-xs text-neutral-300 leading-relaxed">
                  Prevu uses an essential login cookie (<code className="text-white">firebase-token</code>), offline
                  PDF caching for fast study access, and optional analytics.{' '}
                  <Link href="/privacy" className="text-white underline underline-offset-2 hover:text-neutral-200">
                    Learn more
                  </Link>
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleAcceptAll}
                    className="px-3.5 py-1.5 rounded-lg bg-white text-black text-xs font-semibold hover:bg-neutral-200 transition-colors"
                  >
                    Accept All
                  </button>
                  <button
                    type="button"
                    onClick={handleEssentialOnly}
                    className="px-3 py-1.5 rounded-lg border border-white/20 bg-white/[0.04] text-neutral-200 text-xs font-medium hover:bg-white/[0.1] transition-colors"
                  >
                    Essential Only
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCacheClearedMsg(null)
                      setModalOpen(true)
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-neutral-400 hover:text-white transition-colors"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    Manage
                  </button>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-white/15 bg-neutral-950 p-5 sm:p-6 text-white shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-labelledby="cookie-prefs-title"
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 id="cookie-prefs-title" className="text-sm font-semibold text-white">
                      Cookie &amp; Cache Preferences
                    </h3>
                    <p className="text-[11px] text-neutral-400">
                      Control optional analytics and local offline storage
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Close preferences"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-white">Essential Authentication</p>
                    <p className="text-neutral-400 mt-0.5 leading-relaxed">
                      Keeps you signed in (<code className="text-neutral-200">firebase-token</code>) for PYQ previews,
                      downloads, and CBT tests.
                    </p>
                  </div>
                  <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full bg-white text-black">
                    Always On
                  </span>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-white">Usage Analytics</p>
                    <p className="text-neutral-400 mt-0.5 leading-relaxed">
                      Anonymous pageview &amp; performance metrics (<code className="text-neutral-200">prevu_vid</code>,
                      GTM, Vercel Analytics).
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={analyticsEnabled}
                    onClick={() => setAnalyticsEnabled((prev) => !prev)}
                    className={`shrink-0 relative inline-flex h-5 w-9 items-center rounded-full border transition-colors ${
                      analyticsEnabled ? 'bg-white border-white' : 'bg-neutral-800 border-white/20'
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full transition-transform ${
                        analyticsEnabled ? 'translate-x-4 bg-black' : 'translate-x-1 bg-neutral-400'
                      }`}
                    />
                  </button>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 space-y-2.5">
                  <div>
                    <p className="font-semibold text-white">Offline PDF &amp; App Cache</p>
                    <p className="text-neutral-400 mt-0.5 leading-relaxed">
                      Service Worker caches (<code className="text-neutral-200">prevu-pdf-vault-v1</code>,{' '}
                      <code className="text-neutral-200">prevu-static-v2</code>) store viewed PYQs &amp; app assets
                      for faster loading and offline study.
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={handleClearCache}
                      disabled={clearingCache}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] text-neutral-200 text-[11px] font-medium transition-colors disabled:opacity-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      {clearingCache ? 'Clearing...' : 'Clear Offline Cache'}
                    </button>
                    {cacheClearedMsg && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-neutral-300">
                        <Check className="w-3 h-3 text-white" />
                        {cacheClearedMsg}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                <Link
                  href="/privacy"
                  onClick={() => setModalOpen(false)}
                  className="text-xs text-neutral-300 hover:text-white underline underline-offset-2"
                >
                  Privacy &amp; Cookie Policy
                </Link>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleEssentialOnly}
                    className="px-3 py-1.5 rounded-lg border border-white/20 text-xs text-neutral-200 hover:bg-white/[0.08] transition-colors"
                  >
                    Essential Only
                  </button>
                  <button
                    type="button"
                    onClick={handleSavePreferences}
                    className="px-4 py-1.5 rounded-lg bg-white text-black text-xs font-semibold hover:bg-neutral-200 transition-colors"
                  >
                    Save
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
