export interface ThemeCSSVariables {
  "--background": string
  "--foreground": string
  "--card": string
  "--muted": string
  "--muted-foreground": string
  "--primary": string
  "--primary-foreground": string
  "--accent": string
  "--accent-foreground": string
  "--border": string
  "--input": string
  "--ring": string
  "--highlight": string
  "--hover": string
  "--font-heading": string
  "--font-body": string
  "--font-mono": string
}

export function toCSSVariables(theme: Record<string, unknown>): ThemeCSSVariables {
  const colors = (theme.colors as Record<string, string>) ?? {}
  const fonts = (theme.fonts as Record<string, string>) ?? {}

  return {
    "--background": colors["background"] ?? "#ffffff",
    "--foreground": colors["text"] ?? "#000000",
    "--card": colors["card"] ?? "#ffffff",
    "--muted": colors["card"] ?? "#ffffff",
    "--muted-foreground": colors["secondary"] ?? "#666666",
    "--primary": colors["primary"] ?? "#3498db",
    "--primary-foreground": colors["accent"] ?? "#ffffff",
    "--accent": colors["highlight"] ?? "#a8d0ff",
    "--accent-foreground": colors["text"] ?? "#000000",
    "--border": colors["border"] ?? "#e2e8f0",
    "--input": colors["border"] ?? "#e2e8f0",
    "--ring": colors["primary"] ?? "#3498db",
    "--highlight": colors["highlight"] ?? "#a8d0ff",
    "--hover": colors["hover"] ?? "#2980b9",
    "--font-heading": fonts["heading"] ?? "Helvetica Neue, Arial, sans-serif",
    "--font-body": fonts["body"] ?? "Helvetica Neue, Arial, sans-serif",
    "--font-mono": fonts["mono"] ?? "SFMono-Regular, Consolas, monospace",
  } as ThemeCSSVariables
}