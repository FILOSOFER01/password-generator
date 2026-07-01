import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-zinc-200 bg-white px-6 py-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
      <p className="font-mono text-sm text-zinc-400 dark:text-zinc-600">404</p>
      <h1 className="mt-2 text-lg font-semibold text-zinc-900 dark:text-zinc-50">Page not found</h1>
      <p className="mt-2 max-w-sm text-sm text-zinc-500 dark:text-zinc-400">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950"
      >
        Back to generator
      </Link>
    </div>
  );
}
