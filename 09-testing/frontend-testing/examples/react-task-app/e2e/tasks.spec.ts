import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.clear())
  await page.reload()
})

test('creates, persists, completes, filters, and deletes a task', async ({ page }) => {
  await page.getByRole('textbox', { name: 'Task title' }).fill('Learn Playwright')
  await page.getByRole('button', { name: 'Add task' }).click()

  const taskList = page.getByRole('list', { name: 'Tasks' })
  await expect(taskList.getByText('Learn Playwright')).toBeVisible()

  await page.reload()
  await expect(taskList.getByText('Learn Playwright')).toBeVisible()

  await taskList.getByRole('checkbox').check()
  await page.getByRole('radio', { name: 'Active' }).check()
  await expect(page.getByText('No tasks in this view.')).toBeVisible()

  await page.getByRole('radio', { name: 'Completed' }).check()
  await page.getByRole('button', { name: 'Delete Learn Playwright' }).click()
  await expect(page.getByText('No tasks in this view.')).toBeVisible()
})

test('shows validation without creating a task', async ({ page }) => {
  await page.getByRole('button', { name: 'Add task' }).click()

  await expect(page.getByRole('alert')).toHaveText('Title is required')
  await expect(page.getByRole('list', { name: 'Tasks' })).toHaveCount(0)
})
