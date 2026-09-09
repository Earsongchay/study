# Stage 04 — Component Testing with Testing Library

## Goal

Test rendered states and interactions through the same accessible interface a user relies on.

## Example component test

```tsx
import { useState } from 'react'

export function TaskForm({ onCreate }: { onCreate(title: string): Promise<void> }) {
  const [title, setTitle] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!title.trim()) return setError('Title is required')

    setSaving(true)
    setError('')
    try {
      await onCreate(title.trim())
      setTitle('')
    } catch {
      setError('Could not create task')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={submit}>
      <label htmlFor="task-title">Task title</label>
      <input id="task-title" value={title}
        onChange={event => setTitle(event.target.value)} />
      {error && <p role="alert">{error}</p>}
      <button disabled={saving}>{saving ? 'Saving…' : 'Add task'}</button>
    </form>
  )
}
```

```tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'

it('submits a trimmed title and clears the input', async () => {
  const user = userEvent.setup()
  const onCreate = vi.fn().mockResolvedValue(undefined)
  render(<TaskForm onCreate={onCreate} />)

  await user.type(screen.getByRole('textbox', { name: 'Task title' }), '  Study  ')
  await user.click(screen.getByRole('button', { name: 'Add task' }))

  expect(onCreate).toHaveBeenCalledWith('Study')
  expect(screen.getByRole('textbox', { name: 'Task title' })).toHaveValue('')
})

it('shows an accessible validation error', async () => {
  const user = userEvent.setup()
  render(<TaskForm onCreate={vi.fn()} />)

  await user.click(screen.getByRole('button', { name: 'Add task' }))

  expect(screen.getByRole('alert')).toHaveTextContent('Title is required')
})
```

## Query priority

Prefer queries in roughly this order:

1. `getByRole(..., { name })`
2. `getByLabelText`
3. `getByPlaceholderText` when placeholder is meaningful
4. `getByText` for non-interactive content
5. `getByDisplayValue`
6. semantic alternatives such as alt text or title
7. `getByTestId` only when user-facing semantics cannot identify the element

If `getByRole` cannot find a button, the markup may be inaccessible. Do not immediately escape to a CSS selector.

## Get, query, or find?

| Query | Use when | Missing result |
|---|---|---|
| `getBy...` | Element must exist now | Throws immediately |
| `queryBy...` | Assert element does not exist | Returns `null` |
| `findBy...` | Element will appear asynchronously | Waits, then rejects |

```ts
expect(screen.queryByRole('alert')).not.toBeInTheDocument()
expect(await screen.findByRole('alert')).toHaveTextContent('Request failed')
```

## Use real interactions

`userEvent` models interaction sequences better than dispatching one low-level event. It also catches disabled elements, focus movement, and keyboard behavior.

```ts
await user.tab()
await user.keyboard('hello{Enter}')
expect(screen.getByRole('textbox')).toHaveFocus()
```

Use `fireEvent` only for events that `userEvent` does not model or when the low-level event itself is the contract.

## Custom render

Create one application-aware renderer for stable providers:

```tsx
export function renderApp(ui: React.ReactNode, options = {}) {
  return render(
    <I18nProvider locale="en">
      <MemoryRouter>{ui}</MemoryRouter>
    </I18nProvider>,
    options,
  )
}
```

Do not hide scenario-specific state inside the custom renderer. A test should clearly show when it starts authenticated, unauthorized, or in an error state.

## What to test

- loading, empty, error, success, and permission states;
- labels, keyboard access, focus, and accessible names;
- disabled/pending protection against duplicate actions;
- controlled/uncontrolled public behavior;
- callbacks and navigation that are public boundaries.

## What not to test

- hook state variables directly;
- the number of React renders unless performance behavior is the requirement;
- internal child component calls;
- a component library's already-tested implementation;
- an entire page in one huge snapshot.

## Exercise

Add tests for the pending and rejected `TaskForm` states. Use a deferred promise so you can assert the button is disabled while the request is unresolved—without using a timeout.
