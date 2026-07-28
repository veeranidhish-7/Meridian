import { useAuth } from "../context/AuthContext"

export default function Dashboard() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center">
      <div className="text-center">
        <p className="font-serif text-2xl text-ink mb-2">Welcome, {user?.name}</p>
        <button onClick={logout} className="text-sm text-wine underline cursor-pointer">
          Log out
        </button>
      </div>
    </div>
  )
}