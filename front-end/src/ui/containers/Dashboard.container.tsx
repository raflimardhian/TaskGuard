import { TaskFilter } from '../task/TaskFilter'
import { TaskList } from '../task/TaskList'
import { TaskForm } from '../task/TaskForm'
import type { Task } from '../../domain/task/task.types'

const dummyTasks: Task[] = [
  {
    id: '1',
    title: 'Learn Clean Architecture',
    description: 'Understand UI, domain, infra separation',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Build TaskGuard UI',
    description: 'Finish all screens',
    status: 'completed',
    createdAt: new Date().toISOString(),
  },
]

export function DashboardContainer() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">My Tasks</h1>

      <TaskFilter />
      <TaskList tasks={dummyTasks} />

      <div>
        <h2 className="mb-2 font-medium">Add / Edit Task</h2>
        <TaskForm />
      </div>
    </div>
  )
}
