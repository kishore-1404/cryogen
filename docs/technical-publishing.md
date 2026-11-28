# Technical Publishing Engine

## Content Collections (`src/content.config.ts`)
Articles live in `src/content/articles/*.mdx` and require validated frontmatter:
- `title`, `description`, `publishedAt`, `updatedAt` (optional)
- `author` (default: Cryogen Editorial), `topic`, `tags`, `series` (optional `{ name, order }`)
- `draft` (boolean; drafts are excluded from production listings, RSS, and Pagefind search)
- `license` (default: `CC BY 4.0`), `canonicalUrl` (optional), `references` (array of `{ title, author, url, year }`)

## Rendering Pipeline
- **Code Blocks:** `astro-expressive-code` (Shiki-backed) for zero-JS syntax highlighting, line markers, diffs, and copy buttons.
- **Mathematics:** `remark-math` + `rehype-katex` with self-hosted KaTeX CSS.
- **Search:** `pagefind` indexes `./dist` after `astro build` (excluding draft pages).
- **Feeds & Metadata:** `@astrojs/rss` (`/rss.xml`), `@astrojs/sitemap`, Open Graph meta tags, and JSON-LD `TechArticle` structured data.
- **Reading Time:** Derived deterministically from word count (~220 wpm) + figure inspection allowance.
