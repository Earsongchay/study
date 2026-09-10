# 11 — RxJS and Async Behavior

## Observable result

```ts
it('maps DTOs', async () => {
  const result = firstValueFrom(service.tasks$)
  source.next([{ id: '1', completed_at: null }])

  await expect(result).resolves.toEqual([{ id: '1', completed: false }])
})
```

## Multiple emissions

```ts
it('emits loading then data', async () => {
  const values: ViewState[] = []
  const subscription = service.state$.subscribe(value => values.push(value))

  source.next([{ id: '1' }])

  expect(values).toEqual([
    { status: 'loading' },
    { status: 'success', tasks: [{ id: '1' }] },
  ])
  subscription.unsubscribe()
})
```

Prefer `firstValueFrom`, `take`, or explicit cleanup so subscriptions do not leak.

## Cancellation with `switchMap`

```ts
it('keeps only the newest search result', () => {
  const first = new Subject<Task[]>()
  const second = new Subject<Task[]>()
  repository.search
    .mockReturnValueOnce(first)
    .mockReturnValueOnce(second)

  component.query.set('old')
  component.query.set('new')

  second.next([{ id: 'new', title: 'New result' }])
  first.next([{ id: 'old', title: 'Old result' }])

  expect(component.results()).toEqual([{ id: 'new', title: 'New result' }])
})
```

Control sources explicitly rather than relying on real delays.

## Fake time

```ts
it('debounces search by 300 ms', async () => {
  vi.useFakeTimers()
  component.query.set('cardiology')

  expect(repository.search).not.toHaveBeenCalled()
  await vi.advanceTimersByTimeAsync(299)
  expect(repository.search).not.toHaveBeenCalled()

  await vi.advanceTimersByTimeAsync(1)
  expect(repository.search).toHaveBeenCalledWith('cardiology')
})
```

Angular's `fakeAsync`/`tick` utilities are still useful for Angular-managed Zone-based async code:

```ts
it('updates after delay', fakeAsync(() => {
  service.start()
  tick(300)
  expect(service.ready()).toBe(true)
}))
```

Do not mix Vitest fake timers and Angular `fakeAsync` in the same test.

## Cleanup with `DestroyRef`

```ts
const fixture = TestBed.createComponent(StreamComponent)
await fixture.whenStable()
fixture.destroy()

source.next('after destroy')
expect(sideEffect).not.toHaveBeenCalled()
```

Test cleanup when subscriptions, timers, observers, or global listeners could leak—not for every trivial component.
