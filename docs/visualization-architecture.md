# Visualization & Interaction Architecture

## Core Principle
Every interactive figure must teach a concept that static prose cannot convey as clearly. Technical truth lives in `src/lib/simulations/*.ts` or declarative source files (`src/diagrams/`), never inside rendering code.

## Renderer Selection Guide
See [Renderer Responsibility Matrix](./research/renderer-matrix.md) for full benchmarks and boundaries:
- **LikeC4 (`<ArchitectureView />`):** Multi-level software architecture (Context, Container, Component, Deployment, Dynamic flow) from `src/diagrams/likec4/<model>/*.c4`.
- **D2 (`<Diagram />`):** Zero-JS build-time SVGs (light + dark) for sequence diagrams, state machines, UML class, ERDs, sagas, and network topologies from `src/diagrams/d2/*.d2`.
- **Mingrammer Diagrams (`<Infrastructure />`):** Zero-JS build-time cloud & Kubernetes topologies from `src/diagrams/infra/*.py`.
- **Konva + React Konva (`<CanvasScene />`):** High-DPI 2D Canvas for dense spatial simulations, memory/cache grids, and direct manipulation.
- **Custom SVG + React + Motion:** Accessible DOM/SVG visualizations (`<Timeline />`, `<Stepper />`, `<Comparison />`, `<MemoryGrid />`, `<QueueLane />`, `<MatrixView />`, `<CodeWalkthrough />`).

## Generated Asset Strategy
Build-time outputs (`public/generated/viz/` and `src/generated/likec4/`) are committed with a SHA-256 content-hash `manifest.json` so Cloudflare Workers static builds require no Python or Graphviz runtime. Run `pnpm viz:build` after editing diagram sources; `pnpm viz:check` enforces freshness in CI.

## Shared `<Demo>` Shell (`src/components/viz/Demo.tsx`)
Provides consistent figure framing, `<figcaption>`, legend, playback/step/reset controls, parameter controls, keyboard navigation, reduced-motion awareness, and `aria-live="polite"` status updates.
