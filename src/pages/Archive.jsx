import { useState, useEffect, useMemo } from "react"
import { Link } from "react-router-dom"
import { ArrowLeft, ChevronLeft, ChevronRight, Copy } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import * as taskService from "../services/taskService"
import { getMonthGrid, monthLabel } from "../utils/calendar"
import { formatTime } from "../utils/time"
import { todayString } from "../utils/date"
import { tasksToMarkdown } from "../utils/markdown"
import Brand from "../components/Brand"

const priorityColors = { high: "bg-wine", medium: "bg-gold", low: "bg-sage" }

export default function Archive() {
  const { user } = useAuth()
  const [archive, setArchive] = useState({})
  const [liveTasks, setLiveTasks] = useState([])
  const [viewDate, setViewDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(null)
  const [reflectionDraft, setReflectionDraft] = useState("")

  const today = todayString()

  useEffect(() => {
    setArchive(taskService.loadArchive(user.id))
    setLiveTasks(taskService.loadTasks(user.id))
  }, [user.id])

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()
  const grid = useMemo(() => getMonthGrid(year, month), [year, month])

  // Only the most recent ARCHIVED (past) day stays editable as a locked-in journal entry.
  // Today is separately, always editable, since it isn't archived yet.
  const mostRecentArchivedDate = useMemo(() => {
    const dates = Object.keys(archive).sort()
    return dates.length > 0 ? dates[dates.length - 1] : null
  }, [archive])

  function selectDay(dateStr) {
    setSelectedDate(dateStr)
    if (dateStr === today) {
      setReflectionDraft(taskService.loadTodayReflection(user.id))
    } else {
      setReflectionDraft(archive[dateStr]?.reflection || "")
    }
  }

  function saveReflection() {
    if (selectedDate === today) {
      taskService.saveTodayReflection(user.id, reflectionDraft)
    } else {
      taskService.saveReflection(user.id, selectedDate, reflectionDraft)
      setArchive((prev) => ({
        ...prev,
        [selectedDate]: { ...prev[selectedDate], reflection: reflectionDraft },
      }))
    }
  }

  async function copyMarkdown() {
    const label = new Date(selectedDate + "T00:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
    const md = tasksToMarkdown(label, selectedDay.tasks)
    await navigator.clipboard.writeText(md)
  }

  // Build the day being viewed: either a locked archive snapshot, or today's live data
  const selectedDay = useMemo(() => {
    if (!selectedDate) return null
    if (selectedDate === today) return { tasks: liveTasks, reflection: taskService.loadTodayReflection(user.id) }
    return archive[selectedDate] || null
  }, [selectedDate, archive, liveTasks, today, user.id])

  const isEditable = selectedDate === today || selectedDate === mostRecentArchivedDate

  const stats = useMemo(() => {
    if (!selectedDay) return null
    const completed = selectedDay.tasks.filter((t) => t.status === "completed")
    const unfinished = selectedDay.tasks.filter((t) => t.status !== "completed")
    const totalTime = selectedDay.tasks.reduce((sum, t) => sum + t.timeSpent, 0)
    const byPriority = { high: 0, medium: 0, low: 0 }
    selectedDay.tasks.forEach((t) => (byPriority[t.priority] += t.timeSpent))
    return { completed, unfinished, totalTime, byPriority }
  }, [selectedDay])

  return (
    <div className="min-h-screen bg-ivory dark:bg-dark-bg py-10">
      <div className="w-6/10 mx-auto">
      <div className="mb-6">
    <Brand />
  </div>
        <Link to="/dashboard" className="text-muted dark:text-dark-muted flex items-center gap-1.5 text-sm mb-6">
          <ArrowLeft size={16} /> Back to today
        </Link>

        <h1 className="font-serif text-2xl text-ink dark:text-dark-ink mb-5">Archive</h1>

        <div className="bg-card dark:bg-dark-card border border-border-soft dark:border-dark-border rounded-xl p-5 mb-5">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setViewDate(new Date(year, month - 1, 1))}
              className="cursor-pointer text-muted dark:text-dark-muted"
            >
              <ChevronLeft size={18} />
            </button>
            <p className="text-sm font-medium text-ink dark:text-dark-ink">{monthLabel(year, month)}</p>
            <button
              onClick={() => setViewDate(new Date(year, month + 1, 1))}
              className="cursor-pointer text-muted dark:text-dark-muted"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-1">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <div key={i} className="text-center text-[11px] text-muted dark:text-dark-muted py-1">{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {grid.map((cell, i) => {
              if (!cell) return <div key={i} />
              const isToday = cell.dateStr === today
              const hasData = !!archive[cell.dateStr] || (isToday && liveTasks.length > 0)
              const isSelected = cell.dateStr === selectedDate

              return (
                <button
                  key={cell.dateStr}
                  disabled={!hasData}
                  onClick={() => selectDay(cell.dateStr)}
                  className={`aspect-square rounded-lg text-xs flex items-center justify-center cursor-pointer
                    ${isSelected
                      ? "bg-emerald dark:bg-dark-emerald text-ivory dark:text-dark-ink"
                      : hasData
                      ? "bg-emerald/10 dark:bg-dark-emerald-tint text-ink dark:text-dark-ink hover:bg-emerald/20 dark:hover:bg-dark-emerald-tint"
                      : "text-border-soft dark:text-dark-faint cursor-default"}
                    ${isToday && !isSelected ? "ring-1 ring-gold dark:ring-dark-gold" : ""}`}
                >
                  {cell.day}
                </button>
              )
            })}
          </div>
        </div>

        {selectedDay && stats && (
          <div className="bg-card dark:bg-dark-card border border-border-soft dark:border-dark-border rounded-xl p-5">
            <p className="font-serif text-lg text-ink dark:text-dark-ink mb-1">
              {selectedDate === today
                ? "Today"
                : new Date(selectedDate + "T00:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
            </p>
            <p className="text-xs text-muted dark:text-dark-muted mb-4">
              {stats.completed.length} completed · {formatTime(stats.totalTime)} focused
            </p>
            <button onClick={copyMarkdown} className="flex items-center gap-1.5 text-xs text-emerald dark:text-dark-sage mb-4 cursor-pointer">
              <Copy size={13} /> Copy as Markdown
            </button>

            <div className="flex h-2 rounded-full overflow-hidden mb-5 bg-border-soft dark:bg-dark-border">
              {["high", "medium", "low"].map((p) =>
                stats.totalTime > 0 && stats.byPriority[p] > 0 ? (
                  <div
                    key={p}
                    className={priorityColors[p]}
                    style={{ width: `${(stats.byPriority[p] / stats.totalTime) * 100}%` }}
                  />
                ) : null
              )}
            </div>

            <div className="space-y-1.5 mb-5">
              {stats.completed.map((t) => (
                <div key={t.id} className="flex items-center gap-2 text-sm">
                  <span className={`w-1.5 h-1.5 rounded-full ${priorityColors[t.priority]}`} />
                  <span className="text-ink dark:text-dark-ink line-through flex-1">{t.title}</span>
                  <span className="text-xs text-muted dark:text-dark-muted">{formatTime(t.timeSpent)}</span>
                </div>
              ))}
              {stats.unfinished.map((t) => (
                <div key={t.id} className="flex items-center gap-2 text-sm">
                  <span className={`w-1.5 h-1.5 rounded-full ${priorityColors[t.priority]}`} />
                  <span className="text-muted dark:text-dark-muted flex-1">{t.title}</span>
                  <span className="text-xs text-muted dark:text-dark-muted">
                    {selectedDate === today ? "in progress" : "not finished"}
                  </span>
                </div>
              ))}
              {stats.completed.length === 0 && stats.unfinished.length === 0 && (
                <p className="text-sm text-muted dark:text-dark-muted">No tasks yet today.</p>
              )}
            </div>

            <div className="pt-4 border-t border-border-soft dark:border-dark-border">
              <p className="text-xs text-muted dark:text-dark-muted mb-2">
                {isEditable ? "How did the day go?" : "Reflection"}
              </p>
              {isEditable ? (
                <textarea
                  value={reflectionDraft}
                  onChange={(e) => setReflectionDraft(e.target.value)}
                  onBlur={saveReflection}
                  placeholder="One line about today..."
                  rows={2}
                  className="w-full text-sm text-ink dark:text-dark-ink bg-white dark:bg-dark-input border border-border-soft dark:border-dark-border rounded-lg p-2.5 outline-none focus:border-emerald resize-none"
                />
              ) : (
                <p className="text-sm text-ink dark:text-dark-ink italic">
                  {selectedDay.reflection || "No reflection recorded for this day."}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}