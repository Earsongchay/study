# Stage 08 — Playwright Setup

## Goal

Run isolated browser tests locally and in CI with useful failure artifacts.

## Install

```bash
pnpm create playwright
# or
pnpm add -D @playwright/test
pnpm exec playwright install
```

CI containers may need browser operating-system dependencies:

```bash
pnpm exec playwright install --with-deps
```

## Configuration

```ts
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI
    ? [['line'], ['html', { open: 'never' }]]
    : 'html',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  webServer: {
    command: 'pnpm build && pnpm preview --host 127.0.0.1',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
})
```

Use a production build for at least CI/release E2E tests. Development servers can behave differently in routing, caching, code splitting, and error handling.

## First test

```ts
import { expect, test } from '@playwright/test'

test('creates a task', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('textbox', { name: 'Task title' }).fill('Learn Playwright')
  await page.getByRole('button', { name: 'Add task' }).click()

  await expect(page.getByRole('listitem')).toContainText('Learn Playwright')
})
```

Assertions such as `toContainText` and `toBeVisible` automatically retry until the condition succeeds or times out.

## Browser isolation

Playwright gives each test a fresh browser context by default. It behaves like a clean incognito profile with separate cookies and storage while reusing browser processes efficiently.

Do not share one page across unrelated tests. Shared state makes parallel execution and retries unsafe.

## Commands

```bash
pnpm exec playwright test
pnpm exec playwright test --project=chromium
pnpm exec playwright test e2e/tasks.spec.ts
pnpm exec playwright test --grep "creates"
pnpm exec playwright test --ui
pnpm exec playwright test --debug
pnpm exec playwright show-report
```

Use UI Mode during development to inspect steps, DOM snapshots, network, and time travel through test execution.

## Project strategy

Running every test in every browser may be too expensive. A common policy:

- PR: Chromium critical tests;
- main/nightly: all supported browsers;
- release: all browsers plus important mobile device profiles;
- browser-specific feature: explicitly test every relevant engine.

Choose based on product support, not habit.

## Exercise

Configure desktop Chromium, Firefox, WebKit, and one mobile profile. Tag critical tests with `@smoke`, then show commands for PR smoke tests and a full nightly suite.
