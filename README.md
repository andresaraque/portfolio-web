# portfolio-web

Modern personal portfolio for **Andres Araque**, built with **Next.js App Router**, TypeScript, Tailwind CSS, `next-intl` (English / Spanish), and `next-themes` (light / dark / system).

This repository replaces the previous static HTML site (`Responsive-Portfolio-Website`). Production domain: [araqueandres.com](https://araqueandres.com).

## Features

- Editorial responsive design (mobile, tablet, desktop)
- Shared layout components (header, footer, language switcher, theme toggle)
- Typed content in `src/content/` and UI copy in `messages/en.json` + `messages/es.json`
- Static generation for `/en`, `/es`, and project detail pages
- Legacy redirects from `/projects/pj1.html` … `pj4.html` to `/en/projects/{slug}`
- Security headers via `next.config.ts` / `vercel.json`

## Stack

- Next.js 16 (App Router) + React 19
- Tailwind CSS v4
- next-intl
- next-themes
- Vitest + Playwright

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (redirects to `/en` or `/es`).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build (SSG) |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |
| `npm test` | Unit tests (i18n parity + content) |
| `npm run test:e2e` | Playwright smoke tests (requires build + browsers) |

## Project structure

```
messages/                 # en/es UI copy (build-time)
src/app/[locale]/         # Localized routes
src/content/              # Typed site/projects/skills/education data
src/components/           # Shared UI + home + project components
src/i18n/                 # next-intl routing/request/navigation
public/                   # Images, favicons, manifest
```

## Caching model

Translations are imported at build time (no `/translations/*.json` runtime fetch).  
Hashed JS/CSS/images use long-lived immutable CDN cache. A new Vercel deploy refreshes HTML.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for Vercel setup and domain cutover.
