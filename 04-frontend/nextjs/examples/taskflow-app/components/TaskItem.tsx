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
        aria-label={`Delete "${task.title}"`}
      >
        Delete
      </button>
    </li>
  );
}
