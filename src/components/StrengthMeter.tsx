"use client";

import { STRENGTH_META, type StrengthLevel } from "@/lib/passwordStrength";

type StrengthMeterProps = {
  strength: StrengthLevel;
  entropyBits: number;
};

export function StrengthMeter({ strength, entropyBits }: StrengthMeterProps) {
  const meta = STRENGTH_META[strength];

  return (
    <div aria-live="polite">
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="font-medium text-zinc-700 dark:text-zinc-300">Strength: {meta.label}</span>
        <span className="text-zinc-500 dark:text-zinc-500">{Math.round(entropyBits)} bits of entropy</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div
          className={`h-full rounded-full transition-all duration-300 ease-out ${meta.barColor}`}
          style={{ width: `${meta.percent}%` }}
        />
      </div>
    </div>
  );
}
