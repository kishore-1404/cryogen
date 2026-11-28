# Cryogen Architecture

## System Overview
Cryogen is a static-first Astro 7 publication with selective React 19 + Motion 14 interactive islands, deployed to Cloudflare Workers Static Assets.

## Directory Responsibilities
- `src/content/articles/`: Authoritative MDX articles validated by Astro Content Collections.
- `src/lib/simulations/`: Pure TypeScript deterministic simulation models (no React, DOM, or animation dependencies).
- `src/components/ui/`: Accessible Base UI + shadcn/ui primitives.
- `src/components/editorial/`: Static Astro/MDX editorial components (Callout, Figure, MarginNote, TOC).
- `src/components/viz/`: Interactive explanation components and `<Demo>` shell.
- `src/registry/components.json`: Machine-readable component registry generated from component metadata.
- `specs/`: Behavioral acceptance specifications.
- `scripts/`: Deterministic harness checks (`check-docs`, `generate-registry`, `validate-articles`, `visual-qa`).

## Architectural Boundaries
1. Simulation models in `src/lib/simulations/` must NEVER import `react`, `motion`, or browser globals (`window`, `document`).
2. Static editorial pages must remain readable and informative with JavaScript disabled.
3. All interactive islands use `client:visible` or `client:idle` unless immediate hydration is required (e.g., theme toggle).
