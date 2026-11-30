"use client"

import * as React from "react"

type Language = "en" | "id"

type LanguageProviderProps = {
  children: React.ReactNode
  defaultLanguage?: Language
  storageKey?: string
}

type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  toggleLanguage: () => void
}

const LanguageContext = React.createContext<LanguageContextValue | undefined>(undefined)

export function LanguageProvider({
  children,
  defaultLanguage = "en",
  storageKey = "portfolio-language",
}: LanguageProviderProps) {
  const [language, setCurrentLanguage] = React.useState(defaultLanguage)

  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      if (saved === "id" || saved === "en") setCurrentLanguage(saved)
    } catch {
      // The current session can still change language when storage is unavailable.
    }
  }, [storageKey])

  const setLanguage = React.useCallback((next: Language) => {
    setCurrentLanguage(next)
    try {
      localStorage.setItem(storageKey, next)
    } catch {
      // Keep the selection in memory.
    }
  }, [storageKey])

  const toggleLanguage = React.useCallback(() => {
    setLanguage(language === "en" ? "id" : "en")
  }, [language, setLanguage])

  const value = React.useMemo(() => ({ language, setLanguage, toggleLanguage }), [language, setLanguage, toggleLanguage])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => {
  const context = React.useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
