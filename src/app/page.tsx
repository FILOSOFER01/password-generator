import { PasswordGenerator } from "@/components/PasswordGenerator";

export default function Home() {
  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
          Generate a secure password
        </h1>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          Pick your options and generate a random password entirely on your device.
        </p>
      </div>
      <PasswordGenerator />
    </div>
  );
}
