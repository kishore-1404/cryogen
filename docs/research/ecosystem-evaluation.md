# Open-Source Ecosystem Evaluation

- **Verification Date:** 2026-11-28
- **Method:** Live npm registry queries (`npm view`) and GitHub API metadata inspection.

## Core Platform & Styling

| Package / Repo | URL | Stars | License | Last Push | Selected Version | Role in Cryogen |
| --- | --- | --- | --- | --- | --- | --- |
| `withastro/astro` | https://github.com/withastro/astro | 64,284 | MIT | 2026-11-28 | `astro@7.4.13` | Static-first site & MDX compiler |
| `@astrojs/react` | https://github.com/withastro/astro | 64,284 | MIT | 2026-11-28 | `7.1.9` | Interactive React islands |
| `@astrojs/mdx` | https://github.com/withastro/astro | 64,284 | MIT | 2026-11-28 | `8.1.6` | MDX authoring |
| `@astrojs/cloudflare` | https://github.com/withastro/astro | 64,284 | MIT | 2026-11-28 | `14.4.9` | Cloudflare Workers integration |
| `tailwindlabs/tailwindcss` | https://github.com/tailwindlabs/tailwindcss | 98,862 | MIT | 2026-11-27 | `4.3.5` | CSS-first `@theme` styling |
| `shadcn-ui/ui` | https://github.com/shadcn-ui/ui | 129,318 | MIT | 2026-11-27 | CLI latest | Copied UI primitives |
| `mui/base-ui` | https://github.com/mui/base-ui | 11,514 | MIT | 2026-11-28 | `@base-ui/react@1.9.0` | Accessible headless primitives |
| `motiondivision/motion` | https://github.com/motiondivision/motion | 35,697 | MIT | 2026-11-26 | `motion@14.14.0` | Layout & state animations |

## Publishing, Search & Quality

| Package / Repo | URL | Stars | License | Last Push | Selected Version | Role in Cryogen |
| --- | --- | --- | --- | --- | --- | --- |
| `expressive-code/expressive-code` | https://github.com/expressive-code/expressive-code | 972 | MIT | 2026-11-17 | `astro-expressive-code@0.44.4` | Zero-JS Shiki code blocks, diffs, markers |
| `CloudCannon/pagefind` | https://github.com/CloudCannon/pagefind | 5,586 | MIT | 2026-11-26 | `1.6.0` | Static client-side full-text search |
| `biomejs/biome` | https://github.com/biomejs/biome | 26,239 | Apache-2.0 | 2026-11-28 | `2.6.9` | Fast formatting & linting |
| `microsoft/playwright` | https://github.com/microsoft/playwright | 101,230 | Apache-2.0 | 2026-11-27 | `1.65.1` | Browser E2E & visual QA |
| `dequelabs/axe-core-npm` | https://github.com/dequelabs/axe-core-npm | 742 | MPL-2.0 | 2026-11-24 | `@axe-core/playwright` | Automated WCAG accessibility checks |

## Specialized Visualization Libraries (Selectively Integrated)

| Package / Repo | URL | Stars | License | Last Push | Status |
| --- | --- | --- | --- | --- | --- |
| `xyflow/xyflow` (`@xyflow/react`) | https://github.com/xyflow/xyflow | 39,197 | MIT | 2026-11-23 | Approved for node/graph diagrams |
| `stevenpetryk/mafs` | https://github.com/stevenpetryk/mafs | 3,458 | MIT | 2026-11-05 | Approved for interactive math plots |
| `observablehq/plot` | https://github.com/observablehq/plot | 5,439 | ISC | 2026-11-05 | Approved for statistical charts |
| `kieler/elkjs` | https://github.com/kieler/elkjs | 2,918 | EPL-2.0 | 2026-11-25 | Approved for automatic graph layout |
| `terrastruct/d2` | https://github.com/terrastruct/d2 | 25,983 | MPL-2.0 | 2026-11-28 | Approved for declarative architecture diagrams |
| `code-hike/codehike` | https://github.com/code-hike/codehike | 5,402 | MIT | 2026-03-17 | Evaluated; Cryogen implements lightweight native `CodeWalkthrough` to avoid Next/RSC coupling |

## Agent Skills & AI Tooling

| Repo | URL | Stars | License | Last Push | Adoption Decision |
| --- | --- | --- | --- | --- | --- |
| `obra/superpowers` | https://github.com/obra/superpowers | 328,690 | MIT | 2026-11-28 | Adapt TDD, systematic debugging, verification-before-completion |
| `anthropics/skills` | https://github.com/anthropics/skills | 201,720 | Custom/Open | 2026-11-16 | Reference for `SKILL.md` structure & progressive disclosure |
| `vercel-labs/agent-skills` | https://github.com/vercel-labs/agent-skills | 35,068 | MIT | 2026-11-20 | Reference for React/web performance patterns |
| `vercel-labs/agent-browser` | https://github.com/vercel-labs/agent-browser | 54,398 | Apache-2.0 | 2026-11-27 | Reference for browser inspection; Playwright used locally |
| `github/spec-kit` | https://github.com/github/spec-kit | 152,517 | MIT | 2026-11-26 | Adapt SDD spec template (`specs/TEMPLATE.md`) |
| `motiondivision/ai-kit` | https://github.com/motiondivision/ai-kit | 150 | Free MCP | 2026-11-28 | Configure free Motion MCP (`npx motion-ai`), no Motion+ required |
