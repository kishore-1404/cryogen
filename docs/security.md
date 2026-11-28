# Security & Trust Boundaries

1. **Trusted MDX Boundary:** Articles in `src/content/articles/` are repository-authored trusted content. Never fetch or compile untrusted remote MDX.
2. **Playgrounds:** Future live code execution playgrounds must run in sandboxed iframes (`sandbox="allow-scripts"`) or isolated WebContainers—never `eval` in the main origin.
3. **Secrets & Privacy:** Never commit `.env`, API tokens, personal emails, or private paths. `.gitignore` excludes local environment files and test artifacts.
4. **Third-Party Provenance:** All external skills are tracked in `.agents/skills-lock.json`; MCP servers in `.mcp.json` run project-local without credential leakage.
5. **Security Headers:** `public/_headers` sets `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `X-Frame-Options: SAMEORIGIN`.
