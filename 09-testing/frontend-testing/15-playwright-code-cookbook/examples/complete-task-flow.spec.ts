import { expect, test } from './fixtures.example'

test('creates, persists, completes, filters, and deletes a task', async ({ page, tasks }, testInfo) => {
  const title = `Learn Playwright ${testInfo.workerIndex}-${testInfo.retry}`

  await test.step('create', async () => {
    await tasks.open()
    await tasks.create(title)
    await expect(tasks.task(title)).toBeVisible()
  })

  await test.step('persist after reload', async () => {
    await page.reload()
    await expect(tasks.task(title)).toBeVisible()
  })

  await test.step('complete and filter', async () => {
    await tasks.complete(title)
    await page.getByRole('radio', { name: 'Active' }).check()
    await expect(tasks.task(title)).toBeHidden()

    await page.getByRole('radio', { name: 'Completed' }).check()
    await expect(tasks.task(title)).toBeVisible()
  })

  await test.step('delete', async () => {
    await tasks.remove(title)
    await expect(tasks.task(title)).toHaveCount(0)
  })
})

test('shows a recoverable server error', async ({ page, tasks }) => {
  await page.route('**/api/tasks', route =>
    route.fulfill({ status: 503, json: { message: 'Unavailable' } }),
  )

  await tasks.open()

  await expect(page.getByRole('alert')).toHaveText('Could not load tasks')
  await expect(page.getByRole('button', { name: 'Try again' })).toBeEnabled()
})
