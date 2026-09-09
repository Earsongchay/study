import { describe, expect, it } from 'vitest'
import { createTask, toggleTask } from './task'

describe('createTask', () => {
  it('trims the title and creates an incomplete task', () => {
    expect(createTask('  Learn Vitest  ', 'task-1')).toEqual({
      id: 'task-1',
      title: 'Learn Vitest',
      completed: false,
    })
  })

  it.each(['', ' ', '\n'])('rejects a blank title %#', title => {
    expect(() => createTask(title, 'task-1')).toThrow('TASK_TITLE_REQUIRED')
  })

  it('accepts exactly 80 characters', () => {
    expect(createTask('a'.repeat(80), 'task-1').title).toHaveLength(80)
  })

  it('rejects more than 80 characters', () => {
    expect(() => createTask('a'.repeat(81), 'task-1'))
      .toThrow('TASK_TITLE_TOO_LONG')
  })
})

it('toggles without mutating the original task', () => {
  const original = createTask('Test immutability', 'task-1')
  const toggled = toggleTask(original)

  expect(toggled.completed).toBe(true)
  expect(original.completed).toBe(false)
  expect(toggled).not.toBe(original)
})
