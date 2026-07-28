import { createContext, useContext, useState } from "react"
import * as authService from "../services/authService"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(authService.getCurrentSession())

  async function handleSignup(name, email, password) {
    const session = await authService.signup(name, email, password)
    setUser(session)
  }

  async function handleLogin(email, password) {
    const session = await authService.login(email, password)
    setUser(session)
  }

  function handleLogout() {
    authService.logout()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, signup: handleSignup, login: handleLogin, logout: handleLogout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}