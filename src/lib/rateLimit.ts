import { Redis } from "@upstash/redis";

let redisClient: Redis | null | undefined;

/**
 * Lazily returns an Upstash Redis client when credentials are configured.
 */
export function getRedisClient(): Redis | null {
  if (redisClient !== undefined) return redisClient;

  const url = import.meta.env.UPSTASH_REDIS_REST_URL;
  const token = import.meta.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    redisClient = null;
    return null;
  }

  try {
    redisClient = new Redis({ url, token });
  } catch {
    redisClient = null;
  }
  return redisClient;
}

const inMemoryRateLimits = new Map<string, number[]>();

/**
 * Extracts best-effort client IP from forwarding headers.
 */
export function getClientIP(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "127.0.0.1";
}

/**
 * Sliding-window rate limiter backed by Upstash Redis with in-memory fallback.
 */
export async function isRateLimited(
  namespace: string,
  ip: string,
  maxRequests: number,
  windowSeconds: number
): Promise<boolean> {
  const redis = getRedisClient();
  if (redis) {
    try {
      const key = `ratelimit:${namespace}:${ip}`;
      const count = await redis.incr(key);
      if (count === 1) {
        await redis.expire(key, windowSeconds);
      }
      return count > maxRequests;
    } catch {
      // Fallback to in-memory if Redis temporarily fails
    }
  }

  const now = Date.now();
  const windowMs = windowSeconds * 1000;
  const bucketKey = `${namespace}:${ip}`;
  const timestamps = inMemoryRateLimits.get(bucketKey) || [];
  const valid = timestamps.filter((t) => now - t < windowMs);

  if (valid.length >= maxRequests) {
    return true;
  }

  valid.push(now);
  inMemoryRateLimits.set(bucketKey, valid);

  if (inMemoryRateLimits.size > 1000) {
    for (const [k, list] of inMemoryRateLimits.entries()) {
      if (list.every((t) => now - t >= windowMs)) {
        inMemoryRateLimits.delete(k);
      }
    }
  }

  return false;
}
