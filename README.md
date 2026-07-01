# Password Generator

A fast, accessible password generator that runs entirely in your browser. Nothing you generate is ever sent to a server.

**Live demo:** https://password-generator-iota-lovat-10.vercel.app

## Overview

Password Generator is a small, focused developer tool for creating strong, random passwords. It uses the Web Crypto API (`crypto.getRandomValues`) with rejection sampling for unbiased character selection, gives you fine-grained control over length and character sets, and shows a live entropy-based strength estimate as you tune the options.

## Features

- **Cryptographically secure generation** — uses `crypto.getRandomValues` with rejection sampling to avoid modulo bias
- **Configurable options** — length (8–64), uppercase, lowercase, numbers, symbols, and an "exclude ambiguous characters" toggle (`l`, `1`, `I`, `O`, `0`, `o`)
- **Live strength meter** — entropy (in bits) calculated from length × character pool size, mapped to a Weak → Excellent scale
- **One-click copy** with inline success/error feedback
- **Recent password history** (in-memory, current session only) with per-entry reveal/hide and copy, plus a clear-all action
- **Dark mode** — toggle with no flash of incorrect theme on load, respects system preference by default
- **Fully responsive**, mobile-friendly layout
- **Accessible** — labeled form controls, visible focus states, `aria-live` regions for dynamic feedback, skip-to-content link, respects `prefers-reduced-motion`
- **Proper states** — loading skeleton, empty state for history, inline validation (e.g. no character set selected), and a dedicated error boundary / 404 page
- **SEO-ready** — full metadata, Open Graph and Twitter card tags, custom favicon

## Technologies

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)

No UI, state, icon, or animation libraries — every component, icon, and transition is hand-built with Tailwind and the Web Crypto API.

## Installation

```bash
git clone https://github.com/FILOSOFER01/password-generator.git
cd password-generator
npm install
```

## Usage

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # run ESLint
```

## Live Demo

https://password-generator-iota-lovat-10.vercel.app

## License

Licensed under the [MIT License](./LICENSE).
