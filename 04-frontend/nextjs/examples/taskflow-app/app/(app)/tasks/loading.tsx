import { TaskListSkeleton } from "@/components/TaskListSkeleton";

export default function TasksLoading() {
  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Your tasks</h1>
      <TaskListSkeleton />
    </section>
  );
}
