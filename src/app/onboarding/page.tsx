import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { authAdmin } from '@/lib/firebase/server'
import { getSupabaseAdmin } from '@/utils/supabase/admin'
import { isSuperAdminEmail } from '@/lib/auth/admin-check'
import OnboardingForm from '@/components/auth/OnboardingForm'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Complete Your Profile | Prevu',
  description: 'Complete your student profile and academic details once after signing in with Google.'
}

export default async function OnboardingPage({
  searchParams
}: {
  searchParams?: Promise<{ redirect?: string }>
}) {
  const resolvedParams = searchParams ? await searchParams : {}
  const safeRedirect =
    resolvedParams.redirect &&
    resolvedParams.redirect.startsWith('/') &&
    !resolvedParams.redirect.startsWith('//')
      ? resolvedParams.redirect
      : '/dashboard'

  const token = (await cookies()).get('firebase-token')?.value
  if (!token) {
    redirect(`/login?redirect=${encodeURIComponent(safeRedirect)}`)
  }

  let decoded
  try {
    decoded = await authAdmin.verifyIdToken(token)
  } catch {
    redirect(`/login?redirect=${encodeURIComponent(safeRedirect)}`)
  }

  const supabase = getSupabaseAdmin()
  const { data: userProfile } = await supabase
    .from('users')
    .select('id, name, username, student_uid, branch, current_semester, email, role')
    .eq('id', decoded.uid)
    .maybeSingle()

  const isAdmin =
    userProfile?.role === 'admin' ||
    userProfile?.role === 'super_admin' ||
    isSuperAdminEmail(decoded.email)

  if (isAdmin || userProfile?.student_uid) {
    redirect(safeRedirect)
  }

  const fallbackUsername = decoded.email
    ? decoded.email.split('@')[0].replace(/[^a-zA-Z0-9_]/g, '').toLowerCase()
    : ''

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden bg-prevu-bg">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-prevu-accent/15 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] rounded-full bg-emerald-600/10 blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full flex justify-center py-8">
        <OnboardingForm
          initialName={userProfile?.name || decoded.name || ''}
          initialUsername={userProfile?.username || fallbackUsername}
          initialBranch={userProfile?.branch || 'BE-CSE'}
          initialSemester={userProfile?.current_semester || 1}
          email={userProfile?.email || decoded.email || ''}
          redirectTo={safeRedirect}
        />
      </div>
    </div>
  )
}
