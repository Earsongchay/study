# React Task App — Runnable Testing Example

This deliberately small application demonstrates test boundaries rather than visual design.

## Requirements

- Node.js 22.12+
- pnpm

## Run

```bash
pnpm install
pnpm dev
```

## Test

```bash
pnpm test              # Vitest watch mode
pnpm test:run          # unit, component, and API integration once
pnpm test:coverage
pnpm test:e2e          # production build + Playwright webServer
pnpm test:e2e:ui
```

Install Playwright browsers once:

```bash
pnpm exec playwright install
```

## Test map

| File | Level | Proves |
|---|---|---|
| `src/domain/task.test.ts` | Unit | Domain validation and immutable state changes |
| `src/components/task-form.test.tsx` | Component | Accessible validation and submission behavior |
| `src/api/tasks-api.test.ts` | Integration | Real fetch/request/response behavior intercepted by MSW |
| `e2e/tasks.spec.ts` | E2E | Create, persist after reload, complete, filter, and delete journey |

The app stores tasks in `localStorage`; the API module is independent and exists to demonstrate MSW without needing a backend. A production app would connect the UI to that module and keep E2E coverage against a real test backend for critical persistence rules.
