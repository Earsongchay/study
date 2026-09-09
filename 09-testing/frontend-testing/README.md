# Frontend Testing: Vitest, Playwright, Unit, Integration, and E2E

This course teaches how to build confidence in frontend applications without creating a slow, fragile test suite. It is framework-neutral at the strategy level and uses TypeScript + React for most runnable examples. Angular, Next.js, and Vue notes are included where their behavior differs.

## What you will learn

- choose between unit, component, integration, contract, and E2E tests;
- write tests around user-visible behavior instead of implementation details;
- configure Vitest 5, Testing Library, `user-event`, `jest-dom`, and MSW;
- test pure functions, React components, hooks, async states, and HTTP boundaries;
- use spies, module mocks, fake timers, factories, and deterministic test data safely;
- configure Playwright projects, browsers, web servers, traces, screenshots, and reports;
- test critical journeys, authentication, API behavior, permissions, and accessibility;
- prevent flaky tests and design a practical CI strategy;
- apply the ideas to React, Next.js, Angular, Vue, and a pnpm monorepo.

## Mental model

```mermaid
flowchart TD
    R["Product risk"] --> U["Unit: one rule"]
    R --> C["Component: rendered behavior"]
    R --> I["Integration: boundaries together"]
    R --> E["E2E: critical journey"]
    U --> F["Fast and precise"]
    C --> F
    I --> B["Broader confidence"]
    E --> B
```

Vitest and Playwright do different jobs:

| Question | Vitest | Playwright |
|---|---|---|
| Runs mostly where? | Node, DOM simulator, or Vitest Browser Mode | Real browser process |
| Best for | Units, components, modules, integration boundaries | Complete user journeys and browser behavior |
| Starts the full app? | Usually no | Usually yes |
| Main strength | Fast feedback and precise failures | High confidence across real app boundaries |
| Typical quantity | Many | Small, high-value set |

## Curriculum

| Stage | Lesson | Outcome |
|---|---|---|
| 00 | [Testing mental model](./00-testing-mental-model/README.md) | Understand test levels, confidence, cost, and risk |
| 01 | [Designing valuable tests](./01-designing-valuable-tests/README.md) | Turn requirements and risks into observable tests |
| 02 | [Vitest setup and workflow](./02-vitest-setup-and-workflow/README.md) | Configure and run a modern TypeScript test suite |
| 03 | [Unit testing fundamentals](./03-unit-testing-fundamentals/README.md) | Test pure rules, errors, boundaries, and tables |
| 04 | [Component testing](./04-component-testing/README.md) | Test accessible rendered behavior with Testing Library |
| 05 | [Async and API testing](./05-async-and-api-testing/README.md) | Test loading, success, empty, error, and race states with MSW |
| 06 | [Mocks, spies, and time](./06-mocks-spies-and-time/README.md) | Replace only true boundaries and keep tests isolated |
| 07 | [Integration and contract tests](./07-integration-and-contract-tests/README.md) | Test routers, providers, forms, stores, and API contracts together |
| 08 | [Playwright setup](./08-playwright-setup/README.md) | Run reliable tests across real browsers |
| 09 | [Writing E2E journeys](./09-writing-e2e-journeys/README.md) | Model critical workflows with resilient locators |
| 10 | [Auth, data, and network](./10-auth-data-and-network/README.md) | Isolate users and data while testing authenticated behavior |
| 11 | [Flakiness and debugging](./11-flakiness-and-debugging/README.md) | Diagnose failures with traces and observable waits |
| 12 | [Coverage, CI, and scale](./12-coverage-ci-and-scale/README.md) | Build a fast PR pipeline and a broader release suite |
| 13 | [Framework and monorepo recipes](./13-framework-and-monorepo-recipes/README.md) | Adapt the strategy to React, Next.js, Angular, Vue, and pnpm |
| 14 | [Capstone and interview prep](./14-capstone-and-interview-prep/README.md) | Build and defend a production testing strategy |
| 15 | [Playwright code cookbook](./15-playwright-code-cookbook/README.md) | Learn Playwright through progressive, copyable code examples |

## Runnable code

[`examples/react-task-app`](./examples/react-task-app/README.md) is a small React application containing:

- domain unit tests;
- component tests using accessible queries and real user interactions;
- HTTP integration tests using MSW;
- Playwright E2E tests in Chromium, Firefox, and WebKit;
- deterministic storage reset and CI configuration.

## Recommended pace

- Complete stages 00–03 first; they shape every later test.
- Complete stages 04–07 while adding tests to a real feature.
- Complete stages 08–12 while automating one critical journey.
- Finish with the capstone and explain every testing decision aloud.

At 60–90 minutes per day, this is roughly a three-week course.

## Rules to remember

1. Test observable behavior, not private state or private methods.
2. Put a test at the lowest level that can prove the risk.
3. Use roles, labels, and visible names before `data-testid`.
4. Mock controlled boundaries, not the code whose collaboration you need to prove.
5. Never synchronize with fixed sleeps.
6. Every test owns its data and can run alone or in parallel.
7. Coverage finds unexecuted code; it does not prove correctness.
8. A flaky test is a defect in the test, app, environment, or observability.

## Current baseline

- Node.js 22.12+
- Vitest 5+
- Vite 6.4+
- TypeScript with strict mode
- Testing Library + `user-event` + `jest-dom`
- MSW for request-level mocks
- Playwright Test for E2E
- pnpm commands in examples

Check official release notes before copying version numbers into a production repository.

## References

- [Vitest guide](https://vitest.dev/guide/)
- [Vitest Browser Mode](https://vitest.dev/guide/browser/)
- [Playwright documentation](https://playwright.dev/docs/intro)
- [Playwright best practices](https://playwright.dev/docs/best-practices)
- [Testing Library query priority](https://testing-library.com/docs/queries/about/)
- [Mock Service Worker documentation](https://mswjs.io/docs/)

## Review

- Last reviewed: 2026-09-09
- Confidence: learning
