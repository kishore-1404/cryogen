# Research Ledger: Distributed Locks & Fencing Tokens

- **Verification Date:** 2026-11-28
- **Article:** `src/content/articles/why-distributed-locks-alone-cannot-guarantee-correctness.mdx`

## Primary Sources
1. **Martin Kleppmann — "How to do distributed locking" (2016)** (`https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html`)
   - *Core argument:* Distributed locks used for *correctness* (as opposed to *efficiency*) fail when a lock holder experiences a process pause (GC stop-the-world, VM live migration, swap, SIGSTOP) or asymmetric network delay longer than the lease TTL.
   - *Solution:* Monotonically increasing **fencing tokens** issued by the lock service and validated by the storage layer on every write.
2. **Salvatore Sanfilippo (Antirez) — "Is Redlock safe?" (2016)** (`https://antirez.com/news/101`)
   - *Core argument:* Distinguishes clock-drift assumptions vs. bounded process pauses; underscores why storage-level checks or atomic compare-and-set remain essential when strict mutual exclusion is required.
3. **Leslie Lamport — "Time, Clocks, and the Ordering of Events in a Distributed System" (1978)** (`https://lamport.azurewebsites.net/pubs/time-clocks.pdf`)
   - *Core invariant:* Physical wall clocks cannot establish causal ordering across independent nodes; monotonic logical counters (such as fencing tokens) establish a strict happens-before order.
4. **Google Chubby Lock Service Paper — Mike Burrows (2006)** (`https://research.google/pubs/the-chubby-lock-service-for-loosely-coupled-distributed-systems/`)
   - *Core detail:* Chubby issues lock sequence numbers (sequencers) that clients pass to downstream servers to reject stale operations after a lease expires.
