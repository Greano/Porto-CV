"use client"

import { Palette, Sun, Moon, Cloud } from "lucide-react"
import { Button } from "@workspace/ui/components/button"
import { useTheme } from "@/components/theme-provider"
import { themes, type ThemeId } from "@/styles/themes"
import { themePreviews } from "@/styles/theme-previews"

export function ThemeToggle() {
  const { theme, setTheme, toggleTheme } = useTheme()

  const currentTheme = themes.find(t => t.id === theme)

  return (
    <div className="theme-selector">
      <div className="theme-preview">
        <Palette className="h-4 w-4 opacity-50" />
        <span className="ml-2 text-sm font-mono">
          {themePreviews[theme]?.name ?? "Theme"}
        </span>
      </div>
      <Button
        className="theme-toggle"
        variant="ghost"
        size="sm"
        onClick={toggleTheme}
        aria-label="Change theme"
      >
        {theme === "steel" && <Cloud className="h-4 w-4" />}
        {theme === "ocean" && <Moon className="h-4 w-4" />}
        {theme === "arctic" && <Sun className="h-4 w-4" />}
        {theme === "aqua" && <Palette className="h-4 w-4" />}
        {theme === "amber" && <Sun className="h-4 w-4" />}
      </Button>
    </div>
  )
}