import { Link } from "react-router-dom"

export default function ArchiveStrip() {
  return (
    <div className="flex items-center gap-1.5 mt-4 pt-3 border-t border-border-soft">
      <span className="text-xs text-muted mr-1">Recent</span>
      <div className="w-4 h-4 rounded bg-emerald" />
      <div className="w-4 h-4 rounded bg-emerald/55" />
      <div className="w-4 h-4 rounded bg-emerald/30" />
      <div className="w-4 h-4 rounded bg-border-soft" />
      <Link to="/archive" className="text-xs text-muted ml-1 hover:text-emerald">
        View archive →
      </Link>
    </div>
  )
}