export type ThemeId = "arctic" | "ocean" | "steel" | "aqua" | "amber"

export interface ThemeConfig {
  id: ThemeId
  name: string
  description: string
  colors: {
    primary: string
    secondary: string
    accent: string
    background: string
    text: string
    card: string
    border: string
    highlight: string
    hover: string
  }
  fonts: {
    heading: string
    body: string
    mono: string
  }
}

export const themes: ThemeConfig[] = [
  {
    id: "arctic",
    name: "Arctic Elegance",
    description: "Clean ice tones with soft blue accents",
    colors: {
      primary: "#234ec7",
      secondary: "#6C8EBF",
      accent: "#A8D0FF",
      background: "#FCFBF8",
      text: "#131416",
      card: "#FFFFFF",
      border: "#DDE8F5",
      highlight: "#E6F0FF",
      hover: "#3a6cd9",
    },
    fonts: {
      heading: "Helvetica Neue, Arial, sans-serif",
      body: "Helvetica Neue, Arial, sans-serif",
      mono: "SFMono-Regular, Consolas, monospace",
    },
  },

  {
    id: "ocean",
    name: "Deep Ocean",
    description: "Rich blue depths with golden accents",
    colors: {
      primary: "#15388e",
      secondary: "#315cdc",
      accent: "#FFD700",
      background: "#0b1223",
      text: "#F8F9FA",
      card: "#1E2430",
      border: "#2C4258",
      highlight: "#FFD700",
      hover: "#1971C2",
    },
    fonts: {
      heading: "Inter, Helvetica Neue, Arial, sans-serif",
      body: "Inter, Helvetica Neue, Arial, sans-serif",
      mono: "'Jet Mono', SFMono-Regular, Consolas, monospace",
    },
  },

  {
    id: "steel",
    name: "Steel Blue",
    description: "Modern grey-blue with professional accents",
    colors: {
      primary: "#3498DB",
      secondary: "#2980B9",
      accent: "#4A6FA5",
      background: "#F5F7FA",
      text: "#2D3748",
      card: "#FFFFFF",
      border: "#E2E8F0",
      highlight: "#D6EAF8",
      hover: "#2980B9",
    },
    fonts: {
      heading: "Inter, system-ui, sans-serif",
      body: "Inter, system-ui, sans-serif",
      mono: "'Fira Code', SFMono-Regular, Consolas, monospace",
    },
  },

  {
    id: "aqua",
    name: "Soft Aqua",
    description: "Gentle aqua tones with warm undertones",
    colors: {
      primary: "#7FB3D5",
      secondary: "#3498DB",
      accent: "#85C1E9",
      background: "#FEFCFB",
      text: "#273746",
      card: "#FFFFFF",
      border: "#D6EAF8",
      highlight: "#EBF5FB",
      hover: "#256AAE",
    },
    fonts: {
      heading: "'Inter', system-ui, sans-serif",
      body: "'Inter', system-ui, sans-serif",
      mono: "'Source Code Pro', SFMono-Regular, Consolas, monospace",
    },
  },

  {
    id: "amber",
    name: "Amber Glow",
    description: "Warm amber highlights with deep blue foundation",
    colors: {
      primary: "#D68910",
      secondary: "#E67E22",
      accent: "#FFD700",
      background: "#1A1A2E",
      text: "#F5F5F5",
      card: "#2D2D44",
      border: "#3A3A5C",
      highlight: "#FFFAE5",
      hover: "#C98A00",
    },
    fonts: {
      heading: "'Nunito Sans', system-ui, sans-serif",
      body: "'Nunito Sans', system-ui, sans-serif",
      mono: "'Roboto Mono', SFMono-Regular, Consolas, monospace",
    },
  },
]

export default themes