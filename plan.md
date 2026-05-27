# Portfolio Website — Project Documentation

> **Purpose:** This document describes the full architecture, structure, and behavior of the portfolio project so that any developer or AI agent can understand, run, and extend it without additional context.

---

## 1. Project Overview

This is a **single-page personal portfolio website** for a frontend developer. It presents professional identity, work experience, projects, skills, and contact information in a modern, animated, responsive layout.

The site is built as a **static marketing/portfolio front end** with no custom backend. All content (text, links, project data, skills) is defined **inline in React components** rather than fetched from a database or CMS.

**Main idea:** One scrollable landing page with anchor-based navigation (`#home`, `#about`, etc.), dark/light theme support, and polished UI animations to showcase frontend development capabilities.

---

## 2. Goals and Objectives

| Goal | Description |
|------|-------------|
| **Professional presence** | Present the developer’s profile, experience, and projects to recruiters and clients. |
| **Showcase technical skills** | Demonstrate React, Next.js, Tailwind CSS, Framer Motion, and component-driven UI (shadcn/ui). |
| **Responsive UX** | Work well on mobile, tablet, and desktop with a collapsible mobile nav. |
| **Performance & accessibility** | Use Next.js App Router, optimized images (with `unoptimized` flag in config), semantic sections, and ARIA labels where applicable. |
| **Easy customization** | Content lives in section components; update arrays/objects to change copy, links, and project cards. |

---

## 3. Key Features

- **Hero section** — Headline, rotating tech labels (React / Next.js), CTA buttons (Download CV, Contact), social links, profile image.
- **About section** — Bio, info cards (education, location, contact), workspace image.
- **Experience section** — Timeline-style cards for training, self-learning, and team projects.
- **Projects section** — Filterable project grid (All, HTML, CSS, JavaScript, React, Next.js) with demo/GitHub links.
- **Skills section** — Tabbed UI: frontend skills (icons), tools (progress bars), languages (progress bars).
- **Contact section** — Contact info card + message form (client-side simulated submit with toast).
- **Header** — Fixed nav, scroll-aware background, theme toggle (light/dark via `localStorage`), mobile menu.
- **Footer** — Quick links, social links, copyright.
- **Theme** — Dark/light mode toggled on `<html class="dark">` via Header (not `next-themes` in layout; `ThemeProvider` exists but is unused in root layout).
- **Animations** — Framer Motion for scroll reveals, hover tooltips, project filter transitions.
- **Analytics** — Vercel Analytics injected in root layout.

---

## 4. System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Browser (Client)                         │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  Next.js App Router — Single Route: `/` (app/page.tsx) │  │
│  │  ┌─────────┐  ┌──────────────────────────────────┐  │  │
│  │  │ Header  │  │ Main (section components)         │  │  │
│  │  │ (client)│  │ Hero → About → Experience →     │  │  │
│  │  └─────────┘  │ Projects → Skills → Contact      │  │  │
│  │               └──────────────────────────────────┘  │  │
│  │  ┌─────────┐                                         │  │
│  │  │ Footer  │                                         │  │
│  │  └─────────┘                                         │  │
│  └───────────────────────────────────────────────────────┘  │
│  Static assets: /public/*                                    │
│  No API routes | No database | No authentication            │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    Vercel Analytics (optional, production)
```

**Architecture type:** Static / JAM-style frontend (Next.js SSR/SSG for pages, heavy client interactivity in `"use client"` sections).

**Rendering model:**

- `app/layout.tsx` — Server Component (metadata, fonts, global CSS, Analytics).
- `app/page.tsx` — Server Component composing section components.
- Most sections and `Header` — Client Components (`"use client"`) for hooks, animations, and browser APIs.

---

## 5. Tech Stack

### Frontend

| Technology | Version (package.json) | Role |
|------------|------------------------|------|
| **Next.js** | 16.0.10 | Framework, App Router, `next/image`, Turbopack dev |
| **React** | 19.2.0 | UI library |
| **TypeScript** | ^5 | Type safety |
| **Tailwind CSS** | ^4.1.9 | Utility-first styling |
| **Framer Motion** | 12.23.26 | Animations |
| **shadcn/ui** | (via components.json) | Radix-based UI primitives in `components/ui/` |
| **Lucide React** | ^0.454.0 | Icons |
| **next-themes** | ^0.4.6 | Theme provider (component present; layout uses manual theme in Header) |
| **@vercel/analytics** | 1.3.1 | Usage analytics |

### Supporting libraries

- `clsx` + `tailwind-merge` — `cn()` utility for class names (`lib/utils.ts`)
- `class-variance-authority` — Button/component variants
- `zod`, `react-hook-form`, `@hookform/resolvers` — Available for forms (contact form currently uses simple `useState`)
- Radix UI primitives — Dialog, Tabs, Toast, etc. (via shadcn components)

### Tooling

- **PostCSS** — Tailwind v4 pipeline (`postcss.config.mjs`)
- **npm** — Package manager (`package-lock.json` present; `pnpm-lock.yaml` is minimal/legacy)

### Backend

**None.** No `app/api/` routes, no server actions for persistence, no database.

---

## 6. Folder & Code Structure

```
portfolio-website/
├── app/
│   ├── layout.tsx          # Root layout: metadata, fonts, globals.css, Analytics
│   ├── page.tsx            # Home page: composes all sections
│   └── globals.css         # Tailwind + CSS variables (design tokens)
├── components/
│   ├── header.tsx          # Nav, theme toggle, mobile menu
│   ├── theme-provider.tsx  # next-themes wrapper (not wired in layout)
│   ├── sections/           # Page sections (primary content to edit)
│   │   ├── hero-section.tsx
│   │   ├── about-section.tsx
│   │   ├── experience-section.tsx
│   │   ├── projects-section.tsx
│   │   ├── skills-section.tsx
│   │   ├── contact-section.tsx
│   │   └── footer.tsx
│   └── ui/                 # shadcn/ui components (Button, Card, Input, etc.)
├── hooks/
│   ├── use-mobile.ts       # Mobile breakpoint hook
│   └── use-toast.ts        # Toast notifications
├── lib/
│   └── utils.ts            # cn() helper
├── public/                 # Static images, icons, placeholders
├── styles/                 # (if present) additional styles
├── components.json         # shadcn configuration & path aliases
├── next.config.mjs         # Next.js config
├── postcss.config.mjs
├── tsconfig.json           # Path alias: @/* → project root
├── package.json
└── plan.md                 # This document
```

### Path aliases (`tsconfig.json` / `components.json`)

| Alias | Resolves to |
|-------|-------------|
| `@/components` | `./components` |
| `@/components/ui` | `./components/ui` |
| `@/lib` | `./lib` |
| `@/hooks` | `./hooks` |

### Key files for customization

| File | What to change |
|------|----------------|
| `components/sections/hero-section.tsx` | Name, tagline, social URLs, CV button behavior |
| `components/sections/about-section.tsx` | Bio, education, contact info |
| `components/sections/experience-section.tsx` | `experiences` array |
| `components/sections/projects-section.tsx` | `projects` array, filters |
| `components/sections/skills-section.tsx` | `skillCategories` object |
| `components/sections/contact-section.tsx` | Contact details, form submission logic |
| `components/header.tsx` / `footer.tsx` | Nav labels, social links |
| `app/layout.tsx` | SEO `metadata` (title, description, icons) |
| `public/` | Images referenced by sections |

---

## 7. API Endpoints

**None.** This project does not define Next.js Route Handlers (`app/api/**`) or external API integrations.

| Type | Status |
|------|--------|
| REST API | Not implemented |
| GraphQL | Not implemented |
| Server Actions | Not used for data persistence |
| Contact form | Simulated on client (`setTimeout` + toast); no email service |

**To add real contact submission:** Integrate e.g. Resend, Formspree, EmailJS, or a custom `app/api/contact/route.ts` and update `handleSubmit` in `contact-section.tsx`.

---

## 8. Data Flow

```
User visits /
    → layout.tsx wraps page (metadata, Analytics, global styles)
    → page.tsx renders Header + sections + Footer

Section data flow (all local, no fetch):
    Component state/constants (arrays in each section file)
        → map() → UI (Card, Badge, Image, Button)
        → User interaction (filter, tabs, form) updates React state only

Theme flow:
    Header mount → read localStorage "theme" OR system prefers-color-scheme
        → setState(theme) + document.documentElement.classList.toggle("dark")
    User clicks toggle → update state + localStorage + <html> class

Contact form flow:
    User fills form → handleSubmit
        → preventDefault → isSubmitting=true
        → await 2s delay (simulation)
        → toast success → reset form → isSubmitting=false

Projects filter flow:
    activeFilter state → filteredProjects derived array → re-render grid (Framer layout)
```

**No global state manager** (Redux, Zustand, etc.). Each section owns its own `useState`.

---

## 9. User Roles

| Role | Access |
|------|--------|
| **Visitor** | Read-only browsing; can use contact form (UI only; no backend delivery). |
| **Site owner / developer** | Edits source code and `public/` assets; deploys build to hosting. |

There is **no authentication**, **no admin panel**, and **no multi-user system**.

---

## 10. Installation and Setup Guide

### Prerequisites

- **Node.js** 18+ (recommended 20+ for Next.js 16)
- **npm** (or pnpm/yarn if you prefer; project uses `package-lock.json`)

### Steps

```bash
# Clone or open the project directory
cd portfolio-website

# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

### Production build

```bash
npm run build
npm start
```

Build output is served by Next.js on port 3000 by default (`next start`).

---

## 11. Environment Variables

**Currently: none required.** The codebase does not reference `process.env` or `.env` files.

| Variable | Required | Notes |
|----------|----------|-------|
| — | No | Add when integrating analytics keys, email APIs, or CMS |

**Example future variables:**

```env
# Optional — if you add a contact API
RESEND_API_KEY=
CONTACT_EMAIL=

# Optional — if using public env for client
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

Create `.env.local` at project root (never commit secrets). Next.js loads it automatically.

---

## 12. How to Run the Project

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server with Turbopack at `http://localhost:3000` |
| `npm run build` | Production build |
| `npm start` | Serve production build |
| `npm run lint` | Run ESLint (if configured) |

**Default dev URL:** `http://localhost:3000`  
**Network URL:** Shown in terminal when dev server starts (e.g. `http://192.168.x.x:3000`).

---

## 13. Important Notes / Assumptions

1. **Placeholder content** — URLs (`github.com/yourusername`), emails (`dev@example.com`), phone numbers, and project demo links are **placeholders** and must be replaced before production use.

2. **Contact form is not functional** — Submission is simulated; messages are **not** sent to email or stored.

3. **Download CV button** — In `hero-section.tsx`, the button has no `href` or file link; wire it to a PDF in `public/` (e.g. `/cv.pdf`).

4. **TypeScript build** — `next.config.mjs` sets `typescript.ignoreBuildErrors: true`, so type errors may not fail production builds.

5. **Images** — `images.unoptimized: true` disables Next.js image optimization (common for static export–friendly or v0-generated setups).

6. **Single route** — Only `/` exists; no blog, no dynamic `[slug]` pages.

7. **Bilingual labels prepared but not used in UI** — Some objects include `labelAr` / `valueAr` (e.g. header nav, about info) but the rendered UI shows English only.

8. **`ThemeProvider`** — Exists in `components/theme-provider.tsx` but root layout does not wrap children with it; theme is handled manually in `Header`.

9. **Origin** — `metadata.generator: "v0.app"` suggests initial scaffold from v0; extended with custom sections.

10. **Large `components/ui/` folder** — Many shadcn components are installed; only a subset is used by the portfolio (Button, Card, Input, Tabs, Badge, Label, Textarea, Toast, etc.).

---

## 14. Future Improvements (Optional)

- [ ] Connect contact form to EmailJS, Resend, or API route
- [ ] Add real CV download link in `public/`
- [ ] Centralize site content in `content/site.ts` or MDX for easier edits
- [ ] Enable Next.js image optimization (`unoptimized: false`) on Vercel
- [ ] Wire `ThemeProvider` in layout or remove unused component
- [ ] Add i18n (Arabic/English) using `labelAr` fields already in data
- [ ] Add `README.md` symlink or duplicate of this doc for GitHub
- [ ] CMS integration (Sanity, Contentful) for projects/experience
- [ ] SEO: Open Graph images, `sitemap.xml`, `robots.txt`
- [ ] E2E tests (Playwright) for navigation and form validation
- [ ] Fix `ignoreBuildErrors` and resolve any TypeScript issues
- [ ] Blog or case-study subpages under `app/projects/[slug]`

---

## Quick Reference for AI Agents

| Question | Answer |
|----------|--------|
| Entry point | `app/page.tsx` |
| Where is content? | `components/sections/*.tsx` inline arrays |
| Backend? | None |
| Env vars? | None required |
| Run dev | `npm install && npm run dev` |
| Change theme logic | `components/header.tsx` |
| Add API | Create `app/api/.../route.ts` and call from client |

---

*Last updated: May 2026 — matches codebase structure of Next.js 16 portfolio project.*
