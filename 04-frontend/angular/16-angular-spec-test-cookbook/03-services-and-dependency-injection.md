# 03 — Services and Dependency Injection

## Service without Angular dependencies

```ts
it('adds two values', () => {
  const service = new CalculatorService()
  expect(service.add(2, 3)).toBe(5)
})
```

## Service using `inject`

```ts
@Injectable({ providedIn: 'root' })
export class GreetingService {
  private readonly locale = inject(LOCALE_ID)

  greeting() {
    return this.locale === 'fr' ? 'Bonjour' : 'Hello'
  }
}
```

```ts
describe('GreetingService', () => {
  it('uses the configured locale', () => {
    TestBed.configureTestingModule({
      providers: [
        GreetingService,
        { provide: LOCALE_ID, useValue: 'fr' },
      ],
    })

    expect(TestBed.inject(GreetingService).greeting()).toBe('Bonjour')
  })
})
```

## Replace a dependency

```ts
const taskRepository = {
  list: vi.fn().mockResolvedValue([{ id: '1', title: 'Test' }]),
}

TestBed.configureTestingModule({
  providers: [
    TaskService,
    { provide: TASK_REPOSITORY, useValue: taskRepository },
  ],
})

const service = TestBed.inject(TaskService)
await expect(service.list()).resolves.toHaveLength(1)
expect(taskRepository.list).toHaveBeenCalledOnce()
```

## Run a functional injectable

```ts
const result = TestBed.runInInjectionContext(() => permissionGuard(route, state))
```

This is useful for functions that call `inject()`, including guards and interceptors. It only establishes the synchronous injection context; asynchronous work must not call `inject()` later.

## Override after shared setup

```ts
beforeEach(() => {
  TestBed.configureTestingModule({ providers: [FeatureService] })
})

it('uses an error repository', () => {
  TestBed.overrideProvider(TASK_REPOSITORY, {
    useValue: { list: vi.fn().mockRejectedValue(new Error('offline')) },
  })

  const service = TestBed.inject(FeatureService)
  // assertion...
})
```

Override providers before creating a component or injecting the frozen graph.

## Spy on a real boundary

```ts
const analytics = TestBed.inject(AnalyticsService)
const track = vi.spyOn(analytics, 'track').mockReturnValue(undefined)

service.completeTask('task-1')

expect(track).toHaveBeenCalledWith('task_completed', { taskId: 'task-1' })
```

Prefer fakes or injected ports when a test needs many spy behaviors. Restore spies after each test.
