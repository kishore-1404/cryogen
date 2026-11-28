# Known Technical Debt & Deferred Enhancements

1. **Heavy Visualization Libraries (`@xyflow/react`, `mafs`, `@observablehq/plot`, `elkjs`):** Evaluated and approved in `docs/research/ecosystem-evaluation.md`, deferred from initial `package.json` until a specific article requires them to keep baseline install and bundle sizes minimal.
2. **Executable Sandpack/WebContainer Playgrounds:** Deferred until isolated iframe/sandbox architecture is required by an article.
3. **Motion+ Audits:** MotionScore static/runtime audits require a paid Motion+ subscription; Cryogen uses local Playwright geometry/performance checks and the free Motion AI MCP tier.
