import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-6 p-8 text-center">
      <Image src="/logo.svg" alt="TaskFlow logo" width={64} height={64} priority />
      <h1 className="text-4xl font-bold">TaskFlow</h1>
      <p className="text-lg text-neutral-600">
        A tiny task manager used as the running example for the Next.js 16.3 course.
      </p>
      <Link
        href="/tasks"
        className="rounded-full bg-black px-6 py-3 text-white hover:bg-neutral-800"
      >
        Open the app →
      </Link>
    </main>
  );
}
