'use client'

import { useState } from 'react'
import { Play } from 'lucide-react'

interface YouTubeThumbnailProps {
  src?: string | null
  alt: string
  className?: string
  fallbackClassName?: string
}

export default function YouTubeThumbnail({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackClassName = 'w-full h-full bg-gradient-to-br from-red-950/60 via-[#0d1117] to-zinc-900 flex items-center justify-center',
}: YouTubeThumbnailProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const thumbError = Boolean(src && failedSrc === src)

  if (!src || thumbError) {
    return (
      <div className={fallbackClassName}>
        <Play className="w-8 h-8 text-red-400/70" />
      </div>
    )
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={src}
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailedSrc(src)}
      className={className}
    />
  )
}
