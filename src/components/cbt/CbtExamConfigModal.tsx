'use client'

import React, { useState, useMemo, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { CbtSubject } from '@/lib/cbt/types'
import {
  Sparkles,
  Clock,
  AlertCircle,
  ArrowRight,
  X,
  Zap,
  ShieldCheck,
  Shuffle,
  Target,
  CheckCircle2,
  Play
} from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface CbtExamConfigModalProps {
  subject: CbtSubject
  isOpen: boolean
  onClose: () => void
  initialTopicId?: string
  onStartExam: (config: {
    questionCount: number
    timeLimitMinutes: number
    shuffleQuestions: boolean
    selectedTopic?: string
  }) => void
}

export default function CbtExamConfigModal({
  subject,
  isOpen,
  onClose,
  initialTopicId = 'all',
  onStartExam
}: CbtExamConfigModalProps) {
  const topicsOnly = useMemo(
    () => subject.topicsList?.filter(t => t.id !== 'all') || [],
    [subject.topicsList]
  )
  const hasTopics = topicsOnly.length > 0

  const [selectedTopic, setSelectedTopic] = useState<string>(initialTopicId)

  const [isMounted, setIsMounted] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (isOpen) {
      setSelectedTopic(initialTopicId || 'all')
    }
  }, [isOpen, initialTopicId])

  const activeTopicObj = useMemo(() => {
    if (!hasTopics || selectedTopic === 'all') return null
    return topicsOnly.find(t => t.id === selectedTopic) || null
  }, [hasTopics, selectedTopic, topicsOnly])

  const maxAvailable = useMemo(() => {
    if (activeTopicObj) return activeTopicObj.count
    return subject.totalQuestions || 20
  }, [activeTopicObj, subject.totalQuestions])

  const [questionCount, setQuestionCount] = useState<number>(maxAvailable)
  const [customInput, setCustomInput] = useState<string>('')
  const [shuffleQuestions, setShuffleQuestions] = useState<boolean>(true)
  const [exceededNotice, setExceededNotice] = useState<string | null>(null)

  useEffect(() => {
    setQuestionCount(maxAvailable)
    setCustomInput('')
  }, [maxAvailable])

  const maxAllowedMinutes = useMemo(() => Math.max(5, questionCount * 2), [questionCount])
  const defaultMinutes = useMemo(() => Math.max(5, Math.round(questionCount * 1.5)), [questionCount])
  const [timeLimitMinutes, setTimeLimitMinutes] = useState<number>(defaultMinutes)

  useEffect(() => {
    setTimeLimitMinutes(Math.max(5, Math.round(questionCount * 1.5)))
  }, [questionCount])

  const countPresets = useMemo(() => {
    if (maxAvailable <= 5) {
      return [{ label: `All ${maxAvailable} Qs`, count: maxAvailable }]
    }
    if (maxAvailable <= 10) {
      return [
        { label: '5 Qs • Quick', count: 5 },
        { label: `All ${maxAvailable} Qs`, count: maxAvailable }
      ]
    }
    if (maxAvailable <= 20) {
      return [
        { label: '5 Qs • Quick', count: 5 },
        { label: '10 Qs • Normal', count: 10 },
        { label: '15 Qs • Deep', count: 15 },
        { label: `All ${maxAvailable} Qs`, count: maxAvailable }
      ]
    }
    return [
      { label: '15 Qs • Quick', count: 15 },
      { label: '25 Qs • Normal', count: 25 },
      { label: '50 Qs • Long', count: 50 },
      { label: `All ${maxAvailable} Qs`, count: maxAvailable }
    ]
  }, [maxAvailable])

  if (!isOpen) return null

  const handleTopicChange = (topicId: string) => {
    setSelectedTopic(topicId)
    setExceededNotice(null)
    const topicCount =
      topicId === 'all'
        ? subject.totalQuestions || 20
        : topicsOnly.find(t => t.id === topicId)?.count || 5
    setQuestionCount(topicCount)
  }

  const handleSelectCount = (count: number) => {
    setExceededNotice(null)
    setCustomInput('')
    const target = Math.min(count, maxAvailable)
    setQuestionCount(target)
    setTimeLimitMinutes(Math.max(5, Math.round(target * 1.5)))
  }

  const handleCustomCountChange = (val: string) => {
    setCustomInput(val)
    const num = parseInt(val, 10)
    if (isNaN(num) || num <= 0) return

    if (num > maxAvailable) {
      setQuestionCount(maxAvailable)
      setTimeLimitMinutes(Math.max(5, Math.round(maxAvailable * 1.5)))
      setExceededNotice(
        `This topic has ${maxAvailable} questions, so we set your test to all ${maxAvailable} questions.`
      )
    } else {
      setExceededNotice(null)
      setQuestionCount(num)
      setTimeLimitMinutes(Math.max(5, Math.round(num * 1.5)))
    }
  }

  const handleTimeChange = (mins: number) => {
    const clamped = Math.min(Math.max(5, mins), maxAllowedMinutes)
    setTimeLimitMinutes(clamped)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onStartExam({
      questionCount,
      timeLimitMinutes,
      shuffleQuestions,
      selectedTopic
    })
  }

  const minPaceMinutes = Math.max(5, Math.round(questionCount * 0.5))

  if (!isMounted) return null

  return createPortal(
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-5 bg-black/85 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
        className={`relative w-full ${
          hasTopics ? 'max-w-5xl' : 'max-w-3xl'
        } max-h-[92dvh] flex flex-col bg-prevu-surface border-t sm:border border-prevu-surface-light rounded-t-3xl sm:rounded-3xl shadow-2xl text-prevu-text overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1 w-full bg-gradient-to-r from-cyan-400 via-prevu-accent to-purple-500 shrink-0" />

        {/* HEADER */}
        <div className="px-4 py-3.5 sm:px-7 sm:py-4 border-b border-prevu-surface-light/70 flex items-start sm:items-center justify-between gap-3 bg-prevu-bg/40 shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-prevu-accent/15 text-prevu-accent border border-prevu-accent/30">
                <Sparkles className="w-3 h-3" />
                {subject.categoryLabel}
              </span>
              <span className="text-xs font-mono font-bold text-cyan-300">{subject.code}</span>
              <span className="text-xs text-prevu-text-muted">• {maxAvailable} questions ready</span>
            </div>
            <h2 className="text-base sm:text-2xl font-bold text-white tracking-tight leading-snug">
              Set Up Your Test — {subject.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close test setup"
            className="p-2 rounded-xl bg-prevu-surface-light/60 hover:bg-prevu-surface-light text-prevu-text-muted hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* LANDSCAPE TWO-COLUMN SETUP */}
        <form onSubmit={handleSubmit} className="flex-1 flex flex-col min-h-0">
          <div className="flex-1 overflow-y-auto p-5 sm:p-6">
            <div className={`grid grid-cols-1 ${hasTopics ? 'lg:grid-cols-12' : 'lg:grid-cols-2'} gap-6 items-start`}>
              {/* LEFT: TOPIC / CHAPTER SELECTION */}
              {hasTopics && (
                <div className="lg:col-span-7 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white flex items-center gap-1.5">
                      <Target className="w-4 h-4 text-cyan-400" />
                      <span>1. What do you want to practice?</span>
                    </span>
                    <span className="text-[11px] text-cyan-300 font-medium">
                      {selectedTopic === 'all' ? 'All chapters included' : 'Single chapter only'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleTopicChange('all')}
                    className={`w-full p-3.5 rounded-2xl text-left border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      selectedTopic === 'all'
                        ? 'bg-prevu-accent/20 border-prevu-accent text-white shadow-md shadow-prevu-accent/15 ring-1 ring-prevu-accent'
                        : 'bg-prevu-bg/65 border-prevu-surface-light text-prevu-text-muted hover:text-white hover:border-prevu-accent/40'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                          selectedTopic === 'all'
                            ? 'bg-prevu-accent text-white'
                            : 'bg-prevu-surface text-cyan-400 border border-prevu-surface-light'
                        }`}
                      >
                        <Shuffle className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-bold text-white">Mix Questions From All Topics</div>
                        <div className="text-[11px] text-prevu-text-muted">
                          Best for full-syllabus exam practice ({topicsOnly.length} topics)
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-prevu-bg border border-prevu-surface-light text-cyan-300 shrink-0">
                      {subject.totalQuestions} Qs
                    </span>
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:max-h-[340px] sm:overflow-y-auto sm:pr-1 scrollbar-thin scrollbar-thumb-prevu-surface-light">
                    {topicsOnly.map(t => {
                      const isSelected = selectedTopic === t.id
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => handleTopicChange(t.id)}
                          className={`p-3.5 rounded-2xl text-left border transition-all cursor-pointer flex flex-col gap-1.5 ${
                            isSelected
                              ? 'bg-prevu-accent/20 border-prevu-accent text-white shadow-md shadow-prevu-accent/15 ring-1 ring-prevu-accent'
                              : 'bg-prevu-bg/65 border-prevu-surface-light text-prevu-text-muted hover:text-white hover:border-cyan-500/40'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2 w-full">
                            <div className="text-xs font-bold text-white leading-snug">{t.name}</div>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-md border shrink-0 whitespace-nowrap ${
                                isSelected
                                  ? 'bg-prevu-accent text-white border-prevu-accent'
                                  : 'bg-prevu-surface border-prevu-surface-light text-cyan-300'
                              }`}
                            >
                              {t.count} Qs
                            </span>
                          </div>
                          {t.description && (
                            <div className="text-[11px] text-prevu-text-muted leading-relaxed">{t.description}</div>
                          )}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* RIGHT: QUESTION COUNT, TIMER & SHUFFLE */}
              <div className={`${hasTopics ? 'lg:col-span-5' : 'lg:col-span-2 grid grid-cols-1 lg:grid-cols-2 gap-6'} space-y-4`}>
                <div className="p-4 rounded-2xl bg-prevu-bg/60 border border-prevu-surface-light space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <label className="font-bold text-white">
                      {hasTopics ? '2. How many questions?' : '1. How many questions?'}
                    </label>
                    <span className="text-[11px] text-prevu-text-muted">
                      Up to <strong className="text-cyan-300">{maxAvailable}</strong> available
                    </span>
                  </div>

                  <div
                    className={`grid gap-2 ${
                      countPresets.length === 1
                        ? 'grid-cols-1'
                        : countPresets.length === 2
                          ? 'grid-cols-2'
                          : countPresets.length === 3
                            ? 'grid-cols-3'
                            : 'grid-cols-2'
                    }`}
                  >
                    {countPresets.map((preset, idx) => {
                      const isSelected = questionCount === preset.count && !customInput
                      return (
                        <button
                          key={`${preset.count}-${idx}`}
                          type="button"
                          onClick={() => handleSelectCount(preset.count)}
                          className={`py-2.5 px-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer border text-center ${
                            isSelected
                              ? 'bg-prevu-accent text-white border-prevu-accent shadow-md shadow-prevu-accent/25'
                              : 'bg-prevu-surface/80 border-prevu-surface-light text-prevu-text-muted hover:text-white hover:border-prevu-accent/40'
                          }`}
                        >
                          {preset.label}
                        </button>
                      )
                    })}
                  </div>

                  {maxAvailable > 5 && (
                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-prevu-surface-light/40">
                      <span className="text-[11px] text-prevu-text-muted">Or enter any number (3 to {maxAvailable}):</span>
                      <input
                        type="number"
                        min={3}
                        max={maxAvailable}
                        value={customInput}
                        onChange={(e) => handleCustomCountChange(e.target.value)}
                        placeholder={`${questionCount}`}
                        className="w-20 px-2.5 py-1 bg-prevu-surface border border-prevu-surface-light rounded-lg text-xs text-white font-mono placeholder:text-prevu-text-muted/50 focus:border-prevu-accent focus:outline-none text-center"
                      />
                    </div>
                  )}

                  {exceededNotice && (
                    <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] flex items-start gap-2">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-amber-400 mt-0.5" />
                      <span>{exceededNotice}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-3.5">
                  <div className="p-4 rounded-2xl bg-prevu-bg/60 border border-prevu-surface-light space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <label className="font-bold text-white flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{hasTopics ? '3. How much time do you want?' : '2. How much time do you want?'}</span>
                      </label>
                      <span className="text-cyan-300 font-bold text-sm">{timeLimitMinutes} mins</span>
                    </div>

                    <div className="space-y-1">
                      <input
                        type="range"
                        min={minPaceMinutes}
                        max={maxAllowedMinutes}
                        step={1}
                        value={timeLimitMinutes}
                        onChange={(e) => handleTimeChange(parseInt(e.target.value, 10))}
                        className="w-full h-2 bg-prevu-surface rounded-lg appearance-none cursor-pointer accent-prevu-accent"
                      />
                      <div className="flex justify-between text-[10px] text-prevu-text-muted">
                        <span>Fast ({minPaceMinutes}m)</span>
                        <span>Normal ({Math.max(5, Math.round(questionCount * 1.5))}m)</span>
                        <span>Relaxed ({maxAllowedMinutes}m)</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5 pt-1">
                      <button
                        type="button"
                        onClick={() => handleTimeChange(Math.round(questionCount * 1))}
                        className="px-2 py-1.5 rounded-xl text-[11px] bg-prevu-surface border border-prevu-surface-light text-prevu-text-muted hover:text-white hover:border-cyan-400/40 cursor-pointer"
                      >
                        ⚡ Fast ({Math.max(5, questionCount)}m)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleTimeChange(Math.round(questionCount * 1.5))}
                        className="px-2 py-1.5 rounded-xl text-[11px] bg-prevu-surface border border-prevu-surface-light text-prevu-text-muted hover:text-white hover:border-cyan-400/40 cursor-pointer"
                      >
                        🎯 Normal ({Math.max(5, Math.round(questionCount * 1.5))}m)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleTimeChange(maxAllowedMinutes)}
                        className="px-2 py-1.5 rounded-xl text-[11px] bg-prevu-surface border border-prevu-surface-light text-prevu-text-muted hover:text-white hover:border-cyan-400/40 cursor-pointer"
                      >
                        🛡️ Relaxed ({maxAllowedMinutes}m)
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-prevu-bg/60 border border-prevu-surface-light text-xs">
                    <div className="flex items-center gap-2">
                      <Zap className="w-3.5 h-3.5 text-prevu-accent shrink-0" />
                      <span className="text-prevu-text font-medium">Shuffle question order each time</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer shrink-0">
                      <input
                        type="checkbox"
                        checked={shuffleQuestions}
                        onChange={(e) => setShuffleQuestions(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-prevu-surface-light peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-prevu-accent"></div>
                    </label>
                  </div>

                  <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-[11px] text-amber-200/90 leading-relaxed">
                    <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-amber-300">Note:</strong> Spot a typo or wrong answer during the test? Report it and it won&apos;t count against your score.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CLEAR SUMMARY & START BAR */}
          <div className="px-4 py-3.5 sm:px-6 sm:py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:pb-4 bg-prevu-bg/95 border-t border-prevu-surface-light/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-prevu-text-muted">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Ready:</span>
              <span className="text-white font-semibold">
                {activeTopicObj ? activeTopicObj.name : 'All Topics'}
              </span>
              <span>•</span>
              <span className="text-emerald-400 font-bold">{questionCount} Questions</span>
              <span>•</span>
              <span className="text-cyan-300 font-bold">{timeLimitMinutes} Minutes</span>
            </div>

            <div className="flex items-center justify-end gap-2.5 shrink-0">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="text-xs h-10 px-4 border-prevu-surface-light rounded-xl cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 sm:flex-none justify-center text-xs sm:text-sm h-10 px-6 font-bold bg-gradient-to-r from-prevu-accent to-purple-600 text-white hover:opacity-95 shadow-lg shadow-prevu-accent/25 rounded-xl flex items-center gap-2 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Start Test Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        </form>
      </motion.div>
    </motion.div>,
    document.body
  )
}
