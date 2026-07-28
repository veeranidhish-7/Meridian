const USERS_KEY = "meridian_users"
const SESSION_KEY = "meridian_session"

// Turns a password into a hash using the browser's built-in crypto.
// Not bank-grade security, but far better than storing plain text,
// and it's a nice intro to the Web Crypto API.
async function hashPassword(password) {
  const encoder = new TextEncoder()
  const data = encoder.encode(password)
  const hashBuffer = await crypto.subtle.digest("SHA-256", data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("")
}

function getUsers() {
  const raw = localStorage.getItem(USERS_KEY)
  return raw ? JSON.parse(raw) : []
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export async function signup(name, email, password) {
  const users = getUsers()
  const exists = users.some((u) => u.email === email)
  if (exists) throw new Error("An account with this email already exists.")

  const passwordHash = await hashPassword(password)
  const newUser = { id: crypto.randomUUID(), name, email, passwordHash }
  saveUsers([...users, newUser])

  const session = { id: newUser.id, name: newUser.name, email: newUser.email }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  return session
}

export async function login(email, password) {
  const users = getUsers()
  const passwordHash = await hashPassword(password)
  const user = users.find((u) => u.email === email && u.passwordHash === passwordHash)
  if (!user) throw new Error("Invalid email or password.")

  const session = { id: user.id, name: user.name, email: user.email }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  return session
}

export function logout() {
  localStorage.removeItem(SESSION_KEY)
}

export function getCurrentSession() {
  const raw = localStorage.getItem(SESSION_KEY)
  return raw ? JSON.parse(raw) : null
}