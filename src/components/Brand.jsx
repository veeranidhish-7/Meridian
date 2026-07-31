import { Link } from "react-router-dom"

export default function Brand() {
  return (
    <Link
      to="/dashboard"
      className="font-serif text-xl text-ink dark:text-dark-ink tracking-wide cursor-pointer"
    >
      Meridian
    </Link>
  )
}