# Stage 05 — Async and API Testing with MSW

## Goal

Test UI states and HTTP behavior without coupling components to mocked implementation modules.

## Why mock at the network boundary?

If the component calls a real API client and MSW intercepts its request, the test exercises serialization, request configuration, loading state, response parsing, and UI mapping together.

```mermaid
sequenceDiagram
    participant T as Test
    participant U as UI
    participant C as API client
    participant M as MSW handler
    T->>U: Render and interact
    U->>C: listTasks()
    C->>M: GET /api/tasks
    M-->>C: Controlled HTTP response
    C-->>U: Parsed result
    U-->>T: Observable DOM state
```

## MSW setup for Vitest

```ts
// src/test/handlers.ts
import { http, HttpResponse } from 'msw'

export const handlers = [
  http.get('/api/tasks', () => HttpResponse.json([
    { id: 'task-1', title: 'Learn Vitest', completed: false },
  ])),
]
```

```ts
// src/test/server.ts
import { setupServer } from 'msw/node'
import { handlers } from './handlers'

export const server = setupServer(...handlers)
```

```ts
// src/test/setup.ts
import { afterAll, afterEach, beforeAll } from 'vitest'
import { server } from './server'

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())
```

Failing on an unhandled request prevents tests from silently accessing a real backend.

## Test all meaningful states

```tsx
it('shows tasks returned by the API', async () => {
  render(<TaskPage />)

  expect(screen.getByRole('status')).toHaveTextContent('Loading')
  expect(await screen.findByRole('heading', { name: 'Learn Vitest' }))
    .toBeInTheDocument()
  expect(screen.queryByRole('status')).not.toBeInTheDocument()
})

it('shows a recoverable server error', async () => {
  server.use(
    http.get('/api/tasks', () =>
      HttpResponse.json({ message: 'Unavailable' }, { status: 503 })),
  )

  render(<TaskPage />)

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'Could not load tasks',
  )
  expect(screen.getByRole('button', { name: 'Try again' })).toBeEnabled()
})
```

Also cover an empty response, malformed response if runtime validation exists, unauthorized response, and retry behavior when those risks matter.

## Testing race conditions

Bug: the user searches `par`, then `paris`; the slower `par` response arrives last and replaces the correct result.

Design a test with deferred responses:

1. Issue search A.
2. Issue search B.
3. Resolve B and assert its result.
4. Resolve A.
5. Assert B is still displayed.

Do not use arbitrary delays to force order. Control promises or handler responses explicitly.

## Module mock or network mock?

| Choice | Use when |
|---|---|
| Mock function | A callback or injected port is the public boundary |
| Mock API client module | You need a very small component unit and HTTP wiring is irrelevant |
| MSW | Request/response behavior and integration matter |
| Real test backend | Persistence, database rules, or server behavior must be proven |

Use the same MSW handlers for development and tests when it is genuinely helpful, but keep scenario overrides local to each test.

## What developers often miss

- `server.resetHandlers()` removes per-test overrides and prevents leakage.
- `setupServer` does not start a real server; it intercepts requests in the Node process.
- A `200` response with an invalid body is a different risk from a `500` response.
- Mocked success-only APIs hide error UX defects.
- A request mock is not a backend contract test unless schemas or provider contracts are verified.
- Waiting for a DOM outcome is stronger than wrapping assertions in generic retry helpers.

## Exercise

Test a list page for loading, empty, success, `401`, `500`, malformed JSON/schema, retry success, and stale-response protection. Explain which cases belong in component/integration tests and which deserve one E2E test.
