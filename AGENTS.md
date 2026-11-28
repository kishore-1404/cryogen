# Cryogen Agent Navigation Map

Cryogen is an independent, visual-first technical publication and interactive engineering laboratory built as an agent-native software factory.

## Non-Negotiable Rules

- **Supreme Authority:** Read [CONSTITUTION.md](./CONSTITUTION.md) before making architectural, editorial, or policy decisions.
- **Stack Decisions:** Astro 7 (static-first), MDX, React 19 islands, Motion 14, Tailwind CSS 4, shadcn/ui + Base UI, IBM Plex typography, Cobalt & Paper theme, Cloudflare Workers, `pnpm`.
- **Simulation Boundary:** Pure deterministic simulation logic lives in `src/lib/simulations/` with zero React/DOM dependencies.
- **No Unverified Claims:** Never declare success from file creation alone. Run verification commands and inspect rendered browser output.

## Authoritative Knowledge Map

- **Documentation Index:** [docs/INDEX.md](./docs/INDEX.md)
- **Architecture & ADRs:** [docs/architecture.md](./docs/architecture.md) & [docs/adr/](./docs/adr/)
- **Design System & Visual Intelligence:** [docs/design-system.md](./docs/design-system.md) & [docs/research/design-intelligence.md](./docs/research/design-intelligence.md)
- **Workflows & Specs:** [docs/agent-workflows.md](./docs/agent-workflows.md) & [specs/TEMPLATE.md](./specs/TEMPLATE.md)
- **Tool & MCP Manifest:** [docs/tools-manifest.json](./docs/tools-manifest.json)

## Discovery Commands

- **Discover Skills:** Inspect `.agents/skills/*/SKILL.md` (and provenance in `.agents/skills-lock.json`).
- **Discover Components:** Run `pnpm registry:query <term>` or inspect `src/registry/components.json` BEFORE creating any new UI or visualization component.

## Verification Commands

- **Quick Check (lint + typecheck + unit tests):** `pnpm verify:quick`
- **Full Verification Harness:** `pnpm verify` (lint, typecheck, doc links, registry, article validation, unit/invariant tests, production build, Playwright E2E + axe-core + visual QA).
- **Visual QA Only:** `pnpm verify:visual`

## Initiating & Resuming Work

- **New Article / Visualization / Feature / Bug Fix:** Follow the corresponding workflow in [docs/agent-workflows.md](./docs/agent-workflows.md) and create/update a spec in `specs/` for substantial tasks.
- **Resuming Interrupted Work:** Check `git status`, `git log -n 5`, and [docs/execution-plan.md](./docs/execution-plan.md).
- **Reporting Completion:** State only observed files, symbol names, build outputs, and post-edit test/visual-QA results.
