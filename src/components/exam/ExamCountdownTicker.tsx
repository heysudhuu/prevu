'use client'

import { useState, useEffect, useMemo } from 'react'
import { Clock, Calendar, ChevronDown, ChevronUp, Sparkles, BookOpen, Mail, Phone, Copy, Check } from 'lucide-react'
import Link from 'next/link'
import Counter from '@/components/ui/Counter'
import SplitFlapText from '@/components/ui/SplitFlapText'
import { CU_ACADEMIC_EVENTS, CuAcademicEvent, getUpcomingCuEvents } from '@/lib/cu-academic-calendar'
import { CU_CONTACTS, type ContactCategory } from '@/lib/data/cuContacts'

const CONTACT_GROUPS: { id: ContactCategory; label: string }[] = [
  { id: 'cumail', label: '🔐 CU Mail Login Issues' },
  { id: 'cse', label: '🎓 CSE Department' },
  { id: 'fees', label: '💸 Accounts & Fees' },
  { id: 'authorities', label: '🏛️ Higher Authorities' },
  { id: 'support', label: '📞 Student Help & Support' },
  { id: 'exams', label: '📝 Examination Queries' },
]

// Department of Computer Science & Engineering - Student Guidelines (Jul-Dec 2026)
const CSE_GUIDELINES = [
  { id: 1, title: 'CUIMS Timetable', text: 'Check section and timetable on CUIMS portal before classes.' },
  { id: 2, title: 'Class Blocks', text: 'Classes scheduled in 2 blocks (B3, B4: Level-9). Verify room on CUIMS.' },
  { id: 3, title: 'Main Gate Closing', text: 'Main gate closes daily sharp at 9:25 AM for all students.' },
  { id: 4, title: 'No Late Entry', text: 'No entry once class has started. Reach before commencement.' },
  { id: 5, title: 'ID Card Mandatory', text: 'Must wear university ID card at all times on campus.' },
  { id: 6, title: 'Mobile Phone Policy', text: 'Switch off or deposit mobile in front rack during class.' },
  { id: 7, title: 'No "Head Down"', text: 'No keeping head down during lecture or lab sessions.' },
  { id: 8, title: 'Wednesday Uniform', text: 'Wear official uniform every Wednesday & formals rest of week (₹200 fine).' },
  { id: 9, title: 'WhatsApp Group Rules', text: 'No loose talks in CR or class WhatsApp groups.' },
  { id: 10, title: 'Academic Coordinators', text: 'Contact Mentor/Coordinator for fee, registration or academic queries.' },
]

const ROTATING_HIGHLIGHTS: {
  id: 'calendar' | 'guidelines' | 'contacts'
  label: string
}[] = [
  { id: 'calendar', label: 'Academic Calendar' },
  { id: 'guidelines', label: 'CSE Guidelines' },
  { id: 'contacts', label: 'CU Mail IDs' },
]

export default function ExamCountdownTicker() {
  const [mounted, setMounted] = useState(false)
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [activeExam, setActiveExam] = useState<CuAcademicEvent>(CU_ACADEMIC_EVENTS[0])
  const [showSchedule, setShowSchedule] = useState(false)
  const [activeTab, setActiveTab] = useState<'calendar' | 'guidelines' | 'contacts'>('calendar')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [highlightIndex, setHighlightIndex] = useState(0)

  useEffect(() => {
    const cycle = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return
      setHighlightIndex((prev) => (prev + 1) % ROTATING_HIGHLIGHTS.length)
    }, 3500)
    return () => clearInterval(cycle)
  }, [])

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedId(id)
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev))
      }, 1500)
    } catch {
      // Clipboard API unavailable
    }
  }

  const upcomingEvents = useMemo(() => {
    const now = mounted ? Date.now() : new Date('2026-12-12T00:00:00+05:30').getTime()
    const list = CU_ACADEMIC_EVENTS.filter((e) => new Date(e.date).getTime() > now)
    return list.length > 0 ? list : CU_ACADEMIC_EVENTS.slice(-2)
  }, [mounted])

  useEffect(() => {
    setMounted(true)
    const now = Date.now()
    const upcoming = getUpcomingCuEvents(now, 1)[0] || CU_ACADEMIC_EVENTS[CU_ACADEMIC_EVENTS.length - 1]
    setActiveExam(upcoming)

    const updateCountdown = () => {
      const target = new Date(upcoming.date).getTime()
      const current = Date.now()
      const diff = target - current

      if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24))
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
        const minutes = Math.floor((diff / 1000 / 60) % 60)
        const seconds = Math.floor((diff / 1000) % 60)
        setTimeLeft({ days, hours, minutes, seconds })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }

    updateCountdown()
    const timer = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return
      updateCountdown()
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  if (!mounted) {
    return (
      <div className="h-7 w-28 rounded-xl bg-prevu-surface/60 border border-purple-500/20" />
    )
  }

  const activeHighlight = ROTATING_HIGHLIGHTS[highlightIndex]

  return (
    <div className="relative flex items-center gap-1.5">
      {/* Rotating Split-Flap Highlight Pill (Academic Calendar / CSE Guidelines / CU Mail IDs) */}
      <button
        type="button"
        onClick={() => {
          if (showSchedule && activeTab === activeHighlight.id) {
            setShowSchedule(false)
          } else {
            setActiveTab(activeHighlight.id)
            setShowSchedule(true)
          }
        }}
        className="hidden md:flex items-center gap-1.5 px-2 py-1 rounded-xl bg-[#16080b] border border-red-800/60 hover:border-red-600/80 shadow-sm transition-all duration-200 cursor-pointer text-xs"
        title={`Open ${activeHighlight.label}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse shrink-0" />
        <SplitFlapText
          text={activeHighlight.label}
          stepMs={42}
          staggerMs={20}
          flips={4}
        />
      </button>

      {/* Ticker Pill */}
      <button
        onClick={() => setShowSchedule(prev => !prev)}
        className="flex items-center gap-2 px-2.5 py-1 rounded-xl bg-[#16080b] border border-red-800/60 hover:border-red-600/80 shadow-sm transition-all duration-200 cursor-pointer text-xs group"
        title="View Chandigarh University Exam Schedule & Department Guidelines"
      >
        <div className="flex items-center gap-1.5 text-red-400 font-bold">
          <Clock className="w-3.5 h-3.5 text-red-500 group-hover:rotate-45 transition-transform" />
          <span className="hidden lg:inline">{activeExam.shortName} in</span>
          <span className="lg:hidden">{activeExam.shortName}:</span>
        </div>

        {/* Live Rolling Counter */}
        <div className="flex items-center gap-1 font-mono font-bold text-white text-[11px]">
          <span className="bg-red-950/70 border border-red-800/60 px-1.5 py-0.5 rounded text-red-200 inline-flex items-center gap-1 overflow-hidden">
            <Counter
              value={timeLeft.days}
              fontSize={11}
              fontWeight={700}
              duration={0.4}
              bounce={0.12}
              motionBlur={false}
              fade={0}
              intro={false}
              suffix="d"
            />
            <Counter
              value={timeLeft.hours}
              minDigits={2}
              fontSize={11}
              fontWeight={700}
              duration={0.4}
              bounce={0.12}
              motionBlur={false}
              fade={0}
              intro={false}
              suffix="h"
            />
            <span className="hidden sm:inline-flex items-center gap-1">
              <Counter
                value={timeLeft.minutes}
                minDigits={2}
                fontSize={11}
                fontWeight={700}
                duration={0.4}
                bounce={0.12}
                motionBlur={false}
                fade={0}
                intro={false}
                suffix="m"
              />
              <Counter
                value={timeLeft.seconds}
                minDigits={2}
                fontSize={11}
                fontWeight={700}
                duration={0.32}
                bounce={0.12}
                motionBlur={false}
                fade={0}
                intro={false}
                suffix="s"
              />
            </span>
          </span>
        </div>

        {showSchedule ? (
          <ChevronUp className="w-3 h-3 text-red-400" />
        ) : (
          <ChevronDown className="w-3 h-3 text-red-400" />
        )}
      </button>

      {/* Dropdown Exam Schedule & Guidelines Drawer */}
      {showSchedule && (
        <div 
          className="absolute right-0 top-full mt-2 w-[min(92vw,24rem)] rounded-2xl border border-red-800/50 bg-[#12080a]/98 backdrop-blur-2xl shadow-2xl p-4 z-50 space-y-3 animate-scale-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-red-900/40 pb-2.5">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-red-400" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  Chandigarh University
                </h4>
                <div className="text-[10px] text-prevu-text-muted">BE-CSE (2026 – 2027 Academic Calendar)</div>
              </div>
            </div>
            <span className="text-[10px] font-mono text-red-300 bg-red-950/60 px-2 py-0.5 rounded-full border border-red-800/50">
              Even Sem 2027
            </span>
          </div>

          {/* Tab Switcher */}
          <div className="flex p-0.5 rounded-xl bg-black/50 border border-red-900/40 text-[11px] font-semibold">
            <button
              onClick={() => setActiveTab('calendar')}
              className={`flex-1 py-1.5 rounded-lg text-center transition-all whitespace-nowrap ${
                activeTab === 'calendar'
                  ? 'bg-red-700 text-white shadow-sm'
                  : 'text-prevu-text-muted hover:text-white'
              }`}
            >
              📅 Calendar
            </button>
            <button
              onClick={() => setActiveTab('guidelines')}
              className={`flex-1 py-1.5 rounded-lg text-center transition-all whitespace-nowrap ${
                activeTab === 'guidelines'
                  ? 'bg-red-700 text-white shadow-sm'
                  : 'text-prevu-text-muted hover:text-white'
              }`}
            >
              📋 Guidelines
            </button>
            <button
              onClick={() => setActiveTab('contacts')}
              className={`flex-1 py-1.5 rounded-lg text-center transition-all whitespace-nowrap ${
                activeTab === 'contacts'
                  ? 'bg-red-700 text-white shadow-sm'
                  : 'text-prevu-text-muted hover:text-white'
              }`}
            >
              📧 Contacts
            </button>
          </div>

          {/* TAB 1: ACADEMIC EXAM CALENDAR */}
          {activeTab === 'calendar' ? (
            <div className="space-y-2.5">
              {/* Live Rolling Counter Card (Pinned at top) */}
              <div className="p-3 rounded-2xl border border-red-800/40 bg-red-950/20 space-y-2">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-mono uppercase tracking-wider text-red-400 font-bold">
                    Countdown · {activeExam.shortName}
                  </span>
                  <span className="font-mono text-prevu-text-muted">{activeExam.dateRangeLabel}</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5 text-center">
                  {[
                    { label: 'Days', val: timeLeft.days, min: 1 },
                    { label: 'Hrs', val: timeLeft.hours, min: 2 },
                    { label: 'Min', val: timeLeft.minutes, min: 2 },
                    { label: 'Sec', val: timeLeft.seconds, min: 2 },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="rounded-xl bg-black/50 border border-white/10 py-1.5 px-1 flex flex-col items-center justify-center"
                    >
                      <Counter
                        value={unit.val}
                        minDigits={unit.min}
                        fontSize={18}
                        fontWeight={700}
                        textColor="#ffffff"
                        duration={0.4}
                        bounce={0.16}
                        motionBlur={false}
                        intro={false}
                      />
                      <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-400 mt-0.5">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {upcomingEvents.map((exam, idx) => {
                  const isNext = idx === 0
                  const isSecond = idx === 1

                  return (
                    <div
                      key={exam.id}
                      className={`p-3 rounded-xl border transition-all space-y-1.5 ${
                        isNext
                          ? 'bg-red-950/35 border-red-700/60 shadow-md shadow-red-950/30'
                          : isSecond
                          ? 'bg-red-950/15 border-red-900/45'
                          : 'bg-white/[0.025] border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[9px] font-mono font-bold uppercase tracking-wider border ${
                            isNext
                              ? 'bg-red-950/90 text-red-300 border-red-700/60'
                              : isSecond
                              ? 'bg-red-950/60 text-red-400 border-red-900/50'
                              : 'bg-white/[0.05] text-neutral-400 border-white/10'
                          }`}
                        >
                          {isNext && <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse shrink-0" />}
                          {isSecond && <span className="w-1.5 h-1.5 rounded-full bg-red-400/70 shrink-0" />}
                          {isNext ? 'Next Up' : isSecond ? 'Upcoming #2' : exam.category}
                        </span>

                        <span className="text-[10px] font-mono font-medium text-red-200/90 bg-red-950/40 border border-red-900/40 px-2 py-0.5 rounded-md shrink-0 whitespace-nowrap">
                          {exam.dateRangeLabel}
                        </span>
                      </div>

                      <p className="text-xs font-semibold text-white leading-snug">
                        {exam.title}
                      </p>

                      {(exam.tentative || exam.searchQuery) && (
                        <div className="flex items-center justify-between pt-0.5 text-[10px]">
                          <span className="font-mono text-neutral-500">
                            {exam.tentative ? '*Tentative date' : ''}
                          </span>
                          {exam.searchQuery && (
                            <Link
                              href={`/browse?search=${exam.searchQuery}`}
                              onClick={() => setShowSchedule(false)}
                              className="text-red-400 hover:text-red-300 font-semibold flex items-center gap-1 ml-auto"
                            >
                              <BookOpen className="w-3 h-3" />
                              Revise Papers
                            </Link>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          ) : activeTab === 'guidelines' ? (
            /* TAB 2: DEPARTMENT GUIDELINES */
            <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
              <div className="text-[11px] text-red-300 bg-red-950/40 border border-red-800/40 p-2.5 rounded-xl">
                ⚠️ <strong>Key Reminder:</strong> Gate closes at <strong>9:25 AM</strong>. Uniform mandatory on <strong>Wednesdays</strong> (₹200 fine).
              </div>
              {CSE_GUIDELINES.map((item) => (
                <div key={item.id} className="p-2 rounded-xl bg-prevu-surface/40 border border-prevu-surface-light text-[11px]">
                  <span className="font-bold text-white mr-1.5">{item.id}. {item.title}:</span>
                  <span className="text-prevu-text-muted">{item.text}</span>
                </div>
              ))}
            </div>
          ) : (
            /* TAB 3: IMPORTANT CU CONTACTS & EMAIL IDS */
            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {CONTACT_GROUPS.map((group) => {
                const items = CU_CONTACTS.filter((c) => c.category === group.id)
                if (items.length === 0) return null
                return (
                  <div key={group.id} className="space-y-1">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-red-300/90 px-0.5">
                      {group.label}
                    </div>
                    {items.map((item) => {
                      const isCopied = copiedId === item.id
                      const href =
                        item.type === 'phone'
                          ? `tel:${item.value.replace(/[^0-9+]/g, '')}`
                          : `mailto:${item.value}`
                      return (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-2 p-2 rounded-xl bg-white/[0.03] border border-red-900/35 hover:border-red-700/60 transition-colors"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[11px] font-semibold text-white truncate">
                                {item.role}
                              </span>
                            </div>
                            <a
                              href={href}
                              className="inline-flex items-center gap-1 text-[10.5px] font-mono text-red-300 hover:text-red-200 truncate max-w-full"
                            >
                              {item.type === 'phone' ? (
                                <Phone className="w-2.5 h-2.5 shrink-0" />
                              ) : (
                                <Mail className="w-2.5 h-2.5 shrink-0" />
                              )}
                              <span className="truncate">{item.value}</span>
                            </a>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopy(item.id, item.value)}
                            aria-label={`Copy ${item.value}`}
                            className="h-6 w-6 shrink-0 inline-flex items-center justify-center rounded-md border border-red-900/50 bg-black/40 text-red-300 hover:border-red-600 hover:text-white transition-colors"
                          >
                            {isCopied ? (
                              <Check className="w-3 h-3 text-emerald-400" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </button>
                        </div>
                      )
                    })}
                  </div>
                )
              })}
            </div>
          )}

          <div className="pt-2 border-t border-prevu-surface-light flex items-center justify-between">
            <span className="text-[11px] text-prevu-text-muted flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-yellow-400" />
              <span>{activeTab === 'contacts' ? 'Official CU Directory' : 'Target 8.5+ CGPA'}</span>
            </span>
            <Link
              href={activeTab === 'contacts' ? '/contacts' : '/exam-prep'}
              onClick={() => setShowSchedule(false)}
              className="text-xs font-bold text-red-400 hover:text-red-300"
            >
              {activeTab === 'contacts' ? 'Open Full Directory →' : 'Open Exam Prep Hub →'}
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
