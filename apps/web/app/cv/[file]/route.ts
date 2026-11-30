import { jsPDF } from "jspdf"

import { getCv } from "@/lib/cv"

export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return [{ file: "en.pdf" }, { file: "id.pdf" }]
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  if (file !== "en.pdf" && file !== "id.pdf") return new Response(null, { status: 404 })

  const cv = getCv(file === "id.pdf" ? "id" : "en")
  const pdf = new jsPDF({ format: "a4", compress: true })
  const margin = 17
  const width = pdf.internal.pageSize.getWidth() - 2 * margin
  const bottom = pdf.internal.pageSize.getHeight() - margin
  let y = margin + 4

  pdf.setProperties({ title: `${cv.name} | CV`, author: cv.name })

  function reserve(height: number) {
    if (y + height <= bottom) return
    pdf.addPage()
    y = margin + 4
  }

  function write(text: string, size: number, bold = false, color = "#1a2736", url?: string) {
    pdf.setFont("helvetica", bold ? "bold" : "normal")
    pdf.setFontSize(size)
    pdf.setTextColor(color)
    const lineHeight = size * 0.45
    const lines: string[] = pdf.splitTextToSize(text, width)
    for (const line of lines) {
      reserve(lineHeight)
      pdf.text(line, margin, y)
      if (url) pdf.link(margin, y - lineHeight, pdf.getTextWidth(line), lineHeight, { url })
      y += lineHeight
    }
  }

  function heading(label: string) {
    reserve(21)
    y += 2
    write(label, 12, true, "#163c66")
    pdf.setDrawColor("#c9d5e3")
    pdf.line(margin, y - 1, margin + width, y - 1)
    y += 3
  }

  write(cv.name, 24, true)
  write(cv.role, 12, true, "#163c66")
  write(cv.email, 10, false, "#163c66", `mailto:${cv.email}`)
  y += 4
  heading(cv.profileTitle)
  write(cv.profile, 10)
  y += 3

  if (cv.skills.length > 0) {
    heading(cv.skillsTitle)
    write(cv.skills.join(" · "), 10)
    y += 3
  }

  for (const section of cv.sections) {
    heading(section.title)
    for (const entry of section.entries) {
      reserve(12)
      const url = entry.url && /^https?:\/\//i.test(entry.url) ? entry.url : undefined
      write(entry.title, 10.5, true, url ? "#163c66" : undefined, url)
      if (entry.meta) write(entry.meta, 9.5, false, "#40566d")
      if (entry.description) write(entry.description, 10)
      y += 2.5
    }
    y += 1
  }

  return new Response(pdf.output("arraybuffer"), { headers: { "Content-Type": "application/pdf" } })
}
