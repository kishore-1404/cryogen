# Cryogen Documentation Index

All project knowledge is organized here via progressive disclosure. Keep root `AGENTS.md` concise and store detailed guidance in the domain documents below.

## Core Governance & Architecture
- [Factory Constitution](../CONSTITUTION.md) — 20 non-negotiable engineering & editorial principles
- [Architecture](./architecture.md) — Repository structure, Astro islands, static-first boundaries
- [Architecture Decision Records](./adr/) — Key finalized decisions:
  - [ADR 0001: Static-First Astro on Cloudflare Workers](./adr/0001-static-first-astro-cloudflare.md)
  - [ADR 0002: Cobalt & Paper Design System & IBM Plex](./adr/0002-design-system-cobalt-paper-ibm-plex.md)
  - [ADR 0003: Simulation and Rendering Separation](./adr/0003-simulation-rendering-separation.md)

## Design, Publishing & Visualization
- [Design System](./design-system.md) — Cobalt & Paper tokens, typography scale, light/dark parity
- [Editorial Standards](./editorial-standards.md) — Voice, rigor, citations, CC BY 4.0 licensing
- [Technical Publishing](./technical-publishing.md) — Content Collections, MDX, Expressive Code, KaTeX, Pagefind, RSS
- [Visualization Architecture](./visualization-architecture.md) — `<Demo>` shell, React + Motion islands, library selection

## Factory Operations & Quality
- [Agent Workflows](./agent-workflows.md) — Step-by-step workflows for articles, visualizations, features, bugs, design, deps
- [Research Methodology](./research-methodology.md) — Primary source evaluation and evidence ledgers
- [Dependency Decisions](./dependency-decisions.md) — Approved packages, version pins, and rejection rationale
- [Testing & Evaluation](./testing-and-evaluation.md) — Vitest invariants, Playwright E2E, axe-core, visual QA
- [Deployment](./deployment.md) — Cloudflare Workers Static Assets & CI
- [Production Operations & DR](./operations.md) — Release workflow, rollback, DNS, cost, and recovery runbook
- [Security](./security.md) — Trusted MDX, CSP/headers, secret hygiene, MCP permissions
- [Execution Plan](./execution-plan.md) — Persistent bootstrap & task progress ledger
- [Technical Debt](./technical-debt.md) — Known limitations and deferred enhancements
- [Factory Improvements](./factory-improvements.md) — Root-cause feedback log & harness updates
- [Tools Manifest](./tools-manifest.json) — Machine-readable tool & MCP capabilities

## Research Records
- [Software Factories Research](./research/software-factories.md)
- [Technical Publishing Patterns](./research/technical-publishing-patterns.md)
- [Open-Source Ecosystem Evaluation](./research/ecosystem-evaluation.md)
- [Design Intelligence Library](./research/design-intelligence.md)
- [Renderer Responsibility Matrix & Engine Benchmark](./research/renderer-matrix.md)
- [Authoritative Technical Source Map](./research/authoritative-sources.md)
