import { Plus } from "lucide-react"

export default function AddTaskBar() {
  return (
    <div className="flex gap-2 mb-5">
      <input
        type="text"
        placeholder="Add a task for today..."
        className="flex-1 h-10 px-3 rounded-lg border border-border-soft bg-white text-sm text-ink placeholder:text-muted outline-none focus:border-emerald"
      />
      <button className="h-10 w-10 rounded-lg bg-emerald flex items-center justify-center cursor-pointer">
        <Plus size={17} className="text-ivory" />
      </button>
    </div>
  )
}