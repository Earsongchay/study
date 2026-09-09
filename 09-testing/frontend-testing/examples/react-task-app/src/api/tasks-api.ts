import type { Task } from '../domain/task'

export async function listTasks(): Promise<readonly Task[]> {
  const response = await fetch('/api/tasks')

  if (!response.ok) {
    throw new Error(`TASKS_REQUEST_FAILED_${response.status}`)
  }

  const value: unknown = await response.json()
  if (!Array.isArray(value)) throw new Error('INVALID_TASKS_RESPONSE')

  return value as Task[]
}
