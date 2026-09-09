# 14 — Visual Tests, Mobile, Permissions, and Location

## Screenshot assertion

```ts
test('task page visual layout', async ({ page }) => {
  await page.goto('/tasks')
  await page.evaluate(() => document.fonts.ready)
  await expect(page).toHaveScreenshot('tasks-page.png', {
    fullPage: true,
    animations: 'disabled',
  })
})
```

## Screenshot a stable region

```ts
await expect(page.getByRole('main')).toHaveScreenshot('task-main.png', {
  mask: [page.getByTestId('current-time')],
})
```

Mask only genuinely dynamic content. Excessive masking can hide regressions.

Update baselines intentionally and review pixel changes:

```bash
pnpm exec playwright test --update-snapshots
```

Baselines can differ by browser, operating system, fonts, and rendering environment. Generate and compare them in a controlled environment.

## Mobile project

```ts
{
  name: 'mobile-chrome',
  use: { ...devices['Pixel 7'] },
}
```

```ts
test('opens mobile navigation', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Open menu' }).click()
  await expect(page.getByRole('navigation', { name: 'Mobile' })).toBeVisible()
})
```

Device emulation is valuable but is not identical to a physical phone, especially for performance, virtual keyboard, camera, and OS integrations.

## Permissions and geolocation

```ts
test.use({
  permissions: ['geolocation'],
  geolocation: { latitude: 11.5564, longitude: 104.9282 },
})

test('shows nearby Phnom Penh clinics', async ({ page }) => {
  await page.goto('/clinics/nearby')
  await expect(page.getByRole('heading', { name: 'Clinics near you' })).toBeVisible()
})
```

## Locale and timezone

```ts
test.use({
  locale: 'fr-FR',
  timezoneId: 'Europe/Paris',
})

test('renders the appointment in clinic time', async ({ page }) => {
  await page.goto('/appointments/appointment-1')
  await expect(page.getByText('12 septembre 2026 à 10:00')).toBeVisible()
})
```

Run separate projects for important timezone/locale combinations. Do not depend on the CI machine's default locale.

## Color scheme and reduced motion

```ts
test.use({ colorScheme: 'dark', reducedMotion: 'reduce' })
```

These settings help verify accessibility preferences and theme-specific layout.
