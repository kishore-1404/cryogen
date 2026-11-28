# Cryogen

**Cryogen** is an independent, visual-first technical publication and interactive engineering laboratory built as an agent-native software factory.

- **Architecture:** Static-first Astro 7 + MDX + React 19 islands + Motion 14 + Tailwind CSS 4 + Base UI (`shadcn/ui`) + Cloudflare Workers Static Assets.
- **Design System:** Cobalt & Paper (`IBM Plex Serif`, `IBM Plex Sans`, `IBM Plex Mono`).
- **Licenses:** Source code is [MIT](./LICENSE); original articles are [CC BY 4.0](./LICENSE-CONTENT); brand assets are all rights reserved.

## Quickstart

```bash
pnpm install
pnpm dev
```

## Verification

```bash
pnpm verify:quick   # lint, typecheck, doc links, registry, article validation, unit tests
pnpm verify         # full verification including production build, Playwright E2E, axe-core, and visual QA
```

## Agent Entry Point
Start at [AGENTS.md](./AGENTS.md) and [CONSTITUTION.md](./CONSTITUTION.md).
