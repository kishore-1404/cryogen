# Visualization & Interaction Architecture

## Core Principle
Every interactive figure must teach a concept that static prose cannot convey as clearly.

## Renderer Selection Guide
- **Custom SVG + React + Motion:** State machines, timelines, distributed systems, queues, B-trees, bespoke diagrams.
- **`@xyflow/react` + `elkjs`:** Node-edge DAGs, architecture graphs with pan/zoom and auto-layout.
- **`mafs`:** Interactive Cartesian coordinate planes, calculus, linear transformations.
- **`@observablehq/plot`:** Quantitative charts, distributions, benchmark plots.

## Shared `<Demo>` Shell (`src/components/viz/Demo.tsx`)
Provides consistent figure framing, `<figcaption>`, legend, playback/step/reset controls, parameter controls, keyboard navigation, reduced-motion awareness, and accessible fallback descriptions.

## Simulation Separation
Place all state transitions and invariants in `src/lib/simulations/*.ts`. Use seeded PRNGs for any stochastic behavior so scenarios are 100% reproducible in Vitest and Playwright.
