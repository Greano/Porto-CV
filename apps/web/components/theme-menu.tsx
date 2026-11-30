"use client"

import { Palette, Check } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { themes, type ThemeId } from "@/styles/themes"
import { themePreviews } from "@/styles/theme-previews"

export function ThemeMenu() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="theme-menu">
      <details className="theme-selector-group">
        <summary className="theme-selector-summary" role="button" tabIndex={0}>
          <Palette className="h-4 w-4" />
          <span className="ml-2 text-sm font-mono">
            {themePreviews[theme]?.name ?? "Theme"}
          </span>
          <Check className="h-3 w-3 ml-auto opacity-0 group-data-[open]:opacity-100" />
        </summary>
        <div className="theme-options">
          {themes.map((t) => (
            <button
              key={t.id}
              className={`theme-option ${t.id === theme ? "active" : ""}`}
              onClick={() => setTheme(t.id as ThemeId)}
            >
              <div
                className="theme-swatch"
                style={{ backgroundColor: themePreviews[t.id]?.hex ?? "#3498DB" }}
              />
              <span className="theme-name">{t.name}</span>
              {t.id === theme && <Check className="h-4 w-4 opacity-50" />}
            </button>
          ))}
        </div>
      </details>
    </div>
  )
}