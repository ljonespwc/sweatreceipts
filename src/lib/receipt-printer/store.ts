/* ============================================
   RECEIPT PRINTER — render job store
   --------------------------------------------
   The export API stashes a render job under a
   random token; the bare /print/render/[token]
   page reads it back. Jobs are ephemeral by
   design (5-minute TTL) — client photos are
   never persisted anywhere else.

   Uses Upstash Redis in production. Falls back
   to an in-process map when Upstash env vars are
   absent (local dev without .env.local).
   ============================================ */

import { randomUUID } from "crypto";
import { redis, redisAvailable } from "./redis";
import type { RenderJob } from "./schema";

const TTL_SECONDS = 300;
const KEY_PREFIX = "receipt:render:";

// Dev fallback — keyed on globalThis so the API route bundle and the
// render page bundle share one map in the dev server.
type MemoryStore = Map<string, { job: RenderJob; expiresAt: number }>;
const memory: MemoryStore = ((
  globalThis as { __receiptRenderJobs?: MemoryStore }
).__receiptRenderJobs ??= new Map());

export async function stashRenderJob(job: RenderJob): Promise<string> {
  const token = randomUUID();

  if (redisAvailable()) {
    await redis([
      "SET",
      KEY_PREFIX + token,
      JSON.stringify(job),
      "EX",
      TTL_SECONDS,
    ]);
  } else {
    console.warn("[receipt-printer] Upstash not configured — using in-memory render store (dev only).");
    memory.set(token, { job, expiresAt: Date.now() + TTL_SECONDS * 1000 });
    for (const [key, entry] of memory) {
      if (entry.expiresAt < Date.now()) memory.delete(key);
    }
  }

  return token;
}

export async function readRenderJob(token: string): Promise<RenderJob | null> {
  // Token always comes from a URL segment — keep key construction safe.
  if (!/^[0-9a-f-]{36}$/.test(token)) return null;

  if (redisAvailable()) {
    const raw = await redis(["GET", KEY_PREFIX + token]);
    if (typeof raw !== "string") return null;
    try {
      return JSON.parse(raw) as RenderJob;
    } catch {
      return null;
    }
  }

  const entry = memory.get(token);
  if (!entry || entry.expiresAt < Date.now()) return null;
  return entry.job;
}
