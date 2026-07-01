"use client";

import { useCallback, useState } from "react";
import {
  buildCharPool,
  generatePassword,
  NoCharsetSelectedError,
  type CharsetOptions,
} from "@/lib/generatePassword";
import { calculateEntropy, getStrengthLevel } from "@/lib/passwordStrength";
import type { HistoryEntry } from "@/lib/types";
import { useCopyToClipboard } from "@/lib/useCopyToClipboard";
import { HistoryPanel } from "./HistoryPanel";
import { LengthSlider } from "./LengthSlider";
import { OptionToggle } from "./OptionToggle";
import { PasswordDisplay } from "./PasswordDisplay";
import { StrengthMeter } from "./StrengthMeter";

const DEFAULT_LENGTH = 16;

const DEFAULT_OPTIONS: CharsetOptions = {
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: false,
  excludeAmbiguous: false,
};

const MAX_HISTORY = 8;

let historyIdCounter = 0;

// Generating on the server would embed a value in the HTML that never
// matches the client's crypto-random output, so the very first password is
// produced lazily on the client via useState's initializer (runs once).
function initialPassword(): string {
  if (typeof window === "undefined") return "";
  return generatePassword(DEFAULT_LENGTH, DEFAULT_OPTIONS);
}

export function PasswordGenerator() {
  const [length, setLength] = useState(DEFAULT_LENGTH);
  const [options, setOptions] = useState<CharsetOptions>(DEFAULT_OPTIONS);
  const [password, setPassword] = useState(initialPassword);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [copied, copyToClipboard, resetCopied] = useCopyToClipboard();
  const [error, setError] = useState<string | null>(null);

  const noCharsetSelected = !options.uppercase && !options.lowercase && !options.numbers && !options.symbols;

  const handleGenerate = useCallback(() => {
    try {
      const next = generatePassword(length, options);
      setPassword(next);
      setError(null);
      resetCopied();
      setHistory((prev) =>
        [{ id: ++historyIdCounter, password: next, createdAt: Date.now() }, ...prev].slice(0, MAX_HISTORY)
      );
    } catch (err) {
      if (err instanceof NoCharsetSelectedError) {
        setError(err.message);
        setPassword("");
      } else {
        throw err;
      }
    }
  }, [length, options, resetCopied]);

  function toggleOption(key: keyof CharsetOptions) {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  async function handleCopy() {
    if (!password) return;
    const ok = await copyToClipboard(password);
    if (!ok) {
      setError("Copy failed — select the password text and copy it manually.");
    }
  }

  function handleClearHistory() {
    setHistory([]);
  }

  const poolSize = buildCharPool(options).length;
  const entropy = calculateEntropy(length, poolSize || 1);
  const strength = getStrengthLevel(entropy);

  return (
    <div className="flex flex-col gap-8">
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <PasswordDisplay
          password={password}
          copied={copied}
          error={error}
          onCopy={handleCopy}
          onRegenerate={handleGenerate}
        />

        <div className="mt-5">
          <StrengthMeter strength={strength} entropyBits={entropy} />
        </div>

        <div className="mt-6">
          <LengthSlider length={length} onChange={setLength} />
        </div>

        <fieldset className="mt-6">
          <legend className="mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Include characters
          </legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <OptionToggle
              id="uppercase"
              label="Uppercase"
              hint="A–Z"
              checked={options.uppercase}
              onChange={() => toggleOption("uppercase")}
            />
            <OptionToggle
              id="lowercase"
              label="Lowercase"
              hint="a–z"
              checked={options.lowercase}
              onChange={() => toggleOption("lowercase")}
            />
            <OptionToggle
              id="numbers"
              label="Numbers"
              hint="0–9"
              checked={options.numbers}
              onChange={() => toggleOption("numbers")}
            />
            <OptionToggle
              id="symbols"
              label="Symbols"
              hint="!@#$%…"
              checked={options.symbols}
              onChange={() => toggleOption("symbols")}
            />
          </div>
          <div className="mt-2">
            <OptionToggle
              id="excludeAmbiguous"
              label="Exclude ambiguous characters"
              hint="Avoid l, 1, I, O, 0, o"
              checked={options.excludeAmbiguous}
              onChange={() => toggleOption("excludeAmbiguous")}
            />
          </div>
          {noCharsetSelected && (
            <p className="mt-2 text-xs text-red-600 dark:text-red-400" role="alert">
              Select at least one character type above.
            </p>
          )}
        </fieldset>

        <button
          type="button"
          onClick={handleGenerate}
          disabled={noCharsetSelected}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 active:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-zinc-300 disabled:text-zinc-500 dark:focus-visible:ring-offset-zinc-950 dark:disabled:bg-zinc-800 dark:disabled:text-zinc-600"
        >
          Generate password
        </button>
      </div>

      <HistoryPanel entries={history} onClear={handleClearHistory} />
    </div>
  );
}
