"use client";

const MIN_LENGTH = 8;
const MAX_LENGTH = 64;

type LengthSliderProps = {
  length: number;
  onChange: (length: number) => void;
};

export function LengthSlider({ length, onChange }: LengthSliderProps) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label htmlFor="length" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Password length
        </label>
        <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-sm tabular-nums text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100">
          {length}
        </span>
      </div>
      <input
        id="length"
        type="range"
        min={MIN_LENGTH}
        max={MAX_LENGTH}
        value={length}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:bg-zinc-800 dark:focus-visible:ring-offset-zinc-950"
        aria-valuemin={MIN_LENGTH}
        aria-valuemax={MAX_LENGTH}
        aria-valuenow={length}
      />
      <div className="mt-1 flex justify-between text-xs text-zinc-400 dark:text-zinc-600">
        <span>{MIN_LENGTH}</span>
        <span>{MAX_LENGTH}</span>
      </div>
    </div>
  );
}
