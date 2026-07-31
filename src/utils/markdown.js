import { formatTime } from "./time"

export function tasksToMarkdown(dateLabel, tasks) {
  let md = `### ${dateLabel}\n\n`
  md += `| Task | Priority | Status | Time |\n`
  md += `|---|---|---|---|\n`
  tasks.forEach((t) => {
    const status = t.status === "completed" ? "✅ Done" : "⬜ Not finished"
    md += `| ${t.title} | ${t.priority} | ${status} | ${formatTime(t.timeSpent)} |\n`
  })
  return md
}