# Stage 03 — Unit Testing Fundamentals

## Goal

Write small deterministic tests for domain rules, transformations, error paths, and boundary values.

## A useful unit

A unit is a behavior that can be tested through a stable public interface. It may contain several private helper functions. Do not split a coherent behavior merely to claim each function is isolated.

```ts
export type Task = Readonly<{
  id: string
  title: string
  completed: boolean
}>

export function createTask(title: string, id: string): Task {
  const normalized = title.trim()
  if (!normalized) throw new Error('TASK_TITLE_REQUIRED')
  if (normalized.length > 80) throw new Error('TASK_TITLE_TOO_LONG')
  return { id, title: normalized, completed: false }
}
```

```ts
import { describe, expect, it } from 'vitest'
import { createTask } from './task'

describe('createTask', () => {
  it('trims the title and creates an incomplete task', () => {
    expect(createTask('  Learn Vitest  ', 'task-1')).toEqual({
      id: 'task-1',
      title: 'Learn Vitest',
      completed: false,
    })
  })

  it.each(['', ' ', '\n'])('rejects blank title %#', title => {
    expect(() => createTask(title, 'task-1')).toThrow('TASK_TITLE_REQUIRED')
  })

  it('accepts exactly 80 characters', () => {
    expect(createTask('a'.repeat(80), 'task-1').title).toHaveLength(80)
  })

  it('rejects 81 characters', () => {
    expect(() => createTask('a'.repeat(81), 'task-1'))
      .toThrow('TASK_TITLE_TOO_LONG')
  })
})
```

## Matcher choice

- `toBe` — primitive value or exact object identity;
- `toEqual` — recursively equal structure;
- `toStrictEqual` — structure including undefined keys and prototypes;
- `toMatchObject` — relevant subset of a larger value;
- `toThrow` / `rejects` — expected error behavior;
- `toHaveBeenCalledWith` — observable collaborator call at a true boundary.

Assert the strongest meaningful contract, but not irrelevant representation details.

## Async units

```ts
it('returns a typed not-found result', async () => {
  const repository = { find: vi.fn().mockResolvedValue(null) }
  const result = await loadTask('missing', repository)

  expect(result).toEqual({ ok: false, reason: 'NOT_FOUND' })
})
```

Always `await` promises and async assertions:

```ts
await expect(loadTask('missing', repository))
  .resolves.toEqual({ ok: false, reason: 'NOT_FOUND' })
```

Forgetting `await` can allow the test to finish before the assertion executes.

## Dependency injection without a framework

```ts
type Clock = { now(): Date }

export function isExpired(expiresAt: Date, clock: Clock) {
  return expiresAt.getTime() <= clock.now().getTime()
}

it('expires at the exact boundary', () => {
  const clock = { now: () => new Date('2026-09-09T10:00:00Z') }
  expect(isExpired(new Date('2026-09-09T10:00:00Z'), clock)).toBe(true)
})
```

Passing a clock is often clearer than replacing global time.

## Property and table thinking

Table tests remove duplication when one rule has many inputs:

```ts
it.each([
  { value: 0, expected: false },
  { value: 1, expected: true },
  { value: 99, expected: true },
  { value: 100, expected: false },
])('validates $value', ({ value, expected }) => {
  expect(isValidPercentage(value)).toBe(expected)
})
```

Property-based testing is useful when invariants matter more than chosen examples, such as “parse(format(x)) preserves every valid value.”

## Common mistakes

- Testing TypeScript itself, such as whether an enum contains a declared member.
- Repeating the production algorithm inside the expected value.
- Mocking every helper so the real rule never runs.
- Generating random data without a reproducible seed.
- Asserting only the happy path.
- Catching an error in the test and forgetting to fail if no error is thrown.

## Exercise

Implement and test `calculateAppointmentEnd(start, durationMinutes)`. Cover invalid duration, daylight-saving-independent UTC arithmetic, input immutability, and the exact minimum/maximum supported durations.
