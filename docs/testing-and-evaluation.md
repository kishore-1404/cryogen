# Testing & Evaluation

## Verification Layers
1. **Static & Structural (`pnpm verify:quick`):**
   - `biome check .` (formatting & lint)
   - `astro check` & `tsc --noEmit` (strict TypeScript)
   - `node scripts/check-docs.mjs` (broken links, missing index references)
   - `node scripts/generate-registry.mjs --check` (registry sync)
   - `node scripts/validate-articles.mjs` (frontmatter, references, drafts)
   - `vitest run` (unit & simulation invariant tests)
2. **Production Build & Search Index:**
   - `pnpm build` (`astro build` + `pagefind --site dist`)
3. **Browser & Visual QA (`pnpm verify:visual` & `pnpm test:e2e`):**
   - Playwright behavioral scenario tests (`tests/e2e/`).
   - Visual QA across `360`, `390`, `768`, `1024`, `1440`, `1920` px viewports in both `light` and `dark` themes, checking horizontal overflow, clipped text, overlapping interactive elements, and `@axe-core/playwright` WCAG violations.

## Evaluation Rules
- Agents must never weaken assertions or auto-overwrite visual baselines to pass a failing check.
- Substantial new features require a behavioral spec in `specs/` before implementation.
