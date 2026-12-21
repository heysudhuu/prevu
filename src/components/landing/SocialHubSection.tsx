'use client'

import React, { useState } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Globe, Radio } from 'lucide-react'
import { WhatsAppIcon, InstagramIcon, RedditIcon } from '@/components/ui/SocialIcons'

interface SocialChannel {
  id: string
  name: string
  handle: string
  copyValue: string
  statusText: string
  description: string
  cta: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  accentText: string
  accentBorder: string
  hoverShadow: string
  iconBg: string
  spotlightColor: string
  dotColor: string
  badgeBg: string
}

const CHANNELS: SocialChannel[] = [
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    handle: 'Prevu CU Official',
    copyValue: 'https://chat.whatsapp.com/I8GLpajPi397aWEhz61Vnt',
    statusText: 'Live Alerts',
    description: 'Instant exam alerts, solved PYQ drops, and live peer help before MSTs & ESTs.',
    cta: 'Join Group',
    href: 'https://chat.whatsapp.com/I8GLpajPi397aWEhz61Vnt',
    icon: WhatsAppIcon,
    accentText: 'text-emerald-400',
    accentBorder: 'hover:border-emerald-400/60',
    hoverShadow: 'hover:shadow-[0_14px_40px_-10px_rgba(16,185,129,0.28)]',
    iconBg: 'bg-emerald-500/15 border-emerald-500/35 text-emerald-400',
    spotlightColor: 'rgba(16, 185, 129, 0.22)',
    dotColor: 'bg-emerald-400',
    badgeBg: 'bg-emerald-500/12 text-emerald-300 border-emerald-500/35 group-hover:bg-emerald-500 group-hover:text-black group-hover:border-emerald-400',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@prevuoffical',
    copyValue: '@prevuoffical',
    statusText: 'Reels & Drops',
    description: 'Exam countdown reels, study hacks, campus updates, and new feature drops.',
    cta: 'Follow Us',
    href: 'https://www.instagram.com/prevuoffical/',
    icon: InstagramIcon,
    accentText: 'text-pink-400',
    accentBorder: 'hover:border-pink-400/60',
    hoverShadow: 'hover:shadow-[0_14px_40px_-10px_rgba(236,72,153,0.28)]',
    iconBg: 'bg-gradient-to-br from-pink-500/20 to-purple-500/20 border-pink-500/35 text-pink-400',
    spotlightColor: 'rgba(236, 72, 153, 0.22)',
    dotColor: 'bg-pink-400',
    badgeBg: 'bg-pink-500/12 text-pink-300 border-pink-500/35 group-hover:bg-pink-500 group-hover:text-white group-hover:border-pink-400',
  },
  {
    id: 'reddit',
    name: 'Reddit',
    handle: 'u/Prevu_CU',
    copyValue: 'u/Prevu_CU',
    statusText: 'Open Q&A',
    description: 'Open discussions, semester paper requests, and anonymous academic Q&A.',
    cta: 'Join Thread',
    href: 'https://www.reddit.com/user/Prevu_CU/',
    icon: RedditIcon,
    accentText: 'text-orange-400',
    accentBorder: 'hover:border-orange-400/60',
    hoverShadow: 'hover:shadow-[0_14px_40px_-10px_rgba(249,115,22,0.28)]',
    iconBg: 'bg-orange-500/15 border-orange-500/35 text-orange-400',
    spotlightColor: 'rgba(249, 115, 22, 0.22)',
    dotColor: 'bg-orange-400',
    badgeBg: 'bg-orange-500/12 text-orange-300 border-orange-500/35 group-hover:bg-orange-500 group-hover:text-black group-hover:border-orange-400',
  },
  {
    id: 'website',
    name: 'Prevu Portal',
    handle: 'prevu.prevu.workers.dev',
    copyValue: 'https://prevu.prevu.workers.dev/',
    statusText: 'Edge Online',
    description: 'Bookmark our edge-accelerated portal for instant access during exam week.',
    cta: 'Open Portal',
    href: 'https://prevu.prevu.workers.dev/',
    icon: Globe,
    accentText: 'text-cyan-400',
    accentBorder: 'hover:border-cyan-400/60',
    hoverShadow: 'hover:shadow-[0_14px_40px_-10px_rgba(6,182,212,0.28)]',
    iconBg: 'bg-cyan-500/15 border-cyan-500/35 text-cyan-400',
    spotlightColor: 'rgba(6, 182, 212, 0.22)',
    dotColor: 'bg-cyan-400',
    badgeBg: 'bg-cyan-500/12 text-cyan-300 border-cyan-500/35 group-hover:bg-cyan-400 group-hover:text-black group-hover:border-cyan-300',
  },
]

function SpotlightSocialCard({
  channel,
  index,
}: {
  channel: SocialChannel
  index: number
}) {
  const [copied, setCopied] = useState(false)
  const Icon = channel.icon

  // Zero-re-render motion values for 60fps 3D tilt + spotlight
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const relX = useMotionValue(0.5)
  const relY = useMotionValue(0.5)

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 }
  const rotateX = useSpring(useTransform(relY, [0, 1], [5, -5]), springConfig)
  const rotateY = useSpring(useTransform(relX, [0, 1], [-5, 5]), springConfig)
  const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${channel.spotlightColor}, transparent 75%)`

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    mouseX.set(x)
    mouseY.set(y)
    relX.set(Math.min(1, Math.max(0, x / rect.width)))
    relY.set(Math.min(1, Math.max(0, y / rect.height)))
  }

  const handleMouseLeave = () => {
    relX.set(0.5)
    relY.set(0.5)
  }

  const handleCopy = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    navigator.clipboard?.writeText(channel.copyValue).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    }).catch(() => {})
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 900 }}
      className="h-full"
    >
      <motion.a
        href={channel.href}
        target="_blank"
        rel="noopener noreferrer"
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileTap={{ scale: 0.985 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`group relative flex flex-col justify-between h-full p-5 rounded-2xl bg-[#161b22]/90 backdrop-blur-md border border-[#30363d] ${channel.accentBorder} ${channel.hoverShadow} transition-[border-color,box-shadow] duration-300 overflow-hidden shadow-lg`}
      >
        {/* 60fps Cursor Spotlight */}
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: spotlightBg }}
        />

        {/* Diagonal Glass Shine Sweep on Hover */}
        <div className="pointer-events-none absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-[320%] transition-all duration-1000 ease-out" />

        {/* Subtle Top Highlight Line */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="relative z-10 flex flex-col flex-1 gap-3.5">
          <div className="flex items-center justify-between gap-3">
            <div className="relative">
              <div
                className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 shadow-inner ${channel.iconBg}`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span
                className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ${channel.dotColor} ring-2 ring-[#161b22]`}
              />
            </div>

            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border transition-all duration-300 shrink-0 ${channel.badgeBg}`}
            >
              <span>{channel.cta}</span>
              <ArrowUpRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <div className="flex-1 flex flex-col">
            <h3 className="text-[15px] font-bold text-white tracking-tight truncate">
              {channel.name}
            </h3>

            <p className={`text-xs font-mono font-semibold truncate mt-0.5 ${channel.accentText}`}>
              {channel.handle}
            </p>

            <p className="text-xs text-[#8b949e] leading-relaxed mt-2 line-clamp-2">
              {channel.description}
            </p>
          </div>

          <div className="pt-2.5 mt-auto border-t border-[#30363d]/60 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-[#8b949e]">
              <span className={`w-1.5 h-1.5 rounded-full ${channel.dotColor} animate-pulse`} />
              <span>{channel.statusText}</span>
            </span>

            <button
              type="button"
              onClick={handleCopy}
              title={`Copy ${channel.handle}`}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono text-[#8b949e] hover:text-white bg-[#0d1117]/70 hover:bg-white/10 border border-[#30363d]/70 transition-colors cursor-pointer shrink-0"
              aria-label={`Copy ${channel.name} handle`}
            >
              {copied ? (
                <>
                  <Check className="w-2.5 h-2.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-2.5 h-2.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </motion.a>
    </motion.div>
  )
}

export default function SocialHubSection() {
  return (
    <section className="py-10 sm:py-14 border-b border-[#30363d]/60 bg-[#0d1117] relative overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="container mx-auto px-4 max-w-6xl 2xl:max-w-[1720px] relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 mb-3">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              <span>Prevu Official Channels</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Stay Connected Across <span className="text-emerald-400">Every Platform.</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#7d8590] mt-1.5 max-w-xl font-mono">
              Join our student-run network for instant paper alerts, exam discussions, and direct updates.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CHANNELS.map((channel, index) => (
            <SpotlightSocialCard key={channel.id} channel={channel} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
