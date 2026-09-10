# 01 — Setup, Configuration, and Commands

## New project

```bash
ng new angular-testing-lab --standalone --strict
cd angular-testing-lab
ng test
```

Angular 22 CLI uses Vitest and jsdom by default.

## `angular.json`

```json
{
  "projects": {
    "angular-testing-lab": {
      "architect": {
        "test": {
          "builder": "@angular/build:unit-test",
          "options": {
            "setupFiles": ["src/test-setup.ts"],
            "providersFile": "src/test-providers.ts",
            "coverage": false
          }
        }
      }
    }
  }
}
```

The default discovery patterns are `**/*.spec.ts` and `**/*.test.ts`.

## Global setup

```ts
// src/test-setup.ts
import { afterEach, vi } from 'vitest'

afterEach(() => {
  vi.restoreAllMocks()
  vi.useRealTimers()
  localStorage.clear()
  sessionStorage.clear()
})
```

Avoid global state unless nearly every test needs it. Hidden global providers make test dependencies difficult to understand.

## Global providers

```ts
// src/test-providers.ts
import { provideHttpClient } from '@angular/common/http'
import { provideHttpClientTesting } from '@angular/common/http/testing'
import type { EnvironmentProviders, Provider } from '@angular/core'

const providers: Array<Provider | EnvironmentProviders> = [
  provideHttpClient(),
  provideHttpClientTesting(),
]

export default providers
```

When using HTTP testing, register `provideHttpClient()` before `provideHttpClientTesting()` so the testing backend overrides the real backend correctly.

## Commands

```bash
ng test                              # watch mode locally
ng test --no-watch                   # one run
ng test --no-watch --coverage
ng test --include='**/task*.spec.ts'
ng test --exclude='**/*.slow.spec.ts'
ng test --browsers=chromiumHeadless
```

Install a browser provider when real-browser unit/component behavior matters:

```bash
pnpm add -D @vitest/browser-playwright playwright
ng test --browsers=chromiumHeadless
```

## Advanced runner configuration

```bash
ng generate config vitest
```

Point `runnerConfig` to the generated file only when normal Angular CLI options are insufficient. Angular overrides some Vitest settings such as project/test discovery to preserve CLI integration.

## `tsconfig.spec.json`

```json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "./out-tsc/spec",
    "types": ["vitest/globals"]
  },
  "include": ["src/**/*.spec.ts", "src/**/*.d.ts", "src/test-setup.ts", "src/test-providers.ts"]
}
```

## CI

```bash
ng test --no-watch --no-progress --coverage
```

Most CI systems set `CI=true`, which already makes `ng test` a single non-interactive run.
