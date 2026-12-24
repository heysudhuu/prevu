'use client'

import { useState } from 'react'
import { createPaperRequest } from '@/app/dashboard/actions'
import {
  HelpCircle,
  Plus,
  UploadCloud,
  CheckCircle2,
  Loader2,
  AlertCircle,
  X
} from 'lucide-react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

interface PaperRequestsProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  requests: any[]
  autoOpenModal?: boolean
}

export default function PaperRequestsBoard({
  requests: initialRequests,
  autoOpenModal = false
}: PaperRequestsProps) {
  const [requests] = useState(initialRequests || [])
  const [showModal, setShowModal] = useState(autoOpenModal)

  // Form state
  const [subjectName, setSubjectName] = useState('')
  const [examType, setExamType] = useState('MST1')
  const [examYear, setExamYear] = useState<number>(new Date().getFullYear())
  const [semester, setSemester] = useState<number>(1)
  const [note, setNote] = useState('')

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    setIsSubmitting(true)

    const formData = new FormData()
    formData.append('subject_name', subjectName.trim())
    formData.append('exam_type', examType)
    formData.append('exam_year', String(examYear))
    formData.append('semester', String(semester))
    formData.append('note', note.trim())

    const res = await createPaperRequest(formData)

    setIsSubmitting(false)

    if (res.error) {
      setError(res.error)
    } else {
      setSuccess(true)
      setTimeout(() => {
        setSuccess(false)
        setShowModal(false)
        setSubjectName('')
        setNote('')
      }, 2000)
    }
  }

  return (
    <div className="space-y-5">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.07]">
        <div>
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <span>Missing paper requests</span>
            <span className="text-xs font-mono tabular-nums text-emerald-400">
              {requests.length}
            </span>
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5">
            Request a past paper you cannot find so batchmates can upload it.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#041109] text-xs font-semibold transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-3.5 h-3.5" strokeWidth={2} />
          <span>Request paper</span>
        </button>
      </div>

      {/* Request Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.18 }}
              className="w-full max-w-lg rounded-xl border border-white/[0.1] bg-[#080c0a] shadow-2xl overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-white/[0.07] flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <HelpCircle className="w-4 h-4 text-emerald-400" strokeWidth={1.6} />
                  <span>Request a past paper</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  aria-label="Close modal"
                  className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-white/[0.05] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.6} />
                </button>
              </div>

              <form id="request-form" onSubmit={handleSubmit} className="p-5 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-zinc-400">Subject name</label>
                  <input
                    type="text"
                    value={subjectName}
                    onChange={e => setSubjectName(e.target.value)}
                    placeholder="e.g. Operating Systems"
                    required
                    className="w-full h-9 px-3 bg-[#0d1210] border border-white/[0.08] focus:border-emerald-500/50 rounded-lg text-xs text-white placeholder:text-zinc-500 focus:outline-none transition-colors"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <div className="space-y-1.5">
                    <label className="text-xs text-zinc-400">Exam type</label>
                    <select
                      value={examType}
                      onChange={e => setExamType(e.target.value)}
                      className="w-full h-9 px-2.5 bg-[#0d1210] border border-white/[0.08] focus:border-emerald-500/50 rounded-lg text-xs text-white focus:outline-none"
                    >
                      <option value="MST1">MST 1</option>
                      <option value="MST2">MST 2</option>
                      <option value="EST">EST</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-zinc-400">Exam year</label>
                    <input
                      type="number"
                      value={examYear}
                      onChange={e => setExamYear(Number(e.target.value))}
                      required
                      min={2018}
                      max={new Date().getFullYear()}
                      className="w-full h-9 px-2.5 bg-[#0d1210] border border-white/[0.08] focus:border-emerald-500/50 rounded-lg text-xs text-white font-mono focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-zinc-400">Semester</label>
                    <select
                      value={semester}
                      onChange={e => setSemester(Number(e.target.value))}
                      className="w-full h-9 px-2.5 bg-[#0d1210] border border-white/[0.08] focus:border-emerald-500/50 rounded-lg text-xs text-white focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map(s => (
                        <option key={s} value={s}>Sem {s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-zinc-400">Notes (optional)</label>
                  <textarea
                    value={note}
                    onChange={e => setNote(e.target.value)}
                    placeholder="Set A or regular batch details"
                    rows={2}
                    className="w-full px-3 py-2 bg-[#0d1210] border border-white/[0.08] focus:border-emerald-500/50 rounded-lg text-xs text-white placeholder:text-zinc-500 focus:outline-none resize-none"
                  />
                </div>

                {error && (
                  <div className="p-2.5 bg-red-500/10 border border-red-500/20 rounded-lg text-xs text-red-300 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                    <span>{error}</span>
                  </div>
                )}

                {success && (
                  <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-xs text-emerald-300 flex items-center gap-2 font-medium">
                    <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                    <span>Request posted to the community board</span>
                  </div>
                )}
              </form>

              <div className="px-5 py-3.5 border-t border-white/[0.07] bg-[#0b100e] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="h-9 px-3.5 rounded-lg bg-transparent hover:bg-white/[0.05] border border-white/[0.09] text-zinc-300 text-xs font-medium transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="request-form"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-[#041109] text-xs font-semibold transition-colors cursor-pointer"
                >
                  {isSubmitting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Post request'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Requests Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {requests.length === 0 ? (
          <div className="col-span-full py-14 px-6 text-center border border-dashed border-white/[0.1] rounded-xl bg-[#080c0a]">
            <HelpCircle className="w-6 h-6 text-zinc-500 mx-auto mb-2.5" strokeWidth={1.6} />
            <h4 className="font-semibold text-sm text-white">No open requests</h4>
            <p className="text-xs text-zinc-400 mt-1">
              Click above to ask batchmates for a missing question paper.
            </p>
          </div>
        ) : (
          requests.map((req) => (
            <div
              key={req.id}
              className="p-4 rounded-xl bg-black/35 backdrop-blur-xl border border-white/[0.08] hover:border-emerald-500/35 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-md font-mono text-[11px] bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                    {req.exam_type} · {req.exam_year}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400">
                    +50 karma
                  </span>
                </div>

                <h4 className="font-medium text-sm text-zinc-100 leading-snug">
                  {req.subject_name}
                </h4>

                {req.note && (
                  <p className="text-xs text-zinc-400 bg-[#0d1210] px-2.5 py-2 rounded-lg border border-white/[0.05] leading-relaxed">
                    {req.note}
                  </p>
                )}

                <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-0.5">
                  <span className="font-mono">@{req.users?.username || 'student'}</span>
                  <span className="font-mono text-zinc-400">Sem {req.semester}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/[0.06]">
                <Link
                  href={`/upload?subject=${encodeURIComponent(req.subject_name)}&type=${req.exam_type}&sem=${req.semester}&year=${Math.ceil(req.semester / 2)}`}
                  className="w-full h-8 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/15 border border-emerald-500/20 text-emerald-300 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
                >
                  <UploadCloud className="w-3.5 h-3.5" strokeWidth={1.6} />
                  <span>Upload and claim</span>
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
