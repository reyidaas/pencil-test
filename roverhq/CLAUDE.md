# Rover HQ

A Mars rover rental and fleet management platform. Operators can monitor their rover fleet, manage active rentals, track missions, and schedule maintenance — all from a single dashboard.

## Stack

- **Framework**: TanStack Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui
- **Icons**: Lucide React

## Project Structure

src/ ├── app/ │ ├── layout.tsx │ ├── page.tsx # Dashboard (default route) │ ├── fleet/page.tsx │ ├── rentals/page.tsx │ ├── missions/page.tsx │ ├── maintenance/page.tsx │ └── settings/page.tsx ├── components/ │ ├── layout/ │ ├── dashboard/ │ └── ui/ # shadcn/ui primitives ├── lib/ │ └── utils.ts └── types/ └── rover.ts


## Screens

| Route | Description |
|-------|-------------|
| `/` | Dashboard — fleet stats and available rovers for rent |
| `/fleet` | Full rover inventory management |
| `/rentals` | Active and historical rentals |
| `/missions` | Mission planning and tracking |
| `/maintenance` | Maintenance schedules and logs |
| `/settings` | Platform configuration |

## Coding Conventions

- Dark mode only — no light mode toggle needed
- **Always use shadcn/ui components** for all UI primitives — never hand-roll buttons, inputs, badges, cards, tables, etc. Install with `npx shadcn@latest add <component>` as needed.
- No inline styles — Tailwind utility classes only
- One component per file, named exports preferred
- All shared types in `src/types/`, co-located types stay in their component
