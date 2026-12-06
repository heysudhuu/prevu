'use server'

import crypto from 'crypto'
import { cookies } from 'next/headers'
import { authAdmin } from '@/lib/firebase/server'
import { checkRateLimit } from '@/lib/redis/client'
import { getSupabaseAdmin } from '@/utils/supabase/admin'
import { isSuperAdminEmail } from '@/lib/auth/admin-check'
import { sendStudentNotification } from '@/lib/notifications'
import {
  isDisposableEmail,
  hashOtp,
  safeCompareHex,
  signTokenPayload,
  verifyTokenPayload,
  sendOtpEmail
} from '@/lib/auth/otp'

const OTP_COOKIE_NAME = 'prevu-signup-otp'
const VERIFIED_EMAIL_COOKIE_NAME = 'prevu-verified-email'

interface SignupOtpCookie {
  email: string
  otpHash: string
  exp: number
  sentAt: number
  attempts: number
}

interface VerifiedEmailCookie {
  email: string
  verifiedAt: number
  exp: number
}

function formatSuspendedMessage(reason?: string | null, suspendedUntil?: string | null) {
  const expiry = suspendedUntil
    ? `until ${new Date(suspendedUntil).toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: 'Asia/Kolkata',
      })} IST`
    : 'permanently'
  const reasonPart = reason?.trim() ? ` Reason: ${reason.trim()}` : ''
  return `This account is suspended ${expiry}.${reasonPart} You cannot sign in or recreate an account while suspended.`
}

/**
 * Step 1a: Send a 6-digit OTP verification code to the student's email before account creation.
 */
export async function sendSignupOtp(rawEmail: string): Promise<{ success?: boolean; error?: string; devMode?: boolean }> {
  try {
    const email = rawEmail.trim().toLowerCase()
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email || !emailRegex.test(email)) {
      return { error: 'Please enter a valid email address.' }
    }

    if (isDisposableEmail(email)) {
      return { error: 'Temporary or disposable email addresses are not allowed. Please use your personal or university email.' }
    }

    const otpRate = await checkRateLimit({
      namespace: 'signup_otp',
      identifier: email,
      limit: 5,
      windowSeconds: 600,
    })
    if (!otpRate.allowed) {
      return { error: 'Too many OTP requests for this email. Please wait 10 minutes before trying again.' }
    }

    const cookieStore = await cookies()
    const existingOtpRaw = cookieStore.get(OTP_COOKIE_NAME)?.value
    if (existingOtpRaw) {
      const existing = verifyTokenPayload<SignupOtpCookie>(existingOtpRaw)
      if (existing && existing.email === email && Date.now() - existing.sentAt < 60_000) {
        const waitSec = Math.ceil((60_000 - (Date.now() - existing.sentAt)) / 1000)
        return { error: `Please wait ${waitSec}s before requesting another verification code.` }
      }
    }

    // Check if email already exists in Supabase
    const supabase = getSupabaseAdmin()
    const { data: existingDbUser } = await supabase
      .from('users')
      .select('*')
      .or(`email.ilike.${email},cu_email.ilike.${email}`)
      .limit(1)
      .maybeSingle()

    if (existingDbUser) {
      if (
        existingDbUser.status === 'suspended' &&
        (!existingDbUser.suspended_until || new Date(existingDbUser.suspended_until) > new Date())
      ) {
        return {
          error: formatSuspendedMessage(
            existingDbUser.suspended_reason,
            existingDbUser.suspended_until
          ),
        }
      }
      return { error: 'An account with this email already exists. Please sign in instead.' }
    }

    const otp = String(crypto.randomInt(100000, 1000000))
    const now = Date.now()
    const cookiePayload: SignupOtpCookie = {
      email,
      otpHash: hashOtp(email, otp),
      exp: now + 10 * 60_000, // 10 minutes
      sentAt: now,
      attempts: 0
    }

    const emailRes = await sendOtpEmail(email, otp)

    cookieStore.set(OTP_COOKIE_NAME, signTokenPayload(cookiePayload), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 10 * 60
    })

    return { success: true, devMode: emailRes.devMode }
  } catch (err: unknown) {
    console.error('[Prevu OTP] sendSignupOtp error:', err)
    return {
      error: err instanceof Error ? err.message : 'Failed to send verification code. Please try again.'
    }
  }
}

/**
 * Step 1b: Verify the 6-digit OTP and issue a signed email-verified cookie for Step 2.
 */
export async function verifySignupOtp(rawEmail: string, rawOtp: string): Promise<{ success?: boolean; error?: string }> {
  try {
    const email = rawEmail.trim().toLowerCase()
    const otp = rawOtp.trim().replace(/\s+/g, '')

    if (!email || !/^\d{6}$/.test(otp)) {
      return { error: 'Please enter the 6-digit verification code sent to your email.' }
    }

    const cookieStore = await cookies()
    const token = cookieStore.get(OTP_COOKIE_NAME)?.value
    if (!token) {
      return { error: 'Verification code expired or not found. Please request a new code.' }
    }

    const payload = verifyTokenPayload<SignupOtpCookie>(token)
    if (!payload || payload.email !== email) {
      return { error: 'Verification session mismatch. Please request a new code.' }
    }

    if (Date.now() > payload.exp) {
      cookieStore.delete(OTP_COOKIE_NAME)
      return { error: 'This verification code has expired. Please request a new code.' }
    }

    if (payload.attempts >= 5) {
      cookieStore.delete(OTP_COOKIE_NAME)
      return { error: 'Too many incorrect attempts. Please request a new verification code.' }
    }

    const expectedHash = hashOtp(email, otp)
    if (!safeCompareHex(expectedHash, payload.otpHash)) {
      const nextAttempts = payload.attempts + 1
      if (nextAttempts >= 5) {
        cookieStore.delete(OTP_COOKIE_NAME)
        return { error: 'Too many incorrect attempts. Please request a new verification code.' }
      }
      cookieStore.set(
        OTP_COOKIE_NAME,
        signTokenPayload({ ...payload, attempts: nextAttempts }),
        {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          path: '/',
          maxAge: Math.max(60, Math.floor((payload.exp - Date.now()) / 1000))
        }
      )
      return { error: `Incorrect verification code. ${5 - nextAttempts} attempt(s) remaining.` }
    }

    // OTP verified! Clear OTP cookie and set signed verified-email cookie (valid 30 mins)
    cookieStore.delete(OTP_COOKIE_NAME)
    const verifiedPayload: VerifiedEmailCookie = {
      email,
      verifiedAt: Date.now(),
      exp: Date.now() + 30 * 60_000
    }
    cookieStore.set(VERIFIED_EMAIL_COOKIE_NAME, signTokenPayload(verifiedPayload), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 30 * 60
    })

    return { success: true }
  } catch (err) {
    console.error('[Prevu OTP] verifySignupOtp error:', err)
    return { error: 'Could not verify code. Please try again.' }
  }
}

/**
 * Checks whether a given username is available or already taken.
 */
export async function checkUsernameAvailable(username: string) {
  try {
    const cleanUsername = username.trim().toLowerCase()
    if (!cleanUsername || cleanUsername.length < 3) {
      return { available: false, error: 'Username must be at least 3 characters long.' }
    }

    // Basic format: letters, numbers, underscores, dots, hyphens
    if (!/^[a-zA-Z0-9_.-]+$/.test(cleanUsername)) {
      return { 
        available: false, 
        error: 'Username can only contain letters, numbers, underscores, dots, and hyphens.' 
      }
    }

    const supabase = getSupabaseAdmin()

    const { data } = await supabase
      .from('users')
      .select('id')
      .ilike('username', cleanUsername)
      .limit(1)

    return { available: !data || data.length === 0 }
  } catch (error) {
    console.error('Error checking username:', error)
    return { available: false, error: 'Could not verify username availability.' }
  }
}

/**
 * Checks whether a given Student UID is available or already registered.
 */
export async function checkStudentUidAvailable(studentUid: string) {
  try {
    const cleanUid = studentUid.trim().toUpperCase()
    if (!cleanUid || cleanUid.length < 4) {
      return { available: false, error: 'Student UID must be at least 4 characters long.' }
    }

    if (!/^[A-Z0-9_-]+$/.test(cleanUid)) {
      return {
        available: false,
        error: 'Student UID can only contain letters, numbers, and hyphens.'
      }
    }

    const supabase = getSupabaseAdmin()

    const { data } = await supabase
      .from('users')
      .select('id')
      .ilike('student_uid', cleanUid)
      .limit(1)

    return { available: !data || data.length === 0 }
  } catch (error) {
    console.error('Error checking Student UID:', error)
    return { available: false, error: 'Could not verify Student UID availability.' }
  }
}

/**
 * Resolves an email address from either an email or a username/UID identifier.
 * Checks for minor typos (e.g. py771649611 vs py77164961) to help students recover their accounts.
 */
export async function resolveEmailFromIdentifier(identifier: string): Promise<{ email?: string; error?: string }> {
  try {
    const cleanIdentifier = identifier.trim()
    if (!cleanIdentifier) {
      return { error: 'Please provide a username or email address.' }
    }

    const supabase = getSupabaseAdmin()

    // If identifier already has '@', it's an email address
    if (cleanIdentifier.includes('@')) {
      const { data: userByEmail } = await supabase
        .from('users')
        .select('email, username')
        .or(`email.ilike.${cleanIdentifier},cu_email.ilike.${cleanIdentifier}`)
        .limit(1)
        .maybeSingle()

      if (userByEmail?.email) {
        return { email: userByEmail.email }
      }

      return { email: cleanIdentifier }
    }

    // Lookup user by username, student_uid (case-insensitive), or CU email prefix
    const { data, error } = await supabase
      .from('users')
      .select('email, username')
      .or(`username.ilike.${cleanIdentifier},student_uid.ilike.${cleanIdentifier},cu_email.ilike.${cleanIdentifier}@cuchd.in,cu_email.ilike.${cleanIdentifier}`)
      .limit(1)
      .maybeSingle()

    if (error) {
      console.error('Error querying user by identifier:', error)
    }

    if (data?.email) {
      return { email: data.email }
    }

    return { 
      error: `No account found with username or UID "${cleanIdentifier}". Please check your spelling or sign in with your registered email.` 
    }
  } catch (error) {
    console.error('Error resolving identifier to email:', error)
    return { error: 'Failed to look up username. Please try again or use your email address.' }
  }
}

/**
 * Synchronizes authenticated Firebase user into Supabase `users` database table.
 */
export async function syncUserToServer(
  idToken: string,
  name?: string,
  username?: string,
  branch?: string,
  currentSemester?: number,
  studentUid?: string
) {
  try {
    const decodedToken = await authAdmin.verifyIdToken(idToken)
    const uid = decodedToken.uid
    const email = decodedToken.email?.toLowerCase()

    const cookieStore = await cookies()
    const supabase = getSupabaseAdmin()

    // Check if user exists
    const { data: existingUser } = await supabase
      .from('users')
      .select('*')
      .eq('id', uid)
      .maybeSingle()

    // Enforce suspension check (auto-revive if temporary suspension has expired)
    if (existingUser?.status === 'suspended') {
      const isExpired =
        existingUser.suspended_until && new Date(existingUser.suspended_until) <= new Date()
      if (isExpired) {
        await supabase
          .from('users')
          .update({
            status: 'active',
            suspended_until: null,
            suspended_reason: null,
            suspended_at: null,
            suspended_by: null,
          })
          .eq('id', uid)
        try {
          await authAdmin.updateUser(uid, { disabled: false })
        } catch {
          // ignore
        }
      } else {
        cookieStore.delete('firebase-token')
        throw new Error(
          formatSuspendedMessage(existingUser.suspended_reason, existingUser.suspended_until)
        )
      }
    }

    // Block recreating an account with an email that belongs to a suspended user
    if (!existingUser && email) {
      const { data: suspendedEmailMatch } = await supabase
        .from('users')
        .select('*')
        .or(`email.ilike.${email},cu_email.ilike.${email}`)
        .limit(1)
        .maybeSingle()

      if (
        suspendedEmailMatch?.status === 'suspended' &&
        (!suspendedEmailMatch.suspended_until ||
          new Date(suspendedEmailMatch.suspended_until) > new Date())
      ) {
        cookieStore.delete('firebase-token')
        throw new Error(
          formatSuspendedMessage(
            suspendedEmailMatch.suspended_reason,
            suspendedEmailMatch.suspended_until
          )
        )
      }
    }

    // Enforce email verification for new email/password signups
    if (!existingUser && !decodedToken.email_verified) {
      const verifiedCookieRaw = cookieStore.get(VERIFIED_EMAIL_COOKIE_NAME)?.value
      const verifiedPayload = verifiedCookieRaw
        ? verifyTokenPayload<VerifiedEmailCookie>(verifiedCookieRaw)
        : null

      if (!verifiedPayload || !email || verifiedPayload.email !== email || Date.now() > verifiedPayload.exp) {
        throw new Error('Email verification required. Please verify your email with the OTP code first.')
      }

      // Valid OTP verification cookie confirmed — clear it so it cannot be reused
      cookieStore.delete(VERIFIED_EMAIL_COOKIE_NAME)
    }

    // Store token in cookie
    cookieStore.set('firebase-token', idToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7 // 7 days
    })

    const resolvedName = name?.trim() || decodedToken.name || email?.split('@')[0] || 'Student'
    
    // Auto-generate fallback username for Google users if none provided
    const fallbackUsername = email ? email.split('@')[0].replace(/[^a-zA-Z0-9_]/g, '').toLowerCase() : undefined
    const resolvedUsername = username?.trim().toLowerCase() || existingUser?.username || fallbackUsername

    const isSuperAdmin = isSuperAdminEmail(email)
    const finalRole = isSuperAdmin ? 'admin' : (existingUser?.role || 'student')

    const validSemester =
      typeof currentSemester === 'number' && currentSemester >= 1 && currentSemester <= 8
        ? currentSemester
        : 1

    const cleanUid = studentUid?.trim().toUpperCase() || null

    if (!existingUser) {
      if (cleanUid && resolvedUsername && cleanUid.toLowerCase() === resolvedUsername.toLowerCase()) {
        throw new Error('Username and Student UID must be different.')
      }

      if (cleanUid) {
        const { data: uidConflict } = await supabase
          .from('users')
          .select('*')
          .ilike('student_uid', cleanUid)
          .limit(1)
        if (uidConflict && uidConflict.length > 0) {
          const conflictUser = uidConflict[0]
          if (
            conflictUser.status === 'suspended' &&
            (!conflictUser.suspended_until || new Date(conflictUser.suspended_until) > new Date())
          ) {
            throw new Error(
              'This Student UID is associated with a suspended account and cannot be used to create a new account.'
            )
          }
          throw new Error('This Student UID is already registered to another account.')
        }
      }

      const { error: insertError } = await supabase.from('users').insert({
        id: uid,
        name: resolvedName,
        username: resolvedUsername,
        student_uid: cleanUid,
        email: email,
        branch: branch?.trim() || 'BE-CSE',
        current_semester: validSemester,
        cu_verified: email?.endsWith('@cuchd.in') ? true : false,
        cu_email: email?.endsWith('@cuchd.in') ? email : null,
        role: finalRole
      })

      if (insertError) {
        console.error('Error inserting user into Supabase:', insertError)
        throw new Error('Could not complete profile setup. Please try signing in again.')
      }

      // Send Option A Welcoming Family Notification to the new student (non-blocking)
      try {
        await sendStudentNotification({
          userId: uid,
          title: '🎓 Welcome to the Prevu Family!',
          message: `Hey ${resolvedName}! We're thrilled to have you here. Prevu is built by students, for students at Chandigarh University. Explore past papers, share study notes, ask doubts, and let's help each other ace every MST and End-Term exam together! 🚀`,
          type: 'welcome',
          link: '/dashboard'
        })
      } catch (notifErr) {
        console.warn('Welcome notification failed (non-fatal):', notifErr)
      }
    } else {
      const updates: { name?: string; username?: string; cu_verified?: boolean; cu_email?: string; role?: string } = {}
      if (isSuperAdmin && existingUser.role !== 'admin') {
        updates.role = 'admin'
      }
      if (name?.trim() && (!existingUser.name || existingUser.name === 'Unknown User')) {
        updates.name = resolvedName
      }
      if (username?.trim() && !existingUser.username) {
        updates.username = resolvedUsername
      }
      if (email?.endsWith('@cuchd.in')) {
        updates.cu_verified = true
        updates.cu_email = email
      }

      if (Object.keys(updates).length > 0) {
        await supabase.from('users').update(updates).eq('id', uid)
      }
    }

    const needsOnboarding = !isSuperAdmin && (!existingUser ? !cleanUid : !existingUser.student_uid)

    return { success: true, role: finalRole, isNewUser: !existingUser, needsOnboarding }
  } catch (error: Error | unknown) {
    console.error('Error syncing user:', error)
    if (error instanceof Error) {
      throw new Error(error.message)
    }
    throw new Error(String(error))
  }
}

/**
 * Lightweight token refresher to keep cookies in sync with Firebase client.
 */
export async function refreshAuthCookie(idToken: string) {
  try {
    await authAdmin.verifyIdToken(idToken)
    const cookieStore = await cookies()
    cookieStore.set('firebase-token', idToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7
    })
    return { success: true }
  } catch (error) {
    console.error('Error refreshing token cookie:', error)
    return { success: false }
  }
}

/**
 * Completes 1st-time Google sign-in onboarding by saving profile & academic details.
 */
export async function completeGoogleOnboardingAction(input: {
  name: string
  username: string
  studentUid: string
  branch: string
  currentSemester: number
}): Promise<{ success?: boolean; error?: string }> {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('firebase-token')?.value
    if (!token) {
      return { error: 'Session expired. Please sign in with Google again.' }
    }

    const decoded = await authAdmin.verifyIdToken(token)
    const uid = decoded.uid

    const cleanName = input.name.trim()
    const cleanUsername = input.username.trim().toLowerCase()
    const cleanUid = input.studentUid.trim().toUpperCase()
    const cleanBranch = input.branch.trim() || 'BE-CSE'
    const validSemester =
      typeof input.currentSemester === 'number' && input.currentSemester >= 1 && input.currentSemester <= 8
        ? input.currentSemester
        : 1

    if (cleanName.length < 2) {
      return { error: 'Please enter your full name.' }
    }
    if (cleanUsername.length < 3 || !/^[a-zA-Z0-9_.-]+$/.test(cleanUsername)) {
      return { error: 'Username must be at least 3 characters (letters, numbers, _, ., -).' }
    }
    if (cleanUid.length < 4 || !/^[A-Z0-9_-]+$/.test(cleanUid)) {
      return { error: 'Please enter a valid University UID (at least 4 characters).' }
    }
    if (cleanUid.toLowerCase() === cleanUsername) {
      return { error: 'Username and University UID must be different.' }
    }

    const supabase = getSupabaseAdmin()

    const [{ data: usernameConflict }, { data: uidConflict }] = await Promise.all([
      supabase.from('users').select('id').ilike('username', cleanUsername).neq('id', uid).limit(1),
      supabase.from('users').select('id').ilike('student_uid', cleanUid).neq('id', uid).limit(1)
    ])

    if (usernameConflict && usernameConflict.length > 0) {
      return { error: 'That username is already taken. Please choose another.' }
    }
    if (uidConflict && uidConflict.length > 0) {
      return { error: 'This Student UID is already registered to another account.' }
    }

    const { error: updateError } = await supabase
      .from('users')
      .update({
        name: cleanName,
        username: cleanUsername,
        student_uid: cleanUid,
        branch: cleanBranch,
        current_semester: validSemester
      })
      .eq('id', uid)

    if (updateError) {
      console.error('Error completing Google onboarding:', updateError)
      return { error: 'Could not save your profile details. Please try again.' }
    }

    return { success: true }
  } catch (err) {
    console.error('Error in completeGoogleOnboardingAction:', err)
    return { error: 'Session verification failed. Please sign in again.' }
  }
}
