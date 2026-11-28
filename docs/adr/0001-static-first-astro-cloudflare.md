# ADR 0001: Static-First Astro on Cloudflare Workers

- **Status:** Accepted
- **Date:** 2026-11-28

## Context
Cryogen is an independent technical publication with rich interactive React/Motion explanations. It needs fast global delivery, zero-JS default for prose/code, and low operational cost.

## Decision
Use **Astro 7** with `output: 'static'` deployed via **Cloudflare Workers Static Assets** (`wrangler.jsonc` with `assets.directory = "./dist"`). Interactive components hydrate selectively via Astro Islands (`client:visible` / `client:idle`).

## Consequences
- Articles and code blocks (Expressive Code / Shiki + KaTeX) ship 0 KB of client JS by default.
- No server runtime, database, or auth is required initially; dynamic Workers endpoints can be added later via `@astrojs/cloudflare` only when a concrete requirement arises.
