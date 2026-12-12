<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Content rules

- Section and page titles use Title Case ("Education & Recognition").
- Text lives in `src/content/` (profile, cv, projects, blog MDX). When a change adds or updates a project, job, tool or skill, update everything it touches in the same change: `cv.ts` (experience, skills), `profile.ts` (stack, integrates, stats), `projects.ts`, and the Uses page. Keep claims company-neutral and outcome-based.
- Never put a phone number or private infrastructure detail on a public page; the smoke test enforces it.
