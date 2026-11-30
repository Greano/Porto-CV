"use client"

import { Globe } from "lucide-react"
import { Button } from "@workspace/ui/components/button"
import { useLanguage } from "@/components/language-provider"

export function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage()

  return (
    <Button
      className="lang-toggle"
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      aria-label={language === "en" ? "Pilih bahasa Indonesia" : "Switch to English"}
    >
      <Globe className="h-4 w-4" />
      <span className="ml-1.5 font-mono">{language.toUpperCase()}</span>
    </Button>
  )
}