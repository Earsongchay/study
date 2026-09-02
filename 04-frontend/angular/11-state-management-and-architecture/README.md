# Stage 11 — State Management and Architecture

## Goal

Make state ownership explicit, create enforceable feature boundaries, and add store complexity only when justified.

## English explanation

State management is the design of ownership, transitions, synchronization, and recovery. A library is secondary.

Classify state before storing it:

- local UI state: expanded panel, selected tab;
- URL state: filter, sorting, pagination, selected resource;
- server state: API data, freshness, cache, errors;
- feature workflow state: multi-step command or optimistic update;
- session/global state: current identity, locale, feature flags.

Keep state in the narrowest owner that serves its consumers. Start with component signals and URL state. Add a feature store when several components coordinate meaningful transitions. Use NgRx/event-driven state when auditability, complex effects, many contributors, and team conventions justify its boilerplate and indirection.

Structure code by business feature. Angular file-type folders (`components/`, `services/`) mix unrelated business capabilities and make ownership unclear.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

State management គឺការកំណត់ម្ចាស់ state, transition, sync និង recovery មិនមែនការជ្រើស library មុនទេ។ UI state តូចទុកក្នុង component, shareable state ទុកក្នុង URL, server state មកពី API, workflow state ទុកក្នុង feature និង global state តែអ្វីដែលពិតជាទូទាំង app។

ទុក state នៅ scope តូចបំផុតដែលគ្រប់ consumer។ ចាប់ផ្តើមដោយ signal និង URL។ បន្ថែម feature store ពេល component ច្រើនត្រូវ coordinate flow ស្មុគស្មាញ។ ប្រើ NgRx ពេល benefit ដូចជា event audit និង effect governance លើស cost។

## Ownership flow

```mermaid
flowchart TD
    E["User/domain event"] --> F["Feature facade/store"]
    F --> R["Pure transition/rule"]
    F --> A["API/repository effect"]
    R --> S["Feature state"]
    A -->|"success or failure"| F
    S --> V["Readonly selectors/signals"]
    V --> C["Components"]
```

## Feature-first structure

```text
src/app/
├── core/                         # app-wide infrastructure
├── shared/                       # reusable UI/utilities with no feature ownership
├── features/
│   └── tasks/
│       ├── domain/               # pure types and rules
│       ├── data-access/          # DTOs, repositories, adapters
│       ├── application/          # use cases, facade/store
│       ├── ui/                   # task-specific presentation
│       ├── pages/                # routed orchestration
│       ├── public-api.ts
│       └── task.routes.ts
└── app.routes.ts
```

## Example: feature signal store

```ts
type TaskState = Readonly<{
  status: 'idle' | 'loading' | 'loaded' | 'error';
  tasks: readonly Task[];
  error?: string;
}>;

const initialState: TaskState = { status: 'idle', tasks: [] };

@Injectable()
export class TaskStore {
  private readonly repository = inject(TASK_REPOSITORY);
  private readonly state = signal(initialState);

  readonly status = computed(() => this.state().status);
  readonly tasks = computed(() => this.state().tasks);
  readonly openTasks = computed(() =>
    this.tasks().filter(task => !task.completed),
  );

  load(): void {
    if (this.status() === 'loading') return;
    this.state.update(state => ({ ...state, status: 'loading', error: undefined }));

    this.repository.list().subscribe({
      next: tasks => this.state.set({ status: 'loaded', tasks }),
      error: () => this.state.update(state => ({
        ...state,
        status: 'error',
        error: 'Tasks could not be loaded',
      })),
    });
  }
}
```

## Code explanation

- Mutable state is private; components receive readonly derived signals.
- Async status is explicit instead of several contradictory booleans.
- The repository contract isolates transport.
- Route scope can destroy this store when the feature is left.
- A production store must define refresh, stale data, retry, cancellation, and user/session changes.

## NgRx decision guide

Use it when several of these are true:

- workflows span many components/features;
- events and transitions need traceability;
- side effects need a consistent team pattern;
- undo/redo, offline queues, or time-travel debugging are valuable;
- many developers benefit from strict conventions.

Avoid it when local signals and a feature service express the flow clearly. Do not introduce a global event system to manage a modal toggle.

## Boundary enforcement

Documentation alone decays. Enforce allowed dependencies with lint rules, project tags, public APIs, circular-dependency checks, tests, and code ownership.

## What developers often miss

1. **Server state is not ordinary client state.** It has freshness, ownership, invalidation, and conflict semantics.
2. **Global store does not mean single source of truth** if forms and URL copy the same values independently.
3. **Selectors must remain pure.** Side effects in selectors make reads change the system.
4. **Optimistic updates need rollback or reconciliation.** Keep enough information to recover.
5. **Entity normalization is not always beneficial.** Use it when relationships and updates justify it.
6. **A facade can become a god service.** Split by cohesive use cases and boundaries.
7. **Deep imports bypass architecture.** Export intentional public APIs.
8. **Shared is not a dumping ground.** Code belongs there only when ownership is truly cross-feature.
9. **Feature events should use domain language.** `AppointmentBooked` is clearer than `SetDataSuccess`.
10. **State must reset on identity changes.** Logging out or switching tenant must clear user-scoped caches.

## Exercises

- [ ] Classify every state value in the practice app.
- [ ] Move shareable filters from a store into the URL.
- [ ] Build a route-scoped signal store with explicit async state.
- [ ] Write an ADR deciding for or against NgRx.
- [ ] Add a lint rule that prevents one feature deep-importing another.

## Interview checks

- When is NgRx justified?
- Where should server data live?
- What makes a feature boundary enforceable?
- How do you handle optimistic update failure?
- Why can a shared folder become harmful?

## Completion evidence

Refactor a feature-first application with documented state ownership, route-scoped store, public APIs, and automated dependency rules.
