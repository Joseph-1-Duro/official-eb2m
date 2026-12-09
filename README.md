# Eko Boys 2 Men website

A modern, fast web application for the Eko Boys 2 Men alumni association. The site tells the association's story, publishes activities, lists member profiles, explains the membership process, and gives visitors a way to get in touch.

## Table of Contents
- [Tech Stack](#tech-stack)
- [Pages & Features](#pages--features)
- [Getting Started](#getting-started)
- [Scripts](#scripts)
- [Project Structure](#project-structure)
- [Content Authoring](#content-authoring)
- [Styling & Architecture](#styling--architecture)
- [SEO](#seo)
- [Deployment](#deployment)
- [Support](#support)

## Tech Stack
- **Framework:** Next.js 16 (App Router) with React 19
- **Language:** TypeScript
- **Styling:** SCSS (Sass) — plain `.scss`, BEM classes, one file per component
- **Content:** MDX (`next-mdx-remote` + `gray-matter`) for activities, member profiles and events
- **Animation:** GSAP (`@gsap/react`) with `prefers-reduced-motion` support
- **Validation:** Zod + React Hook Form
- **UI:** Lucide icons, Yet Another React Lightbox, Next.js Image
- **Package manager:** pnpm

## Pages & Features

| Route | Description |
| --- | --- |
| `/` | Home: hero, highlights, mission, event countdown, marquee and recent activities |
| `/about` | The association's story, mission and a link to its activities |
| `/activities` | Activity index |
| `/activities/[slug]` | Activity detail with MDX body, gallery/lightbox and previous/next navigation |
| `/members` | Member directory grid, ordered by office |
| `/members/[slug]` | Individual member bio rendered from MDX |
| `/application` | Membership criteria and application process |
| `/contact` | Validated contact form and map |
| `/404` | Custom not-found page |

Additional features:
- **Membership dropdown** in the navbar linking Members and Application.
- **Responsive navigation** with an animated mobile menu.
- **Event countdown** driven by the next event file in `src/content/events/`.
- **Content-driven pages** — activities, members and events are MDX files, no database required.
- **Accessible interactions** — keyboard-friendly dropdown, visible focus states and reduced-motion fallbacks.
- **Automatic SEO files** — `sitemap.ts` and `robots.ts`.

## Getting Started

### Prerequisites
Ensure you have the following installed:
- Node.js 20 or higher
- pnpm (install with `corepack enable` or `npm install -g pnpm`)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Joseph-1-Duro/official-eb2m.git
   ```

2. Change into the project directory:
   ```bash
   cd official-eb2m
   ```

3. Install the dependencies:
   ```bash
   pnpm install
   ```

4. Run the development server:
   ```bash
   pnpm dev
   ```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment variables
The site works without any environment variables. To point metadata, the sitemap and canonical URLs at a different domain, set:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

The default is `https://ekoboys2men.org` (see `src/lib/site.ts`).

## Scripts
- `pnpm dev` — start the development server
- `pnpm build` — create a production build
- `pnpm start` — run the production build
- `pnpm lint` — run ESLint

## Project Structure

```
src/
├── app/                 # App Router routes and page-level sections
│   ├── _section/        # Home sections and shared page sections
│   ├── about/
│   ├── activities/
│   ├── application/
│   ├── contact/
│   ├── members/
│   ├── layout.tsx       # Root layout, fonts and global metadata
│   ├── page.tsx         # Home
│   ├── robots.ts
│   └── sitemap.ts
├── content/
│   ├── activities/      # Activity MDX files
│   ├── events/          # Event MDX files (countdown + upcoming events)
│   └── members/         # Member profile MDX files
├── lib/                 # Content loaders, date helpers, countdown, site config
├── schemas/             # Zod schemas; TypeScript types via z.infer
├── styles/
│   ├── abstracts/       # Design tokens and shared mixins
│   ├── base/            # Reset, globals and typography
│   ├── components/      # Component styles
│   ├── layout/          # Header, navbar and footer
│   ├── pages/           # Page-specific styles
│   └── main.scss        # Sass entry point
├── ui/
│   ├── components/      # Reusable UI components
│   └── layout/          # Header and footer
├── mdx-components.tsx   # Shared MDX component mapping
└── ...
```

## Content Authoring

All content lives in `src/content/` and is validated with Zod on load. Invalid files are skipped (members/events) or fail the build (activities), so frontmatter must match the schemas in `src/schemas/`.

### Activities — `src/content/activities/*.mdx`

```yaml
---
title: EB2M Mentorship Workshop
description: A short summary used for listing cards and metadata.
category: Events
author: Admin
date: "2026-10-14"          # ISO date
tags:
  - mentorship
  - Lagos Island
cover: /events/example/cover.jpg
coverAlt: Workshop photo
gallery:
  - src: /events/example/1.jpg
    alt: Workshop photo
videos:
  - src: /events/example/clip.mp4
    poster: /events/example/poster.jpg
    title: Workshop highlights
---
```

The body is MDX. Headings, paragraphs, links, blockquotes, tables and lists are styled automatically through `mdx-components.tsx`. For videos, use the mapped component rather than a raw iframe:

```mdx
<YouTube id="VIDEO_ID" title="Video title" />
```

### Members — `src/content/members/*.mdx`

```yaml
---
name: "Henry O. Shofowora"
role: "Managing Consultant/CEO, MSNL Consulting & MSNL Academy"
position: "Chairman, Welfare & Membership Committee"   # optional; shown on the card and controls grid order
set: "1978"                                            # optional
avatar: "/members/henry-shofowora.jpg"                 # optional
linkedin: "https://www.linkedin.com/in/..."            # optional, empty string allowed
excerpt: "Short profile summary."
tags:
  - leadership
---
```

`position` is an EB2M office and is separate from the professional `role`. The grid is sorted by `MEMBER_POSITION_ORDER` in `src/schemas/member.schema.ts`, then alphabetically; unranked positions go last.

### Events — `src/content/events/*.mdx`

```yaml
---
title: Annual General Meeting
summary: Annual General Meeting of the Eko Boys To Men Association.
date: "2026-12-23"        # ISO date; the event leaves the countdown after this day
time: "09:30"             # optional
endTime: "14:00"          # optional
venue: "5 Prince Adelowo, Admiralty Way, Lekki Phase 1, Lagos"
cover: /events/example/cover.jpg   # optional
coverAlt: Event cover              # optional
---
```

The next upcoming event feeds the home-page countdown. Past events drop out automatically.

## Styling & Architecture

- **SCSS only, no CSS Modules.** Global styles are imported once from `src/styles/main.scss`; Sass import order is abstracts → base → layout → components → pages.
- **BEM naming.** Each component owns one partial (for example `src/styles/components/_member-grid.scss` maps to `.member-grid__*`).
- **Design tokens.** Colours, spacing, typography, radii, transitions and z-index live in `src/styles/abstracts/_variables.scss`.
- **Shared mixins.** Responsive helpers, typography presets, interaction states, the GSAP reveal guard and the shared MDX `prose` styles live in `src/styles/abstracts/_mixins.scss`.
- **No inline styles** in page markup — layout belongs in SCSS.
- **Server-first rendering.** Most pages are server components; `"use client"` is reserved for animation and interaction (GSAP reveals, navbar, gallery, forms, countdown).
- **Reduced motion.** Animations are gated behind `prefers-reduced-motion` and the `gsap-guard` mixin so content stays visible without JavaScript.

## SEO

- Per-route `metadata` with titles, descriptions, canonical URLs and Open Graph data.
- `src/app/sitemap.ts` lists static routes plus every activity and member profile.
- `src/app/robots.ts` exposes the sitemap and crawl rules.
- `src/app/opengraph-image.jpg` is the default social image.

## Deployment

The app deploys as a standard Next.js application (for example on Vercel):

```bash
pnpm build
pnpm start
```

Set `NEXT_PUBLIC_SITE_URL` in the hosting environment if the production domain is not `https://ekoboys2men.org`.

## Support

For handovers, maintenance inquiries, or bug reports, please contact:
* **Developer/Agency:** Enigmatic Dev [joseph123duro@gmail.com]
* **Association Contact:** [Eko Boys 2 Men] ([Client Admin Email])
