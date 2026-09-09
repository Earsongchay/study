# 09 — Authentication

## Setup project

```ts
// e2e/auth.setup.ts
import { expect, test as setup } from '@playwright/test'

const authFile = 'playwright/.auth/patient.json'

setup('authenticate patient', async ({ page }) => {
  await page.goto('/login')
  await page.getByLabel('Email').fill(process.env.E2E_PATIENT_EMAIL!)
  await page.getByLabel('Password').fill(process.env.E2E_PATIENT_PASSWORD!)
  await page.getByRole('button', { name: 'Sign in' }).click()

  await expect(page).toHaveURL('/dashboard')
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible()
  await page.context().storageState({ path: authFile })
})
```

Wait for the final authenticated UI/URL before saving. Otherwise the authentication cookie may not be present yet.

## Configure dependencies

```ts
projects: [
  { name: 'auth-setup', testMatch: /auth\.setup\.ts/ },
  {
    name: 'patient-chromium',
    use: {
      ...devices['Desktop Chrome'],
      storageState: 'playwright/.auth/patient.json',
    },
    dependencies: ['auth-setup'],
  },
]
```

## Test authenticated behavior

```ts
test('patient sees their appointments', async ({ page }) => {
  await page.goto('/appointments')
  await expect(page.getByRole('heading', { name: 'My appointments' })).toBeVisible()
})
```

## Test logged-out behavior in an authenticated project

```ts
test.use({ storageState: { cookies: [], origins: [] } })

test('redirects a visitor to login', async ({ page }) => {
  await page.goto('/appointments')
  await expect(page).toHaveURL(/\/login/)
})
```

## Multiple roles

```ts
const patient = await browser.newContext({ storageState: patientAuthFile })
const doctor = await browser.newContext({ storageState: doctorAuthFile })

const patientPage = await patient.newPage()
const doctorPage = await doctor.newPage()
```

Use separate contexts for chat, approval, collaboration, and role visibility.

## When shared login state is unsafe

Do not share one account if tests mutate the same cart, appointments, profile, or settings. Create one account per worker or per test, or namespace all mutable records.

## Security

```gitignore
playwright/.auth/
```

Storage state may contain cookies and headers that impersonate the account. Store credentials in CI secrets, use dedicated least-privilege non-production accounts, redact artifacts, and rotate them.
