# ADR 0002: Cobalt & Paper Design System & IBM Plex

- **Status:** Accepted
- **Date:** 2026-11-28

## Context
Cryogen requires a Modern Scientific Editorial visual identity that treats light and dark themes equally, avoids generic SaaS/neobrutalist tropes, and supports high-density technical diagrams.

## Decision
Adopt the **Cobalt & Paper** semantic token system (`#F3F4F8`/`#FFFFFF` light, `#171C2B`/`#242B3D` dark, `#385AB6`/`#A9BDF9` primary) paired with **IBM Plex Serif** (editorial prose), **IBM Plex Sans** (UI/controls), and **IBM Plex Mono** (code/data) via Tailwind CSS 4 `@theme` and CSS custom properties. Use **shadcn/ui** configured with **Base UI** (`@base-ui/react`) for accessible interactive primitives.

## Consequences
- All components must reference semantic tokens (`--color-bg`, `--color-surface`, `--color-fg`, `--color-viz-*`), never raw hex values in component markup.
- Fonts are self-hosted via `@fontsource` packages for deterministic offline/CI rendering and zero third-party font requests.
