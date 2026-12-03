# About Section Copy Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the About section title and description in Spanish and English with the approved personal copy.

**Architecture:** Copy lives in build-time `messages/*.json` and is read by `About.tsx` through `next-intl`. No component or layout changes. Only `about.title` and `about.description` are updated.

**Tech Stack:** next-intl message catalogs (`messages/es.json`, `messages/en.json`), Next.js App Router.

## Global Constraints

- Identifiers and code comments stay in English; user-facing copy is bilingual (`es` / `en`).
- Do not change `about.subtitle`, `about.workflow.*`, `About.tsx`, or `WorkflowGrid.tsx`.
- Exact approved strings come from `docs/superpowers/specs/2026-12-02-about-copy-design.md`.

## File Map

| File | Responsibility |
|------|----------------|
| `messages/es.json` | Spanish About title and description |
| `messages/en.json` | English About title and description |
| `src/components/home/About.tsx` | Already renders `t("title")` and `t("description")` — no edit |

---

### Task 1: Update About intro copy

**Files:**
- Modify: `messages/es.json` (`about.title`, `about.description`)
- Modify: `messages/en.json` (`about.title`, `about.description`)

**Interfaces:**
- Consumes: existing `about` namespace keys used by `About.tsx`
- Produces: updated string values for `about.title` and `about.description` in both locales

- [ ] **Step 1: Update Spanish copy**

In `messages/es.json`, set:

```json
"title": "Curioso hasta el final",
"description": "Me mueve ver una idea llegar a quien la va a usar. Por eso recorro el ciclo completo, del plan al mantenimiento. La IA es la manera en que avanzo cada paso."
```

Leave `subtitle` and the entire `workflow` object unchanged.

- [ ] **Step 2: Update English copy**

In `messages/en.json`, set:

```json
"title": "Curious to the End",
"description": "I'm drawn to seeing an idea reach the person who will use it. That's why I go through the whole cycle, from plan to maintenance. AI is how I move through each step."
```

Leave `subtitle` and the entire `workflow` object unchanged.

- [ ] **Step 3: Verify JSON is valid**

Run: `node -e "JSON.parse(require('fs').readFileSync('messages/es.json','utf8')); JSON.parse(require('fs').readFileSync('messages/en.json','utf8')); console.log('ok')"`

Expected: `ok`

- [ ] **Step 4: Verify rendered copy in the browser**

With `npm run dev` running, open:
- `http://localhost:3000/es#about`
- `http://localhost:3000/en#about`

Confirm:
- Spanish title is `Curioso hasta el final`
- Spanish description is the three approved sentences
- English title is `Curious to the End`
- English description is the three approved sentences
- Subtitle and workflow heading/steps/center label are unchanged

- [ ] **Step 5: Commit**

```bash
git add messages/es.json messages/en.json docs/superpowers/plans/2026-12-02-about-copy.md
git commit -m "$(cat <<'EOF'
docs+feat: ship About intro copy from the approved spec

Replace the personal title and description in es/en and keep the implementation plan with the change.
EOF
)"
```

Note: If other unstaged work exists (portrait gradient, workflow grid), do **not** include those files in this commit.
