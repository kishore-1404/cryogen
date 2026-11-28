# Baseline Product Audit (Prioritized)

- **Audit Date:** 2026-11-28
- **Evidence:** Playwright screenshots (`test-results/baseline-audit/*.png`) and computed DOM metrics across `360`, `390`, `768`, `1024`, `1280`, `1440`, `1920`px in light & dark themes.

## Prioritized Findings

### P0 — Critical Product Experience Gaps
1. **Article Outline & Reading Flow (`Product Design / Layout`):** TOC renders as a static box above the first paragraph on all viewports, pushing content down on mobile (`390px`) and providing zero sticky scroll-spy orientation on desktop (`1440px`).
2. **Editorial Typography Hierarchy (`Typography`):** Article `H1` uses `IBM Plex Sans` (`42.4px` desktop) instead of `IBM Plex Serif` (`44–48px`), weakening the editorial distinction between publication prose and UI chrome.
3. **Interactive Simulation Craft (`Interactive Design`):** `DistributedLocksLab` renders a plain vertical button list rather than a visual multi-actor swimlane with time scrubber/playback; `BTreeLab` lacks SVG parent-child connectors.

### P1 — Navigation, Discovery & Separation of Concerns
4. **Global Search & Reader Controls (`Navigation / State`):** Search is hidden inside `/articles` (no `Cmd+K` global search); no reader controls for theme (`light`/`dark`/`system`), text size, or focus mode.
5. **Public Lab vs. Internal Design System Gallery (`Information Architecture`):** `/lab` mixes internal token swatches and button/dialog tests with public interactive simulations. Separate `/lab` (public interactive experiments) from `/design-system` (internal component & state gallery).
6. **Homepage & Archive Discovery (`Content Discovery`):** Homepage is a generic hero + single card; `/articles` topic pills are non-interactive and lack URL-synced filtering.

### P2 — Content Composition & Component Responsiveness
7. **Placement Modes (`Layout Architecture`):** Missing `wide`, `full`, `margin`, and `split` placement modes in `.cryogen-prose-grid`, and `<MarginNote>` does not move to the margin on wide screens.
8. **Container Queries (`Component Architecture`):** Viz components rely on viewport `sm:`/`lg:` breakpoints rather than `@container` queries for placement-independent responsiveness.
