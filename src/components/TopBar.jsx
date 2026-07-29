import { Flame, Moon, LogOut, Timer } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import { Link } from "react-router-dom"

export default function TopBar() {
  const { user, logout } = useAuth()
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
  })

  return (
    <div className="flex justify-between items-center mb-5">
      <div>
        <h1 className="font-serif text-2xl text-ink">Hello, {user?.name}</h1>
        <p className="text-sm text-muted mt-0.5">{today}</p>
        <p className="text-xs text-muted flex items-center gap-1 mt-1">
          <Flame size={13} className="text-gold" /> 6 day streak
        </p>
      </div>
      <div className="flex gap-4 items-center">
        <Moon size={18} className="text-muted cursor-pointer" />
        <LogOut size={18} className="text-muted cursor-pointer" onClick={logout} />
      </div>
      <div className="flex gap-4 items-center">
        <Link to="/focus" title="Focus mode">
          <Timer size={18} className="text-muted cursor-pointer" />
        </Link>
        <Moon size={18} className="text-muted cursor-pointer" />
        <LogOut size={18} className="text-muted cursor-pointer" onClick={logout} />
      </div>
    </div>
    
  )
}