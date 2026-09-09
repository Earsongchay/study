# Stage 10 — Authentication, Test Data, and Network

## Goal

Test authenticated and data-dependent workflows without slow UI setup or cross-test pollution.

## Authentication setup project

Authenticate once for a dedicated test account, save browser state, and reuse it only where safe:

```ts
// e2e/auth.setup.ts
import { expect, test as setup } from '@playwright/test'

setup('authenticate patient', async ({ page }) => {
  await page.goto('/login')
  await page.getByLabel('Email').fill(process.env.E2E_PATIENT_EMAIL!)
  await page.getByLabel('Password').fill(process.env.E2E_PATIENT_PASSWORD!)
  await page.getByRole('button', { name: 'Sign in' }).click()
  await expect(page).toHaveURL('/dashboard')
  await page.context().storageState({ path: 'playwright/.auth/patient.json' })
})
```

```ts
projects: [
  { name: 'setup', testMatch: /.*\.setup\.ts/ },
  {
    name: 'patient-chromium',
    use: { ...devices['Desktop Chrome'], storageState: 'playwright/.auth/patient.json' },
    dependencies: ['setup'],
  },
]
```

Add `playwright/.auth` to `.gitignore`. Stored state can contain sensitive cookies or headers.

## When shared authentication is unsafe

Do not reuse one account when tests modify the same server-side settings, cart, appointments, or permissions. Options:

- one account per parallel worker;
- create a new user through a test API per test;
- namespace every record by `testInfo.workerIndex` or a generated run ID;
- serialize the small set of tests that truly cannot isolate state.

Parallel-safe data is preferable to disabling parallelism globally.

## Seed and clean up through APIs

```ts
test.beforeEach(async ({ request }, testInfo) => {
  const title = `pw-${testInfo.workerIndex}-${testInfo.testId}`
  await request.post('/test-support/tasks', { data: { title } })
})
```

A test-support endpoint must be inaccessible in production or strongly authenticated and environment-limited. Never expose arbitrary database reset operations publicly.

## Network control

Mock a rare frontend response:

```ts
await page.route('**/api/tasks', async route => {
  await route.fulfill({
    status: 503,
    contentType: 'application/json',
    body: JSON.stringify({ message: 'Temporarily unavailable' }),
  })
})
```

Or modify a real response:

```ts
await page.route('**/api/tasks', async route => {
  const response = await route.fetch()
  const tasks = await response.json()
  await route.fulfill({ response, json: [...tasks, specialTask] })
})
```

Use network mocks to test difficult UI conditions. Keep a smaller set of tests against real services so mocked contracts cannot drift unnoticed.

## Multiple roles and sessions

```ts
const patientContext = await browser.newContext({ storageState: patientState })
const doctorContext = await browser.newContext({ storageState: doctorState })

const patientPage = await patientContext.newPage()
const doctorPage = await doctorContext.newPage()
```

This is useful for chat, appointment approval, collaboration, and real-time updates. Keep each actor's context explicit.

## Secrets

- Store E2E credentials in CI secrets, never Git.
- Use dedicated non-production accounts with minimum permission.
- Redact tokens from logs and attachments.
- Treat trace files and storage state as sensitive artifacts.
- Rotate credentials and expire test data.

## Exercise

Design data isolation for 20 parallel appointment tests using patient, doctor, and admin roles. Include naming, account ownership, cleanup, retry behavior, and how you prevent the reset API from reaching production.
