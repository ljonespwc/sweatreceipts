/* ============================================
   RECEIPT PRINTER — Upstash Redis REST helper
   --------------------------------------------
   Thin wrapper over the Upstash REST API (no SDK
   dependency). Returns null when Upstash isn't
   configured so callers can fall back to dev-only
   behavior.
   ============================================ */

type RedisCommand = (string | number)[];

function config() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url, token } : null;
}

export function redisAvailable(): boolean {
  return config() !== null;
}

/** Run a single command, e.g. ["SET", key, value, "EX", 300]. */
export async function redis(command: RedisCommand): Promise<unknown> {
  const conf = config();
  if (!conf) throw new Error("Upstash Redis is not configured.");

  const response = await fetch(conf.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${conf.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
  });

  if (!response.ok) {
    throw new Error(`Redis command failed: ${response.status}`);
  }

  const data = (await response.json()) as { result?: unknown; error?: string };
  if (data.error) throw new Error(`Redis error: ${data.error}`);
  return data.result;
}
