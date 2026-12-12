/**
 * One-time local backfill script to generate 480x270 JPEG (~15-40 KB) thumbnails
 * for all approved PDF and image resources in Supabase Storage.
 *
 * Usage:
 *   node scripts/generate-thumbnails.mjs
 *   node scripts/generate-thumbnails.mjs --reset   (clears existing thumbnail_path first)
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createClient } from '@supabase/supabase-js'
import { chromium } from 'playwright'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const shouldReset = process.argv.includes('--reset')

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/)
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eqIdx = trimmed.indexOf('=')
    if (eqIdx === -1) continue
    const key = trimmed.slice(0, eqIdx).trim()
    let val = trimmed.slice(eqIdx + 1).trim()
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1)
    }
    if (!process.env[key]) {
      process.env[key] = val
    }
  }
}

loadEnvFile(path.join(rootDir, '.env.local'))
loadEnvFile(path.join(rootDir, '.env'))

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local')
  process.exit(1)
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
})

function resolveTargetPath(filePath) {
  if (!filePath) return null
  if (filePath.startsWith('http')) return null
  if (filePath.startsWith('[')) {
    try {
      const parsed = JSON.parse(filePath)
      return parsed[0]?.path || null
    } catch {
      return null
    }
  }
  return filePath
}

function getExt(filename = '', targetPath = '') {
  const pExt = (targetPath.split('?')[0].split('.').pop() || '').toLowerCase()
  if (pExt && /^[a-z0-9]{2,5}$/.test(pExt)) return pExt
  const clean = filename.replace(/\s*\([^)]*\)\s*$/, '').trim()
  return (clean.split('.').pop() || '').toLowerCase()
}

function getMimeFromExt(ext) {
  if (ext === 'png') return 'image/png'
  if (ext === 'webp') return 'image/webp'
  return 'image/jpeg'
}

const PDF_SHELL_HTML = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { width: 480px; height: 270px; overflow: hidden; background: #ffffff; display: flex; justify-content: center; align-items: flex-start; }
    canvas { width: 480px; height: auto; display: block; }
  </style>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.min.mjs" type="module"></script>
</head>
<body>
  <canvas id="c"></canvas>
  <script type="module">
    import * as pdfjsLib from 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.min.mjs';
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.mjs';
    window.__renderPdfBase64 = async (base64) => {
      const binStr = atob(base64);
      const bytes = new Uint8Array(binStr.length);
      for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
      const pdf = await pdfjsLib.getDocument({ data: bytes }).promise;
      const page = await pdf.getPage(1);
      const vp0 = page.getViewport({ scale: 1 });
      const scale = 480 / vp0.width;
      const viewport = page.getViewport({ scale });
      const canvas = document.getElementById('c');
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    };
    window.__PDFJS_LOADED__ = true;
  </script>
</body>
</html>`

async function main() {
  if (shouldReset) {
    console.log('Resetting existing thumbnail_path values...')
    const { error: resetErr } = await supabase
      .from('resources')
      .update({ thumbnail_path: null })
      .not('thumbnail_path', 'is', null)
    if (resetErr) {
      console.error('Reset failed:', resetErr.message)
      process.exit(1)
    }
  }

  console.log('Fetching approved resources missing thumbnails...')
  const { data: resources, error } = await supabase
    .from('resources')
    .select('id, file_path, original_filename, file_type, thumbnail_path')
    .eq('status', 'approved')
    .is('thumbnail_path', null)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Supabase query failed:', error.message)
    process.exit(1)
  }

  const eligible = (resources || []).filter(r => {
    const target = resolveTargetPath(r.file_path)
    if (!target) return false
    const ext = getExt(r.original_filename, target)
    return ['pdf', 'jpg', 'jpeg', 'png', 'webp'].includes(ext)
  })

  console.log(`Found ${eligible.length} eligible resources to process.`)
  if (eligible.length === 0) return

  const browser = await chromium.launch()
  const context = await browser.newContext({ viewport: { width: 480, height: 270 }, deviceScaleFactor: 1 })

  let successCount = 0
  let failCount = 0

  for (let i = 0; i < eligible.length; i++) {
    const r = eligible[i]
    const targetPath = resolveTargetPath(r.file_path)
    const ext = getExt(r.original_filename, targetPath)
    const thumbPath = `thumbnails/${r.id}.jpg`
    const page = await context.newPage()

    try {
      const { data: blob, error: dlErr } = await supabase.storage
        .from('resources')
        .download(targetPath)

      if (dlErr || !blob) {
        throw new Error(dlErr?.message || 'Storage download failed')
      }

      const buf = Buffer.from(await blob.arrayBuffer())
      const base64 = buf.toString('base64')

      if (ext === 'pdf') {
        await page.setContent(PDF_SHELL_HTML, { waitUntil: 'load' })
        await page.waitForFunction(() => Boolean(window.__PDFJS_LOADED__), { timeout: 15000 })
        await page.evaluate(b64 => window.__renderPdfBase64(b64), base64)
      } else {
        const mime = getMimeFromExt(ext)
        const dataUrl = `data:${mime};base64,${base64}`
        await page.setContent(
          `<!DOCTYPE html><html><body style="margin:0;width:480px;height:270px;overflow:hidden;background:#0d1117;"><img id="im" src="${dataUrl}" style="width:480px;height:270px;object-fit:cover;object-position:top center;display:block;" /></body></html>`,
          { waitUntil: 'load' }
        )
        await page.waitForFunction(() => {
          const im = document.getElementById('im')
          return im && im.complete && im.naturalWidth > 0
        }, { timeout: 10000 })
      }

      const jpegBuffer = await page.screenshot({ type: 'jpeg', quality: 72 })

      const { error: uploadErr } = await supabase.storage
        .from('resources')
        .upload(thumbPath, jpegBuffer, {
          contentType: 'image/jpeg',
          cacheControl: '31536000',
          upsert: true,
        })

      if (uploadErr) throw new Error(uploadErr.message)

      const { error: updateErr } = await supabase
        .from('resources')
        .update({ thumbnail_path: thumbPath })
        .eq('id', r.id)

      if (updateErr) throw new Error(updateErr.message)

      successCount++
      console.log(`[${i + 1}/${eligible.length}] OK (${Math.round(jpegBuffer.length / 1024)} KB) -> ${r.original_filename || r.id}`)
    } catch (err) {
      failCount++
      console.warn(`[${i + 1}/${eligible.length}] SKIP ${r.id}: ${err.message}`)
    } finally {
      await page.close()
    }
  }

  await browser.close()
  console.log(`\nDone! Generated ${successCount} thumbnails, skipped ${failCount}.`)
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
