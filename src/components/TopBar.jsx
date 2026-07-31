import { Link } from "react-router-dom"
import { Flame, LogOut, Timer, Maximize2, Sun, MoonStar } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import { useTheme } from "../context/ThemeContext"

export default function TopBar({ streak, onZenToggle }) {
  const { user, logout } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
  })

  return (
    <div className="flex justify-between items-center mb-7">
      <div>
        <h1 className="font-serif text-3xl text-ink dark:text-dark-ink">Hello, {user?.name}</h1>
        <p className="text-base text-muted dark:text-dark-muted mt-1">{today}</p>
        <p className="text-sm text-muted dark:text-dark-muted flex items-center gap-1.5 mt-1.5">
          <Flame size={16} className="text-gold dark:text-dark-gold animate-flame" /> {streak} day streak
        </p>
      </div>
      <div className="flex gap-5 items-center">
        <Link to="/focus" title="Focus mode">
          <Timer size={22} className="text-muted dark:text-dark-muted cursor-pointer" />
        </Link>
        <Maximize2
          size={20}
          className="text-muted dark:text-dark-muted cursor-pointer"
          onClick={onZenToggle}
          title="Zen Mode"
        />
        <button onClick={toggleTheme} className="cursor-pointer text-muted dark:text-dark-muted">
          {isDark ? <Sun size={20} /> : <MoonStar size={20} />}
        </button>
        <LogOut size={20} className="text-muted dark:text-dark-muted cursor-pointer" onClick={logout} />
      </div>
    </div>
  )
}