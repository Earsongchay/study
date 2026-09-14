"use client";

export default function TaskDetailError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <h1 className="text-xl font-bold">Something went wrong</h1>
      <p className="text-neutral-600">{error.message}</p>
      <button onClick={reset} className="w-fit rounded bg-black px-4 py-2 text-white">
        Try again
      </button>
    </div>
  );
}
