# Stage 04 — Mutating Data with Server Actions

## Goal

Understand how `AddTaskForm` and `TaskItem` (built in Stage 02) actually
reach the server, why every mutation calls `updateTag`, and what happens
if JavaScript never loads at all.

## The mental model

A **Server Function** is an async function that runs on the server but
can be called from the client over the network, marked with the
`"use server"` directive. When one is used specifically to handle a form
submission or mutation, it's called a **Server Action**. Next.js sends
both the updated UI and any new data back in a single round trip — you
don't hand-write a `fetch` call or an API route for this.

```mermaid
flowchart LR
    F["<form action={formAction}>\nor onClick handler"] -->|POST, single round trip| SA["Server Action\n'use server'"]
    SA --> M["Mutate the data layer"]
    M --> T["updateTag('tasks')"]
    T --> UI["Re-rendered UI\nreflects the change immediately"]
```

## Building it: TaskFlow's actions

```ts
// app/actions.ts
"use server";

import { updateTag } from "next/cache";
import { createTask, deleteTask, toggleTask } from "@/lib/data";

export type FormState = { error?: string };

export async function createTaskAction(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const title = String(formData.get("title") ?? "").trim();

  if (title.length < 3) {
    return { error: "Title must be at least 3 characters." };
  }

  await createTask(title);
  updateTag("tasks");
  return {};
}

export async function toggleTaskAction(id: string) {
  await toggleTask(id);
  updateTag("tasks");
}

export async function deleteTaskAction(id: string) {
  await deleteTask(id);
  updateTag("tasks");
}
```

`"use server"` at the top of the *file* marks every exported function in
it as a Server Action — no per-function directive needed. All three
functions follow the same shape: mutate, then invalidate the exact cache
entry that mutation affects.

### Why `updateTag`, not `revalidatePath` or `revalidateTag`

Stage 03 tagged both `getTasks` and `getTask` with `cacheTag("tasks")`.
Revalidation has to target that tag after a mutation, and there are two
ways to do it:

| | `revalidateTag` | `updateTag` |
|---|---|---|
| Where it can run | Server Actions and Route Handlers | Server Actions only |
| Behavior | Stale-while-revalidate — old data can still be served briefly while fresh data loads in the background | Expires immediately |
| Best for | Content where a short delay is fine (a blog, a catalog) | **Read-your-own-writes** — the user must see their own change right away |

TaskFlow uses `updateTag` because the person who just added a task should
see it appear immediately, not "eventually." `revalidatePath('/tasks')`
would also work (and is what the previous caching model used exclusively)
but the docs are explicit: prefer tag-based invalidation — it's more
precise and doesn't over-invalidate routes that happen to share a path.

### Two different ways the client calls these actions

`AddTaskForm` (Stage 02) passes `createTaskAction` straight to a
`<form action={formAction}>` — the standard case, wired up with
`useActionState` for pending/error state.

`TaskItem` calls `toggleTaskAction`/`deleteTaskAction` from `onClick`/
`onChange` handlers instead, since there's no `<form>` — just a checkbox
and a button:

```tsx
onChange={() => startTransition(() => toggleTaskAction(task.id))}
```

Wrapping the call in `startTransition` (from `useTransition`) is what
makes React treat it as a Server Action for pending-state purposes — the
docs describe this as the standard way to invoke a Server Function from
an event handler rather than a form.

## What happens with no JavaScript at all — verified, not assumed

Server Components support progressive enhancement by default: a `<form>`
whose `action` is a Server Action still works even if the client's
JavaScript hasn't loaded yet, or is disabled. This isn't a claim to take
on faith — the rendered HTML for `AddTaskForm` actually contains this:

```html
<form action="" encType="multipart/form-data" method="POST">
  <input type="hidden" name="$ACTION_REF_1"/>
  <input type="hidden" name="$ACTION_1:0" value='{"id":"6015a0...","bound":"$@1"}'/>
  <input type="hidden" name="$ACTION_1:1" value="[{}]"/>
  <input type="hidden" name="$ACTION_KEY" value="k8589f..."/>
  <!-- the visible "title" field -->
</form>
```

Those hidden fields are React's own encoding of *which* Server Action to
call and with what bound arguments — enough information for a plain HTML
form POST (no JavaScript, no fetch, no special headers) to invoke
`createTaskAction` correctly. Submitting exactly that form with `curl`
against a running TaskFlow instance creates a real task, and a follow-up
request shows it in the list — confirming the round trip works with zero
client-side JavaScript involved.

## Security: never trust the client

The docs warn about this directly, and it's worth repeating: **Server
Functions are reachable via direct POST requests, not just through your
UI.** The hidden-field mechanism above proves why — anyone who can read
your page's HTML can replay that exact request. TaskFlow's demo actions
don't check authentication because there's nothing to protect, but a real
mutation must verify the caller is allowed to do it *inside the action
itself* — never rely on the button simply not being visible to an
unauthorized user.

## Check yourself

<details>
<summary>1. Why does <code>app/actions.ts</code> put <code>"use server"</code> once at the top of the file instead of inside each function?</summary>

A file-level <code>"use server"</code> directive marks every exported function in that file as a Server Action, so it doesn't need to be repeated per function.
</details>

<details>
<summary>2. Why does TaskFlow use <code>updateTag("tasks")</code> instead of <code>revalidateTag("tasks")</code>?</summary>

<code>updateTag</code> expires the cache immediately, guaranteeing the user sees their own change right away (read-your-own-writes). <code>revalidateTag</code> uses stale-while-revalidate, which can briefly serve the old value — acceptable for content like a blog, but not for a task you just added yourself.
</details>

<details>
<summary>3. Why does <code>TaskItem</code> call its actions inside <code>startTransition</code> instead of directly in the <code>onClick</code>/<code>onChange</code> handler?</summary>

Wrapping the call in <code>startTransition</code> is what tells React to treat it as a Server Action invocation for pending-state purposes, giving you <code>isPending</code> to disable the checkbox/button while the request is in flight — calling it bare would still work but without that pending-state integration.
</details>

<details>
<summary>4. If a user disables JavaScript entirely, does clicking "Add" in <code>AddTaskForm</code> still create a task? Why?</summary>

Yes. The rendered <code>&lt;form&gt;</code> already encodes which Server Action to call via hidden fields, so a plain HTML form POST — with no JavaScript at all — still invokes <code>createTaskAction</code> correctly. This is React/Next.js progressive enhancement, not a fallback you have to build yourself.
</details>

<details>
<summary>5. Why can't a Client Component define a Server Action itself with an inline <code>"use server"</code> function?</summary>

Server Functions can only be defined in Server Components or in a separate file whose exports are all marked <code>"use server"</code>. A Client Component can only *invoke* one that's imported from such a file — it can't declare one inline, since the function's code must exist on the server, not ship to the browser.
</details>

## Feynman prompt

Explain, without looking, why "the button was hidden in the UI" is not a
security measure for a Server Action — and connect it to the actual hidden
`<input>` fields shown above, not just as an abstract warning.

## Exercises

- [ ] Reproduce the no-JS test yourself: `curl` your running TaskFlow's `/tasks` page, extract the hidden `$ACTION_*` field values from the HTML, and replay them as a `multipart/form-data` POST to create a task.
- [ ] Change `updateTag("tasks")` to `revalidateTag("tasks", "max")` in `toggleTaskAction`, and see whether a toggle still feels instant to you as the person who clicked it.
- [ ] Add a fourth action, `renameTaskAction`, following the same mutate-then-invalidate shape as the other three.
- [ ] Read `node_modules/next/dist/docs/01-app/01-getting-started/07-mutating-data.md`, specifically the "Cookies" and "Redirect after a mutation" examples this stage didn't cover.

## Review again

Trace, from memory, what happens from the moment a user clicks "Add" to
the moment the new task appears — naming every function involved. Revisit
this stage again in 1 day, in 1 week, and in 1 month.
