# Exceptional Technical Publishing Research

- **Verification Date:** 2026-11-28
- **Primary Deep-Dive:** Josh W. Comeau — *How I Built My Blog (2024 "App Router" Edition, updated Oct 2026)* (`https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/`)
- **Additional Publications Studied:** Bartosz Ciechanowski (`ciechanow.ski`), Sam Rose (`samwho.dev`), Amit Patel (`redblobgames.com`), Distill (`distill.pub`), React Docs (`react.dev`), Motion Docs (`motion.dev`), Nicky Case (`ncase.me`), PlanetScale Engineering Blog, TigerBeetle Blog.

## Extracted Engineering & Editorial Patterns

### 1. Josh W. Comeau (`joshwcomeau.com`)
- **MDX as Authoring Core:** Markdown prose combined with inline React components; frontmatter provides queryable metadata while JSX enables bespoke interactive widgets.
- **Reusable `<Demo>` Shell:** A shared wrapper providing framing, captions, and standardized controls (sliders, toggles, reset) composed per-widget rather than forcing every widget to rebuild chrome.
- **Contextual / Adaptive Styling:** Nested components adapt to their container (e.g., code blocks inside callouts/asides adjust background, border, and spacing by variant and theme).
- **Zero-JS Static Code Highlighting:** Compile-time Shiki/Expressive Code eliminates client-side highlighter bundles; dynamic highlighting is lazy-loaded only when interactive controls mutate code.
- **Animation:** Motion (Framer Motion) for layout continuity (`layout`, `AnimatePresence`, springs) and respecting `prefers-reduced-motion`.

### 2. Interactive & Explorable Explanation Masters
- **Bartosz Ciechanowski (`ciechanow.ski`):** High-craft canvas/SVG/3D diagrams with direct manipulation and immediate physical intuition; clean prose-to-visual rhythm.
- **Sam Who (`samwho.dev`):** Systems engineering articles (load balancing, memory allocators, proxies) using live packet/request simulations with play/pause/step and parameter sliders.
- **Red Blob Games (`redblobgames.com`):** Direct manipulation grids and graphs where readers paint obstacles or drag nodes and watch algorithms recompute in real time.
- **Distill (`distill.pub`):** Margin notes/sidenotes, linked multi-view representations (math + diagram + data), scrollytelling progression, and scholarly citation hygiene.
- **React & Motion Docs:** Interactive sandboxes, live property tuning, and clear "do vs. don't" visual comparisons.
- **Nicky Case (`ncase.me`):** Minimal initial state, progressive disclosure of complexity, and playful sandbox endings that test edge cases.
- **PlanetScale & TigerBeetle:** High-rigor systems writing, crisp architecture diagrams, explicit invariants, and zero-fluff engineering prose.

## Cryogen Synthesis
- Use **Astro + MDX** for zero-JS static prose and code rendering by default (`client:visible` / `client:idle` islands only where interactivity teaches).
- Build a composable **`<Demo>`** shell + **`<Figure>`** + **`<Callout>`** with contextual styling.
- Separate **deterministic simulation models** (`src/lib/simulations/`) from **React + Motion** rendering (`src/components/viz/`).
- Support **breakout widths** for complex diagrams while keeping prose at comfortable ~65ch measure.
