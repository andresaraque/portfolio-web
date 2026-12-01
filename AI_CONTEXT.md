# AI Context — portfolio-web

Concise reference for assistants working in this repository.

## What this project is

- Next.js App Router portfolio (TypeScript, Tailwind v4).
- Locales: `en` / `es` via `next-intl` with `localePrefix: 'always'`.
- Theme: light / dark / system via `next-themes` (`storageKey: portfolio-theme`).
- Content structure in `src/content/*`; all user-facing copy in `messages/*.json`.

## Key paths

| Path | Role |
|------|------|
| `src/app/[locale]/layout.tsx` | Locale layout, fonts, providers, header/footer |
| `src/app/[locale]/page.tsx` | Home sections |
| `src/app/[locale]/projects/[slug]/page.tsx` | Project detail (SSG) |
| `src/i18n/*` | routing, request config, navigation helpers |
| `src/proxy.ts` | next-intl middleware (Next.js 16 proxy) |
| `messages/en.json`, `messages/es.json` | Translation bundles |
| `src/content/projects.ts` | Project slugs, categories, tech, links |
| `next.config.ts` | next-intl plugin, redirects, security headers |
| `vercel.json` | Extra security headers for Vercel |

## Conventions

- English-only identifiers and comments.
- Keep `en` / `es` message keys in parity (covered by Vitest).
- Prefer shared components under `src/components/{layout,ui,home,projects}`.
- Do not introduce a CMS or runtime translation fetch unless explicitly requested.

## Docs

- Human deploy/cutover: `DEPLOYMENT.md`
- Design decisions: `docs/superpowers/specs/2026-12-01-react-portfolio-design.md`
