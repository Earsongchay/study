# Stage 02 — Server & Client Components

## Goal

Understand exactly where each piece of TaskFlow's `/tasks` page runs, and
why the list, the form, and the checkboxes are three different kinds of
component working together.

## The mental model

Every component under `app/` is a **Server Component** unless you say
otherwise. Server Components run only on the server: they can `await` a
database call directly, they never ship their source to the browser, and
they can't hold state or respond to clicks. **Client Components** — any
file starting with `"use client"` — are the opposite: they run in the
browser (after an initial server render), can use `useState`, `useEffect`,
and event handlers, but everything they import also becomes part of the
browser's JavaScript bundle.

```mermaid
flowchart LR
    SC["Server Component\nfetch data, no JS shipped"] -->|renders, passes props| CC["Client Component\nuseState, onClick"]
    CC -->|children slot| SC2["Server Component\npassed as children"]
```

The rule of thumb: **push `"use client"` as far down the tree as
possible.** Mark the interactive leaf, not the page that contains it.

## Building it: `/tasks` is a Server Component containing two Client Components

```tsx
// app/(app)/tasks/page.tsx
import { getTasks } from "@/lib/data";
import { AddTaskForm } from "@/components/AddTaskForm";
import { TaskItem } from "@/components/TaskItem";

export default async function TasksPage() {
  const tasks = await getTasks();

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Your tasks</h1>
      <AddTaskForm />
      <ul className="flex flex-col gap-2">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>
    </section>
  );
}
```

`TasksPage` itself has no `"use client"` — it's a Server Component. It
`await`s `getTasks()` directly (a database call, in spirit — Stage 03
covers what actually backs it), something a Client Component could never
do safely, since a real implementation would need credentials that must
never reach the browser.

```tsx
// components/AddTaskForm.tsx
"use client";

import { useActionState } from "react";
import { createTaskAction, type FormState } from "@/app/actions";

const initialState: FormState = {};

export function AddTaskForm() {
  const [state, formAction, isPending] = useActionState(createTaskAction, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <div className="flex gap-2">
        <input name="title" placeholder="What needs doing?" minLength={3} required
               className="flex-1 rounded border border-neutral-300 px-3 py-2" />
        <button type="submit" disabled={isPending}
                className="rounded bg-black px-4 py-2 text-white disabled:opacity-50">
          {isPending ? "Adding…" : "Add"}
        </button>
      </div>
      {state.error ? <p className="text-sm text-red-600">{state.error}</p> : null}
    </form>
  );
}
```

`AddTaskForm` needs `useActionState` — a hook, which only exists on the
client — so it opens with `"use client"`. It doesn't fetch tasks itself;
it only needs to submit a new one, which is a Server Action (Stage 04),
not a data read.

```tsx
// components/TaskItem.tsx
"use client";

import { useTransition } from "react";
import type { Task } from "@/lib/data";
import { toggleTaskAction, deleteTaskAction } from "@/app/actions";

export function TaskItem({ task }: { task: Task }) {
  const [isPending, startTransition] = useTransition();

  return (
    <li className="flex items-center justify-between gap-3 rounded border border-neutral-200 px-3 py-2">
      <label className="flex flex-1 items-center gap-2">
        <input
          type="checkbox"
          checked={task.completed}
          disabled={isPending}
          onChange={() => startTransition(() => toggleTaskAction(task.id))}
        />
        <span className={task.completed ? "text-neutral-400 line-through" : ""}>
          {task.title}
        </span>
      </label>
      <button
        onClick={() => startTransition(() => deleteTaskAction(task.id))}
        disabled={isPending}
        className="text-sm text-red-600 hover:underline disabled:opacity-50"
      >
        Delete
      </button>
    </li>
  );
}
```

`TaskItem` needs `onChange` and `onClick` handlers, so it's a Client
Component too — but notice what it *receives*: a plain `task` object,
passed as a prop from the Server Component that fetched it. `TasksPage`
fetched the data on the server; `TaskItem` only renders it and reacts to
clicks. The data-fetching code (and any credentials it might need) never
crosses into the client bundle — only the already-resolved `Task` object
does, and it must be plain, serializable data (no functions, no class
instances) to cross that boundary.

## The boundary rule that trips people up

Once a file has `"use client"`, **everything it imports and directly
renders becomes part of the client bundle** — not just that one file. You
don't need to re-add the directive to every component `AddTaskForm`
happens to use internally. But it also means marking a component near the
*top* of your tree as `"use client"` (say, the whole `TasksPage`) would
pull the entire list, and anything it imports, into the browser bundle —
exactly the opposite of what you want.

The one exception: a Server Component passed as `children` (or any prop)
to a Client Component is **not** pulled into the client bundle — it's
still rendered on the server, and only its rendered output crosses the
boundary. This lets you do things like a client-side `<Modal>` that
receives a server-fetched `<Cart />` as its children, without turning
`<Cart />` itself into client code.

## Check yourself

<details>
<summary>1. Why does <code>TaskItem</code> need <code>"use client"</code> but <code>TasksPage</code> doesn't?</summary>

<code>TaskItem</code> uses <code>onChange</code>/<code>onClick</code> event handlers and <code>useTransition</code>, which only exist in the browser. <code>TasksPage</code> only <code>await</code>s data and renders it — no state, no handlers — so it can stay a Server Component.
</details>

<details>
<summary>2. If <code>components/TaskItem.tsx</code> imports a date-formatting helper from <code>lib/format.ts</code>, does that helper also end up in the browser bundle?</summary>

Yes. Once a file is marked <code>"use client"</code>, every module it imports and every component it directly renders is included in the client bundle, even if that module has no directive of its own.
</details>

<details>
<summary>3. Why does <code>TasksPage</code> pass a plain <code>task</code> object to <code>TaskItem</code> instead of passing the <code>getTasks</code> function itself so <code>TaskItem</code> could refetch on its own?</summary>

Only serializable data can cross the Server → Client boundary as props. A function that closes over server-only code (like a real database client and its credentials) can't be sent to the browser — and even if it could, the fetch belongs on the server so credentials never reach the client.
</details>

<details>
<summary>4. A Client Component <code>&lt;Modal&gt;</code> receives a Server Component <code>&lt;Cart /&gt;</code> as its <code>children</code>. Does <code>&lt;Cart /&gt;</code> get pulled into the client bundle?</summary>

No — a Server Component passed as a prop (including <code>children</code>) to a Client Component is still rendered on the server. Only its already-rendered output is sent across the boundary, not its source code.
</details>

## Feynman prompt

Explain out loud why marking `TasksPage` itself with `"use client"` would
be a mistake, using the specific TaskFlow files above, not a hypothetical.
If your explanation doesn't mention what would end up in the browser
bundle, you've stalled on the actual mechanism.

## Exercises

- [ ] Temporarily add `"use client"` to the top of `app/(app)/tasks/page.tsx`, try to keep `await getTasks()` in it, and read the error Next.js gives you.
- [ ] Extract the `<label>` + checkbox in `TaskItem` into its own component, and decide — does it need its own `"use client"`, or does it inherit one from its importer?
- [ ] Add a new server-only helper (e.g., a function that reads `process.env.SOME_SECRET`) and try importing it from `components/TaskItem.tsx` directly, to see what a real environment-poisoning mistake looks like.

## Review again

Redraw the mental-model diagram from memory, labeling which of TaskFlow's
actual files go in each box. Revisit this stage again in 1 day, in 1 week,
and in 1 month.
