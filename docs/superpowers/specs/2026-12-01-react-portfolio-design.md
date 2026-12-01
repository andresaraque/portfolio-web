# React Portfolio Web — Design Spec

**Date:** 2026-12-01  
**Repo:** `/Users/AARAQUE/Documents/systems/repos/portfolio-web`  
**Replaces:** static HTML portfolio at `Responsive-Portfolio-Website` (domain `araqueandres.com`)

## Goals

- Modern editorial portfolio on Next.js App Router + TypeScript
- Shared components, typed content, en/es i18n, light/dark/system theme
- Fully responsive (mobile, tablet, desktop; iOS, Android, Mac, Windows)
- Vercel deploy with build-time SSG (no runtime translation fetch / versioned JSON cache)

## Architecture

- **Stack:** Next.js App Router, TypeScript, Tailwind CSS v4, next-intl, next-themes, lucide-react, next/font (Geist + Fraunces)
- **Locales:** `en` | `es` with `localePrefix: 'always'` (`/en`, `/es`)
- **Data:** `content/*.ts` for structure (slugs, images, links, tech); `messages/*.json` for all copy
- **Cache:** translations embedded at build; hashed assets immutable; HTML invalidated on deploy
- **Cutover:** new Vercel project; point `araqueandres.com` when ready; deprecate old static project

## Routes

| Path | Purpose |
|------|---------|
| `/en`, `/es` | Home sections |
| `/[locale]/projects/[slug]` | Project detail (`loan`, `otp`, `rates`, `emma`) |
| Redirects from `/projects/pjN.html` | Permanent redirects to new slugs |

## UI

- Shared header (nav, language, theme) + footer
- Home: Hero, About + workflow steps, Skills chips, Education cards, Portfolio filters/cards
- Project detail pages with tech/AWS chips and optional architecture image
- Editorial look: teal accent, CSS tokens for light/dark, subtle motion with reduced-motion respect

## Out of scope

Work experience section, contact form, blog, CMS, edits to the old HTML repo.
