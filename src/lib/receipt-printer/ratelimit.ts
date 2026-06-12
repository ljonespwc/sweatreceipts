/* ============================================
   RECEIPT PRINTER — daily render rate limit
   --------------------------------------------
   Plain Redis counter per IP per UTC day. Stops
   scripted abuse; invisible to humans. Allows
   everything when Upstash isn't configured
   (local dev) — production always has the env.
   ============================================ */

import { redis, redisAvailable } from "./redis";

const DAILY_LIMIT = 10;

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

/** True when this render is allowed; false once the IP hits the daily cap. */
export async function allowRender(ip: string): Promise<boolean> {
  if (!redisAvailable()) return true;

  const day = new Date().toISOString().slice(0, 10);
  const key = `receipt:rate:${day}:${ip}`;

  try {
    const count = (await redis(["INCR", key])) as number;
    if (count === 1) {
      await redis(["EXPIRE", key, 60 * 60 * 24]);
    }
    return count <= DAILY_LIMIT;
  } catch (err) {
    // A Redis hiccup shouldn't take the free tool down.
    console.error("[receipt-printer] rate limit check failed:", err);
    return true;
  }
}
