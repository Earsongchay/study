# Stage 06 — Routing and Navigation

## Goal

Make URLs the durable source of navigation state and build lazy, protected, testable route trees.

## English explanation

The Angular Router maps a URL to a component tree. A good URL survives refresh, supports browser history, is bookmarkable, and can reproduce shareable state.

Use path parameters for resource identity, query parameters for optional view state, and fragments for a location within a document. Lazy loading should follow feature boundaries, not arbitrary file size.

Guards decide navigation experience. They are not security boundaries because browser code is controlled by the user. The backend must authorize every protected operation.

Resolvers delay activation until data arrives. This can avoid a temporary empty page, but it also blocks navigation. Prefer component-level loading when the page shell can be useful immediately.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Angular Router ភ្ជាប់ URL ទៅ component tree។ URL ល្អអាច refresh, back/forward, bookmark និង share បាន។ Path parameter សម្រាប់ resource identity, query parameter សម្រាប់ filter/page ហើយ fragment សម្រាប់ទីតាំងក្នុង document។

Guard គ្រប់គ្រង navigation UX ប៉ុណ្ណោះ មិនមែន security ពិតទេ ព្រោះ user អាចកែ browser code/request។ Backend ត្រូវ authorize រាល់ protected operation។ Resolver អាចរង់ចាំ data មុនបើក page ប៉ុន្តែវាធ្វើឱ្យ navigation រង់ចាំដែរ។

## Route matching flow

```mermaid
flowchart TD
    URL["/tasks/open?page=2"] --> M["Match route tree"]
    M --> G["Run guards"]
    G -->|"allowed"| L["Load lazy feature"]
    G -->|"redirect"| R["Return UrlTree"]
    L --> A["Activate components"]
    A --> Q["Read status and query state"]
```

## Example

```ts
export const routes: Routes = [
  {
    path: 'tasks',
    canActivate: [authenticatedGuard],
    loadChildren: () =>
      import('./features/tasks/task.routes').then(m => m.taskRoutes),
  },
  { path: '', pathMatch: 'full', redirectTo: 'tasks' },
  {
    path: '**',
    loadComponent: () =>
      import('./shared/not-found').then(m => m.NotFound),
  },
];

export const taskRoutes: Routes = [
  {
    path: '',
    providers: [TaskStore],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'open' },
      { path: ':status', loadComponent: () =>
          import('./pages/task-list').then(m => m.TaskList) },
    ],
  },
];
```

## Functional guard

```ts
export const authenticatedGuard: CanActivateFn = (_, state) => {
  const session = inject(SessionService);
  const router = inject(Router);

  return session.isAuthenticated()
    ? true
    : router.createUrlTree(['/sign-in'], {
        queryParams: { returnUrl: state.url },
      });
};
```

## Code explanation

- The top route lazy-loads the task feature.
- The feature owns its route-scoped store and children.
- Redirects on an empty path use `pathMatch: 'full'` to avoid matching every URL prefix.
- The wildcard comes last because route matching is ordered.
- The guard returns a `UrlTree` rather than imperatively navigating, making the decision easier to test.
- Validate `returnUrl` before using it to prevent open redirect behavior.

## URL state

```text
/tasks/open?owner=me&sort=due-date&page=2
       └─ path ┘ └──────── query state ────────┘
```

The URL should contain stable, non-sensitive state that a user expects to share or restore. Never put tokens, personal secrets, or confidential search values in a URL; URLs appear in history, logs, analytics, and referrers.

## What developers often miss

1. **Guard success does not authorize API access.** Server authorization is mandatory.
2. **Route order matters.** Specific routes must precede wildcards.
3. **A resolver can make navigation feel frozen.** Use it only when data is required before any useful view.
4. **Query parameters are strings.** Parse and validate page numbers, enums, and booleans.
5. **Subscriptions to route snapshots do not update** when a component is reused with new parameters.
6. **Relative navigation depends on route context.** Tests should cover nesting.
7. **Preloading trades network/data for future speed.** Do not preload everything on slow connections.
8. **Title and focus need management after navigation** for accessibility.
9. **The host must rewrite deep links to the app entry** or refresh returns a server 404.

## Exercises

- [ ] Put filters and pagination in query parameters.
- [ ] Add an authenticated guard and safe return URL.
- [ ] Test direct navigation, refresh, back, and forward.
- [ ] Add route-level title and post-navigation focus.
- [ ] Compare resolver loading with component loading.

## Interview checks

- Why store filters in the URL?
- Why is a route guard not security?
- Compare `loadChildren` and `loadComponent`.
- When is a resolver appropriate?
- Why can route component reuse create stale snapshot data?

## Completion evidence

Build a lazy task feature whose filters survive refresh and history navigation, with tested guards and server deep-link fallback.

