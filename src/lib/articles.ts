import { type CollectionEntry, getCollection } from "astro:content";

export type ArticleEntry = CollectionEntry<"articles">;

/** Estimate reading time in minutes (~220 words per minute + interactive allowance). */
export function estimateReadingTime(body: string | undefined): number {
  if (!body) return 1;
  const plain = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const words = plain ? plain.split(" ").length : 0;
  const interactiveTags = (
    body.match(
      /<(Demo|DistributedLocksLab|BTreeLab|LoadBalancerLab|WalLab|JobClaimingLab|LinearTransformLab|CodeWalkthrough|Timeline|Stepper)/g,
    ) ?? []
  ).length;
  return Math.max(1, Math.ceil(words / 220) + interactiveTags * 2);
}

/** Return published articles sorted newest first (excludes drafts in production). */
export async function getPublishedArticles(): Promise<ArticleEntry[]> {
  const all = await getCollection("articles");
  return all
    .filter((entry) => !entry.data.draft)
    .sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

/** Format a Date in clean ISO-adjacent editorial style. */
export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
