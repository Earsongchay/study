# 02 — Test Anatomy, Hooks, Steps, and Tags

## Basic test

```ts
import { expect, test } from '@playwright/test'

test('creates a task', async ({ page }) => {
  await page.goto('/tasks')
  await page.getByLabel('Task title').fill('Learn Playwright')
  await page.getByRole('button', { name: 'Add task' }).click()

  await expect(page.getByRole('listitem')).toContainText('Learn Playwright')
})
```

The `page` fixture belongs to a fresh browser context for the test. Await every Playwright action and asynchronous assertion.

## Group related scenarios

```ts
test.describe('task management', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/tasks')
  })

  test('creates a task', async ({ page }) => { /* ... */ })
  test('completes a task', async ({ page }) => { /* ... */ })
})
```

Do not use `beforeAll` to share a mutable page or user record. It breaks isolation and parallel execution.

## Steps improve traces and reports

```ts
test('patient books a slot', async ({ page }) => {
  await test.step('find an available doctor', async () => {
    await page.goto('/doctors')
    await page.getByRole('link', { name: /Dr Sok/ }).click()
  })

  await test.step('select and confirm the slot', async () => {
    await page.getByRole('button', { name: 'September 12, 10:00 AM' }).click()
    await page.getByRole('button', { name: 'Confirm appointment' }).click()
  })

  await test.step('verify confirmation', async () => {
    await expect(page.getByRole('heading', { name: 'Appointment confirmed' }))
      .toBeVisible()
  })
})
```

## Tags and filtering

```ts
test('patient books a slot', { tag: ['@smoke', '@booking'] }, async ({ page }) => {
  // ...
})
```

```bash
pnpm exec playwright test --grep @smoke
pnpm exec playwright test --grep-invert @slow
```

## Annotations and conditional execution

```ts
test('Safari-specific download', async ({ page, browserName }) => {
  test.skip(browserName !== 'webkit', 'WebKit-specific behavior')
  test.info().annotations.push({ type: 'issue', description: 'APP-142' })
  // ...
})
```

Use `test.fixme` for a known broken test with an owned issue and short deadline. Never silently leave important protection skipped.

## Parameterized scenarios

```ts
for (const role of ['patient', 'doctor', 'admin'] as const) {
  test(`${role} sees the correct dashboard`, async ({ page }) => {
    await loginAs(page, role)
    await expect(page.getByRole('heading')).toContainText(role)
  })
}
```

Keep the generated test name unique and make test data safe for parallel execution.
