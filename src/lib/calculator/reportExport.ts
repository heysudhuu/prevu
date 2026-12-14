import { PDFArray, PDFDocument, PDFName, PDFString, StandardFonts, rgb } from 'pdf-lib'

export const PREVU_WHATSAPP_COMMUNITY_URL = 'https://chat.whatsapp.com/I8GLpajPi397aWEhz61Vnt'

export interface ReportSummaryItem {
  label: string
  value: string
}

export interface ReportRow {
  col1: string
  col2: string
  col3: string
  col4: string
}

export interface ScoreReportData {
  filename: string
  title: string
  subtitle: string
  studentName?: string
  metaLine?: string
  summary: ReportSummaryItem[]
  columns: [string, string, string, string]
  rows: ReportRow[]
  note?: string
}

const DEFAULT_DISCLAIMER =
  'Estimated Prediction Only: These marks, grades, and GPA values are approximate projections based on standard weightages and may vary slightly from official CUIMS results due to relative grading curves, normalization, and rounding.'

// Strip any characters outside WinAnsi so pdf-lib StandardFonts never throws
function sanitizePdfText(text: string): string {
  return String(text ?? '')
    .replace(/→/g, '->')
    .replace(/·/g, '|')
    .replace(/×/g, 'x')
    .replace(/≥/g, '>=')
    .replace(/—|–/g, '-')
    .replace(/[^\x20-\x7E]/g, ' ')
    .trim()
}

async function loadPrevuLogoPngBytes(): Promise<Uint8Array | null> {
  try {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve()
      img.onerror = () => reject(new Error('Failed to load SVG logo'))
      img.src = '/images/prevu-icon.svg'
    })
    const canvas = document.createElement('canvas')
    canvas.width = 128
    canvas.height = 128
    const ctx = canvas.getContext('2d')
    if (!ctx) return null
    ctx.drawImage(img, 0, 0, 128, 128)
    const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'))
    if (!blob) return null
    return new Uint8Array(await blob.arrayBuffer())
  } catch {
    return null
  }
}

export async function downloadScoreReportPdf(report: ScoreReportData): Promise<void> {
  const doc = await PDFDocument.create()
  const fontRegular = await doc.embedFont(StandardFonts.Helvetica)
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold)

  const pageWidth = 595.28 // A4 width
  const pageHeight = 841.89 // A4 height
  const margin = 42
  const contentWidth = pageWidth - margin * 2

  let page = doc.addPage([pageWidth, pageHeight])
  let y = pageHeight - margin

  const emerald = rgb(0.06, 0.52, 0.36)
  const emeraldLight = rgb(0.2, 0.83, 0.6)
  const darkInk = rgb(0.09, 0.1, 0.12)
  const mutedInk = rgb(0.38, 0.41, 0.46)
  const borderGray = rgb(0.86, 0.88, 0.9)
  const softBg = rgb(0.96, 0.97, 0.98)

  // Top Header Band
  const headerH = 62
  page.drawRectangle({
    x: margin,
    y: y - headerH,
    width: contentWidth,
    height: headerH,
    color: rgb(0.05, 0.08, 0.1),
  })

  // Left: Prevu Logo
  let textStartX = margin + 14
  const logoBytes = await loadPrevuLogoPngBytes()
  if (logoBytes) {
    try {
      const logoImg = await doc.embedPng(logoBytes)
      page.drawImage(logoImg, {
        x: margin + 12,
        y: y - 48,
        width: 34,
        height: 34,
      })
      textStartX = margin + 54
    } catch {
      // Fallback to text-only if PNG embed fails
    }
  } else {
    try {
      const res = await fetch('/images/prevu-logo.jpg')
      if (res.ok) {
        const jpgBytes = new Uint8Array(await res.arrayBuffer())
        const jpgImg = await doc.embedJpg(jpgBytes)
        page.drawImage(jpgImg, {
          x: margin + 12,
          y: y - 48,
          width: 34,
          height: 34,
        })
        textStartX = margin + 54
      }
    } catch {
      // Ignore fallback error
    }
  }

  page.drawText('PREVU_ ACADEMIC SCORE REPORT', {
    x: textStartX,
    y: y - 24,
    size: 12.5,
    font: fontBold,
    color: rgb(1, 1, 1),
  })

  const meta = sanitizePdfText(
    [
      report.studentName ? `Student: ${report.studentName}` : '',
      report.metaLine || '',
      `Generated: ${new Date().toLocaleDateString()}`,
    ]
      .filter(Boolean)
      .join(' | ')
  )
  page.drawText(meta.slice(0, 56), {
    x: textStartX,
    y: y - 42,
    size: 8,
    font: fontRegular,
    color: rgb(0.72, 0.85, 0.8),
  })

  // Right: WhatsApp Community Badge + Clickable Link Annotation
  const waBoxW = 166
  const waBoxH = 38
  const waBoxX = margin + contentWidth - waBoxW - 10
  const waBoxY = y - 50
  page.drawRectangle({
    x: waBoxX,
    y: waBoxY,
    width: waBoxW,
    height: waBoxH,
    color: rgb(0.06, 0.22, 0.16),
    borderColor: emeraldLight,
    borderWidth: 0.9,
  })
  page.drawText('JOIN WHATSAPP COMMUNITY', {
    x: waBoxX + 9,
    y: waBoxY + 23,
    size: 7.5,
    font: fontBold,
    color: emeraldLight,
  })
  page.drawText('chat.whatsapp.com/I8GLpajPi397aWEhz61Vnt', {
    x: waBoxX + 9,
    y: waBoxY + 10,
    size: 6.3,
    font: fontRegular,
    color: rgb(0.9, 0.96, 0.94),
  })

  const linkAnnotation = doc.context.obj({
    Type: 'Annot',
    Subtype: 'Link',
    Rect: [waBoxX, waBoxY, waBoxX + waBoxW, waBoxY + waBoxH],
    Border: [0, 0, 0],
    A: {
      Type: 'Action',
      S: 'URI',
      URI: PDFString.of(PREVU_WHATSAPP_COMMUNITY_URL),
    },
  })
  const linkRef = doc.context.register(linkAnnotation)
  const existingAnnots = page.node.lookupMaybe(PDFName.of('Annots'), PDFArray)
  if (existingAnnots) {
    existingAnnots.push(linkRef)
  } else {
    page.node.set(PDFName.of('Annots'), doc.context.obj([linkRef]))
  }

  y -= headerH + 20

  // Report Title & Subtitle
  page.drawText(sanitizePdfText(report.title), {
    x: margin,
    y,
    size: 15,
    font: fontBold,
    color: darkInk,
  })
  y -= 16

  page.drawText(sanitizePdfText(report.subtitle).slice(0, 100), {
    x: margin,
    y,
    size: 9.5,
    font: fontRegular,
    color: mutedInk,
  })
  y -= 20

  // Summary KPI Cards
  if (report.summary.length > 0) {
    const count = Math.min(4, report.summary.length)
    const gap = 8
    const boxW = (contentWidth - gap * (count - 1)) / count
    const boxH = 44

    report.summary.slice(0, 4).forEach((item, idx) => {
      const bx = margin + idx * (boxW + gap)
      page.drawRectangle({
        x: bx,
        y: y - boxH,
        width: boxW,
        height: boxH,
        color: softBg,
        borderColor: borderGray,
        borderWidth: 1,
      })
      page.drawText(sanitizePdfText(item.label).toUpperCase().slice(0, 22), {
        x: bx + 8,
        y: y - 15,
        size: 7.5,
        font: fontBold,
        color: mutedInk,
      })
      page.drawText(sanitizePdfText(item.value).slice(0, 20), {
        x: bx + 8,
        y: y - 33,
        size: 13,
        font: fontBold,
        color: idx === 0 ? emerald : darkInk,
      })
    })
    y -= boxH + 18
  }

  // Table Header
  const colWidths = [contentWidth * 0.44, contentWidth * 0.18, contentWidth * 0.18, contentWidth * 0.2]
  const drawTableHeader = () => {
    page.drawRectangle({
      x: margin,
      y: y - 22,
      width: contentWidth,
      height: 22,
      color: rgb(0.92, 0.94, 0.96),
      borderColor: borderGray,
      borderWidth: 1,
    })
    let cx = margin + 8
    report.columns.forEach((col, i) => {
      page.drawText(sanitizePdfText(col).toUpperCase().slice(0, 28), {
        x: cx,
        y: y - 14.5,
        size: 8,
        font: fontBold,
        color: darkInk,
      })
      cx += colWidths[i]
    })
    y -= 22
  }

  drawTableHeader()

  // Table Rows
  for (let rIdx = 0; rIdx < report.rows.length; rIdx++) {
    if (y < margin + 70) {
      page = doc.addPage([pageWidth, pageHeight])
      y = pageHeight - margin
      drawTableHeader()
    }
    const row = report.rows[rIdx]
    const rowH = 21
    if (rIdx % 2 === 1) {
      page.drawRectangle({
        x: margin,
        y: y - rowH,
        width: contentWidth,
        height: rowH,
        color: rgb(0.985, 0.99, 0.995),
      })
    }
    page.drawLine({
      start: { x: margin, y: y - rowH },
      end: { x: margin + contentWidth, y: y - rowH },
      thickness: 0.5,
      color: borderGray,
    })

    const vals = [row.col1, row.col2, row.col3, row.col4]
    let cx = margin + 8
    vals.forEach((val, i) => {
      const maxChars = i === 0 ? 38 : 16
      page.drawText(sanitizePdfText(val).slice(0, maxChars), {
        x: cx,
        y: y - 14,
        size: 9,
        font: i === 0 ? fontBold : fontRegular,
        color: darkInk,
      })
      cx += colWidths[i]
    })
    y -= rowH
  }

  // Disclaimer Footer
  y -= 20
  if (y < margin + 45) {
    page = doc.addPage([pageWidth, pageHeight])
    y = pageHeight - margin
  }
  const noteText = sanitizePdfText(report.note || DEFAULT_DISCLAIMER)
  const words = noteText.split(' ')
  const lines: string[] = []
  let current = ''
  for (const w of words) {
    if ((current + ' ' + w).trim().length > 92) {
      lines.push(current.trim())
      current = w
    } else {
      current = (current + ' ' + w).trim()
    }
  }
  if (current) lines.push(current)

  page.drawRectangle({
    x: margin,
    y: y - (lines.length * 11 + 14),
    width: contentWidth,
    height: lines.length * 11 + 14,
    color: rgb(1, 0.98, 0.93),
    borderColor: rgb(0.95, 0.82, 0.55),
    borderWidth: 0.8,
  })
  lines.forEach((ln, idx) => {
    page.drawText(ln, {
      x: margin + 8,
      y: y - 12 - idx * 11,
      size: 8,
      font: fontRegular,
      color: rgb(0.45, 0.3, 0.05),
    })
  })

  const bytes = await doc.save()
  const blob = new Blob([bytes as BlobPart], { type: 'application/pdf' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = report.filename.endsWith('.pdf') ? report.filename : `${report.filename}.pdf`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function escapeHtml(str: string): string {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function printScoreReport(report: ScoreReportData): void {
  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  const logoSrc = `${origin}/images/prevu-icon.svg`

  const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(report.title)}</title>
  <style>
    * {
      box-sizing: border-box;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    body { margin: 28px; color: #111827; background: #fff; }
    .banner {
      background: #0d1418;
      color: #fff;
      padding: 14px 18px;
      border-radius: 12px;
      margin-bottom: 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    .banner-left { display: flex; align-items: center; gap: 12px; }
    .banner-logo { width: 38px; height: 38px; border-radius: 8px; flex-shrink: 0; }
    .banner h1 { margin: 0 0 3px; font-size: 15px; letter-spacing: 0.04em; color: #ffffff; }
    .banner h1 span { color: #34d399; }
    .banner p { margin: 0; font-size: 10.5px; color: #a7f3d0; }
    .wa-box {
      text-decoration: none;
      background: #0f3628;
      border: 1px solid #34d399;
      border-radius: 8px;
      padding: 7px 11px;
      text-align: right;
      flex-shrink: 0;
    }
    .wa-title { display: block; font-size: 9.5px; font-weight: 800; letter-spacing: 0.05em; color: #34d399; text-transform: uppercase; }
    .wa-url { display: block; font-size: 8.5px; color: #ecfdf5; margin-top: 2px; }
    h2 { margin: 0 0 4px; font-size: 18px; }
    .sub { margin: 0 0 16px; font-size: 12px; color: #4b5563; }
    .kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 10px; margin-bottom: 18px; }
    .kpi { border: 1px solid #e5e7eb; background: #f9fafb; border-radius: 8px; padding: 10px 12px; }
    .kpi-label { font-size: 10px; font-weight: 700; text-transform: uppercase; color: #6b7280; }
    .kpi-val { font-size: 18px; font-weight: 800; color: #111827; margin-top: 3px; }
    .kpi:first-child .kpi-val { color: #059669; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 12px; }
    th { text-align: left; background: #f3f4f6; padding: 9px 10px; font-size: 10px; text-transform: uppercase; border-bottom: 2px solid #d1d5db; }
    td { padding: 8px 10px; border-bottom: 1px solid #e5e7eb; }
    tr:nth-child(even) td { background: #fafafa; }
    .note { border: 1px solid #fcd34d; background: #fffbeb; color: #78350f; padding: 10px 12px; border-radius: 8px; font-size: 11px; line-height: 1.5; }
    @media print { body { margin: 12mm; } }
  </style>
</head>
<body>
  <div class="banner">
    <div class="banner-left">
      <img class="banner-logo" src="${escapeHtml(logoSrc)}" alt="Prevu" />
      <div>
        <h1>PRE<span>VU_</span> ACADEMIC SCORE REPORT</h1>
        <p>${escapeHtml([report.studentName ? `Student: ${report.studentName}` : '', report.metaLine || '', `Generated: ${new Date().toLocaleString()}`].filter(Boolean).join('  |  '))}</p>
      </div>
    </div>
    <a class="wa-box" href="${escapeHtml(PREVU_WHATSAPP_COMMUNITY_URL)}" target="_blank" rel="noopener noreferrer">
      <span class="wa-title">Join WhatsApp Community</span>
      <span class="wa-url">chat.whatsapp.com/I8GLpajPi397aWEhz61Vnt</span>
    </a>
  </div>
  <h2>${escapeHtml(report.title)}</h2>
  <p class="sub">${escapeHtml(report.subtitle)}</p>
  <div class="kpis">
    ${report.summary
      .map(
        s =>
          `<div class="kpi"><div class="kpi-label">${escapeHtml(s.label)}</div><div class="kpi-val">${escapeHtml(s.value)}</div></div>`
      )
      .join('')}
  </div>
  <table>
    <thead>
      <tr>${report.columns.map(c => `<th>${escapeHtml(c)}</th>`).join('')}</tr>
    </thead>
    <tbody>
      ${report.rows
        .map(
          r =>
            `<tr><td><strong>${escapeHtml(r.col1)}</strong></td><td>${escapeHtml(r.col2)}</td><td>${escapeHtml(r.col3)}</td><td>${escapeHtml(r.col4)}</td></tr>`
        )
        .join('')}
    </tbody>
  </table>
  <div class="note">${escapeHtml(report.note || DEFAULT_DISCLAIMER)}</div>
  <script>window.onload = function(){ setTimeout(function(){ window.print(); }, 180); };</script>
</body>
</html>`

  const win = window.open('', '_blank', 'width=900,height=720')
  if (win) {
    win.document.open()
    win.document.write(html)
    win.document.close()
  } else {
    window.print()
  }
}
