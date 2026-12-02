'use client'

import dynamic from 'next/dynamic'

const GlobalCommandPalette = dynamic(
  () => import('@/components/search/GlobalCommandPalette'),
  { ssr: false }
)

const GlobalAcademicChatbot = dynamic(
  () => import('@/components/ai/GlobalAcademicChatbot'),
  { ssr: false }
)

const GlobalDownloadFeedbackToast = dynamic(
  () => import('@/components/feedback/GlobalDownloadFeedbackToast'),
  { ssr: false }
)

const PWAProvider = dynamic(
  () => import('@/components/pwa/PWAProvider'),
  { ssr: false }
)

export default function RootOverlays() {
  return (
    <>
      <GlobalCommandPalette />
      <PWAProvider />
      <GlobalAcademicChatbot />
      <GlobalDownloadFeedbackToast />
    </>
  )
}
