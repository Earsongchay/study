# Stage 13 — Framework and Monorepo Recipes

## Goal

Apply the same testing principles while respecting framework-specific rendering and runtime boundaries.

## React + Vite

- Vitest shares Vite transforms and aliases.
- Use React Testing Library for components.
- Use jsdom for fast behavior and Browser Mode/Playwright for real-browser risks.
- Wrap stable providers in `renderApp`; make scenario state explicit.
- Test hooks through a component or `renderHook` only when the hook has a meaningful public contract.

## Next.js

Distinguish boundaries:

- pure server/client utilities → Vitest in Node;
- client components → Testing Library;
- server components and framework routing/caching → integration/E2E, depending on support;
- middleware, redirects, cookies, server actions, streaming, and hydration → real Next.js runtime;
- complete SSR/navigation/auth flow → Playwright against `next build && next start`.

Mocking `next/navigation` can isolate a component, but it cannot prove that routes, layouts, middleware, or history work together.

## Angular

- Angular's modern unit setup uses Vitest through its build tooling.
- Test components through TestBed and DOM behavior.
- Use `HttpTestingController` for precise HTTP-unit boundaries.
- Use Playwright for router, browser, auth, SSR/hydration, and complete user journeys.
- Do not call private component methods or mutate signals solely to bypass the UI.

```ts
it('submits valid form data', async () => {
  const fixture = TestBed.createComponent(ProfileForm)
  fixture.detectChanges()

  const email = fixture.nativeElement.querySelector('[name="email"]')
  email.value = 'person@example.com'
  email.dispatchEvent(new Event('input'))
  fixture.detectChanges()

  fixture.nativeElement.querySelector('button[type="submit"]').click()
  expect(saveSpy).toHaveBeenCalledWith({ email: 'person@example.com' })
})
```

Use accessible Angular Testing Library queries when available; the raw DOM example shows the TestBed boundary, not the preferred selector style.

## Vue

- Use Vitest + Vue Testing Library or Vue Test Utils.
- Prefer public props, emitted events, and rendered behavior.
- Create a new router/pinia instance per test.
- Use Playwright for transitions that depend on real layout/browser timing and full routing.

## Vitest Browser Mode vs Playwright

Vitest Browser Mode is a strong choice when you want Vitest APIs and components rendered in a real browser. Playwright Test is the better default for complete application journeys. Avoid duplicating the same component behavior in jsdom, Browser Mode, and E2E unless each version protects a different browser-specific risk.

## pnpm/Turborepo layout

```text
apps/
├── patient/                 # co-located unit/component tests
├── provider/
└── admin/
packages/
├── api/                     # generated-client contract tests
├── ui/                      # component and accessibility tests
└── e2e/                     # cross-app Playwright projects
```

```json
{
  "scripts": {
    "test": "turbo run test",
    "test:ci": "turbo run test:ci",
    "test:e2e": "pnpm --filter @repo/e2e test",
    "coverage": "turbo run coverage"
  }
}
```

For a healthcare monorepo, good ownership is:

- `_schema/*.test.ts` for schema boundaries;
- pure stores, mappers, and rules at unit level;
- feature forms and state transitions at component/integration level;
- `packages/e2e` for booking, login, permissions, and cross-app journeys.

Do not exclude an entire component directory from coverage merely because E2E exists. Decide whether coverage is distorted, then ensure important component behavior is protected somewhere visible in the test strategy.

## Exercise

Take one feature from React, Next.js, or Angular and make a test map: types/static checks, units, component integration, contract, and E2E. Remove duplicated cases that protect no additional risk.
