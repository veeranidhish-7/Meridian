import { Flame, Moon, LogOut } from "lucide-react"
import { useAuth } from "../context/AuthContext"

export default function TopBar() {
  const { logout } = useAuth()
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
  })

  return (
    <div className="flex justify-between items-center mb-5">
      <div>
        <p className="font-serif text-xl text-ink">{today}</p>
        <p className="text-xs text-muted flex items-center gap-1 mt-0.5">
          <Flame size={13} className="text-gold" /> 6 day streak
        </p>
      </div>
      <div className="flex gap-4 items-center">
        <Moon size={18} className="text-muted cursor-pointer" />
        <LogOut size={18} className="text-muted cursor-pointer" onClick={logout} />
      </div>
    </div>
  )
}