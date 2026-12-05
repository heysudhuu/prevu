'use client'

import React, { useState, useEffect } from 'react'
import {
  User,
  AtSign,
  Hash,
  GraduationCap,
  Layers,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ArrowRight
} from 'lucide-react'
import {
  completeGoogleOnboardingAction,
  checkUsernameAvailable,
  checkStudentUidAvailable
} from '@/app/login/actions'
import { Button } from '@/components/ui/Button'

interface OnboardingFormProps {
  initialName: string
  initialUsername: string
  initialBranch: string
  initialSemester: number
  email: string
  redirectTo: string
}

export default function OnboardingForm({
  initialName,
  initialUsername,
  initialBranch,
  initialSemester,
  email,
  redirectTo
}: OnboardingFormProps) {
  const [name, setName] = useState(initialName)
  const [username, setUsername] = useState(initialUsername)
  const [studentUid, setStudentUid] = useState('')
  const [branch, setBranch] = useState(initialBranch || 'BE-CSE')
  const [currentSemester, setCurrentSemester] = useState<number>(initialSemester || 1)

  const [usernameStatus, setUsernameStatus] = useState<'idle' | 'checking' | 'available' | 'taken' | 'invalid'>('idle')
  const [usernameHint, setUsernameHint] = useState('')
  const [uidStatus, setUidStatus] = useState<'idle' | 'checking' | 'available' | 'taken' | 'invalid'>('idle')
  const [uidHint, setUidHint] = useState('')

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const clean = username.trim().toLowerCase()
    if (!clean) {
      setUsernameStatus('idle')
      setUsernameHint('')
      return
    }
    if (clean === initialUsername.trim().toLowerCase() && clean.length >= 3) {
      setUsernameStatus('available')
      setUsernameHint('')
      return
    }
    if (clean.length < 3) {
      setUsernameStatus('invalid')
      setUsernameHint('At least 3 characters')
      return
    }
    if (!/^[a-zA-Z0-9_.-]+$/.test(clean)) {
      setUsernameStatus('invalid')
      setUsernameHint('Letters, numbers, _, ., - only')
      return
    }
    if (studentUid.trim() && clean === studentUid.trim().toLowerCase()) {
      setUsernameStatus('invalid')
      setUsernameHint('Must differ from University UID')
      return
    }

    setUsernameStatus('checking')
    const timer = setTimeout(async () => {
      const res = await checkUsernameAvailable(clean)
      if (res.available) {
        setUsernameStatus('available')
        setUsernameHint('')
      } else {
        setUsernameStatus('taken')
        setUsernameHint(res.error || 'Username already taken')
      }
    }, 350)

    return () => clearTimeout(timer)
  }, [username, initialUsername, studentUid])

  useEffect(() => {
    const clean = studentUid.trim().toUpperCase()
    if (!clean) {
      setUidStatus('idle')
      setUidHint('')
      return
    }
    if (clean.length < 4) {
      setUidStatus('invalid')
      setUidHint('At least 4 characters')
      return
    }
    if (!/^[A-Z0-9_-]+$/.test(clean)) {
      setUidStatus('invalid')
      setUidHint('Letters, numbers & hyphens only')
      return
    }
    if (username.trim() && clean.toLowerCase() === username.trim().toLowerCase()) {
      setUidStatus('invalid')
      setUidHint('Must differ from Username')
      return
    }

    setUidStatus('checking')
    const timer = setTimeout(async () => {
      const res = await checkStudentUidAvailable(clean)
      if (res.available) {
        setUidStatus('available')
        setUidHint('')
      } else {
        setUidStatus('taken')
        setUidHint(res.error || 'UID already registered')
      }
    }, 350)

    return () => clearTimeout(timer)
  }, [studentUid, username])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')

    if (name.trim().length < 2) {
      setError('Please enter your full name.')
      return
    }
    if (usernameStatus === 'taken' || usernameStatus === 'invalid') {
      setError(usernameHint || 'Please choose a valid, available username.')
      return
    }
    if (!studentUid.trim() || uidStatus === 'taken' || uidStatus === 'invalid') {
      setError(uidHint || 'Please enter a valid University UID.')
      return
    }

    setLoading(true)
    try {
      const res = await completeGoogleOnboardingAction({
        name: name.trim(),
        username: username.trim().toLowerCase(),
        studentUid: studentUid.trim().toUpperCase(),
        branch,
        currentSemester
      })

      if (res.error) {
        setError(res.error)
        setLoading(false)
        return
      }

      window.location.assign(redirectTo || '/dashboard')
    } catch {
      setError('Something went wrong saving your profile. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md bg-prevu-surface border border-prevu-surface-light rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>1-Time Profile Setup</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-prevu-text tracking-tight">
          Complete Your Academic Profile
        </h1>
        <p className="text-xs text-prevu-text-muted">
          Signed in as <span className="text-prevu-text font-mono">{email}</span>. Fill this out once—future Google logins will go straight to your dashboard.
        </p>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-prevu-text-muted" htmlFor="onboard-name">
            Full Name
          </label>
          <div className="relative">
            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-prevu-text-muted" />
            <input
              id="onboard-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sudhanshu Yadav"
              required
              className="w-full pl-10 pr-4 py-2.5 bg-prevu-bg border border-prevu-surface-light rounded-xl text-sm text-prevu-text placeholder:text-prevu-text-muted/50 focus:outline-none focus:border-prevu-accent transition-colors"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-medium text-prevu-text-muted" htmlFor="onboard-username">
              Username
            </label>
            {usernameStatus !== 'idle' && (
              <span
                className={`text-[11px] font-mono ${
                  usernameStatus === 'available'
                    ? 'text-emerald-400'
                    : usernameStatus === 'checking'
                    ? 'text-prevu-text-muted'
                    : 'text-red-400'
                }`}
              >
                {usernameStatus === 'available'
                  ? '✓ Available'
                  : usernameStatus === 'checking'
                  ? 'Checking...'
                  : usernameHint}
              </span>
            )}
          </div>
          <div className="relative">
            <AtSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-prevu-text-muted" />
            <input
              id="onboard-username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/\s+/g, ''))}
              placeholder="e.g. alex_cu"
              required
              className={`w-full pl-10 pr-4 py-2.5 bg-prevu-bg border rounded-xl text-sm text-prevu-text placeholder:text-prevu-text-muted/50 focus:outline-none transition-colors font-mono ${
                usernameStatus === 'available'
                  ? 'border-emerald-500/50 focus:border-emerald-400'
                  : usernameStatus === 'taken' || usernameStatus === 'invalid'
                  ? 'border-red-500/50 focus:border-red-400'
                  : 'border-prevu-surface-light focus:border-prevu-accent'
              }`}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-medium text-prevu-text-muted" htmlFor="onboard-uid">
              University UID
            </label>
            {uidStatus !== 'idle' && (
              <span
                className={`text-[11px] font-mono ${
                  uidStatus === 'available'
                    ? 'text-emerald-400'
                    : uidStatus === 'checking'
                    ? 'text-prevu-text-muted'
                    : 'text-red-400'
                }`}
              >
                {uidStatus === 'available'
                  ? '✓ Available'
                  : uidStatus === 'checking'
                  ? 'Checking...'
                  : uidHint}
              </span>
            )}
          </div>
          <div className="relative">
            <Hash className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-prevu-text-muted" />
            <input
              id="onboard-uid"
              type="text"
              value={studentUid}
              onChange={(e) => setStudentUid(e.target.value.toUpperCase().replace(/\s+/g, ''))}
              placeholder="e.g. 23BCS14344"
              required
              className={`w-full pl-10 pr-4 py-2.5 bg-prevu-bg border rounded-xl text-sm text-prevu-text placeholder:text-prevu-text-muted/50 focus:outline-none transition-colors font-mono uppercase ${
                uidStatus === 'available'
                  ? 'border-emerald-500/50 focus:border-emerald-400'
                  : uidStatus === 'taken' || uidStatus === 'invalid'
                  ? 'border-red-500/50 focus:border-red-400'
                  : 'border-prevu-surface-light focus:border-prevu-accent'
              }`}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-prevu-text-muted" htmlFor="onboard-branch">
              Department / Course
            </label>
            <div className="relative">
              <GraduationCap className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-prevu-text-muted pointer-events-none" />
              <select
                id="onboard-branch"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 bg-prevu-bg border border-prevu-surface-light rounded-xl text-sm text-prevu-text focus:outline-none focus:border-prevu-accent transition-colors"
              >
                <option value="BE-CSE">BE-CSE (Core)</option>
                <option value="CSE-AIML">BE-CSE (AI &amp; ML)</option>
                <option value="CSE-DS">BE-CSE (Data Science)</option>
                <option value="CSE-CLOUD">BE-CSE (Cloud &amp; DevOps)</option>
                <option value="CSE-CYBER">BE-CSE (Cyber Security)</option>
                <option value="CSE-IOT">BE-CSE (IoT)</option>
                <option value="IT">Information Technology (IT)</option>
                <option value="OTHER">Other Engineering / Non-CSE</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-prevu-text-muted" htmlFor="onboard-semester">
              Year &amp; Semester
            </label>
            <div className="relative">
              <Layers className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-prevu-text-muted pointer-events-none" />
              <select
                id="onboard-semester"
                value={currentSemester}
                onChange={(e) => setCurrentSemester(Number(e.target.value))}
                className="w-full pl-10 pr-3 py-2.5 bg-prevu-bg border border-prevu-surface-light rounded-xl text-sm text-prevu-text focus:outline-none focus:border-prevu-accent transition-colors"
              >
                <option value={1}>1st Year • Semester 1</option>
                <option value={2}>1st Year • Semester 2</option>
                <option value={3}>2nd Year • Semester 3</option>
                <option value={4}>2nd Year • Semester 4</option>
                <option value={5}>3rd Year • Semester 5</option>
                <option value={6}>3rd Year • Semester 6</option>
                <option value={7}>4th Year • Semester 7</option>
                <option value={8}>4th Year • Semester 8</option>
              </select>
            </div>
          </div>
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full h-11 rounded-xl bg-prevu-accent hover:bg-prevu-accent/90 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-prevu-accent/20"
        >
          {loading ? (
            <span>Saving Profile...</span>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>Save &amp; Continue to Prevu</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </Button>
      </form>
    </div>
  )
}
