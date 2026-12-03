import type { APIRoute } from "astro";
import { getClientIP, getRedisClient } from "@/lib/rateLimit";

export const prerender = false;

const REDIS_KEY = "last_visitor";
const COOKIE_NAME = "visitor_cooldown";
const COOLDOWN_SECONDS = 30 * 60;

interface LastVisitor {
  city: string;
  country: string;
  countryCode: string;
  visitedAt: string;
}

function hasCooldownCookie(request: Request): boolean {
  const cookieHeader = request.headers.get("cookie") || "";
  return cookieHeader.includes(`${COOKIE_NAME}=`);
}

function cooldownCookieHeader(request: Request): string {
  const isHttps = request.url.startsWith("https://") || request.headers.get("x-forwarded-proto") === "https";
  return `${COOKIE_NAME}=1; Path=/; Max-Age=${COOLDOWN_SECONDS}; SameSite=Lax${isHttps ? "; Secure" : ""}`;
}

async function geolocate(
  ip: string,
): Promise<{ city: string; country: string; countryCode: string } | null> {
  if (ip === "127.0.0.1" || ip === "::1" || ip.startsWith("192.168.") || ip.startsWith("10.")) {
    return null;
  }

  try {
    const customBase = import.meta.env.IP_GEOLOCATION_API_URL;
    const url = customBase
      ? `${customBase.replace(/\/$/, "")}/${encodeURIComponent(ip)}?fields=city,country,countryCode`
      : `https://ipwho.is/${encodeURIComponent(ip)}`;
    const apiKey = import.meta.env.IP_GEOLOCATION_API_KEY;
    const headers: Record<string, string> = {};
    if (apiKey) headers["Authorization"] = `Bearer ${apiKey}`;

    const res = await fetch(url, { headers, signal: AbortSignal.timeout(5000) });
    if (!res.ok) return null;

    const data = await res.json();
    if (data.status === "fail" || data.success === false || !data.city) return null;

    const city = String(data.city).trim().slice(0, 60);
    const country = String(data.country || "Unknown").trim().slice(0, 60);
    const rawCode = data.countryCode || data.country_code || "XX";
    const countryCode = String(rawCode).trim().toUpperCase().slice(0, 4);

    if (!city) return null;
    return { city, country, countryCode };
  } catch {
    return null;
  }
}

async function recordVisitor(request: Request): Promise<LastVisitor | null> {
  const redis = getRedisClient();
  if (!redis) return null;

  const ip = getClientIP(request);
  const geo = await geolocate(ip);
  if (!geo) return null;

  const visitor: LastVisitor = {
    city: geo.city,
    country: geo.country,
    countryCode: geo.countryCode,
    visitedAt: new Date().toISOString(),
  };

  await redis.set(REDIS_KEY, visitor);
  return visitor;
}

async function getLastVisitor(): Promise<LastVisitor | null> {
  const redis = getRedisClient();
  if (!redis) return null;
  return redis.get<LastVisitor>(REDIS_KEY);
}

function jsonResponse(data: unknown, status = 200, extraHeaders?: Record<string, string>) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

export const GET: APIRoute = async ({ request }) => {
  try {
    let visitor = await getLastVisitor();

    if (!hasCooldownCookie(request)) {
      const recorded = await recordVisitor(request);
      if (recorded) visitor = recorded;
      return jsonResponse({ visitor }, 200, {
        "Set-Cookie": cooldownCookieHeader(request),
      });
    }

    return jsonResponse({ visitor });
  } catch (err) {
    console.error("Visitor API error:", err);
    return jsonResponse({ visitor: null }, 200);
  }
};

export const POST: APIRoute = async ({ request }) => {
  try {
    if (hasCooldownCookie(request)) {
      const visitor = await getLastVisitor();
      return jsonResponse({ visitor });
    }

    const visitor = await recordVisitor(request);
    return jsonResponse({ visitor }, 200, {
      "Set-Cookie": cooldownCookieHeader(request),
    });
  } catch (err) {
    console.error("Visitor API error:", err);
    return jsonResponse({ visitor: null }, 200);
  }
};
