"use client";

import { useActionState } from "react";
import { createTaskAction, type FormState } from "@/app/actions";

const initialState: FormState = {};

export function AddTaskForm() {
  const [state, formAction, isPending] = useActionState(createTaskAction, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <div className="flex gap-2">
        <input
          name="title"
          placeholder="What needs doing?"
          className="flex-1 rounded border border-neutral-300 px-3 py-2"
          minLength={3}
          required
        />
        <button
          type="submit"
          disabled={isPending}
          className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
        >
          {isPending ? "Adding…" : "Add"}
        </button>
      </div>
      {state.error ? <p className="text-sm text-red-600">{state.error}</p> : null}
    </form>
  );
}
