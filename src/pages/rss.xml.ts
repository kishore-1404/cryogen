import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPublishedArticles } from "@/lib/articles";

export async function GET(context: APIContext) {
  const articles = await getPublishedArticles();
  return rss({
    title: "Cryogen",
    description: "Visual-first engineering articles and interactive laboratories.",
    site: context.site ?? "https://cryogen.pages.dev",
    items: articles.map((article) => ({
      title: article.data.title,
      pubDate: article.data.publishedAt,
      description: article.data.description,
      link: `/articles/${article.id}/`,
    })),
  });
}
