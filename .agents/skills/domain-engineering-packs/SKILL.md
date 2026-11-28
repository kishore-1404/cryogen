---
name: domain-engineering-packs
description: Domain-specific technical accuracy checklists, misconception guards, and component discovery queries across Systems, Distributed Computing, Databases, OS/Arch, Networking, and AI/LLM Systems.
---

# Domain Engineering Packs

Use progressive disclosure: consult [docs/research/authoritative-sources.md](../../../docs/research/authoritative-sources.md) for primary references and `pnpm registry:query <term>` before building new components.

## Domain Checklists & Component Queries

1. **HLD & LLD (`pnpm registry:query architecture`, `diagram`)**
   - Use LikeC4 for multi-view systems; D2 for UML class, sequence, state machine, ERD.
   - Distinguish synchronous RPC from async outbox/broker delivery; explicitly show failure/compensation paths.

2. **Distributed Systems (`pnpm registry:query lock`, `timeline`, `hashing`)**
   - Separate logical time from wall-clock animation time; never let animation callbacks mutate protocol state.
   - Distinguish safety vs. liveness; never present simplified quorum demos as full production Raft/Paxos.

3. **Database Internals (`pnpm registry:query btree`, `wal`, `memory`)**
   - Never conflate PostgreSQL MVCC, SQLite WAL, and RocksDB LSM-tree semantics; cite exact engine versions.
   - Verify invariants: B-tree sort order & uniform leaf depth; WAL committed vs. uncommitted crash recovery.

4. **OS & Computer Architecture (`pnpm registry:query cache`, `memory`, `konva`)**
   - Reuse `<MemoryGrid />` or `<CpuCacheKonvaLab />` patterns. Verify address bounds, set indexing, and LRU/FIFO eviction invariants in `src/lib/simulations/`.

5. **Networking (`pnpm registry:query queue`, `diagram`)**
   - Use D2 sequence diagrams for handshakes (TCP/TLS); use Konva/SVG+Motion for packet queueing and congestion windows. Cite RFCs.

6. **AI, ML & LLM Infrastructure (`pnpm registry:query matrix`, `attention`, `kv`)**
   - Reuse `<MatrixView />`, `<MemoryGrid />`, and `<QueueLane />`.
   - Verify softmax normalization (`sum == 1.0`), causal mask zeroes (`j > i`), and KV-cache block conservation invariants.
   - Distinguish illustrative 4-token examples from real BPE tokenizer behavior.
