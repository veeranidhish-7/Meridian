import TaskItem from "./TaskItem"

export default function TaskBoard({ tasks }) {
  return (
    <div className="bg-card border border-border-soft rounded-xl overflow-hidden">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  )
}