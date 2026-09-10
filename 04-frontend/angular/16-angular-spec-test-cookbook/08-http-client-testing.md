# 08 — HTTP Client Testing

## Setup

```ts
import { provideHttpClient } from '@angular/common/http'
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing'

beforeEach(() => {
  TestBed.configureTestingModule({
    providers: [
      TaskApiService,
      provideHttpClient(),
      provideHttpClientTesting(),
    ],
  })
})

afterEach(() => TestBed.inject(HttpTestingController).verify())
```

Provider order matters: the testing provider must override the real HTTP backend.

## GET request

```ts
it('loads and maps tasks', async () => {
  const service = TestBed.inject(TaskApiService)
  const http = TestBed.inject(HttpTestingController)
  const resultPromise = firstValueFrom(service.list())

  const request = http.expectOne('/api/tasks')
  expect(request.request.method).toBe('GET')
  request.flush([
    { id: 'task-1', title: 'Learn HTTP testing', completed_at: null },
  ])

  await expect(resultPromise).resolves.toEqual([
    { id: 'task-1', title: 'Learn HTTP testing', completed: false },
  ])
})
```

Call the service before `expectOne`; the Observable must be subscribed (`firstValueFrom` does this) before Angular sends the request.

## POST body and headers

```ts
const resultPromise = firstValueFrom(service.create({ title: 'New task' }))

const request = http.expectOne('/api/tasks')
expect(request.request.method).toBe('POST')
expect(request.request.body).toEqual({ title: 'New task' })
expect(request.request.headers.get('Content-Type')).toBe('application/json')

request.flush({ id: 'task-2', title: 'New task', completed_at: null }, { status: 201, statusText: 'Created' })
await expect(resultPromise).resolves.toMatchObject({ id: 'task-2' })
```

## Query parameters

```ts
const request = http.expectOne(req =>
  req.url === '/api/tasks' &&
  req.params.get('cursor') === 'next-1' &&
  req.params.get('limit') === '20',
)
```

## Backend error

```ts
const resultPromise = firstValueFrom(service.list())
const request = http.expectOne('/api/tasks')
request.flush(
  { code: 'SERVICE_UNAVAILABLE' },
  { status: 503, statusText: 'Service Unavailable' },
)

await expect(resultPromise).rejects.toMatchObject({ status: 503 })
```

## Network error

```ts
const resultPromise = firstValueFrom(service.list())
const request = http.expectOne('/api/tasks')
request.error(new ProgressEvent('network error'))

await expect(resultPromise).rejects.toBeDefined()
```

## Multiple requests

```ts
const requests = http.match('/api/tasks')
expect(requests).toHaveLength(2)
requests[0].flush(firstResponse)
requests[1].flush(secondResponse)
```

Never leave requests unflushed unless the test intentionally verifies cancellation; `verify()` detects leaks.
