import { useState } from "react"
import { Plus } from "lucide-react"

const priorities = [
  { key: "high", label: "High", color: "bg-wine" },
  { key: "medium", label: "Medium", color: "bg-gold" },
  { key: "low", label: "Low", color: "bg-sage" },
]

export default function AddTaskBar({ onAdd }) {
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
    <form onSubmit={handleSubmit} className="mb-5">
      <div className="flex gap-2 mb-2">
        <input
          type="text"
          placeholder="Add a task for today..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 h-10 px-3 rounded-lg border border-border-soft bg-white text-sm text-ink placeholder:text-muted outline-none focus:border-emerald"
        />
        <button type="submit" className="h-10 w-10 rounded-lg bg-emerald flex items-center justify-center cursor-pointer">
          <Plus size={17} className="text-ivory" />
        </button>
      </div>

      <div className="flex gap-2">
        {priorities.map((p) => (
          <button
            key={p.key}
            type="button"
            onClick={() => setPriority(p.key)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs cursor-pointer border
              ${priority === p.key ? "border-ink/20 bg-ivory" : "border-transparent text-muted"}`}
          >
            <span className={`w-2 h-2 rounded-full ${p.color}`} />
            {p.label}
          </button>
        ))}
      </div>
    </form>
  )
}