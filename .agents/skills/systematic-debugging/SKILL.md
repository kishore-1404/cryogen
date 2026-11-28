---
name: systematic-debugging
description: Reproduce bugs deterministically, isolate root cause before editing, write a failing regression test, and verify the minimal fix.
---

# Systematic Debugging

1. **Reproduce:** Confirm the exact failing command, viewport, or simulation input.
2. **Isolate:** Trace whether the fault is in simulation logic (`src/lib/simulations/`), Astro/MDX compilation, or React/CSS rendering.
3. **Regression Test:** Write a failing Vitest or Playwright test before fixing.
4. **Fix & Verify:** Apply the minimal fix and run `pnpm verify`.
