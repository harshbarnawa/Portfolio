/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react"

const ThemeContext = createContext(null)

export const themeBackgroundNames = {
  aurora: "aurora",
  liquid: "liquid",
  monochrome: "monochrome",
  brutal: "Neo-Brutalism",
  bento: "bento-universe",
  luxury: "dark-luxury",
  editorial: "editorial-swiss",
  clay: "clay-morphism",
  retro: "retro-futurism",
  maximal: "maximalist-collage",
}

export const portfolioThemes = [
  { id: "aurora", name: "Aurora Glass" },
  { id: "liquid", name: "Liquid Glass" },
  { id: "monochrome", name: "Monochrome" },
  { id: "brutal", name: "Neo-Brutalism" },
  { id: "bento", name: "Bento Universe" },
  { id: "luxury", name: "Dark Luxury" },
  { id: "editorial", name: "Editorial Swiss" },
  { id: "clay", name: "Claymorphism" },
  { id: "retro", name: "Retro Futurism" },
  { id: "maximal", name: "Maximalist Collage" },
]

export function ThemeProvider({ children }) {
  // Start with the same theme and mode as the background preload in index.html.
  const [theme, setCurrentTheme] = useState(() => document.documentElement.dataset.theme || "bento")
  const [mode, setCurrentMode] = useState(() => document.documentElement.dataset.mode || "light")
  const isDark = mode === "dark"

  // Only remember explicit choices so new visits can follow the device setting.
  function setTheme(next) {
    setCurrentTheme(next)
    try { localStorage.setItem("portfolioTheme", next) } catch { /* Storage unavailable */ }
  }

  function setMode(next) {
    setCurrentMode(next)
    try { localStorage.setItem("portfolioMode", next) } catch { /* Storage unavailable */ }
  }

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.dataset.mode = mode
    document.documentElement.style.colorScheme = mode
    const image = new Image()
    image.fetchPriority = "high"
    image.src = `/assets/backgrounds/${mode}-${themeBackgroundNames[theme]}-v1.webp`
  }, [theme, mode])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: portfolioThemes, mode, setMode, isDark }}>
      {children}
    </ThemeContext.Provider>
  )
}
 
export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error("useTheme must be used within a ThemeProvider")
  return context
}
