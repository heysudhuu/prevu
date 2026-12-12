'use client'

import { SlidersHorizontal } from 'lucide-react'
import { openCookieSettingsModal } from '@/lib/cookie-consent'

export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={openCookieSettingsModal}
      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/20 bg-white/[0.05] hover:bg-white/[0.12] text-xs font-medium text-white transition-colors"
    >
      <SlidersHorizontal className="w-3.5 h-3.5" />
      Manage Cookie &amp; Cache Settings
    </button>
  )
}
