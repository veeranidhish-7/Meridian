import { Play, Pause, Check, Trash2, History } from "lucide-react"

const priorityStyles = {
  high: "border-l-wine",
  medium: "border-l-gold",
  low: "border-l-sage",
}

export default function TaskItem({ task }) {
  const isActive = task.status === "active"
  const isCompleted = task.status === "completed"

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 border-l-4 border-b border-b-border-soft/60 last:border-b-0
        ${priorityStyles[task.priority]}
        ${isActive ? "bg-emerald-tint" : "bg-card"}`}
    >
      <span
        className={`text-sm flex-1 ${isCompleted ? "line-through text-muted" : "text-ink"}`}
      >
        {task.carriedOver && (
          <History size={12} className="inline mr-1 mb-0.5 text-gold" />
        )}
        {task.title}
      </span>

      {isActive && (
        <span className="text-xs bg-emerald/10 text-emerald px-2 py-0.5 rounded-full">
          active
        </span>
      )}

      {task.carriedOver && !isActive && (
        <span className="text-xs text-muted">carried over</span>
      )}

      {isCompleted ? (
        <>
          <Check size={16} className="text-sage cursor-pointer" />
          <Trash2 size={14} className="text-border-soft cursor-pointer" />
        </>
      ) : (
        <button className="cursor-pointer">
          {isActive ? (
            <Pause size={16} className="text-emerald" />
          ) : (
            <Play size={16} className="text-muted" />
          )}
        </button>
      )}
    </div>
  )
}