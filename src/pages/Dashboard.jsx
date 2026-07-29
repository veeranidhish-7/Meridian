import { useState, useEffect, useRef } from "react"
import TopBar from "../components/TopBar"
import AddTaskBar from "../components/AddTaskBar"
import TaskBoard from "../components/TaskBoard"
import ArchiveStrip from "../components/ArchiveStrip"
import { useAuth } from "../context/AuthContext"
import { useStopwatch } from "../hooks/useStopwatch"
import * as taskService from "../services/taskService"
import { todayString } from "../utils/date"

const MAX_TRASH = 3

export default function Dashboard() {
  const { user } = useAuth()
  const [tasks, setTasks] = useState([])
  const [trash, setTrash] = useState([])
  const [activeTaskId, setActiveTaskId] = useState(null)
  const stopwatch = useStopwatch(0)
  const hasSweptRef = useRef(false)

  useEffect(() => {
    if (hasSweptRef.current) return
    hasSweptRef.current = true

    const today = todayString()
    const lastActive = taskService.getLastActiveDate(user.id)
    const savedTasks = taskService.loadTasks(user.id)

    if (lastActive && lastActive !== today) {
      const archive = taskService.loadArchive(user.id)
      archive[lastActive] = { tasks: savedTasks, reflection: "" }
      taskService.saveArchive(user.id, archive)

      const rolledOver = savedTasks
        .filter((t) => t.status !== "completed")
        .map((t) => ({ ...t, carriedOver: true, carriedOverFrom: lastActive, timeSpent: 0 }))

      setTasks(rolledOver)
    } else {
      setTasks(savedTasks)
    }

    setTrash(taskService.loadTrash(user.id))
    taskService.setLastActiveDate(user.id, today)
  }, [user.id])

  useEffect(() => {
    taskService.saveTasks(user.id, tasks)
  }, [tasks, user.id])

  useEffect(() => {
    taskService.saveTrash(user.id, trash)
  }, [trash, user.id])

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
      prev.map((t) => (t.id === id ? { ...t, status: t.status === "completed" ? "pending" : "completed" } : t))
    )
  }

  function deleteTask(id) {
    const taskToDelete = tasks.find((t) => t.id === id)
    if (!taskToDelete) return
    setTasks((prev) => prev.filter((t) => t.id !== id))
    setTrash((prev) => [taskToDelete, ...prev].slice(0, MAX_TRASH))
    if (id === activeTaskId) setActiveTaskId(null)
  }

  function restoreTask(id) {
    const taskToRestore = trash.find((t) => t.id === id)
    if (!taskToRestore) return
    setTrash((prev) => prev.filter((t) => t.id !== id))
    setTasks((prev) => [...prev, taskToRestore])
  }

  function permanentlyDeleteTask(id) {
    setTrash((prev) => prev.filter((t) => t.id !== id))
  }

  function changePriority(id, priority) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, priority } : t)))
  }
  function reorderTasks(newOrder) {
    setTasks(newOrder)
  }

  // Banks whatever the stopwatch has counted so far into the task's total,
  // then resets the stopwatch back to 0 for whichever task runs next.
  function bankElapsedTime(taskId) {
    if (!taskId || stopwatch.seconds === 0) return
    const elapsed = stopwatch.seconds
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, timeSpent: t.timeSpent + elapsed } : t))
    )
  }

  function playTask(taskId) {
    if (activeTaskId === taskId) {
      stopwatch.isRunning ? stopwatch.pause() : stopwatch.start()
      return
    }
    bankElapsedTime(activeTaskId)
    setActiveTaskId(taskId)
    stopwatch.reset(0)
    stopwatch.start()
  }

  return (
    <div className="min-h-screen bg-ivory flex justify-center py-10 px-4">
      <div className="w-full max-w-2xl">
        <TopBar />

        <AddTaskBar onAdd={addTask} />
        <TaskBoard
          tasks={tasks}
          activeTaskId={activeTaskId}
          secondsElapsed={stopwatch.seconds}
          isRunning={stopwatch.isRunning}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onPlay={playTask}
          onPriorityChange={changePriority}
          onReorder={reorderTasks}
        />

        {trash.length > 0 && (
          <div className="mt-4 pt-3 border-t border-border-soft">
            <span className="text-xs text-muted">Recently deleted:</span>
            <div className="flex flex-col gap-1.5 mt-2">
              {trash.map((t) => (
                <div key={t.id} className="flex items-center justify-between bg-emerald-tint/50 rounded-lg px-3 py-1.5">
                  <span className="text-xs text-ink">{t.title}</span>
                  <div className="flex items-center gap-3">
                    <button onClick={() => restoreTask(t.id)} className="text-xs text-emerald font-medium cursor-pointer">
                      ↺ Restore
                    </button>
                    <button onClick={() => permanentlyDeleteTask(t.id)} className="text-xs text-wine font-medium cursor-pointer">
                      Delete forever
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <ArchiveStrip />
      </div>
    </div>
  )
}