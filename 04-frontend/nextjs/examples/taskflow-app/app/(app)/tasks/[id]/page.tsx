import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getTask, getTaskActivity } from "@/lib/data";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const task = await getTask(id);

  if (!task) {
    return { title: "Task not found" };
  }

  return { title: task.title };
}

export default async function TaskDetailPage({ params }: Props) {
  const { id } = await params;
  const task = await getTask(id);

  if (!task) {
    notFound();
  }

  return (
    <article className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">{task.title}</h1>
      <p className="text-neutral-600">
        Status: {task.completed ? "Completed" : "In progress"}
      </p>
      <p className="text-sm text-neutral-400">
        Created {new Date(task.createdAt).toLocaleString()}
      </p>

      <Suspense fallback={<p className="text-sm text-neutral-400">Loading activity…</p>}>
        <TaskActivity id={id} />
      </Suspense>
    </article>
  );
}

async function TaskActivity({ id }: { id: string }) {
  const activity = await getTaskActivity(id);

  return (
    <div className="mt-2 flex flex-col gap-1 border-t border-neutral-200 pt-4">
      <h2 className="text-sm font-semibold text-neutral-500">Activity</h2>
      <ul className="text-sm text-neutral-600">
        {activity.map((entry, i) => (
          <li key={i}>{entry}</li>
        ))}
      </ul>
    </div>
  );
}
