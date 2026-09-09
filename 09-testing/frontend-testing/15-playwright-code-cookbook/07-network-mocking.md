# 07 — Network Mocking

## Return a controlled response

```ts
await page.route('**/api/tasks', async route => {
  if (route.request().method() !== 'GET') return route.continue()

  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify([
      { id: 'task-1', title: 'Mocked task', completed: false },
    ]),
  })
})

await page.goto('/tasks')
await expect(page.getByText('Mocked task')).toBeVisible()
```

Use `json` when available for simpler typed data:

```ts
await route.fulfill({ status: 200, json: tasks })
```

## Simulate errors

```ts
await page.route('**/api/tasks', route =>
  route.fulfill({ status: 503, json: { message: 'Unavailable' } }),
)

await page.route('**/api/avatar.png', route => route.abort('failed'))
```

## Inspect a request

```ts
const requestPromise = page.waitForRequest(request =>
  request.url().endsWith('/api/tasks') && request.method() === 'POST',
)

await page.getByLabel('Task title').fill('Learn requests')
await page.getByRole('button', { name: 'Add task' }).click()

const request = await requestPromise
expect(request.postDataJSON()).toEqual({ title: 'Learn requests' })
expect(request.headers()['content-type']).toContain('application/json')
```

## Modify a real response

```ts
await page.route('**/api/tasks', async route => {
  const response = await route.fetch()
  const tasks = await response.json()

  await route.fulfill({
    response,
    json: [...tasks, { id: 'special', title: 'Injected task', completed: false }],
  })
})
```

## Change request data

```ts
await page.route('**/api/tasks', async route => {
  const headers = {
    ...route.request().headers(),
    'x-e2e-run-id': process.env.E2E_RUN_ID ?? 'local',
  }
  await route.continue({ headers })
})
```

## Remove a route

```ts
await page.unroute('**/api/tasks')
```

## HAR replay

```ts
await page.routeFromHAR('e2e/hars/tasks.har', {
  url: '**/api/**',
  update: false,
  notFound: 'abort',
})
```

HAR replay is useful for stable third-party dependencies, but recorded data can become stale or contain secrets. Review and sanitize it before committing.

## Strategy

- Mock rare UI outcomes and third-party instability.
- Keep contract/schema tests so mocks cannot drift silently.
- Retain a small set of important E2E tests against real services.
- Do not mock the backend in a test whose purpose is to prove backend persistence or concurrency.
