# Stage 05 — Signals, RxJS, and Asynchronous State

## Goal

Use signals for synchronous state, RxJS for time-based async workflows, and select concurrency deliberately.

## English explanation

A signal always has a current synchronous value. A computed signal derives and memoizes a value from signals it reads. An effect performs a side effect when reactive dependencies change, but it should be used sparingly.

An observable represents zero or more values over time and may complete or fail. It fits HTTP composition, websockets, router events, retries, cancellation, and coordination among asynchronous sources.

Signals and observables are complementary. Keep an observable pipeline where cancellation, timing, or error channels matter; convert at the view boundary when a current value improves template use.

The most important RxJS skill is choosing a flattening operator as a product concurrency policy:

- `switchMap`: replace/cancel stale work;
- `concatMap`: queue and preserve order;
- `mergeMap`: run concurrently;
- `exhaustMap`: ignore new triggers while busy.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Signal មាន current value ជានិច្ច។ `computed` គណនា value ចេញពី signal ផ្សេង និង cache តាម dependency។ `effect` សម្រាប់ side effect ប៉ុន្តែមិនគួរប្រើជំនួស data flow ធម្មតាទេ។

Observable តំណាងឱ្យ value/event តាមពេលវេលា ហើយអាច complete ឬ error។ វាសមស្របសម្រាប់ HTTP, websocket, retry, cancel និង combine async source។ Operator ដូចជា `switchMap` មិនមែន syntax ប៉ុណ្ណោះទេ—វាកំណត់ថា app ដោះស្រាយការងារដែលប៉ះគ្នាយ៉ាងដូចម្តេច។

## Reactive flow

```mermaid
sequenceDiagram
    participant U as User typing
    participant Q as Query stream
    participant A as API
    participant V as Results signal
    U->>Q: "ang"
    Q->>A: request ang
    U->>Q: "angular"
    Q-->>A: cancel stale request
    Q->>A: request angular
    A-->>V: latest results
```

## Example: cancellable search

```ts
@Component({
  imports: [ReactiveFormsModule],
  template: `
    <label for="query">Search</label>
    <input id="query" [formControl]="query" />

    @for (task of results(); track task.id) {
      <p>{{ task.title }}</p>
    } @empty {
      <p>No matching tasks.</p>
    }
  `,
})
export class TaskSearch {
  private readonly api = inject(TaskApi);
  readonly query = new FormControl('', { nonNullable: true });

  readonly results = toSignal(
    this.query.valueChanges.pipe(
      map(value => value.trim()),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(query =>
        query.length < 2 ? of([]) : this.api.search(query),
      ),
      catchError(() => of([])),
    ),
    { initialValue: [] },
  );
}
```

## Code explanation

- Trimming happens before comparison so equivalent input does not refetch.
- Debouncing reduces requests while the user types.
- `switchMap` ensures older search responses cannot replace newer results.
- `toSignal` subscribes in the injection lifecycle and exposes current results.
- Returning `[]` on error is simple but loses error meaning; production UI should model an explicit error state.

## Model async state explicitly

```ts
type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };
```

This union prevents impossible combinations such as `loading=true`, `error` present, and stale `data` with unknown meaning.

## Operator decision table

| Product action | Operator | Reason |
|---|---|---|
| live search | `switchMap` | stale request no longer matters |
| ordered offline writes | `concatMap` | order must be preserved |
| load independent thumbnails | `mergeMap` with limit | safe concurrency |
| submit payment/booking button | `exhaustMap` plus server idempotency | ignore repeated clicks while active |

## Cleanup and interop

Use the async pipe, `toSignal`, or `takeUntilDestroyed` so subscriptions follow Angular lifecycle. Manual subscriptions are valid for imperative effects, but every subscription needs explicit ownership and termination reasoning.

## What developers often miss

1. **Nested subscriptions hide ordering and cancellation.** Compose with operators.
2. **`switchMap` cancellation does not undo a server write.** Use it mainly where stale operations may be abandoned safely.
3. **`shareReplay` is a cache decision.** Define lifetime, invalidation, error behavior, and user scope.
4. **Effects can create loops.** If an effect writes a signal it reads, question the design.
5. **Copying computed state causes drift.** Derive rather than synchronize duplicate writable state.
6. **Errors terminate observable chains.** Catch at the boundary where recovery meaning is known.
7. **Retrying non-idempotent writes can duplicate work.** Backend idempotency keys matter.
8. **Debounce is not cancellation.** Both solve different problems.
9. **Observable completion is not guaranteed.** Websockets and event streams can live indefinitely.

## Exercises

- [ ] Implement search with loading, empty, success, and error states.
- [ ] Demonstrate all four flattening operators with delayed mock requests.
- [ ] Replace a nested subscription with one pipeline.
- [ ] Build a retry policy that retries only safe transient errors.
- [ ] Convert an observable to a signal and explain lifecycle cleanup.

## Interview checks

- Compare signals and observables.
- Explain all four flattening operators using product behavior.
- Why can `shareReplay` return another user's cached data?
- What is wrong with storing a computed value in another writable signal?
- How do you prevent subscription leaks?

## Completion evidence

Build a cancellable search and a duplicate-safe submit flow, then write tests proving the chosen concurrency behavior.

