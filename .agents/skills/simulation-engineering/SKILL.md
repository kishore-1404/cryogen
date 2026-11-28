---
name: simulation-engineering
description: Design deterministic, frame-rate-independent simulation models in src/lib/simulations/ with testable invariants and strict separation from React/Motion rendering.
---

# Simulation Engineering

## Rules
1. **Zero UI Imports:** Modules in `src/lib/simulations/` must NEVER import `react`, `motion`, or DOM APIs.
2. **Deterministic State:** Represent state as immutable/serializable TypeScript objects. Advance via pure functions (`step(state, action)` or `createTimeline(params)`).
3. **Seeded Randomness:** Use an explicit deterministic PRNG (e.g., Mulberry32) whenever stochastic behavior is needed.
4. **Stable Identities:** Assign persistent `id`s to entities (clients, tokens, tree nodes, requests) so Motion can animate identity continuity.
5. **Invariant Tests:** Write Vitest tests in `tests/unit/` asserting core correctness invariants (e.g., monotonic fencing tokens, B-tree key ordering, WAL durability).
