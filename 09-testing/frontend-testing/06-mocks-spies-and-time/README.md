# Stage 06 — Mocks, Spies, Modules, and Time

## Goal

Use test doubles deliberately without replacing the behavior you intended to verify.

## Test-double vocabulary

| Double | Purpose |
|---|---|
| Stub | Supplies a controlled value |
| Spy | Records calls to a real or replaced function |
| Mock | Replacement with behavior and interaction expectations |
| Fake | Working simplified implementation, such as in-memory repository |
| Dummy | Required value that the test does not use |

The names matter less than understanding what behavior has been replaced.

## Function spies

```ts
const onSave = vi.fn<[Task], Promise<void>>().mockResolvedValue(undefined)
await saveTask(task, onSave)

expect(onSave).toHaveBeenCalledOnce()
expect(onSave).toHaveBeenCalledWith(task)
```

Use call assertions when the call is an observable contract, such as sending analytics, invoking a component callback, or writing through a repository port. Avoid asserting internal orchestration that users cannot observe.

## Module mocks

```ts
vi.mock(import('./analytics'), () => ({
  track: vi.fn(),
}))
```

`vi.mock` is hoisted before imports. Prefer dependency injection when it makes dependencies clearer. Module mocks are valuable for platform modules, third-party SDKs, and difficult import-time boundaries.

Partial mock:

```ts
vi.mock(import('./formatters'), async importOriginal => {
  const original = await importOriginal()
  return { ...original, formatMoney: vi.fn(() => '$10.00') }
})
```

Be careful: calls between functions inside the original module may still use their original local binding.

## Restore state

```ts
afterEach(() => {
  vi.restoreAllMocks()
  vi.useRealTimers()
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})
```

Or enable `restoreMocks`, `unstubGlobals`, and `unstubEnvs` in configuration. Resetting call history, resetting mock implementations, and restoring original functions are different operations—choose intentionally.

## Fake timers

```ts
it('autosaves after 500 ms of inactivity', async () => {
  vi.useFakeTimers()
  const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
  const save = vi.fn()
  render(<Editor onSave={save} />)

  await user.type(screen.getByRole('textbox'), 'hello')
  expect(save).not.toHaveBeenCalled()

  await vi.advanceTimersByTimeAsync(500)
  expect(save).toHaveBeenCalledWith('hello')
})
```

Fake timers affect timeouts, intervals, and often `Date`. Return to real timers after the test. Do not mix timer advancement with unexplained promise flushing.

## Prefer an injected clock for domain rules

```ts
const clock = { now: () => new Date('2026-09-09T00:00:00Z') }
expect(canCancel(appointment, clock)).toBe(true)
```

Use global fake time for UI timers and framework schedulers; use an explicit clock for core business rules when possible.

## Mocking browser APIs

```ts
const writeText = vi.fn().mockResolvedValue(undefined)
vi.stubGlobal('navigator', {
  ...navigator,
  clipboard: { writeText },
})
```

Some browser APIs have non-configurable properties. Use an adapter such as `ClipboardPort` when direct replacement becomes brittle.

## Signs of over-mocking

- The test setup is longer than the behavior.
- Refactoring internal calls breaks many tests while behavior stays correct.
- Every dependency returns the exact value required by the implementation.
- The component's children, router, state, API client, and formatter are all mocked.
- A passing suite cannot detect broken wiring.

## Exercise

Write three versions of an autosave test: injected scheduler, Vitest fake timers, and Playwright real browser time. Compare speed, realism, setup cost, and failure diagnosis.
