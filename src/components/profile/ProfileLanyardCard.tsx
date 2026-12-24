'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Lanyard from '@/components/ui/Lanyard'
import { Camera, Sparkles, Palette, Download, Film, Loader2 } from 'lucide-react'
import AuroraShader from '@/components/ui/kinetic/AuroraShader'
import BorderBeam from '@/components/ui/kinetic/BorderBeam'
import DecryptedText from '@/components/ui/kinetic/DecryptedText'
import SnowCap from '@/components/ui/kinetic/SnowCap'

interface ProfileLanyardCardProps {
  name: string
  username: string
  uid: string
  branchLabel: string
  semester: number
  year: number
  karma: number
  tierTitle: string
  cuVerified: boolean
  avatarUrl: string | null
  onUploadPhoto: () => void
}

function loadImg(src: string): Promise<HTMLImageElement | null> {
  return new Promise(resolve => {
    const img = new Image()
    if (!src.startsWith('data:')) img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = src
  })
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  grayscale: boolean
) {
  const scale = Math.max(dw / img.width, dh / img.height)
  const rw = img.width * scale
  const rh = img.height * scale
  ctx.save()
  if (grayscale) {
    ctx.filter = 'grayscale(100%) contrast(1.16)'
  }
  ctx.drawImage(img, dx + (dw - rw) / 2, dy + (dh - rh) / 2, rw, rh)
  ctx.restore()
}

async function buildProfileLanyardTextures(params: {
  name: string
  username: string
  uid: string
  branchLabel: string
  semester: number
  year: number
  karma: number
  tierTitle: string
  cuVerified: boolean
  avatarUrl: string | null
  grayscale: boolean
}): Promise<{ front: string; back: string; strap: string }> {
  const [avatarImg, logoImg] = await Promise.all([
    params.avatarUrl ? loadImg(params.avatarUrl) : Promise.resolve(null),
    loadImg('/images/prevu-icon.svg'),
  ])

  const W = 1024
  const H = 1440
  const SCALE = 2

  // ------------------------------------------------------------------
  // 1. FRONT CARD: 2x Retina Crisp Prevu Identity Pass
  // ------------------------------------------------------------------
  const fc = document.createElement('canvas')
  fc.width = W * SCALE
  fc.height = H * SCALE
  const fctx = fc.getContext('2d')!
  fctx.scale(SCALE, SCALE)
  fctx.imageSmoothingEnabled = true
  fctx.imageSmoothingQuality = 'high'

  const cardBg = fctx.createLinearGradient(0, 0, W, H)
  cardBg.addColorStop(0, '#111822')
  cardBg.addColorStop(0.55, '#090d12')
  cardBg.addColorStop(1, '#05070a')
  fctx.fillStyle = cardBg
  fctx.fillRect(0, 0, W, H)

  // Top accent bar (PREVU_ Emerald & White)
  const topBar = fctx.createLinearGradient(0, 0, W, 0)
  topBar.addColorStop(0, '#10b981')
  topBar.addColorStop(0.5, '#ffffff')
  topBar.addColorStop(1, '#34d399')
  fctx.fillStyle = topBar
  fctx.fillRect(0, 0, W, 14)

  // Subtle ambient glow
  const glow = fctx.createRadialGradient(W * 0.85, 160, 10, W * 0.85, 160, 420)
  glow.addColorStop(0, 'rgba(16, 185, 129, 0.22)')
  glow.addColorStop(1, 'rgba(16, 185, 129, 0)')
  fctx.fillStyle = glow
  fctx.fillRect(0, 0, W, H)

  // Header
  const padX = 76
  if (logoImg) {
    fctx.save()
    drawRoundedRect(fctx, padX, 174, 86, 86, 18)
    fctx.clip()
    drawImageCover(fctx, logoImg, padX, 174, 86, 86, false)
    fctx.restore()
    fctx.strokeStyle = 'rgba(255, 255, 255, 0.35)'
    fctx.lineWidth = 3
    drawRoundedRect(fctx, padX, 174, 86, 86, 18)
    fctx.stroke()
  }

  const headerTextX = logoImg ? padX + 110 : padX
  fctx.fillStyle = '#10b981'
  fctx.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace'
  fctx.fillText('PREVU IDENTITY', headerTextX, 206)

  fctx.font = '900 34px system-ui, -apple-system, Segoe UI, sans-serif'
  fctx.fillStyle = '#ffffff'
  fctx.fillText('PRE', headerTextX, 248)
  const preWidth = fctx.measureText('PRE').width
  fctx.fillStyle = '#10b981'
  fctx.fillText('VU_', headerTextX + preWidth, 248)

  // ACTIVE / VERIFIED badge
  fctx.fillStyle = params.cuVerified ? 'rgba(16, 185, 129, 0.16)' : 'rgba(255, 255, 255, 0.08)'
  drawRoundedRect(fctx, W - padX - 180, 188, 180, 46, 23)
  fctx.fill()
  fctx.strokeStyle = params.cuVerified ? 'rgba(52, 211, 153, 0.55)' : 'rgba(255, 255, 255, 0.25)'
  fctx.lineWidth = 2
  fctx.stroke()
  fctx.fillStyle = params.cuVerified ? '#6ee7b7' : '#e4e4e7'
  fctx.font = '700 20px ui-monospace, SFMono-Regular, Menlo, monospace'
  fctx.textAlign = 'center'
  fctx.fillText(params.cuVerified ? '● VERIFIED' : '● ACTIVE', W - padX - 90, 218)
  fctx.textAlign = 'left'

  // User Photo Frame (Central Hero)
  const photoW = W - padX * 2
  const photoH = 540
  const photoY = 304

  fctx.save()
  drawRoundedRect(fctx, padX, photoY, photoW, photoH, 34)
  fctx.clip()

  if (avatarImg) {
    drawImageCover(fctx, avatarImg, padX, photoY, photoW, photoH, params.grayscale)
    const vignette = fctx.createLinearGradient(0, photoY + photoH * 0.52, 0, photoY + photoH)
    vignette.addColorStop(0, 'rgba(0,0,0,0)')
    vignette.addColorStop(1, 'rgba(6,6,8,0.86)')
    fctx.fillStyle = vignette
    fctx.fillRect(padX, photoY, photoW, photoH)
  } else {
    const monoBg = fctx.createLinearGradient(padX, photoY, padX + photoW, photoY + photoH)
    monoBg.addColorStop(0, '#064e3b')
    monoBg.addColorStop(0.55, '#111822')
    monoBg.addColorStop(1, '#090d12')
    fctx.fillStyle = monoBg
    fctx.fillRect(padX, photoY, photoW, photoH)

    const monoGlow = fctx.createRadialGradient(W / 2, photoY + photoH / 2, 10, W / 2, photoY + photoH / 2, 260)
    monoGlow.addColorStop(0, 'rgba(16, 185, 129, 0.28)')
    monoGlow.addColorStop(1, 'rgba(16, 185, 129, 0)')
    fctx.fillStyle = monoGlow
    fctx.fillRect(padX, photoY, photoW, photoH)

    fctx.fillStyle = 'rgba(255,255,255,0.92)'
    fctx.font = '900 180px system-ui, -apple-system, Segoe UI, sans-serif'
    fctx.textAlign = 'center'
    fctx.fillText((params.name || 'S').charAt(0).toUpperCase(), W / 2, photoY + photoH / 2 + 52)
    fctx.textAlign = 'left'
  }
  fctx.restore()

  fctx.strokeStyle = 'rgba(255, 255, 255, 0.3)'
  fctx.lineWidth = 4
  drawRoundedRect(fctx, padX, photoY, photoW, photoH, 34)
  fctx.stroke()

  // Handle + Tier badge overlaid at bottom of photo
  const handleText = `@${params.username || 'student'}`
  fctx.font = '700 24px ui-monospace, SFMono-Regular, Menlo, monospace'
  const handleW = Math.min(360, fctx.measureText(handleText).width + 44)
  fctx.fillStyle = 'rgba(10, 10, 14, 0.85)'
  drawRoundedRect(fctx, padX + 24, photoY + photoH - 68, handleW, 44, 22)
  fctx.fill()
  fctx.strokeStyle = 'rgba(16, 185, 129, 0.55)'
  fctx.lineWidth = 2
  fctx.stroke()
  fctx.fillStyle = '#6ee7b7'
  fctx.fillText(handleText, padX + 46, photoY + photoH - 39)

  // Karma pill on right
  const tierText = `${params.tierTitle} · ${params.karma} pts`
  fctx.font = '700 21px ui-monospace, SFMono-Regular, Menlo, monospace'
  const tierW = Math.min(430, fctx.measureText(tierText).width + 40)
  fctx.fillStyle = 'rgba(10, 10, 14, 0.85)'
  drawRoundedRect(fctx, padX + photoW - tierW - 24, photoY + photoH - 68, tierW, 44, 22)
  fctx.fill()
  fctx.strokeStyle = 'rgba(251, 191, 36, 0.55)'
  fctx.lineWidth = 2
  fctx.stroke()
  fctx.fillStyle = '#fde68a'
  fctx.fillText(tierText, padX + photoW - tierW - 4, photoY + photoH - 39)

  // Name & Branch
  fctx.fillStyle = '#ffffff'
  fctx.font = '900 50px system-ui, -apple-system, Segoe UI, sans-serif'
  const displayName = (params.name || 'Prevu Student').slice(0, 24)
  fctx.fillText(displayName, padX, 922)

  fctx.fillStyle = '#a1a1aa'
  fctx.font = '600 26px system-ui, -apple-system, Segoe UI, sans-serif'
  fctx.fillText((params.branchLabel || 'BE-CSE').slice(0, 44), padX, 968)

  // Divider
  fctx.strokeStyle = 'rgba(255, 255, 255, 0.16)'
  fctx.lineWidth = 2
  fctx.beginPath()
  fctx.moveTo(padX, 1004)
  fctx.lineTo(W - padX, 1004)
  fctx.stroke()

  // Two-column metadata footer
  fctx.fillStyle = '#a1a1aa'
  fctx.font = '700 20px ui-monospace, SFMono-Regular, Menlo, monospace'
  fctx.fillText('UNIVERSITY UID', padX, 1054)
  fctx.fillText('ACADEMIC STANDING', W / 2 + 24, 1054)

  fctx.fillStyle = '#ffffff'
  fctx.font = '800 34px ui-monospace, SFMono-Regular, Menlo, monospace'
  fctx.fillText((params.uid || 'PENDING UID').toUpperCase().slice(0, 16), padX, 1104)
  fctx.fillStyle = '#34d399'
  fctx.fillText(`Sem ${params.semester} (Year ${params.year})`, W / 2 + 24, 1104)

  // Barcode + footer
  fctx.fillStyle = '#ffffff'
  const bars = [4, 2, 6, 3, 2, 5, 2, 4, 7, 2, 3, 5, 2, 4, 2, 6, 3, 2, 5, 3, 4, 2, 6, 2, 4, 3]
  let bx = padX
  for (let i = 0; i < bars.length; i++) {
    const bw = bars[i] * 3
    if (i % 2 === 0) fctx.fillRect(bx, 1184, bw, 68)
    bx += bw + 6
  }

  fctx.fillStyle = '#a1a1aa'
  fctx.font = '600 20px ui-monospace, SFMono-Regular, Menlo, monospace'
  fctx.fillText('PREVU_ · STUDENT IDENTITY PASS', padX, 1316)
  fctx.textAlign = 'right'
  fctx.fillStyle = '#f4f4f5'
  fctx.fillText('prevu.in', W - padX, 1316)
  fctx.textAlign = 'left'

  // ------------------------------------------------------------------
  // 2. BACK CARD: 2x Retina Prevu Digital Pass Verification Back
  // ------------------------------------------------------------------
  const bc = document.createElement('canvas')
  bc.width = W * SCALE
  bc.height = H * SCALE
  const bctx = bc.getContext('2d')!
  bctx.scale(SCALE, SCALE)
  bctx.imageSmoothingEnabled = true
  bctx.imageSmoothingQuality = 'high'

  const backBg = bctx.createLinearGradient(0, 0, W, H)
  backBg.addColorStop(0, '#080c12')
  backBg.addColorStop(1, '#0f1722')
  bctx.fillStyle = backBg
  bctx.fillRect(0, 0, W, H)

  bctx.fillStyle = '#10b981'
  bctx.fillRect(0, 0, W, 14)

  bctx.textAlign = 'center'
  bctx.fillStyle = '#10b981'
  bctx.font = '700 24px ui-monospace, SFMono-Regular, Menlo, monospace'
  bctx.fillText('STUDENT ACADEMIC PASS', W / 2, 310)

  bctx.fillStyle = '#ffffff'
  bctx.font = '900 84px system-ui, -apple-system, Segoe UI, sans-serif'
  bctx.fillText('PREVU_', W / 2, 412)

  bctx.fillStyle = '#a1a1aa'
  bctx.font = '600 26px system-ui, -apple-system, Segoe UI, sans-serif'
  bctx.fillText('Verified Academic Identity Pass', W / 2, 466)

  // Center badge box
  bctx.fillStyle = 'rgba(255, 255, 255, 0.04)'
  drawRoundedRect(bctx, 132, 548, W - 264, 430, 32)
  bctx.fill()
  bctx.strokeStyle = 'rgba(255, 255, 255, 0.18)'
  bctx.lineWidth = 3
  bctx.stroke()

  bctx.fillStyle = '#ffffff'
  bctx.font = '800 34px system-ui, -apple-system, Segoe UI, sans-serif'
  bctx.fillText(displayName, W / 2, 650)

  bctx.fillStyle = '#34d399'
  bctx.font = '700 26px ui-monospace, SFMono-Regular, Menlo, monospace'
  bctx.fillText(handleText, W / 2, 706)

  bctx.fillStyle = '#d4d4d8'
  bctx.font = '700 30px ui-monospace, SFMono-Regular, Menlo, monospace'
  bctx.fillText((params.uid || 'UID NOT LINKED').toUpperCase(), W / 2, 790)

  bctx.fillStyle = '#71717a'
  bctx.font = '600 22px ui-monospace, SFMono-Regular, Menlo, monospace'
  bctx.fillText(`SEM ${params.semester} · YEAR ${params.year} · ${params.karma} KARMA`, W / 2, 868)

  bctx.fillStyle = '#71717a'
  bctx.font = '600 20px ui-monospace, SFMono-Regular, Menlo, monospace'
  bctx.fillText('prevu.in • Student Academic Portal', W / 2, H - 72)

  // ------------------------------------------------------------------
  // 3. STRAP TEXTURE
  // ------------------------------------------------------------------
  const sc = document.createElement('canvas')
  sc.width = 1024
  sc.height = 192
  const sctx = sc.getContext('2d')!
  sctx.fillStyle = '#09090b'
  sctx.fillRect(0, 0, sc.width, sc.height)
  sctx.fillStyle = '#10b981'
  sctx.fillRect(0, 14, sc.width, 5)
  sctx.fillRect(0, sc.height - 19, sc.width, 5)
  sctx.fillStyle = '#ffffff'
  sctx.font = '800 38px ui-monospace, SFMono-Regular, Menlo, monospace'
  sctx.textBaseline = 'middle'
  sctx.fillText('PREVU_  ✦  STUDENT IDENTITY PASS  ✦  ', 24, sc.height / 2 + 1)

  return {
    front: fc.toDataURL('image/png'),
    back: bc.toDataURL('image/png'),
    strap: sc.toDataURL('image/png'),
  }
}

export default function ProfileLanyardCard(props: ProfileLanyardCardProps) {
  const [textures, setTextures] = useState<{ front: string; back: string; strap: string } | null>(null)
  const [grayscale, setGrayscale] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const lanyardActionRef = useRef<{ flip: () => void; getCanvas: () => HTMLCanvasElement | null } | null>(null)

  const safeSlug = (props.username || props.name || 'student')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')

  const handleDownloadPng = () => {
    if (!textures?.front) return
    const link = document.createElement('a')
    link.href = textures.front
    link.download = `Prevu-ID-${safeSlug}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleDownloadAnimated = () => {
    if (isRecording) return
    const canvas = lanyardActionRef.current?.getCanvas()
    if (!canvas || typeof canvas.captureStream !== 'function' || typeof MediaRecorder === 'undefined') {
      handleDownloadPng()
      return
    }

    const mimeCandidates = [
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm',
    ]
    const mimeType = mimeCandidates.find(m => MediaRecorder.isTypeSupported(m)) || ''

    try {
      const stream = canvas.captureStream(60)
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 6_000_000 })
        : new MediaRecorder(stream)
      const chunks: BlobPart[] = []

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data)
      }

      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: mimeType || 'video/webm' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = `Prevu-Animated-ID-${safeSlug}.webm`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        setTimeout(() => URL.revokeObjectURL(url), 3000)
        setIsRecording(false)
      }

      setIsRecording(true)
      recorder.start()

      // Choreograph a smooth 3D front -> back -> front flip during capture
      setTimeout(() => lanyardActionRef.current?.flip(), 150)
      setTimeout(() => lanyardActionRef.current?.flip(), 1950)
      setTimeout(() => {
        if (recorder.state !== 'inactive') recorder.stop()
      }, 3900)
    } catch {
      setIsRecording(false)
      handleDownloadPng()
    }
  }

  useEffect(() => {
    let active = true
    buildProfileLanyardTextures({ ...props, grayscale }).then(res => {
      if (active) setTextures(res)
    })
    return () => {
      active = false
    }
  }, [
    props.name,
    props.username,
    props.uid,
    props.branchLabel,
    props.semester,
    props.year,
    props.karma,
    props.tierTitle,
    props.cuVerified,
    props.avatarUrl,
    grayscale,
  ])

  return (
    <SnowCap block depth={7} color="#ffffff" className="flex-1 flex flex-col">
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative group/lanyard flex-1 flex flex-col rounded-3xl border border-white/[0.09] hover:border-emerald-500/35 bg-black/35 backdrop-blur-2xl overflow-hidden transition-colors duration-300 shadow-[0_24px_70px_-25px_rgba(16,185,129,0.28)]"
    >
      {/* Live WebGL Aurora Shader Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl opacity-35">
        <AuroraShader opacity={0.35} speed={0.65} />
      </div>

      {/* Orbiting Emerald Perimeter Light Beam */}
      <BorderBeam duration={11} colorFrom="#10b981" colorTo="#34d399" borderWidth={1.35} />

      {/* Animated top scan beam */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />
      <motion.div
        aria-hidden="true"
        initial={{ x: '-100%' }}
        animate={{ x: '200%' }}
        transition={{ duration: 4.8, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-0 left-0 h-px w-1/3 bg-gradient-to-r from-transparent via-emerald-300 to-transparent"
      />

      <div className="relative z-10 px-4 pt-4 pb-2.5 flex items-center justify-between gap-2 border-b border-white/[0.07]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-xs font-mono uppercase tracking-[0.16em] text-emerald-300 font-bold">
            <DecryptedText text="3D Identity Lanyard" speed={28} stepSize={0.65} />
          </span>
        </div>
        <span className="text-[10px] font-mono text-zinc-400">
          Drag to swing · Click to flip
        </span>
      </div>

      <div className="relative w-full flex-1 min-h-[380px] sm:min-h-[420px]">
        {textures && (
          <Lanyard
            actionRef={lanyardActionRef}
            frontImage={textures.front}
            backImage={textures.back}
            strapImage={textures.strap}
            cardColor="#0c0c10"
            strapColor="#09090b"
            finish="glossy"
            metal="silver"
            orientation="portrait"
            cornerRadius={0.32}
            anchor="center"
            size={0.58}
            strapLength={0.34}
            breeze={0.5}
            interactive
            intro
          />
        )}
      </div>

      <div className="px-4 py-3 border-t border-white/[0.06] bg-white/[0.015] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={props.onUploadPhoto}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-black text-xs font-semibold hover:bg-zinc-200 transition-all cursor-pointer shadow-sm"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>{props.avatarUrl ? 'Change Photo' : 'Add Photo'}</span>
          </button>

          <button
            type="button"
            onClick={() => setGrayscale(prev => !prev)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] text-[11px] font-medium text-zinc-200 hover:bg-white/[0.08] hover:border-white/[0.16] transition-all cursor-pointer"
            title="Toggle B&W Editorial vs Color photo"
          >
            <Palette className="w-3 h-3 text-emerald-400" />
            <span>{grayscale ? 'B&W' : 'Color'}</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleDownloadAnimated}
            disabled={!textures || isRecording}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/15 text-[11px] font-semibold text-emerald-200 hover:bg-emerald-500/25 hover:border-emerald-400/50 disabled:opacity-50 transition-all cursor-pointer"
            title="Download 3D animated spinning ID card video"
          >
            {isRecording ? (
              <>
                <Loader2 className="w-3 h-3 animate-spin text-emerald-300" />
                <span>Recording 3D...</span>
              </>
            ) : (
              <>
                <Film className="w-3 h-3 text-emerald-300" />
                <span>Download 3D</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={!textures}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] text-[11px] font-medium text-zinc-200 hover:bg-white/[0.08] hover:border-white/[0.16] disabled:opacity-50 transition-all cursor-pointer"
            title="Download high-res ID card PNG"
          >
            <Download className="w-3 h-3 text-zinc-300" />
            <span>PNG</span>
          </button>
        </div>
      </div>
    </motion.div>
    </SnowCap>
  )
}
