export function TaskListSkeleton() {
  return (
    <ul className="flex flex-col gap-2" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <li key={i} className="h-10 animate-pulse rounded bg-neutral-200" />
      ))}
    </ul>
  );
}
