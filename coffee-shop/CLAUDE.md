# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server on port 3000
npm run build      # Production build
npm run test       # Run tests with Vitest
npm run lint       # ESLint
npm run format     # Prettier check
npm run check      # Prettier write + ESLint fix
```

To run a single test file: `npx vitest run src/path/to/file.test.tsx`

## Architecture

This is a **TanStack Start** app (React SSR framework built on Vite) with file-based routing.

**Routing** — `src/routes/` uses TanStack Router's file-based convention. `__root.tsx` is the shell/layout wrapping all routes. Route files export a `Route` constant created with `createFileRoute`. The router is configured in `src/router.tsx` and the route tree is auto-generated to `src/routeTree.gen.ts` (do not edit manually).

**Path aliases** — `#/*` maps to `src/*` (defined in `package.json` imports and resolved by `vite-tsconfig-paths`).

**Styling** — Tailwind CSS v4 (imported via `@import "tailwindcss"` in `src/styles.css`). Design tokens are CSS custom properties defined in `:root` and `:root[data-theme="dark"]`. Key utility classes: `.page-wrap` (centered max-width container), `.island-shell` (card/panel style), `.display-title` (Fraunces serif font). Two fonts: Manrope (body/UI) and Fraunces (display headings).

**Theme system** — Light/dark/auto modes stored in `localStorage`. A blocking inline script in `__root.tsx` prevents flash-of-wrong-theme on load. `ThemeToggle` component cycles light → dark → auto.

**Server functions** — Use `createServerFn` from `@tanstack/react-start` for server-side logic callable from client components. Data loading can also use route `loader` functions.

**React Compiler** — Enabled via `babel-plugin-react-compiler` in Vite config. Avoid manual `useMemo`/`useCallback` where the compiler can handle it.

**Testing** — Vitest + `@testing-library/react` with jsdom environment.

## Code Style

**Component structure** — Always split code into small, focused components. Each component should do one thing well. Prefer many small files over large monolithic ones. Extract reusable UI pieces into `src/components/`, keeping route files thin and composed of smaller parts. A component that grows beyond ~100 lines is a signal to decompose it further.
