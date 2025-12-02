# Flux Kontext Clone (Next.js + TailwindCSS)

## Overview
- Frontend project built with Next.js 14, React 18, TypeScript and TailwindCSS
- Migrates the original HTML/CSS/JS page: Upload/URL, prompt chips, dimension presets and more options, count selector, watermark switch, generate flow, draggable comparison slider, Examples and FAQ
- UI matches `http://localhost:5500/`(python -m http.server 5500), including image positions and interactions

## What Problem This Project Solves
- Converts a static HTML/CSS/JS demo into a production-ready, componentized web app using modern standards.
- Replaces fragile DOM event code with maintainable React components and predictable state.
- Preserves pixel-perfect visual fidelity and image positions across devices while improving performance.
- Adds internationalization and default-language routing so one UI can serve multiple locales cleanly.

### Key Capabilities
- Upload/URL input, prompt chips, dimension presets, count selector, watermark toggle.
- Generate flow with responsive loading and result image replacement.
- High-performance draggable comparison slider (main result and examples) using Pointer events + `requestAnimationFrame`.
- Full FAQ and Examples mapped into structured data for easy editing and localization.

### Why Next.js + Tailwind
- Next.js App Router for per-locale routing, SEO metadata, and file-based composition.
- TailwindCSS for consistent scalable styling, while retaining original class names to match the demo’s look.
- Built-in image optimization and remote domain whitelisting for fast, safe external assets.
- Middleware enforces default English without manual URL changes.

## Getting Started
- Install dependencies: `npm install`
- Start dev server: `npm run dev`
- Open: `http://localhost:3000/` (auto-redirects to `http://localhost:3000/en-US`)

## Tech Stack
- Next.js 14 (App Router)
- React 18 + TypeScript
- TailwindCSS

## Structure
- `app/layout.tsx`: Root layout (HTML, Body)
- `app/[locale]/layout.tsx`: Per-locale layout (Header, content container, i18n Provider)
- `app/[locale]/page.tsx`: Main page (upload, options, generate, compare, examples, FAQ)
- `components/*`: UI components (Uploader, UrlInput, PromptChips, TileGroup, SegmentedControl, Switch, GenerateButton, CompareImage, CompareInline, Examples, Faq, Header)
- `lib/useKontextState.tsx`: Page state and actions (Context)
- `lib/i18n.tsx`: Lightweight i18n Provider reading from `messages/*`
- `messages/en-US.json`, `messages/zh-CN.json`: Copy dictionaries (including full Examples and FAQ)
- `styles/globals.css`, `app/globals.css`: Tailwind directives and minimal custom CSS (keeping original class names)
- `next.config.js`: Remote image domains whitelist
- `middleware.ts`: Default-language redirect (prepend `/en-US` when missing)

## Features
- Upload/URL: show file pills, controlled inputs
- Prompt chips: click to append to textarea
- Dimension presets: 5 primary + 9 extras, active highlighting
- Count selector: 1..5 segmented control
- Watermark switch: controlled, keyboard/touch friendly
- Generate flow: loading state, after ~1.5s updates result image
- Compare slider: draggable split (Pointer events + `requestAnimationFrame`), both in main result and examples
- FAQ: full content per screenshot, 3-column card layout

## Styling
- Tailwind-first, with original class names (e.g., `section__title`, `compare__divider`) to match visual layout
- Comparison uses `--pos` CSS var and `clip-path`; `will-change` hints for performance

## Internationalization
- Default language: English (`en-US`). Middleware redirects `/` or paths without locale to `/en-US`.
- Copy in `messages/en-US.json` and `messages/zh-CN.json`
- Language switch via path prefix (`/en-US`, `/zh-CN`); header switcher can be added on demand

## Remote Images
- Allowed domains: `flux1.ai`, `s.magicaitool.com`
- Add domains in `next.config.js` under `images.remotePatterns` if needed

## Troubleshooting
- Build errors: avoid unresolved path aliases like `@/`; use relative imports (already applied)
- Images not showing: ensure domain is whitelisted or move assets to `public/`
- Flicker on drag: implementation uses Pointer events + `requestAnimationFrame`; report browser/device if issues persist

## Scripts
- `npm run dev`: Dev server (port 3000)
- `npm run build`: Production build
- `npm run start`: Start production server

## Customization
- Copy: edit Examples and FAQ in `messages/*`
- Theme & styles: adjust colors, spacing, shadows in `tailwind.config.js` and `app/globals.css`
- Interactions: modify generate logic and state in `lib/useKontextState.tsx`

## License
- Apache-2.0. See `LICENSE`.
