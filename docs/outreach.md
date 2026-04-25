# PN Outreach Tool

This doc explains the local Precision Nutrition outreach system: the scraper data, enrichment layer, dashboard, daily batch flow, and the parts still intentionally deferred.

Read this first when working on PN directory scraping, homepage enrichment, lead prioritization, outreach batches, or the `/outreach` dashboard.

## What It Is

The outreach tool is a local founder workbench for finding and managing early SweatReceipts alpha / discovery conversations from the public Precision Nutrition coach directory.

It is not a production SaaS feature. It is not an automated email sender yet. It is a local workflow to:

- Review PN-certified coach leads.
- Check whether their websites are live.
- Capture shallow homepage evidence about what they offer.
- Track outreach state.
- Queue daily batches.
- Export CSVs for review or manual sending.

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

# Enrich the next 50 website+email coaches
node scripts/scrapers/pn-directory/enrich-websites.mjs --limit 50

# Re-check already enriched rows from the top of the priority order
node scripts/scrapers/pn-directory/enrich-websites.mjs --limit 50 --refresh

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
http://localhost:3000/outreach
```

It is local-only by default. It loads only in development unless `ENABLE_LOCAL_OUTREACH=true` is set.

The dashboard shows:

- Summary counts for candidates, enriched rows, live sites, queued, sent, replied, skipped.
- Filters for outreach status, cert level, website status, country, state, detected signal, priority, and visible limit.
- Candidate cards with coach identity, email, website, state/country, cert level, status, priority, homepage read, specialties, signals, social links, and booking links.
- Per-coach actions:
  - Save status / priority / notes / skip reason.
  - Quick-mark queued, sent, replied, or skip.
  - Run single-coach website enrichment.
- Batch actions:
  - Enrich next 10.
  - Queue today's 50.
  - Export current filtered list to CSV.

Dashboard implementation:

```text
src/app/outreach/page.tsx
src/app/outreach/actions.ts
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

The dashboard allows manual priority edits. Manual judgment wins.

## Daily Workflow

Suggested workflow:

1. Open `/outreach`.
2. Enrich a small batch, usually 10-50.
3. Filter to `websiteStatus=live`.
4. Review homepage focus, services text, specialties, and links.
5. Mark strong candidates as `queued`.
6. Export CSV.
7. Send manually or via a separate reviewed process.
8. Mark rows `sent`, `replied`, or `skip` as the real outreach progresses.

Do not turn on automated sending until the manual workflow has produced a few good batches.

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
