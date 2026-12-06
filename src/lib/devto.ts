export const DEVTO_USERNAME = "themehedihq";
export const DEVTO_PROFILE_URL = `https://dev.to/${DEVTO_USERNAME}`;

/**
 * Forem/DEV.to Fastly CDN caches static public API query strings for hours.
 * Rotating `per_page` across 30..101 every 25 minutes spans a 30-hour window
 * so new posts surface automatically without waiting on stale edge caches.
 */
function buildPublicLatestUrl(): string {
  const bucket25m = Math.floor(Date.now() / (25 * 60 * 1000));
  const perPage = 30 + (bucket25m % 72);
  return `https://dev.to/api/articles/latest?username=${DEVTO_USERNAME}&per_page=${perPage}`;
}

export interface DevToArticle {
  id: number;
  title: string;
  description: string;
  url: string;
  publishedAt: Date;
  coverImage: string | null;
  readingTimeMinutes: number;
  tags: string[];
  category: "Frontend" | "Backend & TS" | "Career" | "Engineering";
  reactionsCount: number;
}

export interface DevToFetchResult {
  articles: DevToArticle[];
  error: boolean;
}

interface RawDevToArticle {
  id?: unknown;
  title?: unknown;
  description?: unknown;
  url?: unknown;
  published_at?: unknown;
  cover_image?: unknown;
  social_image?: unknown;
  reading_time_minutes?: unknown;
  tag_list?: unknown;
  public_reactions_count?: unknown;
}

function resolveCategory(tags: string[]): DevToArticle["category"] {
  const normalized = tags.map((t) => t.toLowerCase());
  if (normalized.some((t) => ["career", "careerdevelopment", "hiring", "productivity"].includes(t))) {
    return "Career";
  }
  if (normalized.some((t) => ["node", "nodejs", "typescript", "nestjs", "postgres", "postgresql", "backend", "api"].includes(t))) {
    return "Backend & TS";
  }
  if (normalized.some((t) => ["react", "nextjs", "reactjsdevelopment", "css", "tailwind", "frontend"].includes(t))) {
    return "Frontend";
  }
  return "Engineering";
}

/**
 * Fetches published articles for Mehedi Hasan from the DEV.to public API.
 * Uses a bounded timeout and never throws so SSR routes degrade cleanly.
 */
export async function fetchDevToArticles(): Promise<DevToFetchResult> {
  try {
    const devtoApiKey = import.meta.env.DEVTO_API_KEY?.trim();
    const requestUrl = devtoApiKey
      ? "https://dev.to/api/articles/me/published?per_page=30"
      : buildPublicLatestUrl();
    const headers: Record<string, string> = {
      Accept: "application/vnd.forem.api-v1+json",
      "User-Agent": "mehedi-hasan.me-portfolio",
    };
    if (devtoApiKey) {
      headers["api-key"] = devtoApiKey;
    }

    let response = await fetch(requestUrl, {
      headers,
      signal: AbortSignal.timeout(5000),
    });

    // Fall back to the public latest endpoint if an optional API key fails
    if (!response.ok && devtoApiKey) {
      response = await fetch(buildPublicLatestUrl(), {
        headers: {
          Accept: "application/vnd.forem.api-v1+json",
          "User-Agent": "mehedi-hasan.me-portfolio",
        },
        signal: AbortSignal.timeout(5000),
      });
    }

    if (!response.ok) {
      return { articles: [], error: true };
    }

    const raw = (await response.json()) as unknown;
    if (!Array.isArray(raw)) {
      return { articles: [], error: true };
    }

    const articles: DevToArticle[] = [];
    for (const item of raw as RawDevToArticle[]) {
      if (typeof item.title !== "string" || typeof item.url !== "string") continue;

      const parsedDate =
        typeof item.published_at === "string" ? new Date(item.published_at) : new Date();
      const validDate = Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate;

      const tags = Array.isArray(item.tag_list)
        ? item.tag_list.filter((t): t is string => typeof t === "string" && t.trim().length > 0)
        : typeof item.tag_list === "string"
          ? item.tag_list
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean)
          : [];

      const coverCandidate =
        typeof item.cover_image === "string" && item.cover_image.trim()
          ? item.cover_image.trim()
          : typeof item.social_image === "string" && item.social_image.trim()
            ? item.social_image.trim()
            : null;

      articles.push({
        id: typeof item.id === "number" ? item.id : articles.length + 1,
        title: item.title.trim(),
        description: typeof item.description === "string" ? item.description.trim() : "",
        url: item.url.trim(),
        publishedAt: validDate,
        coverImage: coverCandidate,
        readingTimeMinutes:
          typeof item.reading_time_minutes === "number" && item.reading_time_minutes > 0
            ? item.reading_time_minutes
            : 1,
        tags,
        category: resolveCategory(tags),
        reactionsCount:
          typeof item.public_reactions_count === "number" ? item.public_reactions_count : 0,
      });
    }

    articles.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());

    return { articles, error: false };
  } catch {
    return { articles: [], error: true };
  }
}
