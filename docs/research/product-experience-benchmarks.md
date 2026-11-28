# Product Experience Benchmark Research

- **Verification Date:** 2026-11-28
- **Purpose:** Extract concrete layout, typography, navigation, and interaction patterns from leading technical publications to guide Cryogen's product transformation.

## Observed Benchmarks

| Source | Component / Dimension | Verified Observation & Evidence | Applicability to Cryogen |
| --- | --- | --- | --- |
| `joshwcomeau.com/css/full-bleed/` | Content Grid | Uses 3-column CSS Grid (`1fr min(65ch, 100%) 1fr`) with `grid-column: 1 / -1` for full-bleed figures and `2` for prose. | Adopt named grid lines (`full`, `wide`, `prose`, `margin`) so prose stays ~66ch while figures expand cleanly. |
| `distill.pub/guide/` | Margin Notes & Endnotes | Places supplementary notes in outer grid tracks on wide viewports and collapses them inline on mobile. | Implement `<MarginNote>` using true margin placement on `>=1280px` and inline disclosure/aside on `<1280px`. |
| `samwho.dev/load-balancing/` | Interactive Simulations | Pairs clean prose with live canvas/SVG simulations featuring play/pause, speed, and 1–3 focused controls directly integrated into the narrative. | Upgrade `DistributedLocksLab` from a text list to a visual multi-actor swimlane with time scrubber, play/pause, and step controls. |
| `ciechanow.ski/mechanical-watch/` | Editorial Rhythm & Art | Generous vertical breathing room, bespoke interactive diagrams without dashboard chrome, high-contrast serif/sans pairing. | Use `IBM Plex Serif` for editorial H1 & prose; remove unnecessary card borders around prose and lightweight figures. |
| `react.dev/learn` & `starlight.astro.build` | Article Outline & Search | Sticky right-hand `IntersectionObserver` scroll-spy TOC on desktop; collapsible disclosure on mobile; `Cmd+K` / `/` global search modal. | Add sticky scroll-spy TOC on desktop, collapsible mobile outline, and a global `Cmd+K` Pagefind search dialog in the header. |
| `linear.app` & `vercel.com/geist` | Interface Craftsmanship | Restrained borders, crisp tabular-nums telemetry, keyboard-first navigation, zero decorative clutter. | Apply to global header, reader preferences popover, and interactive simulation control bars. |
