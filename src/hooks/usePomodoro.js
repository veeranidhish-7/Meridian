import { useState, useEffect, useCallback } from "react"
import { playChime } from "../utils/sound"

const WORK_SECONDS = 25 * 60
const BREAK_SECONDS = 5 * 60

export function usePomodoro() {
  const [phase, setPhase] = useState("work")
  const [secondsLeft, setSecondsLeft] = useState(WORK_SECONDS)
  const [isRunning, setIsRunning] = useState(false)
  const [sessionsCompleted, setSessionsCompleted] = useState(0)

  // The countdown itself
  useEffect(() => {
    if (!isRunning) return
    const intervalId = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(intervalId)
  }, [isRunning])

  // Watches for hitting zero and decides what happens next
  useEffect(() => {
    if (secondsLeft !== 0) return

    playChime()

    if (phase === "work") {
      setSessionsCompleted((prev) => prev + 1)
      setPhase("break")
      setSecondsLeft(BREAK_SECONDS)
      // Break starts automatically — no reason to make the user click twice
    } else {
      setPhase("work")
      setSecondsLeft(WORK_SECONDS)
      setIsRunning(false)
      // Work does NOT auto-start — user resumes when they're actually back at the desk
    }
  }, [secondsLeft])

  const start = useCallback(() => setIsRunning(true), [])
  const pause = useCallback(() => setIsRunning(false), [])

  const reset = useCallback(() => {
    setIsRunning(false)
    setPhase("work")
    setSecondsLeft(WORK_SECONDS)
  }, [])

  const totalForPhase = phase === "work" ? WORK_SECONDS : BREAK_SECONDS

  return { phase, secondsLeft, isRunning, sessionsCompleted, totalForPhase, start, pause, reset }
}