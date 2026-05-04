# pim.dev

Personal multi-site hub built with Nuxt 4. A single codebase that serves multiple isolated site sections through file-based routing.

## Tech Stack

- **Nuxt 4** (Vue 3, TypeScript)
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **ESLint** + **Prettier**
- **pnpm** (required)

## Prerequisites

- Node.js 20+
- pnpm 9+

## Getting Started

```bash
pnpm install
pnpm dev
```

Opens at `http://localhost:3000`.

## Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start dev server |
| `pnpm build` | Production build |
| `pnpm preview` | Preview production build |

## Project Structure

```
app/
  app.vue                        # Root component
  error.vue                      # Layout-aware error page
  assets/
    css/
      main.css                   # CSS entry point
      _tailwind/                 # Tailwind v4 theme config (variables, animations, variants)
      base/                      # Global styles (fonts, typography, resets)
    fonts/                       # Self-hosted font files
  layouts/
    default.vue                  # Base layout
    portfolio.vue                # Portfolio section layout
    lazy-diner-plans.vue         # Lazy Diner Plans section layout
  pages/
    index.vue                    # Landing page (/)
    portfolio/                   # Portfolio section (/portfolio/*)
    lazy-diner-plans/            # Lazy Diner Plans section (/lazy-diner-plans/*)
public/                          # Static assets (favicon, robots.txt, icons)
```

## Multi-Site Routing

Each site section lives under its own folder in `app/pages/` and uses a dedicated layout. Sections are isolated from each other while sharing the same codebase, design system, and build pipeline.

To add a new section:
1. Create a folder in `app/pages/<section-name>/`
2. Create a layout in `app/layouts/<section-name>.vue`
3. Set `definePageMeta({ layout: '<section-name>' })` in the section's pages
