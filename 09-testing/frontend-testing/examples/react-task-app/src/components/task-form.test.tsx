import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { TaskForm } from './task-form'

it('submits a trimmed title and clears the input', async () => {
  const user = userEvent.setup()
  const onCreate = vi.fn().mockResolvedValue(undefined)
  render(<TaskForm onCreate={onCreate} />)

  const input = screen.getByRole('textbox', { name: 'Task title' })
  await user.type(input, '  Learn Playwright  ')
  await user.click(screen.getByRole('button', { name: 'Add task' }))

  expect(onCreate).toHaveBeenCalledWith('Learn Playwright')
  expect(input).toHaveValue('')
})

it('shows an accessible error for a blank title', async () => {
  const user = userEvent.setup()
  render(<TaskForm onCreate={vi.fn()} />)

  await user.click(screen.getByRole('button', { name: 'Add task' }))

  expect(screen.getByRole('alert')).toHaveTextContent('Title is required')
})

it('disables duplicate submission while saving', async () => {
  let finishSaving: (() => void) | undefined
  const pending = new Promise<void>(resolve => { finishSaving = resolve })
  const user = userEvent.setup()
  render(<TaskForm onCreate={() => pending} />)

  await user.type(screen.getByRole('textbox', { name: 'Task title' }), 'One task')
  await user.click(screen.getByRole('button', { name: 'Add task' }))

  expect(screen.getByRole('button', { name: 'Saving…' })).toBeDisabled()

  finishSaving?.()
  expect(await screen.findByRole('button', { name: 'Add task' })).toBeEnabled()
})
