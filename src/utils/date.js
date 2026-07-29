// Returns today's date as a clean "YYYY-MM-DD" string, ignoring time.
// We compare dates as strings on purpose — simpler and bug-free
// compared to comparing Date objects, which include time and timezones.
export function todayString() {
  const d = new Date()
  return d.toISOString().split("T")[0]
}

// Turns "2026-07-27" into something readable like "Jul 27"
export function formatDateShort(dateStr) {
  const date = new Date(dateStr + "T00:00:00")
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
}