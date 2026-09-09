# Stage 01 — Designing Valuable Tests

## Goal

Convert requirements into small tests that fail for meaningful reasons.

## Start from behavior

Weak requirement:

> Test the booking component.

Testable behavior:

> Given an available 30-minute slot and an authenticated patient, when the patient confirms it, the UI shows the confirmed appointment in the clinic timezone and prevents a second submission.

Split this behavior by risk:

| Risk | Best first test |
|---|---|
| Duration/end-time calculation | Unit |
| Button becomes disabled while submitting | Component |
| DTO maps UTC instant and clinic timezone correctly | Integration/contract |
| The complete booking is persisted and visible | E2E |

## Arrange, Act, Assert

```ts
it('rejects an end time before the start time', () => {
  // Arrange
  const start = new Date('2026-09-09T10:00:00Z')
  const end = new Date('2026-09-09T09:30:00Z')

  // Act
  const result = validateRange({ start, end })

  // Assert
  expect(result).toEqual({ ok: false, reason: 'END_BEFORE_START' })
})
```

Comments are optional when the sections are already obvious. One important action per test keeps failures easy to interpret.

## Given–When–Then for product language

Use Given–When–Then when discussing scenarios with product owners and testers:

```gherkin
Given the consultation slot has already been booked
When another patient confirms the stale slot
Then the page explains that the slot is no longer available
And the page offers refreshed slots
```

Do not mechanically copy every Gherkin line into an E2E test. Put each rule at the cheapest level that proves it, and retain one journey-level test for the important flow.

## Boundary-value design

For `min <= value <= max`, useful cases are:

- `min - 1`, `min`, `min + 1`;
- a normal middle value;
- `max - 1`, `max`, `max + 1`;
- empty, missing, malformed, and unexpected type at external boundaries.

Do not test every possible value. Test equivalence classes and boundaries.

## Good test names

Name the behavior and condition:

```ts
it('keeps the newer search result when an older request finishes last', ...)
it('shows a conflict message when the selected slot was already booked', ...)
it('restores focus to the opener after the dialog closes', ...)
```

Avoid names such as `works`, `test submit`, or names that repeat a method name without an outcome.

## Assert observable outcomes

Prefer:

- visible text, roles, focus, disabled state, URL, stored data, and outbound request;
- returned values and public errors from pure modules;
- events/messages that are part of a public component contract.

Avoid:

- private fields and methods;
- framework instance internals;
- CSS implementation classes unless styling itself is the contract;
- exact call order between internal helpers;
- enormous snapshots that reviewers cannot understand.

## Test independence

A reliable test:

- creates or resets its own state;
- does not depend on execution order;
- can run alone, repeatedly, and in parallel;
- uses a deterministic clock and random seed when relevant;
- cleans global mocks, storage, subscriptions, and handlers.

## Exercise

Rewrite these as behavioral names and choose a level:

1. `test handleSubmit`
2. `test status class`
3. `test appointment service`
4. `test login page`

Then list the one product risk each test protects. If you cannot name the risk, reconsider whether the test is valuable.
