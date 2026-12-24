'use client'

import { useState } from 'react'
import { toggleBookmark } from '@/app/dashboard/actions'
import { ExternalLink, Download, Trash2, Bookmark } from 'lucide-react'
import Link from 'next/link'

interface SavedPapersProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  resources: any[]
}

export default function SavedPapersList({ resources: initialResources }: SavedPapersProps) {
  const [resources, setResources] = useState(initialResources || [])
  const [removingId, setRemovingId] = useState<string | null>(null)

  const handleRemoveBookmark = async (resourceId: string) => {
    setRemovingId(resourceId)
    await toggleBookmark(resourceId)
    setResources(prev => prev.filter(r => r.id !== resourceId))
    setRemovingId(null)
  }

  if (resources.length === 0) {
    return (
      <div className="py-16 px-6 text-center border border-dashed border-white/[0.1] rounded-xl bg-[#080c0a]">
        <div className="w-11 h-11 rounded-xl bg-[#0d1210] border border-white/[0.08] flex items-center justify-center mx-auto mb-3 text-zinc-400">
          <Bookmark className="w-5 h-5" strokeWidth={1.6} />
        </div>
        <h3 className="text-sm font-semibold text-white">No saved papers yet</h3>
        <p className="text-xs text-zinc-400 mt-1 max-w-sm mx-auto leading-relaxed">
          Bookmark any question paper while browsing to keep it ready for quick revision before exams.
        </p>
        <Link
          href="/browse"
          className="inline-flex items-center justify-center h-9 px-4 mt-5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#041109] text-xs font-semibold transition-colors"
        >
          Browse archive
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-0.5">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-white">Saved papers</h3>
          <span className="text-xs font-mono tabular-nums text-emerald-400">{resources.length}</span>
        </div>
        <Link
          href="/browse"
          className="text-xs text-zinc-400 hover:text-emerald-300 transition-colors"
        >
          Add more
        </Link>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-black/35 backdrop-blur-xl">
        <table className="w-full text-left text-xs border-collapse">
          <thead className="bg-[#0b100e] text-zinc-500 border-b border-white/[0.07]">
            <tr>
              <th className="px-4 py-3 font-medium">Subject</th>
              <th className="px-4 py-3 font-medium">Exam</th>
              <th className="px-4 py-3 font-medium">Semester</th>
              <th className="px-4 py-3 font-medium">Uploader</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.05]">
            {resources.map((resource) => (
              <tr key={resource.id} className="hover:bg-white/[0.025] transition-colors group">
                <td className="px-4 py-3.5">
                  <div className="font-medium text-zinc-100 text-[13px] group-hover:text-white transition-colors">
                    {resource.subjects?.name}
                  </div>
                  <div className="font-mono text-emerald-400/90 text-[11px] mt-0.5">
                    {resource.subjects?.code}
                  </div>
                </td>
                <td className="px-4 py-3.5 whitespace-nowrap">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md font-mono text-[11px] bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                    {resource.exam_types?.name} · {resource.exam_year}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-zinc-400 font-mono text-[11px] tabular-nums whitespace-nowrap">
                  Sem {resource.subjects?.semester} (Y{resource.subjects?.year})
                </td>
                <td className="px-4 py-3.5 text-zinc-400 whitespace-nowrap">
                  {resource.users?.role === 'admin' ? (
                    <span className="text-emerald-300 font-medium">Prevu Official</span>
                  ) : (
                    <span className="font-mono text-[11px]">@{resource.users?.username || resource.users?.name || 'student'}</span>
                  )}
                </td>
                <td className="px-4 py-3.5 text-right whitespace-nowrap">
                  <div className="inline-flex items-center justify-end gap-1.5">
                    <a
                      href={`/api/preview/${resource.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg bg-[#0d1210] hover:bg-white/[0.06] border border-white/[0.08] text-zinc-200 text-xs font-medium transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.6} />
                      <span>View</span>
                    </a>
                    <a
                      href={`/api/download/${resource.id}`}
                      aria-label="Download paper"
                      title="Download"
                      className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-[#0d1210] hover:bg-white/[0.06] border border-white/[0.08] text-zinc-300 hover:text-white transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" strokeWidth={1.6} />
                    </a>
                    <button
                      type="button"
                      disabled={removingId === resource.id}
                      onClick={() => handleRemoveBookmark(resource.id)}
                      title="Remove from saved"
                      aria-label="Remove from saved"
                      className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 disabled:opacity-40 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" strokeWidth={1.6} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
