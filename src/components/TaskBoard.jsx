import TaskItem from "./TaskItem"

export default function TaskBoard({ tasks, activeTaskId, secondsLeft, isRunning, onToggle, onDelete, onPlay, onPriorityChange }) {
  if (tasks.length === 0) {
    return (
      <div className="bg-card border border-border-soft rounded-xl py-10 text-center">
        <p className="text-sm text-muted">No tasks yet — add your first one above.</p>
      </div>
    )
  }

  return (
    <div className="bg-card border border-border-soft rounded-xl [&>*:first-child]:rounded-t-xl [&>*:last-child]:rounded-b-xl">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          isActive={task.id === activeTaskId}
          secondsLeft={secondsLeft}
          isRunning={isRunning}
          onToggle={onToggle}
          onDelete={onDelete}
          onPlay={onPlay}
          onPriorityChange={onPriorityChange}
        />
      ))}
    </div>
  )
}