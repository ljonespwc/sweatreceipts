# PN Outreach Tool

This doc explains the local Precision Nutrition outreach system: the scraper data, enrichment layer, dashboard, daily batch flow, and the parts still intentionally deferred.

Read this first when working on PN directory scraping, homepage enrichment, lead prioritization, outreach batches, or the `/outreach` dashboard.

## What It Is

The outreach tool is a local founder workbench for finding and managing early SweatReceipts alpha / discovery conversations from the public Precision Nutrition coach directory.

It is not a production SaaS feature. It is not an automated email sender yet. It is a local workflow to:

- Review PN-certified coach leads.
- Check whether their websites are live.
- Capture shallow homepage evidence when useful, without making that the main review job.
- Track outreach state.
- Select filtered rows for Gmail draft creation.

## Current State

The full US PN directory scrape exists locally in SQLite:

```text
scripts/scrapers/pn-directory/data/pn-coaches.db
```

That database is gitignored. Do not assume other machines or branches have the same local data unless the scrape has been run there.

Current known scrape shape:

- United States only.
- About 10K unique coaches.
- Nearly all have email.
- About 4.5K have both email and website.
- Canada has not been scraped yet.

Location policy:

- Use `scrape_state` / `scrape_country` through the `clean_coaches` view.
- Ignore parsed `city`, `state`, and address-ish fields from the raw scrape.
- Many PN coach cards contain full street addresses; those are not useful for this workflow.

## Database Shape

The raw scraper creates:

- `coaches` — raw public PN directory coach records.
- `scrape_log` — scrape progress by country/state/page.

The outreach setup adds:

- `coach_enrichment` — one row per coach with website/homepage findings.
- `outreach_state` — one row per coach with status, priority, notes, skip reason, and batch/contact fields.
- `gmail_outreach` — one row per coach once a Gmail draft is created, storing the Gmail draft/thread IDs and sent/replied sync timestamps.
- `clean_coaches` — a simplified view that hides messy city/address fields.
- `outreach_candidates` — a deduped-by-email view joined to enrichment and outreach state.

Key `coach_enrichment` fields:

- `website_status`: `live`, `dead`, `timeout`, `parked`, or `invalid`.
- `http_status`
- `final_url`
- `page_title`
- `meta_description`
- `hero_text`
- `services_text`
- `homepage_focus`
- `detected_signals`
- `social_links`
- `booking_links`
- `checked_at`
- `error`

Key `outreach_state` fields:

- `priority`
- `priority_reason`
- `status`: `new`, `queued`, `sent`, `replied`, or `skip`.
- `batch_date`
- `last_contacted_at`
- `notes`
- `skip_reason`

Key `gmail_outreach` fields:

- `draft_id`
- `thread_id`
- `to_email`
- `template_key`
- `subject`
- `body`
- `draft_created_at`
- `sent_at`
- `replied_at`
- `last_synced_at`

## Scripts

The scripts live here:

```text
scripts/scrapers/pn-directory/
```

Important commands:

```bash
# Scrape all US states into the local DB
node scripts/scrapers/pn-directory/scrape.mjs

# Add or refresh outreach tables/views
node scripts/scrapers/pn-directory/setup-outreach.mjs

# Enrich the next 100 website+email coaches
node scripts/scrapers/pn-directory/enrich-websites.mjs --limit 100

# Re-check already enriched rows from the top of the priority order
node scripts/scrapers/pn-directory/enrich-websites.mjs --limit 100 --refresh

# Queue a daily CSV batch
node scripts/scrapers/pn-directory/daily-batch.mjs --limit 50
```

The dashboard now uses shared Next-side enrichment logic in:

```text
src/lib/pn-outreach/
```

If script and dashboard behavior drift, prefer making the shared helper clearer rather than adding clever abstraction.

## Dashboard

Local dashboard route:

```text
http://127.0.0.1:3000/outreach?limit=100
```

It is local-only by default. It loads only in development unless `ENABLE_LOCAL_OUTREACH=true` is set.

For Gmail drafting/sending sessions, run the dashboard in production mode locally instead of `next dev`:

```bash
npm run build
ENABLE_LOCAL_OUTREACH=true npm run start
```

Use `127.0.0.1`, not `localhost`, in the in-app browser. This avoided the fragile Next dev renderer / stuck browser spinner behavior seen during Gmail draft and send actions.

The dashboard shows:

- Summary counts for shown candidates, unchecked websites, live sites, and failed/dead sites.
- Filters for outreach status, cert level, website status, state, and visible limit.
- Candidate rows with coach identity, email, cert level, location, website status, and outreach status.
- Per-coach actions:
  - None in the normal scan flow.
- Batch actions:
  - Enrich next 100.
  - Connect Gmail locally.
  - Create today's 60 drafts from the next `New + Live` coaches, split evenly across the four email versions.
  - Send the next 15 existing Gmail drafts after Lance confirms the action.
  - Sync tracked Gmail threads after Lance confirms the action.

Dashboard implementation:

```text
src/app/outreach/page.tsx
src/app/outreach/actions.ts
src/app/outreach/gmail-actions.ts
src/app/outreach/gmail/create-drafts/route.ts
src/app/outreach/gmail/send-next/route.ts
src/app/outreach/gmail/sync/route.ts
src/app/outreach/export/route.ts
src/lib/pn-outreach/db.ts
src/lib/pn-outreach/enrichment.ts
```

## Enrichment Rules

Enrichment is deliberately shallow:

- Fetch only the homepage URL from the PN directory.
- Follow redirects.
- Store final URL, HTTP status, title, meta description, and small text excerpts.
- Detect simple keyword signals.
- Extract useful social and booking links.
- Do not crawl full sites.
- Do not scrape Instagram timelines or social activity.
- Do not infer sensitive or high-impact traits.

Detected signals are intentionally simple:

- `online_coaching`
- `nutrition`
- `strength`
- `weight_loss`
- `body_recomp`
- `transformation`
- `booking`

This is meant to support human review, not replace it.

## Priority Logic

Priority is a transparent score, not a decision engine.

Current scoring favors:

- Level 2 and ProCoach certifications.
- Live websites.
- Booking links.
- Social links.
- Signals for online coaching, strength, body recomposition, and transformation/results.
- Personal-looking email addresses.

The dashboard no longer asks Lance to tune priority during normal review. Priority can still exist in the data as a sorting aid, but the working decision is to filter the list, select the rows that should eventually get drafts, and keep moving.

## Daily Workflow

Suggested workflow:

1. Open `/outreach`.
2. Enrich the next 100 unchecked website+email coaches.
3. Use the website filter to separate `Unchecked`, `Live`, and `Dead/Failed`.
4. Scan the center list for coach name, email, certification, location, website, and status.
5. Click `Create today's 60 drafts` to create up to 60 drafts from the next `New + Live` coaches. This assigns 15 drafts to each of the four email versions.
6. Click `Send next 15 drafts` when ready to send from Gmail. The browser confirmation is required because this actually sends email.
7. Repeat `Send next 15 drafts` through the day if sending the full daily batch.
8. Click `Sync Gmail` later to update tracked `Sent` and `Replied` statuses.

The selected-row manual draft controls were removed from the visible dashboard after adding the daily batch workflow.

## Manual Gmail Outreach Notes

For early validation outreach, personal Gmail is fine. The goal is a real founder-to-coach conversation, not a campaign.

Reasonable volume:

- Start with 10-15 emails on day one.
- Move to 20-30/day if delivery looks normal.
- Treat 40-50/day as the upper end for hand-reviewed outreach.

Keep it safe:

- Send individually, not as BCC batches.
- Personalize the first 1-2 lines.
- Avoid links in the first email when possible.
- Do not attach files in the first touch.
- Keep the ask conversational and specific.
- Slow down if bounces, delivery warnings, or spam signals appear.
- Mark `sent` or `replied` manually in the dashboard after the real action happens.

## Gmail Drafts

The outreach dashboard can create Gmail drafts directly from selected rows. It does not send email.

Local env vars:

```text
GOOGLE_GMAIL_CLIENT_ID=
GOOGLE_GMAIL_CLIENT_SECRET=
GOOGLE_GMAIL_REDIRECT_URI=http://localhost:3000/outreach/gmail/callback
```

Add this authorized redirect URI to the Google OAuth client:

```text
http://localhost:3000/outreach/gmail/callback
```

The token is stored locally in this gitignored file:

```text
scripts/scrapers/pn-directory/data/gmail-token.json
```

Use the `Connect Gmail` button once. From there:

- `Create today's 60 drafts` creates up to 60 drafts from the next eligible `New + Live` coaches. It cycles through the four template versions so each version gets 15 drafts in a full batch.
- `Send next 15 drafts` sends existing Gmail drafts from Lance's Gmail account after a browser confirmation. This is the only dashboard action that transmits email. The button disables when no unsent tracked drafts are waiting.
- `Sync Gmail` reads tracked threads and updates local `Sent` / `Replied` state.

Draft creation stores Gmail tracking IDs in `gmail_outreach`, including the Gmail `draft_id`, `thread_id`, selected `template_key`, and the exact `subject` / `body` snapshot used. Sending and sync update local `sent_at` / `replied_at` timestamps. The dashboard then shows `Drafted`, `Sent`, or `Replied` in the row status.

Outreach email versions live in:

```text
src/lib/pn-outreach/email-templates.ts
```

Current versions:

- `founder_research` — transparent founder note.
- `free_asset` — leads with the done-for-you marketing piece.
- `unused_proof` — points at underused client proof.
- `coach_process` — research-forward, asks about how good coaches collect/share results.

The Gmail OAuth scopes are intentionally narrow:

- `gmail.compose` to create drafts.
- `gmail.readonly` to read tracked threads for sent/replied status.

If the token was created before `gmail.readonly` was added, reconnect Gmail so the consent screen grants the updated scope.

## Resend Status

Resend is already configured for the waitlist, but the outreach dashboard does not send email.

That is intentional.

Future Resend work should add:

- Draft generation or template selection.
- A preview/review screen.
- Action-time confirmation before sending.
- Send logging in SQLite.
- Reply/status reconciliation only if clearly needed.

Sending outreach emails is representational communication to third parties. Do not send from the tool without explicit user confirmation at action time.

## Known Gotchas

- The local SQLite DB is ignored by git.
- `scripts/scrapers/**/data/` is ignored, including batch CSV exports.
- The PN directory has messy location strings. Use state/country only.
- Many websites are stale, expired, or Facebook pages.
- Enrichment requires network access.
- Next builds may need network access for Google Fonts.
- `/outreach` should not become a production customer-facing feature without an explicit security/auth decision.

## Next Likely Additions

Good next additions, in order:

1. Scrape Canada into the same DB.
2. Run enrichment across the `email + website` subset.
3. Improve dashboard copy density after using it for a few real batches.
4. Add a reviewed email-draft flow.
5. Add Resend sending only after manual review feels too slow and the confirmation flow is designed.

Avoid for now:

- Full-site crawling.
- Social media activity scraping.
- Automatic sending.
- Complex CRM abstractions.
- Anything that turns this into a second product.
