import { useState, useEffect, useMemo } from "react"
import { Link } from "react-router-dom"
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import * as taskService from "../services/taskService"
import { getMonthGrid, monthLabel } from "../utils/calendar"
import { formatTime } from "../utils/time"
import { todayString } from "../utils/date"

const priorityColors = { high: "bg-wine", medium: "bg-gold", low: "bg-sage" }

export default function Archive() {
  const { user } = useAuth()
  const [archive, setArchive] = useState({})
  const [viewDate, setViewDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(null)
  const [reflectionDraft, setReflectionDraft] = useState("")

  useEffect(() => {
    setArchive(taskService.loadArchive(user.id))
  }, [user.id])

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()
  const grid = useMemo(() => getMonthGrid(year, month), [year, month])

  // Only the single most recent archived day stays editable —
  // everything older is a locked, permanent record, like a journal entry.
  const mostRecentDate = useMemo(() => {
    const dates = Object.keys(archive).sort()
    return dates.length > 0 ? dates[dates.length - 1] : null
  }, [archive])

  function selectDay(dateStr) {
    setSelectedDate(dateStr)
    setReflectionDraft(archive[dateStr]?.reflection || "")
  }

  function saveReflection() {
    taskService.saveReflection(user.id, selectedDate, reflectionDraft)
    setArchive((prev) => ({
      ...prev,
      [selectedDate]: { ...prev[selectedDate], reflection: reflectionDraft },
    }))
  }

  const selectedDay = selectedDate ? archive[selectedDate] : null
  const isEditable = selectedDate === mostRecentDate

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
    <div className="min-h-screen bg-ivory flex justify-center py-10 px-4">
      <div className="w-full max-w-2xl">
        <Link to="/dashboard" className="text-muted flex items-center gap-1.5 text-sm mb-6">
          <ArrowLeft size={16} /> Back to today
        </Link>

        <h1 className="font-serif text-2xl text-ink mb-5">Archive</h1>

        <div className="bg-card border border-border-soft rounded-xl p-5 mb-5">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setViewDate(new Date(year, month - 1, 1))}
              className="cursor-pointer text-muted"
            >
              <ChevronLeft size={18} />
            </button>
            <p className="text-sm font-medium text-ink">{monthLabel(year, month)}</p>
            <button
              onClick={() => setViewDate(new Date(year, month + 1, 1))}
              className="cursor-pointer text-muted"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-1">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <div key={i} className="text-center text-[11px] text-muted py-1">{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {grid.map((cell, i) => {
              if (!cell) return <div key={i} />
              const hasData = !!archive[cell.dateStr]
              const isSelected = cell.dateStr === selectedDate
              const isToday = cell.dateStr === todayString()

              return (
                <button
                  key={cell.dateStr}
                  disabled={!hasData}
                  onClick={() => selectDay(cell.dateStr)}
                  className={`aspect-square rounded-lg text-xs flex items-center justify-center cursor-pointer
                    ${isSelected ? "bg-emerald text-ivory" : hasData ? "bg-emerald-tint text-ink hover:bg-emerald/20" : "text-border-soft cursor-default"}
                    ${isToday && !isSelected ? "ring-1 ring-gold" : ""}`}
                >
                  {cell.day}
                </button>
              )
            })}
          </div>
        </div>

        {selectedDay && stats && (
          <div className="bg-card border border-border-soft rounded-xl p-5">
            <p className="font-serif text-lg text-ink mb-1">
              {new Date(selectedDate + "T00:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
            </p>
            <p className="text-xs text-muted mb-4">
              {stats.completed.length} completed · {formatTime(stats.totalTime)} focused
            </p>

            <div className="flex h-2 rounded-full overflow-hidden mb-5 bg-border-soft">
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
                  <span className="text-ink line-through flex-1">{t.title}</span>
                  <span className="text-xs text-muted">{formatTime(t.timeSpent)}</span>
                </div>
              ))}
              {stats.unfinished.map((t) => (
                <div key={t.id} className="flex items-center gap-2 text-sm">
                  <span className={`w-1.5 h-1.5 rounded-full ${priorityColors[t.priority]}`} />
                  <span className="text-muted flex-1">{t.title}</span>
                  <span className="text-xs text-muted">not finished</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-border-soft">
              <p className="text-xs text-muted mb-2">
                {isEditable ? "How did the day go?" : "Reflection"}
              </p>
              {isEditable ? (
                <textarea
                  value={reflectionDraft}
                  onChange={(e) => setReflectionDraft(e.target.value)}
                  onBlur={saveReflection}
                  placeholder="One line about today..."
                  rows={2}
                  className="w-full text-sm text-ink bg-white border border-border-soft rounded-lg p-2.5 outline-none focus:border-emerald resize-none"
                />
              ) : (
                <p className="text-sm text-ink italic">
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