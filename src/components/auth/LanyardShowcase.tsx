'use client'

import React, { useEffect, useState } from 'react'
import Lanyard from '@/components/ui/Lanyard'

function loadImg(src: string): Promise<HTMLImageElement | null> {
  return new Promise(resolve => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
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
  cropTopRatio = 0,
  cropBottomRatio = 1,
  grayscale = true
) {
  const sy = img.height * cropTopRatio
  const sh = img.height * (cropBottomRatio - cropTopRatio)
  const sx = 0
  const sw = img.width
  const scale = Math.max(dw / sw, dh / sh)
  const rw = sw * scale
  const rh = sh * scale
  ctx.save()
  if (grayscale) {
    ctx.filter = 'grayscale(100%) contrast(1.18)'
  }
  ctx.drawImage(img, sx, sy, sw, sh, dx + (dw - rw) / 2, dy + (dh - rh) / 2, rw, rh)
  ctx.restore()
}

async function buildCardTextures(): Promise<{
  front: string
  back: string
  strap: string
}> {
  const [gateImg, campusImg, logoImg] = await Promise.all([
    loadImg('/images/lanyard/cu-gate.jpg'),
    loadImg('/images/lanyard/cu-campus.jpg'),
    loadImg('/images/lanyard/cu-logo.jpg'),
  ])

  const W = 1024
  const H = 1440

  // ------------------------------------------------------------------
  // 1. FRONT CARD: Crisp Black & White Editorial CU × Prevu ID Card
  // ------------------------------------------------------------------
  const fc = document.createElement('canvas')
  fc.width = W
  fc.height = H
  const fctx = fc.getContext('2d')!

  // Pure matte-black to charcoal gradient
  const cardBg = fctx.createLinearGradient(0, 0, W, H)
  cardBg.addColorStop(0, '#141416')
  cardBg.addColorStop(0.55, '#0c0c0e')
  cardBg.addColorStop(1, '#060607')
  fctx.fillStyle = cardBg
  fctx.fillRect(0, 0, W, H)

  // Subtle white top highlight bar
  fctx.fillStyle = '#ffffff'
  fctx.fillRect(0, 0, W, 14)

  // Clean silver/white hairline frame
  fctx.strokeStyle = 'rgba(255, 255, 255, 0.24)'
  fctx.lineWidth = 4
  drawRoundedRect(fctx, 22, 22, W - 44, H - 44, 44)
  fctx.stroke()

  // Header: Monochrome CU Logo + Prevu Pass
  const headerY = 158
  if (logoImg) {
    fctx.save()
    drawRoundedRect(fctx, 68, headerY, 124, 124, 26)
    fctx.clip()
    drawImageCover(fctx, logoImg, 68, headerY, 124, 124, 0, 1, true)
    fctx.restore()
    fctx.strokeStyle = 'rgba(255, 255, 255, 0.65)'
    fctx.lineWidth = 3
    drawRoundedRect(fctx, 68, headerY, 124, 124, 26)
    fctx.stroke()
  }

  fctx.fillStyle = '#a1a1aa'
  fctx.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace'
  fctx.fillText('CHANDIGARH UNIVERSITY', 216, headerY + 38)

  fctx.fillStyle = '#ffffff'
  fctx.font = '900 54px system-ui, -apple-system, BlinkMacSystemFont, sans-serif'
  fctx.fillText('PREVU PASS', 216, headerY + 100)

  // Hero CU Gate Photo (Black & White)
  const photoX = 68
  const photoY = 326
  const photoW = W - 136
  const photoH = 650
  if (gateImg) {
    fctx.save()
    drawRoundedRect(fctx, photoX, photoY, photoW, photoH, 32)
    fctx.clip()
    drawImageCover(fctx, gateImg, photoX, photoY, photoW, photoH, 0, 1, true)
    const overlay = fctx.createLinearGradient(0, photoY + photoH - 180, 0, photoY + photoH)
    overlay.addColorStop(0, 'rgba(6, 6, 7, 0)')
    overlay.addColorStop(1, 'rgba(6, 6, 7, 0.9)')
    fctx.fillStyle = overlay
    fctx.fillRect(photoX, photoY, photoW, photoH)
    fctx.restore()
  }
  fctx.strokeStyle = 'rgba(255, 255, 255, 0.35)'
  fctx.lineWidth = 3
  drawRoundedRect(fctx, photoX, photoY, photoW, photoH, 32)
  fctx.stroke()

  // Monochrome pill over bottom-left of photo
  fctx.fillStyle = 'rgba(255, 255, 255, 0.14)'
  drawRoundedRect(fctx, photoX + 26, photoY + photoH - 76, 320, 46, 23)
  fctx.fill()
  fctx.strokeStyle = 'rgba(255, 255, 255, 0.6)'
  fctx.lineWidth = 2
  fctx.stroke()
  fctx.fillStyle = '#ffffff'
  fctx.font = '700 21px ui-monospace, SFMono-Regular, Menlo, monospace'
  fctx.fillText('● CU CAMPUS GATE', photoX + 48, photoY + photoH - 46)

  // Silver/Platinum EMV chip on bottom-right of photo
  const chipX = photoX + photoW - 114
  const chipY = photoY + photoH - 82
  const chipGrad = fctx.createLinearGradient(chipX, chipY, chipX + 84, chipY + 58)
  chipGrad.addColorStop(0, '#f4f4f5')
  chipGrad.addColorStop(0.5, '#a1a1aa')
  chipGrad.addColorStop(1, '#52525b')
  fctx.fillStyle = chipGrad
  drawRoundedRect(fctx, chipX, chipY, 84, 58, 12)
  fctx.fill()

  // Bottom details (Crisp White & Zinc)
  const infoY = 1022
  fctx.fillStyle = '#71717a'
  fctx.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace'
  fctx.fillText('PROGRAM', 68, infoY + 24)
  fctx.fillText('ACCESS TIER', 530, infoY + 24)

  fctx.fillStyle = '#ffffff'
  fctx.font = '900 40px system-ui, -apple-system, sans-serif'
  fctx.fillText('BE-CSE (1–4 YR)', 68, infoY + 74)
  fctx.fillStyle = '#e4e4e7'
  fctx.fillText('ALL-IN-ONE PASS', 530, infoY + 74)

  fctx.strokeStyle = 'rgba(255, 255, 255, 0.16)'
  fctx.lineWidth = 2
  fctx.beginPath()
  fctx.moveTo(68, infoY + 112)
  fctx.lineTo(W - 68, infoY + 112)
  fctx.stroke()

  fctx.fillStyle = '#d4d4d8'
  fctx.font = '700 23px ui-monospace, SFMono-Regular, Menlo, monospace'
  fctx.fillText('PYQs · NOTES · BOOKS · CBT', 68, infoY + 168)
  fctx.fillStyle = '#71717a'
  fctx.font = '600 20px ui-monospace, SFMono-Regular, Menlo, monospace'
  fctx.fillText('VERIFIED STUDENT ARCHIVE • 2026', 68, infoY + 212)

  let bx = W - 266
  const widths = [6, 3, 9, 4, 7, 3, 5, 8, 3, 6, 4, 9, 3, 5, 7, 4, 6]
  fctx.fillStyle = '#ffffff'
  for (let i = 0; i < widths.length; i++) {
    if (i % 2 === 0) fctx.fillRect(bx, infoY + 140, widths[i], 68)
    bx += widths[i] + 5
  }

  // ------------------------------------------------------------------
  // 2. BACK CARD: Black & White CU Campus + Official Info
  // ------------------------------------------------------------------
  const bc = document.createElement('canvas')
  bc.width = W
  bc.height = H
  const bctx = bc.getContext('2d')!

  bctx.fillStyle = cardBg
  bctx.fillRect(0, 0, W, H)
  bctx.fillStyle = '#ffffff'
  bctx.fillRect(0, 0, W, 14)
  bctx.strokeStyle = 'rgba(255, 255, 255, 0.24)'
  bctx.lineWidth = 4
  drawRoundedRect(bctx, 22, 22, W - 44, H - 44, 44)
  bctx.stroke()

  if (logoImg) {
    bctx.save()
    drawRoundedRect(bctx, W / 2 - 68, 168, 136, 136, 28)
    bctx.clip()
    drawImageCover(bctx, logoImg, W / 2 - 68, 168, 136, 136, 0, 1, true)
    bctx.restore()
  }

  bctx.textAlign = 'center'
  bctx.fillStyle = '#ffffff'
  bctx.font = '900 44px system-ui, -apple-system, sans-serif'
  bctx.fillText('CHANDIGARH UNIVERSITY', W / 2, 368)
  bctx.fillStyle = '#a1a1aa'
  bctx.font = '800 24px ui-monospace, SFMono-Regular, Menlo, monospace'
  bctx.fillText('PREVU ACADEMIC ARCHIVE', W / 2, 410)

  const cPhotoY = 460
  const cPhotoH = 450
  if (campusImg) {
    bctx.save()
    drawRoundedRect(bctx, 68, cPhotoY, W - 136, cPhotoH, 32)
    bctx.clip()
    drawImageCover(bctx, campusImg, 68, cPhotoY, W - 136, cPhotoH, 0.37, 0.63, true)
    bctx.restore()
    bctx.strokeStyle = 'rgba(255, 255, 255, 0.35)'
    bctx.lineWidth = 3
    drawRoundedRect(bctx, 68, cPhotoY, W - 136, cPhotoH, 32)
    bctx.stroke()
  }

  bctx.fillStyle = '#ffffff'
  bctx.font = '800 32px system-ui, -apple-system, sans-serif'
  bctx.fillText('616+ Verified Docs · 8 Semesters', W / 2, 998)

  bctx.fillStyle = '#a1a1aa'
  bctx.font = '500 24px system-ui, -apple-system, sans-serif'
  bctx.fillText('Previous Year Papers, Topper Notes,', W / 2, 1052)
  bctx.fillText('Reference Books & CBT Mock Tests.', W / 2, 1090)

  bctx.fillStyle = 'rgba(255, 255, 255, 0.08)'
  drawRoundedRect(bctx, W / 2 - 260, 1168, 520, 74, 20)
  bctx.fill()
  bctx.strokeStyle = 'rgba(255, 255, 255, 0.45)'
  bctx.lineWidth = 3
  bctx.stroke()
  bctx.fillStyle = '#ffffff'
  bctx.font = '800 24px ui-monospace, SFMono-Regular, Menlo, monospace'
  bctx.fillText('100% FREE · STUDENT BUILT', W / 2, 1214)

  bctx.fillStyle = '#71717a'
  bctx.font = '600 20px ui-monospace, SFMono-Regular, Menlo, monospace'
  bctx.fillText('prevu.in • Gharuan, Mohali, Punjab', W / 2, H - 64)

  // ------------------------------------------------------------------
  // 3. STRAP TEXTURE: Crisp Black & White Woven Band
  // ------------------------------------------------------------------
  const sc = document.createElement('canvas')
  sc.width = 1024
  sc.height = 192
  const sctx = sc.getContext('2d')!
  sctx.fillStyle = '#09090b'
  sctx.fillRect(0, 0, sc.width, sc.height)
  sctx.fillStyle = '#ffffff'
  sctx.fillRect(0, 14, sc.width, 5)
  sctx.fillRect(0, sc.height - 19, sc.width, 5)
  sctx.fillStyle = '#ffffff'
  sctx.font = '800 38px ui-monospace, SFMono-Regular, Menlo, monospace'
  sctx.textBaseline = 'middle'
  sctx.fillText('PREVU  ✦  CHANDIGARH UNIVERSITY  ✦  ', 24, sc.height / 2 + 1)

  return {
    front: fc.toDataURL('image/png'),
    back: bc.toDataURL('image/png'),
    strap: sc.toDataURL('image/png'),
  }
}

export default function LanyardShowcase() {
  const [textures, setTextures] = useState<{ front: string; back: string; strap: string } | null>(null)

  useEffect(() => {
    let active = true
    buildCardTextures().then(res => {
      if (active) setTextures(res)
    })
    return () => {
      active = false
    }
  }, [])

  return (
    <div className="relative w-full h-full">
      {textures && (
        <Lanyard
          frontImage={textures.front}
          backImage={textures.back}
          strapImage={textures.strap}
          cardColor="#0c0c0e"
          strapColor="#09090b"
          finish="glossy"
          metal="silver"
          orientation="portrait"
          cornerRadius={0.32}
          anchor="left"
          size={0.44}
          strapLength={0.38}
          breeze={0.55}
          interactive
          intro
        />
      )}
    </div>
  )
}
