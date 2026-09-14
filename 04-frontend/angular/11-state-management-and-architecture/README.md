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

A signal-based store and NgRx differ along one axis: how much structure is imposed on a state transition. A signal store lets any method mutate its private signal directly — the transition is just a function call and an assignment, with nothing forcing it to be named, logged, or replayable. NgRx routes every transition through a dispatched action and a pure reducer, so each change becomes a discrete, inspectable event with a name, a payload, and a single place that decides how it applies. Neither position is universally correct: the right choice depends on how much the team actually needs enforced traceability of every state change — for debugging, auditing, undo/redo, or many contributors coordinating on shared state — versus how much it values avoiding the extra ceremony that traceability costs.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

State management គឺការកំណត់ម្ចាស់ state, transition, sync និង recovery មិនមែនការជ្រើស library មុនទេ។ UI state តូចទុកក្នុង component, shareable state ទុកក្នុង URL, server state មកពី API, workflow state ទុកក្នុង feature និង global state តែអ្វីដែលពិតជាទូទាំង app។

ទុក state នៅ scope តូចបំផុតដែលគ្រប់ consumer។ ចាប់ផ្តើមដោយ signal និង URL។ បន្ថែម feature store ពេល component ច្រើនត្រូវ coordinate flow ស្មុគស្មាញ។ ប្រើ NgRx ពេល benefit ដូចជា event audit និង effect governance លើស cost។

Signal store និង NgRx ខុសគ្នាត្រង់ axis មួយ គឺតើ transition នីមួយៗត្រូវការ structure ប៉ុន្មាន។ Signal store អនុញ្ញាតឱ្យ method ណាមួយ mutate private signal ដោយផ្ទាល់ transition គ្រាន់ជា function call មួយ ដោយគ្មានអ្វីបង្ខំឱ្យវាមាន name, log ឬ replay បាន។ NgRx បញ្ជូន transition គ្រប់ដងឆ្លងកាត់ dispatched action និង pure reducer ដូច្នេះការផ្លាស់ប្តូរនីមួយៗក្លាយជា event ដែល inspect បាន មាន name, payload ច្បាស់លាស់។ គ្មានជម្រើសមួយណាត្រឹមត្រូវជាទូទៅទេ ការសម្រេចចិត្តអាស្រ័យលើថាតើ team ត្រូវការ traceability នៃរាល់ state change ប៉ុន្មាន (សម្រាប់ debug, audit, undo/redo ឬ contributor ច្រើននាក់សម្របសម្រួលលើ state រួម) ធៀបនឹងតម្លៃថ្លៃនៃ ceremony បន្ថែម។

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
- When `load()` runs and `this.repository.list()` emits an array of, say, three tasks, the `next` callback calls `this.state.set({ status: 'loaded', tasks })`; because `state` is a signal, that single write immediately recomputes `status()`, `tasks()`, and `openTasks()` for every consuming template, with no manual change-detection call needed.
- A newcomer would likely model loading with separate booleans such as `isLoading` and `hasError` instead of one `status` field, which lets contradictory combinations occur (both `true` at once); the single `status` union makes invalid combinations unrepresentable because only one value can be active at any time.

## NgRx decision guide

Use it when several of these are true:

- workflows span many components/features;
- events and transitions need traceability;
- side effects need a consistent team pattern;
- undo/redo, offline queues, or time-travel debugging are valuable;
- many developers benefit from strict conventions.

Avoid it when local signals and a feature service express the flow clearly. Do not introduce a global event system to manage a modal toggle.

## Example: the same feature with NgRx

```ts
export const completeTask = createAction(
  '[Task] Complete Task',
  props<{ id: string }>(),
);

export const taskReducer = createReducer(
  initialState,
  on(completeTask, (state, { id }) => ({
    ...state,
    tasks: state.tasks.map(task =>
      task.id === id ? { ...task, completed: true } : task,
    ),
  })),
);

export const selectCompletedCount = createSelector(
  selectTaskState,
  state => state.tasks.filter(task => task.completed).length,
);
```

```ts
store.dispatch(completeTask({ id: task.id }));
```

Same outcome as `TaskStore` marking a task done, but reached with more ceremony: the action is a named, serializable record of intent; the reducer is a pure function with no side effects of its own; and the selector recomputes only from state. In exchange for that ceremony, every transition is now an inspectable, replayable event — a debugger, a time-travel tool, or an audit log can show exactly which `completeTask` actions fired, in what order, and reconstruct the state from the action log alone, which a direct signal write cannot offer.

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

## Check yourself

<details>
<summary>Q1: In the `TaskStore` example, why is the `state` signal kept private while `status`, `tasks`, and `openTasks` are exposed as computed signals?</summary>

So components can only read derived, readonly state and cannot mutate the store directly — every mutation must go through the store's own methods.

</details>

<details>
<summary>Q2: Why does `load()` check `if (this.status() === 'loading') return;` before starting a new request?</summary>

To prevent a duplicate concurrent load when `load()` is called again while a previous request is still in flight.

</details>

<details>
<summary>Q3: What distinguishes local UI state, URL state, and server state in this stage's classification?</summary>

Local UI state is ephemeral and component-scoped (e.g., an expanded panel); URL state is shareable/navigable (e.g., filters, sorting); server state is API data with its own freshness, caching, and error concerns.

</details>

<details>
<summary>Q4: Why can a global store still fail to be a "single source of truth" even though it is centralized?</summary>

If forms or the URL independently copy the same values instead of deriving them from the store, those copies can drift out of sync with it.

</details>

## Review again

Before rereading this stage, explain its core idea out loud in your own words and note exactly where you stall — that gap is what to restudy. Then answer the Check Yourself questions from memory. Revisit this stage again in 1 day, 1 week, and 1 month.

## Completion evidence

Refactor a feature-first application with documented state ownership, route-scoped store, public APIs, and automated dependency rules.
