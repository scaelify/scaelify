import { createHash } from "node:crypto";

const LIMIT = 5;
const WINDOW_SECONDS = 10 * 60;
const WINDOW_MS = WINDOW_SECONDS * 1000;
const MAX_LOCAL_KEYS = 1000;

type Bucket = { count: number; resetAt: number };
type RateLimitResult = { allowed: boolean; retryAfterSeconds: number };

const localBuckets = new Map<string, Bucket>();

const rateLimitScript = `
local count = redis.call("INCR", KEYS[1])
if count == 1 then
  redis.call("EXPIRE", KEYS[1], ARGV[1])
end
return { count, redis.call("TTL", KEYS[1]) }
`;

function localRateLimit(key: string, now: number): RateLimitResult {
  let bucket = localBuckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    if (localBuckets.size >= MAX_LOCAL_KEYS) {
      localBuckets.forEach((existingBucket, existingKey) => {
        if (existingBucket.resetAt <= now) localBuckets.delete(existingKey);
      });
      if (localBuckets.size >= MAX_LOCAL_KEYS) {
        const oldestKey = localBuckets.keys().next().value as string | undefined;
        if (oldestKey) localBuckets.delete(oldestKey);
      }
    }
    bucket = { count: 0, resetAt: now + WINDOW_MS };
    localBuckets.set(key, bucket);
  }

  bucket.count += 1;
  return {
    allowed: bucket.count <= LIMIT,
    retryAfterSeconds: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
  };
}

async function distributedRateLimit(key: string, url: string, token: string): Promise<RateLimitResult> {
  const response = await fetch(url.replace(/\/+$/, ""), {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(["EVAL", rateLimitScript, "1", key, String(WINDOW_SECONDS)]),
    signal: AbortSignal.timeout(3000),
  });
  if (!response.ok) throw new Error(`Rate-limit store answered ${response.status}`);

  const payload: unknown = await response.json();
  if (!payload || typeof payload !== "object" || !("result" in payload) || !Array.isArray(payload.result)) {
    throw new Error("Rate-limit store returned an invalid result");
  }
  const [count, ttl] = payload.result;
  if (typeof count !== "number" || typeof ttl !== "number") {
    throw new Error("Rate-limit store returned invalid counters");
  }

  return { allowed: count <= LIMIT, retryAfterSeconds: Math.max(1, ttl) };
}

export async function checkEnquiryRateLimit(clientIp: string): Promise<RateLimitResult> {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (Boolean(url) !== Boolean(token)) {
    throw new Error("Both Upstash REST environment variables must be configured together");
  }

  const clientKey = `enquiry:${createHash("sha256").update(clientIp).digest("hex")}`;
  if (url && token) return distributedRateLimit(clientKey, url, token);
  return localRateLimit(clientKey, Date.now());
}
