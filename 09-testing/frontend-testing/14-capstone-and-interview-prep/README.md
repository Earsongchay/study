# Stage 14 — Capstone and Interview Preparation

## Goal

Design, implement, debug, and defend a production-ready frontend testing strategy.

## Capstone

Build a small task or appointment application with:

- list, create, update, delete, filtering, and validation;
- loading, empty, success, error, unauthorized, and conflict states;
- client-side routing and persisted data;
- at least one race condition or time-dependent rule;
- accessible keyboard behavior;
- CI artifacts for failures.

Required tests:

1. table-driven unit tests for domain boundaries;
2. component tests for form behavior and accessible states;
3. MSW integration tests for each meaningful API outcome;
4. a router/state integration test;
5. Playwright journeys for one success and one recovery path;
6. authentication/data isolation if authentication exists;
7. Chromium PR smoke and multi-browser scheduled suite;
8. one deliberately introduced failure debugged from a trace;
9. a short test strategy explaining omissions and trade-offs.

## Definition of done

- Every test passes alone, repeatedly, and in parallel.
- No fixed sleeps exist.
- Locators use roles, labels, or explicit stable contracts.
- Test data is deterministic and isolated.
- Failed E2E runs retain trace/report artifacts.
- Coverage exclusions are documented.
- The README distinguishes what each level proves.
- The team can run a focused test locally in one command.

## Production scenarios

### Scenario 1: Timezone defect

A doctor works at clinics in Paris and Phnom Penh. An old appointment must remain displayed using the appointment's saved timezone/location snapshot even after the doctor changes clinic.

Explain the pure unit tests for instant/timezone mapping, schema tests for required snapshots, component tests for labels, and one E2E journey that changes a doctor's later location without changing the old appointment.

### Scenario 2: Stale booking slot

Two patients select the same slot. The backend accepts only the first. Explain why frontend validation cannot guarantee availability, how to test `409 Conflict`, and which real-backend integration test proves database concurrency.

### Scenario 3: Flaky calendar

Calendar E2E tests fail only around midnight in CI. Diagnose locale, UTC/system timezone, current date, data seeding, and viewport before increasing any timeout.

## Interview questions

1. What is the difference between Vitest, Testing Library, and Playwright?
2. When should a frontend rule be unit-tested rather than E2E-tested?
3. What does jsdom fail to prove?
4. Why are role-based queries more resilient than CSS selectors?
5. Explain `getBy`, `queryBy`, and `findBy`.
6. When is `data-testid` appropriate?
7. Why can module mocking hide integration defects?
8. How does MSW differ from mocking an API-client function?
9. How do you test an async race without sleeping?
10. What is the difference between clearing, resetting, and restoring a mock?
11. Why should Playwright tests not share data?
12. What does Playwright auto-wait for, and why are web-first assertions important?
13. How would you test login without logging in through the UI before every test?
14. How do retries help, and how can they hide defects?
15. What does 90% branch coverage tell you—and not tell you?
16. How would you split tests across PR, main, nightly, and release pipelines?
17. When would you use Vitest Browser Mode?
18. How do you test Next.js server behavior that a client-component test cannot cover?
19. How do you diagnose a test that fails only in CI?
20. How do you decide whether to delete a brittle test?

## Senior-level answer pattern

For each answer:

1. name the product risk;
2. state what the proposed test actually proves;
3. state what it does not prove;
4. compare feedback speed, realism, isolation, and maintenance;
5. give a concrete example;
6. explain failure diagnosis and CI placement.

## Final challenge

Review an existing suite and produce a one-page plan containing critical journeys and owners, duplicated tests to rewrite, missing coverage, top flaky tests, target PR feedback time, and a 30/60/90-day improvement plan.

The goal is not the largest suite. The goal is fast, trustworthy evidence about important behavior.
