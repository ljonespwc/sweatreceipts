import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import {
  getOutreachCandidatesByIds,
  getNextUnsentGmailDrafts,
  getTrackedGmailThreads,
  updateGmailSync,
  upsertGmailDrafts,
  type GmailSyncRecord,
  type OutreachCandidate,
} from "./db";
import { DEFAULT_OUTREACH_EMAIL_TEMPLATE, renderOutreachEmail } from "./email-templates";

export const GMAIL_SCOPES = [
  "https://www.googleapis.com/auth/gmail.compose",
  "https://www.googleapis.com/auth/gmail.readonly",
] as const;
export const GMAIL_SCOPE = GMAIL_SCOPES.join(" ");

const TOKEN_PATH = join(
  process.cwd(),
  "scripts",
  "scrapers",
  "pn-directory",
  "data",
  "gmail-token.json",
);

type GmailToken = {
  access_token: string;
  refresh_token?: string;
  expires_at: number;
  scope?: string;
  token_type?: string;
};

type TokenResponse = {
  access_token?: string;
  refresh_token?: string;
  expires_in?: number;
  scope?: string;
  token_type?: string;
  error?: string;
  error_description?: string;
};

export class GmailAuthError extends Error {
  name = "GmailAuthError";
}

type DraftResponse = {
  id?: string;
  message?: {
    threadId?: string;
  };
};

type SendDraftResponse = {
  id?: string;
  threadId?: string;
};

type GmailThread = {
  messages?: {
    id: string;
    internalDate?: string;
    labelIds?: string[];
    payload?: {
      headers?: { name: string; value: string }[];
    };
  }[];
};

function gmailConfig(redirectUri?: string) {
  return {
    clientId: process.env.GOOGLE_GMAIL_CLIENT_ID ?? "",
    clientSecret: process.env.GOOGLE_GMAIL_CLIENT_SECRET ?? "",
    redirectUri: redirectUri || process.env.GOOGLE_GMAIL_REDIRECT_URI || "",
  };
}

export function hasGmailConfig(redirectUri?: string) {
  const config = gmailConfig(redirectUri);
  return Boolean(config.clientId && config.clientSecret && config.redirectUri);
}

function requireGmailConfig(redirectUri?: string) {
  const config = gmailConfig(redirectUri);
  if (!config.clientId || !config.clientSecret || !config.redirectUri) {
    throw new Error("Missing Gmail OAuth environment variables.");
  }
  return config;
}

async function readToken() {
  try {
    return JSON.parse(await readFile(TOKEN_PATH, "utf8")) as GmailToken;
  } catch {
    return null;
  }
}

async function writeToken(token: GmailToken) {
  await mkdir(dirname(TOKEN_PATH), { recursive: true });
  await writeFile(TOKEN_PATH, `${JSON.stringify(token, null, 2)}\n`, "utf8");
}

function tokenFromResponse(response: TokenResponse, previous?: GmailToken | null): GmailToken {
  if (!response.access_token) {
    throw new GmailAuthError(response.error_description || response.error || "Missing Gmail access token.");
  }

  const expiresIn = response.expires_in ?? 3600;
  return {
    access_token: response.access_token,
    refresh_token: response.refresh_token ?? previous?.refresh_token,
    expires_at: Date.now() + expiresIn * 1000 - 60_000,
    scope: response.scope ?? previous?.scope,
    token_type: response.token_type ?? previous?.token_type,
  };
}

export async function exchangeGmailCode(code: string, redirectUri: string) {
  const config = requireGmailConfig(redirectUri);
  const previous = await readToken();
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: config.clientId,
      client_secret: config.clientSecret,
      redirect_uri: config.redirectUri,
      grant_type: "authorization_code",
    }),
  });
  const payload = (await response.json()) as TokenResponse;
  if (!response.ok) {
    throw new Error(payload.error_description || payload.error || "Gmail token exchange failed.");
  }

  const token = tokenFromResponse(payload, previous);
  await writeToken(token);
  return token;
}

export async function isGmailConnected() {
  const token = await readToken();
  if (!token?.access_token && !token?.refresh_token) return false;

  try {
    await getAccessToken();
    return true;
  } catch (error) {
    if (isGmailAuthError(error)) return false;
    throw error;
  }
}

async function refreshAccessToken(token: GmailToken) {
  const config = requireGmailConfig();
  if (!token.refresh_token) {
    throw new Error("Gmail is missing a refresh token. Reconnect Gmail.");
  }

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: config.clientId,
      client_secret: config.clientSecret,
      refresh_token: token.refresh_token,
      grant_type: "refresh_token",
    }),
  });
  const payload = (await response.json()) as TokenResponse;
  if (!response.ok) {
    const message = payload.error_description || payload.error || "Gmail token refresh failed.";
    if (payload.error === "invalid_grant" || /expired|revoked/i.test(message)) {
      throw new GmailAuthError(message);
    }
    throw new Error(message);
  }

  const refreshed = tokenFromResponse(payload, token);
  await writeToken(refreshed);
  return refreshed.access_token;
}

async function getAccessToken() {
  const token = await readToken();
  if (!token) throw new GmailAuthError("Gmail is not connected.");
  if (token.access_token && token.expires_at > Date.now()) return token.access_token;
  return refreshAccessToken(token);
}

export function isGmailAuthError(error: unknown) {
  return error instanceof GmailAuthError;
}

function encodeHeader(value: string) {
  return value.replace(/[\r\n]/g, " ").trim();
}

function base64Url(value: string) {
  return Buffer.from(value, "utf8")
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function rawDraft(candidate: OutreachCandidate, templateKey: string) {
  const email = renderOutreachEmail(templateKey, candidate.name);
  const message = [
    `To: ${encodeHeader(candidate.email)}`,
    `Subject: ${encodeHeader(email.subject)}`,
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: 7bit",
    "",
    email.body,
  ].join("\r\n");

  return { raw: base64Url(message), email };
}

function headerValue(message: NonNullable<GmailThread["messages"]>[number], name: string) {
  return message.payload?.headers?.find((header) => header.name.toLowerCase() === name.toLowerCase())?.value ?? "";
}

function messageDate(message: NonNullable<GmailThread["messages"]>[number]) {
  const internalDate = Number(message.internalDate);
  if (Number.isFinite(internalDate) && internalDate > 0) return new Date(internalDate).toISOString();

  const date = Date.parse(headerValue(message, "Date"));
  return Number.isFinite(date) ? new Date(date).toISOString() : null;
}

function emailMatches(header: string, email: string) {
  return header.toLowerCase().includes(email.toLowerCase());
}

export async function createGmailDraftsForAssignments(assignments: { coachId: number; templateKey: string }[]) {
  const ids = assignments.map((assignment) => assignment.coachId);
  if (!ids.length) return { created: 0, skipped: 0 };

  const selectedOrder = new Map(ids.map((id, index) => [id, index]));
  const templateByCoachId = new Map(assignments.map((assignment) => [assignment.coachId, assignment.templateKey]));
  const candidates = getOutreachCandidatesByIds(ids)
    .filter((candidate) => candidate.email)
    .sort((a, b) => (selectedOrder.get(a.id) ?? 0) - (selectedOrder.get(b.id) ?? 0));
  const accessToken = await getAccessToken();
  let created = 0;
  const records = [];

  for (const candidate of candidates) {
    const draft = rawDraft(candidate, templateByCoachId.get(candidate.id) ?? DEFAULT_OUTREACH_EMAIL_TEMPLATE);
    const response = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/drafts", {
      method: "POST",
      headers: {
        authorization: `Bearer ${accessToken}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({ message: { raw: draft.raw } }),
    });

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(`Gmail draft creation failed for coach ${candidate.id}: ${response.status} ${detail}`);
    }
    const payload = (await response.json()) as DraftResponse;
    if (!payload.id || !payload.message?.threadId) {
      throw new Error(`Gmail draft response was missing tracking IDs for coach ${candidate.id}.`);
    }
    records.push({
      coachId: candidate.id,
      draftId: payload.id,
      threadId: payload.message.threadId,
      toEmail: candidate.email,
      templateKey: draft.email.key,
      subject: draft.email.subject,
      body: draft.email.body,
    });
    created += 1;
  }

  upsertGmailDrafts(records);
  return { created, skipped: ids.length - candidates.length };
}

export async function sendNextGmailDrafts(limit = 15) {
  const drafts = getNextUnsentGmailDrafts(limit);
  if (!drafts.length) return { sent: 0 };

  const accessToken = await getAccessToken();
  const updates: GmailSyncRecord[] = [];

  for (const draft of drafts) {
    const response = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/drafts/send", {
      method: "POST",
      headers: {
        authorization: `Bearer ${accessToken}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({ id: draft.draft_id }),
    });

    if (!response.ok) {
      if (updates.length) updateGmailSync(updates);
      const detail = await response.text();
      throw new Error(`Gmail draft send failed for coach ${draft.coach_id}: ${response.status} ${detail}`);
    }

    const payload = (await response.json()) as SendDraftResponse;
    updates.push({
      coachId: draft.coach_id,
      sentAt: new Date().toISOString(),
      repliedAt: null,
    });

    if (payload.threadId && payload.threadId !== draft.thread_id) {
      console.warn(`Gmail sent draft ${draft.draft_id} with a different thread id: ${payload.threadId}`);
    }
  }

  updateGmailSync(updates);
  return { sent: updates.length };
}

export async function syncTrackedGmailThreads() {
  const tracked = getTrackedGmailThreads(500);
  if (!tracked.length) return { checked: 0, sent: 0, replied: 0 };

  const accessToken = await getAccessToken();
  const updates: GmailSyncRecord[] = [];
  let sent = 0;
  let replied = 0;

  for (const item of tracked) {
    const url = new URL(`https://gmail.googleapis.com/gmail/v1/users/me/threads/${item.thread_id}`);
    url.searchParams.set("format", "metadata");
    url.searchParams.append("metadataHeaders", "From");
    url.searchParams.append("metadataHeaders", "To");
    url.searchParams.append("metadataHeaders", "Date");

    const response = await fetch(url, {
      headers: { authorization: `Bearer ${accessToken}` },
    });
    if (response.status === 404) {
      updates.push({ coachId: item.coach_id, sentAt: item.sent_at, repliedAt: item.replied_at });
      continue;
    }
    if (!response.ok) {
      const detail = await response.text();
      throw new Error(`Gmail thread sync failed for coach ${item.coach_id}: ${response.status} ${detail}`);
    }

    const thread = (await response.json()) as GmailThread;
    let sentAt = item.sent_at;
    let repliedAt = item.replied_at;

    for (const message of thread.messages ?? []) {
      const labelIds = message.labelIds ?? [];
      const from = headerValue(message, "From");
      const date = messageDate(message);
      if (!date) continue;

      if (!sentAt && labelIds.includes("SENT")) {
        sentAt = date;
      }
      if (!repliedAt && labelIds.includes("INBOX") && emailMatches(from, item.to_email)) {
        repliedAt = date;
      }
    }

    if (sentAt !== item.sent_at || repliedAt !== item.replied_at) {
      if (sentAt !== item.sent_at) sent += 1;
      if (repliedAt !== item.replied_at) replied += 1;
    }
    updates.push({ coachId: item.coach_id, sentAt, repliedAt });
  }

  updateGmailSync(updates);
  return { checked: tracked.length, sent, replied };
}
