# The Receipt Printer — Spec

**Status:** Approved and built (first pass). Name decided: **The Receipt Printer**, at `/print`.

A free, public, no-login tool at sweatreceipts.com/print that turns one form into a mini asset library: a Transformation Card and a Quote Card, each in Instagram Square (1080×1080) and Story Vertical (1080×1920), across the existing 8 themes — with a baked-in SweatReceipts watermark. Preview is instant and ungated; downloading the PNGs requires an email.

**Why it exists:** every downloaded card is a watermarked ad posted into coach-adjacent feeds, and every download is a captured lead. It demos the core product promise ("one transformation → multiple assets") in two minutes, and the rendering pipeline it forces us to build is the same one the paid MVP needs.

---

## 1. User flow

1. Coach lands on the tool page (top-nav link + blog CTAs point here).
2. Fills a single form (§3). A live, watermarked preview updates as they type — both card types, with a format toggle (Square / Story) and the existing theme picker. The preview is **deliberately down-scaled** (CSS-transform scale, ≤480px wide) so a screenshot of it is never a usable substitute for the PNG — the only full-size pixels come from the watermarked server render.
3. Clicks **Download** → email gate (one field + consent line). Submitting unlocks downloads for this browser (localStorage flag; no magic link, no account).
4. Server renders the selected card/format/theme to a pixel-perfect PNG (§5) and the browser downloads it. They can download any combination (card type × format × theme) without re-entering email.
5. Post-download upsell panel: "That took 2 minutes. Want it without the watermark, with your logo and colors, plus a hosted case study page? → first-100 CTA."

Nothing is saved. Close the tab, it's gone. That's deliberate — the library is the paid product.

## 2. Outputs

| | Transformation Card | Quote Card |
|---|---|---|
| Square 1080×1080 | ✅ | ✅ |
| Story 1080×1920 | ✅ | ✅ |
| Themes | all 8 (Mist, Champagne, Sky, Petal, Emerald, Mustard, Royal, Berry) | all 8 |
| Watermark | "Made with SweatReceipts · sweatreceipts.com" in footer, baked into the render, not removable | same |

LinkedIn horizontal (1200×627), custom branding, watermark removal, AI quote extraction, and saved libraries are paid-only. All 8 themes are free — gating themes adds code for little leverage; the watermark is the line.

## 3. The form

One form feeds both cards. Fields map onto the existing component props:

**Your business** (renders the card header)
- Business name (monogram auto-derived from initials)
- Tagline (optional)

**The client**
- First name + initial (e.g. "Jess M.")
- Program name (e.g. "Return to Strong")
- Duration in weeks (drives "16 weeks earlier / today" photo labels and program strings)

**The result**
- Headline (one sentence; placeholder shows the Jess example)
- Hero metric: label + before + after + unit (e.g. Deadlift / 95 / 205 / lb)
- Up to 3 supporting metrics: label + value pairs (e.g. Weight / −19 lb). Optional; strip hides if empty.

**The words**
- Client quote (1–2 sentences; feeds the transformation card's quote block and the quote card's body)
- Punchline (optional short closing line; becomes the quote card's italic emphasis — e.g. "My body came with me.")

**Photos** (optional)
- Before + after upload. Downscaled client-side via canvas to ≤900px JPEG (~quality 0.85) before leaving the browser. When absent, cards use the existing polished placeholder slots — the card looks intentional either way.

Validation is light: required fields are business name, client name, headline, hero metric, quote. Everything else degrades gracefully.

## 4. Privacy / ephemerality

- Photos and form data are never persisted. Render payloads live in Upstash Redis under a random token with a **5-minute TTL** (§5) and are deleted after render.
- The only stored record is the lead row (§6): email + metadata. No client names, no photos, no metrics.
- One line of copy on the page: "We don't store your client's data or photos. Cards are rendered and forgotten."

This kills the moderation/liability surface of anonymous photo uploads and makes "no memory" the natural free/paid boundary.

## 5. Rendering pipeline — headless Chromium

The cards use `backdrop-filter` glass, oklch colors, and mask-composite borders (`sage-glass.css`). Satori supports none of that; a Satori port would mean redesigning the signature look. Real Chromium renders the exact components the user previewed, 1:1.

**Mechanism:**

1. `POST /api/free-cards/export` with `{ payload, cardType, format, theme }`. Payload (form data incl. photo data-URLs) is stored in Redis: `SET freecard:render:{token} … EX 300`.
2. A bare render route `/free-cards/render/[token]` (no nav, no chrome, `robots: noindex`) reads the payload from Redis and renders exactly one card component at natural size at the page origin.
3. The export handler launches `puppeteer-core` + `@sparticuz/chromium`, opens the render route with viewport set to the exact card dimensions (1080×1080 or 1080×1920, `deviceScaleFactor: 1`), waits for `document.fonts.ready` + network idle, screenshots, deletes the Redis key, returns the PNG.
4. Function config: Node runtime, `memory: 3009`, `maxDuration: 60` (real renders should land in 5–15s incl. cold start).

**Quality gate (Lance's condition):** before this ships, render the full matrix — 2 card types × 2 formats × 8 themes = 32 PNGs — with and without photos, and eyeball every one against the browser preview. Exact dimensions, crisp glass, correct fonts, no clipping. If Chromium-on-Vercel fights us on binary size or duration, fallback is a hosted browser service (e.g. Browserless) behind the same API route — same screenshots, zero code-shape change. We do not fall back to Satori for these cards.

First-pass verification (local, production build): 10 representative renders across both cards, both formats, light + dark themes, with/without photos — all pixel-exact at 1080×1080 / 1080×1920, ~2s per render warm. The full 32-render matrix still needs a pass on a real Vercel deploy before launch.

**New dependencies:** `puppeteer-core`, `@sparticuz/chromium`. Nothing else. (`CHROMIUM_EXECUTABLE_PATH` env var overrides the bundled binary for local dev if ever needed. On Vercel, give the export function headroom — `maxDuration` is set to 60 in the route; bump function memory in the dashboard if renders are slow.)

## 6. Email gate

- Preview: ungated. Download: gated behind one email field.
- On submit: insert into a new `free_card_leads` table (email, card_type, format, source_path, utm_* — same column conventions as `first100_applications`), create a Resend contact, optional founder notification email (reuse the pattern from `api/first-100-applications/route.ts`, minus the magic link and coach upsert — this is lead capture, not auth).
- Unlock is a localStorage flag; we don't verify the email. Friction stays near zero and the list is what matters.

Run once in Supabase before launch:

```sql
create table free_card_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null,
  card_type text,
  format text,
  source_path text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text
);
alter table free_card_leads enable row level security;
-- No policies: only the service-role key writes/reads this table.
```

## 7. Abuse guards

- **Rate limit:** Upstash Redis REST counter (`INCR` + `EXPIRE`), keyed by IP: **10 renders/day**. Friendly error past the limit ("That's a lot of receipts — want the full tool?" → first-100 CTA). No new SDK needed.
- **Watermark** baked server-side into every render.
- **No persistence** — heavy users re-type everything every time.
- A coach hand-making cards for their whole roster is not abuse; it's distribution. The guards exist to stop scripts, not enthusiasm.

## 8. Code layout — what's touched, what isn't

**New (all isolated):**
- `src/app/print/page.tsx` + `src/components/receipt-printer/` — form, live scaled preview, email gate, photo downscale
- `src/app/print/render/[token]/page.tsx` — bare render route (noindex, token-gated, 5-min TTL)
- `src/app/api/print/export/route.ts` — Chromium screenshot endpoint
- `src/app/api/print/lead/route.ts` — email capture
- `src/lib/receipt-printer/` — payload schema, payload→card-prop mapping, Redis helper, render-job store, rate limit

**Touched (surgically, backward-compatible):**
- `transformation-card.tsx` / `quote-card.tsx` — two kinds of additive, optional props with defaults preserving current behavior, so `/mockups/*` and the landing carousel render byte-identically:
  1. Generalize hardcoded fixture strings: hero-metric label ("Deadlift"), quote label ("In her words" — also gendered; should be parametrized anyway), photo fallback labels ("16 weeks earlier"), and the fixed Weight/Body-fat/Waist strip → optional `{label, value}[]`.
  2. `format?: "square" | "story"` — the Story layout is a real re-composition (stacked photo pair, repositioned metrics), not a resize. Default `"square"`.
  3. `watermark?: boolean` — swaps the footer to the non-removable free-tier line.
- `src/app/layout.tsx` — loads Geist as `--font-geist`. The sage-glass card system always referenced this variable but nothing defined it, so cards silently fell back to each viewer's system font; defining it also guarantees the server PNG render matches the browser preview on every device.
- `next.config.ts` — `serverExternalPackages` for the Chromium packages.
- Top nav + blog CTA links: deferred until Lance decides placement (nav is already full).

**Reused as-is:** `sage-glass.css`, theme definitions, `theme-picker.tsx`, Supabase service-role client, Resend setup, first-100 CTA components.

**Not touched at all:** client story request (interview/results/coach routes and `sweatreceipts-ask` lib), articles/admin, outreach, first-100 flow.

**Infra:** one Supabase table (`free_card_leads`), Redis keys under `freecard:*`, two env-var reuses (Upstash, Resend), zero new services unless the Browserless fallback is needed.

## 9. Name

**Decided: The Receipt Printer**, at `/print` ("printed a receipt for Jess's 16 weeks"). Runners-up for the record: Show Your Receipts (`/receipts`), Proof Cards (`/proof`), Win Cards (`/wins`), no sub-brand (`/free`).

## 10. Build order

1. Generalize the two card components (additive props; verify `/mockups/*` unchanged).
2. Story-vertical layouts for both cards (the only real design work).
3. Form + live preview page (components scaled via CSS transform, theme picker, format toggle).
4. Render route + Chromium export endpoint; run the 32-PNG quality matrix.
5. Email gate + `free_card_leads` + Resend contact.
6. Rate limit + watermark enforcement + upsell panel.
7. Nav/blog links, OG tags, mobile pass at 375px.

Out of scope: accounts, saving, AI quote extraction, LinkedIn format, custom branding, embeds, analytics beyond lead rows.
