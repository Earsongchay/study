# Stage 01 — Setup, CLI, and Workspace

## Goal

Create a strict modern Angular application and understand the purpose of every important workspace file.

## English explanation

The Angular CLI provides a repeatable development workflow. It generates a workspace, runs the dev server, executes tests, applies migrations, and creates optimized production output. Modern Angular is standalone by default, so new applications bootstrap providers and a root component without an `AppModule`.

Use a Node.js version supported by the selected Angular version. Keep the CLI and framework major versions aligned. Prefer the project-local CLI through package scripts or `npx ng`; relying only on a global CLI can make two developers run different tooling.

Strict mode should remain enabled. Compiler and template errors are cheaper than production errors. Treat generated files as understandable source code—not magic.

It is easy to treat what the CLI generates as a finished, production-ready contract simply because the app compiles, serves, and passes its default tests. In reality the generated workspace is a reasonable starting point, not a guarantee about the shipped bundle or a promise that misconfiguration will be caught early. Nothing enforces a ceiling on JavaScript bundle size unless a budget is explicitly configured, and nothing stops the application from booting with a missing or malformed piece of runtime configuration unless something is written to check for it before the rest of the app runs. Both protections are opt-in decisions a team must add deliberately; skipping them does not produce an error at build time, only a slower failure discovered much later, often in production.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Angular CLI ធ្វើឱ្យ developer ក្នុងក្រុមប្រើ workflow ដូចគ្នា។ វាបង្កើត workspace, run dev server, run test, update version និង build production។ Angular ថ្មីប្រើ standalone ជា default ដូច្នេះមិនចាំបាច់មាន `AppModule` សម្រាប់ app ថ្មីទេ។

ត្រូវប្រើ Node.js ដែល Angular version នោះគាំទ្រ ហើយឱ្យ Angular CLI និង framework មាន major version ដូចគ្នា។ កុំបិទ strict mode ព្រោះ compile error មានតម្លៃថោកជាង production bug។

ជាទូទៅ developer អាចគិតថា project ដែល CLI generate ចេញមកគឺរួចរាល់សម្រាប់ production ព្រោះវា compile, serve និង pass default test បាន។ តាមពិត generated workspace គ្រាន់តែជាចំណុចចាប់ផ្តើមសមស្រប មិនមែនជា guarantee អំពី bundle ចុងក្រោយ ឬការធានាថា misconfiguration នឹងត្រូវបានចាប់បានលឿនទេ។ គ្មានអ្វីកំណត់ដែនកំណត់លើទំហំ JavaScript bundle ទេ លុះត្រាតែមាន budget configure ដោយផ្ទាល់ ហើយក៏គ្មានអ្វីរារាំង application មិនឱ្យ boot ជាមួយ runtime configuration ដែលបាត់ ឬខុសទម្រង់ដែរ លុះត្រាតែមាន code ពិនិត្យវាមុននឹង app ដំណើរការ។ ការការពារទាំងពីរនេះជា opt-in ដែល team ត្រូវបន្ថែមដោយចេតនា ការមិនធ្វើវាមិនបង្កើត error ពេល build ទេ គឺនាំឱ្យបរាជ័យយឺតជាងនេះ ជាញឹកញាប់នៅក្នុង production។

## Workspace flow

```mermaid
flowchart TD
    C["Source files"] --> TS["TypeScript and template checks"]
    TS --> B["Angular build pipeline"]
    B --> CH["Optimized chunks"]
    CH --> BR["Browser"]
    T["Vitest tests"] --> TS
    CFG["angular.json and tsconfig"] --> B
```

## Create the project

```bash
npx @angular/cli@22 new angular-lab --routing --style=scss --strict
cd angular-lab
npm start
npm test
npm run build
```

## Important files

| File | Responsibility |
|---|---|
| `package.json` | exact scripts and dependency ranges |
| lockfile | reproducible dependency tree; commit it |
| `angular.json` | builder targets, assets, styles, budgets |
| `tsconfig.json` | base TypeScript and Angular compiler rules |
| `src/main.ts` | browser bootstrap entry |
| `src/app/app.config.ts` | application-wide providers |
| `src/app/app.routes.ts` | top-level route table |
| `src/app/app.ts` | root component |
| `src/styles.scss` | global styles and tokens |

## Example bootstrap

```ts
// main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig).catch(error => {
  console.error('Application bootstrap failed', error);
});
```

```ts
// app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([])),
  ],
};
```

## Code explanation

- `bootstrapApplication` creates the root application environment and renders `App`.
- `appConfig` holds application-scope providers, keeping bootstrap declarative.
- `provideRouter` and `provideHttpClient` are tree-shakable functional providers.
- The final catch handles a failure before Angular can show an error UI. Production logging must avoid sensitive data.
- Tracing `bootstrapApplication(App, appConfig)` at runtime: Angular creates the root application injector from `appConfig.providers` (registering the router and HTTP client), then instantiates and renders `App` into the document; if that promise rejects instead — for example because a provider factory throws — the `.catch` callback runs and logs the error, since no view has been created yet for Angular's own error handling to catch it.
- A newcomer would likely skip the `.catch` entirely, assuming `bootstrapApplication` cannot fail; the shown code avoids a blank white screen with only a console stack trace by making the bootstrap failure visible and loggable at the one place it can be handled before any UI exists.

## Environments and configuration

Build-time environment files are not a secure secret store. Anything bundled into browser JavaScript can be read by the user. Use them only for public configuration such as an API base URL or feature default. Secrets belong on a server.

Prefer runtime configuration when the same immutable build must deploy to several environments. Validate runtime configuration before bootstrap and show a controlled error when it is missing.

## Example: build budgets and environment validation

```json
// angular.json (excerpt)
"budgets": [
  { "type": "initial", "maximumWarning": "500kb", "maximumError": "1mb" }
]
```

```ts
// app.config.ts, called before bootstrap
interface RuntimeConfig {
  apiBaseUrl: string;
}

function validateEnvironment(config: Partial<RuntimeConfig>): RuntimeConfig {
  if (!config.apiBaseUrl || !/^https?:\/\//.test(config.apiBaseUrl)) {
    throw new Error('Missing or malformed apiBaseUrl at startup');
  }
  return config as RuntimeConfig;
}

const runtimeConfig = validateEnvironment(window.__RUNTIME_CONFIG__ ?? {});
```

- Without the budget entry, the initial bundle can grow indefinitely and the CLI will not warn or fail the build; with it, `ng build` prints a warning past 500kb and fails the build past 1mb, catching growth long before a user notices a slow load.
- Without `validateEnvironment`, a missing `apiBaseUrl` today would silently become `undefined`, and the app would run normally until some component deep in the tree tries to use it and fails with a confusing runtime error far from the real cause.
- Calling `validateEnvironment` before bootstrap turns a deep, hard-to-trace failure into a clear, immediate one at the one place where the cause is obvious: application startup.

## What developers often miss

1. **Commit the lockfile.** Without it, CI and teammates may install different transitive dependencies.
2. **Do not install every tool globally.** Project-local versions make builds reproducible.
3. **A dev server is not a production server.** Test the production build and real hosting rewrites.
4. **Client environment variables are public.** Prefixes and minification do not make secrets safe.
5. **Bundle budgets prevent slow growth.** Configure warnings and errors early.
6. **Path aliases can hide bad boundaries.** An easy import path is not proof that a dependency is allowed.
7. **Generated code needs review.** A schematic can create correct syntax but not correct domain ownership.
8. **CI must use clean installs.** Prefer `npm ci` when using npm.

## Useful commands

```bash
npx ng generate component features/tasks/pages/task-list
npx ng generate service features/tasks/data-access/task-api
npx ng test
npx ng build --configuration production
npx ng update
```

## Exercises

- [ ] Explain each generated root file.
- [ ] Add a bundle warning/error budget.
- [ ] Generate a component, inspect it, and remove unused output.
- [ ] Run the production build and serve its output with SPA fallback.
- [ ] Confirm no secret is present in the generated JavaScript.

## Interview checks

- Why use a project-local Angular CLI?
- What does standalone bootstrap replace?
- Why is build-time frontend configuration public?
- What is the difference between `ng serve` and a production deployment?

## Check yourself

<details>
<summary>Q1: Why should the lockfile be committed to version control?</summary>

Without it, CI and other developers may resolve different transitive dependency versions, breaking reproducibility of the dependency tree.

</details>

<details>
<summary>Q2: What does `bootstrapApplication(App, appConfig)` do, and what does `appConfig` hold?</summary>

It creates the root application environment and renders the `App` component; `appConfig` holds application-wide providers such as the router and HTTP client, keeping bootstrap declarative.

</details>

<details>
<summary>Q3: Why is it wrong to put an API secret in an Angular environment file?</summary>

Anything bundled into browser JavaScript, including environment file values, can be read by any user; secrets must live on a server, not in build-time frontend configuration.

</details>

<details>
<summary>Q4: What is the risk of relying only on a globally installed Angular CLI instead of the project-local one?</summary>

Two developers, or a developer and CI, could end up running different CLI versions than the project expects, causing inconsistent tooling and build behavior.

</details>

## Review again

Before rereading this stage, explain its core idea out loud in your own words and note exactly where you stall — that gap is what to restudy. Then answer the Check Yourself questions from memory. Revisit this stage again in 1 day, 1 week, and 1 month.

## Completion evidence

Push a strict Angular application whose test and production build pass from a clean dependency install.

