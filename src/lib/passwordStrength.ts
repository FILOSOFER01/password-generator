export type StrengthLevel = "weak" | "fair" | "good" | "strong" | "excellent";

export function calculateEntropy(length: number, poolSize: number): number {
  if (poolSize <= 1 || length <= 0) return 0;
  return length * Math.log2(poolSize);
}

export function getStrengthLevel(entropyBits: number): StrengthLevel {
  if (entropyBits < 40) return "weak";
  if (entropyBits < 60) return "fair";
  if (entropyBits < 80) return "good";
  if (entropyBits < 100) return "strong";
  return "excellent";
}

export const STRENGTH_META: Record<
  StrengthLevel,
  { label: string; barColor: string; percent: number }
> = {
  weak: { label: "Weak", barColor: "bg-red-500", percent: 20 },
  fair: { label: "Fair", barColor: "bg-orange-500", percent: 40 },
  good: { label: "Good", barColor: "bg-yellow-500", percent: 60 },
  strong: { label: "Strong", barColor: "bg-lime-500", percent: 80 },
  excellent: { label: "Excellent", barColor: "bg-emerald-500", percent: 100 },
};
