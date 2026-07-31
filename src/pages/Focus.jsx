import { Link } from "react-router-dom"
import { Play, Pause, RotateCcw, ArrowLeft } from "lucide-react"
import { usePomodoro } from "../hooks/usePomodoro"
import { formatTime } from "../utils/time"
import Brand from "../components/Brand"

const RADIUS = 130
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
const SIZE = 320

export default function Focus() {
  const { phase, secondsLeft, isRunning, sessionsCompleted, totalForPhase, start, pause, reset } = usePomodoro()

  const progress = secondsLeft / totalForPhase
  const dashOffset = CIRCUMFERENCE * (1 - progress)
  const ringColor = phase === "work" ? "stroke-emerald dark:stroke-dark-emerald" : "stroke-gold dark:stroke-dark-gold"

  return (
    <div className="min-h-screen bg-ivory dark:bg-dark-bg flex flex-col items-center justify-center px-4">
      <Link to="/dashboard" className="absolute top-8 left-8 text-muted dark:text-dark-muted flex items-center gap-2 text-base">
        <ArrowLeft size={18} /> Back
      </Link>

      <div className="absolute top-8 right-8">
        <Brand />
      </div>

      <p className="text-sm uppercase tracking-widest text-muted dark:text-dark-muted mb-4">
        {phase === "work" ? "Focus" : "Break"}
      </p>

      <div className="relative flex items-center justify-center" style={{ width: SIZE, height: SIZE }}>
        <svg width={SIZE} height={SIZE} className="-rotate-90">
          <circle
            cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} fill="none" stroke="currentColor" strokeWidth="8"
            className="text-border-soft dark:text-dark-border"
          />
          <circle
            cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} fill="none" strokeWidth="8" strokeLinecap="round"
            className={ringColor}
            style={{
              stroke: "currentColor",
              strokeDasharray: CIRCUMFERENCE,
              strokeDashoffset: dashOffset,
              transition: "stroke-dashoffset 1s linear",
            }}
          />
        </svg>
        <span className="absolute font-serif text-7xl text-ink dark:text-dark-ink tabular-nums">
          {formatTime(secondsLeft)}
        </span>
      </div>

      <div className="flex items-center gap-8 mt-10">
        <button onClick={reset} className="cursor-pointer text-muted dark:text-dark-muted">
          <RotateCcw size={24} />
        </button>
        <button
          onClick={isRunning ? pause : start}
          className="w-20 h-20 rounded-full bg-emerald dark:bg-dark-emerald flex items-center justify-center cursor-pointer"
        >
          {isRunning ? <Pause size={28} className="text-ivory dark:text-dark-ink" /> : <Play size={28} className="text-ivory dark:text-dark-ink ml-1" />}
        </button>
        <div className="w-6" />
      </div>

      <p className="text-sm text-muted dark:text-dark-muted mt-8">
        {sessionsCompleted} focus session{sessionsCompleted !== 1 ? "s" : ""} completed today
      </p>
    </div>
  )
}