---
name: test-driven-development
description: Write failing invariant or behavioral tests before implementing simulation logic or platform features.
---

# Test-Driven Development

1. **Red:** Write a Vitest invariant test (for `src/lib/simulations/`) or Playwright scenario (for `tests/e2e/`) that fails for the right reason.
2. **Green:** Implement the minimal pure simulation or component behavior to pass.
3. **Refactor:** Clean up duplication and verify all tests pass with `pnpm verify:quick`.
