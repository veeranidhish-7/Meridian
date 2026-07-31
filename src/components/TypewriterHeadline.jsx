import { useState, useEffect } from "react"

const FONTS = [
  "Georgia, serif",
  "'Playfair Display', serif",
  "'Poppins', sans-serif",
  "'Space Grotesk', sans-serif",
  "'Dancing Script', cursive",
  "'Bebas Neue', sans-serif",
  "'Courier Prime', monospace",
]

const WORD = "Meridian"
const TYPE_SPEED = 130
const DELETE_SPEED = 65
const PAUSE_AFTER_TYPE = 1000
const PAUSE_BEFORE_NEXT = 250

export default function TypewriterHeadline() {
  const [fontIndex, setFontIndex] = useState(0)
  const [displayed, setDisplayed] = useState("")
  const [phase, setPhase] = useState("typing") // "typing" | "deleting"

  useEffect(() => {
    let timeout

    if (phase === "typing") {
      if (displayed.length < WORD.length) {
        timeout = setTimeout(() => setDisplayed(WORD.slice(0, displayed.length + 1)), TYPE_SPEED)
      } else {
        timeout = setTimeout(() => setPhase("deleting"), PAUSE_AFTER_TYPE)
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(WORD.slice(0, displayed.length - 1)), DELETE_SPEED)
      } else {
        timeout = setTimeout(() => {
          setFontIndex((prev) => (prev + 1) % FONTS.length)
          setPhase("typing")
        }, PAUSE_BEFORE_NEXT)
      }
    }

    return () => clearTimeout(timeout)
  }, [displayed, phase])

  return (
    <span style={{ fontFamily: FONTS[fontIndex] }} className="inline-block min-w-[7ch]">
      {displayed}
      <span className="inline-block w-[3px] h-[0.85em] bg-emerald dark:bg-dark-sage ml-1 align-middle animate-pulse" />
    </span>
  )
}