#!/usr/bin/env node
/**
 * One-off bulk PDF compression script for Supabase Storage (`resources` bucket).
 * Compresses all PDFs larger than 5 MB (configurable via --min-mb) and re-uploads
 * them to the exact same storage path with `cacheControl: '31536000'`.
 *
 * Supports two engines:
 *   1. iLovePDF REST API (`--engine=ilovepdf`, requires ILOVEPDF_PUBLIC_KEY & ILOVEPDF_SECRET_KEY)
 *   2. Local Ghostscript (`--engine=gs`, requires `gswin64c` or `gs` on PATH — free & unlimited)
 *
 * Usage:
 *   node scripts/compress-large-pdfs.mjs --dry-run
 *   node scripts/compress-large-pdfs.mjs --engine=ilovepdf --limit=20
 *   node scripts/compress-large-pdfs.mjs --engine=gs --min-mb=5
 */

import fs from 'node:fs'
import fsp from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { createClient } from '@supabase/supabase-js'

const execFileAsync = promisify(execFile)

// Load .env.local if present
function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return
  const content = fs.readFileSync(filePath, 'utf8')
  for (const line of content.split(/\r?\n/)) {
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

loadEnvFile(path.resolve(process.cwd(), '.env.local'))
loadEnvFile(path.resolve(process.cwd(), '.env'))

// Parse CLI args
const args = process.argv.slice(2)
const isDryRun = args.includes('--dry-run')
const engineArg = args.find((a) => a.startsWith('--engine='))?.split('=')[1] || 'ilovepdf'
const minMbArg = Number(args.find((a) => a.startsWith('--min-mb='))?.split('=')[1] || '5')
const limitArg = Number(args.find((a) => a.startsWith('--limit='))?.split('=')[1] || '0')
const bucketName = args.find((a) => a.startsWith('--bucket='))?.split('=')[1] || 'resources'

const MIN_BYTES = Math.max(1, minMbArg) * 1024 * 1024

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment/.env.local')
  process.exit(1)
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
})

function formatMb(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

/**
 * Recursively list all files in a Supabase Storage bucket.
 */
async function listAllObjects(prefix = '') {
  const results = []
  let offset = 0
  const pageSize = 100

  while (true) {
    const { data, error } = await supabase.storage
      .from(bucketName)
      .list(prefix, { limit: pageSize, offset, sortBy: { column: 'name', order: 'asc' } })

    if (error) {
      throw new Error(`Storage list failed at "${prefix}": ${error.message}`)
    }
    if (!data || data.length === 0) break

    for (const item of data) {
      const fullPath = prefix ? `${prefix}/${item.name}` : item.name
      if (item.id === null) {
        // Folder
        const nested = await listAllObjects(fullPath)
        results.push(...nested)
      } else {
        results.push({
          path: fullPath,
          size: Number(item.metadata?.size || 0),
          mimetype: item.metadata?.mimetype || '',
        })
      }
    }

    if (data.length < pageSize) break
    offset += pageSize
  }

  return results
}

/**
 * Authenticate with iLovePDF REST API and return a short-lived Bearer token.
 */
async function getILovePdfToken() {
  const publicKey = process.env.ILOVEPDF_PUBLIC_KEY
  if (!publicKey) {
    throw new Error('Missing ILOVEPDF_PUBLIC_KEY in environment/.env.local')
  }

  const res = await fetch('https://api.ilovepdf.com/v1/auth', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ public_key: publicKey }),
  })
  if (!res.ok) {
    throw new Error(`iLovePDF auth failed (${res.status}): ${await res.text()}`)
  }
  const json = await res.json()
  return json.token
}

/**
 * Compress a PDF buffer via iLovePDF REST API (`compress` task, recommended level).
 */
async function compressWithILovePdf(pdfBuffer, filename, token) {
  // 1. Start task
  const startRes = await fetch('https://api.ilovepdf.com/v1/start/compress', {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!startRes.ok) {
    throw new Error(`iLovePDF start failed (${startRes.status}): ${await startRes.text()}`)
  }
  const { server, task } = await startRes.json()

  // 2. Upload PDF
  const form = new FormData()
  form.append('task', task)
  form.append('file', new Blob([pdfBuffer], { type: 'application/pdf' }), filename)

  const uploadRes = await fetch(`https://${server}/v1/upload`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: form,
  })
  if (!uploadRes.ok) {
    throw new Error(`iLovePDF upload failed (${uploadRes.status}): ${await uploadRes.text()}`)
  }
  const { server_filename } = await uploadRes.json()

  // 3. Process compress task
  const processRes = await fetch(`https://${server}/v1/process`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      task,
      tool: 'compress',
      compression_level: 'recommended',
      files: [{ server_filename, filename }],
    }),
  })
  if (!processRes.ok) {
    throw new Error(`iLovePDF process failed (${processRes.status}): ${await processRes.text()}`)
  }

  // 4. Download compressed PDF
  const dlRes = await fetch(`https://${server}/v1/download/${task}`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!dlRes.ok) {
    throw new Error(`iLovePDF download failed (${dlRes.status}): ${await dlRes.text()}`)
  }
  return Buffer.from(await dlRes.arrayBuffer())
}

/**
 * Compress a PDF buffer locally using Ghostscript (`gswin64c` on Windows or `gs` on Unix).
 */
async function compressWithGhostscript(pdfBuffer) {
  const tmpDir = await fsp.mkdtemp(path.join(os.tmpdir(), 'prevu-gs-'))
  const inPath = path.join(tmpDir, 'input.pdf')
  const outPath = path.join(tmpDir, 'output.pdf')

  try {
    await fsp.writeFile(inPath, pdfBuffer)
    const gsBin = process.platform === 'win32' ? 'gswin64c' : 'gs'
    await execFileAsync(gsBin, [
      '-sDEVICE=pdfwrite',
      '-dCompatibilityLevel=1.4',
      '-dPDFSETTINGS=/ebook',
      '-dNOPAUSE',
      '-dQUIET',
      '-dBATCH',
      `-sOutputFile=${outPath}`,
      inPath,
    ])
    return await fsp.readFile(outPath)
  } finally {
    await fsp.rm(tmpDir, { recursive: true, force: true }).catch(() => {})
  }
}

async function main() {
  console.log(`Scanning bucket "${bucketName}" for PDFs > ${minMbArg} MB (engine=${engineArg}, dryRun=${isDryRun})...`)
  const allObjects = await listAllObjects()

  let targets = allObjects
    .filter((o) => {
      const isPdf = o.path.toLowerCase().endsWith('.pdf') || o.mimetype === 'application/pdf'
      return isPdf && o.size > MIN_BYTES
    })
    .sort((a, b) => b.size - a.size)

  if (limitArg > 0) {
    targets = targets.slice(0, limitArg)
  }

  const totalOriginalBytes = targets.reduce((acc, t) => acc + t.size, 0)
  console.log(`Found ${targets.length} PDF(s) > ${minMbArg} MB (total: ${formatMb(totalOriginalBytes)}).`)

  if (targets.length === 0) return

  if (isDryRun) {
    for (const t of targets) {
      console.log(`  [DRY RUN] ${t.path} (${formatMb(t.size)})`)
    }
    return
  }

  let ilovepdfToken = null
  if (engineArg === 'ilovepdf') {
    ilovepdfToken = await getILovePdfToken()
  }

  let totalSavedBytes = 0
  let compressedCount = 0

  for (let i = 0; i < targets.length; i++) {
    const item = targets[i]
    const label = `[${i + 1}/${targets.length}] ${item.path}`
    try {
      const { data: blob, error: dlErr } = await supabase.storage.from(bucketName).download(item.path)
      if (dlErr || !blob) {
        console.warn(`${label} -> Download failed: ${dlErr?.message}`)
        continue
      }

      const originalBuf = Buffer.from(await blob.arrayBuffer())
      const filename = path.basename(item.path)

      const compressedBuf =
        engineArg === 'gs'
          ? await compressWithGhostscript(originalBuf)
          : await compressWithILovePdf(originalBuf, filename, ilovepdfToken)

      // Sanity check: must be valid PDF and smaller than original
      if (compressedBuf.subarray(0, 5).toString('ascii') !== '%PDF-') {
        console.warn(`${label} -> Skipped (output is not a valid PDF)`)
        continue
      }
      if (compressedBuf.length >= originalBuf.length) {
        console.log(`${label} -> Skipped (already optimal: ${formatMb(originalBuf.length)})`)
        continue
      }

      const { error: upErr } = await supabase.storage.from(bucketName).upload(item.path, compressedBuf, {
        contentType: 'application/pdf',
        cacheControl: '31536000',
        upsert: true,
      })

      if (upErr) {
        console.warn(`${label} -> Re-upload failed: ${upErr.message}`)
        continue
      }

      const saved = originalBuf.length - compressedBuf.length
      totalSavedBytes += saved
      compressedCount++
      const pct = ((saved / originalBuf.length) * 100).toFixed(1)
      console.log(
        `${label} -> ${formatMb(originalBuf.length)} -> ${formatMb(compressedBuf.length)} (-${pct}%)`
      )
    } catch (err) {
      console.error(`${label} -> Error:`, err instanceof Error ? err.message : err)
    }
  }

  console.log(`\nDone! Compressed ${compressedCount}/${targets.length} PDFs, saved ${formatMb(totalSavedBytes)} total.`)
}

main().catch((err) => {
  console.error('Fatal error:', err)
  process.exit(1)
})
