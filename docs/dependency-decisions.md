# Dependency Decisions

All dependencies are pinned in `package.json` and `pnpm-lock.yaml`. See [ecosystem-evaluation.md](./research/ecosystem-evaluation.md) for full star counts, licenses, and verification dates (2026-11-28).

## Core Stack (Installed)
- `astro@7.4.13`, `@astrojs/react@7.1.9`, `@astrojs/mdx@8.1.6`, `@astrojs/rss`, `@astrojs/sitemap`
- `react@19.3.1`, `react-dom@19.3.1`, `motion@14.14.0`
- `tailwindcss@4.3.5`, `@tailwindcss/vite@4.3.5`, `@base-ui/react@1.9.0`, `lucide-react`
- `astro-expressive-code@0.44.4`, `remark-math`, `rehype-katex`, `katex`, `pagefind@1.6.0`
- `@fontsource/ibm-plex-serif`, `@fontsource-variable/ibm-plex-sans`, `@fontsource/ibm-plex-mono`

## Tooling & Verification (Dev)
- `@biomejs/biome@2.6.9`, `@astrojs/check`, `typescript`, `vitest`, `playwright@1.65.1`, `@axe-core/playwright`

## Deferred / Selective
- `@xyflow/react`, `elkjs`, `mafs`, `@observablehq/plot`, `d2` are approved in [ecosystem-evaluation.md](./research/ecosystem-evaluation.md) and installed only when an article or lab component requires them, keeping bundle size and install footprint lean.
- `codehike` was evaluated and deferred in favor of a lightweight native `<CodeWalkthrough>` component integrated with Expressive Code / static highlighting.
