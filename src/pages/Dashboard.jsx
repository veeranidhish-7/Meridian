import { useState, useEffect, useRef, useMemo } from "react"
import TopBar from "../components/TopBar"
import AddTaskBar from "../components/AddTaskBar"
import TaskBoard from "../components/TaskBoard"
import ArchiveStrip from "../components/ArchiveStrip"
import { useAuth } from "../context/AuthContext"
import { useStopwatch } from "../hooks/useStopwatch"
import * as taskService from "../services/taskService"
import { todayString, calculateStreak } from "../utils/date"
import {Play, Pause} from 'lucide-react'
import { formatTime } from "../utils/time"
import Brand from "../components/Brand"


const MAX_TRASH = 3

export default function Dashboard() {
  const { user } = useAuth()
  const [tasks, setTasks] = useState([])
  const [trash, setTrash] = useState([])
  const [activeTaskId, setActiveTaskId] = useState(null)
  const stopwatch = useStopwatch(0)
  const hasSweptRef = useRef(false)
  const [archiveData, setArchiveData] = useState({})
  const streak = useMemo(() => calculateStreak(archiveData, tasks), [tasks, archiveData])
  const [zenMode, setZenMode] = useState(false)
  const addInputRef = useRef(null)

  useEffect(() => {
  if (hasSweptRef.current) return
  hasSweptRef.current = true

  const today = todayString()
  const lastActive = taskService.getLastActiveDate(user.id)
  const savedTasks = taskService.loadTasks(user.id)
  let currentArchive = taskService.loadArchive(user.id)

  if (lastActive && lastActive !== today) {
    currentArchive[lastActive] = { tasks: savedTasks, reflection: "" }
    taskService.saveArchive(user.id, currentArchive)

    const rolledOver = savedTasks
      .filter((t) => t.status !== "completed")
      .map((t) => ({ ...t, carriedOver: true, carriedOverFrom: lastActive, timeSpent: 0 }))

    setTasks(rolledOver)
  } else {
    setTasks(savedTasks)
  }

  setArchiveData(currentArchive)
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
    const task = tasks.find((t) => t.id === id)
    if (!task) return

    const completingNow = task.status !== "completed"
    const isActiveTask = id === activeTaskId
    const elapsedToBank = isActiveTask && completingNow ? stopwatch.seconds : 0

    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: completingNow ? "completed" : "pending", timeSpent: t.timeSpent + elapsedToBank }
          : t
      )
    )

    if (isActiveTask && completingNow) {
      stopwatch.reset(0)
      setActiveTaskId(null)
    }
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
  if (zenMode && activeTaskId) {
  const activeTask = tasks.find((t) => t.id === activeTaskId)
  return (
        <div className="min-h-screen bg-ivory dark:bg-dark-bg dark:bg-dark-bg flex flex-col items-center justify-center px-4">
          <p className="text-xs uppercase tracking-widest text-muted dark:text-dark-muted mb-3">Focused on</p>
          <p className="font-serif text-4xl text-ink dark:text-dark-ink mb-8 text-center max-w-lg">{activeTask?.title}</p>
<p className="text-8xl font-serif text-emerald dark:text-dark-sage mb-10 tabular-nums">{formatTime(stopwatch.seconds)}</p>
          <div className="flex items-center gap-6">
            <button onClick={() => (stopwatch.isRunning ? stopwatch.pause() : stopwatch.start())} className="cursor-pointer">
              {stopwatch.isRunning ? <Pause size={22} className="text-emerald dark:text-dark-sage" /> : <Play size={22} className="text-emerald dark:text-dark-sage" />}
            </button>
            <button onClick={() => setZenMode(false)} className="text-xs text-muted dark:text-dark-muted underline cursor-pointer">
              Exit Zen Mode
            </button>
          </div>
        </div>
      )
    }

  return (
    <div className="min-h-screen bg-ivory dark:bg-dark-bg py-10">
    <div className="w-4/5 mx-auto">
    <div className="mb-6">
    <Brand />
  </div>
        <TopBar streak={streak} onZenToggle={() => setZenMode(true)} />

        <AddTaskBar ref={addInputRef} onAdd={addTask} />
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
          <div className="mt-4 pt-3 border-t border-border-soft dark:border-dark-border">
            <span className="text-xs text-muted dark:text-dark-muted">Recently deleted:</span>
            <div className="flex flex-col gap-1.5 mt-2">
              {trash.map((t) => (
                <div key={t.id} className="flex items-center justify-between bg-emerald/10 dark:bg-dark-emerald-tint rounded-lg px-3 py-1.5">
                  <span className="text-xs text-ink dark:text-dark-ink">{t.title}</span>
                  <div className="flex items-center gap-3">
                    <button onClick={() => restoreTask(t.id)} className="text-xs text-emerald dark:text-dark-sage font-medium cursor-pointer">
                      ↺ Restore
                    </button>
                    <button onClick={() => permanentlyDeleteTask(t.id)} className="text-xs text-wine dark:text-dark-wine font-medium cursor-pointer">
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