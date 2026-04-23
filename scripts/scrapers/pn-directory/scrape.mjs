#!/usr/bin/env node
/* ============================================
   PN COACH DIRECTORY SCRAPER
   --------------------------------------------
   Walks https://www.precisionnutrition.com/certified-coach-directory
   paginated by state, scrapes every coach card, decodes
   Cloudflare-obfuscated emails, and upserts rows into a SQLite
   database at ./data/pn-coaches.db.

   Usage:
     node scrape.mjs                 # all US states
     node scrape.mjs --state CA      # one state
     node scrape.mjs --country CA    # one country (ISO or name)
     node scrape.mjs --resume        # skip (state,page) already scraped

   Respectful: 8 concurrent requests with 200ms jitter between
   pages. The directory is public and rate-limit-tolerant; don't
   crank this higher without a reason.
   ============================================ */

import Database from "better-sqlite3";
import { mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH = join(__dirname, "data", "pn-coaches.db");

// US states — two-letter → full name, matching the directory's `province` query param
const US_STATES = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California",
  CO: "Colorado", CT: "Connecticut", DE: "Delaware", FL: "Florida", GA: "Georgia",
  HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa",
  KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland",
  MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri",
  MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey",
  NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio",
  OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina",
  SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont",
  VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
  DC: "District of Columbia",
};

const CONCURRENCY = 8;
const BASE_URL = "https://www.precisionnutrition.com/certified-coach-directory";
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125 Safari/537.36";

// ---------- CLI args ----------
const args = process.argv.slice(2);
function argVal(flag) {
  const i = args.indexOf(flag);
  return i >= 0 ? args[i + 1] : null;
}
const only_state = argVal("--state"); // two-letter OR full name
const only_country = argVal("--country") || "United States";
const resume = args.includes("--resume");

// ---------- DB ----------
await mkdir(dirname(DB_PATH), { recursive: true });
const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");
db.exec(`
  CREATE TABLE IF NOT EXISTS coaches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    cert_level TEXT,
    specialties TEXT,
    business_name TEXT,
    -- scrape_state / scrape_country = what state/country we were on when
    -- we scraped the coach. Coaches sometimes type garbage into their
    -- location field; scrape_state is always clean and reliable.
    scrape_state TEXT NOT NULL,
    scrape_country TEXT NOT NULL,
    -- location_raw = full unparsed location string from the coach card.
    -- Useful for spotting data-quality issues.
    location_raw TEXT,
    city TEXT,
    state TEXT,
    country TEXT,
    website TEXT,
    email TEXT,
    directory_data_id TEXT,
    scraped_at TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE(name, scrape_state, scrape_country)
  );
  CREATE INDEX IF NOT EXISTS idx_coaches_scrape_state ON coaches(scrape_state);
  CREATE INDEX IF NOT EXISTS idx_coaches_state ON coaches(state);
  CREATE INDEX IF NOT EXISTS idx_coaches_cert ON coaches(cert_level);
  CREATE INDEX IF NOT EXISTS idx_coaches_email ON coaches(email) WHERE email IS NOT NULL;
  CREATE INDEX IF NOT EXISTS idx_coaches_website ON coaches(website) WHERE website IS NOT NULL;

  CREATE TABLE IF NOT EXISTS scrape_log (
    country TEXT NOT NULL,
    state TEXT NOT NULL,
    page INTEGER NOT NULL,
    total_results INTEGER,
    rows_on_page INTEGER,
    scraped_at TEXT NOT NULL DEFAULT (datetime('now')),
    PRIMARY KEY (country, state, page)
  );
`);

const upsertCoach = db.prepare(`
  INSERT INTO coaches
    (name, cert_level, specialties, business_name,
     scrape_state, scrape_country, location_raw,
     city, state, country, website, email, directory_data_id, scraped_at)
  VALUES
    (@name, @cert_level, @specialties, @business_name,
     @scrape_state, @scrape_country, @location_raw,
     @city, @state, @country, @website, @email, @directory_data_id, datetime('now'))
  ON CONFLICT(name, scrape_state, scrape_country) DO UPDATE SET
    cert_level       = excluded.cert_level,
    specialties      = excluded.specialties,
    business_name    = excluded.business_name,
    location_raw     = excluded.location_raw,
    city             = excluded.city,
    state            = excluded.state,
    country          = excluded.country,
    website          = COALESCE(excluded.website, coaches.website),
    email            = COALESCE(excluded.email, coaches.email),
    directory_data_id= excluded.directory_data_id,
    scraped_at       = datetime('now');
`);

const logPage = db.prepare(`
  INSERT OR REPLACE INTO scrape_log
    (country, state, page, total_results, rows_on_page, scraped_at)
  VALUES (?, ?, ?, ?, ?, datetime('now'));
`);

const isPageDone = db.prepare(
  `SELECT 1 FROM scrape_log WHERE country=? AND state=? AND page=?;`,
);

// ---------- Cloudflare email decode ----------
// data-cfemail is hex; first byte is XOR key, rest decodes to ASCII.
function decodeCfEmail(hex) {
  if (!hex) return null;
  const r = parseInt(hex.slice(0, 2), 16);
  let out = "";
  for (let i = 2; i < hex.length; i += 2) {
    out += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16) ^ r);
  }
  return out;
}

// ---------- Parser ----------
function parseCards(html, { country, state }) {
  // Each coach card: <div class="pn-fpd__1 is-l1" data-id="0"> ... </div>
  const cards = [];
  const re = /<div class="pn-fpd__1[^"]*"[^>]*data-id="(\d+)"[^>]*>([\s\S]*?)<\/div>\s*(?=<div class="pn-fpd__1|<\/div>\s*<nav|<\/div>\s*<div class="pn-in|$)/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    const dataId = m[1];
    const block = m[2];

    const name = (block.match(/<h5 class="pn-fpd__1__name">([^<]+)</) || [])[1]?.trim() ?? null;
    const cert_level = (block.match(/class="pn-fpd__1__tag"[^>]*>([^<]+)</) || [])[1]?.trim() ?? null;
    const specialties = (block.match(/<h6 class="pn-fpd__1__spec">([\s\S]*?)<\/h6>/) || [])[1]
      ?.replace(/\s+/g, " ")
      .trim() ?? null;

    const fieldBlock = (label) => {
      const re = new RegExp(
        `<span class="pn-fpd__1__label">${label}:<\\/span>([\\s\\S]*?)(?:<\\/p>|<span class="pn-fpd__1__inline"|<span class="pn-fpd__1__label")`,
        "i",
      );
      return (block.match(re) || [])[1] ?? null;
    };

    const business_name = fieldBlock("Business Name")?.replace(/<[^>]+>/g, "").trim() || null;
    const locationHtml = fieldBlock("Location");
    const locationText = locationHtml?.replace(/<[^>]+>/g, "").trim() || null;
    let city = null, stateName = state, countryName = country;
    if (locationText) {
      // "San Francisco, CALIFORNIA, United States"
      const parts = locationText.split(",").map((s) => s.trim()).filter(Boolean);
      if (parts.length >= 3) {
        city = parts[0];
        stateName = parts[1];
        countryName = parts[parts.length - 1];
      } else if (parts.length === 2) {
        city = parts[0];
        countryName = parts[1];
      } else if (parts.length === 1) {
        countryName = parts[0];
      }
    }

    const websiteHtml = fieldBlock("Website");
    const websiteHref = websiteHtml?.match(/href="([^"]+)"/)?.[1] ?? null;

    const emailHtml = fieldBlock("Email");
    const cfHex = emailHtml?.match(/data-cfemail="([a-f0-9]+)"/)?.[1] ?? null;
    const plainMailto = emailHtml?.match(/href="mailto:([^"]+)"/)?.[1] ?? null;
    const email = plainMailto || decodeCfEmail(cfHex);

    cards.push({
      name,
      cert_level,
      specialties,
      business_name,
      scrape_state: state,
      scrape_country: country,
      location_raw: locationText,
      city,
      state: stateName,
      country: countryName,
      website: websiteHref,
      email,
      directory_data_id: dataId,
    });
  }
  return cards;
}

function parseTotalResults(html) {
  const m = html.match(/(\d+)\s*[–-]\s*(\d+)\s+of\s+(\d+)\s+results/i);
  if (!m) return null;
  return { from: +m[1], to: +m[2], total: +m[3] };
}

// ---------- Fetcher ----------
async function fetchPage(country, state, page, retries = 3) {
  const url = `${BASE_URL}?tab=country&country=${encodeURIComponent(country)}&province=${encodeURIComponent(state)}&pg=${page}`;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": UA, "Accept": "text/html" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (err) {
      if (attempt === retries) throw err;
      await new Promise((r) => setTimeout(r, 500 * attempt));
    }
  }
  throw new Error("unreachable");
}

// ---------- Worker pool ----------
async function runPool(tasks, workerFn, concurrency = CONCURRENCY) {
  const queue = [...tasks];
  const results = [];
  const workers = Array.from({ length: concurrency }, async () => {
    while (queue.length) {
      const task = queue.shift();
      if (!task) break;
      try {
        results.push(await workerFn(task));
      } catch (err) {
        results.push({ error: err.message, task });
      }
      await new Promise((r) => setTimeout(r, Math.random() * 200)); // jitter
    }
  });
  await Promise.all(workers);
  return results;
}

// ---------- Main ----------
async function scrapeState(country, stateName) {
  console.log(`\n[${stateName}] starting…`);

  // Page 1 — fetch synchronously to discover total count.
  if (!resume || !isPageDone.get(country, stateName, 1)) {
    const html1 = await fetchPage(country, stateName, 1);
    const cards1 = parseCards(html1, { country, state: stateName });
    const totals1 = parseTotalResults(html1);
    const tx = db.transaction(() => {
      for (const c of cards1) if (c.name) upsertCoach.run(c);
      logPage.run(country, stateName, 1, totals1?.total ?? null, cards1.length);
    });
    tx();
    if (!totals1 || totals1.total === 0) {
      console.log(`[${stateName}] no results`);
      return { state: stateName, total: 0 };
    }
    const pageSize = cards1.length || 20;
    const totalPages = Math.ceil(totals1.total / pageSize);
    console.log(`[${stateName}] ${totals1.total} total · ${totalPages} pages · got page 1 (${cards1.length})`);

    // Remaining pages in parallel
    const pages = [];
    for (let p = 2; p <= totalPages; p++) {
      if (resume && isPageDone.get(country, stateName, p)) continue;
      pages.push(p);
    }
    if (pages.length) {
      await runPool(pages, async (p) => {
        const html = await fetchPage(country, stateName, p);
        const cards = parseCards(html, { country, state: stateName });
        const tx = db.transaction(() => {
          for (const c of cards) if (c.name) upsertCoach.run(c);
          logPage.run(country, stateName, p, totals1.total, cards.length);
        });
        tx();
        process.stdout.write(`  p${p}(${cards.length}) `);
      });
    }
    console.log(`\n[${stateName}] done — ${totals1.total} coaches`);
    return { state: stateName, total: totals1.total };
  } else {
    console.log(`[${stateName}] already scraped (use without --resume to re-run)`);
    return { state: stateName, total: 0, skipped: true };
  }
}

async function main() {
  const country = only_country;
  let states;
  if (only_state) {
    const full = US_STATES[only_state.toUpperCase()] ?? only_state;
    states = [full];
  } else if (country === "United States" || country === "US") {
    states = Object.values(US_STATES);
  } else {
    // Single-province countries — the directory uses the country name as province too
    states = [country];
  }

  const started = Date.now();
  for (const state of states) {
    await scrapeState(country, state);
  }
  const elapsed = ((Date.now() - started) / 1000).toFixed(1);

  const stats = db.prepare(`
    SELECT
      COUNT(*) AS total,
      SUM(CASE WHEN email IS NOT NULL THEN 1 ELSE 0 END) AS with_email,
      SUM(CASE WHEN website IS NOT NULL THEN 1 ELSE 0 END) AS with_website,
      SUM(CASE WHEN email IS NOT NULL AND website IS NOT NULL THEN 1 ELSE 0 END) AS with_both
    FROM coaches
    WHERE scrape_country = ?
  `).get(country);

  console.log(`\n---\nScrape complete in ${elapsed}s`);
  console.log(`DB: ${DB_PATH}`);
  console.log(`Country: ${country}`);
  console.log(`Rows: ${stats.total} · with email: ${stats.with_email} · with site: ${stats.with_website} · with both: ${stats.with_both}`);
  db.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
