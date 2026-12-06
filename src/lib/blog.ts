import { type CollectionEntry, getCollection } from "astro:content";

/**
 * Returns published MDX/Markdown blog posts resolved for the requested locale (`en` or `bn`),
 * falling back to English entries for slugs without a Bengali translation, sorted newest-first.
 */
export async function getLocalizedBlogPosts(
  locale: string = "en"
): Promise<CollectionEntry<"blog">[]> {
  const allPosts = await getCollection("blog");
  const bnPosts = allPosts.filter((p) => p.id.startsWith("bn/"));
  const enPosts = allPosts.filter((p) => !p.id.startsWith("bn/"));

  const resolved =
    locale === "bn"
      ? Array.from(
          new Set([
            ...bnPosts.map((p) => p.id.replace(/^bn\//, "")),
            ...enPosts.map((p) => p.id),
          ])
        ).map((slug) => {
          const bn = bnPosts.find((p) => p.id === `bn/${slug}`);
          return bn || enPosts.find((p) => p.id === slug)!;
        })
      : enPosts;

  return resolved.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/**
 * Estimates reading time in minutes from raw Markdown/MDX body content.
 */
export function estimateReadingTimeMinutes(body?: string): number {
  if (!body) return 1;
  const wordCount = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(wordCount / 200));
}
