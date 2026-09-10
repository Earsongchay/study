# 02 — Plain Classes and Functions

Use normal Vitest tests when Angular rendering and dependency injection are irrelevant.

## Pure function

```ts
export function calculateEnd(start: Date, durationMinutes: number): Date {
  if (!Number.isInteger(durationMinutes) || durationMinutes <= 0) {
    throw new Error('INVALID_DURATION')
  }
  return new Date(start.getTime() + durationMinutes * 60_000)
}
```

```ts
import { describe, expect, it } from 'vitest'
import { calculateEnd } from './calculate-end'

describe('calculateEnd', () => {
  it('adds the duration without mutating the start date', () => {
    const start = new Date('2026-09-10T03:00:00Z')
    const result = calculateEnd(start, 30)

    expect(result.toISOString()).toBe('2026-09-10T03:30:00.000Z')
    expect(start.toISOString()).toBe('2026-09-10T03:00:00.000Z')
  })

  it.each([0, -1, 1.5, Number.NaN])('rejects duration %s', duration => {
    expect(() => calculateEnd(new Date(), duration)).toThrow('INVALID_DURATION')
  })
})
```

## Plain class with injected port

```ts
type Clock = { now(): Date }

export class CancellationPolicy {
  constructor(private readonly clock: Clock) {}

  canCancel(startsAt: Date): boolean {
    return startsAt.getTime() - this.clock.now().getTime() >= 24 * 60 * 60 * 1000
  }
}
```

```ts
it('allows cancellation exactly 24 hours before the appointment', () => {
  const policy = new CancellationPolicy({
    now: () => new Date('2026-09-10T03:00:00Z'),
  })

  expect(policy.canCancel(new Date('2026-09-11T03:00:00Z'))).toBe(true)
})
```

## Async repository rule

```ts
it('returns a typed conflict when the slot is occupied', async () => {
  const repository = {
    isAvailable: vi.fn().mockResolvedValue(false),
  }
  const service = new BookingPolicy(repository)

  await expect(service.check('slot-1')).resolves.toEqual({
    ok: false,
    reason: 'SLOT_UNAVAILABLE',
  })
})
```

## When TestBed is unnecessary

Do not use TestBed merely because a file lives in an Angular application. Pure validators, mappers, reducers, date rules, schema transformations, and normal classes are clearer and faster as plain units.

## Common mistake

Avoid testing a private helper directly. Test it through the public behavior; otherwise harmless refactoring breaks the suite.
