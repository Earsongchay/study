# Stage 04 — Dependency Injection and Services

## Goal

Understand how Angular creates dependencies, how scopes affect lifetime, and how services should express application boundaries.

## English explanation

Dependency injection (DI) separates constructing an object from using it. A consumer declares what it needs; an injector resolves a provider and manages its lifetime. This makes implementations replaceable and tests controllable.

An Angular injector hierarchy follows application structure. A root provider usually lives for the application lifetime. Route providers live with a route environment. Component providers create instances for a component subtree. Select the narrowest scope that matches ownership.

A service is just a class with a responsibility. `@Injectable` does not mean it should become a global bag of state. Separate API transport, domain rules, caching, orchestration, and UI state when they change for different reasons.

Use `InjectionToken` for values, browser abstractions, and interface-like contracts because TypeScript interfaces do not exist at runtime.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Dependency Injection បំបែកការបង្កើត object ចេញពីការប្រើ object។ Consumer ប្រាប់ថាត្រូវការអ្វី ហើយ injector ជ្រើស provider និងគ្រប់គ្រង lifetime។ ដូច្នេះងាយប្តូរ implementation និង test។

Root provider ជាទូទៅរស់ពេញអាយុ app, route provider តាម route និង component provider តាម component subtree។ ត្រូវជ្រើស scope តូចបំផុតដែលត្រូវនឹងម្ចាស់ state។ `@Injectable` មិនមានន័យថា service ទាំងអស់ត្រូវ global ទេ។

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

## Completion evidence

Build a feature with a route-scoped store and a repository contract that swaps between HTTP and in-memory providers without changing the component.

