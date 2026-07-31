import { useState, forwardRef } from "react"
import { Plus } from "lucide-react"

const priorities = [
  { key: "high", label: "High", color: "bg-wine" },
  { key: "medium", label: "Medium", color: "bg-gold" },
  { key: "low", label: "Low", color: "bg-sage" },
]

const AddTaskBar = forwardRef(function AddTaskBar({ onAdd }, ref) {
  const [title, setTitle] = useState("")
  const [priority, setPriority] = useState("medium")

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    onAdd(trimmed, priority)
    setTitle("")
    setPriority("medium")
  }

  return (
    <form onSubmit={handleSubmit} className="mb-7">
      <div className="flex gap-3 mb-3">
        <input
          ref={ref}
          type="text"
          placeholder="Add a task for today..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 h-12 px-4 rounded-lg border border-border-soft dark:border-dark-border bg-white dark:bg-dark-input text-base text-ink dark:text-dark-ink placeholder:text-muted dark:placeholder:text-dark-muted outline-none focus:border-emerald"
        />
        <button type="submit" className="h-12 w-12 rounded-lg bg-emerald dark:bg-dark-emerald flex items-center justify-center cursor-pointer">
          <Plus size={20} className="text-ivory dark:text-dark-ink" />
        </button>
      </div>

      <div className="flex gap-2.5">
        {priorities.map((p) => (
          <button
            key={p.key}
            type="button"
            onClick={() => setPriority(p.key)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm cursor-pointer border
              ${priority === p.key
                ? "border-ink/20 dark:border-dark-ink/20 bg-ivory dark:bg-dark-bg text-ink dark:text-dark-ink"
                : "border-transparent text-muted dark:text-dark-muted"}`}
          >
            <span className={`w-2.5 h-2.5 rounded-full ${p.color}`} />
            {p.label}
          </button>
        ))}
      </div>
    </form>
  )
})

export default AddTaskBar