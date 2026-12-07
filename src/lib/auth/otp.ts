import crypto from 'crypto'
import nodemailer from 'nodemailer'

const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com',
  'tempmail.com',
  'temp-mail.org',
  '10minutemail.com',
  'guerrillamail.com',
  'guerrillamailblock.com',
  'yopmail.com',
  'trashmail.com',
  'fakeinbox.com',
  'dispostable.com',
  'getnada.com',
  'sharklasers.com',
  'maildrop.cc',
  'throwawaymail.com',
  'mintemail.com',
  'mohmal.com',
  'emailondeck.com',
  'tempail.com',
  'burnermail.io'
])

function getOtpSecret(): string {
  return (
    process.env.OTP_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.FIREBASE_PRIVATE_KEY ||
    'prevu-local-dev-otp-secret'
  )
}

export function isDisposableEmail(email: string): boolean {
  const domain = email.split('@')[1]?.toLowerCase().trim()
  if (!domain) return true
  return DISPOSABLE_DOMAINS.has(domain)
}

export function hashOtp(email: string, otp: string): string {
  return crypto
    .createHmac('sha256', getOtpSecret())
    .update(`${email.toLowerCase().trim()}:${otp.trim()}`)
    .digest('hex')
}

export function safeCompareHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  return crypto.timingSafeEqual(Buffer.from(a, 'hex'), Buffer.from(b, 'hex'))
}

export function signTokenPayload<T extends object>(payload: T): string {
  const json = JSON.stringify(payload)
  const data = Buffer.from(json, 'utf8').toString('base64url')
  const sig = crypto
    .createHmac('sha256', getOtpSecret())
    .update(data)
    .digest('base64url')
  return `${data}.${sig}`
}

export function verifyTokenPayload<T>(token: string): T | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 2) return null
    const [data, sig] = parts
    const expectedSig = crypto
      .createHmac('sha256', getOtpSecret())
      .update(data)
      .digest('base64url')

    const sigBuf = Buffer.from(sig, 'utf8')
    const expectedBuf = Buffer.from(expectedSig, 'utf8')
    if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
      return null
    }

    const decoded = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'))
    return decoded as T
  } catch {
    return null
  }
}

export async function sendOtpEmail(toEmail: string, otp: string): Promise<{ devMode?: boolean }> {
  const smtpUser = process.env.SMTP_USER
  const smtpPass = process.env.SMTP_PASS
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com'
  const smtpPort = Number(process.env.SMTP_PORT || 465)

  if (!smtpUser || !smtpPass) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn(`[Prevu OTP Dev Mode] SMTP_USER/SMTP_PASS not set. OTP for ${toEmail}: ${otp}`)
      return { devMode: true }
    }
    throw new Error('Email verification service is not configured (missing SMTP credentials).')
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass
    }
  })

  const fromAddress = process.env.SMTP_FROM || `"Prevu" <${smtpUser}>`

  await transporter.sendMail({
    from: fromAddress,
    to: toEmail,
    subject: `${otp} is your Prevu verification code`,
    text: `Your Prevu email verification code is: ${otp}\n\nThis code expires in 10 minutes. If you did not request this, you can safely ignore this email.`,
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; background: #0b0f17; color: #f8fafc; border-radius: 16px; border: 1px solid #1e293b;">
        <h2 style="margin: 0 0 8px; font-size: 20px; color: #22c55e;">Prevu Verification Code</h2>
        <p style="margin: 0 0 20px; font-size: 14px; color: #94a3b8;">
          Use the 6-digit code below to verify your email address and complete your student account registration.
        </p>
        <div style="background: #111827; border: 1px solid #334155; border-radius: 12px; padding: 18px; text-align: center; margin-bottom: 20px;">
          <span style="font-family: monospace; font-size: 32px; font-weight: 800; letter-spacing: 8px; color: #ffffff;">${otp}</span>
        </div>
        <p style="margin: 0; font-size: 12px; color: #64748b;">
          This code expires in <strong>10 minutes</strong>. Do not share this code with anyone.
        </p>
      </div>
    `
  })

  return {}
}

export async function sendAccountModerationEmail(params: {
  toEmail: string
  name?: string | null
  action: 'suspended' | 'revived' | 'duration_updated'
  reason?: string | null
  suspendedUntil?: string | null
  adminEmail?: string | null
}): Promise<{ sent: boolean; devMode?: boolean; error?: string }> {
  const { toEmail, name, action, reason, suspendedUntil } = params
  if (!toEmail) {
    return { sent: false, error: 'Missing recipient email' }
  }

  const smtpUser = process.env.SMTP_USER
  const smtpPass = process.env.SMTP_PASS
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com'
  const smtpPort = Number(process.env.SMTP_PORT || '465')
  const fromEmail = process.env.SMTP_FROM || smtpUser || 'Prevu <noreply@prevu.app>'

  if (!smtpUser || !smtpPass) {
    console.log(
      `[DEV MODERATION EMAIL] Action=${action} To=${toEmail} Until=${suspendedUntil || 'permanent'} Reason=${reason || 'N/A'}`
    )
    return { sent: false, devMode: true }
  }

  const displayName = name?.trim() || 'Student'
  const expiryText = suspendedUntil
    ? new Date(suspendedUntil).toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: 'Asia/Kolkata',
      }) + ' IST'
    : 'Permanent (Indefinite)'

  let subject = 'Prevu Account Notice'
  let headline = 'Account Status Update'
  let badgeColor = '#ef4444'
  let bodyMessage = ''

  if (action === 'suspended') {
    subject = 'Important: Your Prevu Account Has Been Suspended'
    headline = 'Account Suspended'
    badgeColor = '#ef4444'
    bodyMessage = `
      <p style="margin:0 0 14px;color:#cbd5e1;font-size:14px;line-height:1.6;">
        Hi ${displayName}, your Prevu account has been suspended by an administrator. During this period you will not be able to sign in or recreate an account using this email, Google account, or University UID.
      </p>
      <div style="background:#18181b;border:1px solid #27272a;border-radius:10px;padding:16px;margin:16px 0;">
        <p style="margin:0 0 8px;font-size:13px;color:#a1a1aa;"><strong style="color:#f4f4f5;">Duration / Expires:</strong> ${expiryText}</p>
        <p style="margin:0;font-size:13px;color:#a1a1aa;"><strong style="color:#f4f4f5;">Reason:</strong> ${reason?.trim() || 'Policy or academic integrity violation'}</p>
      </div>
      <p style="margin:14px 0 0;color:#94a3b8;font-size:12px;line-height:1.5;">
        If you believe this was a mistake, please contact the Prevu Admin Team to request a review.
      </p>
    `
  } else if (action === 'duration_updated') {
    subject = 'Prevu Account Suspension Duration Updated'
    headline = 'Suspension Duration Updated'
    badgeColor = '#f59e0b'
    bodyMessage = `
      <p style="margin:0 0 14px;color:#cbd5e1;font-size:14px;line-height:1.6;">
        Hi ${displayName}, an administrator has updated the suspension duration on your Prevu account.
      </p>
      <div style="background:#18181b;border:1px solid #27272a;border-radius:10px;padding:16px;margin:16px 0;">
        <p style="margin:0 0 8px;font-size:13px;color:#a1a1aa;"><strong style="color:#f4f4f5;">New Duration / Expires:</strong> ${expiryText}</p>
        <p style="margin:0;font-size:13px;color:#a1a1aa;"><strong style="color:#f4f4f5;">Reason:</strong> ${reason?.trim() || 'Policy or academic integrity violation'}</p>
      </div>
    `
  } else {
    subject = 'Good News: Your Prevu Account Has Been Revived'
    headline = 'Account Restored'
    badgeColor = '#22c55e'
    bodyMessage = `
      <p style="margin:0 0 14px;color:#cbd5e1;font-size:14px;line-height:1.6;">
        Hi ${displayName}, your Prevu account suspension has been lifted and your account is now active again. You can sign in normally.
      </p>
    `
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    })

    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      subject,
      html: `
        <div style="font-family:system-ui,-apple-system,sans-serif;max-width:520px;margin:0 auto;padding:24px;background:#09090b;color:#f4f4f5;border-radius:14px;border:1px solid #27272a;">
          <div style="display:inline-block;padding:4px 10px;border-radius:999px;background:${badgeColor}20;color:${badgeColor};font-size:11px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;margin-bottom:12px;">
            Prevu Security Notice
          </div>
          <h2 style="margin:0 0 14px;font-size:20px;color:#ffffff;">${headline}</h2>
          ${bodyMessage}
          <hr style="border:none;border-top:1px solid #27272a;margin:20px 0 12px;" />
          <p style="margin:0;color:#71717a;font-size:11px;">Prevu Platform • Chandigarh University</p>
        </div>
      `,
    })

    return { sent: true }
  } catch (err) {
    console.error('[MODERATION EMAIL ERROR]', err)
    return { sent: false, error: err instanceof Error ? err.message : 'Failed to send email' }
  }
}

export async function sendMigrationNoticeEmail(params: {
  toEmail: string
  name?: string | null
  newSiteUrl: string
}): Promise<{ sent: boolean; devMode?: boolean; error?: string }> {
  const { toEmail, name, newSiteUrl } = params
  if (!toEmail) return { sent: false, error: 'Missing recipient email' }

  const smtpUser = process.env.SMTP_USER
  const smtpPass = process.env.SMTP_PASS
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com'
  const smtpPort = Number(process.env.SMTP_PORT || '465')
  const fromEmail = process.env.SMTP_FROM || smtpUser || 'Prevu <noreply@prevu.app>'

  if (!smtpUser || !smtpPass) {
    console.log(`[DEV MIGRATION EMAIL] To=${toEmail} NewURL=${newSiteUrl}`)
    return { sent: false, devMode: true }
  }

  const displayName = name?.trim() || 'Scholar'
  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass },
    })

    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      subject: 'Save This Link: Prevu Has Moved to a Faster New Home!',
      html: `
        <div style="font-family:system-ui,-apple-system,sans-serif;max-width:520px;margin:0 auto;padding:24px;background:#09090b;color:#f4f4f5;border-radius:14px;border:1px solid #27272a;">
          <div style="display:inline-block;padding:4px 10px;border-radius:999px;background:#22c55e20;color:#4ade80;font-size:11px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;margin-bottom:12px;">
            Prevu Important Update
          </div>
          <h2 style="margin:0 0 12px;font-size:20px;color:#ffffff;">Prevu Has a New Official Link!</h2>
          <p style="margin:0 0 14px;color:#cbd5e1;font-size:14px;line-height:1.6;">
            Hi ${displayName}, we have upgraded Prevu to a faster server on Cloudflare so you can access PYQs, Notes, and CBT Arena without interruptions.
          </p>
          <p style="margin:0 0 16px;color:#cbd5e1;font-size:14px;line-height:1.6;">
            Please <strong>bookmark and save our new link</strong> in case the old Vercel link stops working:
          </p>
          <div style="background:#18181b;border:1px solid #238636;border-radius:10px;padding:16px;margin:16px 0;text-align:center;">
            <a href="${newSiteUrl}" style="display:inline-block;padding:10px 20px;background:#238636;color:#ffffff;text-decoration:none;border-radius:8px;font-weight:700;font-size:14px;">
              Open New Prevu (${newSiteUrl})
            </a>
          </div>
          <p style="margin:14px 0 0;color:#94a3b8;font-size:12px;line-height:1.5;">
            Your account, saved papers, and CBT scores are all automatically synced on the new link — just sign in as usual.
          </p>
          <hr style="border:none;border-top:1px solid #27272a;margin:20px 0 12px;" />
          <p style="margin:0;color:#71717a;font-size:11px;">Prevu Platform • Chandigarh University</p>
        </div>
      `,
    })
    return { sent: true }
  } catch (err) {
    console.error('[MIGRATION EMAIL ERROR]', err)
    return { sent: false, error: err instanceof Error ? err.message : 'Failed to send email' }
  }
}
