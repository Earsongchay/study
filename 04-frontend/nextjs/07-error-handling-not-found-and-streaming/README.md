# Stage 07 — Error Handling, Not Found & Streaming

## Goal

Wire up TaskFlow's error and not-found boundaries correctly, and
understand a genuinely surprising, verified behavior: a 404 page can be
served with an HTTP `200` status code, on purpose, by design.

## Expected errors vs. uncaught exceptions

Next.js treats these as two different problems with two different tools.

**Expected errors** — validation failures, a task that doesn't exist —
should be modeled as **return values**, not thrown exceptions. `Stage 04`'s
`createTaskAction` already does this:

```ts
if (title.length < 3) {
  return { error: "Title must be at least 3 characters." };
}
```

**Uncaught exceptions** — real bugs — are caught by **error boundaries**:
an `error.tsx` file in a route segment.

```tsx
// app/(app)/tasks/[id]/error.tsx
"use client"; // error boundaries must be Client Components

export default function TaskDetailError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <h1 className="text-xl font-bold">Something went wrong</h1>
      <p className="text-neutral-600">{error.message}</p>
      <button onClick={reset} className="w-fit rounded bg-black px-4 py-2 text-white">
        Try again
      </button>
    </div>
  );
}
```

Errors bubble up to the **nearest parent** error boundary, so you place
`error.tsx` at whichever level of the route tree makes sense to recover
independently — TaskFlow's is scoped to `/tasks/[id]` specifically, so a
crash there doesn't take down the whole `/tasks` list.

## `notFound()`: the expected "this doesn't exist" case

```tsx
// app/(app)/tasks/[id]/page.tsx
import { notFound } from "next/navigation";

export default async function TaskDetailPage({ params }: Props) {
  const { id } = await params;
  const task = await getTask(id);

  if (!task) {
    notFound();
  }
  // ...
}
```

```tsx
// app/(app)/tasks/[id]/not-found.tsx
export default function TaskNotFound() {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-xl font-bold">Task not found</h1>
      <p className="text-neutral-600">It may have been deleted, or the link is wrong.</p>
    </div>
  );
}
```

`notFound()` throws a special, framework-handled signal that renders the
nearest `not-found.tsx` instead of the page — this is *not* a regular
JavaScript exception you'd catch with `try`/`catch`.

## The surprising, verified part: status codes and streaming

Visit `/tasks/does-not-exist` on a running TaskFlow instance and check the
actual HTTP status:

```bash
$ curl -sI http://localhost:3000/tasks/does-not-exist | head -1
HTTP/1.1 200 OK
```

**200, not 404** — even though the page correctly renders "Task not
found." This is not a bug in TaskFlow. It's documented, exact behavior:

> Along with serving a custom UI, Next.js will return a `200` HTTP status
> code for **streamed** responses, and `404` for non-streamed responses.

`/tasks/[id]` is a Partial Prerender (Stage 03) — its Activity section is
wrapped in `<Suspense>` and streams in. Once a response starts streaming,
its HTTP headers — including the status code — have **already been sent**
to the client. There's no way to go back and change a `200` to a `404`
after the fact, no matter what `notFound()` decides further down the
render. To compensate, Next.js injects `<meta name="robots" content="noindex">`
into the streamed HTML, so search engines still won't index the URL, even
though the raw status code says `200`. This is sometimes called a "soft
404," and it doesn't hurt SEO the way an *unintentional* 200-for-missing-content
would, precisely because of that `noindex` tag.

If you need a real `404` status — for compliance or analytics, say — the
fix is to check whether the resource exists **before** the response starts
streaming: either restructure the page so `notFound()` can run before any
`<Suspense>` boundary is reached, or perform the check in `proxy.ts`
(Stage 05) and produce a 404 response there directly.

## `loading.tsx` vs. manual `<Suspense>`

`app/(app)/tasks/loading.tsx` wraps the *entire* `/tasks` page in an
automatic `<Suspense>` boundary — useful, but coarse. `app/(app)/tasks/[id]/page.tsx`
instead wraps only its slow `TaskActivity` component in a manual
`<Suspense>` (Stage 03), so the task's title and status appear instantly
while only the Activity section shows a fallback. The rule from the docs:
**the closer the `<Suspense>` boundary is to the actual slow or
uncached read, the more of the page stays instant.** `loading.tsx` is the
easy default for a whole route; manual `<Suspense>` is what you reach for
once part of that route is fast and part of it isn't.

## Check yourself

<details>
<summary>1. Why should <code>createTaskAction</code>'s validation failure be a return value instead of a thrown error?</summary>

It's an expected outcome of normal operation (a user typed too short a title), not a bug — the docs recommend modeling expected errors as return values read via <code>useActionState</code>, reserving thrown exceptions and error boundaries for genuine, unexpected failures.
</details>

<details>
<summary>2. Why does <code>/tasks/does-not-exist</code> return HTTP 200 instead of 404, even though the not-found UI renders correctly?</summary>

The route is a Partial Prerender that streams its Activity section via <code>&lt;Suspense&gt;</code>. Once streaming begins, response headers (including the status code) are already sent, so the status can't be changed to 404 afterward — Next.js compensates with a <code>noindex</code> meta tag instead.
</details>

<details>
<summary>3. If you genuinely need a real 404 HTTP status for a missing task, what are your two options?</summary>

Restructure the page so <code>notFound()</code> is evaluated before any <code>&lt;Suspense&gt;</code> boundary causes streaming to start, or perform the existence check earlier — in <code>proxy.ts</code> — and produce the 404 response before the page ever begins rendering.
</details>

<details>
<summary>4. Why does <code>app/(app)/tasks/[id]/error.tsx</code> only catch crashes on the task detail route, not the whole app?</summary>

Errors bubble up to the <em>nearest</em> parent error boundary. Placing <code>error.tsx</code> at the <code>[id]</code> segment scopes recovery to that route specifically, so a crash there doesn't take down the shared <code>/tasks</code> list or the rest of the app.
</details>

## Feynman prompt

Explain, without looking, why a 200-status "soft 404" isn't actually a bug
— specifically, what two things does Next.js do to make sure it doesn't
quietly hurt SEO the way an accidental 200 normally would?

## Exercises

- [ ] Reproduce the 200-status finding yourself: `curl -sI` a nonexistent
      task URL on your own running TaskFlow and confirm the status and the
      `noindex` meta tag in the response body.
- [ ] Move the `<Suspense>`-wrapped `TaskActivity` component out of
      `/tasks/[id]/page.tsx`'s render tree entirely (comment it out),
      rebuild, and check whether the 404 status changes for a missing task.
- [ ] Throw a real exception (not `notFound()`) inside `TaskDetailPage` and
      confirm `error.tsx`, not `not-found.tsx`, is what renders.
- [ ] Read `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/not-found.md`'s "Status Codes" section in full — it explains exactly when a response starts streaming, in more detail than this stage covers.

## Review again

Explain, from memory, the exact chain of cause and effect from "this route
streams" to "the 404 shows as HTTP 200." Revisit this stage again in
1 day, in 1 week, and in 1 month — this is one of the least intuitive
things in the whole course, worth over-reviewing.
