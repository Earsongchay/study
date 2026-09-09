import { http, HttpResponse } from 'msw'

export const handlers = [
  http.get('/api/tasks', () => HttpResponse.json([
    { id: 'task-1', title: 'Learn MSW', completed: false },
  ])),
]
