# 06 — Navigation, Tabs, Popups, Dialogs, and Frames

## Navigation

```ts
await page.goto('/doctors')
await page.getByRole('link', { name: 'Dr Sokha Chan' }).click()
await expect(page).toHaveURL(/\/doctors\/dr-sokha-\w+$/)
await page.goBack()
await expect(page).toHaveURL('/doctors')
```

## New tab or popup

Start waiting before the click:

```ts
const popupPromise = page.waitForEvent('popup')
await page.getByRole('link', { name: 'Open invoice' }).click()
const invoicePage = await popupPromise

await invoicePage.waitForLoadState()
await expect(invoicePage).toHaveTitle(/Invoice/)
await invoicePage.close()
```

When any page in the browser context may open:

```ts
const newPagePromise = context.waitForEvent('page')
await page.getByRole('button', { name: 'Open portal' }).click()
const portal = await newPagePromise
```

## JavaScript dialogs

```ts
page.once('dialog', async dialog => {
  expect(dialog.type()).toBe('confirm')
  expect(dialog.message()).toContain('Delete this task?')
  await dialog.accept()
})

await page.getByRole('button', { name: 'Delete task' }).click()
```

Register the handler before the action. Unhandled dialogs can block the page.

## Iframes

```ts
const paymentFrame = page.frameLocator('iframe[title="Secure payment"]')
await paymentFrame.getByLabel('Card number').fill('4242 4242 4242 4242')
await paymentFrame.getByRole('button', { name: 'Pay' }).click()
```

Prefer a stable iframe title supplied by the provider. Avoid frame indices.

## Multiple tabs already open

```ts
const pages = context.pages()
expect(pages).toHaveLength(2)
await pages[1].bringToFront()
```

## Browser history and redirects

```ts
await page.goto('/appointments/new')
await expect(page).toHaveURL(/\/login\?returnUrl=/)

await login(page)
await expect(page).toHaveURL('/appointments/new')

await page.goBack()
await expect(page).not.toHaveURL('/login')
```

This proves real routing/history behavior that a mocked navigation callback cannot prove.
