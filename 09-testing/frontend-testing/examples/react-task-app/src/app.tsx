import { useEffect, useMemo, useState } from 'react'
import { TaskForm } from './components/task-form'
import { createTask, toggleTask, type Task } from './domain/task'
import './styles.css'

const STORAGE_KEY = 'frontend-testing-tasks'
type Filter = 'all' | 'active' | 'completed'

function readTasks(): Task[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(parsed) ? parsed as Task[] : []
  } catch {
    return []
  }
}

export function App() {
  const [tasks, setTasks] = useState<Task[]>(readTasks)
  const [filter, setFilter] = useState<Filter>('all')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const visibleTasks = useMemo(() => tasks.filter(task => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  }), [filter, tasks])

  function add(title: string) {
    setTasks(current => [
      ...current,
      createTask(title, crypto.randomUUID()),
    ])
  }

  function toggle(id: string) {
    setTasks(current => current.map(task => task.id === id ? toggleTask(task) : task))
  }

  function remove(id: string) {
    setTasks(current => current.filter(task => task.id !== id))
  }

  return (
    <main>
      <h1>Task testing lab</h1>
      <p>Use this small app to practise Vitest and Playwright.</p>
      <TaskForm onCreate={add} />

      <fieldset>
        <legend>Show tasks</legend>
        {(['all', 'active', 'completed'] as const).map(value => (
          <label key={value}>
            <input
              checked={filter === value}
              name="filter"
              onChange={() => setFilter(value)}
              type="radio"
            />
            {value[0].toUpperCase() + value.slice(1)}
          </label>
        ))}
      </fieldset>

      {visibleTasks.length === 0 ? (
        <p>No tasks in this view.</p>
      ) : (
        <ul aria-label="Tasks">
          {visibleTasks.map(task => (
            <li key={task.id}>
              <label>
                <input
                  checked={task.completed}
                  onChange={() => toggle(task.id)}
                  type="checkbox"
                />
                <span className={task.completed ? 'completed' : ''}>{task.title}</span>
              </label>
              <button aria-label={`Delete ${task.title}`} onClick={() => remove(task.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
