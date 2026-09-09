# 08 — API Testing and Data Setup

Playwright's `request` fixture sends HTTP requests without a page. Use it for API checks and fast test setup.

## API test

```ts
import { expect, test } from '@playwright/test'

test('creates and retrieves a task through the API', async ({ request }) => {
  const created = await request.post('/api/tasks', {
    data: { title: 'API-created task' },
  })

  expect(created.status()).toBe(201)
  const task = await created.json()
  expect(task).toMatchObject({ title: 'API-created task', completed: false })

  const fetched = await request.get(`/api/tasks/${task.id}`)
  expect(fetched.ok()).toBe(true)
  await expect(fetched.json()).resolves.toMatchObject({ id: task.id })
})
```

## Seed through API, test through UI

```ts
test('shows a seeded appointment', async ({ request, page }) => {
  const response = await request.post('/api/test-support/appointments', {
    data: {
      startsAt: '2026-09-12T03:00:00Z',
      timezone: 'Asia/Phnom_Penh',
      patientId: 'patient-e2e-1',
    },
  })
  expect(response.ok()).toBe(true)

  await page.goto('/appointments')
  await expect(page.getByText('September 12, 10:00 AM')).toBeVisible()
})
```

## Authenticate an API context

```ts
const api = await playwright.request.newContext({
  baseURL: process.env.API_BASE_URL,
  extraHTTPHeaders: {
    Authorization: `Bearer ${process.env.E2E_API_TOKEN}`,
    'x-e2e-run-id': runId,
  },
})

try {
  const response = await api.get('/api/tasks')
  expect(response.ok()).toBe(true)
} finally {
  await api.dispose()
}
```

## Clean up

```ts
let taskId: string | undefined

test.afterEach(async ({ request }) => {
  if (taskId) await request.delete(`/api/test-support/tasks/${taskId}`)
})
```

Cleanup should be idempotent because it may run after partial failures.

## Security rule

Test-support endpoints must be unavailable in production, or protected by strong environment checks and credentials. Never expose arbitrary SQL, global reset, impersonation, or unrestricted record creation to normal users.

## What API setup does not prove

Creating data through an API makes UI tests faster, but it does not test the UI used to create that data. Keep separate tests for the setup UI when it is product behavior.
