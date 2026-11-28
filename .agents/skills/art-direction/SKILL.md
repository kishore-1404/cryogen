---
name: art-direction
description: Apply Cryogen's Modern Scientific Editorial visual language, Cobalt & Paper tokens, IBM Plex typography, and composition rules.
---

# Art Direction (Cobalt & Paper)

## Rules
1. **Semantic Tokens Only:** Use CSS variables (`--color-bg`, `--color-surface`, `--color-fg`, `--color-primary`, `--viz-active`, `--viz-success`, `--viz-waiting`, `--viz-failure`). Never hardcode hex values in components.
2. **Typography:** `IBM Plex Serif` for long-form prose (`65ch` measure), `IBM Plex Sans` for UI/controls, `IBM Plex Mono` for code, IDs, and `tabular-nums` metrics.
3. **Dual-Theme Parity:** Verify every component and SVG in both Light (`Paper`) and Dark (`Cobalt Night`) themes.
4. **Restraint:** Avoid unnecessary card borders, drop-shadow clutter, neobrutalist shadows, and decorative gradients.
5. **Breakout Figures:** Use `breakout` width (`max-w-5xl`) only when a diagram genuinely needs horizontal breathing room.
