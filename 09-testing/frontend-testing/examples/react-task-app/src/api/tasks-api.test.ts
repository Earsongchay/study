import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { server } from '../test/server'
import { listTasks } from './tasks-api'

describe('listTasks', () => {
  it('returns tasks from the HTTP response', async () => {
    await expect(listTasks()).resolves.toEqual([
      { id: 'task-1', title: 'Learn MSW', completed: false },
    ])
  })

  it('converts an HTTP error to a stable client error', async () => {
    server.use(
      http.get('/api/tasks', () =>
        HttpResponse.json({ message: 'Unavailable' }, { status: 503 })),
    )

    await expect(listTasks()).rejects.toThrow('TASKS_REQUEST_FAILED_503')
  })

  it('rejects a malformed response', async () => {
    server.use(
      http.get('/api/tasks', () => HttpResponse.json({ tasks: [] })),
    )

    await expect(listTasks()).rejects.toThrow('INVALID_TASKS_RESPONSE')
  })
})
