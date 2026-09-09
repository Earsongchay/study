import { expect, test as setup } from '@playwright/test'

const authFile = 'playwright/.auth/patient.json'

setup('authenticate patient', async ({ page }) => {
  const email = process.env.E2E_PATIENT_EMAIL
  const password = process.env.E2E_PATIENT_PASSWORD

  if (!email || !password) {
    throw new Error('E2E_PATIENT_EMAIL and E2E_PATIENT_PASSWORD are required')
  }

  await page.goto('/login')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password').fill(password)
  await page.getByRole('button', { name: 'Sign in' }).click()

  await expect(page).toHaveURL('/dashboard')
  await page.context().storageState({ path: authFile })
})
