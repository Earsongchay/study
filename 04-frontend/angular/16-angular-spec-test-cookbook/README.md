# Stage 16 — Angular `.spec.ts` Test Code Cookbook

This is a code-first Angular 22 testing course. It focuses on modern standalone Angular, signals, functional providers, Vitest, jsdom, TestBed, router/HTTP harnesses, and behavior-driven DOM assertions.

## Baseline

- Angular 22.1+
- standalone components
- Vitest through `@angular/build:unit-test`
- jsdom for fast unit/component tests
- strict TypeScript
- optional `@vitest/browser-playwright` for real-browser component tests

New Angular CLI projects already include Vitest and jsdom. Run tests with:

```bash
ng test
ng test --no-watch --coverage
ng test --browsers=chromiumHeadless
```

## Lessons

| # | Code lesson | Main skill |
|---|---|---|
| 01 | [Setup and commands](./01-setup-and-commands.md) | Configure Angular CLI, Vitest, setup files, and providers |
| 02 | [Plain classes and functions](./02-plain-classes-and-functions.md) | Test domain logic without TestBed |
| 03 | [Services and dependency injection](./03-services-and-dependency-injection.md) | Test injected services, tokens, and overrides |
| 04 | [Standalone components](./04-standalone-components.md) | Render components and assert DOM behavior |
| 05 | [Signal inputs, models, and outputs](./05-signal-inputs-models-outputs.md) | Test modern component contracts |
| 06 | [User interaction and accessibility](./06-user-interaction-and-accessibility.md) | Test events, focus, roles, and keyboard behavior |
| 07 | [Reactive forms](./07-reactive-forms.md) | Test validation, submission, pending, and server errors |
| 08 | [HTTP clients](./08-http-client-testing.md) | Verify requests and control responses |
| 09 | [Routing, guards, and resolvers](./09-routing-guards-resolvers.md) | Test real route configuration and navigation |
| 10 | [Directives and pipes](./10-directives-and-pipes.md) | Test reusable template behavior |
| 11 | [RxJS and async behavior](./11-rxjs-and-async.md) | Test streams, cancellation, timers, and cleanup |
| 12 | [Interceptors, errors, and global state](./12-interceptors-errors-state.md) | Test functional interceptors and state boundaries |
| 13 | [Host components, content, and view children](./13-host-content-view-children.md) | Test parent-child contracts and projection |
| 14 | [Defer blocks and component harnesses](./14-defer-blocks-and-harnesses.md) | Test deferred UI and stable reusable controls |
| 15 | [Mocks, debugging, coverage, and CI](./15-mocks-debugging-coverage-ci.md) | Keep the suite trustworthy and production-ready |

## Complete templates

- [`task.service.spec.example.ts`](./examples/task.service.spec.example.ts)
- [`task-form.component.spec.example.ts`](./examples/task-form.component.spec.example.ts)
- [`task-api.service.spec.example.ts`](./examples/task-api.service.spec.example.ts)
- [`app.routes.spec.example.ts`](./examples/app.routes.spec.example.ts)
- [`auth.interceptor.spec.example.ts`](./examples/auth.interceptor.spec.example.ts)

The TypeScript files are templates: copy them beside the matching production file and adjust imports and selectors.

## Test decision rule

```mermaid
flowchart TD
    R["Behavior or risk"] --> P{"Needs Angular rendering or DI?"}
    P -- No --> U["Plain Vitest unit"]
    P -- Yes --> B{"Needs a real browser?"}
    B -- No --> T["TestBed + jsdom"]
    B -- Yes --> V["Vitest Browser Mode or Playwright E2E"]
```

Wrong vs. right for the same async render:

```ts
// WRONG: asserts before the async update has flushed
it('shows the loaded title (wrong)', () => {
  fixture.detectChanges();
  const title = fixture.nativeElement.querySelector('h1');
  expect(title.textContent).toBe('Task list'); // still "Loading..."
});

// RIGHT: wait for stability before asserting
it('shows the loaded title (right)', async () => {
  fixture.detectChanges();
  await fixture.whenStable();
  const title = fixture.nativeElement.querySelector('h1');
  expect(title.textContent).toBe('Task list');
});
```

This demonstrates Rule 6 (`await fixture.whenStable()` for async rendering) — the component still needs TestBed/jsdom per the decision rule, but the wrong version skips waiting for the pending update to resolve, so it asserts against stale DOM.

## Rules

1. Do not use TestBed for a pure function or plain class.
2. Test a component's class and template together when UI behavior matters.
3. Interact through the DOM instead of calling private handlers.
4. Set inputs through `fixture.componentRef.setInput`.
5. Configure TestBed before calling `createComponent`; creation freezes its configuration.
6. Use `await fixture.whenStable()` for initial/async rendering when necessary.
7. Use `HttpTestingController` and `RouterTestingHarness` for their real boundaries.
8. Restore Vitest spies and verify outstanding HTTP requests.
9. Avoid fixed sleeps and giant snapshots.
10. Keep one E2E test for critical integration that unit specs cannot prove.

## References

- [Angular testing overview](https://angular.dev/guide/testing)
- [Component testing](https://angular.dev/guide/testing/components-basics)
- [Service testing](https://angular.dev/guide/testing/services)
- [HTTP testing](https://angular.dev/guide/http/testing)
- [Router testing](https://angular.dev/guide/routing/testing)
- [Testing utilities](https://angular.dev/guide/testing/utility-apis)

## Check yourself

<details>
<summary>Q1: According to the rules, when should you avoid using TestBed?</summary>

When testing a pure function or a plain class — those don't need Angular rendering or DI, so a plain Vitest unit test is enough (see the test decision rule: TestBed/jsdom is only for behavior that needs Angular rendering or DI).

</details>

<details>
<summary>Q2: Why must TestBed be fully configured before calling `createComponent`?</summary>

Creating the component freezes its TestBed configuration — any providers, imports, or overrides you still need must be set up before that call, because changes after `createComponent` won't take effect.

</details>

<details>
<summary>Q3: What is the recommended way to set a component's input in a test, and what should you avoid doing instead?</summary>

Set inputs through `fixture.componentRef.setInput`, and interact through the DOM rather than calling private handlers directly — this keeps the test exercising the component the way a real consumer would.

</details>

<details>
<summary>Q4: Per the test decision rule, when do you reach for Vitest Browser Mode or Playwright E2E instead of TestBed + jsdom?</summary>

When the behavior needs Angular rendering or DI AND it specifically needs a real browser (e.g., real layout, real browser APIs, or true end-to-end integration) — jsdom is insufficient in that case.

</details>

## Review again

Before rereading this stage, explain its core idea out loud in your own words and note exactly where you stall — that gap is what to restudy. Then answer the Check Yourself questions from memory. Revisit this stage again in 1 day, 1 week, and 1 month.

## Review

- Last reviewed: 2026-09-10
- Confidence: learning
