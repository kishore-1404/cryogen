# Cryogen

**Cryogen** is an independent, visual-first technical publication and interactive engineering laboratory built as an agent-native software factory.

- **Production URL:** https://blog.cryogen.dpdns.org
- **Code License:** MIT ([LICENSE](./LICENSE))
- **Article License:** CC BY 4.0 ([LICENSE-CONTENT](./LICENSE-CONTENT))

## Stack

- **Publishing:** Astro 7 (static-first), MDX, Expressive Code, KaTeX, Pagefind
- **Interactive UI:** React 19 islands (`client:visible`), Motion 14, Tailwind CSS 4, Base UI + shadcn/ui
- **Visualizations:** LikeC4 (`<ArchitectureView />`), D2 (`<Diagram />`), Mingrammer Diagrams (`<Infrastructure />`), Konva + React Konva (`<CanvasScene />`)
- **Hosting:** Cloudflare Workers Static Assets (`cloudflare.config.ts`)

## Local Development

```bash
pnpm install --frozen-lockfile
pnpm dev
```

## Authoring & Visual Pipeline

1. Discover reusable components: `pnpm registry:query <term>`
2. Author articles in `src/content/articles/*.mdx` and diagrams in `src/diagrams/{likec4,d2,infra}/`.
3. Compile diagrams: `pnpm viz:build`
4. Run full verification (lint, typecheck, docs, registry, viz, unit tests, build, Playwright E2E, axe-core, visual QA):

```bash
pnpm verify
```

## Deployment

See [docs/operations.md](./docs/operations.md) for production deployment, rollback, and disaster recovery runbooks.
