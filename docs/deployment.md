# Deployment (Cloudflare Workers Static Assets)

## Configuration
- `wrangler.jsonc` configures Cloudflare Workers Static Assets pointing to `./dist` with `not_found_handling: "404-page"`.
- `public/_headers` configures immutable caching for hashed `/_astro/*` assets and security headers.
- Because `output: 'static'` is used, no server Worker script (`main`) is required initially.

## Commands
- Build + index: `pnpm build`
- Local preview via Astro: `pnpm preview`
- Local preview via Wrangler: `pnpm dlx wrangler dev`
- Deploy (requires human authorization & Cloudflare auth): `pnpm dlx wrangler deploy`

## CI
`.github/workflows/ci.yml` runs `pnpm verify:quick`, `pnpm build`, and Playwright E2E/visual checks on pull requests and main branch pushes.
