#!/usr/bin/env node
import Database from "better-sqlite3";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH = join(__dirname, "data", "pn-coaches.db");

const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS coach_enrichment (
    coach_id INTEGER PRIMARY KEY REFERENCES coaches(id) ON DELETE CASCADE,
    raw_website TEXT,
    normalized_website TEXT,
    website_status TEXT,
    http_status INTEGER,
    final_url TEXT,
    page_title TEXT,
    meta_description TEXT,
    hero_text TEXT,
    services_text TEXT,
    homepage_focus TEXT,
    detected_signals TEXT,
    social_links TEXT,
    booking_links TEXT,
    response_ms INTEGER,
    checked_at TEXT,
    error TEXT
  );

  CREATE TABLE IF NOT EXISTS outreach_state (
    coach_id INTEGER PRIMARY KEY REFERENCES coaches(id) ON DELETE CASCADE,
    priority INTEGER NOT NULL DEFAULT 0,
    priority_reason TEXT,
    status TEXT NOT NULL DEFAULT 'new'
      CHECK (status IN ('new', 'queued', 'sent', 'replied', 'skip')),
    batch_date TEXT,
    last_contacted_at TEXT,
    notes TEXT,
    skip_reason TEXT,
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE INDEX IF NOT EXISTS idx_enrichment_status
    ON coach_enrichment(website_status);
  CREATE INDEX IF NOT EXISTS idx_enrichment_checked
    ON coach_enrichment(checked_at);
  CREATE INDEX IF NOT EXISTS idx_outreach_status
    ON outreach_state(status);
  CREATE INDEX IF NOT EXISTS idx_outreach_priority
    ON outreach_state(priority DESC);

  CREATE VIEW IF NOT EXISTS clean_coaches AS
    SELECT
      id,
      name,
      cert_level,
      specialties,
      business_name,
      scrape_state AS state,
      scrape_country AS country,
      website,
      email,
      directory_data_id,
      scraped_at
    FROM coaches;

  CREATE VIEW IF NOT EXISTS outreach_candidates AS
    WITH ranked AS (
      SELECT
        c.id,
        c.name,
        c.cert_level,
        c.specialties,
        c.business_name,
        c.state,
        c.country,
        c.website,
        lower(trim(c.email)) AS email,
        e.website_status,
        e.http_status,
        e.final_url,
        e.page_title,
        e.meta_description,
        e.detected_signals,
        e.social_links,
        e.booking_links,
        e.checked_at,
        COALESCE(o.priority, 0) AS priority,
        COALESCE(o.status, 'new') AS outreach_status,
        o.priority_reason,
        o.batch_date,
        o.last_contacted_at,
        o.notes,
        o.skip_reason,
        ROW_NUMBER() OVER (
          PARTITION BY lower(trim(c.email))
          ORDER BY
            CASE c.cert_level
              WHEN 'Level 2' THEN 1
              WHEN 'ProCoach' THEN 2
              WHEN 'Level 1 SSRC' THEN 3
              WHEN 'Level 1 NC' THEN 4
              ELSE 5
            END,
            CASE WHEN c.website IS NOT NULL THEN 0 ELSE 1 END,
            c.id
        ) AS email_rank
      FROM clean_coaches c
      LEFT JOIN coach_enrichment e ON e.coach_id = c.id
      LEFT JOIN outreach_state o ON o.coach_id = c.id
      WHERE c.email IS NOT NULL
        AND trim(c.email) != ''
        AND c.country IN ('United States', 'Canada')
    )
    SELECT *
    FROM ranked
    WHERE email_rank = 1;
`);

function ensureColumn(table, column, type) {
  const columns = db.prepare(`PRAGMA table_info(${table})`).all();
  if (!columns.some((row) => row.name === column)) {
    db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${type}`);
  }
}

ensureColumn("coach_enrichment", "hero_text", "TEXT");
ensureColumn("coach_enrichment", "services_text", "TEXT");
ensureColumn("coach_enrichment", "homepage_focus", "TEXT");

db.exec(`
  DROP VIEW IF EXISTS outreach_candidates;
  CREATE VIEW outreach_candidates AS
    WITH ranked AS (
      SELECT
        c.id,
        c.name,
        c.cert_level,
        c.specialties,
        c.business_name,
        c.state,
        c.country,
        c.website,
        lower(trim(c.email)) AS email,
        e.website_status,
        e.http_status,
        e.final_url,
        e.page_title,
        e.meta_description,
        e.hero_text,
        e.services_text,
        e.homepage_focus,
        e.detected_signals,
        e.social_links,
        e.booking_links,
        e.checked_at,
        COALESCE(o.priority, 0) AS priority,
        COALESCE(o.status, 'new') AS outreach_status,
        o.priority_reason,
        o.batch_date,
        o.last_contacted_at,
        o.notes,
        o.skip_reason,
        ROW_NUMBER() OVER (
          PARTITION BY lower(trim(c.email))
          ORDER BY
            CASE c.cert_level
              WHEN 'Level 2' THEN 1
              WHEN 'ProCoach' THEN 2
              WHEN 'Level 1 SSRC' THEN 3
              WHEN 'Level 1 NC' THEN 4
              ELSE 5
            END,
            CASE WHEN c.website IS NOT NULL THEN 0 ELSE 1 END,
            c.id
        ) AS email_rank
      FROM clean_coaches c
      LEFT JOIN coach_enrichment e ON e.coach_id = c.id
      LEFT JOIN outreach_state o ON o.coach_id = c.id
      WHERE c.email IS NOT NULL
        AND trim(c.email) != ''
        AND c.country IN ('United States', 'Canada')
    )
    SELECT *
    FROM ranked
    WHERE email_rank = 1;
`);

console.log(`Outreach schema ready: ${DB_PATH}`);
console.log("Added tables: coach_enrichment, outreach_state");
console.log("Added views: clean_coaches, outreach_candidates");

db.close();
