import type { Metadata } from "next"

import "@workspace/ui/globals.css"
import "./portfolio.css"
import { PointerTrail } from "@/components/pointer-trail"
import { LanguageProvider } from "@/components/language-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { portfolio } from "@/lib/portfolio"

export const metadata: Metadata = {
  title: `${portfolio.name} | Portfolio`,
  description: portfolio.heroBio,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="portfolio">
      <body>
        <LanguageProvider defaultLanguage="en">
          <ThemeProvider defaultTheme="steel">
            {children}
            <PointerTrail />
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}
