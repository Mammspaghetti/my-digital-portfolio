# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```sh
npm run dev          # Vite dev server on port 8080 (HMR overlay disabled)
npm run build        # production build -> dist/
npm run lint         # eslint over the repo
npm run test         # vitest run (single pass)
npm run test:watch   # vitest watch
npm run deploy       # predeploy builds, then gh-pages -d dist
```

Run a single test: `npx vitest run src/test/example.test.ts` (or `npx vitest run -t "name"` to filter by test name).

Caveats on the quality gates — none of them are currently green-as-a-baseline:

- `npm run lint` **exits non-zero today** on 4 pre-existing errors: `no-empty-object-type` in `src/components/ui/{command,textarea}.tsx`, `no-explicit-any` in `src/pages/Projets.tsx:24`, `no-require-imports` in `tailwind.config.ts:97`. Plus 7 `react-refresh/only-export-components` warnings in `src/components/ui/*`. Compare before/after rather than requiring a clean run, and don't fix shadcn/ui vendored files as a side effect.
- `npm run build` is `vite build` alone — there is no `tsc -b` step, so **type errors never fail the build**. Run `npx tsc -p tsconfig.app.json --noEmit` if you need type checking (it is loose; see Conventions).
- `src/test/example.test.ts` (`expect(true).toBe(true)`) is the only test file. There is no real coverage to lean on.
- `playwright.config.ts` / `playwright-fixture.ts` import `lovable-agent-playwright-config`, which is **not** in `package.json` and not installed (`@playwright/test` is, but there are no specs and no e2e script) — there is no working e2e suite. Vitest (jsdom, globals enabled, setup in `src/test/setup.ts` which stubs `matchMedia`, matching `src/**/*.{test,spec}.{ts,tsx}`) is the only test runner.

## Architecture

Single-page React 18 + Vite + TypeScript portfolio, deployed to GitHub Pages at `https://Mammspaghetti.github.io/my-digital-portfolio` (`homepage` in `package.json`; `npm run deploy` pushes `dist/` to the `gh-pages` branch — `dist/` is gitignored). Two deployment-driven constraints shape the code:

- `vite.config.ts` sets `base: "/my-digital-portfolio/"`.
- `src/main.tsx` uses **`HashRouter`**, not `BrowserRouter` — routes are `#/cv`, `#/projets`, `#/map`. Keep it that way; GitHub Pages has no SPA rewrite.
- Absolute asset URLs (e.g. `href="/CV-Pitis.pdf"` in `src/pages/CV.tsx`) resolve against the domain root, not the `base`, so they only work locally. Prefer `import.meta.env.BASE_URL`-prefixed paths when touching `public/` assets.

Routes live in `src/App.tsx` (`/`, `/cv`, `/projets`, `/map`, `*`). `Navbar` renders outside `Routes`; note `MapPage` also renders its own `<Navbar />`, so that page has two.

### Content is data, not JSX

Two separate content pipelines — know which one a change belongs to:

1. **CV page content** lives entirely in the i18n JSON, not in `CV.tsx`. `src/pages/CV.tsx` pulls arrays of objects out of translations via `t("cv.experienceList", { returnObjects: true })` (same for `educationList`, `skillsList`, `willSkillsList`). Adding or editing a job/diploma/skill means editing **all three** of `src/assets/i18n/{fr,en,it}.json` and keeping their array shapes and lengths identical (today: 4 / 2 / 4 / 4 entries respectively in each language). Item shapes, mirrored by the local interfaces at the top of `CV.tsx`:
   - `experienceList`: `{ period, title, company, description }`
   - `educationList`: `{ period, title, school, description }`
   - `skillsList` / `willSkillsList`: `{ category, items[] }`
2. **Projects** come from `src/data/engineeringProjects/*.json` (recruiter-facing) and `src/data/personnalProjects/*.json` (one object per file, loaded by `src/data/projects.ts` via `import.meta.glob`, rendered by `src/components/ProjectCard.tsx`; `personnalProjects` spelling is load-bearing). Each entry: `title`, `description`, `tags[]`, optional `linkUrl`, `downloadUrl`, `githubUrl`, `info`, and a required `color`.
   - `color` must be one of `terminal-green | terminal-yellow | terminal-blue | terminal-pink` — `Projets.tsx` maps it through the `colorClasses`/`dotColorClasses` lookup tables and any other value renders `undefined` classes.
   - `linkUrl` starting with `http` renders an external `<a>`; otherwise it renders a router `<Link>` (that is how the internal `/map` project links).
   - `info` is injected with `dangerouslySetInnerHTML`, so it may contain HTML — and is also what gates the "Info" modal button.
   - `src/data/unaivableProjects.json` is a fully commented-out archive (not valid JSON, never imported). `src/data/projects/*.json` are unused; two are empty.

### i18n

`src/translate.ts` initialises i18next with fr/en/it bundled at build time and is imported for side effects from `main.tsx`. The active language is read from and written to `localStorage["lang"]` by `Navbar.tsx`; default and fallback are `fr`. The bundles only cover three namespaces — `hero`, `navbar`, `cv` — so only `HeroSection`, `Navbar` and `CV` are translated; `Projets.tsx` and `MapPage.tsx` are hardcoded French. Adding translated UI elsewhere means adding a new top-level key to all three JSON files.

### Styling

shadcn/ui (`src/components/ui/*`, configured in `components.json`) over Tailwind. The theme is a **dark-only terminal aesthetic**: all HSL design tokens are defined on `:root` in `src/index.css` with no `.dark` variant, even though `tailwind.config.ts` declares `darkMode: ["class"]`. Use the semantic tokens (`bg-card`, `text-muted-foreground`, `border-border`, `text-terminal-blue`, …) and the custom utilities in `index.css` (`.bg-grid`, `.text-glow`, `.text-glow-accent`, `.border-glow`, `.typing-cursor`) rather than raw color values. `MapPage.tsx`'s sidebar is the existing exception (raw `bg-gray-900` / `border-gray-700` / `text-white`) — don't copy that pattern into new code. Fonts: `font-mono` = JetBrains Mono, `font-display` = Space Grotesk, both via CSS vars and imported from Google Fonts at the top of `index.css`.

`framer-motion` is used pervasively for fade-in-up entrance animations (`initial`/`animate` with a `delay: i * 0.08` stagger in lists).

### External dependency

`src/pages/MapPage.tsx` fetches live country data from `https://spaghetticountries.onrender.com/countries` (the author's own Render-hosted NestJS API) and renders it with react-leaflet. There is no fallback or loading state; the free Render instance cold-starts, so an empty map is expected behaviour rather than a bug. Leaflet default marker icons are patched to unpkg CDN URLs at module scope.

### Dead code

Not imported anywhere, so changing them has no effect on the app: `src/components/NavLink.tsx`, `src/components/CV/Skills.Component.tsx`, `src/data/projects/*.json`, `src/data/unaivableProjects.json`, and most of `src/components/ui/*` (vendored shadcn/ui — only `button`, `tooltip`, `toaster`/`sonner` are on a render path).

## Conventions

- Import via the `@/` alias (`@/components`, `@/lib/utils`, `@/data/...`) — configured in `vite.config.ts`, `vitest.config.ts` and `tsconfig.json`.
- TypeScript is deliberately loose: `strict`/`strictNullChecks`, `noImplicitAny`, `noUnusedLocals`/`noUnusedParameters` are all off, and `@typescript-eslint/no-unused-vars` is disabled in `eslint.config.js`. Don't "fix" the codebase to strict mode as a side effect of an unrelated change.
- Code comments and UI copy are in French.
- `lovable-tagger` runs as a Vite plugin in all modes; the project originated from Lovable (see `README.md`, which is still the unedited Lovable template with placeholder project URLs) and files may still be round-tripped through it.
