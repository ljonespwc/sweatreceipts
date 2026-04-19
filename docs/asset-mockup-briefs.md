# SweatReceipts — Asset Mockup Briefs

**For:** high-fidelity mockup generation via LLM design tool
**Visual system:** Sage Glass (cool-neutral light)
**Consistency:** all four MVP assets share the same coach, hero client, and visual vocabulary. A fifth asset (Gallery Widget) has been deferred to Phase 2 — its brief is kept at the bottom of this doc for reference.

---

## Shared Context (apply to every brief below)

### The Coach
**Maya Rivera** — Rivera Strength Co., Denver, CO. 8 years coaching. Specialty: strength + habit coaching for women returning to training after pregnancy, injury, or long breaks. Brand voice: evidence-based, calm, experienced. Never hype-y.

**Coach brand identity to render in every asset:**
- Logo: "RS" monogram OR "Rivera Strength Co." wordmark in a modern geometric sans
- Primary accent: deep emerald `oklch(48% 0.12 160)`
- Secondary: warm graphite `oklch(28% 0.01 270)` for type
- Emerald appears sparingly — one logo placement, one key delta number, at most one CTA or accent line per asset

### The Hero Client — Jess M.
38yo, 14 months postpartum with second child. 16-week "Return to Strong" program.

**Metrics (use these exact numbers across all five assets):**
| Metric | Before | After | Delta |
|---|---|---|---|
| Weight | 168 lbs | 149 lbs | −19 lbs |
| Body fat | 31% | 23% | −8 pts |
| Waist | 34 in | 29 in | −5 in |
| Deadlift | 95 lbs | 205 lbs | +110 lbs |
| Pull-ups | 0 | 4 strict | +4 |
| Consistency | — | 94% | 94% over 16 weeks |

**Featured metric** (use this as the hero number when one is needed): **Deadlift 95 → 205 lbs**. It's more visually impactful than weight loss and better represents Coach Rivera's strength-first brand.

**Raw testimonial** (for Case Study body, for AI-extraction reference):
> "I tried two trainers before Coach Maya. Both of them made me feel like a beginner, or like my postpartum body was a problem to fix. Maya started with where I was. We tracked everything. For the first time I could see my numbers actually changing — not just the scale, but how much I was lifting, how I was sleeping, how I felt when I picked up my son. I finished this program stronger than I was before I got pregnant. That's what I needed someone to prove to me was possible."

**Three extracted quotes:**
- **Results:** *"I finished this program stronger than I was before I got pregnant."*
- **Process:** *"Maya started with where I was. We tracked everything."*
- **Emotional:** *"For the first time I could see my numbers actually changing."*

### Supporting Roster (for Wall of Love + Gallery)

Jess M. appears as the featured/first entry in both. The other six clients fill out the roster so aggregates feel real:

| # | Client | Age | Program | Headline result | Weeks |
|---|---|---|---|---|---|
| 1 | **Jess M.** (featured) | 38 | Return to Strong | Deadlift 95→205 lb, −19 lb | 16 |
| 2 | Priya S. | 42 | Perimenopause strength | Deadlift +135 lb | 20 |
| 3 | Kenji T. | 29 | Recomp + first pull-up | 0→6 pull-ups, −27 lb | 14 |
| 4 | Allison R. | 35 | Post-ACL return | Full squat symmetry | 18 |
| 5 | Dana L. | 45 | Recomp + habits | −4% BF, +3 lb muscle | 24 |
| 6 | Rosa M. | 50 | Osteoporosis prevention | Back squat +80 lb | 16 |
| 7 | Theo B. | 31 | New-dad strength reset | Deadlift 315 lb, −15 lb | 12 |

**Aggregate stats:**
- 14 total transformations (show 7 in Wall of Love, rotate in Gallery)
- Average weight loss: 18 lbs (among fat-loss-goal clients)
- Average strength gain: 89 lbs on main lift
- Average program length: 16 weeks
- Average client consistency: 91%

### The Sage Glass Visual System

**Background gradient (default for every asset):**
- 135° linear, pale sage top-left → cool mist-blue bottom-right
- Anchor colors: `oklch(96% 0.018 160)` → `oklch(92% 0.022 200)`
- Alternative for contrast when an asset needs more air: soft radial from top-left with the same colors

**Specular corner highlight (present on every asset):**
- Upper-left soft radial glow, white at ~15% opacity, fading to transparent over ~40% of asset width
- This is the "Apple TV tile sheen" — subtle, single, premium

**Glass panels (for metrics, quote overlays, CTA blocks):**
- `backdrop-blur(24px)`
- Fill: `oklch(100% 0 0 / 0.55)`
- Edge-catch border: 1px, `oklch(100% 0 0 / 0.6)` top/left fading to `oklch(100% 0 0 / 0.2)` bottom/right
- Corner radius: 20px
- Shadow: `0 8px 32px oklch(40% 0.04 200 / 0.08)`
- Glass sits *over* the gradient — never over flat color

**Typography:**
- Family: modern geometric sans (Geist, Inter Tight, or SF Pro Display analogue)
- Display (headlines, hero numbers): weight 600–700, tracking −0.02em
- Body: weight 400–500, line-height 1.5
- Numbers: tabular-nums, slightly heavier weight than surrounding body text
- Hierarchy: the hero number is the largest single element on any asset that shows one

**Photography treatment (for before/after shots):**
- Natural skin tones, neutral walls, consistent lighting between before and after
- Slightly desaturated, never filtered
- Shot-on-phone authenticity — mildly imperfect, not studio
- Subtle 1px white inner border on photos so they read as part of the glass system

**Color budget:**
- 90% neutrals (sage/mist gradient, white glass, graphite type)
- 8% emerald (logo, one hero delta, optional CTA)
- 2% semantic red — only for a "before" state when contrast is needed, used at most once per asset

**Universal anti-patterns:**
- ❌ Coral, warm orange, any SweatReceipts landing-page color
- ❌ Dark mode, midnight backgrounds
- ❌ Mesh gradients, rainbow, purple
- ❌ Block-caps "BEFORE / AFTER" labels with drop shadows (Canva-template tell)
- ❌ Weight plates, protein powder, "GAINS," neon accents, shredded physiques
- ❌ Stock photography — before/after must read as real phone-shot
- ❌ Glassmorphism everywhere — glass is *surgical* for data panels only
- ❌ Hand-drawn warmth, Pixar-style illustration, coral highlights on text
- ❌ Any SweatReceipts branding (these are the coach's assets — SweatReceipts footer is optional per §8.7 and should be rendered as a small graphite text line, not a colored badge)

---

# Asset 1 — Transformation Card

### 1. Name & tagline
**Transformation Card.** Platform-optimized social image that proves one client's result in a single glance. Coach downloads and posts manually to Instagram, LinkedIn, or Stories.

### 2. Category & why it matters
**Portable.** Once downloaded, it works forever — even after cancellation. This card is deliberately generous: it's the lead-magnet asset that demonstrates product quality without holding the coach hostage. Mock it as something a coach would be proud to post without edits.

### 3. Required content fields
- Coach logo (top-left or top-right, small)
- Two photos: before + after, side-by-side
- Client name: "Jess M."
- Program label: "16-Week Return to Strong Program"
- Hero metric: **Deadlift 95 → 205 lbs** (the largest single element on the card)
- Three supporting metrics in a row: Weight −19 lbs, Body fat 31% → 23%, Waist −5 in
- Optional short quote pull: *"Stronger than before I got pregnant."* (the condensed emotional hook)
- Tiny footer line: "Rivera Strength Co." wordmark + optional "Powered by SweatReceipts" in graphite at 40% opacity

### 4. Where it lives
Coach's Instagram feed, Stories, LinkedIn post. Prospect sees it mid-scroll. Has ~1.5 seconds to register the result and the coach's brand.

### 5. Format specs
Generate **three aspect-ratio variants** of the same card — show them as a set:
- **Instagram Square: 1080 × 1080** (primary, most prominent in the mockup composition)
- **Stories / Reels Vertical: 1080 × 1920**
- **LinkedIn Horizontal: 1200 × 627**

Each variant keeps the same content hierarchy but reflows for the aspect ratio. The square prioritizes the photo pair; the vertical stacks photo pair above metrics; the horizontal places photos on the left and metrics on the right.

### 6. Visual style targets (Sage Glass application)
- Sage-to-mist gradient background
- Before/after photos mounted in a single white-glass frame spanning the upper 55% of the square variant; thin 1px white divider between the two photos, with tiny sage-tinted "16 weeks earlier" / "today" labels in graphite below each (not "BEFORE" / "AFTER")
- Hero deadlift number sits below photos in a glass panel — "95 → 205 lbs" with the "+110" delta rendered in emerald at smaller size
- Three supporting metrics as thin horizontal glass strip at the bottom, tabular-nums, graphite
- Specular highlight in upper-left corner
- Coach logo: upper-right corner, small, emerald monogram

### 7. Sample data to populate
All of the above — Coach Rivera's emerald "RS" monogram upper-right, Jess M.'s photos as the hero, deadlift as the hero metric, three supporting metrics across the bottom strip, quote pull optional. For the Stories vertical variant, add the three extracted quotes stacked below the hero metric to fill the taller canvas.

### 8. Anti-patterns (asset-specific)
- ❌ Do not use "BEFORE" / "AFTER" in heavy block caps — use "16 weeks earlier" / "today" in small graphite instead
- ❌ No arrows or "→" between photos — let the pair speak
- ❌ No percentage calculators ("−20% weight loss!") in the supporting metrics — the raw numbers are stronger
- ❌ No social-proof stars, no "verified" badges, no countdown timers
- ❌ Weight-loss is *not* the hero. Deadlift is.

---

# Asset 2 — Case Study Web Page

### 1. Name & tagline
**Case Study Page.** A structured long-form web page that tells the full transformation story — metrics, photos, client voice, program context, CTA. Embedded on the coach's own website.

### 2. Category & why it matters
**Hosted.** This is the retention engine. The page lives at `riverastrength.com/success/jess-m` (visitor's URL bar shows Coach Rivera's domain, not SweatReceipts) via iframe. When Coach Rivera cancels, this page breaks visibly on her own site. Mock it as something she'd proudly link from her sales page.

### 3. Required content fields
- Coach header band: "RS" logo + "Rivera Strength Co." wordmark + a nav-style "← Back to All Stories" link
- Hero section: oversized headline + hero image
  - Headline: **"From postpartum to personal best: Jess M.'s 16-week return to strong."**
  - Subhead: "How a new mom went from rebuilding the basics to deadlifting more than twice her body weight."
  - Hero image: Jess M. mid-deadlift, post-program (warm natural light, gym setting, not studio)
- Metrics dashboard panel (glass): all 6 metrics in a 2×3 or 3×2 grid — Weight, Body fat, Waist, Deadlift, Pull-ups, Consistency. Each cell shows before → after and the delta.
- Before/After photo panel: side-by-side with the "16 weeks earlier" / "today" labels
- Narrative block (the AI-structured case study body, written in a quiet, evidence-based voice):

> **The starting point**
> Jess came to Rivera Strength Co. 14 months after the birth of her second child. She had tried two other trainers and left both feeling like her postpartum body was a problem to manage, not an athlete to rebuild. Her goal wasn't weight loss. Her goal was to feel strong again.
>
> **The approach**
> The first four weeks were assessment and foundation — no PR attempts, no intensity chasing. Jess's program tracked five metrics weekly: body composition, waist circumference, a core lift, sleep quality, and energy on a 1–10 scale. The rule was simple: the data told us what to do next.
>
> **The result**
> By week 8, Jess had doubled her deadlift. By week 12, she hit her first strict pull-up. By week 16, she was lifting more than she had before her first pregnancy — with a 94% session consistency rate and a waist circumference 5 inches smaller than when she started.

- Pull quote block (glass panel, oversized): *"I finished this program stronger than I was before I got pregnant."* — Jess M., 16-Week Client
- Program detail sidebar: "Return to Strong" program name, 16 weeks, 3 sessions/week, hybrid in-person/remote
- CTA footer: emerald button "Book a consult with Coach Maya →" + small graphite "Powered by SweatReceipts" at the very bottom

### 4. Where it lives
Embedded in Coach Rivera's website at `riverastrength.com/success/jess-m`. Prospects reach it from her homepage "Client Results" nav link, from the Wall of Love grid, or as a direct link shared in sales DMs.

### 5. Format specs
**Full desktop web page** — render at 1440px wide. Show the full vertical scroll (desktop view). Generate a secondary mockup showing the mobile view at 390px wide so the LLM produces both.

Page structure (top to bottom):
1. Coach header band (80px tall)
2. Hero section with headline + image (viewport-height on desktop)
3. Metrics dashboard panel (floating glass over gradient)
4. Before/after photo pair
5. Narrative block (3 sections: starting point / approach / result)
6. Pull quote block
7. Program detail + CTA footer

### 6. Visual style targets (Sage Glass application)
- Sage-to-mist gradient runs top-to-bottom across the entire page, shifting subtly between sections
- Hero image at top has a soft white-to-transparent gradient overlay at bottom so the headline reads cleanly over it
- Metrics dashboard: single large glass panel with a 6-cell grid inside, each cell's delta in emerald
- Narrative text: graphite, 18–20px body, generous line-height, ~65ch line length, rendered in the display serif or high-contrast sans
- Pull quote: massive, italic, sits in a glass panel occupying ~60% of page width, centered
- CTA button: emerald fill, white type, generous padding, corner radius matching the glass (20px)
- Specular highlight anchored in the page's upper-left corner, just once

### 7. Sample data to populate
All content above. Hero image should feel like a real mid-lift action shot, not a posed "after photo" — the point is strength, not transformation.

### 8. Anti-patterns (asset-specific)
- ❌ No hero carousel, no video background, no parallax scrolling effects
- ❌ No client testimonial as a stacked list of star ratings — this is a narrative page
- ❌ No "As seen in" logo strip — Coach Rivera doesn't need to borrow credibility
- ❌ No "Book now!" urgency banners — the CTA is calm and singular
- ❌ No "Download the full case study as a PDF" — that's a Phase 2+ asset
- ❌ No SweatReceipts chrome — this page reads as *Coach Rivera's*. Footer attribution is one line of graphite text

---

# Asset 3 — Quote Card

### 1. Name & tagline
**Quote Card.** A single extracted client quote, rendered as a social-share image. Portable. Designed to be copied into the coach's social queue as a "content-light" post between transformation cards.

### 2. Category & why it matters
**Portable.** AI extracts 2–3 of these per transformation (PRD §8.6), each tagged by type. This mockup shows the **emotional** variant because it's the most commercially valuable for fitness coaches — research shows 61% higher close rates from emotional specificity. Coaches will fill calendars with these.

### 3. Required content fields
- Large quote, typeset as the hero element: *"For the first time I could see my numbers actually changing."*
- Attribution: "— Jess M., 16-Week Client"
- Small result snapshot line below attribution: "Deadlift: 95 → 205 lbs · Body fat: 31% → 23%"
- Coach logo + wordmark: bottom-left corner
- Quote type tag (tiny, upper-right corner, very subtle graphite): "Client Voice" — not "EMOTIONAL TESTIMONIAL" in caps
- Optional: a large serif opening-quote mark as a decorative element

### 4. Where it lives
Instagram feed, Stories, LinkedIn, Twitter/X, embedded in email signatures, pasted into cold-outreach DMs. The coach uses this between beefier transformation posts to maintain cadence without burning through full transformations.

### 5. Format specs
Generate **two aspect ratios:**
- **Instagram Square: 1080 × 1080** (primary)
- **Stories Vertical: 1080 × 1920**

The vertical variant has more room for a secondary quote below the hero, so optionally include the *results-based* quote — *"I finished this program stronger than I was before I got pregnant."* — as a smaller quote below, separated by a thin glass divider.

### 6. Visual style targets (Sage Glass application)
- Sage-to-mist gradient background
- Quote text typeset at display weight, graphite color, ~72–96px on the square variant, centered, with one distinct line break to control rhythm (break after "time" or "I")
- A large decorative serif opening-quote mark in emerald at ~30% opacity, anchored behind the upper-left of the text
- Attribution and result line render in a small glass strip at the bottom — the strip is the only glass element on the asset, so it anchors the composition
- Coach logo: emerald monogram bottom-left, outside the glass strip
- Specular highlight upper-left corner
- The asset is **intentionally quiet** — no photos, no charts. Just the voice.

### 7. Sample data to populate
The emotional quote above as hero. If using Stories vertical, add the results-based quote as secondary. Coach Rivera's emerald "RS" monogram bottom-left.

### 8. Anti-patterns (asset-specific)
- ❌ No client photo on this asset — it's a voice asset. Keeping it photo-free differentiates it from the transformation card in the coach's feed.
- ❌ No giant emoji, no sparkle icons, no "Client Review ⭐⭐⭐⭐⭐"
- ❌ No caption copy baked into the image ("Here's what Jess said...") — the quote speaks for itself
- ❌ No testimonial-tool tropes (smiley-face avatar with a pixel-art Twitter bird) — this is a premium asset, not a screenshot
- ❌ No attempt to mimic a real Twitter/LinkedIn post UI — the quote stands alone, not as fake social proof

---

# Asset 4 — Wall of Love

### 1. Name & tagline
**Wall of Love.** An aggregated testimonial page combining quotes, photos, and transformation highlights from multiple approved clients. The coach's primary conversion page.

### 2. Category & why it matters
**Hosted.** Embedded at `riverastrength.com/results` or `/testimonials`. Updates automatically as new transformations are approved — zero coach maintenance. This is the page Coach Rivera's sales funnel points *at*. If she cancels, this page breaks, and her entire "social proof" section on her site goes dark.

### 3. Required content fields
- Coach header band (same as Case Study): RS logo + wordmark
- Page headline: **"Results from real clients at Rivera Strength Co."**
- Subhead: "14 transformations tracked over 3 years. Real numbers. Real photos. Real voices."
- Aggregate stats bar (glass panel, horizontal): four large stats
  - **14** Transformations
  - **+89 lb** Avg strength gain
  - **91%** Avg consistency
  - **16 wks** Avg program length
- Masonry grid of transformation cards (7 cards visible before "Load more"):
  - **Jess M.** (featured, spans 2 columns at the top) — large photo, name, headline: "Deadlift 95 → 205 lbs in 16 weeks"
  - **Priya S.** — Deadlift +135 lbs, 20 weeks
  - **Kenji T.** — 0→6 pull-ups, −27 lb, 14 weeks
  - **Allison R.** — Full squat symmetry post-ACL, 18 weeks
  - **Dana L.** — −4% BF, +3 lb muscle, 24 weeks
  - **Rosa M.** — Back squat +80 lb, 16 weeks
  - **Theo B.** — Deadlift 315 lb, −15 lb, 12 weeks
- Each card in the grid is clickable (renders as linked) and leads to that client's Case Study page
- Filter pills (subtle, above the grid, graphite): "All 14 · Strength · Fat loss · Postpartum · Injury return · Masters (40+)"
- Three pull-quotes interspersed through the grid at random positions — use one from Jess, one invented for Priya, one invented for Theo. Keep them short and emotional.
- CTA footer: "Ready to build your own? Book a consult →" in emerald + small graphite "Powered by SweatReceipts"

### 4. Where it lives
Embedded at the "primary social proof URL" on the coach's site — linked from her nav, her homepage, her sales pages, her email signature, her IG bio. The single destination that showcases breadth.

### 5. Format specs
**Full desktop web page** — 1440px wide, show full vertical scroll. Also generate **mobile view at 390px** where the grid collapses to a single column.

Page structure:
1. Coach header band
2. Hero section (headline + subhead, no image)
3. Aggregate stats bar (glass, horizontal)
4. Filter pill row
5. Masonry grid (Jess featured at top, 6 more below)
6. CTA footer

### 6. Visual style targets (Sage Glass application)
- Sage-to-mist gradient, but *slightly* more muted than individual-asset mockups — this page holds a lot of content, so the background recedes further
- Aggregate stats bar: a single wide glass panel spanning ~80% of page width, four cells divided by hairline dividers, each stat number large and emerald
- Grid cards: each is a rounded-corner photo at top (real mid-lift or post-program shot), a thin glass strip at the bottom of the card with name, headline metric, and program length
- Jess M.'s featured card spans 2 columns and includes a short quote overlay on the photo in a glass panel: *"Stronger than before I got pregnant."*
- Pull-quotes interspersed through the grid are in standalone glass panels that break the grid rhythm — they're not inside photo cards, they're *between* them
- Filter pills: graphite on white glass, emerald when active
- Specular highlight anchored in the page's upper-left

### 7. Sample data to populate
All seven clients from the supporting roster above, with Jess M. featured. Invent plausible headline metrics for each per the table. Client photos should vary in setting, body type, age, ethnicity — this is Coach Rivera's real roster, not a stock fitness catalogue.

### 8. Anti-patterns (asset-specific)
- ❌ No star ratings, no Trustpilot-style review cards, no "4.9/5 from 14 clients" aggregation
- ❌ No video-embed thumbnails with play buttons (we're not at Phase 2 AI voice yet)
- ❌ No "Featured on" logo strip — Coach Rivera doesn't need press credibility
- ❌ No sort dropdown UI — the filter pills handle navigation
- ❌ No "Want to be featured next?" lead-capture form on this page — the CTA is the consult booking, full stop
- ❌ No diversity-by-number-checkbox visuals — the roster is genuinely varied because that's how her real book of business reads

---

# Deferred to Phase 2 — Gallery Widget

> **Status:** Moved out of MVP. Kept here for future reference.
>
> **Why deferred:** (1) The aggregate stats row ("14 clients · avg +89 lb…") reads awkwardly with a single client on day one, which undermines credibility for first-time coaches. (2) Requires a dedicated configuration UI that doesn't exist in MVP. (3) The Wall of Love already carries the hosted-aggregate role in MVP, so there's no retention story missing. Natural Phase 2 asset once coaches have 5+ published transformations.

# Asset 5 — Gallery Widget *(Phase 2)*

### 1. Name & tagline
**Gallery Widget.** A compact, embeddable block that shows aggregate proof + a rotating recent transformation. Lives on the coach's homepage, about page, or blog sidebar — the ambient-proof asset.

### 2. Category & why it matters
**Hosted.** Unlike the Wall of Love (full page, conversion destination), this is a *widget* that appears in-line with other page content. It's the 150px-tall glance that a prospect hits on the homepage before they ever know the Wall of Love exists. Distributed as a Web Component with Shadow DOM (preferred) or iframe. Has to be beautiful but *deliberately smaller scope* than the Wall of Love.

### 3. Required content fields
- Small section eyebrow: "Client results"
- Aggregate stats row (three stats, not four — the widget is smaller than the Wall of Love stats bar):
  - **14** clients
  - **+89 lb** avg strength gain
  - **91%** consistency
- A **single rotating transformation preview** in the center of the widget:
  - Jess M.'s photo (post-program action shot, not before/after — this is the "social proof at a glance" asset, not the deep story)
  - Name + headline metric: "Jess M. · Deadlift 95 → 205 lb in 16 wks"
  - Tiny pagination dots indicating 6 other transformations are in rotation (auto-cycles every ~6 seconds in the real widget; in the mockup, freeze on Jess)
- "View all 14 →" link in emerald at the bottom right, linking to the Wall of Love
- Tiny graphite "Powered by SweatReceipts" aligned bottom-left (optional)

### 4. Where it lives
Embedded in-line on the coach's homepage between her "About" and "Services" sections; or in a blog post sidebar; or on her "About" page below her credentials. Passive, ambient social proof — not a destination.

### 5. Format specs
**Responsive embeddable block.** Generate **three layout variants** showing how the widget adapts:
- **Desktop inline (1200 × 320):** horizontal — aggregate stats left, rotating transformation right
- **Tablet / narrow column (600 × 420):** stacked — stats row on top, transformation below
- **Mobile (390 × 520):** stacked and taller — stats row collapses to a 3-column grid, transformation takes the full remaining space

### 6. Visual style targets (Sage Glass application)
- Sage-to-mist gradient as the widget's *background container* — the widget is a single rounded-corner tile with this gradient, sitting on whatever the host page's background is (mock it with a neutral cream host page at ~60% opacity so the widget reads as embedded)
- Widget container corner radius: 24px (slightly larger than glass panels, since the widget itself is the container)
- One thin white glass panel *inside* the widget holds the transformation preview — photo on one side, text on the other
- Aggregate stats: graphite type, numbers emerald, no glass panel (the widget itself is the container; nesting glass inside glass becomes visually busy)
- Specular highlight in the widget's upper-left corner
- Pagination dots: 7 total (one per transformation), current dot in emerald, rest in graphite at 20% opacity
- The entire widget should feel like it could drop onto any coach's site and *belong* — premium but neutral enough to respect whatever the host design is

### 7. Sample data to populate
Jess M. as the currently-displayed transformation. Aggregate stats as above. Six additional pagination dots implying the other clients in rotation. Mock on a neutral cream host-page background so the embed context is clear.

### 8. Anti-patterns (asset-specific)
- ❌ No before/after split in the widget — a single post-program photo, because the widget's job is ambient pride, not detailed narrative
- ❌ No auto-play video
- ❌ No star ratings, no rating aggregation, no "4.9/5"
- ❌ No chat-bubble UI, no pop-out modals, no overlays
- ❌ No "Install SweatReceipts!" CTA — this is the coach's widget, not SweatReceipts marketing
- ❌ No sticky / floating positioning — this is a placed-inline embed, not a chatbot corner tab
- ❌ Don't show the widget's admin chrome (configuration panel, coach settings) — prospects see only the polished public surface

---

## Delivery notes for the LLM design tool

**Recommended prompt structure when submitting these briefs:**

1. Start every prompt by pasting the **Shared Context** block first (coach, client, Sage Glass system). This anchors the world.
2. Then paste the specific asset brief (1 of 4).
3. Request a **single hero mockup** first. Iterate on composition and typography before requesting variants.
4. Once the hero mockup is tight, request the variant aspect ratios / breakpoints as a second pass.
5. For the **multi-asset family shot** (all four together as a product-suite composition for marketing the landing page itself), request it last — once each asset's hero mockup is locked individually, ask the LLM to render all four as a grouped composition with consistent Sage Glass treatment.

**Render-order (as built):**
1. Transformation Card *(built — /mockups/card)*
2. Quote Card *(built — /mockups/quote)*
3. Case Study Page *(next)*
4. Wall of Love *(last)*

**Consistency checkpoints to verify across all four before shipping:**
- Jess M.'s deadlift numbers (95 → 205 lb) match in every asset
- Per-theme accent appears on exactly one element per asset (eyebrow label, quote mark, CTA button — one thing, one color)
- Coach monogram is graphite across all themes (neutral placeholder for real coach logos)
- "lb" everywhere (editorial convention, not "lbs")
- No coral, no mesh, no warmth from the landing page has leaked in
