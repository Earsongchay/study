# 15 — Mocks, Debugging, Coverage, and CI

## Vitest mocks

```ts
const save = vi.fn<[Task], Promise<void>>().mockResolvedValue(undefined)
vi.spyOn(analytics, 'track').mockReturnValue(undefined)
vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }))
vi.setSystemTime(new Date('2026-09-10T03:00:00Z'))
```

Restore global state:

```ts
afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
  vi.useRealTimers()
})
```

## Module mocking

```ts
vi.mock(import('./analytics'), () => ({
  track: vi.fn(),
}))
```

Prefer Angular provider replacement for injectable dependencies. It is explicit and works with the real DI graph. Use module mocks for true import-time/third-party boundaries.

## Debug

```ts
console.log(fixture.nativeElement.outerHTML)
fixture.debugElement.queryAll(By.css('*')).forEach(element => {
  console.log(element.name, element.attributes)
})
```

```bash
ng test --include='**/task-form.component.spec.ts'
ng test --browsers=chromium
```

When a test fails:

1. run the single file;
2. inspect the DOM and outstanding HTTP requests;
3. confirm every async operation is awaited;
4. check state leaked from an earlier test;
5. reproduce repeatedly;
6. change one variable and verify the hypothesis.

## Coverage

```bash
ng test --no-watch --coverage
```

Coverage proves code executed, not that assertions were meaningful. Prioritize branch coverage for important rules and inspect uncovered risk. Exclude generated files and bootstraps with justification—not difficult business logic.

## GitHub Actions

```yaml
name: angular-tests
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with:
          version: 11
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm exec ng test --no-watch --no-progress --coverage
```

## Signs of weak tests

- `should create` is the only component test;
- private methods are called directly;
- every child and service is mocked;
- tests depend on CSS structure or execution order;
- fixed sleeps replace synchronization;
- snapshots are too large to review;
- coverage percentage is the only quality argument;
- no browser/E2E test protects critical routing/auth workflows.

## Final review

For every spec, state the risk, observable behavior, real dependencies, mocked boundaries, and what remains unproven.
