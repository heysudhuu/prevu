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

const ScrollProgressBar = dynamic(
  () => import('@/components/ui/kinetic/ScrollProgressBar'),
  { ssr: false }
)

const ClickSpark = dynamic(
  () => import('@/components/ui/kinetic/ClickSpark'),
  { ssr: false }
)

const AmbientCursorGlow = dynamic(
  () => import('@/components/ui/kinetic/AmbientCursorGlow'),
  { ssr: false }
)

const BackToTopButton = dynamic(
  () => import('@/components/ui/kinetic/BackToTopButton'),
  { ssr: false }
)

export default function RootOverlays() {
  return (
    <>
      <ScrollProgressBar />
      <AmbientCursorGlow />
      <ClickSpark sparkColor="#10b981" sparkSize={9} sparkRadius={18} sparkCount={7} duration={380} />
      <BackToTopButton />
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
