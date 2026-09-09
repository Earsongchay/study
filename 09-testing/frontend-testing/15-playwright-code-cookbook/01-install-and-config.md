# 01 — Install, Scripts, and Configuration

## Install

```bash
pnpm add -D @playwright/test
pnpm exec playwright install
pnpm exec playwright install --with-deps chromium # common in Linux CI
```

Interactive scaffolding is also available:

```bash
pnpm create playwright
```

## Package scripts

```json
{
  "scripts": {
    "test:e2e": "playwright test",
    "test:e2e:chromium": "playwright test --project=chromium",
    "test:e2e:ui": "playwright test --ui",
    "test:e2e:debug": "playwright test --debug",
    "test:e2e:report": "playwright show-report"
  }
}
```

## Complete configuration

```ts
import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  outputDir: './test-results',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 30_000,
  expect: { timeout: 5_000 },
  reporter: process.env.CI
    ? [['line'], ['html', { open: 'never' }], ['junit', { outputFile: 'test-results/junit.xml' }]]
    : [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.E2E_BASE_URL ?? 'http://127.0.0.1:4173',
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  webServer: process.env.E2E_BASE_URL ? undefined : {
    command: 'pnpm build && pnpm preview --host 127.0.0.1',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    stdout: 'pipe',
    stderr: 'pipe',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 7'] } },
  ],
})
```

## Important decisions

- `baseURL` allows `page.goto('/login')` instead of repeating the host.
- `webServer` starts the app and waits for readiness.
- `trace: 'on-first-retry'` keeps normal runs lighter while preserving retry evidence.
- `forbidOnly` stops accidental `test.only` from weakening CI.
- Use a production build in CI because dev mode can change routing and timing.
- Do not increase global timeouts to hide one slow or incorrectly synchronized test.

## Ignore generated and sensitive files

```gitignore
test-results/
playwright-report/
blob-report/
playwright/.auth/
```

## Useful commands

```bash
pnpm exec playwright test
pnpm exec playwright test e2e/booking.spec.ts
pnpm exec playwright test -g "books an appointment"
pnpm exec playwright test --project=webkit
pnpm exec playwright test --headed
pnpm exec playwright test --ui
pnpm exec playwright test --debug
pnpm exec playwright show-report
```
