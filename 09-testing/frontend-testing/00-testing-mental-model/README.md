# Stage 00 — Testing Mental Model

## Goal

Understand what a frontend test proves, what it cannot prove, and how to choose the cheapest trustworthy level.

## The core idea

A test is an executable claim:

> Given a known starting state, when an observable action happens, the user or another system observes an expected result.

The test does not prove the entire application is correct. It reduces uncertainty about a specific risk.

## Test levels

| Level | Scope | Example | Strength | Main weakness |
|---|---|---|---|---|
| Static | Types and lint rules | A status cannot be an arbitrary string | Cheapest feedback | Cannot verify runtime behavior |
| Unit | One pure rule/module | Price formatter, validation, reducer | Very fast, precise | Misses wiring problems |
| Component | Rendered UI in isolation | Form disables Submit and shows errors | Good UI feedback | Simulated DOM may differ from browser |
| Integration | Several real parts together | Component + router + store + mocked HTTP | Finds boundary defects | More setup and slower |
| Contract | Consumer/provider compatibility | API response matches generated schema | Prevents interface drift | Does not prove whole workflow |
| E2E | Deployed/running application | User logs in and books appointment | Highest journey confidence | Slowest and hardest to isolate |
| Visual | Rendered pixels | Calendar layout at mobile width | Finds styling regressions | Baselines require review |

## Testing pyramid, trophy, or honeycomb?

These shapes are advice, not laws. Frontend applications often gain more value from component/integration tests than thousands of tiny implementation-level units.

```mermaid
flowchart BT
    U["Many focused unit tests"] --> C["Component and integration tests"]
    C --> E["Few critical E2E tests"]
    S["Types, lint, schemas"] --> U
```

Choose using risk:

- complex pricing rule → unit test;
- conditional form and accessibility → component test;
- router + permission provider → integration test;
- login → search → checkout → E2E test;
- responsive layout regression → visual test.

## What Vitest and Playwright are

Vitest is a test runner and assertion/mocking toolkit designed around Vite. It can run pure TypeScript tests, tests in DOM simulators such as jsdom, and component tests in real browsers through Browser Mode.

Playwright Test launches and controls real Chromium, Firefox, or WebKit browsers. It adds fixtures, isolated browser contexts, auto-waiting locators, parallel workers, retries, tracing, screenshots, video, and reports.

Testing Library is not a runner. It supplies rendering and query helpers that encourage tests to interact with the DOM like a user.

## The confidence equation

```text
test value ≈ important risk detected × trustworthiness × feedback speed
             ----------------------------------------------------------
                         maintenance cost
```

This is a mental model, not a numeric formula. A slow test that protects payment may be more valuable than 100 fast tests of trivial getters.

## Common mistakes

- Treating unit test as “one function” even when the function depends on ten mocks.
- Calling every frontend test an integration test without naming the boundaries.
- Duplicating the same assertion at every level.
- Using E2E for every validation branch.
- Assuming a DOM simulator proves layout, navigation, downloads, focus, or browser security behavior.
- Chasing a coverage target without identifying product risk.

## Exercise

For each feature, select a primary test level and explain why:

1. Tax calculation with 15 boundary cases.
2. A dialog must trap focus and restore it after closing.
3. A generated API client must reject an invalid response.
4. A patient books an available doctor slot.
5. A dashboard chart must not overlap its legend at 320 px width.

Suggested answers: unit, browser component/E2E, contract, E2E supported by lower tests, visual.

## Interview check

Explain why “more E2E tests means more confidence” is incomplete. Include speed, isolation, diagnosis, browser realism, and business risk in your answer.
