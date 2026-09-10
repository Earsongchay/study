# 12 — Interceptors, Errors, and Global State

## Functional auth interceptor

```ts
beforeEach(() => {
  TestBed.configureTestingModule({
    providers: [
      { provide: SESSION_TOKEN, useValue: 'token-123' },
      provideHttpClient(withInterceptors([authInterceptor])),
      provideHttpClientTesting(),
    ],
  })
})

it('adds the authorization header', () => {
  const client = TestBed.inject(HttpClient)
  const http = TestBed.inject(HttpTestingController)

  client.get('/api/me').subscribe()

  const request = http.expectOne('/api/me')
  expect(request.request.headers.get('Authorization')).toBe('Bearer token-123')
  request.flush({ id: 'user-1' })
})
```

## XSRF/cookie behavior

Do not assume jsdom fully proves browser cookie and cross-origin policy. Unit-test header/decision logic, then keep a browser/E2E test for real session, SameSite, redirect, and CSRF integration.

## Error handler

```ts
it('reports unexpected errors', () => {
  const reporter = { capture: vi.fn() }
  TestBed.configureTestingModule({
    providers: [
      { provide: ErrorReporter, useValue: reporter },
      { provide: ErrorHandler, useClass: GlobalErrorHandler },
    ],
  })

  TestBed.inject(ErrorHandler).handleError(new Error('boom'))

  expect(reporter.capture).toHaveBeenCalledWith(
    expect.objectContaining({ message: 'boom' }),
  )
})
```

## Signal store

```ts
it('updates tasks immutably', () => {
  const store = TestBed.inject(TaskStore)
  const first = store.tasks()

  store.add({ id: 'task-1', title: 'Test', completed: false })

  expect(store.tasks()).toEqual([{ id: 'task-1', title: 'Test', completed: false }])
  expect(store.tasks()).not.toBe(first)
})
```

## Render a store consumer

```ts
it('shows store updates', async () => {
  const fixture = TestBed.createComponent(TaskCounterComponent)
  const store = TestBed.inject(TaskStore)
  await fixture.whenStable()

  store.add(task)
  await fixture.whenStable()

  expect(fixture.nativeElement.textContent).toContain('1 task')
})
```

Unit-test every state transition through public actions, then add a smaller number of component integration tests proving consumers observe changes.

## Reset global/singleton state

Create a fresh TestBed/store per test. Clear browser storage and reset module-level fakes. A suite that passes only in one order is defective.
