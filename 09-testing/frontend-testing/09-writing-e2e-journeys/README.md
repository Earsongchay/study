# Stage 09 — Writing Reliable E2E Journeys

## Goal

Test critical workflows through user-visible behavior using resilient locators and web-first assertions.

## Locator priority

Prefer:

```ts
page.getByRole('button', { name: 'Book appointment' })
page.getByLabel('Email')
page.getByPlaceholder('Search doctors')
page.getByText('Appointment confirmed')
page.getByTestId('calendar-slot') // explicit testing contract when semantics are insufficient
```

Avoid:

```ts
page.locator('.btn.btn-primary:nth-child(2)')
page.locator('#generated-id-937')
page.locator('div > div > span')
```

Role/name locators remain stable across DOM refactors and encourage accessible markup.

## A complete journey

```ts
test('patient books an available appointment', async ({ page }) => {
  await seedPatient(page.request, patient)
  await seedAvailableSlot(page.request, slot)

  await page.goto('/doctors/dr-sok-7K3M')
  await page.getByRole('button', { name: 'September 12, 10:00 AM' }).click()
  await page.getByRole('button', { name: 'Confirm appointment' }).click()

  await expect(page).toHaveURL(/\/appointments\/[^/]+$/)
  await expect(page.getByRole('heading', { name: 'Appointment confirmed' }))
    .toBeVisible()
  await expect(page.getByText('Phnom Penh Clinic time')).toBeVisible()
})
```

Seed through a trusted API or database helper, not by clicking through unrelated setup UI. Test that setup UI separately.

## Web-first assertions

Good:

```ts
await expect(page.getByRole('status')).toHaveText('Saved')
await expect(page.getByRole('button', { name: 'Submit' })).toBeEnabled()
await expect(page).toHaveURL('/dashboard')
```

Brittle:

```ts
await page.waitForTimeout(2000)
expect(await page.locator('.status').textContent()).toBe('Saved')
```

The first version waits for the product condition. The second guesses timing and takes one immediate snapshot.

## Keep tests focused

One E2E test may include several steps when they form one business journey. Avoid a single test that signs up, verifies email, creates an organization, configures every setting, books, pays, cancels, and logs out. A failure late in that chain hides other signals.

Use `test.step` for readable reports:

```ts
await test.step('select an available slot', async () => { /* ... */ })
await test.step('confirm booking', async () => { /* ... */ })
await test.step('verify persisted appointment', async () => { /* ... */ })
```

## Page objects and fixtures

Page objects help when they express domain actions and stable page areas:

```ts
class BookingPage {
  constructor(private readonly page: Page) {}
  slot(name: string) { return this.page.getByRole('button', { name }) }
  confirm() { return this.page.getByRole('button', { name: 'Confirm appointment' }).click() }
}
```

Avoid giant page objects that hide every assertion and return nothing but fluent chains. Assertions in tests often communicate intent more clearly.

## Accessibility checks

Accessible locators provide a useful baseline, but they are not a complete audit. Add automated scans such as axe for common violations and manually test keyboard/screen-reader workflows for critical pages.

## Exercise

Write an E2E scenario for create, reload, edit, and delete of a task. Each test must be able to run alone and in parallel. Decide whether these are one journey or several tests, and justify the boundary.
