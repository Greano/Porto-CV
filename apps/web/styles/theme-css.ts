import { ThemeConfig } from "./themes"

export function generateThemeCSS(theme: ThemeConfig): string {
  const c = theme.colors

  return `
:root {
  --background: ${c.background};
  --foreground: ${c.text};
  --card: ${c.card};
  --muted: ${c.card};
  --muted-foreground: ${c.secondary};
  --primary: ${c.primary};
  --primary-foreground: ${c.accent};
  --accent: ${c.highlight};
  --accent-foreground: ${c.text};
  --border: ${c.border};
  --input: ${c.border};
  --ring: ${c.primary};
  --highlight: ${c.highlight};
  --hover: ${c.hover};
}

[data-theme="${theme.id}"] {
  --background: ${c.background};
  --foreground: ${c.text};
  --card: ${c.card};
  --muted: ${c.card};
  --muted-foreground: ${c.secondary};
  --primary: ${c.primary};
  --primary-foreground: ${c.accent};
  --accent: ${c.highlight};
  --accent-foreground: ${c.text};
  --border: ${c.border};
  --input: ${c.border};
  --ring: ${c.primary};
  --highlight: ${c.highlight};
  --hover: ${c.hover};
}
`
}