# Theme System Documentation

## Available Themes

### 1. Arctic Elegance
**Preview**: ![Arctic](https://via.placeholder.com/150/234ec7/FFFFFF?text=Arctic)
- **Primary**: `#234ec7` (Biru salju)
- **Background**: `#FCFBF8` (Putih krem)
- **Style**: Clean, minimal, profesional

### 2. Deep Ocean
**Preview**: ![Ocean](https://via.placeholder.com/150/15388e/FFFFFF?text=Ocean)
- **Primary**: `#15388e` (Biru laut gelap)
- **Background**: `#0b1223` (Hitam biru tua)
- **Style**: Mewah, dramatis, modern

### 3. Steel Blue
**Preview**: ![Steel](https://via.placeholder.com/150/3498DB/FFFFFF?text=Steel)
- **Primary**: `#3498DB` (Biru steel)
- **Background**: `#F5F7FA` (Abu-abu sangat muda)
- **Style**: Profesional, bersih, UI premium

### 4. Soft Aqua
**Preview**: ![Aqua](https://via.placeholder.com/150/7FB3D5/FFFFFF?text=Aqua)
- **Primary**: `#7FB3D5` (Biru azul muda)
- **Background**: `#FEFCFB` (Putih krem sangat muda)
- **Style**: Hangat, artistik, ramah pengguna

### 5. Amber Glow
**Preview**: ![Amber](https://via.placeholder.com/150/D68910/FFFFFF?text=Amber)
- **Primary**: `#D68910` (Emas/amber)
- **Background**: `#1A1A2E` (Hitam biru sangat gelap)
- **Style**: Futuristik, dramatis, premium

## Implementation

Theme preferences are stored in localStorage under the key `portfolio-theme`.

Default theme: `steel`

## Usage

```tsx
import { ThemeProvider, useTheme } from "@/components/theme-provider"
import { ThemeToggle } from "@/components/theme-toggle"

// In your provider
<ThemeProvider defaultTheme="steel">
  <App />
</ThemeProvider>

// To toggle theme
const { theme, setTheme, toggleTheme } = useTheme()
<button onClick={toggleTheme}>Change Theme</button>
```

## Theme Switching

- Current theme cycles through: arctic → ocean → steel → aqua → amber → arctic
- Theme is applied via `data-theme` attribute on the `<body>` element
- All colors are defined as CSS custom properties for easy theming