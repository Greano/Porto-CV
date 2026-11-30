import type { Metadata } from "next"

import { CvClient } from "@/components/cv-client"
import { portfolio } from "@/lib/portfolio"

import "./cv.css"

export const metadata: Metadata = {
  title: `${portfolio.name} | CV`,
  description: portfolio.heroBio,
}

export default function CvPage() {
  return <CvClient />
}
