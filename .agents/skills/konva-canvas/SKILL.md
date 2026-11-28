---
name: konva-canvas
description: Build interactive 2D Canvas technical illustrations and spatial simulations using Konva, React Konva, and Cryogen's CanvasScene wrapper.
---

# Konva + React Konva Canvas Visualization

## 1. When to Use Konva
Use `<CanvasScene />` (`src/components/viz/CanvasScene.tsx`) with `react-konva` when the explanation needs:
- High-DPI 2D spatial rendering with >50 moving or directly manipulable shapes.
- Zoom/pan, dragging, hit-testing, or smooth frame-loop packet/memory animations.

Do **NOT** use Konva for static diagrams (use D2/SVG), multi-level architecture (use LikeC4), or small DOM-friendly grids/timelines (<50 nodes: use `MemoryGrid`, `QueueLane`, `Timeline`, or SVG+Motion).

## 2. Composition & Accessibility Contract
- Wrap `<Stage>` via `<CanvasScene logicalWidth={...} logicalHeight={...} ariaLabel="..." srSummary="...">`.
- Use `palette` from `CanvasScene` children render prop so Cobalt & Paper light/dark colors stay synchronized.
- Put Play/Pause, Step, Reset, and parameter sliders in semantic HTML inside `<Demo controls={...}>` — never rely solely on canvas pointer events.
- Keep pure simulation state in `src/lib/simulations/*.ts` with zero React/DOM/Konva imports.
- See reference implementation: `src/components/viz/CpuCacheKonvaLab.tsx`.
