#!/usr/bin/env node
import Database from "better-sqlite3";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH = join(__dirname, "data", "pn-coaches.db");

const args = process.argv.slice(2);
const argVal = (flag, fallback = null) => {
  const i = args.indexOf(flag);
  return i >= 0 ? args[i + 1] : fallback;
};

const limit = Number(argVal("--limit", "50"));
const refresh = args.includes("--refresh");
const timeoutMs = Number(argVal("--timeout-ms", "10000"));

const SIGNALS = [
  ["online_coaching", ["online coaching", "online coach", "virtual coaching", "remote coaching"]],
  ["nutrition", ["nutrition", "macros", "meal plan", "habit-based"]],
  ["strength", ["strength", "barbell", "powerlifting", "strength training"]],
  ["weight_loss", ["weight loss", "fat loss", "lose weight"]],
  ["body_recomp", ["body recomposition", "recomposition", "body comp"]],
  ["transformation", ["transformation", "before and after", "client results", "success stories", "testimonials"]],
  ["booking", ["book a call", "book a consult", "free consultation", "discovery call"]],
];

const SOCIAL_DOMAINS = [
  "instagram.com",
  "facebook.com",
  "youtube.com",
  "tiktok.com",
  "linkedin.com",
];

const BOOKING_DOMAINS = [
  "calendly.com",
  "acuityscheduling.com",
  "practicebetter.io",
  "trainerize.com",
  "procoach.app",
  "typeform.com",
  "jotform.com",
];

function normalizeWebsite(raw) {
  if (!raw) return null;
  let value = raw.trim().replace(/%20/g, "").replace(/\s+/g, "");
  if (!value || /^n\/?a$/i.test(value)) return null;
  if (!/^https?:\/\//i.test(value)) value = `https://${value}`;

  try {
    return new URL(value).toString();
  } catch {
    return null;
  }
}

function stripHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function firstMatch(html, patterns) {
  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match?.[1]) return match[1].replace(/\s+/g, " ").trim();
  }
  return null;
}

function allMatches(html, pattern, limit = 8) {
  const values = [];
  let match;
  while ((match = pattern.exec(html)) !== null && values.length < limit) {
    const text = stripHtml(match[1] ?? "");
    if (text) values.push(text);
  }
  return values;
}

function compact(value, maxLength = 500) {
  if (!value) return null;
  const text = value.replace(/\s+/g, " ").trim();
  return text.length > maxLength ? `${text.slice(0, maxLength - 1).trim()}…` : text;
}

function extractHomepageEvidence(html, title, description) {
  if (!html) {
    return { hero_text: null, services_text: null, homepage_focus: null };
  }

  const h1s = allMatches(html, /<h1[^>]*>([\s\S]*?)<\/h1>/gi, 3);
  const h2s = allMatches(html, /<h2[^>]*>([\s\S]*?)<\/h2>/gi, 6);
  const heroText = compact([...h1s, ...h2s].join(" | "), 600);

  const pageText = stripHtml(html);
  const sentences = pageText
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
  const serviceSentences = sentences.filter((sentence) =>
    /coach|coaching|program|service|nutrition|fitness|strength|weight|consult|training|transformation/i.test(sentence),
  );
  const servicesText = compact(serviceSentences.slice(0, 4).join(" "), 500);

  const focusParts = [description, h1s[0], h2s[0], title].filter(Boolean);
  return {
    hero_text: heroText,
    services_text: servicesText,
    homepage_focus: compact(focusParts.join(" | "), 700),
  };
}

function uniqueJson(values) {
  return JSON.stringify([...new Set(values)].sort());
}

function normalizeUsefulLink(href, domains) {
  try {
    const url = new URL(href);
    const host = url.hostname.replace(/^www\./, "").toLowerCase();
    if (!domains.some((domain) => host === domain || host.endsWith(`.${domain}`))) {
      return null;
    }

    if (host.includes("instagram.com")) {
      const firstSegment = url.pathname.split("/").filter(Boolean)[0];
      if (!firstSegment || ["p", "reel", "tv", "stories"].includes(firstSegment)) return null;
      return `https://www.instagram.com/${firstSegment}/`;
    }

    if (host.includes("facebook.com")) {
      const firstSegment = url.pathname.split("/").filter(Boolean)[0];
      if (!firstSegment || ["share", "sharer", "plugins", "dialog"].includes(firstSegment)) return null;
      return `https://www.facebook.com/${firstSegment}`;
    }

    return url.toString();
  } catch {
    return domains.some((domain) => href.toLowerCase().includes(domain)) ? href : null;
  }
}

function extractLinks(html, domains) {
  const links = [];
  const re = /href=["']([^"']+)["']/gi;
  let match;
  while ((match = re.exec(html)) !== null) {
    const href = match[1].trim();
    const usefulLink = normalizeUsefulLink(href, domains);
    if (usefulLink) links.push(usefulLink);
  }
  return uniqueJson(links);
}

function detectSignals(text) {
  const haystack = text.toLowerCase();
  const found = [];
  for (const [key, terms] of SIGNALS) {
    if (terms.some((term) => haystack.includes(term))) found.push(key);
  }
  return uniqueJson(found);
}

function classifyStatus({ normalizedWebsite, error, httpStatus, html }) {
  if (!normalizedWebsite) return "invalid";
  if (error === "timeout") return "timeout";
  if (error) return "dead";
  if (!httpStatus || httpStatus >= 500) return "dead";
  if (httpStatus >= 400) return "dead";

  const text = stripHtml(html).toLowerCase();
  const parkedSignals = [
    "domain is parked",
    "buy this domain",
    "domain for sale",
    "parkingcrew",
    "sedo domain parking",
    "godaddy.com/domainsearch",
  ];
  if (parkedSignals.some((signal) => text.includes(signal))) return "parked";
  return "live";
}

async function checkWebsite(rawWebsite) {
  const normalizedWebsite = normalizeWebsite(rawWebsite);
  const started = Date.now();
  if (!normalizedWebsite) {
    return {
      raw_website: rawWebsite,
      normalized_website: null,
      website_status: "invalid",
      http_status: null,
      final_url: null,
      page_title: null,
      meta_description: null,
      detected_signals: "[]",
      social_links: "[]",
      booking_links: "[]",
      response_ms: 0,
      error: "Invalid URL",
    };
  }

  let response;
  let html = "";
  let error = null;
  try {
    response = await fetch(normalizedWebsite, {
      redirect: "follow",
      signal: AbortSignal.timeout(timeoutMs),
      headers: {
        "User-Agent": "Mozilla/5.0 SweatReceipts outreach research",
        "Accept": "text/html,application/xhtml+xml",
      },
    });
    html = await response.text();
  } catch (err) {
    error = err.name === "TimeoutError" ? "timeout" : err.message;
  }

  const title = html
    ? firstMatch(html, [/<title[^>]*>([\s\S]*?)<\/title>/i])
    : null;
  const description = html
    ? firstMatch(html, [
        /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i,
        /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i,
      ])
    : null;
  const homepageEvidence = extractHomepageEvidence(html, title, description);
  const pageText = html ? stripHtml(html) : "";
  const httpStatus = response?.status ?? null;

  return {
    raw_website: rawWebsite,
    normalized_website: normalizedWebsite,
    website_status: classifyStatus({ normalizedWebsite, error, httpStatus, html }),
    http_status: httpStatus,
    final_url: response?.url ?? null,
    page_title: title,
    meta_description: description,
    hero_text: homepageEvidence.hero_text,
    services_text: homepageEvidence.services_text,
    homepage_focus: homepageEvidence.homepage_focus,
    detected_signals: detectSignals(pageText),
    social_links: html ? extractLinks(html, SOCIAL_DOMAINS) : "[]",
    booking_links: html ? extractLinks(html, BOOKING_DOMAINS) : "[]",
    response_ms: Date.now() - started,
    error,
  };
}

const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");

const rows = db.prepare(`
  SELECT c.id, c.name, c.cert_level, c.website, c.email
  FROM coaches c
  LEFT JOIN coach_enrichment e ON e.coach_id = c.id
  WHERE c.email IS NOT NULL
    AND c.website IS NOT NULL
    AND c.scrape_country IN ('United States', 'Canada')
    AND (${refresh ? "1 = 1" : "e.checked_at IS NULL"})
  ORDER BY
    CASE c.cert_level
      WHEN 'Level 2' THEN 1
      WHEN 'ProCoach' THEN 2
      WHEN 'Level 1 SSRC' THEN 3
      WHEN 'Level 1 NC' THEN 4
      ELSE 5
    END,
    c.id
  LIMIT ?
`).all(limit);

const upsert = db.prepare(`
  INSERT INTO coach_enrichment (
    coach_id, raw_website, normalized_website, website_status, http_status,
    final_url, page_title, meta_description, hero_text, services_text,
    homepage_focus, detected_signals, social_links, booking_links,
    response_ms, checked_at, error
  )
  VALUES (
    @coach_id, @raw_website, @normalized_website, @website_status, @http_status,
    @final_url, @page_title, @meta_description, @hero_text, @services_text,
    @homepage_focus, @detected_signals, @social_links, @booking_links,
    @response_ms, datetime('now'), @error
  )
  ON CONFLICT(coach_id) DO UPDATE SET
    raw_website = excluded.raw_website,
    normalized_website = excluded.normalized_website,
    website_status = excluded.website_status,
    http_status = excluded.http_status,
    final_url = excluded.final_url,
    page_title = excluded.page_title,
    meta_description = excluded.meta_description,
    hero_text = excluded.hero_text,
    services_text = excluded.services_text,
    homepage_focus = excluded.homepage_focus,
    detected_signals = excluded.detected_signals,
    social_links = excluded.social_links,
    booking_links = excluded.booking_links,
    response_ms = excluded.response_ms,
    checked_at = datetime('now'),
    error = excluded.error;
`);

console.log(`Checking ${rows.length} websites...`);
for (const row of rows) {
  const result = await checkWebsite(row.website);
  upsert.run({ coach_id: row.id, ...result });
  console.log(`${row.id} · ${result.website_status} · ${row.name} · ${result.final_url ?? result.normalized_website ?? row.website}`);
}

db.close();
