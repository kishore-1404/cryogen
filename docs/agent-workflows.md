# Agent Workflows

Follow the matching workflow for each task category. Never skip verification.

## 1. New Article
`discover domain skills` (`domain-engineering-packs`, `declarative-diagrams`, `konva-canvas`) → `research` ([authoritative-sources.md](./research/authoritative-sources.md) + ledger in `docs/research/`) → `narrative outline` → `visual pedagogy` → `component discovery` (`pnpm registry:query`) → `renderer selection` ([renderer-matrix.md](./research/renderer-matrix.md)) → `draft MDX & diagram sources` → `pnpm viz:build` → `browser inspection` (`pnpm verify:visual`) → `publication check` (`pnpm verify`).

## 2. New Visualization
`learning objective` → `visual design spec` (consult `docs/research/design-intelligence.md`) → `renderer selection` → `component reuse check` → `pure state model` (`src/lib/simulations/`) → `React + Motion view` (`src/components/viz/`) → `simulation invariant tests` (`vitest`) → `visual QA` → `registry update` (`pnpm registry:generate`).

## 3. New Platform Feature
`intent` → `behavioral spec` (`specs/`) → `architecture review` (`CONSTITUTION.md`, `docs/architecture.md`) → `implementation` → `tests` (unit + Playwright) → `visual review` → `documentation update`.

## 4. Bug Fix
`reproduction` → `root-cause analysis` → `failing regression test` → `minimal fix` → `full verification` → `factory improvement assessment` (`docs/factory-improvements.md`).

## 5. Design Improvement
`identify weakness` → `research references` → `define alternatives` → `prototype in /lab` → `compare screenshots` → `select & verify` → `update design-system.md`.

## 6. Dependency Update
`inspect release notes & license` → `assess compatibility` → `update package.json & lockfile` → `run pnpm verify` → `record in docs/dependency-decisions.md`.
