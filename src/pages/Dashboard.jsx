import TopBar from "../components/TopBar"
import AddTaskBar from "../components/AddTaskBar"
import TaskBoard from "../components/TaskBoard"
import ArchiveStrip from "../components/ArchiveStrip"
import { fakeTasks } from "../utils/fakeData"

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-ivory flex justify-center py-10 px-4">
      <div className="w-full max-w-xl">
        <TopBar />
        <AddTaskBar />
        <TaskBoard tasks={fakeTasks} />
        <ArchiveStrip />
      </div>
    </div>
  )
}