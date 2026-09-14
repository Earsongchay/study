# Stage 04 — Dependency Injection and Services

## Goal

Understand how Angular creates dependencies, how scopes affect lifetime, and how services should express application boundaries.

## English explanation

Dependency injection (DI) separates constructing an object from using it. A consumer declares what it needs; an injector resolves a provider and manages its lifetime. This makes implementations replaceable and tests controllable.

An Angular injector hierarchy follows application structure. A root provider usually lives for the application lifetime. Route providers live with a route environment. Component providers create instances for a component subtree. Select the narrowest scope that matches ownership.

A service is just a class with a responsibility. `@Injectable` does not mean it should become a global bag of state. Separate API transport, domain rules, caching, orchestration, and UI state when they change for different reasons.

Use `InjectionToken` for values, browser abstractions, and interface-like contracts because TypeScript interfaces do not exist at runtime.

The provider recipes table is really organized along a single axis: how the value behind a token actually comes into existence. `useClass` hands construction to Angular's injector, which builds a full instance and can itself inject further dependencies into it. `useValue` skips construction entirely and hands over an already-built value or constant. `useFactory` runs arbitrary code to compute the value, often branching on configuration or other injected dependencies. `useExisting` produces nothing new at all; it just points one token at whatever another token resolves to. Picking the wrong recipe for a given case is not merely a style choice — it determines whether a test can swap in a double, whether an environment can select a different implementation, and whether two tokens end up sharing one instance or diverging into two.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Dependency Injection បំបែកការបង្កើត object ចេញពីការប្រើ object។ Consumer ប្រាប់ថាត្រូវការអ្វី ហើយ injector ជ្រើស provider និងគ្រប់គ្រង lifetime។ ដូច្នេះងាយប្តូរ implementation និង test។

Root provider ជាទូទៅរស់ពេញអាយុ app, route provider តាម route និង component provider តាម component subtree។ ត្រូវជ្រើស scope តូចបំផុតដែលត្រូវនឹងម្ចាស់ state។ `@Injectable` មិនមានន័យថា service ទាំងអស់ត្រូវ global ទេ។

តារាង provider recipe ពិតជាចាត់ចែងតាម axis តែមួយគត់៖ តើ value នៅពីក្រោយ token កើតឡើងដោយរបៀបណា។ `useClass` ប្រគល់ការបង្កើតទៅ Angular injector ដែល build instance ពេញលេញ ហើយអាច inject dependency ផ្សេងទៀតចូលទៅក្នុងវាថែមទៀត។ `useValue` រំលងការ construct ទាំងស្រុង ហើយប្រគល់ value ឬ constant ដែលមានរួចស្រេច។ `useFactory` run code ដើម្បីគណនា value ជាញឹកញាប់ branching លើ configuration ឬ dependency ផ្សេងទៀត។ `useExisting` មិនបង្កើតអ្វីថ្មីទាល់តែសោះ វាគ្រាន់តែចង្អុល token មួយទៅកាន់អ្វីដែល token ផ្សេងទៀត resolve ទៅដល់រួចហើយ។ ការជ្រើសរើស recipe ខុសមិនមែនគ្រាន់តែជារឿង style ទេ — វាកំណត់ថាតើ test អាច swap ជា double បានឬអត់ តើ environment អាចជ្រើសរើស implementation ផ្សេងបានឬអត់ ហើយថាតើ token ពីរនឹងចែករំលែក instance តែមួយ ឬក្លាយជា instance ដាច់ដោយឡែកពីគ្នា។

## Resolution model

```mermaid
flowchart TD
    C["Component requests TaskRepository"] --> CI["Component injector"]
    CI -->|"not found"| RI["Route injector"]
    RI -->|"not found"| AI["Application injector"]
    AI --> P["Provider creates or returns instance"]
    P --> C
```

## Example: replaceable contract

```ts
import { InjectionToken, inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface TaskRepository {
  list(): Observable<readonly Task[]>;
}

export const TASK_REPOSITORY =
  new InjectionToken<TaskRepository>('TASK_REPOSITORY');

@Injectable()
export class HttpTaskRepository implements TaskRepository {
  private readonly http = inject(HttpClient);

  list(): Observable<readonly Task[]> {
    return this.http.get<readonly TaskDto[]>('/api/v1/tasks').pipe(
      map(dtos => dtos.map(toTask)),
    );
  }
}

export const taskProviders = [
  { provide: TASK_REPOSITORY, useClass: HttpTaskRepository },
];
```

## Code explanation

- The interface describes what consumers need without exposing HTTP details.
- The injection token exists at runtime and carries the TypeScript contract.
- The concrete repository maps transport DTOs at the boundary.
- A route can provide `taskProviders`, and tests can provide an in-memory implementation.
- Tracing a call to `list()` on an injected `HttpTaskRepository`: `inject(HttpClient)` was already resolved once when the repository was constructed, so `list()` issues `http.get<readonly TaskDto[]>('/api/v1/tasks')`, and the `map(dtos => dtos.map(toTask))` operator runs once the HTTP response arrives, turning each transport DTO into a domain `Task` before any subscriber ever sees a raw DTO.
- A newcomer would likely have components `inject(HttpTaskRepository)` directly instead of the `TASK_REPOSITORY` token; the shown code avoids this because injecting the concrete class hard-wires every consumer to HTTP, making it impossible to swap in an in-memory repository for tests without changing the component.

## Provider recipes

| Recipe | Use |
|---|---|
| `useClass` | construct a selected implementation |
| `useValue` | constant/configuration/test double |
| `useFactory` | create from other dependencies or conditions |
| `useExisting` | alias one token to an existing instance |
| multi provider | collect several implementations under one token |

## Scope example

```ts
export const taskRoutes: Routes = [{
  path: '',
  providers: [TaskStore, ...taskProviders],
  loadComponent: () => import('./task-shell').then(m => m.TaskShell),
}];
```

Each active route environment gets its feature store. Leaving and destroying that route can release the state instead of keeping it forever in a root singleton.

## Example: useFactory and multi-provider

```ts
export interface Logger {
  log(message: string): void;
}

export const LOGGER = new InjectionToken<Logger>('LOGGER');

const consoleLogger: Logger = { log: message => console.log(message) };
const noopLogger: Logger = { log: () => {} };

export const loggerProviders = [
  {
    provide: LOGGER,
    useFactory: () => (isDevMode() ? consoleLogger : noopLogger),
  },
];
```

Contrast this with `HttpTaskRepository`'s `useClass` recipe above: there Angular constructs a whole class instance; here `useFactory` runs a small decision — reading an environment flag — and returns one of two plain values, with no class construction at all. `useExisting` covers a third case not shown in full: `{ provide: LEGACY_LOGGER, useExisting: LOGGER }` would make an old token resolve to the exact same `Logger` instance as `LOGGER`, without creating a second one.

## What developers often miss

1. **`providedIn: 'root'` is a lifetime decision.** It is not just less typing.
2. **Component providers create separate instances.** Two component subtrees may not share expected state.
3. **Interfaces cannot be DI tokens.** They disappear after TypeScript compilation.
4. **Service locator code hides dependencies.** Prefer explicit `inject()` fields/constructors over passing `Injector` everywhere.
5. **Root mutable state can leak across SSR requests** if created outside request-aware scope.
6. **A circular DI error often reveals circular architecture.** Do not immediately hide it with lazy lookup.
7. **Factories must stay deterministic and testable.** Reading random global state makes configuration unpredictable.
8. **Caching needs ownership and invalidation.** A singleton cache without expiry/user keying can return stale or wrong-user data.

## Exercises

- [ ] Provide an in-memory repository for tests.
- [ ] Move a feature store from root to route scope and observe lifecycle.
- [ ] Create an `APP_CONFIG` token with runtime validation.
- [ ] Use `useExisting` so two tokens resolve to the same logger instance.
- [ ] Diagram the injector hierarchy of the practice app.

## Interview checks

- Explain hierarchical injectors and provider scope.
- When should a service be root-scoped versus route-scoped?
- Why do interfaces need injection tokens?
- Compare `useClass`, `useFactory`, and `useExisting`.
- How can DI state leak in SSR?

## Check yourself

<details>
<summary>Q1: In the resolution model diagram, what happens when a component injector cannot resolve `TaskRepository`?</summary>

The request bubbles up to the route injector, and if still unresolved, up to the application (root) injector, which finally provides or creates the instance.

</details>

<details>
<summary>Q2: Why does the example define `TASK_REPOSITORY` as an `InjectionToken<TaskRepository>` instead of injecting the `TaskRepository` interface directly?</summary>

TypeScript interfaces are erased at compile time and don't exist at runtime, so there is nothing for Angular's injector to look up; an `InjectionToken` exists at runtime and carries the type for consumers.

</details>

<details>
<summary>Q3: What's the practical difference between a feature store provided with `providedIn: 'root'` versus one added to a route's `providers` array?</summary>

A root-scoped store lives for the whole application lifetime; a route-scoped store is created with that route's environment and can be released when the route is left, instead of persisting forever.

</details>

<details>
<summary>Q4: Why is passing an `Injector` around and manually calling `injector.get(...)` (service locator style) discouraged?</summary>

It hides a class's real dependencies from its constructor or fields, making the dependency graph harder to see, test, and reason about compared to explicit `inject()` fields or constructor injection.

</details>

## Review again

Before rereading this stage, explain its core idea out loud in your own words and note exactly where you stall — that gap is what to restudy. Then answer the Check Yourself questions from memory. Revisit this stage again in 1 day, 1 week, and 1 month.

## Completion evidence

Build a feature with a route-scoped store and a repository contract that swaps between HTTP and in-memory providers without changing the component.

