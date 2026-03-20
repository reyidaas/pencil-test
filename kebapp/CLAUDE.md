# Project Overview

This is a React web application built with the following tech stack:

## Tech Stack

- **React 19** — UI library
- **TypeScript** — type-safe JavaScript
- **Vite** — build tool and dev server
- **TanStack Router** — file-based routing (`src/routes/`)
- **TanStack Start** — full-stack React framework built on TanStack Router, enabling SSR, server functions, and API routes
- **Tailwind CSS v4** — utility-first styling
- **shadcn/ui** — component library (New York style, zinc base color)
- **lucide-react** — icon library
- **class-variance-authority + clsx + tailwind-merge** — class management utilities
- **Vitest + Testing Library** — unit and component testing
- **Prettier + ESLint** — code formatting and linting

## Path Aliases

- `#/*` maps to `src/*` (e.g. `#/components/ui/button`)

## shadcn/ui Components

**Always prefer shadcn/ui components** over writing custom UI from scratch. Before building any UI element, check whether a shadcn component exists for it.

- Install new shadcn components as needed: `npx shadcn@latest add <component>`
- Components are installed into `src/components/ui/`
- The project uses the **New York** style with **zinc** base color and CSS variables

## Component Guidelines

- **Split components into smaller pieces.** Each component should have a single, clear responsibility. If a component is doing too much or is hard to read, break it into smaller sub-components.
- Keep presentational and logic concerns separate where practical.
- Place shared/reusable components in `src/components/`, page-specific sub-components can live alongside their route file or in a dedicated subdirectory.
- Prefer named exports for components.

## Scripts

```bash
npm run dev       # Start dev server on port 3000
npm run build     # Production build
npm run test      # Run tests
npm run check     # Format + lint fix
```

---

## Product: KebabHQ — Kebab Ordering Platform

This app is **KebabHQ**, an internal kebab ordering and management dashboard. The design is available in `pencil-new.pen`.

### Visual Design

- **Theme**: Dark terminal/hacker aesthetic
- **Font**: JetBrains Mono throughout (monospace, all-caps labels)
- **Accent color**: Purple (`#7C3AED` range)
- **Style**: High-contrast dark background, minimal borders, badge-style status labels

### Application Structure

The app is a single-page dashboard with a left sidebar and main content area.

#### Sidebar Navigation

Two sections — **MAIN** and **ACCOUNT**:

- **MENU** — browse available kebab items
- **MOST POPULAR** — trending/top-ordered items
- **NEW ORDER** — create a new order
- Account info at the bottom (user: Alex K. / alex@kebaphq.com)

#### Main Dashboard Sections

1. **Stats bar** — shows key metrics: total items, order count, latest order ID (e.g. `#ORD-2847`)
2. **Menu grid** — food item cards with images and "ADD TO ORDER" buttons
3. **Order Creation panel** — item customization (meat type, extras/toppings), order summary, total price, and "GO TO CART" CTA
4. **Order History table** — list of past orders with status badges: `PENDING`, `CONFIRMED`, `FAILED`
5. **Chat / comments panel** (right side) — per-order notes or team communication
6. **Account / Settings section** — user profile and preferences

### Key Domain Concepts

| Term | Meaning |
|---|---|
| Order | A customer/staff kebab order, identified by `#ORD-XXXX` |
| Item | A menu product (kebab variant with image, name, price) |
| Status | Order lifecycle state: `PENDING` → `CONFIRMED` → `FAILED` or completed |
| Cart | Staging area before finalizing an order |
