# Agents Instructions

## Project Overview

This is a **multi-landing-page showcase** built with **Vite + React + TypeScript**. Each landing page lives in its own folder and is registered in a central registry that drives routing, the home page grid, and the page switcher.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS v4 + Vanilla CSS per landing page
- **UI Library**: shadcn/ui (New York style, neutral base color)
- **Animations**: GSAP + ScrollTrigger
- **Smooth Scroll**: Lenis
- **Routing**: react-router-dom

## Project Structure

```
src/
├── components/               # Shared components
│   └── LandingPageSwitcher/  # Floating page switcher (appears on landing pages)
├── lib/
│   └── utils.ts              # shadcn utility (cn function)
├── pages/
│   ├── Home/                 # Home page — auto-generates card grid from registry
│   ├── NotFound/             # 404 page
│   └── landings/
│       ├── index.ts          # ★ LANDING PAGES REGISTRY — single source of truth
│       ├── SaasLanding/
│       ├── AgencyLanding/
│       └── NotesOnVision/    # Photography portfolio (GSAP + Lenis)
├── types/
│   └── types.ts              # Shared TypeScript interfaces
├── App.tsx                   # Router setup with dynamic /landing/:slug routes
├── main.tsx                  # Entry point (BrowserRouter wrapper)
└── index.css                 # Global styles + Tailwind + shadcn theme
```

## How to Add a New Landing Page

1. Create a folder: `src/pages/landings/YourPageName/`
2. Add `YourPageName.tsx` and `YourPageName.css`
3. Import and register in `src/pages/landings/index.ts`:

```ts
import YourPageName from "./YourPageName/YourPageName";

// Add to the LANDING_PAGES array:
{
    slug: "your-page-name",
    name: "Your Page Name",
    description: "Brief description of the landing page.",
    component: YourPageName,
}
```

That's it — routing, the home page card, and the switcher all update automatically.

## Key Conventions

- **Each landing page is self-contained** — its own `.tsx` and `.css` files, no shared styles bleeding between pages
- **CSS uses BEM-like naming** scoped with a page prefix (e.g., `.nov-` for Notes on Vision)
- **CSS custom properties** are defined per-page inside the root component class
- **Animations use GSAP** with ScrollTrigger, always cleaned up in `useEffect` return
- **Lenis smooth scroll** is initialized per-page and synced with GSAP's ticker
- **Images use Unsplash URLs** as placeholders — swap with production assets later
- **All sections below the hero** must have `position: relative; z-index: 5; background: var(--page-bg)` for clean scroll transitions

## Commands

```bash
npm run dev      # Start dev server (http://localhost:5173)
npm run build    # TypeScript check + production build
npm run lint     # ESLint
npm run preview  # Preview production build
```

## Important Rules

1. **Always run `npm run build`** after making large changes to verify no TypeScript or build errors
2. **Keep landing pages isolated** — don't create cross-dependencies between landing pages
3. **Follow the existing design system** — respect the typography, color palette, and animation patterns of each landing page
4. **Responsive design is required** — every landing page must work on mobile (768px breakpoint)
5. **Use `@import url(...)` in CSS** for Google Fonts per landing page, not in `index.html`
6. **Path alias**: `@/` maps to `src/` (configured in tsconfig + vite.config)
