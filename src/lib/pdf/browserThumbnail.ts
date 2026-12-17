'use client'

const PDFJS_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.min.mjs'
const PDFJS_WORKER_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.mjs'

const THUMB_WIDTH = 480
const THUMB_HEIGHT = 270

interface PdfJsViewport {
  width: number
  height: number
}

interface PdfJsPage {
  getViewport: (opts: { scale: number }) => PdfJsViewport
  render: (opts: { canvasContext: CanvasRenderingContext2D; viewport: PdfJsViewport }) => {
    promise: Promise<void>
  }
}

interface PdfJsDocument {
  getPage: (pageNumber: number) => Promise<PdfJsPage>
  destroy?: () => Promise<void>
}

interface PdfJsLib {
  GlobalWorkerOptions: { workerSrc: string }
  getDocument: (opts: { data: Uint8Array }) => { promise: Promise<PdfJsDocument> }
}

let cachedPdfJs: Promise<PdfJsLib> | null = null

async function loadPdfJs(): Promise<PdfJsLib> {
  if (!cachedPdfJs) {
    cachedPdfJs = (async () => {
      const mod = (await import(/* webpackIgnore: true */ PDFJS_CDN)) as PdfJsLib
      if (mod?.GlobalWorkerOptions) {
        mod.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_CDN
      }
      return mod
    })()
  }
  return cachedPdfJs
}

function canvasToJpegBlob(canvas: HTMLCanvasElement, quality = 0.82): Promise<Blob | null> {
  return new Promise(resolve => {
    canvas.toBlob(blob => resolve(blob), 'image/jpeg', quality)
  })
}

export async function generatePdfThumbnailBlobFromBytes(bytes: Uint8Array): Promise<Blob | null> {
  const pdfjs = await loadPdfJs()
  const pdf = await pdfjs.getDocument({ data: bytes }).promise

  try {
    const page = await pdf.getPage(1)
    const baseViewport = page.getViewport({ scale: 1 })
    const scale = THUMB_WIDTH / Math.max(baseViewport.width, 1)
    const viewport = page.getViewport({ scale })

    // Render full page-1 width onto temporary canvas, then crop top 480x270 cleanly
    const renderCanvas = document.createElement('canvas')
    renderCanvas.width = Math.round(viewport.width)
    renderCanvas.height = Math.round(viewport.height)
    const renderCtx = renderCanvas.getContext('2d')
    if (!renderCtx) return null

    renderCtx.fillStyle = '#ffffff'
    renderCtx.fillRect(0, 0, renderCanvas.width, renderCanvas.height)
    await page.render({ canvasContext: renderCtx, viewport }).promise

    const outCanvas = document.createElement('canvas')
    outCanvas.width = THUMB_WIDTH
    outCanvas.height = THUMB_HEIGHT
    const outCtx = outCanvas.getContext('2d')
    if (!outCtx) return null

    // Skip blank white top margins so thumbnails show actual headings/questions
    let cropY = 0
    const maxScanY = Math.max(0, renderCanvas.height - THUMB_HEIGHT)
    if (maxScanY > 16) {
      const imgData = renderCtx.getImageData(0, 0, renderCanvas.width, maxScanY).data
      const stride = renderCanvas.width * 4
      for (let y = 0; y < maxScanY; y += 2) {
        let hasInk = false
        for (let x = 8; x < renderCanvas.width - 8; x += 6) {
          const idx = y * stride + x * 4
          if (imgData[idx] < 240 || imgData[idx + 1] < 240 || imgData[idx + 2] < 240) {
            hasInk = true
            break
          }
        }
        if (hasInk) {
          cropY = Math.max(0, y - 12)
          break
        }
      }
    }

    outCtx.fillStyle = '#ffffff'
    outCtx.fillRect(0, 0, THUMB_WIDTH, THUMB_HEIGHT)
    const drawHeight = Math.min(renderCanvas.height - cropY, THUMB_HEIGHT)
    outCtx.drawImage(
      renderCanvas,
      0,
      cropY,
      renderCanvas.width,
      drawHeight,
      0,
      0,
      THUMB_WIDTH,
      drawHeight
    )

    return await canvasToJpegBlob(outCanvas, 0.82)
  } finally {
    await pdf.destroy?.().catch(() => {})
  }
}

async function generatePdfThumbnailBlob(file: File): Promise<Blob | null> {
  const bytes = new Uint8Array(await file.arrayBuffer())
  return await generatePdfThumbnailBlobFromBytes(bytes)
}

export function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : ''
      const idx = result.indexOf(',')
      resolve(idx >= 0 ? result.slice(idx + 1) : result)
    }
    reader.onerror = () => reject(new Error('Failed to read blob'))
    reader.readAsDataURL(blob)
  })
}

async function generateImageThumbnailBlob(file: File): Promise<Blob | null> {
  const objectUrl = URL.createObjectURL(file)
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image()
      el.onload = () => resolve(el)
      el.onerror = () => reject(new Error('Image load failed'))
      el.src = objectUrl
    })

    const outCanvas = document.createElement('canvas')
    outCanvas.width = THUMB_WIDTH
    outCanvas.height = THUMB_HEIGHT
    const ctx = outCanvas.getContext('2d')
    if (!ctx) return null

    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, THUMB_WIDTH, THUMB_HEIGHT)

    const scale = Math.max(THUMB_WIDTH / Math.max(img.width, 1), THUMB_HEIGHT / Math.max(img.height, 1))
    const drawW = img.width * scale
    const drawH = img.height * scale
    const dx = (THUMB_WIDTH - drawW) / 2
    ctx.drawImage(img, dx, 0, drawW, drawH)

    return await canvasToJpegBlob(outCanvas, 0.82)
  } finally {
    URL.revokeObjectURL(objectUrl)
  }
}

/**
 * Generates a 480x270 JPEG thumbnail Blob in the browser for PDF or image uploads.
 * Returns null gracefully if the file is not supported or rendering fails.
 */
export async function generateResourceThumbnailBlob(file: File): Promise<Blob | null> {
  try {
    const ext = (file.name.split('.').pop() || '').toLowerCase()
    if (file.type === 'application/pdf' || ext === 'pdf') {
      return await generatePdfThumbnailBlob(file)
    }
    if (
      file.type.startsWith('image/') ||
      ['jpg', 'jpeg', 'png', 'webp'].includes(ext)
    ) {
      return await generateImageThumbnailBlob(file)
    }
    return null
  } catch (err) {
    console.warn('Browser thumbnail generation skipped:', err)
    return null
  }
}
