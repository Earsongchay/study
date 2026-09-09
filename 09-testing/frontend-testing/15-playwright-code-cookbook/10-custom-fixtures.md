# 10 — Custom Fixtures

Fixtures create typed capabilities, control setup/cleanup, and express test dependencies.

## Extend the base test

```ts
import { test as base, expect, type APIRequestContext } from '@playwright/test'

type Task = { id: string; title: string }
type Fixtures = {
  seededTask: Task
}

export const test = base.extend<Fixtures>({
  seededTask: async ({ request }, use, testInfo) => {
    const response = await request.post('/api/test-support/tasks', {
      data: { title: `task-${testInfo.workerIndex}-${testInfo.testId}` },
    })
    expect(response.ok()).toBe(true)
    const task = await response.json() as Task

    await use(task)

    await request.delete(`/api/test-support/tasks/${task.id}`)
  },
})

export { expect }
```

## Consume it

```ts
import { expect, test } from './fixtures'

test('shows the seeded task', async ({ page, seededTask }) => {
  await page.goto('/tasks')
  await expect(page.getByText(seededTask.title)).toBeVisible()
})
```

The code before `use` is setup; code after `use` is teardown.

## Auto fixture

```ts
type AutoFixtures = { capturePageErrors: void }

export const test = base.extend<AutoFixtures>({
  capturePageErrors: [async ({ page }, use) => {
    const errors: Error[] = []
    page.on('pageerror', error => errors.push(error))

    await use()

    expect(errors, 'unexpected browser page errors').toEqual([])
  }, { auto: true }],
})
```

Be cautious: auto fixtures affect every test and can create confusing hidden behavior.

## Worker-scoped fixture

```ts
type WorkerFixtures = { workerAccount: { email: string; password: string } }

const test = base.extend<{}, WorkerFixtures>({
  workerAccount: [async ({}, use, workerInfo) => {
    const account = await createAccount(`worker-${workerInfo.workerIndex}`)
    await use(account)
    await deleteAccount(account.email)
  }, { scope: 'worker' }],
})
```

Worker fixtures are efficient for expensive isolated accounts. Every record created by a test still needs namespacing or cleanup.

## Fixture design rules

- Give fixtures domain names such as `patientPage` or `seededAppointment`.
- Keep scenario-specific choices visible in the test.
- Make teardown safe after partial setup.
- Avoid a “god fixture” that seeds the whole company and hides every dependency.
- Do not put assertions unrelated to fixture correctness in teardown.
