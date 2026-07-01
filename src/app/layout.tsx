import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeToggle } from "@/components/ThemeToggle";
import { GithubIcon, LockIcon } from "@/components/icons";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://password-generator-iota-lovat-10.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Password Generator — Secure, Instant, Private",
    template: "%s | Password Generator",
  },
  description:
    "Generate strong, random passwords in your browser. Adjustable length, character sets, and a live strength meter — nothing ever leaves your device.",
  keywords: [
    "password generator",
    "secure password",
    "random password generator",
    "strong password",
    "developer tools",
  ],
  authors: [{ name: "Emmanuel Okeowo" }],
  openGraph: {
    title: "Password Generator — Secure, Instant, Private",
    description:
      "Generate strong, random passwords in your browser. Adjustable length, character sets, and a live strength meter.",
    url: siteUrl,
    siteName: "Password Generator",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Password Generator — Secure, Instant, Private",
    description: "Generate strong, random passwords in your browser. Nothing ever leaves your device.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var theme = stored === "light" || stored === "dark"
      ? stored
      : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
      </head>
      <body className="flex min-h-full flex-col bg-[var(--background)] font-sans text-[var(--foreground)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <header className="border-b border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-4 sm:px-6">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <LockIcon className="h-4.5 w-4.5" />
              </span>
              <span className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                Password Generator
              </span>
            </div>
            <div className="flex items-center gap-1">
              <a
                href="https://github.com/FILOSOFER01/password-generator"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View source on GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-offset-zinc-950"
              >
                <GithubIcon className="h-4.5 w-4.5" />
              </a>
              <ThemeToggle />
            </div>
          </div>
        </header>
        <main id="main-content" className="mx-auto w-full max-w-2xl flex-1 px-4 py-10 sm:px-6">
          {children}
        </main>
        <footer className="border-t border-zinc-200 py-6 dark:border-zinc-800">
          <p className="mx-auto max-w-2xl px-4 text-center text-xs text-zinc-500 sm:px-6 dark:text-zinc-500">
            Passwords are generated locally in your browser and never sent anywhere.
          </p>
        </footer>
      </body>
    </html>
  );
}
