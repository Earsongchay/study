# Stage 03 — Data Fetching & Caching (Cache Components)

## Goal

Understand Next.js 16.3's current caching model — Cache Components — well
enough to read TaskFlow's `lib/data.ts` and know exactly which reads are
cached, which stream in fresh on every request, and why the build output
proves it.

## Before Cache Components: the model most existing tutorials teach

Most Next.js content you'll find today (including a lot written for
versions 13–15) teaches a different, older model: `fetch` requests were
cached by default, `export const revalidate = 60` set a time-based
refresh, and reading `cookies()` or `headers()` anywhere in a route made
the *entire* route dynamic. That model still exists in 16.3 — the docs
call it the "Previous Model" — but it is no longer what a new project is
steered toward, and it is not what TaskFlow uses. This course teaches the
current model directly, since teaching the old one first would mean
un-teaching it in the same stage.

## The mental model

With `cacheComponents: true` set in `next.config.ts` (TaskFlow's only
non-default config line, from Stage 00), every async read in a Server
Component must fall into exactly one of these buckets, or the build tells
you about it:

```mermaid
flowchart TD
    R["An async read in a Server Component"] --> Q{"Does it depend on\nthis specific request?"}
    Q -->|No — same for everyone| C["'use cache' + cacheLife/cacheTag\n→ part of the static shell"]
    Q -->|Yes — cookies, headers, truly live data| S["Wrap in <Suspense>\n→ streams in at request time"]
```

There is no silent third option. An uncached, unwrapped read doesn't just
work anyway — the framework refuses to guess, and the dev overlay tells you
exactly which of the two boxes above to put it in.

## Building it: TaskFlow's actual data layer

```ts
// lib/data.ts
import { cacheLife, cacheTag } from "next/cache";

export type Task = { id: string; title: string; completed: boolean; createdAt: number };

// ...tasks: Task[] — the in-memory "database", seeded with 3 tasks

export async function getTasks(): Promise<Task[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("tasks");

  await delay();
  return [...tasks].sort((a, b) => a.createdAt - b.createdAt);
}

export async function getTask(id: string): Promise<Task | undefined> {
  "use cache";
  cacheLife("minutes");
  cacheTag("tasks");

  await delay();
  return tasks.find((task) => task.id === id);
}

// Deliberately NOT cached — see "Streaming the rest" below.
export async function getTaskActivity(id: string): Promise<string[]> {
  await delay(1200);
  const task = tasks.find((t) => t.id === id);
  return task
    ? ["Task created", task.completed ? "Marked as completed" : "Still in progress"]
    : [];
}
```

> This stage uses an in-memory array as a stand-in "database" so the
> caching concepts aren't tangled up with database setup. Stage 09 swaps
> `tasks`/`delay()` for a real, persistent SQLite connection — and every
> line below (`"use cache"`, `cacheLife`, `cacheTag`) stays exactly the
> same, because caching is a property of the function's return value, not
> of what's inside it.

Walking through it:

1. **`"use cache"`** at the top of `getTasks`'s body caches its *return
   value*. Because the function takes no arguments, there's one cache
   entry, shared by everyone, until it's invalidated.
2. **`cacheLife("minutes")`** sets how long that entry stays fresh. It's a
   named profile — `"minutes"` means `stale: 5m, revalidate: 1m, expire: 1h`
   (see the profile table in the API reference). Skipping `cacheLife`
   entirely falls back to the `"default"` profile (`stale: 5m, revalidate:
   15m, expire: never`) — always set one explicitly so the lifetime is a
   decision, not an accident.
3. **`cacheTag("tasks")`** gives this entry a name so a mutation can
   invalidate it precisely, without guessing a URL path. Stage 04 uses
   this exact tag.
4. **`getTaskActivity` has none of this.** It's the deliberately-uncached
   case — see below.

## Streaming the rest: the part that must *not* be cached

`getTaskActivity` is artificially slow (1.2 seconds) and represents data
that's genuinely request-specific in a real app — an activity feed, a
live status, anything you don't want served stale. Caching it would be
wrong. Instead, the page wraps only that part in `<Suspense>`:

```tsx
// app/(app)/tasks/[id]/page.tsx
import { Suspense } from "react";
import { getTask, getTaskActivity } from "@/lib/data";

export default async function TaskDetailPage({ params }: Props) {
  const { id } = await params;
  const task = await getTask(id); // cached — resolves instantly after the first hit

  if (!task) notFound();

  return (
    <article className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">{task.title}</h1>
      <p className="text-neutral-600">Status: {task.completed ? "Completed" : "In progress"}</p>

      <Suspense fallback={<p className="text-sm text-neutral-400">Loading activity…</p>}>
        <TaskActivity id={id} />
      </Suspense>
    </article>
  );
}

async function TaskActivity({ id }: { id: string }) {
  const activity = await getTaskActivity(id); // NOT cached — streams in every time
  return (/* ... */);
}
```

The title, status, and created-date resolve almost instantly (`getTask`
is cached). The Activity section takes 1.2 seconds and streams in behind
its own fallback, without blocking the rest of the page. This is the exact
pattern the framework's own docs use to explain "streaming uncached data"
— TaskFlow's version is real, running code, not a paraphrase.

## Proof: the build output

```text
$ npm run build
- Cache Components enabled

Route (app)           Revalidate  Expire
┌ ○ /
├ ○ /_not-found
├ ○ /api/tasks                1m      1h
├ ○ /tasks                    1m      1h
└   /tasks/[id]
  └ ◐ /tasks/[id]

○  (Static)             prerendered as static content
◐  (Partial Prerender)  prerendered as static HTML with dynamic server-streamed content
```

`/tasks` is fully static (○) — every part of it is either cached or has no
uncached reads at all — with `Revalidate 1m / Expire 1h`, exactly matching
`cacheLife("minutes")`. `/tasks/[id]` is a **Partial Prerender** (◐): the
static shell (title, status) is prerendered, and the Activity section
streams in dynamically. Nobody had to configure this split by hand — it
falls directly out of which functions have `"use cache"` and which are
wrapped in `<Suspense>`.

## Random values and timestamps

`Math.random()`, `Date.now()`, and `crypto.randomUUID()` produce a
different value every time they run, which is a problem *during
prerendering* specifically (the framework can't bake one answer into a
static shell that's supposed to be the same for everyone). TaskFlow's
`createTask` calls `crypto.randomUUID()` freely — but only inside a Server
Action, which always runs at request time and is never prerendered, so
this rule doesn't apply there. If you ever need a fresh random value
inside a rendered component, call `connection()` from `next/server` first
and wrap the component in `<Suspense>`, or cache the result with
`"use cache"` so everyone shares the same value until it revalidates.

## Check yourself

<details>
<summary>1. Why does <code>getTasks()</code> need <code>cacheTag("tasks")</code> if it already has <code>cacheLife("minutes")</code>?</summary>

<code>cacheLife</code> only controls time-based expiry. <code>cacheTag</code> gives the entry a name so a mutation (Stage 04) can invalidate it immediately and precisely, instead of waiting up to a minute for the next scheduled revalidation.
</details>

<details>
<summary>2. Why is <code>getTaskActivity</code> deliberately left without <code>"use cache"</code>?</summary>

It represents data meant to be fresh on every read (an activity/status feed). Caching it would serve stale information; wrapping the component that calls it in <code>&lt;Suspense&gt;</code> is the correct tool for uncached, request-time data instead.
</details>

<details>
<summary>3. In the build output, what does the ◐ (Partial Prerender) marker on <code>/tasks/[id]</code> tell you that a plain ○ wouldn't?</summary>

That the route has both a static, prerendered part (the shell) and a dynamic part that streams in at request time (the <code>&lt;Suspense&gt;</code>-wrapped Activity section) — as opposed to ○, which means the entire route was fully resolved and cached at build/prerender time.
</details>

<details>
<summary>4. Why doesn't <code>crypto.randomUUID()</code> inside <code>createTask</code> (a Server Action) need <code>connection()</code> the way a random value inside a rendered component would?</summary>

Server Actions always execute at request time — they are never part of prerendering — so there's no static shell for a random value to accidentally get baked into. The <code>connection()</code> rule exists specifically to protect prerendering, which Server Actions don't participate in.
</details>

<details>
<summary>5. If you skip <code>cacheLife</code> entirely on a <code>"use cache"</code> function, what happens?</summary>

It silently falls back to the <code>"default"</code> profile (<code>stale: 5m, revalidate: 15m, expire: never</code>) — which is why this course always sets one explicitly, so the lifetime is a deliberate choice rather than an accident you'd only discover later.
</details>

## Feynman prompt

Explain, using TaskFlow's actual `getTask` and `getTaskActivity`, why one
needed `"use cache"` and the other needed `<Suspense>` instead — and why
neither would have been correct for the other function. If your
explanation is "one is faster than the other," you've stalled: the real
distinction is whether the data is the same for every request or not.

## Exercises

- [ ] Change `cacheLife("minutes")` to `cacheLife("seconds")` on `getTasks`, rebuild, and read what changes in the route table (hint: check the "short-lived" rule in the caching docs for why it may drop out of the static shell entirely).
- [ ] Remove the `<Suspense>` boundary around `<TaskActivity>` and run `npm run build` — read the blocking-prerender error the build gives you, and the three fixes it suggests.
- [ ] Add `cacheTag("tasks")` to a brand-new function `getCompletedCount()` that reuses the same tag, and confirm (Stage 04) that a mutation invalidates both at once.
- [ ] Read `node_modules/next/dist/docs/01-app/01-getting-started/08-caching.md` in full — this stage deliberately left out Partial Prefetching and ISR with unknown params, which that page covers.

## Review again

Redraw the decision diagram from memory and place TaskFlow's three data
functions (`getTasks`, `getTask`, `getTaskActivity`) into it without
looking. Revisit this stage again in 1 day, in 1 week, and in 1 month —
this is the stage most worth over-reviewing in the whole course.
