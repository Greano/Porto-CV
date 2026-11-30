"use client"

import { ThemeId } from "./themes"

export const themePreviews: Record<ThemeId, {
  hex: string
  rgb: string
  name: string
  description: string
}> = {
  arctic: {
    hex: "#234ec7",
    rgb: "rgb(35, 78, 199)",
    name: "Arctic Elegance",
    description: "Clean ice tones with soft blue accents",
  },
  ocean: {
    hex: "#15388e",
    rgb: "rgb(21, 56, 142)",
    name: "Deep Ocean",
    description: "Rich blue depths with golden accents",
  },
  steel: {
    hex: "#3498DB",
    rgb: "rgb(52, 152, 219)",
    name: "Steel Blue",
    description: "Modern grey-blue with professional accents",
  },
  aqua: {
    hex: "#7FB3D5",
    rgb: "rgb(127, 179, 213)",
    name: "Soft Aqua",
    description: "Gentle aqua tones with warm undertones",
  },
  amber: {
    hex: "#D68910",
    rgb: "rgb(214, 137, 16)",
    name: "Amber Glow",
    description: "Warm amber highlights with deep blue foundation",
  },
}