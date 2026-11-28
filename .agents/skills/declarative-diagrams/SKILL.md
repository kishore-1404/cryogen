---
name: declarative-diagrams
description: Author and embed LikeC4 architecture models, D2 declarative diagrams, and Mingrammer cloud/infrastructure topologies in Cryogen articles.
---

# Declarative Diagrams (LikeC4, D2, Mingrammer)

Consult [docs/research/renderer-matrix.md](../../../docs/research/renderer-matrix.md) before choosing a renderer.

## 1. When to Use Each
- **LikeC4 (`src/diagrams/likec4/<model>/*.c4`):** Multi-level software architecture (Context, Container, Component, Deployment, Dynamic flow) sharing one model. Embed via `<ArchitectureView client:visible model="..." view="..." />`.
- **D2 (`src/diagrams/d2/*.d2`):** Sequence diagrams, state machines, UML class diagrams, ERDs, sagas, network topologies. Embed via `<Diagram source="name" alt="..." caption="..." />` (zero client JS, auto light/dark SVG).
- **Mingrammer Diagrams (`src/diagrams/infra/*.py`):** AWS, Kubernetes, Cloudflare, hybrid cloud topologies needing provider icons. Embed via `<Infrastructure source="name" alt="..." caption="..." />` (zero Python/Graphviz shipped to reader).

## 2. Build & Validation Commands
- Regenerate changed diagrams (hashed via `public/generated/viz/manifest.json`):
  `pnpm viz:build`
- Verify freshness and integrity (also runs inside `pnpm verify:quick`):
  `pnpm viz:check`

## 3. Security & Correctness Rules
- Never execute untrusted `.py` scripts or allow path traversal in diagram names (`[a-zA-Z0-9_-]+` only).
- Generated D2 SVGs are automatically stripped of `<script>`, `on*`, and `javascript:` URIs.
- For detailed LikeC4 DSL syntax, read `node_modules/likec4/skills/likec4-dsl/SKILL.md`.
