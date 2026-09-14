# Stage 01 — Routing, Layouts & Navigation

## Goal

Turn a folder structure into TaskFlow's actual routes: a public landing
page, an app section with shared navigation, and a dynamic task-detail
page — using route groups and nested layouts instead of one flat page.

## The mental model

Next.js's App Router maps **folders to URL segments** and **specific
filenames to UI**. A folder alone is not a route — it needs a `page.tsx`
(or `route.ts`, Stage 05) inside it before it becomes reachable. This
means you can freely nest folders for organization without accidentally
creating new URLs, as long as you don't drop a `page.tsx` in them.

```mermaid
flowchart TD
    A["app/layout.tsx (root)"] --> B["app/(marketing)/page.tsx → '/'"]
    A --> C["app/(app)/layout.tsx (nav, not in URL)"]
    C --> D["app/(app)/tasks/page.tsx → '/tasks'"]
    C --> E["app/(app)/tasks/[id]/page.tsx → '/tasks/:id'"]
```

The parentheses matter: `(marketing)` and `(app)` are **route groups** —
folders that organize routes and let you attach a different layout to each
group, without appearing in the URL at all. `/tasks` renders through the
`(app)` group's layout, but the URL is still exactly `/tasks`, never
`/app/tasks` or `/(app)/tasks`.

## Building it: the actual TaskFlow route tree

```text
app/
├── layout.tsx                 # root layout — html/body, shared by everything
├── not-found.tsx               # app-wide 404
├── (marketing)/
│   └── page.tsx                 # "/" — landing page, no nav chrome
└── (app)/
    ├── layout.tsx                # nav shared by every /tasks route
    └── tasks/
        ├── page.tsx               # "/tasks" — list + add form
        ├── loading.tsx            # route-level loading skeleton (Stage 07)
        └── [id]/
            ├── page.tsx            # "/tasks/:id" — dynamic segment
            ├── not-found.tsx
            └── error.tsx
```

### The app-section layout

```tsx
// app/(app)/layout.tsx
import Link from "next/link";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto min-h-screen max-w-2xl p-8">
      <header className="mb-8 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold">
          TaskFlow
        </Link>
        <nav>
          <Link href="/tasks" className="text-sm text-neutral-600 hover:text-black">
            Tasks
          </Link>
        </nav>
      </header>
      {children}
    </div>
  );
}
```

Every route under `(app)/` — currently just `/tasks` and `/tasks/[id]` —
renders inside this layout automatically, nested inside the root layout.
Layouts **preserve state and don't re-render** across navigations within
them: clicking between `/tasks` and `/tasks/1` never remounts this header
or nav.

Compare it to the marketing page, which deliberately has *no* shared app
chrome:

```tsx
// app/(marketing)/page.tsx
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-6 p-8 text-center">
      <h1 className="text-4xl font-bold">TaskFlow</h1>
      <p className="text-lg text-neutral-600">
        A tiny task manager used as the running example for the Next.js 16.3 course.
      </p>
      <Link href="/tasks" className="rounded-full bg-black px-6 py-3 text-white hover:bg-neutral-800">
        Open the app →
      </Link>
    </main>
  );
}
```

Notice both files import `Link`, not an `<a>` tag. `<Link>` extends the
HTML anchor with prefetching and client-side transitions — it's the
default way to navigate in the App Router, and using a bare `<a>` would
give up both.

### The dynamic segment

`app/(app)/tasks/[id]/page.tsx` — the square brackets make `[id]` a
**dynamic segment**, matching any value: `/tasks/1`, `/tasks/abc`, etc.

```tsx
// app/(app)/tasks/[id]/page.tsx (routing-relevant excerpt)
type Props = {
  params: Promise<{ id: string }>;
};

export default async function TaskDetailPage({ params }: Props) {
  const { id } = await params;
  // ...
}
```

`params` is a **Promise**, not a plain object — this has been true since
Next.js 15 and is easy to get wrong if you're following an older tutorial.
You must `await` it before reading `id`. The full data-fetching body of
this file is covered in Stage 03; this stage is only about how `[id]`
becomes a route and how `params` reaches the component.

## Check yourself

<details>
<summary>1. Does <code>app/(app)/tasks/page.tsx</code> render at the URL <code>/app/tasks</code> or <code>/tasks</code>? Why?</summary>

<code>/tasks</code>. Parenthesized folders like <code>(app)</code> are route groups — they organize files and let you attach a shared layout, but they are omitted from the URL entirely.
</details>

<details>
<summary>2. If you add a new route <code>app/(app)/settings/page.tsx</code>, does it automatically get the nav header from <code>app/(app)/layout.tsx</code>?</summary>

Yes — every route nested inside a route group's folder renders inside that group's <code>layout.tsx</code> automatically, without any import or wiring on your part.
</details>

<details>
<summary>3. Why is <code>params</code> typed as <code>Promise&lt;{ id: string }&gt;</code> instead of a plain object, and what do you have to remember to do with it?</summary>

Since Next.js 15, request-time values like <code>params</code>, <code>searchParams</code>, <code>cookies()</code>, and <code>headers()</code> are asynchronous APIs. You must <code>await params</code> before reading its fields — reading it synchronously as if it were a plain object is a common source of type errors from older tutorials.
</details>

<details>
<summary>4. What would happen if <code>app/(app)/tasks/page.tsx</code> were replaced with <code>app/(app)/tasks/route.ts</code>?</summary>

Nothing would render as a page anymore at <code>/tasks</code> — <code>route.ts</code> defines a Route Handler (an API endpoint, Stage 05), and a <code>route.ts</code> cannot coexist with a <code>page.tsx</code> at the same segment. You'd get a build-time conflict, not a page.
</details>

## Feynman prompt

Explain, without looking, why `(marketing)` and `(app)` don't appear in
TaskFlow's URLs, but `[id]` in `tasks/[id]` does. If you find yourself
saying "brackets are for routing, parentheses are for... routing too" —
that's the stall point: parentheses are purely organizational, brackets
create an actual matched URL parameter.

## Exercises

- [ ] Add a third route group `(admin)` with its own `layout.tsx` and a
      `app/(admin)/stats/page.tsx`, and confirm it does **not** share the
      `(app)` group's nav header.
- [ ] Add a `app/(app)/tasks/[id]/edit/page.tsx` nested route and navigate
      to it from the task detail page using `<Link>`.
- [ ] Try replacing one `<Link>` with a plain `<a>` tag, open the Network
      tab, and compare a full page reload against a client-side transition.
- [ ] Read `node_modules/next/dist/docs/01-app/01-getting-started/03-layouts-and-pages.md`
      end to end — it's short, and covers parallel/intercepting routes this
      stage didn't (they're niche enough to skip until you need them).

## Review again

Sketch TaskFlow's route tree from memory, including which folders are
route groups. Revisit this stage again in 1 day, in 1 week, and in 1 month.
