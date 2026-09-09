# Stage 02 — Vitest Setup and Workflow

## Goal

Configure Vitest for fast TypeScript and React feedback, understand environments, and use the right development commands.

## Install

Current Vitest 5 documentation requires Node.js 22.12+ and Vite 6.4+.

```bash
pnpm add -D vitest @vitest/coverage-v8 jsdom
pnpm add -D @testing-library/react @testing-library/user-event @testing-library/jest-dom
```

For Vue use `@testing-library/vue`; Angular uses its own TestBed and the Angular CLI/Vitest integration.

## Configuration

```ts
// vitest.config.ts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    restoreMocks: true,
    unstubEnvs: true,
    unstubGlobals: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.d.ts', 'src/main.tsx'],
    },
  },
})
```

```ts
// src/test/setup.ts
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => cleanup())
```

Vitest reads Vite configuration by default. A separate `vitest.config.ts` is useful when test-only settings would make the application config noisy.

## Environments

| Environment | Use it for | Important limit |
|---|---|---|
| `node` | Pure logic, services, server modules | No DOM |
| `jsdom` | Fast component and DOM behavior | Not a complete real browser |
| `happy-dom` | Alternative fast DOM simulator | Browser APIs/behavior can differ |
| Browser Mode | Components in a real browser | More setup and slower than jsdom |

Use `// @vitest-environment node` at the top of a test file when one file needs a different environment.

## Scripts

```json
{
  "scripts": {
    "test": "vitest",
    "test:run": "vitest run",
    "test:coverage": "vitest run --coverage",
    "test:ui": "vitest --ui"
  }
}
```

Useful commands:

```bash
pnpm test                         # watch related tests
pnpm test src/domain/task.test.ts # filter by file
pnpm test -t "rejects empty"      # filter by test name
pnpm test:run                     # one deterministic CI-style run
pnpm test:coverage
```

## File layout

Co-location makes ownership clear:

```text
src/features/booking/
├── booking-form.tsx
├── booking-form.test.tsx
├── booking-schema.ts
└── booking-schema.test.ts
```

Put cross-feature test infrastructure in `src/test/`: setup, factories, custom render, and MSW handlers. Do not turn it into a dumping ground for feature-specific fixtures.

## Lifecycle

```ts
beforeAll(() => startExpensiveSharedBoundary())
beforeEach(() => resetPerTestState())
afterEach(() => clearPerTestResources())
afterAll(() => stopSharedBoundary())
```

Prefer factories called inside each test over mutable objects declared at file scope.

## Globals or explicit imports?

Explicit imports make dependencies visible and work well across editors:

```ts
import { describe, expect, it, vi } from 'vitest'
```

`globals: true` is valid, but it requires adding Vitest global types and makes migration/tooling boundaries less obvious.

## What developers often miss

- `vitest` watches by default in interactive development; CI should use `vitest run`.
- A DOM simulator cannot prove layout measurements, real navigation, download behavior, or all accessibility behavior.
- Shared mock state leaks between tests unless restored/reset deliberately.
- Test discovery defaults to `.test.` or `.spec.` in filenames.
- Add `.vitest/`, coverage output, and test artifacts to `.gitignore`.

## Exercise

Configure two Vitest projects: one Node project for domain code and one jsdom project for React components. Explain why this is preferable to running every test in jsdom.
