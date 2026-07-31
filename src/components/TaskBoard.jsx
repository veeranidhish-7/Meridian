import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from "@dnd-kit/core"
import { SortableContext, verticalListSortingStrategy, arrayMove } from "@dnd-kit/sortable"
import TaskItem from "./TaskItem"

export default function TaskBoard({ tasks, activeTaskId, secondsElapsed, isRunning, onToggle, onDelete, onPlay, onPriorityChange, onReorder }) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 }, // requires a small drag before it "activates" — prevents accidental drags on a click
    })
  )

  function handleDragEnd(event) {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const oldIndex = tasks.findIndex((t) => t.id === active.id)
    const newIndex = tasks.findIndex((t) => t.id === over.id)
    onReorder(arrayMove(tasks, oldIndex, newIndex))
  }


  if (tasks.length === 0) {
  return (
    <div className="bg-card dark:bg-dark-card border border-border-soft dark:border-dark-border rounded-xl py-14 text-center">
      <p className="text-base text-muted dark:text-dark-muted">No tasks yet — add your first one above.</p>
    </div>
  )
}

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div className="bg-card dark:bg-dark-card border border-border-soft dark:border-dark-border rounded-xl [&>*:first-child]:rounded-t-xl [&>*:last-child]:rounded-b-xl">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              isActive={task.id === activeTaskId}
              secondsElapsed={secondsElapsed}
              isRunning={isRunning}
              onToggle={onToggle}
              onDelete={onDelete}
              onPlay={onPlay}
              onPriorityChange={onPriorityChange}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  )
}