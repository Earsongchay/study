import { useState, type FormEvent } from 'react'

type TaskFormProps = {
  onCreate(title: string): void | Promise<void>
}

export function TaskForm({ onCreate }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function submit(event: FormEvent) {
    event.preventDefault()
    const normalized = title.trim()

    if (!normalized) {
      setError('Title is required')
      return
    }

    setError('')
    setSaving(true)

    try {
      await onCreate(normalized)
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
      <input
        id="task-title"
        maxLength={80}
        value={title}
        onChange={event => setTitle(event.target.value)}
      />
      {error && <p role="alert">{error}</p>}
      <button disabled={saving} type="submit">
        {saving ? 'Saving…' : 'Add task'}
      </button>
    </form>
  )
}
