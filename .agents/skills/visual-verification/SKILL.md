---
name: visual-verification
description: Verify rendered Cryogen pages across mobile and desktop viewports in light and dark themes using Playwright geometry checks, axe-core, and screenshot inspection.
---

# Visual Verification

## Workflow
1. Build the site (`pnpm build`) or ensure `./dist` is fresh.
2. Run `pnpm verify:visual` (`node scripts/visual-qa.mjs`).
3. Check the output for:
   - Horizontal overflow (`scrollWidth > clientWidth`) at 360, 390, 768, 1024, 1440, 1920px.
   - Clipped text or unreadable labels inside SVG/viz containers.
   - Overlapping interactive controls.
   - `@axe-core/playwright` WCAG AA violations in both `light` and `dark` themes.
4. Inspect generated screenshots in `test-results/visual-qa/` if any visual ambiguity exists.
5. Never weaken thresholds or auto-update baselines to hide a regression.
