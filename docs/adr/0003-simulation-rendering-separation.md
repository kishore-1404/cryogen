# ADR 0003: Simulation and Rendering Separation

- **Status:** Accepted
- **Date:** 2026-11-28

## Context
Interactive technical explanations often couple algorithm logic to React state or `requestAnimationFrame` loops, making correctness untestable and dependent on frame rate.

## Decision
All simulation and data-structure models live in `src/lib/simulations/` as pure TypeScript modules with deterministic step/event APIs and seeded PRNGs where randomness is needed. React + Motion components in `src/components/viz/` are pure projections of simulation state.

## Consequences
- Every simulation can be unit-tested for invariants (e.g., fencing token monotonicity, B-tree balance, WAL crash recovery) using Vitest in milliseconds without a browser.
- `prefers-reduced-motion` can disable Motion transitions without altering simulation correctness.
