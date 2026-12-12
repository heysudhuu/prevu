import Link from 'next/link'
import { ArrowLeft, ShieldCheck, Mail, User, Hash, GraduationCap, Lock, Trash2, Cookie } from 'lucide-react'
import CookieSettingsButton from '@/components/privacy/CookieSettingsButton'

export const metadata = {
  title: 'Privacy & Data Consent | Prevu',
  description: 'Learn why Prevu collects your account information, how it is protected, and your data rights.',
}

const DATA_ITEMS = [
  {
    icon: Mail,
    title: 'Email Address',
    purpose: 'Account verification, login, and recovery',
    details:
      'Used to send your 6-digit OTP verification code during signup, authenticate your sessions, and deliver password-reset links if you lose access.',
  },
  {
    icon: User,
    title: 'Full Name & @username',
    purpose: 'Community attribution & quick login',
    details:
      'Displayed alongside PYQs, notes, or MCQs you contribute so fellow students know who shared a resource, and gives you a unique @username handle.',
  },
  {
    icon: Hash,
    title: 'University UID (e.g. 23BCSXXXXX)',
    purpose: 'Duplicate prevention & CU student verification',
    details:
      'Verifies Chandigarh University student status, prevents spam or duplicate accounts, and lets you sign in directly using your UID.',
  },
  {
    icon: GraduationCap,
    title: 'Branch & Semester',
    purpose: 'Personalized academic feed',
    details:
      'Automatically filters PYQs, topper notes, reference books, and CBT mock tests to match your current semester and BE-CSE curriculum.',
  },
  {
    icon: Lock,
    title: 'Password & Google Sign-In',
    purpose: 'Encrypted authentication',
    details:
      'Authentication is handled by Firebase Authentication using industry-standard encryption and OAuth 2.0. Prevu never stores or has access to your raw password.',
  },
]

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-black text-white px-4 py-10 sm:py-16">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 text-xs font-medium text-neutral-300 hover:text-white border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] px-3.5 py-2 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Sign In
          </Link>
          <span className="text-[11px] uppercase tracking-wider text-neutral-500 font-medium">
            Prevu • Privacy &amp; Consent
          </span>
        </div>

        <section className="rounded-2xl border border-white/15 bg-neutral-950 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                Why Prevu Collects Your Information
              </h1>
              <p className="text-xs sm:text-sm text-neutral-400">
                Built by Chandigarh University BE-CSE students — transparent, minimal, and never sold.
              </p>
            </div>
          </div>
          <p className="text-sm text-neutral-300 leading-relaxed">
            Prevu only asks for information needed to verify your student account, keep the study vault spam-free,
            and tailor PYQs, notes, and CBT mock tests to your semester.
          </p>
        </section>

        <section className="grid gap-3.5">
          {DATA_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="rounded-xl border border-white/10 bg-neutral-950 p-5 flex items-start gap-4"
              >
                <div className="w-9 h-9 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-sm font-semibold text-white">{item.title}</h2>
                    <span className="text-[11px] px-2 py-0.5 rounded-full border border-white/15 bg-white/[0.04] text-neutral-300">
                      {item.purpose}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">{item.details}</p>
                </div>
              </div>
            )
          })}
        </section>

        <section className="rounded-2xl border border-white/15 bg-neutral-950 p-6 space-y-4">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2.5">
              <Cookie className="w-4 h-4 text-white" />
              <h2 className="text-base font-semibold text-white">Cookies &amp; Offline Browser Cache</h2>
            </div>
            <CookieSettingsButton />
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-neutral-300 list-disc pl-5 leading-relaxed">
            <li>
              <strong className="text-white">Essential Cookie (`firebase-token`):</strong> Keeps you authenticated
              across PYQ previews, downloads, CBT tests, and your dashboard.
            </li>
            <li>
              <strong className="text-white">Optional Analytics (`prevu_vid`, GTM, Vercel Analytics):</strong> Only
              enabled if you accept analytics. Selecting <em>Essential Only</em> disables pageview tracking and removes{' '}
              <code>prevu_vid</code>.
            </li>
            <li>
              <strong className="text-white">Service Worker &amp; Local Cache (`prevu-pdf-vault-v1`, `prevu-static-v2`):</strong>{' '}
              Caches viewed PDFs and app assets locally for faster loading and offline study, alongside{' '}
              <code>localStorage</code> items such as theme (`prevu-theme`), custom syllabus units, and paper annotations.
              You can clear the offline cache anytime from <em>Manage Cookie &amp; Cache Settings</em>.
            </li>
          </ul>
        </section>

        <section className="rounded-2xl border border-white/15 bg-neutral-950 p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <Trash2 className="w-4 h-4 text-white" />
            <h2 className="text-base font-semibold text-white">Data Protection &amp; Deletion Rights</h2>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-neutral-300 list-disc pl-5 leading-relaxed">
            <li>
              <strong className="text-white">Zero Ad Sharing:</strong> Your email, UID (`23BCSXXXXX`), and academic
              details are never sold, rented, or shared with third-party advertisers.
            </li>
            <li>
              <strong className="text-white">Minimal Retention:</strong> Data is kept only while your account is active
              to maintain your saved resources, uploads, and CBT progress.
            </li>
            <li>
              <strong className="text-white">Account Deletion:</strong> You can update your profile or request permanent
              removal of your account and personal records at any time from your account settings or by contacting the
              Prevu maintainers.
            </li>
          </ul>
        </section>
      </div>
    </main>
  )
}
