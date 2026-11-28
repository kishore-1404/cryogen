# Dependency Decisions

All dependencies are pinned in `package.json` and `pnpm-lock.yaml`. See [ecosystem-evaluation.md](./research/ecosystem-evaluation.md) for full star counts, licenses, and verification dates (2026-11-28).

## Core Stack (Installed)
- `astro@7.4.13`, `@astrojs/react@7.1.9`, `@astrojs/mdx@8.1.6`, `@astrojs/rss`, `@astrojs/sitemap`
- `react@19.3.1`, `react-dom@19.3.1`, `motion@14.14.0`
- `tailwindcss@4.3.5`, `@tailwindcss/vite@4.3.5`, `@base-ui/react@1.9.0`, `lucide-react`
- `astro-expressive-code@0.44.4`, `remark-math`, `rehype-katex`, `katex`, `pagefind@1.6.0`
- `@fontsource/ibm-plex-serif`, `@fontsource-variable/ibm-plex-sans`, `@fontsource/ibm-plex-mono`
- `likec4@1.61.1` (MIT) — structured software architecture DSL, validation, TS model codegen, and interactive React views
- `konva@10.11.0`, `react-konva@19.3.2` (MIT) — high-DPI 2D Canvas scene graph for React 19 islands

## Tooling & Verification (Dev)
- `@terrastruct/d2@0.2.0` (MPL-2.0) — build-time WASM compiler for declarative D2 diagrams (zero client runtime)
- `diagrams==0.25.1`, `graphviz==0.20.3` (MIT/EPL, pinned in `pyproject.toml`, run via `.venv-viz` + `.tools/graphviz` at build time)
- `@biomejs/biome@2.6.9`, `@astrojs/check`, `typescript`, `vitest`, `playwright@1.65.1`, `@axe-core/playwright`

## Deferred / Selective
- `@xyflow/react`, `elkjs`, `mafs`, `@observablehq/plot` are approved in [ecosystem-evaluation.md](./research/ecosystem-evaluation.md) and [renderer-matrix.md](./research/renderer-matrix.md) and installed only on demand.
- `pixijs`, `motion-canvas`, and `codehike` were evaluated and deferred/rejected in [renderer-matrix.md](./research/renderer-matrix.md).
