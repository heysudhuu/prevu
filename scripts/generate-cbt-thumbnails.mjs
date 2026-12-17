import fs from 'node:fs/promises'
import path from 'node:path'
import { chromium } from 'playwright'

const ROOT = process.cwd()
const NOTES_DIR = path.join(ROOT, 'public', 'cbt-notes')
const THUMBS_DIR = path.join(ROOT, 'public', 'cbt-thumbs')
const SPECS_FILE = path.join(ROOT, 'src', 'lib', 'cbt', 'cbtNotesResources.ts')

async function loadSpecs() {
  const src = await fs.readFile(SPECS_FILE, 'utf8')
  const specs = []
  const regex = /\{\s*id:\s*'([^']+)'[^}]*?filename:\s*'([^']+)'\s*,?\s*\}/gs
  let match
  while ((match = regex.exec(src)) !== null) {
    specs.push({ id: match[1], filename: match[2] })
  }
  return specs
}

async function main() {
  await fs.mkdir(THUMBS_DIR, { recursive: true })
  const specs = await loadSpecs()
  if (specs.length === 0) {
    throw new Error('No LOCAL_CBT_NOTE_SPECS found')
  }

  const browser = await chromium.launch({ headless: true })
  const page = await browser.newPage()

  await page.setContent(`
    <!DOCTYPE html>
    <html>
      <body>
        <script type="module">
          import * as pdfjsLib from 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.min.mjs';
          pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.mjs';
          window.renderPdfThumb = async (base64Pdf) => {
            const bin = atob(base64Pdf);
            const bytes = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
            const pdf = await pdfjsLib.getDocument({ data: bytes }).promise;
            try {
              const pg = await pdf.getPage(1);
              const baseVp = pg.getViewport({ scale: 1 });
              const scale = 480 / Math.max(baseVp.width, 1);
              const vp = pg.getViewport({ scale });
              const srcCanvas = document.createElement('canvas');
              srcCanvas.width = Math.round(vp.width);
              srcCanvas.height = Math.round(vp.height);
              await pg.render({ canvasContext: srcCanvas.getContext('2d'), viewport: vp }).promise;

              const outCanvas = document.createElement('canvas');
              outCanvas.width = 480;
              outCanvas.height = 270;
              const ctx = outCanvas.getContext('2d');
              ctx.fillStyle = '#ffffff';
              ctx.fillRect(0, 0, 480, 270);
              const drawH = Math.min(srcCanvas.height, 270);
              ctx.drawImage(srcCanvas, 0, 0, srcCanvas.width, drawH, 0, 0, 480, drawH);
              return outCanvas.toDataURL('image/jpeg', 0.84).split(',')[1];
            } finally {
              await pdf.destroy?.();
            }
          };
        </script>
      </body>
    </html>
  `, { waitUntil: 'networkidle' })

  let generated = 0
  for (const spec of specs) {
    const pdfPath = path.join(NOTES_DIR, spec.filename)
    const outPath = path.join(THUMBS_DIR, `${spec.id}.jpg`)
    try {
      const pdfBytes = await fs.readFile(pdfPath)
      const base64Pdf = pdfBytes.toString('base64')
      const base64Jpg = await page.evaluate(
        (b64) => window.renderPdfThumb(b64),
        base64Pdf
      )
      await fs.writeFile(outPath, Buffer.from(base64Jpg, 'base64'))
      generated++
      console.log(`[${generated}/${specs.length}] ${spec.id}.jpg`)
    } catch (err) {
      console.error(`Failed ${spec.id}:`, err?.message || err)
    }
  }

  await browser.close()
  console.log(`Done: ${generated}/${specs.length} thumbnails generated.`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
