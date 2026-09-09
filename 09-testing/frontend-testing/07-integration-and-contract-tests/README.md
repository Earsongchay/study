# Stage 07 — Integration and Contract Tests

## Goal

Test collaborations across meaningful boundaries while keeping failures deterministic.

## What counts as frontend integration?

Examples:

- component + form validation + translations;
- page + router + loader + permission guard;
- component + TanStack Query + API client + MSW;
- store + persistence adapter + rendered consumers;
- generated client + runtime response schema.

The term matters less than stating which real pieces and replaced boundaries are involved.

## Router integration example

```tsx
it('returns to the requested page after login', async () => {
  const router = createMemoryRouter(routes, {
    initialEntries: ['/appointments/new'],
  })

  render(<RouterProvider router={router} />)

  expect(await screen.findByRole('heading', { name: 'Sign in' }))
    .toBeInTheDocument()

  await userEvent.setup().click(screen.getByRole('button', { name: 'Sign in' }))

  expect(await screen.findByRole('heading', { name: 'New appointment' }))
    .toBeInTheDocument()
  expect(router.state.location.pathname).toBe('/appointments/new')
})
```

Use the real route configuration when route wiring is the behavior. A mocked navigation function can only prove that a callback ran.

## Store test guidance

Test state libraries through public actions and rendered output. Create a new store instance per test if the library permits it.

```ts
const store = createTaskStore({ tasks: [] })
store.getState().add(task)
expect(store.getState().tasks).toEqual([task])
```

Then add one integration test showing that a component observes the update. Do not repeat every reducer branch through the browser.

## Contract testing

TypeScript types disappear at runtime. A backend can still return an invalid body.

```ts
const TaskDto = z.object({
  id: z.string().uuid(),
  title: z.string().min(1),
  completed: z.boolean(),
})

export async function getTask(id: string) {
  const response = await fetch(`/api/tasks/${id}`)
  if (!response.ok) throw new HttpError(response.status)
  return TaskDto.parse(await response.json())
}
```

Tests can prove:

- the client sends the correct method, path, query, headers, and body;
- valid fixtures parse and map correctly;
- missing/unknown values follow the agreed compatibility policy;
- error status codes become stable domain errors.

For stronger cross-team guarantees, generate clients from OpenAPI or use consumer-driven contract tests verified against the provider.

## Avoid fixture drift

- derive test data from schemas/builders where practical;
- keep one minimal valid fixture and override only relevant fields;
- validate fixtures at test startup;
- do not copy a huge production response into every test;
- add provider verification or generated-schema checks in CI.

## Test builder

```ts
export function taskBuilder(overrides: Partial<Task> = {}): Task {
  return {
    id: '00000000-0000-4000-8000-000000000001',
    title: 'Learn testing',
    completed: false,
    ...overrides,
  }
}
```

Builders communicate defaults while each test highlights what matters. Avoid factory randomness unless uniqueness is required and seeded.

## Exercise

Create an integration test for an appointment page using the real router, query client, form schema, translations, and API client. Replace only HTTP with MSW. List what this proves and what still requires E2E.
