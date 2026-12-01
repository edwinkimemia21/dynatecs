import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const RATE_LIMIT = 5;
const RATE_WINDOW_SEC = 600; // 10 minutes

// In-memory fallback (per instance, best-effort)
const memoryHits = new Map<string, number[]>();

function memoryCheck(ip: string): { success: boolean; remaining: number } {
  const now = Date.now();
  const cutoff = now - RATE_WINDOW_SEC * 1000;
  const hits = (memoryHits.get(ip) || []).filter((t) => t > cutoff);
  if (hits.length >= RATE_LIMIT) {
    return { success: false, remaining: 0 };
  }
  hits.push(now);
  memoryHits.set(ip, hits);
  return { success: true, remaining: RATE_LIMIT - hits.length };
}

// Clean up memory map every minute
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const cutoff = Date.now() - RATE_WINDOW_SEC * 1000;
    for (const [ip, times] of memoryHits) {
      const alive = times.filter((t) => t > cutoff);
      if (alive.length === 0) memoryHits.delete(ip);
      else memoryHits.set(ip, alive);
    }
  }, 60_000).unref?.();
}

let ratelimiter: Ratelimit | null = null;

function getRatelimiter(): Ratelimit | null {
  if (ratelimiter) return ratelimiter;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  try {
    const redis = new Redis({ url, token });
    ratelimiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(RATE_LIMIT, `${RATE_WINDOW_SEC} s`),
      analytics: true,
      prefix: "dynatec:ratelimit",
    });
    return ratelimiter;
  } catch {
    return null;
  }
}

export async function checkRateLimit(ip: string): Promise<{ success: boolean; remaining?: number; reset?: number }> {
  const limiter = getRatelimiter();
  if (limiter) {
    try {
      const result = await limiter.limit(ip);
      return { success: result.success, remaining: result.remaining, reset: result.reset };
    } catch {
      // fallback to memory on redis failure
      return memoryCheck(ip);
    }
  }
  return memoryCheck(ip);
}

export const RATE_LIMIT_CONFIG = { limit: RATE_LIMIT, windowSec: RATE_WINDOW_SEC };
