"use client";

type OptionToggleProps = {
  id: string;
  label: string;
  hint?: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
};

export function OptionToggle({ id, label, hint, checked, disabled, onChange }: OptionToggleProps) {
  return (
    <label
      htmlFor={id}
      className={`flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 transition-colors dark:border-zinc-800 dark:bg-zinc-900 ${
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:border-zinc-300 dark:hover:border-zinc-700"
      }`}
    >
      <span>
        <span className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">{label}</span>
        {hint && <span className="block text-xs text-zinc-500 dark:text-zinc-500">{hint}</span>}
      </span>
      <span className="relative inline-flex h-6 w-11 shrink-0 items-center">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(event) => onChange(event.target.checked)}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className="h-6 w-11 rounded-full bg-zinc-200 transition-colors peer-checked:bg-indigo-600 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-indigo-500 dark:bg-zinc-700"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5 dark:bg-zinc-200"
        />
      </span>
    </label>
  );
}
