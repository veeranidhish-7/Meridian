import { useState } from "react"
import { Play, Pause, Check, Trash2, History } from "lucide-react"
import { formatTime } from "../utils/time"

const priorityStyles = {
  high: "bg-wine",
  medium: "bg-gold",
  low: "bg-sage",
}

const priorityOptions = [
  { key: "high", label: "High", dot: "bg-wine" },
  { key: "medium", label: "Medium", dot: "bg-gold" },
  { key: "low", label: "Low", dot: "bg-sage" },
]

export default function TaskItem({ task, isActive, secondsLeft, isRunning, onToggle, onDelete, onPlay, onPriorityChange }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const isCompleted = task.status === "completed"

  return (
    <div
      className={`relative flex items-stretch border-b border-b-border-soft/60 last:border-b-0
        ${isActive ? "bg-emerald-tint" : "bg-card"}`}
    >
      <button
        onClick={() => setMenuOpen((prev) => !prev)}
        className={`w-3 shrink-0 cursor-pointer hover:opacity-80 ${priorityStyles[task.priority]}`}
        title="Change priority"
      />

      {menuOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
            <div className="absolute left-3 top-full mt-1 z-20 bg-card border border-border-soft rounded-lg py-1 w-32 shadow-md">
              {priorityOptions.map((p) => (
                <button
                  key={p.key}
                  onClick={() => {
                    onPriorityChange(task.id, p.key)
                    setMenuOpen(false)
                  }}
                  className="w-full flex items-center gap-2 px-3 py-1.5 text-xs hover:bg-ivory cursor-pointer"
                >
                  <span className={`w-2 h-2 rounded-full ${p.dot}`} />
                  <span className="flex-1 text-left text-ink">{p.label}</span>
                  {task.priority === p.key && <Check size={12} className="text-emerald" />}
                </button>
              ))}
            </div>
          </>
        )}

      <div className="flex items-center gap-3 px-4 py-3 flex-1">
        <span className={`text-sm flex-1 ${isCompleted ? "line-through text-muted" : "text-ink"}`}>
          {task.carriedOver && <History size={12} className="inline mr-1 mb-0.5 text-gold" />}
          {task.title}
        </span>

        {isActive && (
          <span className="text-xs bg-emerald/10 text-emerald px-2 py-0.5 rounded-full font-medium">
            {formatTime(secondsLeft)}
          </span>
        )}

        {!isCompleted && (
          <button onClick={() => onPlay(task.id)} className="cursor-pointer">
            {isActive && isRunning ? (
              <Pause size={16} className="text-emerald" />
            ) : (
              <Play size={16} className="text-muted" />
            )}
          </button>
        )}

        <button onClick={() => onToggle(task.id)} className="cursor-pointer">
          <Check size={16} className={isCompleted ? "text-sage" : "text-border-soft"} />
        </button>

        <button onClick={() => onDelete(task.id)} className="cursor-pointer">
          <Trash2 size={14} className="text-border-soft hover:text-wine" />
        </button>
      </div>
    </div>
  )
}