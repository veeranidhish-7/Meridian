// Returns today's date as a clean "YYYY-MM-DD" string, ignoring time.
// We compare dates as strings on purpose — simpler and bug-free
// compared to comparing Date objects, which include time and timezones.
export function todayString() {
  const d = new Date()
  return d.toISOString().split("T")[0]
}