import { test as base, expect } from '@playwright/test'
import { TaskPage } from './task-page.example'

type Task = { id: string; title: string; completed: boolean }

type Fixtures = {
  tasks: TaskPage
  seededTask: Task
}

export const test = base.extend<Fixtures>({
  tasks: async ({ page }, use) => {
    await use(new TaskPage(page))
  },

  seededTask: async ({ request }, use, testInfo) => {
    const title = `e2e-${testInfo.project.name}-${testInfo.workerIndex}-${testInfo.retry}`
    const response = await request.post('/api/test-support/tasks', {
      data: { title },
    })
    expect(response.ok()).toBe(true)
    const task = await response.json() as Task

    await use(task)

    const cleanup = await request.delete(`/api/test-support/tasks/${task.id}`)
    expect([204, 404]).toContain(cleanup.status())
  },
})

export { expect }
