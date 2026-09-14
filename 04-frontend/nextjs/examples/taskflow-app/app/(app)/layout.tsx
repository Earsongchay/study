import Link from "next/link";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto min-h-screen max-w-2xl p-8">
      <header className="mb-8 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold">
          TaskFlow
        </Link>
        <nav>
          <Link href="/tasks" className="text-sm text-neutral-600 hover:text-black">
            Tasks
          </Link>
        </nav>
      </header>
      {children}
    </div>
  );
}
