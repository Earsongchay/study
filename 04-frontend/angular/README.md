# Angular: Beginner to Senior

> A practical bilingual learning path: English first, Khmer second, then an example and code explanation.
>
> Target: modern Angular 22+ using standalone APIs, signals, strict TypeScript, zoneless change detection, and Vitest.

## Learning outcome

By the end, I should be able to:

- build accessible, tested Angular applications from scratch;
- explain components, templates, dependency injection, signals, RxJS, routing, forms, and HTTP;
- design feature boundaries and scalable state management;
- improve security, performance, rendering, and developer experience;
- review architecture, lead migrations, and make senior-level trade-offs;
- answer Angular interview questions with reasoning rather than memorized definitions.

Angular 22 is the active major version when this guide was written (September 2026). Angular normally releases a major version about every six months. Always check the official release page before upgrading.

## How to use this guide

Do not only read. For every stage:

1. Read the English explanation.
2. Read the Khmer explanation and compare the meaning.
3. type the example yourself;
4. change it and observe what breaks;
5. complete the practice tasks;
6. explain the concept aloud without looking at the answer.

Recommended pace: 60–90 minutes per day, five days per week. The full path takes roughly 5–7 months alongside a full-time job. Speed is less important than building and reviewing.

---

## Stage 0 — Prerequisites and mental model

### English explanation

Angular is a TypeScript framework for building web applications. It gives a team an integrated set of tools: components, templates, routing, forms, HTTP, dependency injection, testing, rendering, and build tooling. A framework makes more architectural decisions than a small UI library, which can make large teams more consistent.

Before Angular, be comfortable with HTML semantics, CSS layout, modern JavaScript, TypeScript types, promises, modules, HTTP, JSON, Git, and basic command-line use. Angular cannot replace these web fundamentals.

The core mental model is:

- **state** contains data;
- a **template** describes UI derived from that state;
- **events** change the state;
- Angular updates the affected view;
- **services** handle shared logic and external work;
- the **router** selects which page tree is active.

### សេចក្តីពន្យល់ជាភាសាខ្មែរ

Angular គឺជា framework ដែលប្រើ TypeScript សម្រាប់បង្កើត web application។ វាផ្តល់ឧបករណ៍ជាច្រើនក្នុងប្រព័ន្ធតែមួយ ដូចជា component, template, routing, form, HTTP, dependency injection, testing និង build tooling។ ដោយសារ framework បានកំណត់របៀបរៀបចំជាច្រើនរួចហើយ ក្រុមធំៗអាចសរសេរកូដបានស្របគ្នាងាយជាងមុន។

មុនរៀន Angular ត្រូវយល់ HTML, CSS, JavaScript, TypeScript, Promise, HTTP, JSON, Git និង command line ជាមូលដ្ឋាន។ Angular មិនអាចជំនួសចំណេះដឹង web មូលដ្ឋានទាំងនេះទេ។

គំនិតសំខាន់គឺ៖ state ផ្ទុកទិន្នន័យ, template បង្ហាញ UI តាម state, event ផ្លាស់ប្តូរ state, Angular update view, service គ្រប់គ្រង logic រួម និង router ជ្រើសរើស page ដែលត្រូវបង្ហាញ។

### Example

```ts
let count = 0;                 // state
count = count + 1;             // event changes state
const label = `Count: ${count}`; // UI derived from state
```

### Code explanation

`count` is the source of truth. The label is calculated from it. In Angular, a signal can hold `count`, a click binding can change it, and interpolation can render the label. This one-way flow is easier to reason about than manually changing many DOM elements.

### Practice

- [ ] Explain the difference between JavaScript and TypeScript.
- [ ] Use `fetch()` to load JSON from a public API.
- [ ] Build a semantic HTML form without Angular.
- [ ] Learn `type`, `interface`, union types, generics, and narrowing.

---

## Stage 1 — Setup, CLI, workspace, and first application

### English explanation

Use a supported Node.js LTS release and the Angular CLI. The CLI creates a consistent workspace, runs the development server, generates code, executes tests, and builds production bundles. Modern Angular applications are standalone by default; new code does not need an `AppModule`.

Important files:

- `angular.json`: workspace build/test configuration;
- `package.json`: dependencies and scripts;
- `src/main.ts`: browser entry point;
- `src/app/app.config.ts`: application-level providers;
- `src/app/app.routes.ts`: route definitions;
- `src/app/app.ts`: root component;
- `tsconfig*.json`: TypeScript compiler settings.

Keep strict mode enabled. Strict errors feel slower at first but prevent expensive runtime defects.

### សេចក្តីពន្យល់ជាភាសាខ្មែរ

ប្រើ Node.js LTS ដែល Angular គាំទ្រ និង Angular CLI។ CLI ជួយបង្កើត workspace, បើក development server, generate code, run test និង build production។ Angular សម័យថ្មីប្រើ standalone component ជា default ដូច្នេះ code ថ្មីមិនចាំបាច់មាន `AppModule` ទេ។

កុំបិទ strict mode ព្រោះ error របស់ TypeScript ជួយរកបញ្ហាមុនពេល user ជួបវានៅ runtime។

### Example

```bash
npm install -g @angular/cli
ng new angular-lab --routing --style=scss --strict
cd angular-lab
ng serve
ng generate component features/tasks/task-list
ng test
ng build
```

### Code explanation

`ng new` creates the project. `--routing` adds router configuration. `--strict` enables stronger template and TypeScript checks. `ng serve` is for local development, while `ng build` creates optimized deployable output. Generated files are a starting point, not an excuse to generate unnecessary abstractions.

### Practice

- [ ] Create the application and inspect every generated file.
- [ ] Change the title and global styles.
- [ ] Generate one component and one service.
- [ ] Run tests and production build before committing.

---

## Stage 2 — Components, templates, and binding

### English explanation

A component owns a small part of the screen. It combines a TypeScript class, an HTML template, styles, and metadata. Good components have one clear responsibility.

Angular template binding forms:

- `{{ value }}`: interpolation for text;
- `[property]="value"`: send data to a DOM/component property;
- `(event)="handler()"`: listen for an event;
- `[(value)]="state"`: two-way binding when an API supports it;
- `[class.active]` and `[style.width.px]`: conditional presentation;
- `@if`, `@for`, and `@switch`: built-in control flow;
- `@defer`: delay expensive UI until its trigger occurs.

Prefer calculating state in TypeScript instead of placing complex expressions in templates. Never call slow or impure functions repeatedly from a template.

### សេចក្តីពន្យល់ជាភាសាខ្មែរ

Component គ្រប់គ្រងផ្នែកតូចមួយនៃ screen ហើយរួមមាន TypeScript class, HTML template, style និង metadata។ Component ល្អគួរមានការងារច្បាស់តែមួយ។

Interpolation `{{ }}` សម្រាប់បង្ហាញអក្សរ, property binding `[ ]` បញ្ជូន value, event binding `( )` ទទួល event, ហើយ `@if`/`@for` គ្រប់គ្រងការបង្ហាញតាមលក្ខខណ្ឌ។ Template គួរតែងាយអាន; logic ស្មុគស្មាញត្រូវដាក់នៅ TypeScript។

### Example

```ts
import { Component, computed, signal } from '@angular/core';

type Task = Readonly<{ id: number; title: string; done: boolean }>;

@Component({
  selector: 'app-task-list',
  standalone: true,
  template: `
    <h1>Tasks ({{ remaining() }} remaining)</h1>

    @if (tasks().length === 0) {
      <p>No tasks yet.</p>
    } @else {
      <ul>
        @for (task of tasks(); track task.id) {
          <li [class.done]="task.done">
            <button type="button" (click)="toggle(task.id)">
              {{ task.title }}
            </button>
          </li>
        }
      </ul>
    }
  `,
  styles: `.done { text-decoration: line-through; }`,
})
export class TaskList {
  readonly tasks = signal<readonly Task[]>([
    { id: 1, title: 'Learn components', done: false },
  ]);

  readonly remaining = computed(
    () => this.tasks().filter(task => !task.done).length,
  );

  toggle(id: number): void {
    this.tasks.update(tasks =>
      tasks.map(task => task.id === id ? { ...task, done: !task.done } : task),
    );
  }
}
```

### Code explanation

`signal` stores reactive state. Reading `tasks()` in the template registers a dependency. `computed` derives a value and recalculates only when its dependencies change. `update` returns a new array instead of mutating the old one. `track task.id` gives Angular stable identity so it can update the correct DOM nodes efficiently.

### Component design rules

- Inputs are the component's public data API; outputs are its event API.
- Keep presentational components independent from HTTP and routing when practical.
- Use semantic HTML before adding ARIA.
- Prefer composition over a giant configurable component.
- Do not directly query or mutate the DOM unless a platform API requires it.

---

## Stage 3 — Component communication, directives, and pipes

### English explanation

Data normally flows down through inputs and user intent flows up through outputs. This keeps ownership clear: the parent owns the state; the child requests a change.

Directives add behavior to existing elements. Attribute directives change behavior or appearance; structural behavior is normally expressed with modern control-flow blocks. Pipes transform display values and should be pure by default.

Content projection (`<ng-content>`) allows reusable layout components to receive markup. Template references and view/content queries are escape hatches for interacting with child elements; do not use them as hidden state-management channels.

### សេចក្តីពន្យល់ជាភាសាខ្មែរ

ជាធម្មតា data ហូរពី parent ទៅ child តាម input ហើយ event ហូរពី child ត្រឡប់ទៅ parent តាម output។ Parent ជាម្ចាស់ state ខណៈ child គ្រាន់តែស្នើឱ្យផ្លាស់ប្តូរ។

Directive បន្ថែម behavior លើ element ដែលមានរួច។ Pipe បម្លែង value សម្រាប់បង្ហាញ ដូចជា date ឬ currency។ `<ng-content>` អនុញ្ញាតឱ្យ component ទទួល HTML ពីខាងក្រៅដោយមិនបង្ខំ structure ទាំងអស់។

### Example

```ts
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-task-row',
  template: `
    <button type="button" (click)="completed.emit(id())">
      Complete {{ title() }}
    </button>
  `,
})
export class TaskRow {
  readonly id = input.required<number>();
  readonly title = input.required<string>();
  readonly completed = output<number>();
}
```

```html
<app-task-row
  [id]="task.id"
  [title]="task.title"
  (completed)="completeTask($event)"
/>
```

### Code explanation

`input.required` makes the component contract explicit and reactive. `output<number>()` declares that the child emits a task ID. `$event` is the emitted ID. The child does not secretly modify the parent's task collection.

### Practice

- [ ] Build a reusable card with content projection.
- [ ] Create a `relativeTime` pipe and unit-test it.
- [ ] Create an autofocus directive that works safely in the browser.
- [ ] Explain why an output should describe an event (`saved`) rather than a command (`saveNow`).

---

## Stage 4 — Dependency injection and services

### English explanation

Dependency injection (DI) separates object creation from object usage. A component asks for a dependency; an injector decides which implementation and lifetime to provide. This improves testing, replacement, and reuse.

Common provider scopes:

- `providedIn: 'root'`: one application-wide instance;
- component `providers`: a new instance for that component subtree;
- route providers: scoped to a route/feature;
- application providers: configured at bootstrap.

Use an `InjectionToken` when the dependency is a value, interface-like contract, or configurable implementation. Avoid global service state by default; application-wide lifetime does not mean every value belongs globally.

### សេចក្តីពន្យល់ជាភាសាខ្មែរ

Dependency Injection បំបែកការបង្កើត object ចេញពីការប្រើ object។ Component ស្នើ dependency ហើយ injector ជាអ្នកសម្រេចថាត្រូវផ្តល់ implementation មួយណា និងរស់បានយូរប៉ុណ្ណា។ វាធ្វើឱ្យ test និងប្តូរ implementation ងាយ។

`providedIn: 'root'` បង្កើត instance រួមសម្រាប់ app។ Provider នៅ component ឬ route បង្កើត scope តូចជាង។ កុំដាក់ state ទាំងអស់ក្នុង global service ព្រោះវាធ្វើឱ្យ flow ពិបាកយល់។

### Example

```ts
import { InjectionToken, inject, Injectable } from '@angular/core';

export const API_URL = new InjectionToken<string>('API_URL');

@Injectable({ providedIn: 'root' })
export class TaskApi {
  private readonly apiUrl = inject(API_URL);

  endpoint(id: number): string {
    return `${this.apiUrl}/tasks/${id}`;
  }
}

// app.config.ts
export const appConfig = {
  providers: [{ provide: API_URL, useValue: '/api/v1' }],
};
```

### Code explanation

The service depends on the `API_URL` token instead of hard-coding an environment URL. Production and tests can provide different values. `inject()` resolves dependencies from the current injection context.

### Senior questions

- Who owns this service's state?
- What is the narrowest valid provider scope?
- Is the dependency a domain contract or an Angular detail?
- Will a root singleton leak one user's state into another SSR request?

---

## Stage 5 — Signals, RxJS, and asynchronous thinking

### English explanation

Signals model synchronous reactive state. An observable models values or events over time and is especially useful for HTTP composition, websockets, router events, cancellation, retry, and multi-source async workflows.

Use the simplest tool that matches the problem:

| Need | Prefer |
|---|---|
| Local synchronous UI state | `signal` |
| Derived synchronous state | `computed` |
| Side effect tied to reactive state | `effect` sparingly |
| HTTP request composition/cancellation | RxJS Observable |
| Template consumption of Observable | `async` pipe or `toSignal` |
| Stateful cross-feature workflow | feature store/facade after proving need |

An observable is lazy unless its source says otherwise. Subscribing starts consumption. Operators build a pipeline; they do not change the original observable. Understand `map`, `filter`, `tap`, `switchMap`, `concatMap`, `mergeMap`, `exhaustMap`, `catchError`, `retry`, `combineLatest`, `debounceTime`, `distinctUntilChanged`, and `shareReplay`.

Higher-order mapping choice:

- `switchMap`: cancel the previous operation; ideal for search;
- `concatMap`: preserve order; queue writes;
- `mergeMap`: run concurrently when order does not matter;
- `exhaustMap`: ignore new triggers until the current operation finishes; useful for preventing duplicate submission.

### សេចក្តីពន្យល់ជាភាសាខ្មែរ

Signal សម្រាប់ state ដែលមាន value នៅពេលបច្ចុប្បន្ន និងផ្លាស់ប្តូរតាម reactive dependency។ Observable សម្រាប់ data/event ដែលមកតាមពេលវេលា ដូចជា HTTP, websocket, router event និងការងារ async ដែលត្រូវ cancel ឬ combine។

ជ្រើស operator តាម behavior ពិត៖ `switchMap` បោះបង់ request ចាស់, `concatMap` តម្រៀបរង់ចាំ, `mergeMap` រត់ព្រមគ្នា, `exhaustMap` មិនទទួល click ថ្មីរហូតដល់ការងារចាស់ចប់។

### Example

```ts
import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  imports: [ReactiveFormsModule],
  template: `
    <input [formControl]="query" aria-label="Search tasks" />
    @for (task of results(); track task.id) {
      <p>{{ task.title }}</p>
    }
  `,
})
export class TaskSearch {
  private readonly api = inject(TaskApi);
  readonly query = new FormControl('', { nonNullable: true });

  readonly results = toSignal(
    this.query.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(query => this.api.search(query)),
    ),
    { initialValue: [] },
  );
}
```

### Code explanation

The control emits text changes. `debounceTime` waits for typing to pause. `distinctUntilChanged` ignores identical consecutive text. `switchMap` cancels a stale request when a newer query arrives. `toSignal` bridges the observable into template-friendly signal state and manages its subscription with the injection lifecycle.

### Common mistakes

- nested subscriptions instead of composition;
- manually subscribing when the template can own the subscription;
- using `effect` to copy one signal into another;
- missing error/loading/empty states;
- using `shareReplay` without understanding lifetime and caching;
- treating RxJS operators as memorization rather than concurrency policies.

---

## Stage 6 — Routing and application navigation

### English explanation

The router maps URLs to component trees. A good URL is bookmarkable, reloadable, shareable, and represents meaningful application state. Use lazy loading for feature boundaries, guards for navigation decisions, and resolvers only when navigation truly must wait.

Never treat a client-side guard as security. A user can bypass browser code; the API must enforce authorization.

Route parameters identify resources (`/tasks/42`), while query parameters usually express optional view state (`?status=open&page=2`). Avoid hiding shareable state only in a service.

### សេចក្តីពន្យល់ជាភាសាខ្មែរ

Router ភ្ជាប់ URL ទៅ component tree។ URL ល្អអាច bookmark, refresh និង share បាន។ Route parameter ប្រើសម្គាល់ resource ឧទាហរណ៍ task id; query parameter ប្រើសម្រាប់ filter ឬ page។

Guard នៅ frontend ជួយ UX ប៉ុណ្ណោះ មិនមែន security ពិតទេ។ Backend API ត្រូវតែពិនិត្យ permission ម្តងទៀតជានិច្ច។

### Example

```ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'tasks',
    loadComponent: () =>
      import('./features/tasks/task-shell').then(m => m.TaskShell),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'open' },
      { path: ':status', loadComponent: () =>
          import('./features/tasks/task-list').then(m => m.TaskList) },
    ],
  },
  { path: '', pathMatch: 'full', redirectTo: 'tasks' },
  { path: '**', loadComponent: () => import('./not-found').then(m => m.NotFound) },
];
```

### Code explanation

`loadComponent` creates a lazy boundary so the feature code can be downloaded only when needed. Route order matters because the router uses the first match. The wildcard must be last. Redirects using an empty path normally need `pathMatch: 'full'`.

### Practice

- [ ] Add nested routes and a route-level provider.
- [ ] Preserve filters in query parameters.
- [ ] Build a functional `CanActivateFn` guard.
- [ ] Test navigation, a 404 route, and direct page refresh.

---

## Stage 7 — Forms and validation

### English explanation

Forms are state machines: a field has value, validity, interaction status, errors, and often async activity. Use reactive forms for explicit, testable forms and complex workflows. Signal Forms are stable in modern Angular and are suitable for signal-first applications; understand reactive forms because existing enterprise systems use them heavily.

Validation must exist on both client and server. Client validation improves feedback; server validation protects data. Display errors after meaningful interaction, associate messages with controls, and preserve server errors that cannot be known locally.

### សេចក្តីពន្យល់ជាភាសាខ្មែរ

Form មិនមែនមានតែ input value ទេ។ វាមាន valid/invalid, touched, dirty, error និង async status។ Reactive Forms ធ្វើឱ្យ state ច្បាស់ និង test ងាយ។ Signal Forms សមស្របសម្រាប់ app ថ្មីដែលប្រើ signals ប៉ុន្តែត្រូវចេះ Reactive Forms ព្រោះ enterprise project ចាស់ៗប្រើច្រើន។

Validation នៅ browser គ្រាន់តែជួយ UX។ Backend ត្រូវ validate ម្តងទៀតដើម្បីការពារទិន្នន័យ។

### Example

```ts
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()">
      <label for="title">Title</label>
      <input id="title" formControlName="title" aria-describedby="title-error" />

      @if (form.controls.title.touched && form.controls.title.invalid) {
        <p id="title-error" role="alert">Title must contain 3–100 characters.</p>
      }

      <button type="submit" [disabled]="form.invalid">Create</button>
    </form>
  `,
})
export class TaskForm {
  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const command = this.form.getRawValue();
    // Send command to the API.
  }
}
```

### Code explanation

`nonNullable` prevents the control type from becoming `string | null`. `ngSubmit` supports keyboard and button submission. The code checks validity again because a disabled button is not a business rule. `getRawValue()` creates the command only after validation.

### Senior form topics

- typed forms and reusable validators;
- cross-field and asynchronous validation;
- `ControlValueAccessor` for custom form controls;
- dynamic forms and schema-driven UI;
- autosave, conflict handling, and unsaved-change UX;
- accessibility for errors and focus management;
- server error mapping and optimistic concurrency.

---

## Stage 8 — HTTP, API contracts, errors, and authentication

### English explanation

`HttpClient` returns cold observables: each subscription can make a request. Keep transport DTOs separate from domain/view models when the shapes or meanings differ. Centralize cross-cutting behavior such as authentication headers, correlation IDs, and normalized error handling in functional interceptors.

Do not store sensitive access tokens in local storage when a safer server/BFF cookie design is available. Do not trust browser-side role checks. Protect against XSS, CSRF, broken access control, and accidental sensitive logging.

### សេចក្តីពន្យល់ជាភាសាខ្មែរ

`HttpClient` ផ្តល់ Observable ហើយ subscription នីមួយៗអាចបង្កើត request ថ្មី។ DTO ពី backend អាចខុសពី model ដែល UI ត្រូវការ ដូច្នេះកុំបង្ខំឱ្យ model មួយធ្វើការងារគ្រប់យ៉ាង។ Interceptor សម្រាប់ការងាររួមដូចជា header, trace ID និង error mapping។

កុំរក្សា sensitive token ក្នុង local storage ប្រសិនបើអាចប្រើ BFF និង HttpOnly cookie។ Role check នៅ UI មិនអាចជំនួស authorization នៅ API ទេ។

### Example

```ts
// task.api.ts
export type TaskDto = Readonly<{
  id: string;
  title: string;
  completed_at: string | null;
}>;

export type Task = Readonly<{
  id: string;
  title: string;
  completed: boolean;
}>;

@Injectable({ providedIn: 'root' })
export class TaskApi {
  private readonly http = inject(HttpClient);

  list(): Observable<readonly Task[]> {
    return this.http.get<readonly TaskDto[]>('/api/v1/tasks').pipe(
      map(dtos => dtos.map(dto => ({
        id: dto.id,
        title: dto.title,
        completed: dto.completed_at !== null,
      }))),
    );
  }
}
```

```ts
export const correlationInterceptor: HttpInterceptorFn = (request, next) => {
  const traced = request.clone({
    setHeaders: { 'X-Correlation-ID': crypto.randomUUID() },
  });
  return next(traced);
};
```

### Code explanation

The API service converts snake_case transport data into a UI-friendly model. This protects the rest of the application from backend representation changes. Requests are immutable, so the interceptor uses `clone`. The interceptor returns `next(traced)` to continue the chain.

### Error-state checklist

- loading;
- empty success;
- validation failure;
- authentication required;
- authorization denied;
- not found;
- conflict/version mismatch;
- rate limited;
- offline/timeout;
- unexpected server failure;
- retry that is safe only for idempotent operations.

---

## Stage 9 — Testing and debugging

### English explanation

Test observable behavior, not private implementation. A useful strategy has many fast unit/component tests, fewer integration tests, and a small number of critical end-to-end journeys. Modern Angular uses Vitest as its primary unit test runner.

Test components through DOM output and user interaction. Test services with controlled dependencies. For HTTP tests, assert request method, URL, body, and response/error behavior. Avoid huge snapshots that reviewers cannot understand.

Debug systematically:

1. reproduce reliably;
2. reduce to the smallest failing case;
3. inspect browser console, network, performance, and Angular DevTools;
4. state a hypothesis;
5. change one variable;
6. add a regression test after fixing it.

### សេចក្តីពន្យល់ជាភាសាខ្មែរ

Test behavior ដែល user ឬ caller មើលឃើញ មិនមែន private implementation។ គួរមាន unit/component test លឿនច្រើន, integration test តិចជាង និង E2E សម្រាប់ flow សំខាន់ៗ។ Angular សម័យថ្មីប្រើ Vitest ជា primary unit test runner។

ពេល debug កុំប្តូរកូដដោយស្មាន។ ត្រូវ reproduce, បង្រួមបញ្ហា, មើល console/network, បង្កើត hypothesis, សាកម្តងមួយ variable ហើយបន្ថែម regression test។

### Example

```ts
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';

it('marks a task as complete', async () => {
  await TestBed.configureTestingModule({ imports: [TaskList] })
    .compileComponents();
  const fixture = TestBed.createComponent(TaskList);
  fixture.detectChanges();

  await userEvent.click(screen.getByRole('button', { name: /learn components/i }));
  fixture.detectChanges();

  expect(screen.getByText('Learn components').closest('li'))
    .toHaveClass('done');
});
```

### Code explanation

The test renders the standalone component, finds the button by its accessible role/name, performs a real user-like click, and checks visible behavior. It does not call `toggle()` directly or inspect private fields.

### What to test

- pure domain rules and edge cases;
- component output for important states;
- forms and validation behavior;
- HTTP request/response mapping;
- router guards and redirects;
- accessibility checks;
- critical E2E journeys such as sign-in, create, edit, and error recovery.

---

## Stage 10 — Performance, rendering, accessibility, and security

### English explanation

Performance work starts with measurement. Use Core Web Vitals, browser performance traces, Angular DevTools, bundle analysis, and real-user monitoring. Do not add caching or memoization without identifying the bottleneck and invalidation policy.

Modern Angular is zoneless by default and uses efficient signal-driven updates. Use stable identity in lists, lazy routes, `@defer`, image optimization, virtual scrolling for truly large lists, and web workers only for CPU-heavy browser work. Avoid expensive synchronous work during rendering.

Rendering choices:

- CSR: interactive app rendered in the browser;
- SSR: HTML rendered per request for fast first content and dynamic public pages;
- prerender/SSG: HTML generated at build time for stable public pages;
- hybrid route-level rendering: choose per route;
- hydration: attach client behavior to server-rendered HTML;
- incremental hydration: hydrate deferred areas when needed.

Accessibility is a feature, not final polish. Use semantic HTML, keyboard support, visible focus, sufficient contrast, programmatic labels, meaningful headings, live regions only when appropriate, and tested screen-reader behavior.

Angular escapes interpolation by default, but unsafe DOM APIs, untrusted HTML, insecure URLs, and bypass methods can reintroduce XSS. Never call a sanitizer bypass method merely to silence an error.

### សេចក្តីពន្យល់ជាភាសាខ្មែរ

ការកែលម្អ performance ត្រូវចាប់ផ្តើមពីការវាស់ មិនមែនស្មាន។ មើល Core Web Vitals, performance trace, bundle និង real-user monitoring។ ប្រើ lazy route, `@defer`, track identity និង image optimization តាមបញ្ហាពិត។

CSR render នៅ browser, SSR render នៅ server រាល់ request, prerender បង្កើត HTML ពេល build, ហើយ hybrid អាចជ្រើសរើសតាម route។ Hydration ភ្ជាប់ behavior របស់ client ទៅ HTML ដែល server បានបង្កើត។

Accessibility គឺ requirement មិនមែនការតុបតែងចុងក្រោយ។ ប្រើ semantic HTML, keyboard, focus, contrast និង label ត្រឹមត្រូវ។ Angular escape text ជាធម្មតា ប៉ុន្តែ untrusted HTML និង bypass sanitizer អាចបង្ក XSS វិញ។

### Example

```html
@defer (on viewport) {
  <app-heavy-chart [data]="chartData()" />
} @placeholder {
  <div class="chart-skeleton" aria-hidden="true"></div>
} @loading (minimum 300ms) {
  <p role="status">Loading chart…</p>
} @error {
  <p role="alert">Chart could not be loaded.</p>
}
```

### Code explanation

The chart code and rendering are deferred until the placeholder approaches the viewport. Placeholder, loading, and error states are distinct. Deferral improves initial work only if the deferred feature is not immediately required.

### Performance review checklist

- [ ] Measure before and after.
- [ ] Verify list identity and avoid needless object recreation.
- [ ] Check route chunks and initial bundle size.
- [ ] Remove duplicate HTTP subscriptions.
- [ ] Avoid layout shifts with explicit media dimensions.
- [ ] Test slow CPU/network and low-end mobile devices.
- [ ] Confirm SSR code does not directly assume `window` or `document`.
- [ ] Set a performance budget and monitor it in CI.

---

## Stage 11 — State management and scalable architecture

### English explanation

State management is about ownership, transitions, and synchronization—not about choosing a library first.

Classify state:

- local component state: menu open, selected tab;
- URL state: filters, pagination, selected resource;
- server state: tasks loaded from an API;
- feature workflow state: multi-step form, optimistic command status;
- global session state: authenticated user, locale, feature flags.

Start with local signals and route state. Add a feature service/store when multiple components coordinate complex transitions. Use NgRx or another event-driven store when auditability, effects, shared workflows, and team conventions justify its cost. Do not put every API response into a global store.

Organize primarily by business feature, not Angular file type:

```text
src/app/
├── core/                    # app bootstrap, global infrastructure
├── shared/                  # reusable UI and utilities, no feature ownership
├── features/
│   └── tasks/
│       ├── domain/          # business types and pure rules
│       ├── data-access/     # API DTOs, clients, repositories
│       ├── ui/              # reusable task presentation
│       ├── pages/           # routed orchestration components
│       └── task.routes.ts
└── app.routes.ts
```

### សេចក្តីពន្យល់ជាភាសាខ្មែរ

State management មិនមែនចាប់ផ្តើមដោយជ្រើស NgRx ឬ library ទេ។ ដំបូងត្រូវដឹងថា state នេះជារបស់អ្នកណា, ផ្លាស់ប្តូរដោយ event អ្វី និង sync ជាមួយ server យ៉ាងដូចម្តេច។

UI state តូចៗទុកនៅ component, shareable filter ទុកនៅ URL, server state មកពី API, workflow state គ្រប់គ្រងតាម feature និង session state ទើបអាចទូលំទូលាយ។ រៀប folder តាម business feature ដើម្បីឱ្យ boundary និង ownership ច្បាស់។

### Example: a small signal store

```ts
type LoadState = 'idle' | 'loading' | 'loaded' | 'error';

@Injectable()
export class TaskStore {
  private readonly api = inject(TaskApi);
  private readonly _tasks = signal<readonly Task[]>([]);
  private readonly _loadState = signal<LoadState>('idle');

  readonly tasks = this._tasks.asReadonly();
  readonly loadState = this._loadState.asReadonly();
  readonly openTasks = computed(() => this.tasks().filter(task => !task.completed));

  load(): void {
    if (this._loadState() === 'loading') return;
    this._loadState.set('loading');

    this.api.list().subscribe({
      next: tasks => {
        this._tasks.set(tasks);
        this._loadState.set('loaded');
      },
      error: () => this._loadState.set('error'),
    });
  }
}
```

### Code explanation

Mutable signals remain private. Consumers get readonly views and derived state. The store owns the loading transition and prevents duplicate concurrent loads. For a larger workflow, isolate RxJS effects, cancellation, retry, and command results instead of expanding one service forever.

### Architecture principles

- high cohesion inside a feature, low coupling between features;
- dependency direction toward stable domain rules;
- public APIs instead of deep imports;
- containers coordinate; presentational components render and emit intent;
- DTO mapping at system boundaries;
- pure business rules independent of Angular where practical;
- no circular feature dependencies;
- architecture rules enforced by linting and CI, not only documentation.

---

## Stage 12 — Internationalization, PWA, SSR, and advanced platform work

### English explanation

Internationalization includes translation, locale-aware dates/numbers/currency, plural rules, text expansion, right-to-left layout, and content ownership. Do not concatenate translated fragments. Keep stable message meaning and test long translations. Angular's built-in i18n is compile-time oriented; runtime libraries can fit products that switch language without rebuilding/reloading. Choose based on product requirements.

A PWA needs more than a service worker badge. Define offline behavior, cache invalidation, update UX, storage limits, background synchronization, and security. Never cache sensitive health or financial responses without an explicit threat and privacy review.

SSR requires request isolation. Avoid module-level mutable user state, browser-only globals during server execution, and leaking authentication context between requests. Choose rendering mode route by route based on SEO, personalization, freshness, and infrastructure cost.

### សេចក្តីពន្យល់ជាភាសាខ្មែរ

i18n មិនមែនបកប្រែអក្សរប៉ុណ្ណោះទេ។ វារួមមាន date, number, currency, plural, text វែងខ្លី និង RTL។ កុំភ្ជាប់បំណែកអក្សរដែលបានបកប្រែដោយខ្លួនឯង ព្រោះ grammar របស់ភាសានីមួយៗខុសគ្នា។

PWA ត្រូវកំណត់ offline behavior, cache update និង security ច្បាស់។ កុំ cache ទិន្នន័យ sensitive ដោយគ្មានការវាយតម្លៃ privacy។ SSR ត្រូវបំបែក state តាម request ដើម្បីកុំឱ្យទិន្នន័យ user ម្នាក់ទៅ user ម្នាក់ទៀត។

### Example

```html
<p i18n="Task count|Shows how many open tasks@@openTaskCount">
  {openCount(), plural,
    =0 {No open tasks}
    =1 {One open task}
    other {{{ openCount() }} open tasks}}
</p>
```

### Code explanation

The ICU plural expression lets translators provide grammatically correct forms for zero, one, and other quantities. The meaning, description, and stable ID help translation tooling and reviewers understand the message.

---

## Stage 13 — Senior Angular engineering

### English explanation

A senior Angular engineer is not the person who knows the most decorators. Seniority means reducing risk and increasing the team's ability to deliver.

Senior responsibilities include:

1. **Problem framing** — clarify users, constraints, failure modes, and success metrics before coding.
2. **Architecture** — create boundaries that let features change independently.
3. **Trade-offs** — explain benefits, costs, reversibility, and evidence.
4. **Quality strategy** — decide what to test, observe, secure, and automate.
5. **Performance ownership** — define budgets and monitor real users.
6. **Migration leadership** — upgrade incrementally with rollback and compatibility plans.
7. **Code review** — protect correctness and teach without optimizing for personal style.
8. **Team systems** — improve CI, generators, lint rules, documentation, and release safety.
9. **Incident response** — mitigate first, diagnose with evidence, document learning, prevent recurrence.
10. **Mentoring** — make other engineers more independent.

### សេចក្តីពន្យល់ជាភាសាខ្មែរ

Senior Angular engineer មិនមែនអ្នកចាំ decorator បានច្រើនជាងគេទេ។ Senior ត្រូវកាត់បន្ថយ risk និងធ្វើឱ្យក្រុមបញ្ចេញ feature បានល្អជាងមុន។ គាត់ត្រូវយល់ problem មុន code, រៀប boundary, ពន្យល់ trade-off, គ្រប់គ្រង test/security/performance, ដឹកនាំ migration និងបង្រៀនអ្នកដទៃឱ្យធ្វើការដោយឯករាជ្យ។

### Example: architecture decision record

```markdown
# ADR-0007: Keep task filters in the URL

## Context
Users must share and restore filtered task lists.

## Decision
Store status, owner, and page cursor in query parameters.

## Consequences
- Shared links reproduce the view.
- Browser back/forward works naturally.
- Components must parse and validate URL input.
- Sensitive filters must never be placed in the URL.
```

### Code/document explanation

The ADR records why a decision exists, not only what code was written. Consequences include costs, because every real architecture decision has trade-offs. A future engineer can revisit it when the context changes.

### Senior review questions

- What user problem does this abstraction solve today?
- Who owns this data and who may change it?
- What happens under slow network, duplicate click, refresh, offline mode, or partial failure?
- Can two requests race and overwrite one another?
- Is authorization enforced by the API?
- How will we observe failure in production?
- What is the migration and rollback path?
- Can a new teammate understand the feature boundary?
- Are we locking the system to a library without enough benefit?

---

## Stage 14 — Enterprise topics

### Micro-frontends

**English:** Use micro-frontends only when independently operating teams need independent delivery and the organization accepts duplicated runtime, design-system governance, cross-app navigation, observability, versioning, and integration complexity. A modular monolith is often cheaper.

**ខ្មែរ:** Micro-frontend សមស្របពេលក្រុមឯករាជ្យត្រូវ deploy ដាច់ដោយឡែកពិតៗ។ វាបន្ថែមភាពស្មុគស្មាញលើ shared dependency, design system, routing, authentication និង monitoring។ Modular monolith ជាច្រើនដងសាមញ្ញ និងថោកជាង។

**Example:** A shell owns authentication and top-level navigation; separately deployed remotes own bounded business capabilities, not random UI pieces.

**Explanation:** Splitting by business capability reduces cross-team changes. Splitting a single workflow among many remotes creates distributed coupling and fragile releases.

### Design systems

**English:** A design system combines tokens, accessible components, content guidance, documentation, testing, versioning, and governance. It is not merely a component folder.

**ខ្មែរ:** Design system រួមមាន design token, accessible component, guideline, documentation, test, version និង governance មិនមែនមានតែ UI component ទេ។

**Example:** Buttons expose intent (`primary`, `danger`) rather than arbitrary product-specific colors.

**Explanation:** Semantic APIs let the system evolve globally without every product choosing raw presentation values.

### Monorepos and boundaries

**English:** A monorepo can simplify atomic changes and shared tooling, but requires ownership and dependency rules. Libraries should expose deliberate public APIs and tags/lint rules should prevent forbidden feature imports.

**ខ្មែរ:** Monorepo ងាយកែ code ពាក់ព័ន្ធគ្នាក្នុង commit មួយ ប៉ុន្តែត្រូវមាន ownership និង dependency rule។ កុំឱ្យ feature import ចូលគ្នាគ្រប់ទីកន្លែង។

**Example:** `appointments` may depend on shared UI and patient contracts, but not deep-import private files from `billing`.

**Explanation:** Enforced boundaries prevent the repository from becoming a distributed big ball of mud.

### Upgrades and migrations

**English:** Keep Angular current through small, regular upgrades. Read release notes, run `ng update`, commit automated migrations separately when useful, fix warnings, test critical flows, compare bundles/performance, deploy progressively, and retain rollback.

**ខ្មែរ:** Upgrade តូចៗជាប្រចាំងាយជាងរំលងច្រើន version។ អាន release note, ប្រើ `ng update`, run test/build, ពិនិត្យ bundle និង deploy ជាបន្តបន្ទាប់ដោយមាន rollback។

**Example:** Upgrade framework/CLI first, then libraries, then optional modernizations such as signals or new control flow.

**Explanation:** Separating required compatibility work from optional refactoring makes failures easier to diagnose and rollback.

---

## Stage 15 — Interview preparation

### Beginner questions

1. What problem does Angular solve?
2. What is a standalone component?
3. Explain interpolation, property binding, and event binding.
4. What is the difference between `@if` and hiding with CSS?
5. Why does `@for` need a stable `track` expression?
6. How do inputs and outputs establish ownership?
7. What is dependency injection?
8. What is the difference between a service and a component?
9. What is a signal? What is a computed signal?
10. Why should templates stay simple?

### Mid-level questions

1. Compare signals and observables.
2. Compare `switchMap`, `concatMap`, `mergeMap`, and `exhaustMap` with product examples.
3. How do you prevent subscription leaks?
4. When should state live in the URL?
5. Why is a route guard not security?
6. How do typed reactive forms reduce defects?
7. How would you design server error handling?
8. How do lazy loading and `@defer` differ?
9. What causes duplicate HTTP requests?
10. How do you test a component without coupling to implementation?

### Senior questions

1. Design an Angular application for several teams and explain feature boundaries.
2. When is NgRx justified, and when is it harmful?
3. How would you diagnose poor interaction responsiveness in production?
4. Design authentication for CSR and SSR without leaking tokens or user state.
5. How would you migrate a large NgModule application toward standalone and signals?
6. How do you prevent race conditions in autosave and optimistic updates?
7. When would you choose CSR, SSR, prerendering, or hybrid rendering?
8. What governance is needed for a design system?
9. When are micro-frontends worth their cost?
10. Describe an incident you would prevent through observability and architecture.

### Strong-answer framework

For a senior interview answer:

1. clarify requirements and constraints;
2. name the important failure modes;
3. present the simplest viable design;
4. explain alternatives and trade-offs;
5. cover security, performance, testing, observability, and rollout;
6. state what evidence would cause the decision to change.

---

## Project ladder

### Project 1 — Task tracker (Beginner)

Build components, signals, filters, persistence, forms, and tests. No backend initially.

**Required:** semantic UI, empty/error states, keyboard support, unit/component tests.

### Project 2 — Product catalog (Junior)

Add router, lazy pages, HTTP, search cancellation, pagination in URL, detail page, and reusable UI.

**Required:** API mapping, loading skeleton, retry policy, route tests, responsive design.

### Project 3 — Booking application (Mid-level)

Build authentication integration, timezone-aware availability, multi-step typed form, race/conflict handling, and E2E tests.

**Required:** server validation mapping, idempotent booking command, optimistic concurrency, accessible calendar, observability.

### Project 4 — Enterprise workspace (Senior)

Create several bounded features, role-aware navigation, design system, SSR for public pages, CSR for authenticated pages, feature flags, monitoring, and CI budgets.

**Required:** ADRs, architecture lint rules, threat model, performance budget, progressive deployment, migration plan, incident runbook.

### Definition of done for every project

- [ ] Requirements and out-of-scope items are written.
- [ ] Feature boundaries and state ownership are clear.
- [ ] Errors, empty states, slow network, and duplicate actions are handled.
- [ ] Keyboard and screen-reader basics work.
- [ ] Tests protect important behavior.
- [ ] No secrets or sensitive data are logged or committed.
- [ ] Production build passes with budgets.
- [ ] README explains setup, architecture, trade-offs, and limitations.
- [ ] I can demo and explain the project without reading the code.

---

## 24-week study plan

| Weeks | Focus | Deliverable |
|---|---|---|
| 1–2 | Web + TypeScript prerequisites | Typed JavaScript exercises |
| 3–4 | CLI, components, templates | Task tracker UI |
| 5–6 | Communication, directives, pipes, DI | Reusable component set |
| 7–9 | Signals and RxJS | Debounced/cancellable search |
| 10–11 | Router and forms | Multi-page typed form |
| 12–13 | HTTP, errors, auth concepts | API-backed catalog |
| 14–15 | Unit, component, and E2E testing | Tested critical flow |
| 16–17 | Accessibility and performance | Audit and improvement report |
| 18–19 | Architecture and state | Feature-based refactor + ADR |
| 20 | i18n and rendering | EN/KH localized route |
| 21–22 | Booking capstone | Conflict-safe booking flow |
| 23 | Security, observability, deployment | Threat model + dashboard plan |
| 24 | Interview and review | Demo, system design, mock interview |

## Progress tracker

| Stage | Status | Confidence | Evidence |
|---|---|---|---|
| 0. Prerequisites | Not started | Learning | |
| 1. Setup and CLI | Not started | Learning | |
| 2. Components/templates | Not started | Learning | |
| 3. Communication/directives/pipes | Not started | Learning | |
| 4. Dependency injection | Not started | Learning | |
| 5. Signals and RxJS | Not started | Learning | |
| 6. Routing | Not started | Learning | |
| 7. Forms | Not started | Learning | |
| 8. HTTP/auth/errors | Not started | Learning | |
| 9. Testing/debugging | Not started | Learning | |
| 10. Performance/a11y/security | Not started | Learning | |
| 11. State/architecture | Not started | Learning | |
| 12. i18n/PWA/SSR | Not started | Learning | |
| 13. Senior engineering | Not started | Learning | |
| 14. Enterprise topics | Not started | Learning | |
| 15. Interview preparation | Not started | Learning | |

## Angular command cheat sheet

```bash
ng new app-name --routing --style=scss --strict
ng serve
ng generate component features/orders/pages/order-list
ng generate service features/orders/data-access/order-api
ng generate guard core/auth/auth
ng test
ng build
ng update
ng add @angular/ssr
ng add @angular/pwa
```

## Rules to remember

1. Learn the browser and TypeScript, not only Angular APIs.
2. Keep state ownership explicit.
3. Prefer modern standalone APIs for new code.
4. Use signals for synchronous state and RxJS for asynchronous streams/composition.
5. Put shareable view state in the URL.
6. Treat frontend authorization as UX; enforce security on the server.
7. Measure performance before optimizing.
8. Test behavior and critical user journeys.
9. Design for loading, empty, error, offline, duplicate action, and conflict states.
10. Add abstractions only when repeated change or complexity proves the need.
11. Keep features cohesive and dependency direction enforceable.
12. A senior engineer improves the whole delivery system, not only their own code.

## References

- [Angular documentation](https://angular.dev/)
- [Angular tutorials](https://angular.dev/tutorials)
- [Angular versioning and releases](https://angular.dev/reference/releases)
- [Angular roadmap](https://angular.dev/roadmap)
- [Angular style guide](https://angular.dev/style-guide)
- [Angular security guide](https://angular.dev/best-practices/security)
- [Angular accessibility guide](https://angular.dev/best-practices/a11y)
- [Angular performance guide](https://angular.dev/best-practices/runtime-performance)
- [RxJS documentation](https://rxjs.dev/)
- [TypeScript handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Web.dev performance](https://web.dev/learn/performance/)
- [WCAG overview](https://www.w3.org/WAI/standards-guidelines/wcag/)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)

## Review

- Last reviewed: 2026-09-02
- Target Angular: 22+
- Confidence: learning
- Next action: complete Stage 0 prerequisites and create the Task Tracker project.
