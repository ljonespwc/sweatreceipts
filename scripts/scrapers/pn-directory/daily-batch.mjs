#!/usr/bin/env node
import Database from "better-sqlite3";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH = join(__dirname, "data", "pn-coaches.db");
const OUT_DIR = join(__dirname, "data", "batches");

const args = process.argv.slice(2);
const argVal = (flag, fallback = null) => {
  const i = args.indexOf(flag);
  return i >= 0 ? args[i + 1] : fallback;
};

const limit = Number(argVal("--limit", "50"));
const date = argVal("--date", new Date().toISOString().slice(0, 10));
const includeUnenriched = args.includes("--include-unenriched");

function parseJsonArray(value) {
  try {
    const parsed = JSON.parse(value ?? "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function certScore(certLevel) {
  if (certLevel === "Level 2") return 40;
  if (certLevel === "ProCoach") return 32;
  if (certLevel === "Level 1 SSRC") return 20;
  if (certLevel === "Level 1 NC") return 16;
  return 0;
}

function scoreCandidate(row) {
  const signals = parseJsonArray(row.detected_signals);
  const socialLinks = parseJsonArray(row.social_links);
  const bookingLinks = parseJsonArray(row.booking_links);
  let score = certScore(row.cert_level);
  const reasons = [row.cert_level].filter(Boolean);

  if (row.website_status === "live") {
    score += 25;
    reasons.push("live website");
  }
  if (bookingLinks.length) {
    score += 18;
    reasons.push("booking link");
  }
  if (socialLinks.length) {
    score += 10;
    reasons.push("social link");
  }

  const highIntentSignals = ["online_coaching", "strength", "body_recomp", "transformation"];
  const matched = signals.filter((signal) => highIntentSignals.includes(signal));
  score += matched.length * 8;
  if (matched.length) reasons.push(`signals: ${matched.join(", ")}`);

  if (/@(gmail|icloud|me|outlook|hotmail|yahoo)\./i.test(row.email)) {
    score += 4;
    reasons.push("personal email");
  }

  return { score, reasons: reasons.join("; ") };
}

function csvEscape(value) {
  const text = value == null ? "" : String(value);
  return `"${text.replace(/"/g, '""')}"`;
}

const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");

const candidates = db.prepare(`
  SELECT *
  FROM outreach_candidates
  WHERE outreach_status = 'new'
    AND website IS NOT NULL
    AND email IS NOT NULL
    AND (
      ${includeUnenriched ? "1 = 1" : "website_status = 'live'"}
    )
  ORDER BY
    CASE cert_level
      WHEN 'Level 2' THEN 1
      WHEN 'ProCoach' THEN 2
      WHEN 'Level 1 SSRC' THEN 3
      WHEN 'Level 1 NC' THEN 4
      ELSE 5
    END,
    id
`).all();

const scored = candidates
  .map((row) => ({ ...row, ...scoreCandidate(row) }))
  .sort((a, b) => b.score - a.score || a.id - b.id)
  .slice(0, limit);

const upsertState = db.prepare(`
  INSERT INTO outreach_state (
    coach_id, priority, priority_reason, status, batch_date, updated_at
  )
  VALUES (?, ?, ?, 'queued', ?, datetime('now'))
  ON CONFLICT(coach_id) DO UPDATE SET
    priority = excluded.priority,
    priority_reason = excluded.priority_reason,
    status = 'queued',
    batch_date = excluded.batch_date,
    updated_at = datetime('now')
  WHERE outreach_state.status = 'new';
`);

const tx = db.transaction(() => {
  for (const row of scored) {
    upsertState.run(row.id, row.score, row.reasons, date);
  }
});
tx();

await mkdir(OUT_DIR, { recursive: true });
const outPath = join(OUT_DIR, `${date}.csv`);
const headers = [
  "coach_id",
  "priority",
  "priority_reason",
  "name",
  "business_name",
  "cert_level",
  "state",
  "country",
  "email",
  "website",
  "final_url",
  "page_title",
  "homepage_focus",
  "hero_text",
  "services_text",
  "detected_signals",
  "social_links",
  "booking_links",
  "specialties",
];

const lines = [
  headers.join(","),
  ...scored.map((row) =>
    headers
      .map((header) =>
        csvEscape(
          header === "priority"
            ? row.score
            : header === "priority_reason"
              ? row.reasons
              : header === "coach_id"
                ? row.id
              : row[header],
        ),
      )
      .join(","),
  ),
];

await writeFile(outPath, `${lines.join("\n")}\n`);
console.log(`Queued ${scored.length} coaches for ${date}`);
console.log(`CSV: ${outPath}`);

db.close();
