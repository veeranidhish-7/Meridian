import { Link } from "react-router-dom"

export default function ArchiveStrip() {
  return (
    <div className="flex items-center gap-2 mt-5 pt-4 border-t border-border-soft dark:border-dark-border">
      <span className="text-sm text-muted dark:text-dark-muted mr-1">Recent</span>
      <div className="w-5 h-5 rounded bg-emerald dark:bg-dark-emerald" />
      <div className="w-5 h-5 rounded bg-emerald/55 dark:bg-dark-emerald/55" />
      <div className="w-5 h-5 rounded bg-emerald/30 dark:bg-dark-emerald/30" />
      <div className="w-5 h-5 rounded bg-border-soft dark:bg-dark-border" />
      <Link to="/archive" className="text-sm text-muted dark:text-dark-muted ml-2 hover:text-emerald dark:hover:text-dark-sage">
        View archive →
      </Link>
    </div>
  )
}