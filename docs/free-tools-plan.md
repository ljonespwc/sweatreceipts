# Free Tools Plan — The Receipt Printer + The Receipt Request

**Status:** Phases 1–8 shipped (2026-06-13/14, PRs #15–#21). Two deliberate deferrals: **session-on-submit** was *not* done — Lance chose the "middle option" (keep the magic link so email ownership stays verified, which matters for marketing, and just suppress the survey for already-logged-in coaches); **entitlement-based feature gating** was deferred until a paid tier actually exists (no speculative infra, per `mindset.md`). Created 2026-06-13.
**Purpose:** Integrate the two free tools into one coherent funnel — shared signup, parallel landings, cross-promotion, and a dashboard that serves free and (eventually) paid users. This doc is the durable reference; build in the phases at the bottom.

---

## 1. The two tools and the core mental model

SweatReceipts has two free tools. They are the two halves of "getting a receipt," and that framing drives every decision below.

- **The Receipt Printer** (`/print`) — *make a card from a win you already have.* Instant, no login, zero friction. This is the **hook**: it proves the product's quality in ~60 seconds and captures an email at download.
- **The Receipt Request** (landing + dashboard) — *get the win (the story/quote) you don't have yet.* The coach sends a link, an AI assistant interviews the client in a low-pressure chat, and polished proof comes back. Needs an account, so it's the **deeper, stickier tool** and the on-ramp to the paid product.

They feed each other, which is the whole cross-promo story: **The Receipt Request gets you the words → The Receipt Printer turns them into a card**, and the reverse — made a card and loved it? Go get a stronger testimonial with The Receipt Request.

Both names take "The": **The Receipt Printer**, **The Receipt Request**. They read as a matched set under the SweatReceipts brand ("receipts = proof").

---

## 2. Naming decisions (locked)

| Thing | Name |
|---|---|
| Instant card maker (`/print`) | **The Receipt Printer** |
| Testimonial-collection tool (currently "Client Story Request" / "SweatReceipts Ask" / "Free testimonial tool") | **The Receipt Request** |

Wire the new name into: nav, the reframed landing, the dashboard, all cross-promo. Leave the internal **"SweatReceipts Ask"** doc/code names alone unless we deliberately align them later — they're not user-facing.

---

## 3. Access & auth model (locked)

This is the spine of the whole thing. Get it right and the rest is layout.

### The 4-question survey is the unified signup
The existing first-100 survey (client count, where testimonials go today, biggest pain, what would help) becomes the **one signup that unlocks both tools**. Reframe its payoff from "join the first 100" to "free access to both tools." Keep the four questions — they qualify the lead and make the coach feel understood.

### Session on submit (decided)
On submit: upsert the coach **by email**, then **set the session cookie immediately** so they're logged in on that device right away. The magic link is still emailed, but only for returning visits / other devices — it is no longer the only way to get a session. This makes "complete once → never asked again on this device" rock-solid instead of depending on the user clicking an email link first.

### Email is the durable key + logged-out recovery (decided)
- The **email + DB record** is the permanent, device-independent truth of "this person completed it." The signup already upserts by email, so re-submitting never duplicates the coach.
- **Logged in (cookie present):** we already know them — the session itself is proof of an account. Zero ask. Tools recognize them everywhere.
- **Logged out on a new/cleared browser:** we can't silently recognize them (nothing on the device identifies them). Best case is a small **"enter your email to continue"** step → look it up → if found, skip the four questions and magic-link them straight back in. One small ask, not the whole survey.

### localStorage drops to a minor role
The session cookie and the DB record do the real work. localStorage is only a same-device convenience (e.g., the Printer's existing anonymous email-unlock flag, or bridging any UI gap). **It is never access control** for The Receipt Request, which requires a real server session for the dashboard.

### Do NOT gate The Receipt Printer behind the survey (decided)
The Printer's entire advantage is "card in 60 seconds, no login." Putting the four-question survey (or any heavy gate) in front of a Printer download throws that away. **Keep the Printer's light email-at-download gate as-is.** The survey is The Receipt Request's signup plus an optional "get full access to both" fast-path on the home page — never a wall in front of the Printer. If someone completes the survey (has an account), the Printer recognizes the session and skips even its email gate.

### Honest limits (do not pretend otherwise)
- "Never asked again on *any* device, ever" is only true for logged-in users. Anonymous + cleared storage + incognito will re-prompt. That's normal for free tools.
- Email isn't a perfect identity — people use work vs personal addresses and will occasionally look like new users.
- The "enter your email" recovery step must stay neutral ("we'll send you a link") rather than confirming "this email is/ isn't registered," to avoid leaking who has signed up (email enumeration).

---

## 4. Information architecture

| Page | Role | Notes |
|---|---|---|
| `/` Home | Full paid-product story **+ new free-tools section + the survey modal entry** | Today it never mentions the free tools |
| `/print` | **The Receipt Printer** — landing-style hero **on the same page**, then the tool | No separate landing page; keep it instant |
| The Receipt Request **landing** (reframe `/first-100`) | Intro + how-it-works + the survey signup | Needs the fuller intro; can't drop people cold into "request a client story." Opened beyond 100. |
| Dashboard (`/coach`) | **Signed-in home for free *and* paid** | Becomes the hub for both tools, not just the request list |

### The asymmetry is a non-problem
The Printer is "hero + tool on one page"; The Receipt Request is "landing → dashboard." This never complicates linking because **each tool has exactly one canonical URL, and what's on that page is invisible to whatever links to it:**

- The Receipt Printer → `/print` (everyone, logged in or out).
- The Receipt Request → its **landing URL**, which is **session-aware**: logged-out sees intro + signup; logged-in is forwarded to the dashboard (use a "Welcome back → go to your dashboard" panel in place of the signup form rather than a jarring hard redirect).

So nav and home links just point at the canonical URLs. The one piece of auth logic lives inside the Receipt Request landing, in one place.

---

## 5. Navigation model

Replace the single "Free testimonial tool" button (can't represent two tools) with a **"Free tools" dropdown**, and keep the account entry separate.

| Nav item | Logged out | Logged in |
|---|---|---|
| **Free tools ▾** → The Receipt Printer | `/print` | `/print` |
| **Free tools ▾** → The Receipt Request | landing (intro + signup) | landing auto-forwards → dashboard |
| **Must Reads** | `/articles` | `/articles` |
| **Dashboard / Sign in** | "Sign in" → `/coach/login` | "Dashboard" → `/coach` |

- Dropdown items link straight to each tool's canonical URL (honors the earlier "link to the tool, not a marketing page" preference as far as the asymmetry allows).
- Optional: a "Get free access" anchor on the **home page only** that opens the survey modal — not a global nav item, to avoid clutter.
- Minor redundancy for logged-in users (the Receipt Request dropdown item and Dashboard both end at the dashboard) is acceptable. If we want them distinct, point the logged-in Receipt Request item at the **"start a new request"** action while Dashboard stays the overview. (Default: keep simple, both → dashboard.)

---

## 6. The survey as a reusable modal

- Build the four-question survey as **one reusable component**, presented as an attractive **modal**.
- Triggered from a **home-page button** (in the free-tools section / near the bottom), and reused on the Receipt Request landing (inline or modal).
- **Suppression logic (every surface checks first):** if the visitor has a session (or, logged out, is recognized via the email step), do **not** show the survey — show the dashboard shortcut / tool instead. This is what stops "fill it out on the home page, then get asked again on The Receipt Request."
- On submit: upsert coach by email → set session cookie → success state ("You're in — start with either tool," with links). Magic link emailed for return/cross-device.

---

## 7. Home page changes

- Add a **free-tools section** (mid-to-lower page): two side-by-side cards — The Receipt Printer (mini card preview) and The Receipt Request (chat/result mock) — each with "Try it free."
- Put the **survey modal entry near the bottom** ("Get free access to both tools"), absorbing/replacing the current `#first-100-cta` final section.
- Give the hero a **secondary CTA** ("Try the free tools") beside the primary product CTA.

---

## 8. The Receipt Printer page (`/print`)

- Add a **landing-style hero** at the top (stronger value-prop copy, consistent with the Receipt Request landing's visual language) — but **keep the tool right there on the same page.** No separate marketing URL; do not add friction to an instant tool.
- When a logged-in coach (has account) uses it, **skip the email-at-download gate** (recognize the session).

---

## 9. The Receipt Request landing (reframe `/first-100`)

- Reframe from "Join the First 100 Coaches" to **The Receipt Request** free-access landing. Keep the strong existing structure (hero → how-it-works steps → client reassurance → result payoff → signup).
- **Open beyond 100** — drop hard scarcity (or keep a soft "early access" line; see open decisions).
- Make the page **session-aware** (logged-in → dashboard shortcut panel).
- The survey here is the same reusable component as the home-page modal.

---

## 10. In-tool cross-promotion (reciprocal, better)

Tasteful inline cards, not popups, on the **tool** surfaces (not the landings).

- **On `/print`** (replace the current post-download CTA, which isn't loved): after a download, show **"Got the numbers but need the words? Let your client tell the story → The Receipt Request."** Concrete and benefit-led.
- **On The Receipt Request** result page / dashboard (the missing reciprocal): **"Turn this win into a shareable card → The Receipt Printer,"** ideally **pre-filling the Printer** with that request's data (name, metric, quote).

---

## 11. Dashboard (free + paid home)

- Top: two clear actions — **"Make a card" (The Receipt Printer)** and **"Request a story" (The Receipt Request)**.
- Below: the existing requests list (already built).
- A soft **upgrade strip** for free users describing what paid unlocks (no watermark, more asset types, hosted assets). Inert until pricing exists.
- Build feature access by **entitlement** so that when a paid tier launches, it's the same dashboard surface with premium unlocked — no separate "paid dashboard." This is the "works for both free and paid" goal, future-proofed.

> Note: there is no payment tier yet (pricing TBD, no payments installed). Today everyone who signs up is a free "accepted coach," so the dashboard already serves the free case. The entitlement scaffolding is forward-looking.

---

## 12. Phased build sequence

Each phase is independently shippable and low-risk. Order chosen so coherence lands early and the risky auth change is isolated.

### Phase 1 — Name rollout
Wire **"The Receipt Request"** into the nav, the (still-named) `/first-100` landing, the dashboard, and existing cross-promo copy. Lowest risk, immediate coherence. *Why first:* everything downstream references the name.

### Phase 2 — Navigation
"Free tools" dropdown (The Receipt Printer, The Receipt Request); keep Dashboard/Sign-in logic. Receipt Request item points at the (still session-aware-by-end-of-Phase-3) landing URL. *Consideration:* mobile dropdown expands inline; fox tab stays home-only (already shipped).

### Phase 3 — Reframe the Receipt Request landing + session-aware routing
Reframe `/first-100` to The Receipt Request landing, open beyond 100, make it session-aware (logged-in → dashboard shortcut). *Consideration:* keep `/first-100` working as a redirect/alias so existing links and ads survive.

### Phase 4 — Home page
Free-tools section (two tool cards) + survey entry near the bottom + hero secondary CTA. *Consideration:* reuse the asset mockups already on the page; don't bloat an already-long page — this likely replaces the final CTA section rather than adding to it.

### Phase 5 — The Receipt Printer landing-style hero
Stronger hero copy on top of `/print`, tool stays on the same page. *Consideration:* must not push the tool below the fold on desktop more than necessary; mobile leads with the value prop then the form (the preview already sits below the form on mobile).

### Phase 6 — Survey modal + cross-promotion
Extract the survey into a reusable modal; trigger from the home-page button; add the suppression check on every surface. Replace the Printer's post-download CTA with the Receipt Request cross-promo; add the reciprocal Printer cross-promo on the Receipt Request result/dashboard (with pre-fill). *Why together:* the modal and the cross-promo CTAs are the connective tissue between the two tools.

### Phase 7 — Auth: session on submit + email recovery
Set the session cookie on survey submit; add the logged-out "enter your email" recovery path; make the Printer skip its email gate for logged-in coaches. *Why last / isolated:* this is the one change to how signup auth behaves, so it ships alone where it's easy to test and roll back. *Consideration:* auth approach is officially TBD (Supabase Auth path currently) — confirm the session-cookie mechanism fits before building.

### Phase 8 — Dashboard as both-tools hub + entitlements
Add the two top actions and the soft upgrade strip; scaffold entitlement-based feature gating. *Consideration:* inert upgrade UI until pricing exists; don't over-build the paid side now.

---

## 13. Open decisions (confirm before the relevant phase)

1. **Canonical signup URL** — keep `/first-100`, or move to `/free` or `/receipt-request` (with `/first-100` redirecting)? *Recommendation: introduce a cleaner canonical (`/receipt-request` or `/free`) and 301 `/first-100` to it.* (Phase 3)
2. **Scarcity** — drop "first 100" entirely, or keep a soft "early access" line? Lance leans **open it up**. *Recommendation: drop the hard cap; optional soft "early access while it's free" line.* (Phase 3)
3. **Logged-in Receipt Request nav item** — land on the dashboard (simple, slight redundancy with the Dashboard item) or on "start a new request" (distinct)? *Recommendation: dashboard, keep it simple.* (Phase 2)

---

## 14. Guardrails (from `mindset.md`)

Solo-dev SLC standard. No over-engineering, no unrequested scope. Reuse existing components and tokens (the landing template, the mockup previews, the existing survey/coach plumbing) before building new. Keep auth changes minimal and inspectable. Every phase ships behind a normal PR and a green Vercel preview.
