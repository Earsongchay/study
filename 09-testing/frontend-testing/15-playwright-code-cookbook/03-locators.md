# 03 — Locators

Locators find the current element each time an action/assertion executes. They auto-wait for actionable state and are safer than storing an `ElementHandle` early.

## Prefer user-facing locators

```ts
page.getByRole('button', { name: 'Save changes' })
page.getByLabel('Email address')
page.getByPlaceholder('Search doctors')
page.getByText('Appointment confirmed', { exact: true })
page.getByAltText('Doctor profile photo')
page.getByTitle('Close dialog')
page.getByTestId('calendar-slot-10-00')
```

Use `getByTestId` when semantics cannot uniquely express the element—for example a canvas point or repeating calendar grid cell. Treat the ID as a public test contract.

## Narrow by a meaningful region

```ts
const dialog = page.getByRole('dialog', { name: 'Edit appointment' })
await dialog.getByLabel('Reason').fill('Follow-up')
await dialog.getByRole('button', { name: 'Save' }).click()
```

```ts
const row = page.getByRole('row', { name: /Sokha.*Confirmed/ })
await row.getByRole('button', { name: 'Open actions' }).click()
```

## Filter a collection

```ts
const card = page
  .getByRole('article')
  .filter({ has: page.getByRole('heading', { name: 'Paris Clinic' }) })

await card.getByRole('button', { name: 'Select' }).click()
```

```ts
const availableSlots = page.getByRole('button', { name: /Available/ })
await expect(availableSlots).toHaveCount(4)
await availableSlots.nth(0).click()
```

Use `first`, `last`, or `nth` only when order itself is the requirement. Otherwise identify the item by its accessible name or content.

## Locator operators

```ts
const saveOrCreate = page
  .getByRole('button', { name: 'Save' })
  .or(page.getByRole('button', { name: 'Create' }))

const enabledSubmit = page
  .getByRole('button', { name: 'Submit' })
  .and(page.locator(':enabled'))
```

## Bad selectors

```ts
page.locator('div.container > div:nth-child(2) > button.btn-primary')
page.locator('.MuiButton-root-128')
page.locator('#generated-9371')
```

These describe implementation rather than user meaning.

## Inspect what the role/name actually is

```bash
pnpm exec playwright test --ui
pnpm exec playwright codegen http://localhost:3000
```

Code generation helps discover locators, but review generated code. Do not accept long CSS selectors merely because a tool produced them.
