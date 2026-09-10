# 09 — Routing, Guards, and Resolvers

## `RouterTestingHarness`

```ts
import { provideRouter } from '@angular/router'
import { RouterTestingHarness } from '@angular/router/testing'

beforeEach(() => {
  TestBed.configureTestingModule({
    providers: [provideRouter([
      { path: 'tasks/:id', component: TaskDetailComponent },
    ])],
  })
})
```

## Route parameter

```ts
it('renders the requested task', async () => {
  repository.find.mockResolvedValue({ id: 'task-1', title: 'Route test' })
  const harness = await RouterTestingHarness.create()

  const component = await harness.navigateByUrl('/tasks/task-1', TaskDetailComponent)

  expect(component.task()?.title).toBe('Route test')
  expect(harness.routeNativeElement?.textContent).toContain('Route test')
})
```

## Guard redirect

```ts
const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'admin', component: AdminComponent, canActivate: [adminGuard] },
]

it('redirects a patient away from admin', async () => {
  TestBed.configureTestingModule({
    providers: [
      provideRouter(routes),
      { provide: SessionService, useValue: { role: signal('PATIENT') } },
    ],
  })
  const harness = await RouterTestingHarness.create()

  await harness.navigateByUrl('/admin')

  expect(TestBed.inject(Router).url).toBe('/login')
  expect(harness.routeNativeElement?.textContent).toContain('Sign in')
})
```

## Resolver

```ts
it('provides resolved data to the component', async () => {
  const task = { id: 'task-1', title: 'Resolved task' }
  repository.find.mockResolvedValue(task)

  const harness = await RouterTestingHarness.create()
  await harness.navigateByUrl('/tasks/task-1')

  expect(repository.find).toHaveBeenCalledWith('task-1')
  expect(harness.routeNativeElement?.textContent).toContain('Resolved task')
})
```

## Query parameters and navigation

```ts
await harness.navigateByUrl('/doctors?specialty=cardiology&page=2')
expect(component.specialty()).toBe('cardiology')
expect(component.page()).toBe(2)
```

## Router spy or harness?

```ts
const navigate = vi.spyOn(TestBed.inject(Router), 'navigate')
```

A spy is enough when the public contract is “request navigation with these commands.” Use the harness when route matching, redirects, parameters, guards, resolvers, or rendered destinations must work together.
