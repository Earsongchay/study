# 15 — Debugging, Traces, and CI

## Local debugging commands

```bash
pnpm exec playwright test e2e/tasks.spec.ts --headed
pnpm exec playwright test e2e/tasks.spec.ts --debug
pnpm exec playwright test --ui
PWDEBUG=console pnpm exec playwright test
pnpm exec playwright test --repeat-each=20
pnpm exec playwright show-trace test-results/.../trace.zip
```

## Pause in a test

```ts
await page.pause()
```

Use it locally, then remove it before committing.

## Capture browser evidence

```ts
test.beforeEach(async ({ page }) => {
  page.on('console', message => {
    if (message.type() === 'error') console.error('browser:', message.text())
  })
  page.on('pageerror', error => console.error('page error:', error))
  page.on('requestfailed', request => {
    console.error('request failed:', request.method(), request.url(), request.failure())
  })
})
```

Avoid logging tokens, cookies, passwords, personal data, or full sensitive bodies.

## Attach domain evidence

```ts
await test.info().attach('appointment-response', {
  body: JSON.stringify(responseBody, null, 2),
  contentType: 'application/json',
})
```

## GitHub Actions

```yaml
name: e2e
on: [push, pull_request]

jobs:
  playwright:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with:
          version: 11
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm exec playwright install --with-deps chromium
      - run: pnpm exec playwright test --project=chromium
      - uses: actions/upload-artifact@v4
        if: ${{ !cancelled() }}
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 14
```

## Sharding

```bash
pnpm exec playwright test --shard=1/4
pnpm exec playwright test --shard=2/4
pnpm exec playwright test --shard=3/4
pnpm exec playwright test --shard=4/4
```

Only shard after data is parallel-safe.

## Flaky-test workflow

1. Reproduce with `--repeat-each` and CI-like resources.
2. Classify selector, synchronization, shared state, clock/randomness, environment, or product race.
3. Inspect trace, DOM snapshots, network, console, and server correlation logs.
4. Form one hypothesis and change one variable.
5. Verify repeatedly and in parallel.
6. Add the regression test at the cheapest useful level.

Retries preserve signal during investigation but are not the fix. If quarantined, add an owner, issue, failure-rate evidence, and deadline.
