---
name: publishing
description: Integrate MDX articles with validated metadata, references, KaTeX math, Expressive Code, Pagefind search, and RSS/sitemap publication gates.
---

# Publishing

## Checklist
1. Article placed in `src/content/articles/<slug>.mdx` with complete frontmatter matching `src/content.config.ts`.
2. `draft: true` articles are excluded from public listings, RSS (`/rss.xml`), and Pagefind indexing (`data-pagefind-ignore` or build exclusion).
3. Static prose and Expressive Code blocks render with zero JS; interactive widgets use `client:visible`.
4. Run `node scripts/validate-articles.mjs` and `pnpm build` to verify Pagefind indexing, RSS generation, and zero broken links.
