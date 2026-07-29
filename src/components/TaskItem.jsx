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
          {task.carriedOver && (
            <span className="relative inline-block group mr-1">
              <History size={12} className="inline mb-0.5 text-gold cursor-help" />
              <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5
                opacity-0 group-hover:opacity-100 transition-opacity duration-150
                whitespace-nowrap bg-ink text-ivory text-[11px] px-2 py-1 rounded-md z-30">
                Rolled over from {formatDateShort(task.carriedOverFrom)}
                <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-ink" />
              </span>
            </span>
          )}
          {task.title}
        </span>

        {isActive && (
          <span className="text-xs bg-emerald/10 text-emerald px-2 py-0.5 rounded-full font-medium">
            {formatTime(secondsElapsed)}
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

        <button {...attributes} {...listeners} className="flex items-center px-1 cursor-grab active:cursor-grabbing text-border-soft">
          <GripVertical size={14} />
        </button>
      </div>
    </div>
  )
}