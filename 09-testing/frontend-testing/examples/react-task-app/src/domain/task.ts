export type Task = Readonly<{
  id: string
  title: string
  completed: boolean
}>

export function createTask(title: string, id: string): Task {
  const normalized = title.trim()

  if (!normalized) throw new Error('TASK_TITLE_REQUIRED')
  if (normalized.length > 80) throw new Error('TASK_TITLE_TOO_LONG')

  return { id, title: normalized, completed: false }
}

export function toggleTask(task: Task): Task {
  return { ...task, completed: !task.completed }
}
