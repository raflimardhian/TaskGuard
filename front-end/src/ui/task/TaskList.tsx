import { TaskItem } from './TaskItem'
import type { Task } from '../../domain/task/task.types'

type Props = {
  tasks: Task[]
}


export function TaskList({tasks}:Props) {
  if (!Array.isArray(tasks)) {
    return (
      <div className="p-10 text-center text-slate-500">
        Belum ada data tugas yang tersedia.
      </div>
    );
  }
  return (
    <div className="space-y-3">
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  )
}
