import Database from "better-sqlite3";
import { join } from "node:path";
import type { WebsiteEnrichment } from "./enrichment";

const DB_PATH = join(process.cwd(), "scripts", "scrapers", "pn-directory", "data", "pn-coaches.db");

export const STATUSES = ["new", "queued", "sent", "replied", "skip"] as const;
export const CERT_LEVELS = ["Level 2", "ProCoach", "Level 1 SSRC", "Level 1 NC"] as const;
export const WEBSITE_STATUSES = ["live", "dead", "timeout", "parked", "invalid"] as const;
export const SIGNALS = ["online_coaching", "nutrition", "strength", "weight_loss", "body_recomp", "transformation", "booking"] as const;

export type OutreachStatus = (typeof STATUSES)[number];

export type OutreachCandidate = {
  id: number;
  name: string;
  cert_level: string | null;
  specialties: string | null;
  business_name: string | null;
  state: string | null;
  country: string | null;
  website: string | null;
  email: string;
  website_status: string | null;
  http_status: number | null;
  final_url: string | null;
  page_title: string | null;
  meta_description: string | null;
  hero_text: string | null;
  services_text: string | null;
  homepage_focus: string | null;
  detected_signals: string | null;
  social_links: string | null;
  booking_links: string | null;
  checked_at: string | null;
  priority: number;
  outreach_status: OutreachStatus;
  priority_reason: string | null;
  batch_date: string | null;
  last_contacted_at: string | null;
  notes: string | null;
  skip_reason: string | null;
  gmail_draft_id: string | null;
  gmail_thread_id: string | null;
  gmail_to_email: string | null;
  gmail_template_key: string | null;
  gmail_subject: string | null;
  gmail_body: string | null;
  gmail_draft_created_at: string | null;
  gmail_sent_at: string | null;
  gmail_replied_at: string | null;
  gmail_last_synced_at: string | null;
};

export type OutreachFilters = {
  status?: string;
  cert?: string;
  websiteStatus?: string;
  state?: string;
  country?: string;
  signal?: string;
  minPriority?: number;
  limit: number;
};

export type DashboardCounts = {
  total: number;
  enriched: number;
  live: number;
  failed: number;
  unsentDrafts: number;
  queued: number;
  sent: number;
  replied: number;
  skipped: number;
};

export type GmailTotals = {
  tracked: number;
  sent: number;
  replied: number;
  unsentDrafts: number;
};

type CountRow = Record<string, number>;

export type GmailDraftRecord = {
  coachId: number;
  draftId: string;
  threadId: string;
  toEmail: string;
  templateKey: string;
  subject: string;
  body: string;
};

export type GmailTrackedThread = {
  coach_id: number;
  thread_id: string;
  to_email: string;
  sent_at: string | null;
  replied_at: string | null;
};

export type GmailDraftToSend = {
  coach_id: number;
  draft_id: string;
  thread_id: string;
  to_email: string;
};

export type GmailSyncRecord = {
  coachId: number;
  sentAt: string | null;
  repliedAt: string | null;
};

export function isLocalOutreachEnabled() {
  return process.env.NODE_ENV === "development" || process.env.ENABLE_LOCAL_OUTREACH === "true";
}

export function assertLocalOutreach() {
  if (!isLocalOutreachEnabled()) {
    throw new Error("Outreach dashboard is local-only.");
  }
}

export function openOutreachDb() {
  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  return db;
}

export function ensureOutreachSchema(db = openOutreachDb()) {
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

    CREATE TABLE IF NOT EXISTS gmail_outreach (
      coach_id INTEGER PRIMARY KEY REFERENCES coaches(id) ON DELETE CASCADE,
      draft_id TEXT,
      thread_id TEXT NOT NULL,
      to_email TEXT NOT NULL,
      template_key TEXT,
      subject TEXT NOT NULL,
      body TEXT,
      draft_created_at TEXT NOT NULL DEFAULT (datetime('now')),
      sent_at TEXT,
      replied_at TEXT,
      last_synced_at TEXT
    );

    CREATE INDEX IF NOT EXISTS idx_enrichment_status ON coach_enrichment(website_status);
    CREATE INDEX IF NOT EXISTS idx_enrichment_checked ON coach_enrichment(checked_at);
    CREATE INDEX IF NOT EXISTS idx_outreach_status ON outreach_state(status);
    CREATE INDEX IF NOT EXISTS idx_outreach_priority ON outreach_state(priority DESC);
    CREATE INDEX IF NOT EXISTS idx_gmail_outreach_thread ON gmail_outreach(thread_id);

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
  `);

  for (const [column, type] of [
    ["hero_text", "TEXT"],
    ["services_text", "TEXT"],
    ["homepage_focus", "TEXT"],
  ]) {
    const columns = db.prepare<{ name: string }>("PRAGMA table_info(coach_enrichment)").all();
    if (!columns.some((row) => row.name === column)) {
      db.exec(`ALTER TABLE coach_enrichment ADD COLUMN ${column} ${type}`);
    }
  }

  for (const [column, type] of [
    ["template_key", "TEXT"],
    ["body", "TEXT"],
  ]) {
    const columns = db.prepare<{ name: string }>("PRAGMA table_info(gmail_outreach)").all();
    if (!columns.some((row) => row.name === column)) {
      db.exec(`ALTER TABLE gmail_outreach ADD COLUMN ${column} ${type}`);
    }
  }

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
          g.draft_id AS gmail_draft_id,
          g.thread_id AS gmail_thread_id,
          g.to_email AS gmail_to_email,
          g.template_key AS gmail_template_key,
          g.subject AS gmail_subject,
          g.body AS gmail_body,
          g.draft_created_at AS gmail_draft_created_at,
          g.sent_at AS gmail_sent_at,
          g.replied_at AS gmail_replied_at,
          g.last_synced_at AS gmail_last_synced_at,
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
        LEFT JOIN gmail_outreach g ON g.coach_id = c.id
        WHERE c.email IS NOT NULL
          AND trim(c.email) != ''
          AND c.country IN ('United States', 'Canada')
      )
      SELECT *
      FROM ranked
      WHERE email_rank = 1;
  `);

  return db;
}

export function parseArray(value: string | null | undefined) {
  try {
    const parsed = JSON.parse(value ?? "[]");
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export function scoreCandidate(row: OutreachCandidate) {
  const signals = parseArray(row.detected_signals);
  const socialLinks = parseArray(row.social_links);
  const bookingLinks = parseArray(row.booking_links);
  let score = row.cert_level === "Level 2"
    ? 40
    : row.cert_level === "ProCoach"
      ? 32
      : row.cert_level === "Level 1 SSRC"
        ? 20
        : row.cert_level === "Level 1 NC"
          ? 16
          : 0;
  const reasons = [row.cert_level].filter(Boolean) as string[];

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

  const matched = signals.filter((signal) =>
    ["online_coaching", "strength", "body_recomp", "transformation"].includes(signal),
  );
  score += matched.length * 8;
  if (matched.length) reasons.push(`signals: ${matched.join(", ")}`);

  if (/@(gmail|icloud|me|outlook|hotmail|yahoo)\./i.test(row.email)) {
    score += 4;
    reasons.push("personal email");
  }

  return { score, reasons: reasons.join("; ") };
}

export function readFilters(searchParams: Record<string, string | string[] | undefined>): OutreachFilters {
  const value = (key: string) => {
    const raw = searchParams[key];
    return Array.isArray(raw) ? raw[0] : raw;
  };
  const limit = Math.min(Math.max(Number(value("limit") ?? 100), 25), 250);
  const minPriority = value("minPriority") ? Number(value("minPriority")) : undefined;

  return {
    status: value("status") || undefined,
    cert: value("cert") || undefined,
    websiteStatus: value("websiteStatus") || undefined,
    state: value("state") || undefined,
    country: value("country") || undefined,
    signal: value("signal") || undefined,
    minPriority: Number.isFinite(minPriority) ? minPriority : undefined,
    limit,
  };
}

function filteredWhere(filters: OutreachFilters) {
  const clauses: string[] = [];
  const params: Record<string, string | number> = {};

  if (filters.status) {
    clauses.push("outreach_status = @status");
    params.status = filters.status;
  }
  if (filters.cert) {
    clauses.push("cert_level = @cert");
    params.cert = filters.cert;
  }
  if (filters.websiteStatus === "unchecked") {
    clauses.push("checked_at IS NULL");
  } else if (filters.websiteStatus === "failed") {
    clauses.push("checked_at IS NOT NULL AND (website_status IS NULL OR website_status != 'live')");
  } else if (filters.websiteStatus) {
    clauses.push("website_status = @websiteStatus");
    params.websiteStatus = filters.websiteStatus;
  }
  if (filters.state) {
    clauses.push("state = @state");
    params.state = filters.state;
  }
  if (filters.country) {
    clauses.push("country = @country");
    params.country = filters.country;
  }
  if (filters.signal) {
    clauses.push("detected_signals LIKE @signal");
    params.signal = `%"${filters.signal}"%`;
  }
  if (filters.minPriority) {
    clauses.push("priority >= @minPriority");
    params.minPriority = filters.minPriority;
  }

  return {
    where: clauses.length ? `WHERE ${clauses.join(" AND ")}` : "",
    params,
  };
}

export function getDashboardData(filters: OutreachFilters) {
  assertLocalOutreach();
  const db = ensureOutreachSchema();
  try {
    const counts = db.prepare<DashboardCounts>(`
      SELECT
        COUNT(*) AS total,
        COALESCE(SUM(CASE WHEN checked_at IS NOT NULL THEN 1 ELSE 0 END), 0) AS enriched,
        COALESCE(SUM(CASE WHEN website_status = 'live' THEN 1 ELSE 0 END), 0) AS live,
        COALESCE(SUM(CASE WHEN checked_at IS NOT NULL AND (website_status IS NULL OR website_status != 'live') THEN 1 ELSE 0 END), 0) AS failed,
        COALESCE(SUM(CASE WHEN gmail_draft_created_at IS NOT NULL AND gmail_sent_at IS NULL AND gmail_replied_at IS NULL THEN 1 ELSE 0 END), 0) AS unsentDrafts,
        COALESCE(SUM(CASE WHEN outreach_status = 'queued' THEN 1 ELSE 0 END), 0) AS queued,
        COALESCE(SUM(CASE WHEN outreach_status = 'sent' THEN 1 ELSE 0 END), 0) AS sent,
        COALESCE(SUM(CASE WHEN outreach_status = 'replied' THEN 1 ELSE 0 END), 0) AS replied,
        COALESCE(SUM(CASE WHEN outreach_status = 'skip' THEN 1 ELSE 0 END), 0) AS skipped
      FROM outreach_candidates
    `).get() ?? { total: 0, enriched: 0, live: 0, failed: 0, unsentDrafts: 0, queued: 0, sent: 0, replied: 0, skipped: 0 };

    const states = db.prepare<{ state: string }>(`
      SELECT DISTINCT state
      FROM outreach_candidates
      WHERE state IS NOT NULL AND state != ''
      ORDER BY state
    `).all().map((row) => row.state);

    const countries = db.prepare<{ country: string }>(`
      SELECT DISTINCT country
      FROM outreach_candidates
      WHERE country IS NOT NULL AND country != ''
      ORDER BY country
    `).all().map((row) => row.country);

    const { where, params } = filteredWhere(filters);
    const candidates = db.prepare<OutreachCandidate>(`
      SELECT *
      FROM outreach_candidates
      ${where}
      ORDER BY
        priority DESC,
        CASE cert_level
          WHEN 'Level 2' THEN 1
          WHEN 'ProCoach' THEN 2
          WHEN 'Level 1 SSRC' THEN 3
          WHEN 'Level 1 NC' THEN 4
          ELSE 5
        END,
        id
      LIMIT @limit
    `).all({ ...params, limit: filters.limit });

    const filteredCount = db.prepare<CountRow>(`
      SELECT COUNT(*) AS count
      FROM outreach_candidates
      ${where}
    `).get(params)?.count ?? 0;

    return { counts, states, countries, candidates, filteredCount };
  } finally {
    db.close();
  }
}

export function getCandidatesForExport(filters: OutreachFilters) {
  assertLocalOutreach();
  const db = ensureOutreachSchema();
  try {
    const { where, params } = filteredWhere({ ...filters, limit: 250 });
    return db.prepare<OutreachCandidate>(`
      SELECT *
      FROM outreach_candidates
      ${where}
      ORDER BY priority DESC, id
      LIMIT 1000
    `).all(params);
  } finally {
    db.close();
  }
}

export function upsertEnrichment(coachId: number, result: WebsiteEnrichment) {
  assertLocalOutreach();
  const db = ensureOutreachSchema();
  try {
    db.prepare(`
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
        error = excluded.error
    `).run({ coach_id: coachId, ...result });
  } finally {
    db.close();
  }
}

export function getCoachWebsite(coachId: number) {
  assertLocalOutreach();
  const db = ensureOutreachSchema();
  try {
    return db.prepare<{ website: string | null }>(`
      SELECT website FROM coaches WHERE id = ?
    `).get(coachId)?.website ?? null;
  } finally {
    db.close();
  }
}

export function getNextUnenriched(limit: number) {
  assertLocalOutreach();
  const db = ensureOutreachSchema();
  try {
    return db.prepare<{ id: number; website: string | null }>(`
      SELECT c.id, c.website
      FROM coaches c
      LEFT JOIN coach_enrichment e ON e.coach_id = c.id
      WHERE c.email IS NOT NULL
        AND c.website IS NOT NULL
        AND c.scrape_country IN ('United States', 'Canada')
        AND e.checked_at IS NULL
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
  } finally {
    db.close();
  }
}

export function getOutreachCandidatesByIds(ids: number[]) {
  assertLocalOutreach();
  if (!ids.length) return [];

  const db = ensureOutreachSchema();
  try {
    const placeholders = ids.map(() => "?").join(", ");
    return db.prepare<OutreachCandidate>(`
      SELECT *
      FROM outreach_candidates
      WHERE id IN (${placeholders})
    `).all(...ids);
  } finally {
    db.close();
  }
}

export function getNextLiveNewCandidateIds(limit: number) {
  assertLocalOutreach();
  const db = ensureOutreachSchema();
  try {
    return db.prepare<{ id: number }>(`
      SELECT id
      FROM outreach_candidates
      WHERE outreach_status = 'new'
        AND email IS NOT NULL
        AND website_status = 'live'
        AND gmail_draft_created_at IS NULL
      ORDER BY
        CASE cert_level
          WHEN 'Level 2' THEN 1
          WHEN 'ProCoach' THEN 2
          WHEN 'Level 1 SSRC' THEN 3
          WHEN 'Level 1 NC' THEN 4
          ELSE 5
        END,
        id
      LIMIT ?
    `).all(limit).map((row) => row.id);
  } finally {
    db.close();
  }
}

export function upsertGmailDrafts(records: GmailDraftRecord[]) {
  assertLocalOutreach();
  if (!records.length) return;

  const db = ensureOutreachSchema();
  try {
    const upsert = db.prepare(`
      INSERT INTO gmail_outreach (
        coach_id, draft_id, thread_id, to_email, template_key, subject, body, draft_created_at
      )
      VALUES (
        @coachId, @draftId, @threadId, @toEmail, @templateKey, @subject, @body, datetime('now')
      )
      ON CONFLICT(coach_id) DO UPDATE SET
        draft_id = excluded.draft_id,
        thread_id = excluded.thread_id,
        to_email = excluded.to_email,
        template_key = excluded.template_key,
        subject = excluded.subject,
        body = excluded.body,
        draft_created_at = datetime('now'),
        last_synced_at = NULL
    `);
    const tx = db.transaction(() => {
      for (const record of records) upsert.run(record);
    });
    tx();
  } finally {
    db.close();
  }
}

export function getNextUnsentGmailDrafts(limit: number) {
  assertLocalOutreach();
  const db = ensureOutreachSchema();
  try {
    return db.prepare<GmailDraftToSend>(`
      SELECT coach_id, draft_id, thread_id, to_email
      FROM gmail_outreach
      WHERE draft_id IS NOT NULL
        AND draft_id != ''
        AND sent_at IS NULL
        AND replied_at IS NULL
      ORDER BY draft_created_at, coach_id
      LIMIT ?
    `).all(limit);
  } finally {
    db.close();
  }
}

export function getGmailTotals() {
  assertLocalOutreach();
  const db = ensureOutreachSchema();
  try {
    return db.prepare<GmailTotals>(`
      SELECT
        COUNT(*) AS tracked,
        COALESCE(SUM(CASE WHEN sent_at IS NOT NULL THEN 1 ELSE 0 END), 0) AS sent,
        COALESCE(SUM(CASE WHEN replied_at IS NOT NULL THEN 1 ELSE 0 END), 0) AS replied,
        COALESCE(SUM(CASE WHEN draft_created_at IS NOT NULL AND sent_at IS NULL AND replied_at IS NULL THEN 1 ELSE 0 END), 0) AS unsentDrafts
      FROM gmail_outreach
    `).get() ?? { tracked: 0, sent: 0, replied: 0, unsentDrafts: 0 };
  } finally {
    db.close();
  }
}

export function getTrackedGmailThreads(limit = 500) {
  assertLocalOutreach();
  const db = ensureOutreachSchema();
  try {
    return db.prepare<GmailTrackedThread>(`
      SELECT coach_id, thread_id, to_email, sent_at, replied_at
      FROM gmail_outreach
      WHERE thread_id IS NOT NULL AND thread_id != ''
      ORDER BY COALESCE(last_synced_at, '1970-01-01'), draft_created_at DESC
      LIMIT ?
    `).all(limit);
  } finally {
    db.close();
  }
}

export function updateGmailSync(records: GmailSyncRecord[]) {
  assertLocalOutreach();
  if (!records.length) return;

  const db = ensureOutreachSchema();
  try {
    const updateGmail = db.prepare(`
      UPDATE gmail_outreach
      SET
        sent_at = COALESCE(@sentAt, sent_at),
        replied_at = COALESCE(@repliedAt, replied_at),
        last_synced_at = datetime('now')
      WHERE coach_id = @coachId
    `);
    const updateState = db.prepare(`
      INSERT INTO outreach_state (coach_id, status, last_contacted_at, updated_at)
      VALUES (
        @coachId,
        CASE WHEN @repliedAt IS NOT NULL THEN 'replied' ELSE 'sent' END,
        @sentAt,
        datetime('now')
      )
      ON CONFLICT(coach_id) DO UPDATE SET
        status = CASE
          WHEN @repliedAt IS NOT NULL THEN 'replied'
          WHEN outreach_state.status != 'replied' AND @sentAt IS NOT NULL THEN 'sent'
          ELSE outreach_state.status
        END,
        last_contacted_at = CASE
          WHEN @sentAt IS NOT NULL AND outreach_state.last_contacted_at IS NULL THEN @sentAt
          ELSE outreach_state.last_contacted_at
        END,
        updated_at = datetime('now')
    `);
    const tx = db.transaction(() => {
      for (const record of records) {
        updateGmail.run(record);
        if (record.sentAt || record.repliedAt) updateState.run(record);
      }
    });
    tx();
  } finally {
    db.close();
  }
}

export function updateOutreachState({
  coachId,
  status,
  priority,
  notes,
  skipReason,
}: {
  coachId: number;
  status: OutreachStatus;
  priority: number;
  notes: string;
  skipReason: string;
}) {
  assertLocalOutreach();
  const db = ensureOutreachSchema();
  try {
    db.prepare(`
      INSERT INTO outreach_state (
        coach_id, priority, status, notes, skip_reason, last_contacted_at, updated_at
      )
      VALUES (
        @coachId, @priority, @status, @notes, @skipReason,
        CASE WHEN @status = 'sent' THEN datetime('now') ELSE NULL END,
        datetime('now')
      )
      ON CONFLICT(coach_id) DO UPDATE SET
        priority = excluded.priority,
        status = excluded.status,
        notes = excluded.notes,
        skip_reason = excluded.skip_reason,
        last_contacted_at = CASE
          WHEN excluded.status = 'sent' AND outreach_state.last_contacted_at IS NULL
          THEN datetime('now')
          ELSE outreach_state.last_contacted_at
        END,
        updated_at = datetime('now')
    `).run({ coachId, priority, status, notes, skipReason });
  } finally {
    db.close();
  }
}

export function createDailyBatch(limit = 50, date = new Date().toISOString().slice(0, 10)) {
  assertLocalOutreach();
  const db = ensureOutreachSchema();
  try {
    db.prepare(`
      UPDATE outreach_state
      SET status = 'new', batch_date = NULL, updated_at = datetime('now')
      WHERE status = 'queued' AND batch_date = ?
    `).run(date);

    const rows = db.prepare<OutreachCandidate>(`
      SELECT *
      FROM outreach_candidates
      WHERE outreach_status = 'new'
        AND email IS NOT NULL
        AND website IS NOT NULL
        AND website_status = 'live'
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

    const selected = rows
      .map((row) => ({ row, ...scoreCandidate(row) }))
      .sort((a, b) => b.score - a.score || a.row.id - b.row.id)
      .slice(0, limit);

    const queue = db.prepare(`
      INSERT INTO outreach_state (coach_id, priority, priority_reason, status, batch_date, updated_at)
      VALUES (?, ?, ?, 'queued', ?, datetime('now'))
      ON CONFLICT(coach_id) DO UPDATE SET
        priority = excluded.priority,
        priority_reason = excluded.priority_reason,
        status = 'queued',
        batch_date = excluded.batch_date,
        updated_at = datetime('now')
      WHERE outreach_state.status = 'new'
    `);
    const tx = db.transaction(() => {
      for (const item of selected) queue.run(item.row.id, item.score, item.reasons, date);
    });
    tx();
    return selected.length;
  } finally {
    db.close();
  }
}
