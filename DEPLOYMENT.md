# Deployment — portfolio-web

## Overview

Deploy this Next.js app as a **new** Vercel project. Do not reuse the old static HTML project. After QA, point `araqueandres.com` to this project and deprecate `Responsive-Portfolio-Website`.

## Local production check

```bash
npm install
npm run build
npm run start
```

Verify:

- `http://localhost:3000/en`
- `http://localhost:3000/es`
- `http://localhost:3000/en/about` (and `/en/skills`, `/en/education`, `/en/portfolio`)
- Hard reload of `http://localhost:3000/en/about` still shows the About section
- `http://localhost:3000/es/portfolio`
- `http://localhost:3000/en/projects/emma`
- Redirect: `http://localhost:3000/projects/pj1.html` → `/en/projects/loan`

## Create the GitHub repository (one-time)

From this machine, GitHub API tokens available to the agent cannot create repos under `andresaraque`. Create the empty repo once, then push with the personal SSH key:

1. Open [https://github.com/new](https://github.com/new) while logged in as **andresaraque**.
2. Repository name: `portfolio-web` (Public). Do **not** initialize with README.
3. Then locally:

```bash
cd /Users/AARAQUE/Documents/systems/repos/portfolio-web
git remote add origin git@github.com:andresaraque/portfolio-web.git
GIT_SSH_COMMAND='ssh -i ~/.ssh/personalgit -o IdentitiesOnly=yes' git push -u origin main
```

(`~/.ssh/personalgit` authenticates as `andresaraque`; the default key may be the enterprise EMU account.)

## Create the Vercel project

1. Confirm `andresaraque/portfolio-web` exists on GitHub and `main` is pushed.
2. In [vercel.com](https://vercel.com): **Add New Project** → import `portfolio-web`.
3. Framework preset: **Next.js** (auto-detected).
4. Build command: `next build` (default).
5. Output: default Next.js output (not static export).
6. Deploy and open the `*.vercel.app` preview URL for QA.

`vercel.json` only adds security headers. Redirects for legacy project HTML live in `next.config.ts`.

## Cache behavior

| Asset | Cache strategy |
|-------|----------------|
| `/_next/static/*` (hashed) | Long-lived immutable (`max-age=31536000`) — set by Next.js |
| Localized HTML pages | CDN / ISR-style static; refreshed on deploy |
| `messages/*.json` | Embedded in the JS bundle at build time — **no** separate translation CDN URLs |

There is no `en-vN.json` versioning. Change copy → commit → redeploy.

## Domain cutover (`araqueandres.com`)

1. Confirm the new project looks correct on its Vercel URL (desktop + mobile, en/es, theme toggle, all four projects).
2. In the **new** Vercel project → Domains → add `araqueandres.com` and `www` if used.
3. Update DNS (or transfer the domain assignment from the old project).
4. Remove or disable the old static project so it no longer owns the domain.
5. Smoke-test production: `/en`, `/es`, `/en/about`, hard reload of a section path, `/es/portfolio`, a project page, and a legacy `/projects/pj1.html` redirect.

## Environment

No required environment variables for the public portfolio.

## Rollback

Keep the old repository and old Vercel project until cutover is verified. To roll back, re-assign `araqueandres.com` to the previous project.
