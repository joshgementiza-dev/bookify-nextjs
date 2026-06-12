# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Critical: Next.js Version Warning

This project uses **Next.js 16.2.9 with React 19** — a version with breaking API changes not reflected in most training data. Before writing any Next.js-specific code (routing, data fetching, server components, middleware, etc.), read the relevant guide in `node_modules/next/dist/docs/`.

## Commands

All commands run from the `bookify/` directory (the repo root):

```bash
npm run dev      # Start dev server at localhost:3000
npm run build    # Production build
npm run lint     # Run ESLint
npm start        # Start production server
```

To add a shadcn component:
```bash
npx shadcn add <component-name>
```

## Stack

- **Next.js 16.2.9** (App Router) + **React 19** + **TypeScript** (strict mode)
- **Tailwind CSS v4** — configured via `@tailwindcss/postcss`, no `tailwind.config.js`; CSS is the source of truth
- **shadcn/ui** (style: `base-nova`) — components live in `components/ui/`, backed by **@base-ui/react**
- **lucide-react** for icons

## Path Aliases

`@/` maps to the project root. Use `@/components`, `@/lib/utils`, `@/components/ui`, `@/lib`, `@/hooks`.

## Design System

The entire design system is defined in `app/globals.css` as CSS custom properties and Tailwind utility classes. **Do not use hardcoded color values** — reference the variables instead:

- Brand/accent: `var(--color-brand)` (#663820 warm brown), `var(--color-brand-hover)`
- Backgrounds: `var(--bg-primary)`, `var(--bg-secondary)`, `var(--bg-tertiary)`
- Text: `var(--text-primary)`, `var(--text-secondary)`, `var(--text-muted)`
- Shadows: `var(--shadow-soft-sm)`, `var(--shadow-soft)`, `var(--shadow-soft-md)`, `var(--shadow-soft-lg)`
- Borders: `var(--border-subtle)`, `var(--border-medium)`
- Navbar height: `var(--navbar-height)` (74px)

**Pre-built utility classes** in `globals.css` cover most recurring patterns — check there before writing custom styles. Key groups: `.wrapper`, `.container`, `.navItem`, `.btn-primary`, `.btn-secondary`, `.book-card-*`, `.library-*`, `.vapi-*`, `.transcript-*`, `.voice-selector-*`, `.upload-dropzone-*`.

**Fonts**: Geist Sans (`--font-geist-sans`) and Poppins (`--font-poppins`) loaded via `next/font/google` in `layout.tsx`. IBM Plex Serif is used inline for serif headings and brand elements (`font-family: 'IBM Plex Serif', serif`).

Dark mode is supported via the `.dark` class (CSS variables swap in `globals.css`).

## Architecture

```
app/
  layout.tsx       # Root layout — mounts Navbar, loads fonts, sets metadata
  page.tsx         # Home page (/)
  globals.css      # All CSS: Tailwind imports, design tokens, utility classes, Clerk overrides
components/
  Navbar.tsx       # Client component — active-link highlighting via usePathname
  ui/              # shadcn components (currently: button.tsx)
lib/
  utils.ts         # cn() helper (clsx + tailwind-merge)
public/assets/     # Static images and SVGs used across the app
```

The Navbar links to `/library` and `/add-book` — those routes are not yet implemented.

The CSS includes utility classes for Clerk auth UI overrides (`.cl-*`) and VAPI voice-assistant component styling (`.vapi-*`) — these features are planned but not yet wired up.
