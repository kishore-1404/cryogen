# Spec: Distributed Locks Reference Article

- **Intent:** Explain why lease-based distributed locks fail under process pauses and how storage-enforced monotonic fencing tokens guarantee safety.
- **Scope:** `src/content/articles/why-distributed-locks-alone-cannot-guarantee-correctness.mdx`, `src/lib/simulations/distributed-locks.ts`, `src/components/viz/DistributedLocksLab.tsx`.
- **Acceptance Scenarios:**
  1. When `clientAPauseMs > leaseTtlMs` and `fencingEnabled = false`, `simulateDistributedLock` records `staleWriteSucceeded = true` and `storageValue = "corrupted-by-stale-A"`.
  2. When `fencingEnabled = true`, `storageHighestToken` never decreases and `staleWriteRejected = true`.
  3. On the rendered article page, toggling "Fencing Tokens" updates the visible status indicator from "Data Corrupted" to "Safe (Stale Write Rejected by Token)".
  4. Enabling `prefers-reduced-motion: reduce` preserves full simulation interactivity and readable state.
