export default function TaskNotFound() {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-xl font-bold">Task not found</h1>
      <p className="text-neutral-600">It may have been deleted, or the link is wrong.</p>
    </div>
  );
}
