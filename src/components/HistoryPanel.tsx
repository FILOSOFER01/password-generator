"use client";

import { useState } from "react";
import type { HistoryEntry } from "@/lib/types";
import { CheckIcon, CopyIcon, EyeIcon, EyeOffIcon, TrashIcon } from "./icons";

type HistoryPanelProps = {
  entries: HistoryEntry[];
  onClear: () => void;
};

export function HistoryPanel({ entries, onClear }: HistoryPanelProps) {
  return (
    <section aria-labelledby="history-heading">
      <div className="mb-3 flex items-center justify-between">
        <h2 id="history-heading" className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
          Recent passwords
        </h2>
        {entries.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            <TrashIcon className="h-3.5 w-3.5" />
            Clear
          </button>
        )}
      </div>

      {entries.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 px-4 py-8 text-center dark:border-zinc-700">
          <p className="text-sm text-zinc-500 dark:text-zinc-500">
            Your generated passwords will appear here.
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-2">
          {entries.map((entry) => (
            <HistoryRow key={entry.id} entry={entry} />
          ))}
        </ul>
      )}
    </section>
  );
}

function HistoryRow({ entry }: { entry: HistoryEntry }) {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(entry.password);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard access can be denied by the browser; the row already
      // supports revealing the password so the user can copy it manually.
    }
  }

  return (
    <li className="flex animate-fade-in items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900/60">
      <span className="min-w-0 flex-1 truncate font-mono text-sm text-zinc-700 dark:text-zinc-300">
        {revealed ? entry.password : "•".repeat(Math.min(entry.password.length, 24))}
      </span>
      <time
        dateTime={new Date(entry.createdAt).toISOString()}
        className="hidden shrink-0 text-xs text-zinc-400 sm:block dark:text-zinc-600"
      >
        {new Date(entry.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
      </time>
      <button
        type="button"
        onClick={() => setRevealed((prev) => !prev)}
        aria-label={revealed ? "Hide password" : "Reveal password"}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
      >
        {revealed ? <EyeOffIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
      </button>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy this password"
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
      >
        {copied ? <CheckIcon className="h-4 w-4 text-emerald-500" /> : <CopyIcon className="h-4 w-4" />}
      </button>
    </li>
  );
}
