# 05 — Forms, Validation, Focus, and Keyboard

## Fill fields like a user

```ts
await page.getByLabel('Full name').fill('Sokha Chan')
await page.getByLabel('Email').fill('sokha@example.com')
await page.getByLabel('Date of birth').fill('1998-05-12')
await page.getByLabel('Country').selectOption({ label: 'Cambodia' })
await page.getByLabel('I accept the terms').check()
await page.getByRole('button', { name: 'Create account' }).click()
```

`fill` replaces the value. `pressSequentially` types one key at a time and is useful only when key-by-key behavior matters, such as autocomplete or debouncing.

## Assert validation through the UI

```ts
test('connects the email error to the field', async ({ page }) => {
  await page.goto('/register')
  await page.getByLabel('Email').fill('not-an-email')
  await page.getByRole('button', { name: 'Create account' }).click()

  const email = page.getByLabel('Email')
  await expect(email).toHaveAttribute('aria-invalid', 'true')
  await expect(page.getByText('Enter a valid email address')).toBeVisible()
  await expect(email).toBeFocused()
})
```

Do not test every schema branch through E2E. Put the validation matrix in unit/schema tests and retain E2E cases for important form wiring and recovery.

## Keyboard workflow

```ts
await page.keyboard.press('Tab')
await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()

await page.getByRole('button', { name: 'Open filters' }).focus()
await page.keyboard.press('Enter')
await expect(page.getByRole('dialog', { name: 'Filters' })).toBeVisible()
await page.keyboard.press('Escape')
await expect(page.getByRole('button', { name: 'Open filters' })).toBeFocused()
```

## Autocomplete

```ts
const specialty = page.getByRole('combobox', { name: 'Specialty' })
await specialty.fill('card')
await page.getByRole('option', { name: 'Cardiology' }).click()
await expect(specialty).toHaveValue('Cardiology')
```

## File input

```ts
await page.getByLabel('Profile photo').setInputFiles('e2e/fixtures/avatar.png')
await expect(page.getByAltText('Profile preview')).toBeVisible()
```

## Protect against duplicate submission

```ts
await page.route('**/api/tasks', async route => {
  await new Promise(resolve => setTimeout(resolve, 500))
  await route.fulfill({ status: 201, json: { id: 'task-1' } })
})

await page.getByLabel('Task title').fill('One task')
await page.getByRole('button', { name: 'Add task' }).click()
await expect(page.getByRole('button', { name: 'Saving…' })).toBeDisabled()
```

The controlled delay is inside a specific mock to expose pending UI. It is different from sleeping and guessing when the product is ready.
