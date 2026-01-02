import { Input } from '../components/Input'
import { Button } from '../components/Button'

export function TaskForm() {
  return (
    <div className="space-y-3">
      <Input placeholder="Task title" />
      <Input placeholder="Task description" />
      <Button>Save Task</Button>
    </div>
  )
}
