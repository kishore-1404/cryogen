# Authoritative Technical Source Map

- **Last Verified:** 2026-11-28
- **Rule:** Agents MUST prefer primary sources (papers, RFCs, official engine docs, source repositories) over secondary blog summaries. Always cite version/commit when making implementation-specific claims.

| Domain | Authoritative Source | Type | URL | Appropriate Use & Limitations |
| --- | --- | --- | --- | --- |
| **Distributed Systems** | MIT 6.5840 (Distributed Systems) | Course / Labs | https://pdos.csail.mit.edu/6.824/ | Consensus, replication, linearizability |
| **Distributed Systems** | Raft Paper (Ongaro & Ousterhout) | Paper / Spec | https://raft.github.io/raft.pdf | Leader election, log safety; distinguish paper from production optimizations |
| **Distributed Systems** | Jepsen Analyses & Maelstrom | Verification / Reports | https://jepsen.io/analyses | Consistency anomalies, partition failure modes |
| **Distributed Systems** | Lamport (Time, Clocks, Ordering; Paxos) | Papers | https://lamport.azurewebsites.net/pubs/pubs.html | Logical clocks, happens-before, safety vs. liveness |
| **Databases** | CMU 15-445 / 15-721 | Course | https://15445.courses.cs.cmu.edu/ | Buffer pools, B+Trees, MVCC, query execution |
| **Databases** | PostgreSQL Official Docs & Source | Implementation Docs | https://www.postgresql.org/docs/current/ | MVCC, WAL, vacuum, isolation levels (do not generalize to MySQL/SQLite) |
| **Databases** | SQLite Architecture & WAL Docs | Implementation Docs | https://www.sqlite.org/wal.html | Single-writer WAL, B-tree page format |
| **Databases** | RocksDB Wiki / Architecture | Implementation Docs | https://github.com/facebook/rocksdb/wiki | LSM-trees, MemTable, SSTables, compaction |
| **OS & Architecture** | OSTEP (Arpaci-Dusseau) | Reference Text | https://pages.cs.wisc.edu/~remzi/OSTEP/ | Virtualization, concurrency, scheduling, persistence |
| **OS & Architecture** | Linux Kernel Documentation | Implementation Docs | https://docs.kernel.org/ | Page cache, epoll, CFS/EEVDF scheduler, futexes |
| **Networking** | IETF RFC Editor | Standards / RFCs | https://www.rfc-editor.org/ | TCP (RFC 9293), TLS 1.3 (RFC 8446), HTTP/2 & HTTP/3 |
| **HLD & Reliability** | AWS Builders' Library | Engineering Papers | https://aws.amazon.com/builders-library/ | Timeouts, retries, jitter, shuffle sharding, overload |
| **HLD & Reliability** | Google SRE Books | Engineering Books | https://sre.google/books/ | SLOs, error budgets, cascading failures |
| **AI & LLM Systems** | Attention Is All You Need (Vaswani et al.) | Paper | https://arxiv.org/abs/1706.03762 | Scaled dot-product attention, multi-head projections |
| **AI & LLM Systems** | PyTorch & JAX Docs | Framework Docs | https://pytorch.org/docs/stable/ | Tensor semantics, autograd, distributed collectives |
| **LLM Inference** | vLLM / PagedAttention | Paper & Source | https://docs.vllm.ai/ | KV-cache paging, continuous batching |
| **LLM Inference** | SGLang / RadixAttention & llama.cpp | Source & Docs | https://github.com/sgl-project/sglang | Prefix caching, quantization, local GGUF inference |
| **Agentic Systems** | Anthropic & OpenAI Harness Engineering | Research / Docs | https://www.anthropic.com/research | Tool loops, context engineering, verification harnesses |
| **Agentic Systems** | Model Context Protocol (MCP) & Agent Skills | Specs | https://agentskills.io/ | Tool boundaries, progressive-disclosure skill specs |
