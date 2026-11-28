# Cryogen Production Operations, Release & Recovery Runbook

- **Production URL:** https://blog.cryogen.dpdns.org
- **Hosting Provider:** Cloudflare Workers Static Assets (`cryogen` Worker, Free Tier `$0/mo`)
- **Repository:** https://github.com/kishore-1404/cryogen (Public, MIT code / CC BY 4.0 articles)
- **Last Verified:** 2026-11-28

## 1. Hosting Comparison & Cost Report ($0/mo Target)

| Provider | Static Bandwidth | File / Size Limits | Commercial Use | Verdict |
| --- | --- | --- | --- | --- |
| **Cloudflare Workers Static Assets** | Unlimited & free | 20,000 files, 25 MiB/file (Free) | Allowed | **Primary** (Cryogen uses 238 files / 7.2 MB) |
| **GitHub Pages** | ~100 GB/mo (soft) | 1 GB site limit | Restricted | **Fallback** (reproducible static mirror if CF unavailable) |
| **Vercel Hobby** | 100 GB/mo | 1M CDN req/mo | Non-commercial only | Evaluated |
| **Netlify Free** | ~15 GB/mo (300 credits) | Hard stop at 300 credits | Allowed | Evaluated |
| **Render Static (Hobby)** | 5 GB/mo | 500 build min/mo | Allowed | Evaluated |

**Billing Guardrails:** Pure static asset requests do not consume the 100,000/day dynamic Worker invocation quota. Keep `cloudflare.config.ts` assets-only (no `main` worker script) and never enable paid Workers/R2/Queues without explicit authorization.

## 2. Domain & DNS Record

- **Registered Domain:** `cryogen.dpdns.org` (DigitalPlat FreeDomain)
- **Authoritative DNS:** Cloudflare Full Zone (`roan.ns.cloudflare.com`, `serena.ns.cloudflare.com`, Zone ID `e0c3387e27021e2bfe0507cdec0d9bf5`)
- **Production Hostname:** `blog.cryogen.dpdns.org` (Workers Custom Domain binding)
- **Lifecycle & Revocation Risk:** `dpdns.org` is a free public-suffix namespace subject to DigitalPlat AUP and upstream registry policies. Always keep `CRYOGEN_SITE_URL` parameterized in `astro.config.mjs` so migrating to a paid domain requires only updating `astro.config.mjs`, `public/robots.txt`, and `cloudflare.config.ts`.

## 3. Scoped Credentials & Least Privilege

Never store credentials in the repository or agent skills.

| Credential | Scope / Permissions | Owner | Where Stored | Rotation |
| --- | --- | --- | --- | --- |
| Local `cf` OAuth | Interactive maintainer OAuth | Maintainer | Local keyring | `cf auth login --force` |
| `CLOUDFLARE_API_TOKEN` | `Workers Scripts:Edit` + `Zone:DNS:Read` (or `Workers Custom Domains`) on `cryogen` only | Maintainer | GitHub `production` environment secret | Rotate every 90 days in CF Dashboard -> API Tokens |
| `CLOUDFLARE_ACCOUNT_ID` | Account identifier (`1bcc7971517d5781b7af7c0607b2518f`) | Maintainer | GitHub `production` environment secret | Static ID |

## 4. Weekly Publishing & Release Workflow

1. Author creates/edits article in `src/content/articles/*.mdx` (with `draft: true` until reviewed).
2. Run `pnpm viz:build` if `.d2`, `.py`, or `.c4` sources changed.
3. Run `pnpm verify` locally and inspect rendered screenshots.
4. Open PR -> `Cryogen CI` (`.github/workflows/ci.yml`) validates and uploads `dist/` artifact.
5. Set `draft: false`, merge to `main`, and trigger **Deploy Production** (`.github/workflows/deploy-production.yml` via `workflow_dispatch`) or run `cf deploy ./dist --tag $(git rev-parse --short HEAD)` locally.
6. Verify live HTTP 200, headers, search, RSS, and interactive islands.

## 5. Rollback Procedure

1. List deployed Worker versions:
   `cf workers versions list cryogen`
2. Identify the previous known-good Version ID and roll back traffic:
   `cf workers deployments create cryogen --versions <GOOD_VERSION_ID>@100`
3. Verify `https://blog.cryogen.dpdns.org/` returns HTTP 200, then `git revert` the faulty commit on `main`.

## 6. Disaster Recovery Runbook

- **A. Failed deployment:** Roll back to previous Worker Version ID (`cf workers deployments create`) or redeploy `dist/` artifact from last green CI run.
- **B. Cloudflare unavailable:** Build `pnpm build` and deploy `dist/` to GitHub Pages (`actions/deploy-pages`) as temporary fallback.
- **C. `dpdns.org` revoked/unavailable:** Serve via `cryogen.<account>.workers.dev` or bind a new domain in `cloudflare.config.ts` and `CRYOGEN_SITE_URL`.
- **D. DNS misconfiguration:** Restore `blog.cryogen.dpdns.org` Custom Domain binding via `cf deploy`.
- **E. Compromised CI token:** Revoke `CLOUDFLARE_API_TOKEN` immediately in Cloudflare Dashboard, inspect `cf workers deployments list cryogen`, issue new scoped token in GitHub Secrets.
- **F. Dependency supply-chain incident:** Freeze deployments, revert `pnpm-lock.yaml` to last audited commit, run `pnpm audit`, and redeploy verified build.

## 7. Observability & Monitoring

- **Web Analytics:** Cloudflare RUM enabled on `cryogen.dpdns.org` (cookieless, `$0/mo`).
- **Uptime & TLS Monitor:** `.github/workflows/uptime-monitor.yml` checks `/`, `/articles/`, `/articles/why-distributed-locks-alone-cannot-guarantee-correctness/`, `/lab/`, `/rss.xml`, `/sitemap-index.xml`, and TLS certificate dates every 6 hours.
