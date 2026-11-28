# Continuous Factory Improvement Log

When an agent encounters a recurring obstacle or failure, classify the root cause (`missing-knowledge`, `ambiguous-spec`, `missing-component`, `insufficient-tool`, `architecture-boundary`, `weak-tests`, `inadequate-visual-guidance`, `outdated-docs`, `dependency-incompatibility`, `excessive-context`, `reasoning-failure`) and record the smallest durable harness fix below.

| Date | Root Cause Category | Observed Failure | Durable Harness Improvement | Evidence / Verification |
| --- | --- | --- | --- | --- |
| 2026-11-28 | `factory-bootstrap` | Initialized factory baseline | Created `CONSTITUTION.md`, `AGENTS.md`, `docs/`, skills, and `scripts/` harness | Verified via `pnpm verify` |
| 2026-11-28 | `outdated-docs` | Fresh-agent evaluation spotted non-existent component names in skills and token drift in `design-system.md` | Aligned `.agents/skills/` component names and `docs/design-system.md` tokens with `src/styles/global.css` | Verified via `pnpm docs:check` & `pnpm verify` |
