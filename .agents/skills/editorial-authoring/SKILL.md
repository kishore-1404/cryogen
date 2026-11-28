---
name: editorial-authoring
description: Author clear, technically rigorous Cryogen articles with strong narrative structure, explicit reader assumptions, concrete examples, and verified citations.
---

# Editorial Authoring

## Workflow
1. **Read Standards:** Review `docs/editorial-standards.md` and the topic's `docs/research/<topic>.md` ledger.
2. **Outline Narrative:**
   - Opening hook (concrete failure or paradox).
   - First-principles mental model.
   - Progressive failure modes / edge cases.
   - Formal invariants & annotated code.
   - Summary & primary references.
3. **Calibrate Depth:** Define domain terms on first use; avoid hand-waving and marketing fluff.
4. **Place Visuals Intentionally:** Identify where prose alone fails (e.g., race conditions, pointer/tree mutations) and map to visual components via `visual-pedagogy`.
5. **Self-Review:** Check reading flow, heading hierarchy (`h2` -> `h3`), and citation accuracy.

## Verification
- `node scripts/validate-articles.mjs` passes with zero missing metadata or broken references.
