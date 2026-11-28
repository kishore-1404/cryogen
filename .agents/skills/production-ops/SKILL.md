---
name: production-ops
description: Deploy, verify, troubleshoot, and roll back Cryogen in production on Cloudflare Workers Static Assets and GitHub Actions.
---

# Cryogen Production Operations

Consult [docs/operations.md](../../../docs/operations.md) for full runbooks, DNS records, and DR procedures.

## 1. Pre-Deploy Gate
1. Ensure all diagram sources are fresh: `pnpm viz:check`
2. Run full verification: `pnpm verify`
3. Confirm drafts have `draft: true` if not ready for public release.

## 2. Deploy & Tag
- Deploy via `cf` CLI (uses `cloudflare.config.ts` + `./dist`):
  `cf deploy ./dist --tag "$(git rev-parse --short HEAD)" --message "Release summary"`
- Or trigger `.github/workflows/deploy-production.yml` (`workflow_dispatch`) from GitHub Actions.

## 3. Post-Deploy Verification
- Check HTTP 200 & security/cache headers:
  `curl -sSI https://blog.cryogen.dpdns.org/`
- Check RSS, Sitemap, Robots, and 404:
  `curl -sSI https://blog.cryogen.dpdns.org/rss.xml`
  `curl -sSI https://blog.cryogen.dpdns.org/sitemap-index.xml`
  `curl -sSI https://blog.cryogen.dpdns.org/nonexistent` (expect 404)

## 4. Rollback
- List versions: `cf workers versions list cryogen`
- Route 100% traffic to previous known-good version:
  `cf workers deployments create cryogen --versions <VERSION_ID>@100`
