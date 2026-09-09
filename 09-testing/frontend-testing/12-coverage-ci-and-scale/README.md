# Stage 12 — Coverage, CI, and Scaling the Suite

## Goal

Use coverage and CI as feedback systems while keeping the suite fast enough that developers trust and run it.

## Coverage means execution, not correctness

| Metric | Measures |
|---|---|
| Statement | Executed statements |
| Branch | Outcomes of conditions/switches |
| Function | Invoked functions |
| Line | Executed lines |

One test can execute every line without checking the right result. Mutation testing can reveal weak assertions by changing production code and checking whether tests fail.

## Sensible coverage policy

- Require very high coverage for small critical domain modules.
- Use lower repository-wide thresholds where generated code/UI glue would distort incentives.
- Track changed-code coverage during review.
- Review uncovered branches by risk, not only by percentage.
- Exclude generated files, type declarations, bootstraps, and justified infrastructure—not difficult business logic.

```ts
coverage: {
  provider: 'v8',
  reporter: ['text', 'html', 'lcov'],
  thresholds: {
    statements: 80,
    branches: 75,
    functions: 80,
    lines: 80,
  },
}
```

Treat these numbers as an example policy, not a universal target.

## Layered pipeline

```mermaid
flowchart TD
    P["Pull request"] --> S["Types + lint + unit"]
    S --> C["Component + contract"]
    C --> E["Chromium smoke E2E"]
    E --> M["Merge"]
    M --> N["All browsers + visual/nightly"]
```

Fast failures should arrive first. Expensive suites can run only after cheaper checks pass or in parallel when CI resources make that faster.

## GitHub Actions example

```yaml
name: test
on: [push, pull_request]

jobs:
  unit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm test:unit

  e2e:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm exec playwright install --with-deps chromium
      - run: pnpm test:e2e --project=chromium
      - uses: actions/upload-artifact@v4
        if: ${{ !cancelled() }}
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 14
```

Pin action majors/SHAs according to your security policy and keep the lockfile committed.

## Sharding

```bash
pnpm exec playwright test --shard=1/4
pnpm exec playwright test --shard=2/4
```

Sharding reduces wall time but increases infrastructure use. Ensure tests own their data before enabling more workers.

## Monorepo strategy

- packages own unit/component tests close to source;
- one E2E package owns cross-app journeys;
- root scripts orchestrate affected packages;
- cache test results only when inputs/environment are modeled correctly;
- publish coverage and Playwright artifacts per package/shard;
- avoid running all applications for a test that needs only one.

## Suite health metrics

Track:

- total and p95 duration;
- queue time;
- failure and retry rate by test;
- quarantined test age;
- slowest tests;
- change failure/escaped defect examples;
- percentage of critical journeys protected.

## Exercise

Design PR, main, nightly, and release pipelines for four frontend apps in a pnpm/Turborepo monorepo. State browser matrix, affected-test policy, data isolation, artifact retention, and maximum feedback target.
