/**
 * Formats a clean branded download filename in the form `PREVU_<Subject_Name>.<ext>`
 * so raw storage paths or uploaded original filenames are never exposed on download.
 */
export function formatPrevuDownloadFilename(options: {
  subjectName?: string | null
  originalFilename?: string | null
  filePath?: string | null
  fallbackId?: string | number
  defaultExtension?: string
}): string {
  const { subjectName, originalFilename, filePath, fallbackId, defaultExtension = 'pdf' } = options

  // Extract real extension from original filename or storage path
  const rawSource = (originalFilename || filePath || '').trim()
  const extMatch = rawSource.match(/\.([a-zA-Z0-9]{2,5})(?:$|\?)/)
  const ext = extMatch ? extMatch[1].toLowerCase() : defaultExtension

  const rawSubject = (subjectName || '').trim()
  const sanitizedSubject = rawSubject
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .replace(/_+/g, '_')

  if (sanitizedSubject) {
    return `PREVU_${sanitizedSubject}.${ext}`
  }

  const cleanFallback = fallbackId !== undefined ? String(fallbackId).replace(/[^a-zA-Z0-9_-]/g, '_') : 'Document'
  return `PREVU_${cleanFallback}.${ext}`
}
