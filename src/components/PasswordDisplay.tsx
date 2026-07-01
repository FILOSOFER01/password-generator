"use client";

import { CheckIcon, CopyIcon, RefreshIcon } from "./icons";

type PasswordDisplayProps = {
  password: string;
  copied: boolean;
  error: string | null;
  onCopy: () => void;
  onRegenerate: () => void;
};

export function PasswordDisplay({ password, copied, error, onCopy, onRegenerate }: PasswordDisplayProps) {
  return (
    <div>
      <div className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2 dark:border-zinc-800 dark:bg-zinc-900/60">
        <output
          aria-label="Generated password"
          suppressHydrationWarning
          className="min-w-0 flex-1 truncate px-2 font-mono text-lg tracking-wide text-zinc-900 sm:text-xl dark:text-zinc-50"
        >
          {password || " "}
        </output>
        <button
          type="button"
          onClick={onRegenerate}
          aria-label="Generate a new password"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-200 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
        >
          <RefreshIcon className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={onCopy}
          disabled={!password}
          aria-label="Copy password to clipboard"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-200 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:pointer-events-none disabled:opacity-40 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
        >
          {copied ? (
            <CheckIcon className="h-5 w-5 animate-fade-in text-emerald-500" />
          ) : (
            <CopyIcon className="h-5 w-5" />
          )}
        </button>
      </div>
      <p className="mt-1.5 min-h-5 text-xs" aria-live="polite">
        {error ? (
          <span className="text-red-600 dark:text-red-400">{error}</span>
        ) : copied ? (
          <span className="animate-fade-in text-emerald-600 dark:text-emerald-400">Copied to clipboard</span>
        ) : null}
      </p>
    </div>
  );
}
