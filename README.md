# 🎨 Landing Pages Showcase

A collection of beautifully crafted landing pages built with **React + TypeScript + Vite**. Each page is a self-contained design with its own styling, animations, and interactions — all managed through a central registry for effortless navigation.

## ✨ Featured Landing Pages

| Page | Description | Route |
|------|-------------|-------|
| **Notes on Vision** | High-end photography portfolio with GSAP animations, image collage, and parallax | `/landing/notes-on-vision` |
| **SaaS Landing** | Modern SaaS product page with gradient hero | `/landing/saas` |
| **Agency Landing** | Creative digital agency page with warm palette | `/landing/agency` |

## 🛠 Tech Stack

- **React 19** + **TypeScript** — Component framework
- **Vite 7** — Lightning-fast build tool
- **Tailwind CSS v4** — Utility-first styling
- **shadcn/ui** — Pre-built UI components (New York style)
- **GSAP + ScrollTrigger** — Scroll-driven animations
- **Lenis** — Smooth inertia scrolling
- **react-router-dom** — Client-side routing

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The dev server runs at **http://localhost:5173/**. The home page displays a card grid of all landing pages.

## 📁 Project Structure

```
src/
├── components/               # Shared components (page switcher, etc.)
├── lib/utils.ts              # shadcn utility (cn function)
├── pages/
│   ├── Home/                 # Home page — auto-generates card grid
│   ├── NotFound/             # 404 page
│   └── landings/
│       ├── index.ts          # ★ Landing Pages Registry
│       ├── SaasLanding/
│       ├── AgencyLanding/
│       └── NotesOnVision/    # Photography portfolio
├── types/types.ts            # Shared TypeScript interfaces
├── App.tsx                   # Router with dynamic /landing/:slug
├── main.tsx                  # Entry point
└── index.css                 # Global styles + Tailwind + shadcn theme
```

## ➕ Adding a New Landing Page

1. Create a folder: `src/pages/landings/YourPage/`
2. Add `YourPage.tsx` and `YourPage.css`
3. Register in `src/pages/landings/index.ts`:

```ts
import YourPage from "./YourPage/YourPage";

// Add to LANDING_PAGES array:
{
    slug: "your-page",
    name: "Your Page",
    description: "A brief description.",
    component: YourPage,
}
```

Routing, the home page, and the page switcher all update automatically.

## 🎯 Design Principles

- **Self-contained pages** — each landing page owns its styles and animations
- **BEM-like scoped CSS** — prefixed per page (e.g., `.nov-` for Notes on Vision)
- **Responsive first** — all pages work down to mobile (768px breakpoint)
- **Animation cleanup** — GSAP contexts are properly reverted in `useEffect` returns
- **Clean scroll transitions** — all sections use solid backgrounds with z-index layering

## 📜 License

MIT
