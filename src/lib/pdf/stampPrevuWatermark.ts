import { PDFDocument, PDFName, PDFString, StandardFonts, degrees, rgb } from 'pdf-lib'
import { PREVU_WATERMARK_TEXT, WHATSAPP_COMMUNITY_URL } from '@/lib/constants/community'

/**
 * Stamps a subtle PREVU diagonal watermark and a top header bar with the
 * clickable WhatsApp Community link onto every page of a PDF buffer.
 */
export async function stampPrevuWatermark(pdfBytes: ArrayBuffer | Uint8Array): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.load(pdfBytes, { ignoreEncryption: true })
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold)
  const regularFont = await pdfDoc.embedFont(StandardFonts.Helvetica)

  const headerText = `WhatsApp Community: ${WHATSAPP_COMMUNITY_URL}`
  const pages = pdfDoc.getPages()

  for (const page of pages) {
    const { width, height } = page.getSize()

    // 1. Subtle diagonal PREVU watermark in the center of the page
    const watermarkSize = Math.max(42, Math.min(width, height) * 0.13)
    const watermarkWidth = boldFont.widthOfTextAtSize(PREVU_WATERMARK_TEXT, watermarkSize)
    page.drawText(PREVU_WATERMARK_TEXT, {
      x: (width - watermarkWidth * 0.82) / 2,
      y: height * 0.42,
      size: watermarkSize,
      font: boldFont,
      color: rgb(0.14, 0.53, 0.21),
      opacity: 0.08,
      rotate: degrees(35),
    })

    // 2. Top header bar: PREVU logo text + clickable WhatsApp Community link
    const headerY = height - 16
    page.drawText(PREVU_WATERMARK_TEXT, {
      x: 24,
      y: headerY,
      size: 9.5,
      font: boldFont,
      color: rgb(0.14, 0.53, 0.21),
      opacity: 0.9,
    })

    const linkFontSize = 8
    const linkWidth = regularFont.widthOfTextAtSize(headerText, linkFontSize)
    const linkX = Math.max(80, width - linkWidth - 24)
    page.drawText(headerText, {
      x: linkX,
      y: headerY,
      size: linkFontSize,
      font: regularFont,
      color: rgb(0.2, 0.25, 0.33),
      opacity: 0.88,
    })

    // Subtle divider line below header
    page.drawLine({
      start: { x: 24, y: height - 21 },
      end: { x: Math.max(24, width - 24), y: height - 21 },
      thickness: 0.5,
      color: rgb(0.82, 0.85, 0.89),
      opacity: 0.7,
    })

    // Clickable URI link annotation over the WhatsApp Community text
    const linkAnnotation = pdfDoc.context.register(
      pdfDoc.context.obj({
        Type: 'Annot',
        Subtype: 'Link',
        Rect: [linkX, headerY - 3, linkX + linkWidth, headerY + linkFontSize + 3],
        Border: [0, 0, 0],
        A: {
          Type: 'Action',
          S: 'URI',
          URI: PDFString.of(WHATSAPP_COMMUNITY_URL),
        },
      })
    )

    const existingAnnots = page.node.Annots()
    if (existingAnnots) {
      existingAnnots.push(linkAnnotation)
    } else {
      page.node.set(PDFName.of('Annots'), pdfDoc.context.obj([linkAnnotation]))
    }
  }

  return pdfDoc.save()
}
