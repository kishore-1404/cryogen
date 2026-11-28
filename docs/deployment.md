# Deployment (Cloudflare Workers Static Assets)

## Configuration
- `cloudflare.config.ts` configures Cloudflare Workers Static Assets (`name: "cryogen"`, `notFoundHandling: "404-page"`, custom domain `blog.cryogen.dpdns.org`).
- `public/_headers` configures immutable caching for hashed `/_astro/*` assets, revalidation for HTML/RSS/sitemap/search, and security headers (CSP, HSTS, X-Frame-Options, Referrer-Policy).
- `public/robots.txt` allows indexing of public routes while disallowing `/design-system`.

## Commands
- Build + Pagefind index: `pnpm build`
- Local preview via Astro: `pnpm preview`
- Deploy production via `cf` CLI: `cf deploy ./dist --tag "$(git rev-parse --short HEAD)"`

## CI/CD & Monitoring
- `.github/workflows/ci.yml` — PR & `main` validation (`verify:quick`, `build`, Playwright E2E, visual QA).
- `.github/workflows/deploy-production.yml` — Authorized production deployment (`workflow_dispatch`).
- `.github/workflows/preview.yml` — Non-indexable preview builds (`CRYOGEN_PREVIEW=true`).
- `.github/workflows/uptime-monitor.yml` — Scheduled 6-hour HTTP + TLS health check.
- See [operations.md](./operations.md) for rollback, DR, and credential scopes.
