import { useState, useEffect, useCallback } from "react"

export function useTimer(initialSeconds) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if (!isRunning) return

    const intervalId = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalId)
          setIsRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    // cleanup: runs before the effect re-runs, or when the component unmounts
    return () => clearInterval(intervalId)
  }, [isRunning])

  const start = useCallback(() => setIsRunning(true), [])
  const pause = useCallback(() => setIsRunning(false), [])
  const reset = useCallback((seconds) => {
    setIsRunning(false)
    setSecondsLeft(seconds)
  }, [])

  return { secondsLeft, isRunning, start, pause, reset }
}