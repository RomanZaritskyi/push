# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Collaboration preference

User writes code themselves. **Do not edit source files.** Show code in chat blocks; user types it. Exception: explicit "apply this" / "edit file" request from user.

## Commands

Package manager: **pnpm** (lockfile present).

- `pnpm dev` — Vite dev server with HMR
- `pnpm build` — `tsc -b && vite build` (type-check then bundle)
- `pnpm lint` — ESLint over `.{ts,tsx}`
- `pnpm preview` — preview built bundle

No test runner is wired up.

## Stack

Vite 8 + React 19 + TypeScript 6 + Tailwind v4 (via `@tailwindcss/vite`) + `react-router-dom` v7 + `recharts`. JSX runtime is `react-jsx`. `verbatimModuleSyntax` is on — use `import type` for type-only imports.

## Architecture

### Feature-based layout

```text
src/
  main.tsx              # mounts <ThemeProvider><AuthProvider><App/></AuthProvider></ThemeProvider>
  App.tsx               # all routes; wraps protected ones in <ProtectedRoute>
  index.css             # design tokens + Tailwind @theme mapping
  theme/theme-provider  # dark/light Context, persists to localStorage
  auth/                 # AuthProvider (stub) + ProtectedRoute
  features/<name>/      # one folder per screen: home, log, done, charts, profile, auth
  shared/               # PrimaryButton, OutlineButton, Avatar, TabBar, ProgressRing, icons, etc.
```

Each feature owns its screen component and feature-local pieces (e.g. `features/charts/segmented-control.tsx`, `features/log/big-step-btn.tsx`). Cross-screen reusables live in `shared/`.

### Routing

All routes declared in [App.tsx](src/App.tsx). `/` = sign-in (public); `/home`, `/log`, `/done`, `/charts`, `/profile` are wrapped in `<ProtectedRoute>` which redirects to `/` when `useAuth().user` is null. `/done` reads `?count=N` from the query string.

### Auth (stub)

[src/auth/auth-provider.tsx](src/auth/auth-provider.tsx) is a localStorage-backed stub — `signIn(provider)` fakes a user, `signOut()` clears it. Real Apple/Google OAuth (Firebase or Supabase) is not yet integrated. Code contains `// TODO step 11+: write to api/sessions` markers where backend hookup belongs.

### Theming — important pattern

Dark and light palettes live as CSS custom properties in [src/index.css](src/index.css) under `:root` (dark, default) and `[data-theme="light"]`. The `ThemeProvider` toggles `document.documentElement.dataset.theme` and persists to `localStorage`.

A Tailwind v4 `@theme` block in the same file re-exposes those vars as utility classes — so `bg-bg`, `text-ink`, `text-muted`, `border-border-soft`, `bg-accent`, `text-accent3`, etc. are real classes that resolve to the current palette. **Always prefer these utilities over hardcoded hex.** When a new token is needed, add the CSS var to both palettes, then add it to `@theme` so a utility class is generated.

Note: `surface` colors are often used with `/75` opacity + `backdrop-blur-sm` (frosted cards).

### Design contract

The complete visual spec — colors, typography, spacing, every screen's layout and behavior — is in [pushups/pushups/design_handoff_pushup/README.md](pushups/pushups/design_handoff_pushup/README.md). The `reference/` HTML next to it is a clickable prototype. Match it pixel-close; tokens and layout numbers in that doc are authoritative. The current React code already implements the screens against this spec, with mock data and the auth/sessions backend stubbed.

### Conventions

- File names are kebab-case (`progress-ring.tsx`, `log-pushups.tsx`); exported React components are PascalCase.
- One typo to be aware of: [src/shared/primaty-button.tsx](src/shared/primaty-button.tsx) (filename is `primaty-`, export is `PrimaryButton`). Same for `start-card.tsx` exporting `StatCard`.
- Numbers use Tailwind arbitrary values for the design's precise sizes (`px-5.5`, `text-[86px]`, `letter-spacing: -1.5px`) — don't round to default scale.
- `ProgressRing` is the central visual primitive — two SVG circles, value clamped 0..1, children rendered absolutely centered inside.
