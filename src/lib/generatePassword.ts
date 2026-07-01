export interface CharsetOptions {
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeAmbiguous: boolean;
}

const CHARSETS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?/~",
} as const;

// Characters that are easily confused with one another in most fonts.
const AMBIGUOUS_CHARS = /[Il1O0o]/g;

export class NoCharsetSelectedError extends Error {
  constructor() {
    super("Select at least one character type to generate a password.");
    this.name = "NoCharsetSelectedError";
  }
}

export function buildCharPool(options: CharsetOptions): string {
  let pool = "";
  if (options.uppercase) pool += CHARSETS.uppercase;
  if (options.lowercase) pool += CHARSETS.lowercase;
  if (options.numbers) pool += CHARSETS.numbers;
  if (options.symbols) pool += CHARSETS.symbols;
  if (options.excludeAmbiguous) pool = pool.replace(AMBIGUOUS_CHARS, "");
  return pool;
}

// Rejects out-of-range bytes so every remaining value maps to the pool
// with equal probability, avoiding the small bias `% length` alone would add.
function secureRandomIndex(max: number): number {
  const rejectionCeiling = 256 - (256 % max);
  const byte = new Uint8Array(1);
  let value: number;
  do {
    crypto.getRandomValues(byte);
    value = byte[0];
  } while (value >= rejectionCeiling);
  return value % max;
}

export function generatePassword(length: number, options: CharsetOptions): string {
  const pool = buildCharPool(options);
  if (pool.length === 0) {
    throw new NoCharsetSelectedError();
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    password += pool[secureRandomIndex(pool.length)];
  }
  return password;
}
