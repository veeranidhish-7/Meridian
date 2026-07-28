import { useState } from "react"
import TopBar from "../components/TopBar"
import AddTaskBar from "../components/AddTaskBar"
import TaskBoard from "../components/TaskBoard"
import ArchiveStrip from "../components/ArchiveStrip"

export default function Dashboard() {
  const [tasks, setTasks] = useState([])

  function addTask(title, priority) {
    const newTask = {
      id: crypto.randomUUID(),
      title,
      priority,
      status: "pending",
      timeSpent: 0,
      carriedOver: false,
    }
    setTasks((prev) => [...prev, newTask])
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === "completed" ? "pending" : "completed" } : t
      )
    )
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <div className="min-h-screen bg-ivory flex justify-center py-10 px-4">
      <div className="w-full max-w-xl">
        <TopBar />
        <AddTaskBar onAdd={addTask} />
        <TaskBoard tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
        <ArchiveStrip />
      </div>
    </div>
  )
}