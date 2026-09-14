import type { Metadata } from "next";
import { getTasks } from "@/lib/data";
import { AddTaskForm } from "@/components/AddTaskForm";
import { TaskItem } from "@/components/TaskItem";

export const metadata: Metadata = {
  title: "Tasks",
};

export default async function TasksPage() {
  const tasks = await getTasks();

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Your tasks</h1>
      <AddTaskForm />
      {tasks.length === 0 ? (
        <p className="text-neutral-500">No tasks yet. Add your first one above.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </ul>
      )}
    </section>
  );
}
