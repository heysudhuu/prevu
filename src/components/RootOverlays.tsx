'use client'

import dynamic from 'next/dynamic'

const GlobalCommandPalette = dynamic(
  () => import('@/components/search/GlobalCommandPalette'),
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

const CookieConsent = dynamic(
  () => import('@/components/privacy/CookieConsent'),
  { ssr: false }
)

const AuthListener = dynamic(
  () => import('@/components/auth/AuthListener'),
  { ssr: false }
)

const FeedbackWidget = dynamic(
  () => import('@/components/FeedbackWidget'),
  { ssr: false }
)

export default function RootOverlays() {
  return (
    <>
      <GlobalCommandPalette />
      <PWAProvider />
      <GlobalDownloadFeedbackToast />
      <CookieConsent />
      <AuthListener />
      <FeedbackWidget
        endpoint="/api/feedback"
        theme="dark"
        accent="#238636"
        side="right"
        title="Send feedback"
        description="Found a bug, missing paper, or idea? Tell us."
      />
    </>
  )
}
