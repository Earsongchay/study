import { provideHttpClient } from '@angular/common/http'
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing'
import { TestBed } from '@angular/core/testing'
import { firstValueFrom } from 'rxjs'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { TaskApiService } from '../task-api.service'

describe('TaskApiService', () => {
  let service: TaskApiService
  let http: HttpTestingController

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        TaskApiService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    })
    service = TestBed.inject(TaskApiService)
    http = TestBed.inject(HttpTestingController)
  })

  afterEach(() => http.verify())

  it('loads and maps task DTOs', async () => {
    const resultPromise = firstValueFrom(service.list())

    const request = http.expectOne('/api/tasks')
    expect(request.request.method).toBe('GET')
    request.flush([
      { id: 'task-1', title: 'HTTP test', completed_at: null },
    ])

    await expect(resultPromise).resolves.toEqual([
      { id: 'task-1', title: 'HTTP test', completed: false },
    ])
  })

  it('sends the create request', async () => {
    const resultPromise = firstValueFrom(service.create({ title: 'New task' }))

    const request = http.expectOne('/api/tasks')
    expect(request.request.method).toBe('POST')
    expect(request.request.body).toEqual({ title: 'New task' })
    request.flush(
      { id: 'task-2', title: 'New task', completed_at: null },
      { status: 201, statusText: 'Created' },
    )

    await expect(resultPromise).resolves.toMatchObject({ id: 'task-2' })
  })

  it('surfaces a service error', async () => {
    const resultPromise = firstValueFrom(service.list())
    http.expectOne('/api/tasks').flush(
      { code: 'SERVICE_UNAVAILABLE' },
      { status: 503, statusText: 'Service Unavailable' },
    )

    await expect(resultPromise).rejects.toMatchObject({ status: 503 })
  })
})
