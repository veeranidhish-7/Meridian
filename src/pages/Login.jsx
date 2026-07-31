import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import TypewriterHeadline from "../components/TypewriterHeadline"
import Brand from "../components/Brand"

export default function Login() {
  const [mode, setMode] = useState("login")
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
    
    <div className="min-h-screen bg-ivory dark:bg-dark-bg flex flex-col items-center justify-center px-4 py-12 relative">
      <div className="absolute top-8 left-8">
    <Brand />
  </div>
      <div className="flex flex-col items-center mb-10">
        
        <p className="text-lg text-gold dark:text-dark-gold tracking-wide mb-1">Welcome to</p>
        <h1 className="text-6xl md:text-7xl text-ink dark:text-dark-ink mb-2 h-20 flex items-center">
          <TypewriterHeadline />
        </h1>
        <p className="text-lg text-gold dark:text-dark-gold tracking-wide mb-1">a daily focus practice</p>
      </div>

      <div className="w-full max-w-sm bg-card dark:bg-dark-card border border-border-soft dark:border-dark-border rounded-xl p-8">
        <p className="text-base font-medium text-ink dark:text-dark-ink mb-1">
          {mode === "login" ? "Sign in to continue" : "Create your account"}
        </p>
        <p className="text-sm text-muted dark:text-dark-muted mb-6">
          {mode === "login" ? "Enter your details below" : "Start your daily practice"}
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === "signup" && (
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full h-10 px-3 rounded-lg border border-border-soft dark:border-dark-border bg-white dark:bg-dark-input text-sm text-ink dark:text-dark-ink placeholder:text-muted dark:placeholder:text-dark-muted outline-none focus:border-emerald"
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full h-10 px-3 rounded-lg border border-border-soft dark:border-dark-border bg-white dark:bg-dark-input text-sm text-ink dark:text-dark-ink placeholder:text-muted dark:placeholder:text-dark-muted outline-none focus:border-emerald"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="w-full h-10 px-3 rounded-lg border border-border-soft dark:border-dark-border bg-white dark:bg-dark-input text-sm text-ink dark:text-dark-ink placeholder:text-muted dark:placeholder:text-dark-muted outline-none focus:border-emerald"
          />

          {error && <p className="text-sm text-wine dark:text-dark-wine">{error}</p>}

          <button
            type="submit"
            className="w-full h-10 rounded-lg bg-emerald dark:bg-dark-emerald text-ivory dark:text-dark-ink text-sm font-medium mt-2 cursor-pointer"
          >
            {mode === "login" ? "Sign in" : "Sign up"}
          </button>
        </form>

        <p className="text-xs text-muted dark:text-dark-muted mt-5 text-center">
          {mode === "login" ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
            className="text-emerald dark:text-dark-sage font-medium cursor-pointer"
          >
            {mode === "login" ? "Sign up" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  )
}