# Stage 09 — Testing and Debugging

## Goal

Protect important behavior with the right test level and debug failures through evidence rather than guessing.

## English explanation

Tests buy confidence, not coverage percentage. Test behavior at the cheapest level that proves the risk:

- pure unit tests for domain rules and transformations;
- component tests for rendered states and interactions;
- integration tests for router, forms, HTTP, and providers working together;
- a small set of end-to-end tests for critical user journeys;
- contract tests for frontend/backend compatibility.

Modern Angular uses Vitest as the primary unit runner. Prefer queries based on accessible roles, names, and visible text. Tests that reach private fields or call event handlers directly can pass while the UI is broken.

Debugging is an experiment: reproduce, reduce, observe, hypothesize, change one variable, verify, and add a regression test.

A test that asserts synchronously right after triggering an async operation — a guard's redirect, a debounced search, a timer-driven state change — observes the state as it was BEFORE that operation resolved, not after, unless the test explicitly advances the clock or flushes pending microtasks first. This is easy to miss because the assertion still runs and still produces a pass/fail result; nothing signals that the check happened too early. The test then either passes for the wrong reason (it accidentally matches the pre-resolution state) or fails in a way that looks like a product bug when it is actually a timing bug in the test itself. Treating "the operation started" and "the operation finished" as two distinct, separately observable moments is the boundary that keeps async tests honest.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

គោលដៅ test គឺ confidence មិនមែន coverage number ប៉ុណ្ណោះទេ។ ប្រើ unit test សម្រាប់ pure rule, component test សម្រាប់ UI behavior, integration test សម្រាប់ Angular parts ធ្វើការជាមួយគ្នា និង E2E តិចៗសម្រាប់ critical journey។

រក element តាម role/name ដែល user និង screen reader យល់។ កុំ test private field ឬ call handler ដោយផ្ទាល់ព្រោះ test អាច pass ខណៈ UI ពិតខូច។ Debug ត្រូវចាប់ផ្តើមដោយ reproduce និង evidence មិនមែនកែ code ដោយស្មាន។

Test ដែល assert ភ្លាមៗបន្ទាប់ពី trigger async operation មួយ (guard redirect, debounced search, timer) នឹងឃើញ state មុន operation នោះ resolve ទៅទៀត មិនមែន state ក្រោយ resolve ទេ លុះត្រាតែ test ខ្លួនឯង advance clock ឬ flush microtask មុន។ រឿងនេះងាយភ្លេចព្រោះ assertion នៅតែ run ហើយនៅតែឲ្យលទ្ធផល pass/fail ដូចធម្មតា គ្មាន signal ណាប្រាប់ថា check បានកើតឡើងលឿនពេក។ លទ្ធផលគឺ test អាច pass ដោយហេតុផលខុស ឬ fail ដូចជា product bug ខណៈវាគ្រាន់តែជា timing bug នៅក្នុង test ខ្លួនឯង។ ចាត់ទុក "operation ចាប់ផ្តើម" និង "operation បញ្ចប់" ជាពីរ moment ផ្សេងគ្នាដាច់ដោយឡែក គឺជា boundary ដែលរក្សា async test ឲ្យត្រឹមត្រូវ។

## Test strategy

```mermaid
flowchart TD
    R["Product risk"] --> U["Pure unit tests"]
    R --> C["Component tests"]
    R --> I["Integration/contract tests"]
    R --> E["Critical E2E journeys"]
    U --> F["Fast feedback"]
    C --> F
    I --> Q["Boundary confidence"]
    E --> Q
```

## Example: component behavior

```ts
describe('TaskList', () => {
  it('marks a task complete through the UI', async () => {
    await TestBed.configureTestingModule({ imports: [TaskList] })
      .compileComponents();

    const fixture = TestBed.createComponent(TaskList);
    fixture.detectChanges();

    const checkbox = fixture.nativeElement.querySelector(
      'input[type="checkbox"]',
    ) as HTMLInputElement;

    checkbox.click();
    fixture.detectChanges();

    expect(checkbox.checked).toBe(true);
    expect(checkbox.closest('li')).toHaveClass('done');
  });
});
```

## Example: HTTP boundary

```ts
it('maps task DTOs', () => {
  const repository = TestBed.inject(HttpTaskRepository);
  const http = TestBed.inject(HttpTestingController);
  let result: readonly Task[] | undefined;

  repository.list().subscribe(value => result = value);

  const request = http.expectOne('/api/v1/tasks');
  expect(request.request.method).toBe('GET');
  request.flush([{ id: '1', title: 'Test', completed_at: null, version: 0 }]);

  expect(result).toEqual([
    { id: '1', title: 'Test', completed: false, version: 0 },
  ]);
});
```

## Code explanation

- The component test triggers the DOM behavior a user would use.
- The HTTP test asserts the outbound contract and mapping at the boundary.
- Neither test depends on private implementation details.
- A real project should use accessible query helpers rather than raw selectors whenever practical.
- When `request.flush([{ id: '1', title: 'Test', completed_at: null, version: 0 }])` runs, `HttpTestingController` resolves the pending request synchronously within the test's own execution, which immediately invokes the `subscribe` call's `next` handler and assigns `result`; that is why the very next line, `expect(result)`, already sees the mapped array instead of `undefined`.
- A newcomer would write the `expect(result)` assertion immediately after `repository.list().subscribe(...)`, before calling `http.expectOne(...).flush(...)` — since nothing has resolved the request yet, `result` would still be `undefined` at that point; flushing before asserting is what makes the `next` callback run at all.

## Debugging workflow

```mermaid
flowchart LR
    A["Reproduce"] --> B["Reduce"]
    B --> C["Observe"]
    C --> D["Hypothesis"]
    D --> E["One change"]
    E --> F["Verify"]
    F --> G["Regression test"]
```

Inspect:

- console errors and source maps;
- network timing, payload, cache, and initiator;
- Angular DevTools component/signal state;
- browser performance and memory profiles;
- accessibility tree and focus order;
- server logs connected by correlation ID.

## Practice: testing the async cases

**Guided:** `authenticatedGuard` (Stage 06) redirects unauthenticated visitors by returning a `UrlTree`. A synchronous call after invoking it inside a `fakeAsync` zone still needs `tick()` before checking any state that depends on an async source such as `session.isAuthenticated()`:

```ts
it('redirects an unauthenticated visitor to sign-in', fakeAsync(() => {
  // same as above, except: no HttpTestingController — the guard's
  // dependency is a signal-backed SessionService, not an HTTP call.
  const session = TestBed.inject(SessionService);
  session.setAuthenticated(false);

  let result: boolean | UrlTree | undefined;
  TestBed.runInInjectionContext(() =>
    result = authenticatedGuard(route, state) as UrlTree,
  );
  tick(); // flush any pending microtask from the guard's async check

  expect((result as UrlTree).toString()).toContain('/sign-in');
}));
```

Without `tick()`, `result` could still reflect the guard's state from before its internal check settled — the assertion would run against a moment that has already passed.

**Cold task — try it before checking the hint:**

<details>
<summary>Try it yourself first, then check the hint</summary>

Write an E2E-style test for a task list that reorders after a search: type into the search box, wait for the list to re-render, then assert the first visible item's text. Prefer `getByRole('listitem')` or a `data-testid` attribute over a CSS class selector like `.task-row`.

Hint: a CSS class is a styling detail the team can rename or restructure at any time without changing behavior, so a class-based selector breaks the moment someone refactors styles — a role or `data-testid` selector only breaks when the actual behavior or structure changes.

</details>

## What developers often miss

1. **100% coverage can test the wrong behavior.** Risk coverage matters more.
2. **Over-mocking creates imaginary integration.** Keep real pure code and mock only controlled boundaries.
3. **Snapshots hide important changes.** Assert meaningful output and behavior.
4. **Timers and async queues cause flaky tests.** Control clocks and await the right stability condition.
5. **Random test data needs a recorded seed.** Otherwise failures cannot be reproduced.
6. **E2E tests need resilient selectors and isolated data.** CSS structure is a poor selector contract.
7. **A fixed `sleep` is not synchronization.** Wait for observable UI/network conditions.
8. **Production-only bugs require production builds and realistic hosting.** Dev mode changes timing and optimization.
9. **Memory leaks need repeated navigation/creation tests.** One render may look fine.
10. **Test failures are product evidence.** Do not simply increase timeouts until green.

## Exercises

- [ ] Unit-test pure validation and mapping rules.
- [ ] Component-test loading, empty, error, and success states.
- [ ] Test router guard redirect and safe return URL.
- [ ] Test a stale-search response cannot replace a newer result.
- [ ] Create one critical E2E flow without fixed sleeps.

## Interview checks

- What should be unit, component, integration, and E2E tested?
- Why is testing a private method brittle?
- How do you debug a flaky async test?
- What causes over-mocking?
- How would you reproduce a production-only performance bug?

## Check yourself

<details>
<summary>Q1: Why can a test that calls a component's private method or event handler directly pass while the real UI is broken?</summary>

Calling internals bypasses the actual rendering, template bindings, and DOM event wiring that a real user interaction depends on, so it can confirm the logic runs without confirming the UI actually exposes or triggers it correctly. Driving the test through the DOM (clicks, queries by role/text) exercises the same path a user would.

</details>

<details>
<summary>Q2: In the debugging workflow, why must exactly one variable change between forming a hypothesis and verifying it?</summary>

Changing multiple things at once means that if the bug disappears (or persists), you cannot tell which change was responsible, so the experiment doesn't actually confirm or refute the hypothesis. One change at a time keeps the result attributable to a specific cause.

</details>

<details>
<summary>Q3: Why is a fixed `sleep`/timeout not real synchronization in an async test?</summary>

A fixed delay is a guess about how long an async operation takes; it makes tests flaky (fails under load or on slower CI) and slow (padding every run with unnecessary wait time) instead of actually waiting for the specific condition the test cares about. Waiting on the observable condition itself (a resolved promise, a rendered element, a flushed request) is deterministic regardless of timing.

</details>

<details>
<summary>Q4: Why can 100% code coverage still miss the risks that matter most to a product?</summary>

Coverage only measures whether a line executed during some test, not whether the test asserted anything meaningful about the behavior or whether the tested paths reflect real product risk. A suite can execute every line while never validating the actual business rules, edge cases, or failure states users would hit.

</details>

## Review again

Before rereading this stage, explain its core idea out loud in your own words and note exactly where you stall — that gap is what to restudy. Then answer the Check Yourself questions from memory. Revisit this stage again in 1 day, 1 week, and 1 month.

## Completion evidence

Create a documented test strategy and a suite that covers one feature from pure rules through one critical E2E journey.

