import { Link } from "react-router-dom"
import { Play, Pause, RotateCcw, ArrowLeft } from "lucide-react"
import { usePomodoro } from "../hooks/usePomodoro"
import { formatTime } from "../utils/time"

const RADIUS = 90
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function Focus() {
  const { phase, secondsLeft, isRunning, sessionsCompleted, totalForPhase, start, pause, reset } = usePomodoro()

  const progress = secondsLeft / totalForPhase
  const dashOffset = CIRCUMFERENCE * (1 - progress)
  const ringColor = phase === "work" ? "stroke-emerald" : "stroke-gold"

  return (
    <div className="min-h-screen bg-ivory flex flex-col items-center justify-center px-4">
      <Link to="/dashboard" className="absolute top-6 left-6 text-muted flex items-center gap-1.5 text-sm">
        <ArrowLeft size={16} /> Back
      </Link>

      <p className="text-xs uppercase tracking-widest text-muted mb-2">
        {phase === "work" ? "Focus" : "Break"}
      </p>

      <div className="relative w-64 h-64 flex items-center justify-center">
        <svg width="256" height="256" className="-rotate-90">
          <circle cx="128" cy="128" r={RADIUS} fill="none" stroke="currentColor" strokeWidth="6" className="text-border-soft" />
          <circle
            cx="128" cy="128" r={RADIUS} fill="none" strokeWidth="6" strokeLinecap="round"
            className={ringColor}
            style={{
              stroke: "currentColor",
              strokeDasharray: CIRCUMFERENCE,
              strokeDashoffset: dashOffset,
              transition: "stroke-dashoffset 1s linear",
            }}
          />
        </svg>
        <span className="absolute font-serif text-5xl text-ink">{formatTime(secondsLeft)}</span>
      </div>

      <div className="flex items-center gap-5 mt-8">
        <button onClick={reset} className="cursor-pointer text-muted">
          <RotateCcw size={20} />
        </button>
        <button
          onClick={isRunning ? pause : start}
          className="w-14 h-14 rounded-full bg-emerald flex items-center justify-center cursor-pointer"
        >
          {isRunning ? <Pause size={22} className="text-ivory" /> : <Play size={22} className="text-ivory ml-0.5" />}
        </button>
        <div className="w-5" />
      </div>

      <p className="text-xs text-muted mt-6">
        {sessionsCompleted} focus session{sessionsCompleted !== 1 ? "s" : ""} completed today
      </p>
    </div>
  )
}