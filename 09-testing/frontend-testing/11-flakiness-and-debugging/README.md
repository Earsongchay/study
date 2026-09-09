# Stage 11 — Flakiness and Debugging

## Goal

Find the actual synchronization, isolation, environment, or product defect behind inconsistent results.

## Why tests flake

| Category | Example | Better fix |
|---|---|---|
| Timing | Fixed sleep finishes before request | Wait for visible/business condition |
| Selector | CSS path changes | Role/name or explicit test contract |
| Shared data | Parallel test deletes same record | Per-test/worker data |
| Order dependency | Test B needs Test A | Build state in each test |
| Time/randomness | Midnight or random ID collision | Controlled clock/seed |
| Environment | CI has fewer resources | Stable server readiness and realistic timeout |
| Product race | Old request overwrites new | Fix cancellation/version logic and regress it |

Retries are diagnostic protection, not the fix. A retry can reduce pipeline noise while the team investigates, but it must not permanently hide instability.

## Debug with evidence

```mermaid
flowchart LR
    A["Reproduce"] --> B["Classify"]
    B --> C["Inspect trace"]
    C --> D["Form one hypothesis"]
    D --> E["Change one variable"]
    E --> F["Verify repeatedly"]
```

For Playwright:

```bash
pnpm exec playwright test e2e/tasks.spec.ts --repeat-each=20
pnpm exec playwright test --debug
pnpm exec playwright show-trace test-results/.../trace.zip
```

Inspect:

- action log and locator resolution;
- DOM snapshots before and after the action;
- console and page errors;
- request/response status, payload, and timing;
- screenshot/video;
- server logs connected by test/run correlation ID.

## Locator strictness is useful

If `getByRole('button', { name: 'Save' })` matches two buttons, Playwright fails instead of guessing. Improve the product's accessible names or narrow by a meaningful container:

```ts
const dialog = page.getByRole('dialog', { name: 'Edit task' })
await dialog.getByRole('button', { name: 'Save' }).click()
```

## Avoid `networkidle` as a universal readiness signal

Modern apps can poll, stream, load analytics, or keep sockets open. Prefer a product signal: heading visible, button enabled, skeleton removed, specific response finished, or URL changed.

## Vitest debugging

```bash
pnpm exec vitest run src/task.test.ts --reporter=verbose
node --inspect-brk ./node_modules/vitest/vitest.mjs run src/task.test.ts
```

When async component tests fail, inspect the rendered DOM with `screen.debug()`, confirm promises are awaited, ensure MSW handlers reset, and find global state leaking between tests.

## Quarantine policy

If a flaky test blocks delivery and cannot be fixed immediately:

1. link an owner and issue;
2. keep it running in a non-blocking quarantine job;
3. record failure rate and artifacts;
4. set a short deadline;
5. fix or remove it.

Do not silently use `.skip` and forget the protected behavior.

## Exercise

Take a test containing `waitForTimeout(3000)`, a CSS selector, one shared account, and a retry count of five. Rewrite it, then document how each change removes a specific source of nondeterminism.
