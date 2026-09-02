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

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

គោលដៅ test គឺ confidence មិនមែន coverage number ប៉ុណ្ណោះទេ។ ប្រើ unit test សម្រាប់ pure rule, component test សម្រាប់ UI behavior, integration test សម្រាប់ Angular parts ធ្វើការជាមួយគ្នា និង E2E តិចៗសម្រាប់ critical journey។

រក element តាម role/name ដែល user និង screen reader យល់។ កុំ test private field ឬ call handler ដោយផ្ទាល់ព្រោះ test អាច pass ខណៈ UI ពិតខូច។ Debug ត្រូវចាប់ផ្តើមដោយ reproduce និង evidence មិនមែនកែ code ដោយស្មាន។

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

## Completion evidence

Create a documented test strategy and a suite that covers one feature from pure rules through one critical E2E journey.

