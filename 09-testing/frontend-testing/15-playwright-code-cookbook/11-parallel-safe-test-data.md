# 11 — Parallel-Safe Test Data

## Unique data per test

```ts
function testKey(testInfo: TestInfo) {
  return `${testInfo.project.name}-${testInfo.workerIndex}-${testInfo.retry}-${testInfo.testId}`
    .replace(/[^a-zA-Z0-9-]/g, '-')
    .slice(0, 100)
}

test('creates a task', async ({ page }, testInfo) => {
  const title = `e2e-${testKey(testInfo)}`
  // ...
})
```

Including `retry` prevents a failed attempt's leftover data from colliding with its retry.

## Worker-owned accounts

```ts
const email = `e2e-worker-${testInfo.parallelIndex}@example.test`
```

Use `parallelIndex` when an account should remain stable if a worker process restarts; use `workerIndex` when each new worker process needs a new identity. Match this decision to your cleanup and retry model.

## Idempotent cleanup

```ts
async function deleteIfPresent(request: APIRequestContext, id?: string) {
  if (!id) return
  const response = await request.delete(`/api/test-support/tasks/${id}`)
  expect([204, 404]).toContain(response.status())
}
```

## Serial mode only when the product requires order

```ts
test.describe.configure({ mode: 'serial' })
```

Serial mode skips later tests after one failure and reduces parallelism. Prefer one test for a truly ordered journey, or make each test create its own state.

## Repeating and parallel verification

```bash
pnpm exec playwright test e2e/tasks.spec.ts --repeat-each=20
pnpm exec playwright test e2e/tasks.spec.ts --workers=8
pnpm exec playwright test e2e/tasks.spec.ts --retries=2
```

Passing once does not demonstrate independence.

## Database strategy

Choose one:

- unique namespace/run ID in shared database;
- database/schema per worker;
- transaction with rollback when the architecture supports it;
- ephemeral environment per branch/run;
- deterministic test-support API with owned cleanup.

Do not globally truncate a shared database while other workers or teams may be using it.

## Clock and randomness

```ts
await page.clock.install({ time: new Date('2026-09-09T10:00:00Z') })
```

Record random seeds, use explicit UUIDs when possible, and never depend on the current local date for calendar fixtures.
