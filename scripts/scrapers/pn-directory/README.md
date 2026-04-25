# PN coach directory scraper

Pulls every Precision Nutrition certified coach out of [the public directory](https://www.precisionnutrition.com/certified-coach-directory) into a local SQLite database so you can build a targeted outreach shortlist.

Public data only. Names, cert levels, business names, cities, websites, and emails — all fields the coaches themselves opted to display on the directory. No auth, no rate-limit hammering.

## Usage

```bash
# All US states (default) — takes a few minutes, ~8-12k rows expected
node scripts/scrapers/pn-directory/scrape.mjs

# One state
node scripts/scrapers/pn-directory/scrape.mjs --state CA
node scripts/scrapers/pn-directory/scrape.mjs --state "New York"

# One country (non-US)
node scripts/scrapers/pn-directory/scrape.mjs --country Canada

# Resume — skip (state, page) tuples already in scrape_log
node scripts/scrapers/pn-directory/scrape.mjs --resume
```

Output: `scripts/scrapers/pn-directory/data/pn-coaches.db` (gitignored).

## Outreach workflow

The scraper stores the raw PN directory data. The outreach scripts add a clean
working layer without deleting the raw scrape.

```bash
# Add enrichment/outreach tables + clean views
node scripts/scrapers/pn-directory/setup-outreach.mjs

# Check a small number of websites first
node scripts/scrapers/pn-directory/enrich-websites.mjs --limit 50

# Export today's reviewable outreach batch
node scripts/scrapers/pn-directory/daily-batch.mjs --limit 50
```

`setup-outreach.mjs` adds:

- `coach_enrichment` — homepage status, title/meta, hero/services text,
  simple keyword signals, social links, booking links.
- `outreach_state` — priority, status, batch date, contact notes.
- `clean_coaches` — raw coach data without messy city/address fields.
- `outreach_candidates` — one row per email, joined to enrichment + outreach
  state.

The enrichment script only checks the homepage. It does not crawl full sites or
send email. The daily batch script marks selected rows as `queued` and writes a
CSV to `scripts/scrapers/pn-directory/data/batches/`.

## Schema

```sql
coaches (
  id, name, cert_level, specialties, business_name,
  scrape_state, scrape_country,  -- reliable: set by the scraper
  location_raw,                  -- exact string from the card
  city, state, country,          -- best-effort parse, may be garbage
  website, email, directory_data_id,
  scraped_at
)

scrape_log (country, state, page, total_results, rows_on_page, scraped_at)
```

`scrape_state` is the source of truth for "which state's page did this coach come from" — always clean. `city`/`state`/`country` are parsed from the coach-entered location string and will occasionally be garbage because coaches sometimes paste full street addresses in. Use `location_raw` to see the original.

## Filtering shortlists

```bash
sqlite3 scripts/scrapers/pn-directory/data/pn-coaches.db
```

```sql
-- Level 2 coaches in the US with an email and a website
SELECT name, business_name, scrape_state, website, email
FROM coaches
WHERE scrape_country = 'United States'
  AND cert_level = 'Level 2'
  AND email IS NOT NULL
  AND website IS NOT NULL;

-- Online coaches with strength-training focus
SELECT name, scrape_state, email, specialties
FROM coaches
WHERE scrape_country = 'United States'
  AND (LOWER(specialties) LIKE '%online%'
       OR LOWER(specialties) LIKE '%strength%')
  AND email IS NOT NULL;

-- CSV export for mail merge
.mode csv
.headers on
.output /tmp/pn-shortlist.csv
SELECT name, business_name, scrape_state, city, website, email, specialties
FROM coaches
WHERE cert_level IN ('Level 1 NC', 'Level 2')
  AND email IS NOT NULL;
.output stdout
```

## How the email decoding works

The directory wraps emails in Cloudflare's email-obfuscation markup:

```html
<a href="/cdn-cgi/l/email-protection#71101c10..."><span class="__cf_email__" data-cfemail="2e4f434f5...">[email protected]</span></a>
```

Cloudflare's client-side JS rewrites those into plain `mailto:` links after page load. The scraper skips the JS entirely by decoding the `data-cfemail` hex directly: first byte is the XOR key, the rest XORs back to ASCII.

## Rate limiting

Default concurrency is 8 parallel requests with 0–200ms random jitter between pages. The directory is a WordPress site behind Cloudflare; it doesn't blink at this. If you see HTTP 429 or timeouts, drop `CONCURRENCY` at the top of `scrape.mjs` to 4 or 2.

## Re-scraping

Upsert uses `(name, scrape_state, scrape_country)` as the conflict key. Running the scraper again will refresh `cert_level`, `specialties`, `business_name`, `location_raw`, `website`, `email`, and `scraped_at` for existing rows. `website` and `email` are preserved if the new row doesn't have them (via `COALESCE`) so partial re-scrapes can't null out data you already captured.
