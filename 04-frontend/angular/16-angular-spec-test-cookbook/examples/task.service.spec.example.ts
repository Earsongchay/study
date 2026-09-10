import { TestBed } from '@angular/core/testing'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { TASK_REPOSITORY, type TaskRepository } from '../task.repository'
import { TaskService } from '../task.service'

describe('TaskService', () => {
  const repository: Pick<TaskRepository, 'list' | 'complete'> = {
    list: vi.fn(),
    complete: vi.fn(),
  }

  let service: TaskService

  beforeEach(() => {
    vi.mocked(repository.list).mockReset()
    vi.mocked(repository.complete).mockReset()

    TestBed.configureTestingModule({
      providers: [
        TaskService,
        { provide: TASK_REPOSITORY, useValue: repository },
      ],
    })

    service = TestBed.inject(TaskService)
  })

  it('returns tasks from the repository', async () => {
    vi.mocked(repository.list).mockResolvedValue([
      { id: 'task-1', title: 'Learn Angular specs', completed: false },
    ])

    await expect(service.list()).resolves.toEqual([
      { id: 'task-1', title: 'Learn Angular specs', completed: false },
    ])
  })

  it('completes through the repository boundary', async () => {
    vi.mocked(repository.complete).mockResolvedValue(undefined)

    await service.complete('task-1')

    expect(repository.complete).toHaveBeenCalledOnce()
    expect(repository.complete).toHaveBeenCalledWith('task-1')
  })
})
