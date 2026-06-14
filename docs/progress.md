# Progress log

Daily notes on what's been built, decided, or blocked. Newest entries on top.

Format:

```
## YYYY-MM-DD

- What shipped / was decided
- Blockers or open questions
- Next up
```

---

## 2026-06-14

### Free-tools UX streamlined into one lead-gen funnel

- Reframed the two free tools (The Receipt Printer + The Receipt Request) as a single, consistent lead-gen funnel. The tools are lead gen: every coach who touches either one becomes a surveyed, magic-link-verified lead. The full-platform pitch is banked for later. Shipped as six small PRs (#23-#27).
- **Phase 1 (#23):** Preserved the current platform-pitch home page at an unlinked `/platform` route (free-tools section + orphaned CTA stripped), banked for when the full platform ships.
- **Phase 2 (#24):** New lead-gen home at `/` — compressed proof narrative (83%/29% hook, why proof matters, the typical-testimonial trio) pivoting into the two tools as the hub, a "one win, a week of content" section, and the survey as the universal entry.
- **Phase 3 (#25):** Unified the Printer gate behind the same four-question survey + email as the Receipt Request. At download, a modal collects the survey, then the card downloads immediately (magic link still validates the email in the background); logged-in/unlocked sessions skip it. Retired `/api/print/lead` (the `free_card_leads` path); the survey path is the single lead store. `First100ApplicationForm` gained optional `onSuccess` + `submitLabel` props.
- **Phase 4 (#25):** Consistent nav on every public surface — added the shared nav to the blog (catalog + articles) and `/pn-coaches`, ending the blog's navigational island; logo now links home; renamed "Must Reads" -> "The Playbook" everywhere user-facing; restyled the text nav links to read as navigation. Client interview / render / mockups / outreach intentionally excluded.
- **Phase 5 (#26):** Tidied the coach dashboard — the two actions lead, the "more coming" strip shrank to a one-liner, the requests table kept as-is.
- **Phase 6 (#27):** Consolidated CTA verbs — the Printer entry CTA is "Make a free card" everywhere; the logged-out Receipt Request CTA is "Get free access". Kept the in-app "Request a story", the "Download PNG" function button, and the "Get free access to both tools" survey label.
- **Printer lead enrichment (#27):** Printer-download leads carry the card type + format through `source_path` (e.g. `/receipt-printer?card=transformation&format=square`) — no schema change — and printer signups now get a labeled founder-notification subject ("Receipt Printer access started").
- **Decisions made:** home tone = compressed narrative (story-driven, not bare tool-first); the new home *is* the free-tools hub; Printer gate fires at download (option B), not before the tool; "The Playbook" chosen as the blog name; lead store unified (no separate `free_card_leads`).
- **Deferred on purpose:** session-on-submit (a coach still clicks the magic link to get a session — keeps the email-validation guarantee); entitlement/paid-tier gating (no paid tier yet); explicit `card_type`/`format` columns on `first100_applications` (source_path carries it instead).

## 2026-06-12

### Receipt Printer shipped end to end — 16:01 PDT

- Six PRs merged today (#1–#6): the free card maker went from broken email gate to fully working production tool — lead capture (`free_card_leads` + Resend), Chromium PNG export on Vercel (binary tracing fix), Upstash render-job handoff, full-Geist font (tofu arrow fix), orientation-adaptive story photo layout, logo upload, optional program, "Proof points" rename, punchline removed, required photos, raised watermarks, de-pilled form with shaded section groups, field caps + font step-down + character counters, named missing-field validation with rings, "Start fresh" button, dark-theme logo chip, descriptive download filenames.
- Next up: **blank empty-state preview.** After "Start fresh", the preview card should be completely blank — no gray photo placeholders, no orphaned hero arrow, no empty glass panels. Card elements appear progressively as their fields get content: brand header when the brand is typed, hero metric (and arrow) when the numbers exist, photo frame when the first photo is uploaded (one slot or both — decide during build), proof strip when a proof point is filled, and so on. The card should build itself in front of the coach instead of showing empty scaffolding.

### Outreach dashboard browser stability — 13:39 PDT

- Gmail draft/send actions were completing in the backend, but the in-app browser sometimes stayed stuck rendering or spinning afterward.
- Stable local runbook: use `npm run build`, then `ENABLE_LOCAL_OUTREACH=true npm run start`, and open `http://127.0.0.1:3000/outreach?limit=100`.
- Avoid `next dev` and avoid `localhost` for outreach sending sessions; `127.0.0.1` in production mode reloaded cleanly in repeated tests.
- Gmail action buttons were also moved to plain POST routes with normal `303` redirects so completed actions land on visible success URLs instead of relying on flaky client-side server-action navigation.

## 2026-05-07

### SweatReceipts Ask tomorrow review notes — 22:17 PDT

- Deferred speech-to-text/microphone input for now; add it only if coaches or clients actually ask for it.
- Tomorrow follow-up: review and polish the coach request creation flow, especially how the coach chooses proof jobs and interview questions.
- Tomorrow follow-up: deeply review the private result summary page and decide what output would be most valuable for the coach after the client finishes.
- Tomorrow follow-up: review the Gemini prompt language for simpler wording, fewer em dashes, clearer client-facing questions, and better answer quality.
- Also added these follow-ups to the top tracker in `docs/sweatreceipts-ask-implementation-plan.md`.

### SweatReceipts Ask clarification handling — 22:07 PDT

- Added a Gemini `clarify` interview action for client questions like "Can you ask that differently?".
- Clarification replies now answer/rephrase the current ask without advancing the selected question, consuming another follow-up, completing the interview, or implying the client gave an answer they did not give.
- Reproduced the screenshot issue against the reusable sample link, verified the clarification stayed on the same ask with `completed: false`, then reset the sample link back to the start state.
- Verified `npm run lint` and `npm run build`.

### SweatReceipts Ask Gemini-owned interview flow — 21:48 PDT

- Switched the full client interview process to `gemini-3.1-flash-lite`: opener, follow-up/next/complete decisions, and the final result draft all use the same model.
- Removed canned assistant follow-up/transition/completion fallbacks and the hard-coded vague-answer override; the app now enforces only the deterministic coverage rules: current question, one follow-up max, next selected question, and final completion.
- Kept failures explicit: if Gemini is unavailable or returns unusable output, the app surfaces an error instead of pretending with canned copy.
- Verified the reusable sample link through reset, Gemini-generated opener, first answer, Gemini next-question transition, second answer, completion, result URL generation, and result email.
- Reset the sample link back to the start state afterward and verified `npm run lint` and `npm run build`.

### SweatReceipts Ask reusable demo interview reset — 21:45 PDT

- Added a local/dev-only reset control on public client interview pages so Lance can reuse the same sample client link repeatedly during UX testing.
- The reset clears the request's active/completed sessions, stored messages, generated result, result token, completion timestamp, and consent timestamp, then puts the request back to `active`.
- The endpoint returns `404` in production, so this stays a local testing helper instead of a live product feature.
- Verified the reset/start/reset loop against the reusable sample link at `/interview/cwi_4f1eee658edfd02d434f4d45f0f0c1f6`, plus `npm run lint` and `npm run build`.
- Next up: continue refining the client conversation UX.

### SweatReceipts Ask streaming interview responses — 21:29 PDT

- Added a streaming client interview message route at `/api/interview/[token]/message/stream`.
- Kept the existing `/message` JSON route as the fallback path, with both routes sharing the same persistence/result/email helper so the working data path stays consistent.
- Switched the interview decision model from `gemini-2.5-flash` to `gemini-3.1-flash-lite` for cheaper, stronger conversational behavior.
- Updated the client interview UI to consume server-sent events: user answer appears immediately, the assistant shows a thinking state, and assistant words stream into the conversation as `assistant_delta` events.
- Verified the streaming endpoint against cloud Supabase with a fresh QA request: consent start, vague-answer follow-up stream, detailed-answer next-question stream, and clean persisted messages.
- Verified the retained JSON fallback route still completes the interview, generates the result, and sends the result email.
- Verified the streaming interview page in the local browser with no new warnings/errors, plus `npm run lint` and `npm run build`.
- Remaining UX refinements: result-page usefulness, coach request polish, and a human end-to-end test.

### SweatReceipts Ask client conversation UX pass — 21:08 PDT

- Started the UX refinement batch with the client interview conversation, keeping it SLC: no new tables, providers, frameworks, or auth changes.
- Made the first assistant message feel more human: context first, one thing at a time, rough answers are fine, answer like texting a friend.
- Updated interview decision guidance so follow-ups explain why a more specific detail helps and next-question transitions can briefly reflect what the client just said.
- Added lightweight client-side conversation feel: user answers appear immediately, the assistant shows a thinking state, and new assistant replies reveal like typing.
- Verified the live local API against cloud Supabase with a fresh QA request: warm opener, rationale-backed vague-answer follow-up, next-question progression, completion, result generation, and result email.
- Verified the interview page in the local browser with no new warnings/errors, plus `npm run lint` and `npm run build`.
- Still to refine later: richer result-page UX, coach request polish, and a human end-to-end test.

### SweatReceipts Ask full QA and warning cleanup — 20:44 PDT

- Finished the full-loop QA pass for SweatReceipts Ask: homepage, `/first-100`, coach login, public interview, and private result page all load on local `localhost:3000`.
- Verified the functional API path against cloud Supabase: request/session start, consent handling, ordered messages, Gemini follow-up behavior, completion, result generation, private result token, and result email.
- Confirmed the result email was delivered through Resend and included the generated private `/results/[token]` link.
- Cleaned the remaining Next image aspect-ratio warnings by matching `next/image` props to the real PNG dimensions and keeping rendered sizing explicit.
- Verified `npm run lint`, `npm run build`, and `supabase db lint --linked`.
- Remaining product work is UX refinement, especially streaming/more conversational interview behavior and a sharper result-page experience before testing with real coaches/clients.

### SweatReceipts Ask result email batch — 20:26 PDT

- Added the coach result email for completed interviews using the existing Resend pattern and `Lance <lance@send.sweatreceipts.com>`.
- Completion now sends the coach a private `/results/[token]` link after the result is generated and stored.
- The message API now returns `resultUrl` and `resultEmailSent` on completion so local verification is inspectable without relying on detached dev-server logs.
- Verified a live local completion against cloud Supabase returned `resultEmailSent: true` and opened the generated localhost result URL in the in-app browser with a clean console.
- Verified `npm run lint` and `npm run build`.
- The core functional loop is now present; next up is full-flow QA/docs, then the conversation UX and result-page UX refinement passes.

### SweatReceipts Ask result page batch — 20:21 PDT

- Added result generation for completed client interviews: raw answers, notable quotes, missing-context notes, and a display-only polished draft.
- Completion now generates a private `res_` token if needed and upserts `testimonial_results` for the completed request.
- Added token-only `/results/[token]` with coach/result context, polished draft, raw answers, notable quotes, missing context, and full transcript.
- Added a coach-home result link for completed requests so results can be opened before result email is wired.
- Verified a live local interview completion against cloud Supabase generated a result, opened `/results/res_c3a952b2451f2089f58a3d782ad1c53a` in the in-app browser, browser console was clean, valid result route returned `200`, invalid result route returned `404`, `npm run lint`, and `npm run build`.
- Result email and the larger conversation UX improvements remain separate future slices.

### SweatReceipts Ask AI interview behavior — 20:03 PDT

- Added session progress tracking for the active selected question and the one-follow-up limit.
- Applied the additive progress-state migration to the linked cloud Supabase project with `supabase db push --linked`.
- Updated `/api/interview/[token]/message` to ask Gemini for the next interview decision using the existing `GEMINI_API_KEY` pattern, store the assistant response, persist progress, and complete the request/session after the final selected question is answered.
- Added a small readable guardrail for obviously vague answers like `It was great.` so the interview uses its one focused follow-up before moving on.
- Verified the live local API against cloud Supabase: consent start, vague answer follow-up, detailed answer advancing to the next selected question, final answer completion, `npm run lint`, `npm run build`, and `supabase db lint --linked`.
- Raw-answer extraction, polished draft generation, result page, and result email remain separate future slices.

### SweatReceipts Ask client answer flow — 19:59 PDT

- Added `/api/interview/[token]/message` and updated the client interview page so clients can type answers after the consent/start step.
- User answers and assistant messages are stored in `client_interview_messages` with ordered sequence numbers.
- Added deterministic question progression for now: after each answer, the next selected question is shown; after the final selected question is answered, the session and request are marked `completed`.
- Verified bad session `404`, first answer creates the next question, final answer returns completion, completed transcript survives page reload, `npm run lint`, and `npm run build`.
- Gemini follow-up behavior, raw-answer extraction, polished draft generation, result page, and result email remain separate future slices.

### SweatReceipts Ask client interview shell — 17:27 PDT

- Added the third Phase 2 build slice: public `/interview/[token]`, `/api/interview/[token]`, and `/api/interview/[token]/start`.
- The client interview page requires no auth, shows client-safe request context, requires a consent acknowledgement, creates or returns an active interview session, and stores the first assistant message.
- This batch intentionally does not include typing answers, Gemini follow-up behavior, extraction, result pages, or result email.
- Verified invalid token `404`, valid token lookup, consent-required `400`, consent start `200`, first assistant message insertion, `npm run lint`, and `npm run build`.
- Left one temporary preview request in cloud Supabase at `/interview/cwi_22222222222222222222222222222222` so the local in-app browser can show the new page.

### SweatReceipts Ask coach request batch — 17:13 PDT

- Started the second Phase 2 build slice: accepted-coach magic-link access, coach home, new request form, generated client link, and request creation API.
- This batch does not include the public client interview page, AI interview behavior, result page, or result email.
- Added `/coach/login`, `/coach`, `/coach/requests/new`, `/auth/callback`, `/api/coach/magic-link`, and `/api/coach/testimonial-requests`.
- Verified `npm run lint`, `npm run build`, and `supabase db lint --linked`.
- Confirmed unauthenticated `/coach` and `/coach/requests/new` redirect to `/coach/login`, unauthenticated request creation returns `401`, and magic-link access checks use the linked cloud Supabase project.
- Full happy-path request creation still needs an accepted coach row in Supabase plus a live magic-link session.

### SweatReceipts Ask foundation batch — 17:03 PDT

- Started the first small Phase 2 build slice from [`docs/sweatreceipts-ask-implementation-plan.md`](sweatreceipts-ask-implementation-plan.md): Supabase foundation migration, approved proof-job question config, and token helpers.
- Kept this batch intentionally limited to foundation code only; coach UI, client interview UI, AI behavior, result pages, and email remain separate future batches.
- Confirmed the v1 coach-facing proof jobs are `fresh-win`, `transformation`, `hesitation`, and `process-belief`.
- Verified `npm run lint` and `npm run build`.
- Applied the additive foundation migration to the linked cloud Supabase project with `supabase db push --linked`.
- Verified the cloud Supabase schema with `supabase db lint --linked`; no schema errors found.
- Open detail before result emails go live: final exact sender email address for `Lance at SweatReceipts`.

## 2026-05-05

### First 100 funnel implementation and QA — 22:48 PDT

- Completed the Phase 1 pivot from the old playbook/PDF funnel to the First 100 tester funnel.
- Implemented `/first-100`, `/api/first-100-applications`, first-100 confirmation/founder notification copy, and the Supabase rename to `first100_applications`.
- Removed the old `/playbook` route completely; no redirect is needed because the site has not launched.
- Updated homepage, nav, and blog CTAs. The homepage final CTA now says `Join the First 100 coaches`; the nav CTA remains `First 100`.
- Fixed the final CTA layout so `Where we stand on AI in coaching` sits below the button instead of beside it.
- Scoped `AuthProvider` to `/admin` via `src/app/admin/layout.tsx`; public marketing pages no longer initialize Supabase auth.
- Cleaned browser warnings on the homepage, `/first-100`, and `/#first-100-cta` by tightening Next image sizing/loading props.
- Verified `npm run lint`, `npm run build`, and fresh localhost browser console checks for `/`, `/first-100`, and `/#first-100-cta` with no fresh warnings/errors.
- Next up: inspect `conversion-help` for the minimal share-token/chat patterns, then turn Phase 2 into a small implementation plan for the SweatReceipts Ask tool.

## 2026-05-05

### Testimonial request pivot planning — 22:28 PDT

- Decided to pivot the free PDF playbook funnel into a "join the first 100" tester funnel for the first SweatReceipts product wedge: helping coaches ask one client for a stronger testimonial.
- Added [`docs/testimonial-request-plan.md`](testimonial-request-plan.md) and [`docs/testimonial-request-light-prd.md`](testimonial-request-light-prd.md), both indexed from [`docs/README.md`](README.md), so future sessions can recover the current direction after compaction.
- Current Phase 1 direction: replace `/playbook` with `/first-100`, keep the current four application questions, remove all PDF/download promises, and update homepage/nav/blog CTAs around the SweatReceipts Ask / first-100 tester offer.
- Current Phase 2 direction: approved coaches use magic-link access, create one client-facing testimonial request link, collect raw answers plus a polished draft, show the result on a private page, and email that private result link back to the coach.
- Conversion Help note: `conversion-help` is the current reference project for share-token/chat patterns; `conversion-help-voice` is older and should only inform possible client speech-to-text input.
- Phase 1 implementation started immediately after this note: new `/first-100` route, `/playbook` redirect, first-100 application API, CTA copy updates, and Supabase table rename from `playbook_signups` to `first100_applications`.

## 2026-05-05

### Testimonial playbook funnel

- Added a standalone `/playbook` landing page for the free Fitness Coach's Testimonial Playbook, intended as a direct funnel for homepage CTAs, blog CTAs, and future paid traffic.
- Replaced the old email-only waitlist capture with one native playbook signup flow: email, four validation questions, Supabase storage, Resend contact creation, playbook delivery email, and founder notification.
- Added `playbook_signups` with tight RLS: public insert only, admin email access for reads/management. The PDF delivery link expects `public/downloads/testimonial-playbook.pdf` before traffic is sent.
- Updated nav, homepage final CTA, and blog CTA links to point to `/playbook`; pushed commit `4087e3d` (`Add testimonial playbook funnel`).

### Must Reads blog port

- Ported the Retire-style article system into SweatReceipts as `Must Reads`, with public `/articles` and `/articles/[slug]` pages plus a hidden `/admin/login` -> `/admin/articles` publishing flow.
- Added Supabase-backed `articles` and `article_likes` tables, RLS policies for public published reads + admin-only article management, and a public `article-images` storage bucket for featured images.
- Admin access is currently limited to `lance.jones@precisionnutrition.com` and `lancecj@gmail.com` via Supabase Auth email/password. No starter articles were seeded; content is created through the admin UI.
- Added a project workflow note in `AGENTS.md`: do not deploy directly to Vercel unless Lance explicitly asks; commit and push to GitHub so Vercel deploys from GitHub.
- Verified with `npm run lint`, `npm run build`, local `/articles` + `/admin/login` checks, and Supabase migration/bucket sanity checks. Pushed commits `6b4ff16` (`Add Must Reads blog`) and `9224239` (`Track outreach Gmail totals`).

## 2026-05-01

### Gmail daily draft/send batching

- Added a two-step Gmail batch workflow to `/outreach`: `Create today's 60 drafts` and `Send next 15 drafts`.
- `Create today's 60 drafts` selects the next eligible `New + Live` coaches with no existing draft and splits the batch evenly across the four outreach email versions.
- `Send next 15 drafts` sends existing Gmail drafts from Lance's Gmail account only after a browser confirmation. `Sync Gmail` remains separate and unchanged for later sent/replied checks.
- Updated [`docs/outreach.md`](outreach.md) with the new workflow and safety boundary.

### Next GTM conversations to revisit

- Look for YouTube influencers.
- Explore an ad platform test.
- Connect with Erin/Tim.
- Consider a lead magnet on the landing page.

## 2026-04-29

### Post-PN coach directory source audit

- Audited seven possible coach directory sources after PN: Health Mindset, Health Coachery, AIP Certified, NBHWC, CoachDigger, FIT Coach, and Gymless.
- Decided the practical outreach path is not directory-owned buttons like `Send Message`, `Contact Coach`, or reveal controls. The useful path is directory profile -> coach website/socials -> website enrichment for public contact email/contact page -> Gmail drafts for Lance to review and send.
- Added detailed working notes in [`docs/coach-directory-sources.md`](coach-directory-sources.md).
- Current recommended order: Health Mindset first, Health Coachery second, AIP third, NBHWC as careful personal research, then CoachDigger/FIT/Gymless later if needed.

## 2026-04-27

### Outreach email variants for batch testing

- Added four named outreach email versions for Gmail draft creation: `Founder Research`, `Free Asset`, `Unused Proof`, and `Coach Process`.
- Each version has a meaningfully different subject line and body angle, but keeps the same CTA: Lance offers to turn one client result into a usable testimonial/post/case study in exchange for a 15-minute learning call about testimonial collection, permission, and marketing use.
- Added an `Email version` selector beside `Create Gmail drafts` in `/outreach`. No randomization: Lance chooses the version per batch.
- Added `src/lib/pn-outreach/email-templates.ts` as the simple source of truth for the four templates.
- Extended local `gmail_outreach` tracking with `template_key` and `body`, while continuing to store the subject snapshot. This lets future reply-rate queries compare drafted/sent/replied counts by version.
- Current subjects:
  - Founder Research: `Quick question about a client win`
  - Free Asset: `Want me to turn one client win into a case study?`
  - Unused Proof: `Are your best client wins easy to share?`
  - Coach Process: `How do you collect client testimonials?`

## 2026-04-26

### Outreach dashboard slim-down + Gmail draft tracking

- Refactored `/outreach` from a research-heavy detail dashboard into a simpler local prospecting workbench: left filters, one main row table, working checkboxes, no right pane, no per-row skip/draft editing, no visible CSV workflow.
- Changed website enrichment to `Enrich next 100`, with clearer `Live`, `Unchecked`, and red `Dead/Failed` states. The intended workflow is now: enrich batches, filter for useful rows, select coaches, then create Gmail drafts.
- Wired local Gmail OAuth directly into the app. No Supabase and no Codex Gmail plugin handoff. Env vars now expected in `.env.local`: `GOOGLE_GMAIL_CLIENT_ID`, `GOOGLE_GMAIL_CLIENT_SECRET`, `GOOGLE_GMAIL_REDIRECT_URI=http://localhost:3000/outreach/gmail/callback`.
- Added Gmail OAuth routes at `/outreach/gmail/start` and `/outreach/gmail/callback`. Token storage is local and gitignored at `scripts/scrapers/pn-directory/data/gmail-token.json`.
- Added Gmail draft creation from selected rows. It uses Gmail API drafts only; it does not send email. The UI asks for browser confirmation before creating drafts.
- Added local `gmail_outreach` tracking to SQLite with `draft_id`, `thread_id`, `to_email`, `subject`, `draft_created_at`, `sent_at`, `replied_at`, and `last_synced_at`.
- Added `Sync Gmail`, which reads only tracked Gmail threads and updates local `Sent` / `Replied` state. It uses `gmail.readonly`; draft creation uses `gmail.compose`.
- Updated [`docs/outreach.md`](outreach.md) with the new dashboard workflow, Gmail setup, scopes, token location, and tracking behavior.
- Verified with `npm run lint`, `npm run build`, and an in-app browser check that the old `Prepare Gmail drafts` / `draftRequest` UI no longer appears.
- Pushed commits: `d651a68` (dashboard simplification) and `059895d` (Gmail OAuth/drafts/sync tracking).

### Still needed to get Gmail fully working

- In Google Cloud, add this Authorized Redirect URI to the OAuth client: `http://localhost:3000/outreach/gmail/callback`.
- Restart the local Next dev server after the env changes if it was already running.
- Click `Connect Gmail` in `/outreach` and approve the updated scopes. If an old token exists from before `gmail.readonly`, reconnect so the token has both scopes.
- Select 1 safe test coach and click `Create Gmail drafts`; confirm that exactly one draft appears in Gmail and the dashboard row shows `Drafted`.
- Manually send that draft from Gmail, then click `Sync Gmail`; confirm the row changes to `Sent`.
- Reply to that thread from another inbox, then click `Sync Gmail`; confirm the row changes to `Replied`.
- After that single-row test works, try a small live batch of 5-10 before doing larger outreach batches.

### Possible post-PN coach directories to audit next

- Promising next sources after PN: Health Coachery, NBHWC coach finder, Health Mindset Certified Coach Directory, AIP Certified Coach Directory, FIT Coach directory, Gymless personal trainer directory, and CoachDigger.
- Strongest first bets are Health Coachery and NBHWC if they expose public profiles with usable contact/profile links. They look more likely to contain independent coaches who own their marketing.
- Use a quick scrapeability audit before building anything: profile count, US/Canada filtering, independent coach vs clinic/club/platform, visible email/contact/website/social links, login requirements, pagination/API shape, and whether polite scraping is realistic.
- Deprioritize broad chain/club-employed coach directories unless the research goal changes. The cleaner validation ICP is independent coaches responsible for their own client acquisition and marketing.

### Outreach email draft selected at 2026-04-26 23:55 PDT

Subject: `Quick question about a client win`

```text
Hi {firstName},

I'm reaching out from my personal email because this is a real founder research note, not an automated campaign.

I'm trying to learn from health and fitness coaches who already have client wins.

Do you have a client result you've been meaning to turn into a post, testimonial, or short case study, but just haven't gotten around to yet?

If you do, I'd be happy to turn one into a polished piece you can use.

In return, I'd love 15 minutes to ask how you currently collect testimonials, get client permission, and decide what results are worth sharing.

Would that be useful?

Lance
```

## 2026-04-25

### PN outreach dashboard + docs

- Shipped the local `/outreach` workbench for reviewing PN coach leads, filtering enriched candidates, editing outreach status/priority/notes, running shallow homepage enrichment, queueing daily batches, and exporting CSVs. No Resend sending is wired into this dashboard.
- Added the local outreach data layer around the PN SQLite scrape: `coach_enrichment`, `outreach_state`, `clean_coaches`, and `outreach_candidates`, plus shared Next-side helpers under `src/lib/pn-outreach/`.
- Added [`docs/outreach.md`](outreach.md) as the source-of-truth guide for PN scraping, enrichment, dashboard workflow, daily batches, known gotchas, and future Resend considerations. `AGENTS.md` and the docs index now point future agents there.
- Verified lint and production build. Build needed network access for Google Fonts. Browser-tested `/outreach`, status persistence, single-coach enrichment, filtered live-site view, and CSV export.

## 2026-04-22

### AI photos wired into Case Study + Wall of Love

The sole remaining active TODO from 2026-04-21 is closed. All twelve `.sg-photo-placeholder` slots now carry real Nano Banana Pro–generated photos.

**Prompt pass.** Wrote per-slot Nano Banana prompts grounded in a shared "documentary, real-gym, natural light, slight skin texture, NOT stock photography" preamble, so the eleven subjects read like one roster at one facility (matte rubber floor, Rogue plates, chalk bucket, wood-beam ceiling, warm window light). Lance generated and curated each one; the iterate-and-replace loop needed only one reshoot (Jess's after-photo — first pass had a closed-lip smile, second pass with visible teeth reads more confident and matches the hero's expression).

**Case Study (3 slots).** `case-study-hero-jess.png` (mid-deadlift action, 4:5 portrait), `case-study-before-jess.png` + `case-study-after-jess.png` (honest same-framing then-and-now). Wired via a new `CaseStudyPhoto` helper that mirrors the Transformation Card's `PhotoSlot` — `next/image` fill when a src is present, falls back to the gray `.sg-photo-placeholder` block when not. Three new optional fields on `CaseStudyClient`: `caseStudyHeroPhoto`, `caseStudyBeforePhoto`, `caseStudyAfterPhoto`.

**Wall of Love (9 slots).** `wall-featured-jess.png` (Jess chalking at the platform — different frame from her Case Study hero so the two assets don't duplicate the same image), `wall-priya.png` + `wall-theo.png` (featured pair), and `wall-kenji.png` / `wall-allison.png` / `wall-dana.png` / `wall-rosa.png` / `wall-naomi.png` / `wall-marcus.png` (roster). Each roster entry now carries a `photo` field on the `Client` fixture; the existing `VisualSlot` already handled the swap without component changes. Jess's wall tile was previously re-using her Transformation Card after-deadlift; swapped to the dedicated wall hero for visual variety across assets.

**Next-image optimizer cache gotcha.** Dropping a new file into `/public` with the same path as an existing one doesn't invalidate the Next dev server's image optimizer cache — it kept serving the old bytes even after the filesystem was correct. Fix was `rm -rf .next && restart dev`. Worth remembering for future drop-in image swaps where the filename stays the same.

### Unplanned: two Wall/Case Study contrast fixes caught in review

While reviewing real photos against the gradient themes, two contrast bugs surfaced that weren't visible with the gray placeholders.

**Pair + roster meta lines washed out on Sky / Petal pastels.** The featured hero's "Return to Strong · 16 weeks" meta line used `--sg-graphite-muted` (42% L) and read fine across all four pastels. The featured-pair and roster tiles' meta lines used `--sg-graphite-subtle` (55% L) and went invisible against Sky (light blue) and Petal (light pink). Aligned all three meta-line usages to `--sg-graphite-muted` — consistency fix as much as a contrast fix.

**Dark-theme glass panels read as muddy slate, not bright spotlights.** `--sg-glass-fill` is `oklch(100% 0 0 / 0.55)`. On a pastel (96% L) backdrop, 55% white composites to near-white and the glass reads as intended. On saturated dark gradients (Emerald/Mustard/Royal/Berry at 30-45% L), 55% white composites to a blue-gray slate panel — and the graphite body text inside (stats subtitles, roster meta, metrics-dashboard labels) lost all contrast against it. Fix: on `theme.mode === "dark"`, the Wall + Case Study article roots now set `--sg-glass-fill: oklch(100% 0 0 / 0.9)` inline, bumping glass to near-opaque white. Light themes unaffected. The `sg-palette.ts` comment that said "white glass panels always stay graphite because those panels are bright spotlights" was *aspirationally* true but only *architecturally* true after this fix.

**Tried and reverted: per-photo `objectPosition` override.** Marcus's roster shot clips his head slightly at `object-position: center`. Added an optional `photoObjectPosition` field and a `"center top"` override on his fixture entry. Lance called it — he doesn't want per-photo exceptions in the code, wants every tile uniformly `center center`. Reverted both the fixture field and the `??` fallback in `VisualSlot`. Option for later: regenerate Marcus with more headroom in the prompt so centered crop keeps his head.

### What's next

The "Remaining active TODO" block in the 2026-04-21 entry is now empty — no near-term items outside the deferred conversations below. Natural next moves (Lance's call):

- Template-filling system scoping (deferred).
- Editing-model scoping (deferred).
- Run the landing-page carousel modal with real photos and see if any asset-level polish surfaces now that the mockups aren't placeholder-gated.
- Mobile check on Case Study + Wall of Love at 375px with the new photos (they added weight — watch load / image density).

**Session commits, top to bottom:** `910a0bd` (Case Study photos wired) → `5d211e7` (Jess after-photo reshoot) → `fa0bdf6` (Wall of Love photos + dark-theme glass fix + meta-line contrast fix).

### Pivot: from polish to alpha-coach discovery — PN directory scraper shipped

With the landing page in a shape Lance is genuinely happy with, the conversation pivoted to GTM. Core question: "Where do I focus now that the page is up?" — and within that, "I need 10-12 coaches to talk to about whether we're building the right thing before I start building." The strategy doc says Channel Zero is Precision Nutrition, but PN's public [certified-coach-directory](https://www.precisionnutrition.com/certified-coach-directory) is designed for consumers finding a coach, not for bulk outreach list-building. First question: is it actually usable as an ICP source?

**First investigation was sloppy.** Initial pass with WebFetch returned summary-level "here's what the page does" responses, not the actual coach cards, and I reported back that the directory was "not a scraping target" and that emails were "sparse and inconsistent." Lance called it — he'd searched California in his own browser and seen ~20 coaches per page with emails on almost every one. Second-pass investigation with Playwright confirmed: California alone returns **1,120 coaches**, paginated 20 per page, and virtually every card has an email. Emails are Cloudflare-obfuscated in raw HTML (`<span class="__cf_email__" data-cfemail="...">`) but trivially decodable — first byte is the XOR key, rest XORs back to ASCII. Cloudflare's client-side JS rewrites the same markup into plain `mailto:` links on page load, so the dataset is identical whether you scrape raw HTML + decode, or drive a real browser. Raw-HTTP + decode is 10× faster.

**Scraper at [scripts/scrapers/pn-directory/scrape.mjs](../scripts/scrapers/pn-directory/scrape.mjs).** Node, SQLite (better-sqlite3), 8 parallel workers with 0-200ms jitter, upserts on `(name, scrape_state, scrape_country)`. `scrape_log` table makes `--resume` cheap. Per-coach fields: name, cert level, specialties free-text, business name, city/state parsed from location string, `location_raw` preserved whole (some coaches stuff street addresses in the location field — data quality issue at PN's end, not a parser bug), website URL, decoded email, directory `data-id`. Also added `.playwright-mcp/` and `scripts/scrapers/**/data/` to `.gitignore` so the local DB never lands in the repo. README at [scripts/scrapers/pn-directory/README.md](../scripts/scrapers/pn-directory/README.md) has ready-to-run SQL for the filtering views Lance will actually want.

**Full US scrape ran in 99.3s.** Results:

| Metric | Count |
|---|---|
| Total US coaches | 10,192 |
| With email | 10,169 (99.8%) |
| With website | 4,524 (44.4%) |
| With both | 4,509 |

By cert level: Level 1 NC 8,743 · ProCoach 741 · Level 2 381 · Level 1 SSRC 327. Top states: CA 1,112 · TX 774 · NY 696 · FL 655 · MA 365. Canada and international scraping work the same way — not run yet because US is enough for the first validation cohort.

**Filter priorities for the 10-12 validation conversations** (Lance's decision on which to pull first):

1. **Level 2 + has website + online-coaching specialty** → ~150-250 rows, highest-ICP, self-selected for "serious about business."
2. **Level 2 OR ProCoach + has email** → ~1,100 rows, quality-filtered but wider net.
3. **Level 1 NC with "online" / "strength" in specialties + has website** → bigger pool for follow-up rounds.

**Meta-note for future sessions.** The WebFetch → "not a scraping target" mistake was a real blunder — I bailed on investigation when the first tool returned summary-level output, instead of cross-checking against what Lance could obviously see in his browser. Lance's frustration was warranted. The fix is to never trust a single fetch when the user is asserting something different from their own screen. Playwright (via MCP) for real-browser verification should be the default when investigating live rendered sites, not the tool of last resort.

**Session commits (scraper addition):** `18db023` (scraper + README + gitignores + better-sqlite3 devDep).

### What's next — revised

Original "What's next" list above is now partially stale. Updated priorities:

- **Pull the Level 2 + website shortlist** from the scraped DB, scan it by hand, pick 30-50 coaches whose specialties + business name match the ICP. This is a Lance-judgment task.
- **Draft the outreach email** — not a sales pitch, a validation ask: "I'm a PN insider building a tool for coaches like you. 30 minutes of your brain, not your money. In exchange I'll run one of your best transformations through the tool and send you the output." That last line is the hook.
- **Decide outreach mechanics** — personal Gmail + hand-merge (looks warm, slow) vs. Mailchimp / Instantly (faster, looks cold). Strong lean toward hand-merge for the first 30-50.
- **Instagram enrichment pass** — optional second script that visits each coach's website, regexes `instagram.com/[handle]` out of the contact/about pages, adds it to the DB. Lets Lance follow coaches before emailing, which warms the outreach. Not built yet; trivial to add when needed.
- **Still deferred:** template-filling system scoping, editing-model scoping, mobile polish on Case Study + Wall at 375px with the real photos.

## 2026-04-21

### Wall of Love + Case Study depth passes — done

Both hosted-page mockups went through full audit + rebuild cycles with a two-lens review: aesthetic quality AND programmatic reliability (no human editing required once built for real).

**Shared audit frame.** For both pages the question was: what's brittle when this has to generate for any coach across niches? We resolved this in stages — first on the Wall, then the same lens applied to Case Study, then Lance confirmed he trusts AI to handle the prose-generation side (headlines, subheads, narrative paragraphs from client form responses), which collapsed the Case Study audit significantly. The remaining brittle bits are structural, not generative.

**Wall of Love — rebuilt composition.**
- Stats bar pivoted from aggregate-outcome claims ("avg strength gain +89 lb" — niche-locked) to portfolio-credibility stats: Transformations documented / In coaching practice / Goal-met rate / Format. Niche-agnostic, always computable, doesn't invite statistical nitpicking.
- Filter pills removed entirely (non-functional promise in a mockup = feature debt).
- Handpicked pull quotes (SmallQuote + FullWidthQuote) removed — no curation rule survives programmatic generation.
- New composition: 1 featured hero tile (full-width) + 2 featured pair tiles (slightly larger 2-up) + roster rows of 3. All tiles use `.sg-photo-placeholder` gray blocks when no photo is set; when photos arrive they drop in without component changes.
- Featured hero fills its right column with identity + hero stat + 3-metric supporting strip + longer pull quote + story link.
- Metadata lines dropped age; now `program · duration` only.
- Subhead dropped from Hero — "Results, on the record." stands alone.
- Two new roster fixture entries (Naomi R., Marcus H.) to demonstrate 2 full rows of 3.

**Case Study — audit outcomes.**
- Most of the page (hero headline, subhead, 3-section narrative, pull quote) was flagged as hand-crafted writing in the first-pass audit. After Lance confirmed AI-generation from client form responses is a solved problem, these collapsed into "product-layer concerns, not mockup concerns" — the mockup's current prose quality represents the target end-state.
- Structural brittleness that remained: metrics dashboard niche-lock (same issue as Wall's stats bar — flagged as product-build config work, no mockup change); CTA body copy was program-specific and time-bound ("8 new clients per cohort / later this month").

**CTA unification across both hosted pages.**
- Body copy on both: `Book a consult to see if {program} is the right fit for you.` Evergreen, no cohort numbers, no dates, program name still template-filled from coach profile.
- Heading unified on both: **"Ready to start your transformation?"** One coach-profile field drives both hosted assets.

**Theme picker shipped across all themed hosted assets.**
- Extracted to shared `src/components/mockups/theme-picker.tsx`. Row of 4 swatches (Mist / Champagne / Sky / Petal) + "Theme preview" eyebrow + selected-label caption with optional "Demo photos" disclosure suffix.
- Drives `--sg-gradient-start / end / accent` CSS custom properties at the asset's outer container. Default slug is `sage` (Mist) across all three places (Transformation Card, Quote Card, hosted pages) for cross-asset consistency.
- Theme state lifted out of Wall/CaseStudyPage components — they're pure presentational now, accepting a controlled `theme: CardTheme` prop. Each consumer (`/mockups/wall`, `/mockups/case-study`, and the landing-page carousel modal) holds state locally and renders `ThemePicker` as a sibling below whatever chrome wraps the asset. This places the picker *outside* the simulated coach-site chrome on the mockup routes so it doesn't get sandwiched between the asset and the host footer.

**Product / SaaS considerations surfaced during the audit (not action items):**
- Metrics grids (Wall stats bar + Case Study dashboard) need to be coach-configurable by niche at profile setup. Bank of metrics, coach picks which 3–6 are meaningful for their practice.
- Quality of AI-generated prose depends on client-form capture quality. A lean intake form will produce lean narrative; a rich intake produces rich output. Form design is the hidden lever.
- Program-cohort specifics (capacity, timing, next-cohort dates) are coach-profile configurable if wanted, but the default CTA copy is now fully evergreen so zero setup still ships a working page.

**Session commits, top to bottom:** `e348e14` → `8f51ddb` → `1b83eaf` → `517f81b` → `97657b2` → `02bc580` → `4ec1914`.

### Quick follow-ups shipped same day (high-level)

- **Founder letter → Tina I. persona.** Signature changed from "Lance Jones" to "Tina I." (Founder, SweatReceipts.com title unchanged). Swapped the fox-and-founder image for a new fox-and-tina image from Lance's personal folder; old asset deleted. Dropped the Lance-specific "two decades at Precision Nutrition" credentials sentence from the copywriting-craft paragraph and tightened the remainder to one line: "It applies copywriting craft to your client's raw testimonial—doing in seconds what used to take an afternoon." Commit `ecb8fac`.
- **Carousel reorder: Wall → Transformation → Case Study → Quote.** Tile list + `modalContent` array + `modalSize` (wide for indices 0 and 2) all updated in lockstep. Commit `f75baf3`.
- **Nav fox regression from the reorder, fixed.** Moving Wall of Love to index 0 exposed a latent bug: `updateFox` queries `document.querySelectorAll("section")`, and the closed hosted-page modals keep their children mounted in a `display:none` dialog. Those hidden `<section>` elements reported `top: 0`, so the loop kept overwriting `current` to the last section and pinning the fox to "Let's go!". Fix: filter by `offsetParent !== null` to skip hidden sections. Commit `02184f5`.
- **8 themes on Quote Card + Transformation Card.** 4 new dark saturated gradients (Emerald / Mustard / Royal / Berry, with bright accents tuned for visibility on dark bg) added alongside the original 4 pastels. Each theme now carries a `mode: "light" | "dark"` flag. ThemePicker reflows to a 4-column grid (1 row at 4 themes, 2 rows at 8). Commits `49bb8a2` (Quote Card), `e3a4274` (Transformation Card).
- **Shared palette module + Wall/Case Study dark-theme contrast fix.** Extracted `src/components/mockups/sg-palette.ts` exporting `sagePalette(mode)` with typography + edge tokens. Four asset components now import it instead of duplicating the helper. Wall + Case Study outside-glass text (Hero / Narrative / CTA / Attribution) was still hardcoded to graphite and read as low-contrast gray on the dark themes — fixed by threading palette through their sub-components. Content inside `.sg-glass` panels (stats bar, metrics dashboard, tile interiors, pull quote) stays graphite in both modes since those panels are bright spotlights. Commit `dfd6d5b`.

_(AI-photos TODO that lived here has been closed — see 2026-04-22 entry.)_

## 2026-04-20

- **Section 2 close rewritten to stop introducing "receipts" prematurely.** Old line ("Fitness testimonials aren't reviews. They're receipts.") both restated the Hero's "fitness testimonials are different" and burned the word before Section 3's H2 could debut it. New line: **"In fitness, a testimonial has to show the work."** Abstract requirement in Section 2 → "You've got the receipts" idiomatic noun in Section 3 → "gone by Friday" pain. Three-step escalation.
- **Section 3 opener — inclusive framing.** "You get a woman in tears..." → "You get a client in tears..." Keeps the wedding-dress specific example; drops the gendered generic characterization.
- **Carousel tile upgrades.** Cards grew from `aspect-square` to `aspect-[4/5]`. Bullet copy bumped from `text-xs`/`space-y-1.5` to `text-sm`/`space-y-2` for readability. Dark-mode bullet color swapped from `text-text-muted-on-dark/90` to `text-text-on-dark/80` to close the contrast gap with the description line.
- **Five em-dashes removed from carousel bullet copy** — replaced with periods, colons, and clean sentence breaks.
- **Shipped as commit `4afa74f`** on `main`.

### Infrastructure — domain live, Resend wired, waitlist fully working

**sweatreceipts.com pointed at Vercel.** Domain registered at GoDaddy. Added `sweatreceipts.com` and `www.sweatreceipts.com` to the Vercel project via CLI (`vercel domains add`). Kept GoDaddy as the DNS host (no nameserver swap) so future records — Resend email DNS, etc. — stay in one familiar place. Added two A records at GoDaddy: `@` → `76.76.21.21` and `www` → `76.76.21.21`. DNS propagated in under 2 minutes. SSL cert issued manually via `vercel certs issue` after the initial auto-issue didn't fire. Site now serving HTTPS 200 at both apex and www. **Redirect www → apex is set at Vercel's project level** (not in `next.config.ts`) — Vercel's domain settings handle it natively.

**Resend set up from a fresh account.** Verified `send.sweatreceipts.com` as the sending subdomain (Resend recommends subdomain over apex for deliverability isolation — if transactional sending ever has reputation issues, it doesn't taint the apex). DNS records (MX, SPF, DKIM) added at GoDaddy; verified immediately. New API key created with full access, stored in `.env.local` and mirrored to Vercel's production + preview env. Old stale API key from a previous account deleted.

**Waitlist handler rewritten** (`src/app/api/waitlist/route.ts`). Three operations per signup:
- **Confirmation email** to the signup from `Lance <lance@send.sweatreceipts.com>`, reply-to `lancecj@gmail.com` so responses land in the founder's real inbox. Plaintext, warm, personal-voice, with an explicit "just reply" ask that doubles as customer research at waitlist scale.
- **Founder notification** to `FOUNDER_NOTIFICATION_EMAIL` (env var, set to `lancecj@gmail.com`) from `SweatReceipts <notifications@send.sweatreceipts.com>` with the signup's email + timestamp.
- **Resend Contact created** via `resend.contacts.create({ email })` — Audiences are deprecated in Resend's new model, so no `audienceId` needed. Contact lands in the default Audience → Contacts page. Segment assignment deferred until we need broadcast targeting.

Two real bugs fixed along the way:
1. **Silent sender rejection** — initial code sent FROM `lance@sweatreceipts.com` (apex, unverified) while only `send.sweatreceipts.com` is verified. Resend silently rejected every send and the SDK returned the error as a property (not a throw), so the try/catch never fired. Now we destructure `{ data, error }` on every Resend call and log both outcomes explicitly.
2. **Missing `console.error` logging** — original route had empty `catch {}` that swallowed everything. Vercel function logs now capture full error detail for any failure.

Verified end-to-end: localhost and production both successfully send confirmation + notification to `lancecj@gmail.com` with valid Resend message IDs, and contacts appear in the Resend dashboard. Corporate inbox at Precision Nutrition accepted SMTP but the message is not visible to the user — likely quarantined by corporate email security gateway, not a code issue. Flagged for future: corporate recipients at strict domains may need explicit `send.sweatreceipts.com` whitelisting.

Env vars now set in both `.env.local` and Vercel (production + preview):
- `RESEND_API_KEY` (updated to new account)
- `FOUNDER_NOTIFICATION_EMAIL` = `lancecj@gmail.com` (new)
- `RESEND_WEBHOOK_SECRET` (pre-existing, not yet used)

Commits: `11a5683` (initial rewrite), `f1f30dc` (sender fix + error surfacing), `9b45a5d` (contact creation).

### Carousel modal wiring — plan approved, Phase 1 complete

Full plan at [`~/.claude/plans/federated-squishing-pinwheel.md`](~/.claude/plans/federated-squishing-pinwheel.md). The landing-page carousel modal currently renders a bigger version of the same dark bullet-list placeholder — not the real `/mockups/*` designs. Wiring it up requires two distinct UX patterns:

- **Swatch picker** for portable cards (Transformation Card, Quote Card) — hero preview + color swatches.
- **Browser frame** for hosted pages (Case Study Page, Wall of Love) — simulated browser chrome, page scrolls inside.

Two scope calls confirmed up front:
- Aspect-ratio chips deferred (only 1080×1080 exists today; building vertical/horizontal is its own design pass).
- Case Study + Wall to be **made responsive in this pass** so the browser-frame modal works on phone.

**Phase 1 shipped as commit `d005843`** — pure refactor, no visual change.
- New `src/components/mockups/` directory: `fixtures.ts` (one source of truth for Rivera Strength Co. / Jess M. / roster / quotes / Butter-Champagne theme), `coach-site-chrome.tsx` (extracted from duplication between Case Study + Wall), and four presentational components (`transformation-card.tsx`, `quote-card.tsx`, `case-study-page.tsx`, `wall-of-love-page.tsx`).
- The four `/mockups/*/page.tsx` routes are now thin consumers (~50–75 lines each).
- Production build clean, TypeScript clean, lint clean. All four routes render identical to pre-refactor (DOM-asserted).

### Phase 2 complete — Case Study + Wall now responsive

**Shipped:** fluid-responsive treatments for both hosted pages, down to 375px phone. Desktop behavior preserved.

- **New responsive helpers in `sage-glass.css`** (appended, no existing rules modified): `.sg-mp-hero-grid`, `.sg-mp-program-grid`, `.sg-mp-metrics-grid` + `.sg-mp-metric-cell`, `.sg-mp-before-after-grid`, `.sg-mp-stats-grid`, `.sg-mp-featured-grid`, `.sg-mp-featured-card-grid`, `.sg-mp-roster-grid`, `.sg-mp-footer-split`, and `.sg-host-nav` / `.sg-host-tabs` / `.sg-host-footer` for the coach-site-chrome wrapper.
- **Grid reflow at breakpoints.** 3×2 metrics → 2×3 → 1×6. 4-stat bar → 2×2 → 1×4. 3-card roster → 2 → 1. 2-col hero stacks at ≤820. 2fr/1fr featured row stacks at ≤820. Etc.
- **Metric dashboard hairlines** now driven by CSS selectors (`:nth-child(3n)`, `:nth-last-child(-n+2)`) instead of JSX-passed `borderRight`/`borderBottom` props. `MetricCell` component simpler for it. Hairlines re-route automatically as the grid reflows.
- **Fluid horizontal padding** via inline `clamp(20px, 5vw, 80px)` — 80px at desktop down to 20px at mobile.
- **Fluid typography** via inline `clamp()` on every major size: H1 (34→64 on Wall, 30→54 on Case Study), pull quotes (24→42 / 20→32), stat values (28→40), metric values (22→30), narrative body (15→17), all section headings.
- **Inline `border-left` on stats cells** gets cleanly overridden by `!important` CSS at stacking breakpoints so there are no orphan hairlines at tablet/phone.
- **Verification** via DOM computed-style checks at 1260/768/375. All grids reflow correctly, no horizontal overflow at mobile, hairlines route correctly, chrome nav + footer stack cleanly. Screenshots timed out on these backdrop-blur-heavy pages (tool limit, not a regression).

### Phase 3 complete — MockupModal goes light, adds size prop

- **Dropped the dark theme entirely** — all four mockups are light, so a dark shell was fighting the content. Shell is now `bg-bg` (the landing page's warm near-white at oklch 98.5% 0.005 25) so visitors transition tonally from tile → modal without a theme jolt.
- **Close button re-themed** for light bg (`text-text-muted`, `hover:bg-black/5`, `hover:text-text`). Native `<dialog>` + close-on-X / Escape / backdrop behavior unchanged.
- **Added `size` prop** (`default` → `max-w-4xl`; `wide` → `max-w-7xl`). Default value preserves current behavior. The planned `fullscreen` variant was dropped — YAGNI for this pass.
- **Shipped as commit `fde6cfa`**.

### Phases 4, 5, 6 complete — carousel modal is live

- **New `<CarouselCardPicker>`** (`src/components/carousel-card-picker.tsx`) — hero preview at ~520px wide (the 1080px native card scaled via CSS transform), plus a row of four circular color swatches. Click a swatch and the mockup re-renders with the selected theme; caption below shows the active theme label + dimensions.
- **New `<CarouselBrowserFrame>`** (`src/components/carousel-browser-frame.tsx`) — wraps a hosted-page mockup in simulated Mac-style browser chrome (traffic lights + tab with favicon + locked URL bar with 🔒 icon). Chrome is `position: sticky` so it stays pinned while the hosted page scrolls inside the modal. Caption below the frame: "Embedded on your domain via SweatReceipts" — doubles as an explainer for the hosted-asset retention story.
- **`carouselModalContent` rewritten** in `src/app/page.tsx` — moved from module-scoped `const` into the `Home` component so each entry can hold its own React hooks. Index 0/1 use `<CarouselCardPicker>` with `TransformationCard` / `QuoteCard` and their theme arrays; index 2/3 use `<CarouselBrowserFrame>` wrapping `CaseStudyPage` / `WallOfLovePage` with the real fixtures. `<MockupModal>` invocation now dispatches `size="wide"` for indices 2/3, `size="default"` for 0/1.
- **`sage-glass.css` moved to root layout** (`src/app/layout.tsx`). Previously loaded only on `/mockups` — now global so the mockup components can render inside the carousel modal on `/`. Import removed from `/mockups/layout.tsx` to avoid double-load. All `sg-*` class prefixes mean no collision with landing-page styles.
- **Verified in preview** (desktop): all four modals open with the real mockups; swatch clicks swap theme + update the mockup's `--sg-gradient-start` custom property + caption label; browser-frame modals show the simulated chrome + full URL ("riverastrength.com/success/jess-m") + hosted page H1 ("From postpartum to personal best..."). `/mockups/*` routes still render 200 after the CSS import move.
- **Desktop behavior:** default modal max-w-4xl (896px) for cards, wide max-w-7xl (1280px) for browser frames.
- **Production build clean.** TypeScript clean.

### What this unblocks

The carousel modal now **does its job** — the differentiator-quality mockups are the reveal when a visitor clicks a tile, not a bigger bullet card. The browser-frame pattern visually explains the hosted-asset retention story (URL bar reads `riverastrength.com/...`) without needing any explainer copy.

### Parallel track: AI photography

The `.sg-photo-placeholder` gray boxes are still placeholders across the modals. Lance will run Nano Banana Pro iterations to produce 2–3 real-looking before/after pairs for Jess M. (and possibly an action shot + roster faces). Once available, they drop into the mockup components and the modals immediately upgrade — no further code changes needed.

### Active TODOs (consolidated)

_This is the current running list, audited against everything above. Items marked **DONE** elsewhere in the log have been pruned from stale "Still outstanding" blocks in older entries._

_(AI-photos TODO that lived here has been closed — see 2026-04-22 entry.)_

### Deferred (future-session conversations, not near-term actions)

- **Template-filling system scoping.** How hard is it to build a system that fills gaps into case study / wall of love templates at coach scale? What's the complexity budget?
- **Editing model scoping.** Who edits what? Coach-only? Client-editable portions? Where's the line? Lance flagged scope-creep concerns — stress-test against SLC standard before building.

### Known tool-side quirks (not product issues)

- Screenshot tool times out on the carousel modal at desktop size (backdrop-blur heavy content). DOM-level verification used instead throughout this session.

## 2026-04-19 (evening)

- **Blocker section rewritten for parallel voice + tighter crystallization.** Headlines now chorus: "Asking is awkward." / "It takes forever." / "The best moments vanish." Bodies tightened, with Blocker 3's closer now explicitly paying off the "more clients" promise ("invisible to every prospect who'd sign up if they saw them").
- **Solutions 2 and 3 rewritten to stop naming assets prematurely.** Solution 2 now starts after the form arrives ("Their words come in. AI extracts the quotes worth sharing...") — no overlap with Solution 1. Solution 3 pivots from "what gets made" to "nothing slips away," with a deliberate callback to Section 3's pain inventory ("Not lost in a camera roll. Not buried in a Voxer thread. Not forgotten by Friday.").
- **Step 1 of "Less time in Canva" rewritten to lead with the magic-link flow.** Was "Enter your client's transformation" — contradicted Solution 1's "A link asks for you." Now reads "Send the link. Add the receipts." ("receipts" = callback to Section 3 framing.) Client provides the story/words; coach adds the body comp, photos, measurements.
- **Minor copy fixes.** "Three things standing..." → "Three things stand..." (finite verb). "What if all three disappeared?" → "What if they all disappeared?"
- **Stale `Still outstanding` items pruned** from the 2026-04-17 evening entry (mid-page CTA, dark carousel treatment, image optimization, GitHub auto-deploys, OG image) — none of those are being pursued or are already shipped.
- **Shipped as commit `a2cc021`** on `main`, pushed for Vercel auto-deploy.
- **Em-dash preference saved to memory** — unspaced (`word—word`), not spaced.

## 2026-04-19

- **Pricing scrubbed across all product docs.** Removed Free/Active/Pro/Agency tier names and locked $15/$79/$149 numbers. Docs now reference a $29–$79/mo working range with pricing model TBD (see [prd.md](prd.md) §8.10.1).
- **GTM doc landed.** Added [`docs/gtm.md`](gtm.md) covering the launch sequence, channel playbook, viral-loop mechanics, and partnership tactics. Aligned to strategy.md §9 milestones (100 paying coaches by Month 6).
- **Asset mockup briefs landed.** Added [`docs/asset-mockup-briefs.md`](asset-mockup-briefs.md) — full shared-context brief for all five MVP assets with Coach Rivera / Jess M. as consistent hypothetical subjects, Sage Glass visual system, and per-asset breakdowns.
- **Transformation Card mockup shipped.** New `/mockups` route tree with four gradient variants (Sage, Butter, Ice, Rose) at native 1080 × 1080. Three adopt the editorial headline treatment; Rose keeps full-size photos with tagline-only header. Live at [`src/app/mockups/card/page.tsx`](../src/app/mockups/card/page.tsx). Route is noindex.
- **Quote Card mockup shipped.** Same four gradient variants at 1080 × 1080. Quote body sits in a white glass panel with a large decorative quote mark hanging over the top-left corner. Live at [`src/app/mockups/quote/page.tsx`](../src/app/mockups/quote/page.tsx).
- **Sage Glass accent system locked.** Coach monogram is graphite (neutral placeholder for future coach logos). Each theme carries one per-theme accent color (emerald / gold / royal blue / berry-rose), used on a single element per card: the "IN HER WORDS" eyebrow on the Transformation Card, and the decorative quote mark on the Quote Card. All other type stays graphite. "lb" standardized across both cards (editorial style).
- **MVP scoped from five assets to four.** Gallery Widget moved to Phase 2 — the aggregate stats (e.g. "14 clients · avg +89 lb") read awkwardly with a single client, and the Wall of Love already covers the hosted-aggregate role in MVP. New MVP set: **Transformation Card** (portable PNG), **Quote Card** (portable PNG), **Case Study Page** (hosted iframe), **Wall of Love** (hosted iframe). PRD, context, asset briefs all updated. Parked gallery mockup at [`docs/deferred-mockups/gallery-widget.tsx.txt`](deferred-mockups/gallery-widget.tsx.txt). Landing-page carousel trimmed from 5 dark-placeholder slides to 4, and the carousel copy for each asset refreshed to describe what's actually on it.

## 2026-04-18

- **"Status Quo" section added** between Receipts and Blockers. Three "Typical Testimonial" images with captions — the visual gut punch that bridges "you have gold" → "you're wasting it". Added new fox-cringe pose to nav flow.
- **Section-specific images generated and wired up.** Replaced duplicated "Typical Testimonial" images in sections 1-3 with purpose-built Pixar-style renders: coaching checklist (hero), empty testimonials phone (why fitness), buried text phone (receipts). All three sections converted to consistent flex layout.
- **Carousel and What's Possible swapped.** Narrative now runs: Status Quo → Blockers → Carousel (product showcase) → What's Possible (scale claim) → How It Works → CTA. Coach sees the asset types before hearing the volume promise.
- **Founder letter added.** Link in the CTA area ("Where we stand on AI in coaching →") opens a modal styled like a personal letter — warm paper texture, Caveat signature, Bricolage title. Letter runs ~380 words and addresses the AI-in-coaching question honestly. Includes a Pixar-style fox-and-founder image below the signature.
- **Mobile bottom sheet for waitlist.** Mobile CTA no longer scrolls to the bottom — opens a slide-up sheet with the full waitlist form.
- **Section padding tightened ~33%.** Tighter vertical rhythm across all sections.
- **Product name introduced in carousel heading.** "The testimonial, reimagined by SweatReceipts."
- **OG image and meta tags wired up** for social sharing across iMessage, LinkedIn, Twitter/X, Slack.

## 2026-04-17 (evening)

- **All 7 impeccable design skills completed** (colorize, animate, adapt, page-cro, critique, delight, polish). Each run as recommend-then-approve — no changes without explicit sign-off.
- **Mesh gradient cleanup.** Reduced from 7 colors (rainbow cycling) to 3 (blue, green, gold) in a repeating pattern: blue → green → gold → blue → green → gold → blue. Purple mesh removed. Fox nav bubble colors updated to match.
- **Resolution card color differentiation.** Three resolution cards now have distinct colors: sage green (link), amber (speed), coral (action) — borders, icons, and titles.
- **Inline stat coloring added then pulled back.** Initially colored all stats coral; critique flagged stat overload. Removed coral from hero and Why Fitness stats, then from blocker stats. Only the blockquote green/red contrast pair remains colored.
- **Waitlist success state polished.** Copy changed to "Spot saved. We'll be in touch soon." Added a subtle coral glow pulse animation on the success div.
- **Accessibility fixes.** Carousel dot touch targets increased from 10px to 44px (with cursor-pointer). Nav mobile CTA got whitespace-nowrap to prevent text wrapping. Three JSX whitespace bugs fixed.
- **Favicon added.** Fox face cropped from logo → favicon.ico (32×32), apple-touch-icon.png (180×180), icon-192.png. Scaffold SVGs deleted from public/.
- **Page CRO and critique assessments delivered.** Heuristic score: 26/40. Key findings documented for future work.

## 2026-04-17

- **Page narrative restructured.** Section order is now: Hero (stats) → Why Fitness → Receipts → Blockers → What's Possible → Carousel → How It Works + CTA. Blockers and What's Possible were swapped so pain follows the "camera roll" gut punch, then possibility feels like the resolution.
- **Fox mascot fully integrated.** 7 unique poses (overwhelmed, determined, proud, excited, frustrated, confident, welcoming). Fox lives in a curved tab dropping from the sticky nav, changes pose and speech bubble per section as you scroll. CTA fox stays on-page near the form.
- **Real testimonial images replacing placeholders.** Three "Typical Testimonial" cards (website review, Canva template, text message screenshot) with red corner banners and captions. These contrast with the reimagined carousel cards.
- **Supporting imagery added.** Cards fan (One Transformation section), lock and key flanking "What if all three disappeared?", fox-whisper next to the callout blockquote.
- **Apple TV gradient mesh backgrounds** on every section. Color flow: blue → green → gold → purple → blue → green → gold.
- **Section-by-section copy edits.** Hero reworked ("gladly give"), Why Fitness bolding refined, Receipts intro changed, blockers/resolutions rewritten, CTA sharpened. Em dashes reduced from 15 to 2.
- **Carousel fixed.** Free scroll (no snap), proportional dot tracking, click-to-scroll, active card indicator.
- **Scroll-driven blocker/resolution fades** with rAF-throttled direct DOM mutation.
- **How It Works + CTA merged** into one seamless gold section.
- Live on Vercel production via CLI deploys. GitHub auto-deploys not yet connected.

## 2026-04-16 (late evening)

- **Major section restructure + copy overhaul.** Stats section promoted to hero (light bg, full-width H1, no form). Old hero merged with Material is Gold into "You've got the receipts" section. Redundant 5-asset grid removed (carousel covers it).
- **Section-by-section copy edits with Lance.** Reworked every section's heading and body copy for clarity, coaching-native language, and reduced redundancy. Key changes:
  - Hero: "83% of happy clients would gladly give a testimonial. Only 29% are ever asked."
  - Why Fitness: kept, strengthened bolding on phrases not numbers
  - Receipts: "This isn't a five-star rating on a product page" setup, removed SweatReceipts pitch (covered below)
  - What's Possible: "That client win you celebrated last week?"
  - Blockers: "Not the way you should", resolutions rewritten ("Nothing gets lost. Everything gets used.")
  - How It Works: "Less time in Canva. More time with clients."
  - CTA: "Stop losing clients to coaches who show their work. Start showing yours."
- **Apple TV gradient mesh backgrounds** on every light section (blue, green, gold, teal, blue, fresh, warm). Intensity tuned with Lance — softer version saved (L 83-89%, C 0.05-0.09).
- **Scroll-driven blocker/resolution fades.** Blockers fade out progressively as you scroll; resolutions fade in. Direct DOM mutation with rAF throttling, no React re-renders on scroll.
- **Nav: inline email form** on desktop, scroll-to-CTA on mobile.
- **Carousel heading:** "The testimonial, reimagined." Uniform square cards.
- **Callout blockquote:** amber background with green (34-40%) and red (10-20%) stat colors.
- **"Typical Testimonial" corner banners** on first three mockup placeholders.
- **Bullet list hover highlight** matches section mesh color (gold).
- **Glass mockup glow wrappers removed** — glass blurs the section mesh naturally.
- **Code cleanup** via 3-agent review: wipe-section rAF throttling, carousel cached getComputedStyle, modal redundant scroll lock removed, `font-display` token used everywhere.
- **Typeset + layout skill passes:** heading leading tightened (1.12), tracking-tight, body text hierarchy (text-lg vs text-base), 4-tier section padding rhythm.
- **CTA section switched to light background.** Only carousel stays dark.
- Deployed to Vercel production via CLI.

### Next up

- Run remaining impeccable skills: `colorize`, `animate`, `adapt`, `page-cro`, `critique`, `delight`, `polish`
- **Imagery is the top priority.** Replace placeholder mockups with real/generated images. Add strategic placeholder images throughout sections. This is the single highest-impact thing left.
- Connect GitHub auto-deploys to Vercel (currently CLI-only)

## 2026-04-16 (evening)

- **Visual overhaul of landing page complete.** Major structural and visual improvements across all 9 sections.
- Plan file: `~/.claude/plans/kind-percolating-deer.md`
- **Layout restructured:** Broke single-column monotony. Most sections now 2-column on desktop (text + mockup). Width varies section to section (4xl/5xl/6xl). Blockers/resolutions side by side on desktop.
- **Mockup placeholders throughout:** New `MockupPlaceholder` component with Apple-style frosted glass treatment (backdrop-blur, semi-transparent fill, edge-catch border). Used in 7 of 9 sections showing all 5 asset types.
- **Carousel enhanced:** 5 cards (added Gallery Widget), click-to-expand via `<dialog>` modal (`MockupModal` component).
- **How It Works upgraded:** SVG step icons in coral circles with number badges, dashed connecting line.
- **Final CTA:** Flanking faded mockups on desktop, coral radial glow, accent line.
- **Decorative polish:** Coral radial glows on dark sections, gradient accent lines, gradient footer border.
- **Em dashes cleaned:** 15 → 3. Kept natural pivots, reworked AI-pattern "list-in-dashes" with colons/parentheses/restructuring.
- **Heading treatment:** Coral highlight background on accent phrases (`bg-primary/10`). Size bumped from 2.75rem to 3.25rem max.
- **Typeset pass:** Heading leading tightened (1.25 → 1.12), tracking-tight added, supporting text differentiated (text-base vs text-lg), dark section leading bumped, weight roles normalized.
- **Layout pass:** 4-tier section padding rhythm (112 → 96 → 80 → 64px). Showcase sections breathe more, closing sections tighten toward CTA.
- **Build fix:** Moved Resend client initialization from module scope to request handler — fixes build without env vars.
- **Design brief updated:** `.impeccable.md` anti-reference clarified (generic glassmorphism banned, Apple-style glass permitted on mockups only). New mockup glass treatment spec added under principle #3.

### Still outstanding

| Phase | Skill | Purpose |
|---|---|---|
| — | (images) | Replace placeholder mockups with real/generated asset images — highest-impact next step |
| 2e | `colorize` | Strategic color — accents, section differentiation |
| 2f | `animate` | Polish animations, carousel transitions, hover states, micro-interactions |
| 2g | `adapt` | Responsive pass — test 375px / 768px / 1440px, touch targets |
| 3a | `page-cro` | Conversion optimization — CTA placement, form friction, visual hierarchy |
| 3b | `critique` | UX evaluation with scoring |
| 3c | `delight` | Personality, memorable touches |
| 3d | `polish` | Final pixel-perfect pass |
| 4a-c | SEO + ship | OG image, robots, sitemap, deploy |

## 2026-04-16

- **Landing page v1 built and running.** All 9 sections rendering at localhost:3000.
- Plan file: `~/.claude/plans/cozy-marinating-mountain.md`
- Phase 0 complete: `product-marketing-context` (.agents/product-marketing-context.md), `impeccable teach` (.impeccable.md), `marketing-psychology` persuasion map (.agents/persuasion-map.md)
- Phase 1 complete: `copywriting` → `humanizer` → `copy-editing` passes done, v2 elements from Lance's prior draft incorporated, Lance reviewed and gave section-by-section feedback. Final copy at .agents/landing-page-copy.md (v3).
- Phase 2 partially complete: `shape` design brief done (.agents/design-brief.md), `impeccable craft` built the full page.
- Supabase project created (`wdfgcnrnmrlthmbnkmga`, us-east-1), all keys in .env.local + Vercel.
- Resend wired up for waitlist API route (src/app/api/waitlist/route.ts).
- Fonts: Bricolage Grotesque (display) + Archivo (body). Coral/vermillion OKLCH palette.
- Animations: scroll-triggered reveals, stat counter count-up, wipe effect (blockers dim + resolutions slide in), staggered stat badges.
- "How it works" section split to light; final CTA stays dark. Mobile form stacks vertically.

### Refinement skills still outstanding (Phase 2c-2g, Phase 3)

| Phase | Skill | Purpose |
|---|---|---|
| 2c | `typeset` | Typography pass — font hierarchy, sizing, weight, readability |
| 2d | `layout` | Spacing, visual rhythm, section breathing room |
| 2e | `colorize` | Strategic color — accents, section differentiation |
| 2f | `animate` | Polish the wipe effect, carousel transitions, hover states, micro-interactions |
| 2g | `adapt` | Responsive pass — test 375px / 768px / 1440px, touch targets |
| 3a | `page-cro` | Conversion optimization — CTA placement, form friction, visual hierarchy |
| 3b | `critique` | UX evaluation with scoring |
| 3c | `delight` | Personality, memorable touches |
| 3d | `polish` | Final pixel-perfect pass |

## 2026-04-15 (evening)

- Landing page plan finalized: 15 skills across 19 steps, 5 phases.
- Plan file saved at: `~/.claude/plans/cozy-marinating-mountain.md`
- Key decisions: copy first (then build), data-led narrative arc from testimonials research, no pricing/FAQ/differentiation sections (pre-launch waitlist only), `impeccable teach` for visual identity setup, `shape` for UX planning before build.
- **Next up:** Execute Phase 0 — `product-marketing-context` then `impeccable teach`.

## 2026-04-15 (afternoon)

- Git initialized (`main` branch), initial commit with all scaffold + docs.
- GitHub CLI (`gh`) installed; private repo created at `ljonespwc/sweatreceipts`.
- Vercel CLI linked and first production deploy live.
- GitHub integration on Vercel needs repo access granted — deferred; CLI deploys work fine for now.
- Resend keys (API + webhook secret) added to `.env.local` and Vercel.
- **Next up:** Supabase project setup, then start building.

### Setup status

| Item | Status | Blocking? |
|---|---|---|
| Git + GitHub repo (`ljonespwc/sweatreceipts`, private) | ✅ Done | — |
| Vercel project + production deploy | ✅ Done | — |
| Docs (strategy, PRD, mindset, context, progress) | ✅ Done | — |
| AGENTS.md / CLAUDE.md wired up | ✅ Done | — |
| Env vars on Vercel (OpenAI, Gemini, Resend, Supabase) | ✅ Done | — |
| Supabase project (`wdfgcnrnmrlthmbnkmga`, us-east-1) | ✅ Done | — |
| Auth decision (Clerk vs Supabase Auth) | TBD in PRD | **Soft yes** — affects the first authenticated page |
| Upstash Redis | Placeholder keys | No — caching/rate limiting can come later |
| Satori + Sharp | Not installed | No — install when building card generation |
| Domain (sweatreceipts.com → Vercel) | Not connected | No — cosmetic until launch |
| GitHub ↔ Vercel auto-deploys | Not connected | No — CLI deploys work fine |
| CI/CD, monitoring, testing | Nothing set up | No — no code to test yet |

## 2026-04-15

- Project scaffolded (Next.js 16.2.3 + React 19 + Tailwind 4 + TypeScript).
- Authoritative docs landed in `docs/`: strategy, PRD, testimonials research, mindset, this progress log.
- `AGENTS.md` updated to point new sessions at `docs/README.md` and enforce reading `mindset.md` first.
- `.gitignore` verified: `.env*` already covered; added `.claude/settings.local.json` while keeping `.claude/launch.json` trackable.
- `.claude/launch.json` wired up for `preview_start` (next-dev on :3000).
- **Next up:** `git init` + initial commit, then GitHub + Vercel.
