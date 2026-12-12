import { Suspense } from 'react'
import AuthForm from '@/components/auth/AuthForm'
import AuthSplitLayout from '@/components/auth/AuthSplitLayout'
import PrevuLoadingIndicator from '@/components/ui/PrevuLoadingIndicator'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { authAdmin } from '@/lib/firebase/server'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Sign In | Prevu',
  description: 'Log in or create an account on Prevu.',
}

function AuthLoading() {
  return (
    <PrevuLoadingIndicator label="Loading security credentials" className="p-8" />
  )
}

export default async function LoginPage({
  searchParams
}: {
  searchParams?: Promise<{ redirect?: string }>
}) {
  const token = (await cookies()).get('firebase-token')?.value
  if (token) {
    let isValid = false
    try {
      await authAdmin.verifyIdToken(token)
      isValid = true
    } catch {
      isValid = false
    }

    if (isValid) {
      const params = searchParams ? await searchParams : {}
      const destination = params.redirect && params.redirect.startsWith('/') && !params.redirect.startsWith('//')
        ? params.redirect
        : '/dashboard'
      redirect(destination)
    }
  }

  return (
    <AuthSplitLayout>
      <Suspense fallback={<AuthLoading />}>
        <AuthForm initialMode="login" />
      </Suspense>
    </AuthSplitLayout>
  )
}
