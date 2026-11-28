# Spec: Cryogen Platform Core

- **Intent:** Deliver a static-first, accessible, dual-theme technical publishing platform and component laboratory.
- **Scope:** `src/layouts/`, `src/pages/`, `src/styles/global.css`, `src/registry/`.
- **Acceptance Scenarios:**
  1. A reader visits `/`, `/articles`, `/lab`, and `/about` on mobile (360px, 390px) and desktop (1440px) with zero horizontal overflow (`scrollWidth <= clientWidth`).
  2. A reader toggles between Light (Paper) and Dark (Cobalt Night) themes and both pass `@axe-core/playwright` WCAG AA checks.
  3. Draft articles (`draft: true`) are excluded from `/articles` and `/rss.xml`.
  4. A newly initialized agent can query `pnpm registry:query` to discover existing components without reading the entire codebase.
