import { TestBed } from '@angular/core/testing'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { TaskRepository } from '../task.repository'
import { TaskFormComponent } from '../task-form.component'

describe('TaskFormComponent', () => {
  const repository = {
    create: vi.fn(),
  }

  beforeEach(() => {
    repository.create.mockReset()
    TestBed.configureTestingModule({
      imports: [TaskFormComponent],
      providers: [{ provide: TaskRepository, useValue: repository }],
    })
  })

  it('shows an accessible error for a blank title', async () => {
    const fixture = TestBed.createComponent(TaskFormComponent)
    await fixture.whenStable()

    fixture.nativeElement.querySelector('button[type="submit"]').click()
    await fixture.whenStable()

    const input = fixture.nativeElement.querySelector('#task-title') as HTMLInputElement
    const alert = fixture.nativeElement.querySelector('[role="alert"]')
    expect(input.getAttribute('aria-invalid')).toBe('true')
    expect(alert?.textContent).toContain('Title is required')
    expect(repository.create).not.toHaveBeenCalled()
  })

  it('submits a trimmed valid title', async () => {
    repository.create.mockResolvedValue({ id: 'task-1' })
    const fixture = TestBed.createComponent(TaskFormComponent)
    await fixture.whenStable()

    const input = fixture.nativeElement.querySelector('#task-title') as HTMLInputElement
    input.value = '  Learn TestBed  '
    input.dispatchEvent(new Event('input'))
    fixture.nativeElement.querySelector('button[type="submit"]').click()
    await fixture.whenStable()

    expect(repository.create).toHaveBeenCalledWith({ title: 'Learn TestBed' })
    expect(input.value).toBe('')
  })

  it('disables duplicate submission while saving', async () => {
    let resolve!: (value: { id: string }) => void
    repository.create.mockReturnValue(new Promise(value => { resolve = value }))
    const fixture = TestBed.createComponent(TaskFormComponent)
    await fixture.whenStable()

    fixture.componentInstance.form.controls.title.setValue('One task')
    fixture.nativeElement.querySelector('button[type="submit"]').click()
    fixture.detectChanges()

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement
    expect(button.disabled).toBe(true)

    resolve({ id: 'task-1' })
    await fixture.whenStable()
    expect(button.disabled).toBe(false)
  })
})
