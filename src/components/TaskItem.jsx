import { useState } from "react"
import { Play, Pause, Check, Trash2, History, GripVertical } from "lucide-react"
import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { formatTime } from "../utils/time"
import { formatDateShort } from "../utils/date"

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

export default function TaskItem({ task, isActive, secondsElapsed, isRunning, onToggle, onDelete, onPlay, onPriorityChange }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const isCompleted = task.status === "completed"

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`relative flex items-stretch border-b border-b-border-soft/60 last:border-b-0
        ${isActive ? "bg-emerald/10 dark:bg-dark-emerald-tint" : "bg-card dark:bg-dark-card"}`}
    >
      <button
        onClick={() => setMenuOpen((prev) => !prev)}
        className={`w-4 shrink-0 cursor-pointer hover:opacity-80 ${priorityStyles[task.priority]}`}
        title="Change priority"
      />

      {menuOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
          <div className="absolute left-4 top-full mt-1 z-20 bg-card dark:bg-dark-card border border-border-soft dark:border-dark-border rounded-lg py-1.5 w-36 shadow-md">
            {priorityOptions.map((p) => (
              <button
                key={p.key}
                onClick={() => {
                  onPriorityChange(task.id, p.key)
                  setMenuOpen(false)
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm hover:bg-ivory dark:hover:bg-dark-bg cursor-pointer"
              >
                <span className={`w-2.5 h-2.5 rounded-full ${p.dot}`} />
                <span className="flex-1 text-left text-ink dark:text-dark-ink">{p.label}</span>
                {task.priority === p.key && <Check size={14} className="text-emerald dark:text-dark-sage" />}
              </button>
            ))}
          </div>
        </>
      )}

      <div className="flex items-center gap-4 px-5 py-4 flex-1">
        <span className={`text-base flex-1 ${isCompleted ? "line-through text-muted dark:text-dark-muted" : "text-ink dark:text-dark-ink"}`}>
          {task.carriedOver && (
            <span className="relative inline-block group mr-1.5">
              <History size={14} className="inline mb-0.5 text-gold dark:text-dark-gold cursor-help" />
              <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5
                opacity-0 group-hover:opacity-100 transition-opacity duration-150
                whitespace-nowrap bg-ink text-ivory text-xs px-2 py-1 rounded-md z-30">
                Rolled over from {formatDateShort(task.carriedOverFrom)}
                <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-ink" />
              </span>
            </span>
          )}
          {task.title}
        </span>

        {isCompleted && task.timeSpent > 0 && (
          <span className="text-sm text-muted dark:text-dark-muted">{formatTime(task.timeSpent)}</span>
        )}

        {isActive && (
          <span className="text-sm bg-emerald/10 dark:bg-dark-emerald-tint text-emerald dark:text-dark-sage px-3 py-1 rounded-full font-medium">
            {formatTime(secondsElapsed)}
          </span>
        )}

        {!isCompleted && (
          <button onClick={() => onPlay(task.id)} className="cursor-pointer">
            {isActive && isRunning ? (
              <Pause size={20} className="text-emerald dark:text-dark-sage" />
            ) : (
              <Play size={20} className="text-muted dark:text-dark-muted" />
            )}
          </button>
        )}

        <button onClick={() => onToggle(task.id)} className="cursor-pointer">
          <Check size={20} className={isCompleted ? "text-sage dark:text-dark-sage" : "text-border-soft dark:text-dark-faint"} />
        </button>

        <button onClick={() => onDelete(task.id)} className="cursor-pointer">
          <Trash2 size={18} className="text-border-soft dark:text-dark-faint hover:text-wine dark:hover:text-dark-wine" />
        </button>

        <button {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing text-border-soft dark:text-dark-faint">
          <GripVertical size={18} />
        </button>
      </div>
    </div>
  )
}