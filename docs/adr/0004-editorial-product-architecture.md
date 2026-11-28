# ADR 0004: Editorial Product Architecture & State Ownership

- **Status:** Accepted
- **Date:** 2026-11-28

## Context
Three rendered design alternatives (Direction A: Scientific Editorial, Direction B: Structured Engineering Journal, Direction C: Modern Interactive Publication) were evaluated in Playwright at `1440px`.

## Decision
1. **Layout Archetype Synthesis (A + C):** Use `IBM Plex Serif` editorial headings and generous reading rhythm (Direction A) paired with a sticky right-hand scroll-spy outline and compact reader controls on desktop, collapsing to a mobile disclosure on `<1024px` (Direction C). Reserve topic/series rails for `/articles` rather than cluttering standalone essays.
2. **Named Content Grid Modes:** Support `prose`, `wide`, `full`, `margin`, and `split` placement modes via CSS Grid and `@container` queries.
3. **Public Lab vs. Internal Design System:** Separate `/lab` (public interactive experiments) from `/design-system` (internal component & state gallery).
4. **State Ownership:**
   - **URL state:** Search queries, topic filters, and heading anchors.
   - **Persistent preferences (`cryogen-prefs-v1`):** Theme (`light | dark | system`), reader text size (`sm | md | lg`), and focus mode (`boolean`), synced across tabs and initialized before paint.
   - **Local simulation state:** Isolated per React island instance; survives viewport resize and focus-mode toggles; resets on page navigation.
