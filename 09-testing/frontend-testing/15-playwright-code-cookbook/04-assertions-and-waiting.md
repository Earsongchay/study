# 04 — Assertions and Waiting

## Web-first assertions

These retry until the expected state appears or the assertion timeout expires:

```ts
await expect(page).toHaveURL(/\/appointments\/[a-z0-9-]+$/)
await expect(page).toHaveTitle(/Dashboard/)
await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible()
await expect(page.getByRole('button', { name: 'Save' })).toBeEnabled()
await expect(page.getByRole('status')).toHaveText('Saved')
await expect(page.getByRole('listitem')).toHaveCount(3)
await expect(page.getByLabel('Email')).toHaveValue('person@example.com')
await expect(page.getByRole('alert')).not.toBeVisible()
```

Avoid an immediate value assertion for changing UI:

```ts
// Brittle: textContent is read once.
expect(await page.getByRole('status').textContent()).toBe('Saved')

// Reliable: Playwright retries the assertion.
await expect(page.getByRole('status')).toHaveText('Saved')
```

## Wait for a product condition

```ts
await page.getByRole('button', { name: 'Refresh' }).click()
await expect(page.getByRole('progressbar')).toBeHidden()
await expect(page.getByRole('heading', { name: 'Latest prices' })).toBeVisible()
```

Never use a fixed sleep as synchronization:

```ts
// Do not do this.
await page.waitForTimeout(3000)
```

## Wait for a specific response when it is the contract

```ts
const responsePromise = page.waitForResponse(response =>
  response.url().endsWith('/api/appointments') &&
  response.request().method() === 'POST',
)

await page.getByRole('button', { name: 'Confirm appointment' }).click()
const response = await responsePromise

expect(response.status()).toBe(201)
await expect(page.getByText('Appointment confirmed')).toBeVisible()
```

Start the wait before the action to avoid missing a fast event.

## Poll non-DOM state

```ts
await expect.poll(async () => {
  const response = await page.request.get(`/api/jobs/${jobId}`)
  return (await response.json()).status
}).toBe('COMPLETED')
```

```ts
await expect(async () => {
  const response = await page.request.get(`/api/tasks/${taskId}`)
  expect(response.ok()).toBe(true)
  expect(await response.json()).toMatchObject({ completed: true })
}).toPass({ timeout: 10_000 })
```

## Soft assertions

```ts
await expect.soft(page.getByText('Name')).toBeVisible()
await expect.soft(page.getByText('Email')).toBeVisible()
await expect.soft(page.getByText('Phone')).toBeVisible()
expect(test.info().errors).toHaveLength(0)
```

Use soft assertions when collecting several independent diagnostics is more useful than stopping immediately.
