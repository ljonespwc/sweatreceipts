# SweatReceipts — Session Context

This file gets auto-loaded at the start of every Claude Code session. It's the "catch me up fast" doc: what the product is, how it works, and what we're building with. For depth, see [`strategy.md`](strategy.md) (positioning, market, distribution) and [`prd.md`](prd.md) (features, data model, full architecture).

---

## What SweatReceipts is

A web SaaS that turns **client transformation data** (body composition, measurements, strength gains, before/after photos, testimonials) into a **library of marketing assets** for health and fitness coaches. One client engagement → multiple polished assets: downloadable image cards, hosted case study pages, a "wall of love," embeddable galleries, extracted quotes.

**Target user:** health and fitness coaches in Canada and the US with 5+ clients — nutrition coaches, personal trainers (online and in-person), strength & conditioning coaches, health coaches.

**Core value proposition:** _"Turn every client transformation into a full marketing asset library — in under two minutes."_ The current workflow (Canva, manually) takes 30–60 minutes per post.

---

## The core insight (why this product exists)

Fitness coaching runs on social proof. Transformation photos and client testimonials convert 2–3× better than generic marketing — but every coach spends hours in Canva making them, and the output is inconsistent, unmeasured, and lost 24 hours after posting.

Existing tools miss the mark:
- **Generic testimonial tools** (Senja, Testimonial.to) collect "great coach!" quotes but have no concept of body comp or before/after.
- **Coaching platforms** (Trainerize, TrueCoach) track the data beautifully but keep it locked inside their apps.
- **Consumer before/after apps** are for individuals, not coaches with client rosters.

SweatReceipts is the first purpose-built bridge: structured transformation data in → full marketing asset library out.

---

## The four MVP asset types

Assets split into two categories with very different strategic roles:

### Portable assets (demonstrate value, don't retain)
1. **Transformation cards** — server-rendered PNGs in three formats: Instagram square (1080×1080), Stories/Reels vertical (1080×1920), LinkedIn horizontal (1200×627). Downloaded and reused forever — they work even after cancellation. Intentional.
2. **Quote cards / extracted quotes** — AI-processed standalone quotes, 2–3 per transformation, tagged by type (results / process / emotional). Rendered as share-ready Quote Card PNGs (square + vertical) and also available as copy-paste text.

### Hosted assets (the retention engine)
3. **Case study web page** — structured page per transformation, embedded on the coach's domain via iframe (e.g., `yourcoachsite.com/success/sarah-k`). Coach's URL in the address bar; SweatReceipts serves the content.
4. **Wall of love** — aggregated testimonial page embedded on the coach's site (typically `/results` or `/testimonials`). Primary conversion page for their prospects. Works with a single transformation on day one; value compounds as the coach adds more.

**Why this split matters:** portable assets make the product feel generous and non-extractive. Hosted assets create real retention — if a coach cancels, their embedded iframes stop loading and their marketing site visibly breaks. Not a trap; honest friction. Full detail in PRD §7 and §8.13.

**What was deferred:** the Transformation Gallery Widget (a compact embeddable block showing aggregate stats + rotating transformations) has moved to Phase 2. It required multiple transformations to be credible and didn't add enough to the MVP once the Wall of Love covered the hosted-aggregate role.

---

## Business model (at a glance)

Subscription SaaS. **Pricing is TBD** — current thinking puts the monthly range at **$29–$79/month**, with the tier structure and pricing model (flat vs. usage-based vs. hybrid) still being explored. No free tier. No agency/white-label tier. Annual billing is likely to carry a discount to shift cancellation decisions from monthly to yearly. Gross margins expected at 95%+.

---

## Core entities (data model shape)

Five primary entities, all scoped to a Coach workspace with RLS-enforced isolation:

1. **Coach** — paying user; owns a workspace with branding + subscription.
2. **Client** — a person the coach coaches; visible only to that coach.
3. **Transformation** — a specific before/after result for a client (metrics, photos, testimonial).
4. **Asset** — a generated output (card, case study, quote, etc.) tied to a transformation.
5. **Embed** — a hosted-asset installation on the coach's domain; tracked for retention signals.

Full schema in [`prd.md`](prd.md) §10.

---

## Current phase: MVP

The build target is the **five-asset MVP** described in PRD §7.2. Phase 2 (social captions, video scripts, PDFs, AI voice testimonial collection, content calendar) is deliberately deferred — don't build toward it unless explicitly asked.

---

## Tech stack

### Actually installed (see [`package.json`](../package.json))

- **Next.js 16.2.3** (App Router) — ⚠️ breaking changes from training data; consult `node_modules/next/dist/docs/` before writing Next.js code
- **React 19.2.4**
- **TypeScript 5**
- **Tailwind CSS 4** (via `@tailwindcss/postcss`)
- **ESLint 9** (`eslint-config-next`)

### Configured in `.env.local`
- **Supabase** (URL, anon key, service role key) — database + auth + storage
- **Upstash Redis** (REST URL + token) — caching / rate limiting
- **OpenAI + Gemini API keys** (`AI_PROVIDER=openai` currently)
- **Challenge secret, admin secret**

### PRD-specified but not yet installed
The PRD (§12.2) calls for: **auth: Clerk / Supabase Auth (TBD)**, **payments: Lemon Squeezy / Stripe (TBD)**, **email: Resend**, **card image generation: Satori + Sharp**, **AI: Anthropic Claude / OpenAI / Gemini (per-task TBD)**. Lance hasn't made final calls on auth, payments, or AI provider yet. The current `.env.local` reflects the Supabase-Auth + OpenAI/Gemini path; the decisions remain open. **When a task forces the choice, raise it rather than silently picking.**

### Deploy target
- **Vercel** (Next.js-native, edge functions for card generation)
- **GitHub** (code hosting)

Domain: **sweatreceipts.com** (secured).

---

## Working principles (pointer)

All architecture and feature decisions must pass the checks in [`mindset.md`](mindset.md): solo-dev SLC standard, no over-engineering, no unrequested changes, reuse over reinvent. Read it if you haven't.

---

## Where to go next

- **Product / feature / data model question** → [`prd.md`](prd.md)
- **Positioning / distribution / pricing rationale** → [`strategy.md`](strategy.md)
- **Landing page copy / social proof design** → [`research/testimonials.md`](research/testimonials.md)
- **What's shipped recently** → [`progress.md`](progress.md)
- **How to behave as an agent here** → [`mindset.md`](mindset.md)
