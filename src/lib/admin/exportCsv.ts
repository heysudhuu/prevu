/**
 * Zero-dependency browser-side CSV exporter for Admin Studio tables.
 */
export function exportRowsToCsv<T extends Record<string, unknown>>(
  filename: string,
  columns: { key: keyof T; label: string }[],
  rows: T[]
) {
  if (typeof window === 'undefined' || rows.length === 0) return

  const escapeCell = (val: unknown): string => {
    if (val === null || val === undefined) return ''
    const str = String(val).replace(/\r?\n/g, ' ').replace(/"/g, '""')
    return /[",]/.test(str) ? `"${str}"` : str
  }

  const headerLine = columns.map(c => escapeCell(c.label)).join(',')
  const bodyLines = rows.map(row =>
    columns.map(c => escapeCell(row[c.key])).join(',')
  )
  const csv = [headerLine, ...bodyLines].join('\n')

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename.endsWith('.csv') ? filename : `${filename}.csv`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
