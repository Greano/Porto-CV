"use client"

import * as React from "react"
import { ThemeId } from "@/styles/themes"

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: ThemeId
  storageKey?: string
}

type ThemeContextValue = {
  theme: ThemeId
  setTheme: (theme: ThemeId) => void
  toggleTheme: () => void
}

type NextTheme = "arctic" | "ocean" | "steel" | "aqua" | "amber"

const themeOrder: NextTheme[] = ["arctic", "ocean", "steel", "aqua", "amber"]

const ThemeContext = React.createContext<ThemeContextValue | undefined>(undefined)

export function ThemeProvider({
  children,
  defaultTheme = "steel",
  storageKey = "portfolio-theme",
}: ThemeProviderProps) {
  const [theme, setTheme] = React.useState<ThemeId>(() => {
    if (typeof window === "undefined") return defaultTheme
    const saved = localStorage.getItem(storageKey)
    if (saved && themeOrder.includes(saved as NextTheme)) return saved as ThemeId
    return defaultTheme
  })

  React.useEffect(() => {
    localStorage.setItem(storageKey, theme)
  }, [theme, storageKey])

  const toggleTheme = React.useCallback(() => {
    const currentIndex = themeOrder.indexOf(theme)
    if (currentIndex < 0) {
      setTheme(themeOrder[0]!)
      return
    }
    const nextTheme = themeOrder[(currentIndex + 1) % themeOrder.length]!
    setTheme(nextTheme)
  }, [theme])

  const value = React.useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, toggleTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export const useTheme = () => {
  const context = React.useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}