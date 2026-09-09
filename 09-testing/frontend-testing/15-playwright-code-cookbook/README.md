# Stage 15 — Playwright Code Cookbook

This folder is a code-first Playwright course. Read the files in order, copy the examples into a practice application, and change the routes and accessible names to match that application.

The snippets use `@playwright/test` 1.63+ and TypeScript. They intentionally prefer role/label locators, isolated data, web-first assertions, and observable waits.

## Lessons

| # | Code lesson | Main skill |
|---|---|---|
| 01 | [Install, scripts, and configuration](./01-install-and-config.md) | Create a production-ready Playwright setup |
| 02 | [Test anatomy and hooks](./02-test-anatomy-and-hooks.md) | Structure suites, hooks, steps, tags, and annotations |
| 03 | [Locators](./03-locators.md) | Find elements through resilient user-facing contracts |
| 04 | [Assertions and waiting](./04-assertions-and-waiting.md) | Synchronize with observable browser state |
| 05 | [Forms and keyboard](./05-forms-and-keyboard.md) | Test input, validation, focus, and keyboard behavior |
| 06 | [Navigation, tabs, dialogs, and frames](./06-navigation-tabs-dialogs-frames.md) | Control multi-page browser behavior |
| 07 | [Network mocking](./07-network-mocking.md) | Fulfill, abort, modify, and inspect HTTP requests |
| 08 | [API testing](./08-api-testing.md) | Seed data and test APIs with `request` |
| 09 | [Authentication](./09-authentication.md) | Save and reuse secure authenticated state |
| 10 | [Custom fixtures](./10-custom-fixtures.md) | Create reusable typed test capabilities |
| 11 | [Parallel-safe test data](./11-parallel-safe-test-data.md) | Keep workers, retries, and cleanup independent |
| 12 | [Page objects](./12-page-objects.md) | Extract domain-oriented page APIs without hiding intent |
| 13 | [Uploads and downloads](./13-uploads-and-downloads.md) | Test browser file flows safely |
| 14 | [Visual, mobile, permissions, and location](./14-visual-mobile-permissions.md) | Cover browser/device-specific behavior |
| 15 | [Debugging, traces, and CI](./15-debugging-traces-and-ci.md) | Diagnose failures and operate the suite in CI |

## Complete source templates

- [`playwright.config.example.ts`](./examples/playwright.config.example.ts)
- [`fixtures.example.ts`](./examples/fixtures.example.ts)
- [`task-page.example.ts`](./examples/task-page.example.ts)
- [`complete-task-flow.spec.ts`](./examples/complete-task-flow.spec.ts)
- [`auth.setup.example.ts`](./examples/auth.setup.example.ts)

These templates are instructional. Routes such as `/api/test-support/tasks` must be adapted to your application and must never be exposed as unprotected production reset endpoints.

## How to practise

1. Run only Chromium while developing.
2. Type each example instead of only reading it.
3. deliberately break the app and inspect the failure message;
4. remove every fixed timeout;
5. run the test 20 times and then with multiple workers;
6. run all supported browsers before completing the lesson.

```bash
pnpm exec playwright test --project=chromium
pnpm exec playwright test --repeat-each=20
pnpm exec playwright test --workers=4
pnpm exec playwright test
```

## Code review checklist

- [ ] The test protects a named product risk.
- [ ] Locators use role, label, text, or an explicit test ID contract.
- [ ] Assertions are web-first where the page can change asynchronously.
- [ ] No `waitForTimeout` or unexplained timeout increase exists.
- [ ] The test creates and cleans its own data.
- [ ] It can run alone, in parallel, and after a retry.
- [ ] Authentication files, traces, and secrets are not committed.
- [ ] Page objects expose domain behavior rather than CSS structure.
- [ ] A failure leaves enough trace/network/server evidence to diagnose.

## Review

- Last reviewed: 2026-09-09
- Confidence: learning
