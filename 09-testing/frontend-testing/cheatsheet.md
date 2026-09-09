# Frontend Testing Cheatsheet

## Choose the level

| Need to prove | Start with |
|---|---|
| Pure rule or transformation | Vitest unit |
| Rendered state and interaction | Component test |
| Router/store/API client collaboration | Integration test |
| Runtime API compatibility | Schema/contract test |
| Complete critical workflow | Playwright E2E |
| Real layout/pixel regression | Browser visual test |

## Vitest

```bash
pnpm test
pnpm exec vitest run
pnpm exec vitest run path/to/file.test.ts
pnpm exec vitest run -t "test name"
pnpm exec vitest run --coverage
```

```ts
import { describe, expect, it, vi } from 'vitest'

expect(value).toBe(primitive)
expect(value).toEqual(object)
await expect(promise).resolves.toEqual(value)
await expect(promise).rejects.toThrow(message)

const fn = vi.fn().mockResolvedValue(value)
vi.spyOn(object, 'method')
vi.useFakeTimers()
await vi.advanceTimersByTimeAsync(500)
vi.useRealTimers()
```

## Testing Library

```ts
const user = userEvent.setup()
render(<Component />)

screen.getByRole('button', { name: 'Save' }) // exists now
screen.queryByRole('alert')                  // absence
await screen.findByRole('status')            // appears later

await user.click(button)
await user.type(input, 'value')
await user.keyboard('{Enter}')
```

## MSW

```ts
server.use(http.get('/api/items', () => HttpResponse.json(items)))

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())
```

## Playwright

```bash
pnpm exec playwright test
pnpm exec playwright test --project=chromium
pnpm exec playwright test --ui
pnpm exec playwright test --debug
pnpm exec playwright show-report
```

```ts
test('flow', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Email').fill('person@example.com')
  await page.getByRole('button', { name: 'Sign in' }).click()
  await expect(page).toHaveURL('/dashboard')
})
```

## Stop and reconsider when

- the test calls a private method;
- setup contains many mocks;
- a CSS selector describes DOM structure;
- the test uses a fixed sleep;
- tests depend on execution order;
- one account/record is shared across parallel workers;
- retries are the only flaky-test fix;
- a snapshot is too large to review;
- coverage percentage is the only quality argument.
