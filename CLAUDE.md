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
- **Clerk** — auth via `@clerk/nextjs`; `middleware.ts` runs `clerkMiddleware()` on all routes; `ClerkProvider` wraps the app in `app/layout.tsx`
- **Prettier** — format on save configured in `.vscode/settings.json`; config in `.prettierrc`
- **lucide-react** for icons

## Path Aliases

`@/` maps to the project root. Use `@/components`, `@/lib/utils`, `@/components/ui`, `@/lib`, `@/hooks`.

## Architecture

```
app/
  layout.tsx           # Root layout — ClerkProvider, Navbar, fonts, metadata
  (public)/
    page.tsx           # Home page (/) — HeroSection + book grid
    add-book/
      page.tsx         # Add new book form (in progress)
  globals.css          # All CSS: design tokens, utility classes, Clerk overrides
components/
  Navbar.tsx           # Client component — Clerk auth buttons, active-link highlight
  HeroSection.tsx      # Hero banner with illustration and steps card
  BookcCard.tsx        # Client component — next/image with coverColor fallback on error
  ui/                  # shadcn components
lib/
  constants.ts         # sampleBooks: BookCardProps[] — Open Library cover URLs
  utils.ts             # cn() helper (clsx + tailwind-merge)
types.d.ts             # Global types — BookCardProps interface
middleware.ts          # Clerk middleware (clerkMiddleware()) — runs on all routes; no routes are gated yet
public/assets/         # Static images and SVGs
```

**Route group**: `app/(public)/` is a layout-less route group — pages inside it still render at their natural URL paths (`/`, `/add-book`) but are grouped together without adding a segment to the URL.

**BookcCard** (`components/BookcCard.tsx`) is a `'use client'` component that renders `next/image` and falls back to a solid `coverColor` background div if the image fails to load. Always use it for book cover images.

**Image sources**: Book covers use `covers.openlibrary.org` (which redirects through `archive.org`). Both hostnames are whitelisted in `next.config.ts` under `images.remotePatterns`.

## Design System

All styles live in `app/globals.css`. **Do not use hardcoded color values** — reference CSS variables:

- Brand/accent: `var(--color-brand)` (#663820 warm brown), `var(--color-brand-hover)`
- Backgrounds: `var(--bg-primary)`, `var(--bg-secondary)`, `var(--bg-tertiary)`
- Text: `var(--text-primary)`, `var(--text-secondary)`, `var(--text-muted)`
- Shadows: `var(--shadow-soft-sm)`, `var(--shadow-soft)`, `var(--shadow-soft-md)`, `var(--shadow-soft-lg)`
- Borders: `var(--border-subtle)`, `var(--border-medium)`
- Navbar height: `var(--navbar-height)` (74px)

**Pre-built utility classes** cover most recurring patterns — check before writing custom styles. Key groups: `.wrapper`, `.container`, `.library-hero-*`, `.library-step-*`, `.book-card-*`, `.btn-primary`, `.btn-secondary`, `.vapi-*`, `.transcript-*`, `.upload-dropzone-*`.

**Fonts**: Geist Sans (`--font-geist-sans`) and Poppins (`--font-poppins`) via `next/font/google`. IBM Plex Serif used inline for serif headings (`font-family: 'IBM Plex Serif', serif`).

Dark mode via `.dark` class — CSS variables swap automatically in `globals.css`.

## Clerk Auth

- Sign-in and sign-up open as **modals** (`mode="modal"` on `<SignInButton>` and `<SignUpButton>`)
- Use `<Show when="signed-in">` / `<Show when="signed-out">` instead of the deprecated `<SignedIn>` / `<SignedOut>`
- Import auth components from `@clerk/nextjs`; server-side auth from `@clerk/nextjs/server`
- Clerk UI overrides (`.cl-*` selectors) are already defined in `globals.css`

## Planned Features (not yet implemented)

- `/library` — book library listing page
- VAPI voice-assistant integration (CSS utilities already in `globals.css`)
