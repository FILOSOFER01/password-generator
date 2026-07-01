import { GeneratorSkeleton } from "@/components/GeneratorSkeleton";

export default function Loading() {
  return (
    <div>
      <div className="mb-8 text-center">
        <div className="mx-auto h-8 w-64 animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-900" />
        <div className="mx-auto mt-3 h-4 w-80 max-w-full animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-900" />
      </div>
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <GeneratorSkeleton />
      </div>
    </div>
  );
}
