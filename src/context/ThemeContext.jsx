import { createContext, useContext, useState, useEffect } from "react"

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => localStorage.getItem("meridian_theme") === "dark")

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
    localStorage.setItem("meridian_theme", isDark ? "dark" : "light")
  }, [isDark])

  function toggleTheme() {
    setIsDark((prev) => !prev)
  }

  return <ThemeContext.Provider value={{ isDark, toggleTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}