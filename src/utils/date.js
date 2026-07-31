// Returns today's date as a clean "YYYY-MM-DD" string, ignoring time.
// We compare dates as strings on purpose — simpler and bug-free
// compared to comparing Date objects, which include time and timezones.
export function todayString() {
  const d = new Date()
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, "0")
  const day = String(d.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

// Turns "2026-07-27" into something readable like "Jul 27"
export function formatDateShort(dateStr) {
  const date = new Date(dateStr + "T00:00:00")
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
}

// Counts consecutive days (ending today or yesterday) where at least
// one task was completed. Breaks the moment it finds a gap.
export function calculateStreak(archive, todayTasks) {
  const todayHasCompletion = todayTasks.some((t) => t.status === "completed")
  let streak = todayHasCompletion ? 1 : 0

  const cursor = new Date()
  cursor.setDate(cursor.getDate() - 1) // start checking from yesterday backward

  while (true) {
    const year = cursor.getFullYear()
    const month = String(cursor.getMonth() + 1).padStart(2, "0")
    const day = String(cursor.getDate()).padStart(2, "0")
    const dateStr = `${year}-${month}-${day}`

    const dayData = archive[dateStr]
    if (dayData && dayData.tasks.some((t) => t.status === "completed")) {
      streak++
      cursor.setDate(cursor.getDate() - 1)
    } else {
      break
    }
  }

  return streak
}