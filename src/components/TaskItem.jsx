import { Play, Check, Trash2, History } from "lucide-react"

const priorityStyles = {
  high: "border-l-wine",
  medium: "border-l-gold",
  low: "border-l-sage",
}

export default function TaskItem({ task, onToggle, onDelete }) {
  const isCompleted = task.status === "completed"

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 border-l-4 border-b border-b-border-soft/60 last:border-b-0
        ${priorityStyles[task.priority]} bg-card`}
    >
      <span
        className={`text-sm flex-1 ${isCompleted ? "line-through text-muted" : "text-ink"}`}
      >
        {task.carriedOver && (
          <History size={12} className="inline mr-1 mb-0.5 text-gold" />
        )}
        {task.title}
      </span>

      {!isCompleted && (
        <button className="cursor-pointer" title="Start timer (Phase 5)">
          <Play size={16} className="text-muted" />
        </button>
      )}

      <button onClick={() => onToggle(task.id)} className="cursor-pointer">
        <Check size={16} className={isCompleted ? "text-sage" : "text-border-soft"} />
      </button>

      <button onClick={() => onDelete(task.id)} className="cursor-pointer">
        <Trash2 size={14} className="text-border-soft hover:text-wine" />
      </button>
    </div>
  )
}