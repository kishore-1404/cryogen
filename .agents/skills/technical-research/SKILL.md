---
name: technical-research
description: Acquire primary-source evidence, evaluate source quality, maintain research ledgers, verify technical claims, and document uncertainty before authoring articles or adopting dependencies.
---

# Technical Research

## Workflow
1. **Define Questions:** List the core technical claims, invariants, failure modes, and version questions to answer.
2. **Consult Primary Sources:** Prefer peer-reviewed papers, RFCs, official docs, and source repositories over secondary blog posts.
3. **Record Evidence Ledger:** Save structured notes in `docs/research/<topic>.md` with URLs, author/org, verification date, observed behavior, and limitations.
4. **Verify Claims:** Cross-check formulas, edge cases, and API behavior against running code or tests where possible.
5. **Mark Uncertainty:** Explicitly tag anything unverified or inferred; never fabricate benchmarks or citations.

## Verification
- Every major claim in an article has a matching entry in `references` frontmatter and `docs/research/<topic>.md`.
