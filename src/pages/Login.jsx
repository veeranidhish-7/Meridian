import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

export default function Login() {
  const [mode, setMode] = useState("login") // "login" or "signup"
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const { login, signup } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError("")
    try {
      if (mode === "signup") {
        await signup(name, email, password)
      } else {
        await login(email, password)
      }
      navigate("/dashboard")
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center">
      <div className="w-full max-w-sm bg-card border border-border-soft rounded-xl p-8">
        <h1 className="font-serif text-2xl text-ink mb-1">
          {mode === "login" ? "Welcome back" : "Create your account"}
        </h1>
        <p className="text-sm text-muted mb-6">
          {mode === "login" ? "Sign in to continue" : "Start your daily practice"}
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === "signup" && (
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full h-10 px-3 rounded-lg border border-border-soft bg-white text-sm text-ink outline-none focus:border-emerald"
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full h-10 px-3 rounded-lg border border-border-soft bg-white text-sm text-ink outline-none focus:border-emerald"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="w-full h-10 px-3 rounded-lg border border-border-soft bg-white text-sm text-ink outline-none focus:border-emerald"
          />

          {error && <p className="text-sm text-wine">{error}</p>}

          <button
            type="submit"
            className="w-full h-10 rounded-lg bg-emerald text-ivory text-sm font-medium mt-2 cursor-pointer"
          >
            {mode === "login" ? "Sign in" : "Sign up"}
          </button>
        </form>

        <p className="text-xs text-muted mt-5 text-center">
          {mode === "login" ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
            className="text-emerald font-medium cursor-pointer"
          >
            {mode === "login" ? "Sign up" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  )
}