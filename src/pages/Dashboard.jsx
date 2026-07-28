import { useState, useEffect } from "react"
import TopBar from "../components/TopBar"
import AddTaskBar from "../components/AddTaskBar"
import TaskBoard from "../components/TaskBoard"
import ArchiveStrip from "../components/ArchiveStrip"
import { useAuth } from "../context/AuthContext"
import { useTimer } from "../hooks/useTimer"
import { formatTime } from "../utils/time"
import * as taskService from "../services/taskService"
import { todayString } from "../utils/date"
import { useRef } from "react"

const WORK_SECONDS = 25 * 60
const BREAK_SECONDS = 5 * 60
const MAX_TRASH = 3

export default function Dashboard() {
  const { user } = useAuth()
  const [tasks, setTasks] = useState([])
  const [trash, setTrash] = useState([])
  const [activeTaskId, setActiveTaskId] = useState(null)
  const [phase, setPhase] = useState("work")
  const timer = useTimer(WORK_SECONDS)
  const hasSweptRef = useRef(false)

  // Load this user's tasks + trash ONCE when the dashboard mounts
  useEffect(() => {
    if (hasSweptRef.current) return
    hasSweptRef.current = true

  const today = todayString()
  const lastActive = taskService.getLastActiveDate(user.id)
  const savedTasks = taskService.loadTasks(user.id)

  if (lastActive && lastActive !== today) {
    // A day (or more) has passed since we last saw this user — sweep.
    const archive = taskService.loadArchive(user.id)
    archive[lastActive] = {
      tasks: savedTasks,
      reflection: "",
    }
    taskService.saveArchive(user.id, archive)

    // Unfinished tasks roll over automatically, tagged as carried over.
    // Completed tasks stay behind in the archive, board starts fresh.
    const rolledOver = savedTasks
      .filter((t) => t.status !== "completed")
      .map((t) => ({ ...t, carriedOver: true, timeSpent: 0 }))

    setTasks(rolledOver)
  } else {
    setTasks(savedTasks)
  }

  setTrash(taskService.loadTrash(user.id))
  taskService.setLastActiveDate(user.id, today)
}, [user.id])

  // Save tasks to localStorage automatically, any time they change
  useEffect(() => {
    taskService.saveTasks(user.id, tasks)
  }, [tasks, user.id])

  // Save trash automatically too
  useEffect(() => {
    taskService.saveTrash(user.id, trash)
  }, [trash, user.id])

  useEffect(() => {
    if (timer.secondsLeft !== 0 || !activeTaskId) return
    if (phase === "work") {
      setTasks((prev) =>
        prev.map((t) => (t.id === activeTaskId ? { ...t, timeSpent: t.timeSpent + WORK_SECONDS } : t))
      )
      setPhase("break")
      timer.reset(BREAK_SECONDS)
      timer.start()
    } else {
      setPhase("work")
      timer.reset(WORK_SECONDS)
    }
  }, [timer.secondsLeft])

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

  function bankElapsedTime() {
    if (!activeTaskId || phase !== "work") return
    const elapsed = WORK_SECONDS - timer.secondsLeft
    if (elapsed <= 0) return
    setTasks((prev) =>
      prev.map((t) => (t.id === activeTaskId ? { ...t, timeSpent: t.timeSpent + elapsed } : t))
    )
  }

  function playTask(taskId) {
    if (activeTaskId === taskId) {
      timer.isRunning ? timer.pause() : timer.start()
      return
    }
    bankElapsedTime()
    setActiveTaskId(taskId)
    setPhase("work")
    timer.reset(WORK_SECONDS)
    timer.start()
  }

  function changePriority(id, priority) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, priority } : t)))
  }

  function skipBreak() {
    setPhase("work")
    timer.reset(WORK_SECONDS)
  }

  return (
    <div className="min-h-screen bg-ivory flex justify-center py-10 px-4">
      <div className="w-full max-w-xl">
        <TopBar />

        {phase === "break" && activeTaskId && (
          <div className="flex items-center justify-between bg-gold/10 border border-gold/30 rounded-lg px-4 py-2.5 mb-4">
            <span className="text-sm text-ink">Break time — {formatTime(timer.secondsLeft)}</span>
            <button onClick={skipBreak} className="text-xs text-gold font-medium cursor-pointer">
              Skip break
            </button>
          </div>
        )}

        <AddTaskBar onAdd={addTask} />
        <TaskBoard
          tasks={tasks}
          activeTaskId={activeTaskId}
          secondsLeft={timer.secondsLeft}
          isRunning={timer.isRunning}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onPlay={playTask}
          onPriorityChange={changePriority}
        />

        {trash.length > 0 && (
          <div className="mt-4 pt-3 border-t border-border-soft">
            <span className="text-xs text-muted">Recently deleted:</span>
            <div className="flex flex-col gap-1.5 mt-2">
              {trash.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between bg-emerald-tint/50 rounded-lg px-3 py-1.5"
                >
                  <span className="text-xs text-ink">{t.title}</span>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => restoreTask(t.id)}
                      className="text-xs text-emerald font-medium cursor-pointer"
                    >
                      ↺ Restore
                    </button>
                    <button
                      onClick={() => permanentlyDeleteTask(t.id)}
                      className="text-xs text-wine font-medium cursor-pointer"
                    >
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