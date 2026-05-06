<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project docs

Strategy, PRD, product context, mindset, and research briefs live in `docs/`. Start with [`docs/README.md`](docs/README.md) for the index.

@docs/context.md

**Also read [`docs/mindset.md`](docs/mindset.md) before proposing anything** — it sets non-negotiable guidelines (solo-dev SLC standard, no over-engineering, no unrequested changes) that override generic best practices. For deep dives: [`docs/strategy.md`](docs/strategy.md) covers positioning and distribution strategy; [`docs/gtm.md`](docs/gtm.md) covers the launch sequence, channel playbook, and partnership tactics; [`docs/prd.md`](docs/prd.md) covers product, feature, and architecture detail.

When Lance asks you to log progress (daily notes, recap, "add to progress"), append a dated entry to [`docs/progress.md`](docs/progress.md) — newest on top, using the format shown in that file.

When working on PN directory scraping, website enrichment, outreach batches, CSV exports, or the local `/outreach` dashboard, read [`docs/outreach.md`](docs/outreach.md) first.

# Deployment workflow

Do not deploy directly to Vercel from this repo unless Lance explicitly asks for a direct Vercel deploy. The normal workflow is: commit locally, push to GitHub, and let Vercel deploy from GitHub automatically.

# Optional GStack Skills

GStack is installed globally for Codex as an optional skill pack, with namespaced skills such as `gstack-qa`, `gstack-ship`, and `gstack-land-and-deploy`.

Use these skills when Lance explicitly asks for them or when they clearly fit the task. They are helpers, not project requirements. Do not enable GStack team mode, auto-upgrade hooks, or repo-required workflow changes without Lance asking first.

# Design context

Start with [`DESIGN.md`](DESIGN.md) for operational design tokens, component rules, and page-pattern guidance before making visual changes.

@DESIGN.md

Use [`.impeccable.md`](.impeccable.md) as the deeper creative brief for audience, taste, anti-references, and visual principles.

@.impeccable.md
