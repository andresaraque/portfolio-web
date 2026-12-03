# About Section Copy — Design Spec

**Date:** 2026-12-02
**Repo:** `/Users/AARAQUE/Documents/systems/repos/portfolio-web`

## Goal

Rewrite the About intro so a reader meets Andres as a person and wants to keep reading. The workflow wheel stays the proof of how he works. It does not become the headline.

## Decisions

- The section introduces the person. The wheel shows the working method.
- The hook is curiosity that runs the full cycle, from idea to maintenance. AI is the way he moves through each step.
- Voice is close, first person, and short. One concrete picture does the persuading: the whole cycle, with AI as the method.
- The title stays personal. "Ciclo del desarrollo de software con IA" is not the heading.

## Copy

Only `about.title` and `about.description` change. Spanish and English say the same thing.

| Key | Español | English |
|-----|---------|---------|
| `about.title` | Curioso hasta el final | Curious to the End |
| `about.description` | Me mueve ver una idea llegar a quien la va a usar. Por eso recorro el ciclo completo, del plan al mantenimiento. La IA es la manera en que avanzo cada paso. | I'm drawn to seeing an idea reach the person who will use it. That's why I go through the whole cycle, from plan to maintenance. AI is how I move through each step. |

## Unchanged

- `about.subtitle`: "Conóceme" / "Get to Know Me"
- `about.workflow.title`: "Mi Flujo de Trabajo" / "My Development Workflow"
- Workflow steps and the center label "Asistido por IA" / "AI-assisted"
- `About.tsx`, `WorkflowGrid.tsx`, and the section layout

## Files

- `messages/es.json`
- `messages/en.json`

## Verification

Open the About section on `/es` and `/en` at a narrow mobile width (about 395px) and on desktop. The title and the three sentences read in full. The wheel, its step labels, and its heading are the same as before.
