# Stage 01 — Setup, CLI, and Workspace

## Goal

Create a strict modern Angular application and understand the purpose of every important workspace file.

## English explanation

The Angular CLI provides a repeatable development workflow. It generates a workspace, runs the dev server, executes tests, applies migrations, and creates optimized production output. Modern Angular is standalone by default, so new applications bootstrap providers and a root component without an `AppModule`.

Use a Node.js version supported by the selected Angular version. Keep the CLI and framework major versions aligned. Prefer the project-local CLI through package scripts or `npx ng`; relying only on a global CLI can make two developers run different tooling.

Strict mode should remain enabled. Compiler and template errors are cheaper than production errors. Treat generated files as understandable source code—not magic.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Angular CLI ធ្វើឱ្យ developer ក្នុងក្រុមប្រើ workflow ដូចគ្នា។ វាបង្កើត workspace, run dev server, run test, update version និង build production។ Angular ថ្មីប្រើ standalone ជា default ដូច្នេះមិនចាំបាច់មាន `AppModule` សម្រាប់ app ថ្មីទេ។

ត្រូវប្រើ Node.js ដែល Angular version នោះគាំទ្រ ហើយឱ្យ Angular CLI និង framework មាន major version ដូចគ្នា។ កុំបិទ strict mode ព្រោះ compile error មានតម្លៃថោកជាង production bug។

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

## Environments and configuration

Build-time environment files are not a secure secret store. Anything bundled into browser JavaScript can be read by the user. Use them only for public configuration such as an API base URL or feature default. Secrets belong on a server.

Prefer runtime configuration when the same immutable build must deploy to several environments. Validate runtime configuration before bootstrap and show a controlled error when it is missing.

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

## Completion evidence

Push a strict Angular application whose test and production build pass from a clean dependency install.

