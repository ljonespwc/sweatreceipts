# SweatReceipts Landing Page — Design Brief

*Created: 2026-04-16*
*Output of the `shape` skill. Guides `impeccable craft` implementation.*

---

## 1. Feature Summary

A single-page marketing site for SweatReceipts—a transformation marketing platform for fitness coaches. Pre-launch: no product to demo. The page sells the problem and possibility, then captures waitlist emails via Resend. One page, one form, one action.

Target user: health/fitness coaches in Canada and the US, browsing on their phone between clients or on a laptop in the evening. They're ad-fatigued, visually literate from years of fitness content, and skeptical of generic SaaS marketing.

---

## 2. Primary User Action

**Email signup for the waitlist.** Every CTA on the page drives to this single action. The email input appears in the hero and again at the bottom. Nothing else competes for attention.

---

## 3. Design Direction

Reference: [.impeccable.md](../.impeccable.md)

**Personality:** Vital, sharp, human. Bold and energetic without being aggressive. The energy comes from typography, color, and layout—not from fitness clichés.

**Theme:** Light base with three dark sections for drama. The page breathes in light for the copy-heavy middle, then goes dark for the visual payoff and close.

**Section theme map:**

| Section | Theme | Why |
|---------|-------|-----|
| 1. Nav | Light (transparent/blur on scroll) | Unobtrusive, lets the hero breathe |
| 2. Hero | Light | Approachable first impression, form is easy to read |
| 3. Stats | **Dark** | Numbers pop on dark. Signals "pay attention, this is data." |
| 4. Why fitness | Light | Copy-heavy, needs readability |
| 5. Your material is gold | Light | The bullet list needs room, warmth |
| 6. What's possible | Light | Aspirational, open, forward-looking |
| 7. Blockers → wipe | Light | Blockers feel heavy via copy/typography, not via dark background. Resolution reveals feel like relief within the same light context. |
| 8. Carousel | **Dark** | Mockup cards glow against dark. Creates a dramatic stage. This is the peak visual moment. |
| 9. CTA + footer | **Dark** | Continues the dark from carousel into the close. One immersive finale block. Email form stands out against dark. |

**Color:** Warm, saturated primary in the coral/vermillion range. Clean warm-tinted light surfaces. Dark sections use rich warm near-black tinted toward the brand hue. Not pure white, not pure black.

**Anti-references (strict):** No generic SaaS (blue gradients, dashboard screenshots, blob shapes). No bro fitness (neon, dark+glow, aggressive type). No corporate (stock photos, stiff grids). No trendy startup (glassmorphism, purple gradients, 3D).

---

## 4. Layout Strategy

**Overall flow:** The page is a vertical narrative. Each section is a full-width block. No sidebar. No multi-column complexity. The story reads top to bottom.

**Visual hierarchy (what gets emphasis):**

1. **Hero headline** — largest type on the page. This is the first thing anyone reads.
2. **Stats in Section 3** — the numbers themselves should be oversized, the context text secondary. Data is a first-class design element.
3. **The revenue gap callout in Section 4** — "34–40% vs 10–20%" deserves visual weight. Blockquote or highlighted treatment.
4. **The client example list in Section 5** — each bullet should feel like a real moment, not a generic list. Consider subtle visual differentiation per item.
5. **The carousel mockups in Section 8** — the visual peak. Cards should be large, detailed, and stunning. This IS the product demo.
6. **The email form** — clean, prominent, obvious. Both in the hero and in the final CTA.

**Spacing rhythm:** Generous vertical space between sections. Sections should breathe. Within sections, tight grouping for related elements, generous gaps between distinct ideas. The page should not feel cramped.

**Content width:** Body copy maxes out at ~65-75ch for readability. Stats, callouts, and the carousel can go wider. Full-bleed backgrounds on dark sections.

**Mobile strategy:** Mobile is the primary canvas. Design at 375px first. The desktop version adds breathing room, not features. No content is hidden on mobile. Touch targets minimum 44px.

---

## 5. Key States

**Default (page load):**
- Nav appears immediately, hero content loads fast (no layout shift)
- Stats section below the fold; user scrolls to discover
- Carousel cards are visible and scrollable immediately when section is in view

**Email form states:**
- **Empty:** Placeholder text "Enter your email" + "Get Early Access" button
- **Focused:** Input highlights, clear active state
- **Submitting:** Button shows loading state (spinner or "Sending...")
- **Success:** Form replaces with confirmation message: "You're in. We'll let you know the moment we launch."
- **Error (invalid email):** Inline error below input, input border changes. No modal, no alert.
- **Error (server):** "Something went wrong. Try again." — with retry capability.

**Scroll-triggered elements:**
- Section 3 stats animate in (count up or fade in) when scrolled into view
- Section 7 blocker→resolution wipe triggers on scroll
- Carousel cards are visible without animation trigger — user controls via swipe/drag

**Empty/edge states:** Not applicable — all content is static marketing copy.

---

## 6. Interaction Model

**Scrolling:** The primary interaction. The page is a scroll-driven narrative. Each section occupies roughly one viewport height on desktop (shorter on mobile where content wraps).

**Sticky nav:** Nav bar stays fixed at top on scroll. Should be compact (not tall) with a slight background blur or solid background after scrolling past the hero. Logo left, CTA button right.

**Email form (hero + Section 9):**
- Click/tap input → focus state
- Type email → real-time validation (basic email format check)
- Click "Get Early Access" → submit → success message replaces form
- Both forms submit to the same endpoint

**Carousel (Section 8):**
- Horizontal scroll/drag. Mobile-native feel.
- User swipes left/right to browse mockup cards
- Cards should peek from the edges to signal "there's more"
- No auto-play. User discovers at their own pace.
- Optional: dot indicators below to show position

**Scroll-triggered wipe (Section 7):**
- As user scrolls past the three blockers, the transition text ("What if all three disappeared?") comes into view
- Continuing to scroll triggers the resolution reveals — each resolution fades/slides in as the corresponding blocker scrolls away
- Tied to scroll position, not a timed animation. User controls the pace.

**Hover states:** Subtle hover feedback on the CTA buttons (color shift or slight scale). No hover states needed on static content.

---

## 7. Content Requirements

**Copy:** Finalized in `.agents/landing-page-copy.md` (v3). All section headers, body copy, stat badges, CTA text, and carousel labels are ready.

**Dynamic content:** None. Everything is static for the landing page.

**Microcopy:**
- Email input placeholder: "Enter your email"
- Button: "Get Early Access"
- Success message: "You're in. We'll let you know the moment we launch."
- Error (invalid): "Please enter a valid email address."
- Error (server): "Something went wrong. Try again."
- Subtext under hero form: "Free to join. Be first when we launch."
- Subtext under final form: "Free. No credit card. We'll let you know the moment we launch."

**Carousel mockup content:**
- 4 cards with fictional but realistic coach/client data (copy provided in landing-page-copy.md Section 8)
- These mockups need to look like real SweatReceipts output — professional transformation cards, case study page previews, quote cards, wall of love preview
- The design quality of these mockups is the single most important visual on the page

---

## 8. Recommended References

For the `impeccable craft` implementation, consult these reference files:

| Reference | Why |
|-----------|-----|
| `reference/typography.md` | Strong type hierarchy is critical — hero headline, stat figures, section headers, body copy all need distinct treatment |
| `reference/spatial-design.md` | Section spacing rhythm, content width constraints, the carousel layout |
| `reference/motion-design.md` | Scroll-triggered reveals (stats, wipe effect), transitions between light/dark sections |
| `reference/color-and-contrast.md` | Light/dark section transitions, ensuring readability in both themes, stat figure contrast |
| `reference/responsive-design.md` | Mobile-first approach, carousel touch behavior, form sizing |
| `reference/interaction-design.md` | Form states, carousel drag behavior, sticky nav |

---

## 9. Open Questions

1. **Font selection:** Not yet decided. `impeccable craft` should select fonts per the font selection procedure in the skill — 3 brand words (vital, sharp, human), reject reflex fonts, find something distinctive.
2. **Carousel card design:** The mockups represent SweatReceipts output that doesn't exist yet. The implementer has creative license on what a "transformation card" and "case study page preview" look like — but they must be stunning. This is the product's calling card.
3. **Exact brand colors:** Color direction is "warm coral/vermillion primary" but exact values are TBD. `impeccable craft` should define the palette using OKLCH, tinted neutrals, and the 60-30-10 weight rule.
4. **Section 5 bullet list treatment:** The client example list (squat PR, body fat, crying in dressing room, etc.) could be treated as a simple list, a staggered visual grid, or cards. The implementer should decide based on what creates the most emotional impact without over-designing.
