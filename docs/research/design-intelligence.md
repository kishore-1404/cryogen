# Persistent Design Intelligence Library

This library catalogs 15 visual explanation categories distilled from primary technical publications. Agents consult this catalog when designing figures, interactive labs, and editorial layouts.

## 1. Editorial Article Composition
- **Reference:** `distill.pub`, `joshwcomeau.com`
- **Design Technique:** Single-column ~65ch prose measure with intentional breakout widths (`max-w-5xl`) for diagrams and optional margin notes on wide viewports.
- **Implementation:** CSS Grid 3-track layout (`1fr min(65ch, 100%) 1fr`) with named `breakout` and `full` tracks.
- **Accessibility:** Semantic `<article>`, `<aside>`, heading hierarchy (`h1`->`h2`->`h3`), skip links.

## 2. Annotated Illustrations
- **Reference:** `ciechanow.ski`, `tigerbeetle.com`
- **Design Technique:** Crisp vector diagrams with numbered callout pins or leader lines tied to explanatory captions.
- **Implementation:** Inline SVG with semantic CSS variables (`--viz-active`, `--viz-failure`) and `<figcaption>`.
- **Failure Modes:** Clipped labels on narrow screens; low contrast in dark mode.

## 3. Progressive Diagrams
- **Reference:** `distill.pub`, `react.dev`
- **Design Technique:** Reveal system layers step-by-step instead of showing a 40-node diagram all at once.
- **Implementation:** `<Stepper>` + `<Demo>` with Next/Previous/Reset and keyboard arrow navigation.

## 4. Interactive Data Structures
- **Reference:** `redblobgames.com`
- **Design Technique:** Live B-trees, queues, and hash rings where operations (insert, split, remove) animate node identity.
- **Implementation:** Pure TS data structure model + React SVG renderer + Motion `layoutId`.

## 5. Visual Comparisons
- **Reference:** `joshwcomeau.com` (Before/After toggle), `motion.dev`
- **Design Technique:** Side-by-side or tabbed comparison of naive vs. correct behavior (e.g., lock without fencing vs. lock with fencing).
- **Implementation:** `<Comparison>` component with accessible Tabs / segmented toggle.

## 6. Animated State Transitions
- **Reference:** `motion.dev`, `samwho.dev`
- **Design Technique:** Use continuous motion (`layoutId`, spring transitions) to preserve object identity across state changes.
- **Accessibility:** Respect `prefers-reduced-motion` by switching to instant state updates with clear status badges.

## 7. Timeline Explanations
- **Reference:** Distributed systems papers & Jepsen analyses
- **Design Technique:** Horizontal/vertical swimlanes showing concurrent actors (Client A, Client B, Lock Service, Storage) across time ticks.
- **Implementation:** `<Timeline>` component with deterministic tick slider and event markers.

## 8. Interactive Mathematics
- **Reference:** `ciechanow.ski`, `mafs.dev`
- **Design Technique:** Interactive coordinate planes, vectors, and transformation matrices controlled by sliders or draggable points.
- **Implementation:** `<MathematicalFigure>` using SVG/Mafs with live numeric readouts.

## 9. Simulation Controls
- **Reference:** `samwho.dev`
- **Design Technique:** Play/Pause, Step, Speed, Reset, and 1–3 focused parameter sliders integrated cleanly into `<Demo>`.
- **Failure Modes:** Turning every figure into a cluttered dashboard. Keep controls minimal.

## 10. Code Walkthroughs
- **Reference:** `codehike.org`, `react.dev`
- **Design Technique:** Synchronize prose steps with highlighted line ranges and inline annotations.
- **Implementation:** `<CodeWalkthrough>` pairing step buttons with highlighted code blocks.

## 11. Direct Manipulation
- **Reference:** `redblobgames.com`
- **Design Technique:** Clicking or dragging directly on nodes, keys, or intervals inside the canvas.
- **Accessibility:** Every pointer action must have a keyboard equivalent (buttons/sliders).

## 12. Scrollytelling
- **Reference:** `distill.pub`
- **Design Technique:** Sticky visual pane paired with scrolling narrative steps.
- **Cryogen Strategy:** Use sparingly on desktop; fall back to stacked `<Stepper>` on mobile to avoid viewport trapping.

## 13. Visual Metaphors
- **Reference:** `ncase.me`
- **Design Technique:** Physical analogies (e.g., fencing tokens as monotonically increasing ticket numbers at a deli counter).

## 14. Scientific Diagrams
- **Reference:** `distill.pub`, `planetscale.com/blog`
- **Design Technique:** Precision grids, tabular-nums readouts, explicit legends, and unambiguous color + shape encoding (never color alone).

## 15. Information-Dense Engineering Tools
- **Reference:** `tigerbeetle.com`, observability consoles
- **Design Technique:** High-contrast `IBM Plex Mono` tables, status pills (`Active`, `Success`, `Waiting`, `Failure`), and keyboard-navigable inspection panels.
