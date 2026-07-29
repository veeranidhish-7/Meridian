// Returns an array representing one calendar month's grid.
// Empty slots (nulls) pad the start so day 1 aligns under the right weekday.
export function getMonthGrid(year, month) {
  const firstDay = new Date(year, month, 1)
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const startWeekday = firstDay.getDay() // 0 = Sunday

  const cells = []
  for (let i = 0; i < startWeekday; i++) cells.push(null)
  for (let day = 1; day <= daysInMonth; day++) {
    const dateObj = new Date(year, month, day)
    const dateStr = dateObj.toISOString().split("T")[0]
    cells.push({ day, dateStr })
  }
  return cells
}

export function monthLabel(year, month) {
  return new Date(year, month, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" })
}