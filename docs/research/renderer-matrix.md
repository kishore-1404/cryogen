# Renderer Responsibility Matrix & Graphics Engine Benchmark

- **Verification Date:** 2026-11-28
- **Status:** Adopted

## 1. Renderer Selection Rules

Future Cryogen authoring agents MUST select the renderer according to the educational objective, interaction model, and layout complexity—never defaulting to one tool for every problem.

| Visual Category | Primary Renderer | Authoring Source | Runtime Cost to Reader | When to Use | When NOT to Use |
| --- | --- | --- | --- | --- | --- |
| **1. Structured Software Architecture** | **LikeC4** (`likec4@1.61.1`) | `src/diagrams/likec4/<model>/*.c4` + `<Architecture />` | Interactive React view (`client:visible`) + static SVG fallback | Multi-level C4 (Context, Container, Component), Deployment topologies, Dynamic flows derived from one shared model | Simple one-off flowcharts or UML state machines |
| **2. Declarative Technical Diagrams** | **D2** (`@terrastruct/d2@0.2.0`) | `src/diagrams/d2/*.d2` + `<Diagram />` | **Zero JS** (build-time light + dark SVGs) | Sequence diagrams, state machines, UML class diagrams, ERDs, sagas, network topologies, lock flows | Multi-level drill-down architecture models (use LikeC4) or interactive simulations |
| **3. Cloud & Infra Topology** | **Mingrammer Diagrams** (`diagrams==0.25.1` + Graphviz) | `src/diagrams/infra/*.py` + `<Infrastructure />` | **Zero JS / Zero Python** (build-time PNG/SVG) | AWS, Kubernetes, Cloudflare, hybrid cloud topologies needing official provider icons | Abstract distributed protocol traces or interactive simulations |
| **4. Interactive 2D Graphics & Spatial Simulations** | **Konva + React Konva** (`konva@10.11.0`, `react-konva@19.3.2`) | `src/components/viz/*` + `<CanvasScene />` + `<Demo />` | Island JS (`client:visible`, ~45KB gzipped Konva) | Direct manipulation, high-DPI animated memory/cache grids, packet movement, zoom/pan scenes, >50 moving elements | Static figures, prose callouts, or text-heavy timelines |
| **5. Editorial Diagrams, Timelines & Small Data Structures** | **Native SVG + React + Motion** (`motion@14.14.0`) | `src/components/viz/*` + `<Demo />` | Island JS (`client:visible`) | Timelines, steppers, B-trees, hash rings, comparisons, <50 animated nodes needing DOM accessibility & `layoutId` | Dense 2D spatial scenes with hundreds of shapes or canvas pan/zoom |
| **6. Mathematical Visualizations** | **SVG / Mafs** | `src/components/viz/*` | Island JS (`client:visible`) | Coordinate planes, vectors, matrix transforms, probability curves | Non-mathematical architecture diagrams |
| **7. Code-Linked Explanations** | **`<CodeWalkthrough />` + Expressive Code** | MDX / React island | Zero JS (Expressive Code) or lightweight island | Line-by-line protocol handlers, memory layout annotations | General diagrams |

## 2. Evaluated Packages & Benchmarks (2026-11-28)

| Package / Repo | URL | License | Stars (approx.) | Version | React 19 / Astro 7 | Decision |
| --- | --- | --- | --- | --- | --- | --- |
| `likec4/likec4` | https://github.com/likec4/likec4 | MIT | ~6,200 | `1.61.1` | Yes (`likec4/vite-plugin`, `likec4/react`, `likec4 export`) | **Adopted** for structured architecture |
| `terrastruct/d2` (`@terrastruct/d2`) | https://github.com/terrastruct/d2 | MPL-2.0 | ~26,000 | `0.2.0` (WASM) | Build-time Node WASM -> static SVG | **Adopted** for declarative diagrams |
| `mingrammer/diagrams` | https://github.com/mingrammer/diagrams | MIT | ~31,000+ | `0.25.1` | Build-time Python + Graphviz -> static PNG/SVG | **Adopted** for cloud/infra topology |
| `konvajs/konva` + `react-konva` | https://github.com/konvajs/konva | MIT | ~14,900 / ~6,400 | `10.11.0` / `19.3.2` | Native React 19 (`^19.3.0` peerDep) | **Adopted** as primary 2D Canvas engine |
| `pixijs/pixijs` + `pixi-react` | https://github.com/pixijs/pixijs | MIT | ~49,000 / ~2,900 | — | WebGL/WebGPU oriented | **Deferred** (game/shader heavy; Konva 2D Canvas fits editorial diagrams better) |
| `motion-canvas/motion-canvas` | https://github.com/motion-canvas/motion-canvas | MIT | ~20,500 | — | Separate Vite video editor | **Rejected** for inline article interactivity (not reader-manipulable React islands) |
| `xyflow/xyflow` (`@xyflow/react`) | https://github.com/xyflow/xyflow | MIT | ~39,200 | — | Used internally by LikeC4 `@likec4/diagram` | **Reused via LikeC4** (avoid duplicate graph dependency unless bespoke node editor needed) |
| `kieler/elkjs` | https://github.com/kieler/elkjs | EPL-2.0 | ~2,900 | — | Framework-agnostic | **On-demand** (D2 and LikeC4 already bundle layout engines) |
| `stevenpetryk/mafs` | https://github.com/stevenpetryk/mafs | MIT | ~3,500 | — | React | **On-demand** for advanced interactive calculus/planes |
| `observablehq/plot` | https://github.com/observablehq/plot | ISC | ~5,400 | — | Vanilla DOM/SVG | **On-demand** for statistical/benchmark charts |

## 3. Architectural Principle: Model-View Separation

1. **Technical Truth (`src/lib/simulations/*.ts` or `.c4` / `.d2` / `.py`):** Owns state transitions, invariants, topology, and deterministic seeded PRNGs. Zero React or DOM imports in `src/lib/simulations/`.
2. **Renderer (`Konva`, `SVG+Motion`, `LikeC4`, `D2`, `Diagrams`):** Renders a deterministic projection of the model state.
3. **Interaction & Accessibility (`<Demo>`, semantic controls, ARIA live regions):** Keyboard-accessible sliders, steppers, play/pause, reset, and textual summaries sit in semantic HTML outside `<canvas>`.
