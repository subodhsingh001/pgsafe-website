# PGSAFE product website

Standalone Next.js 15 / React 19 / TypeScript website. Plain responsive CSS, no UI framework. Nine pages, searchable rule catalog, actual PGSAFE 3.0.0 CLI-backed SQL analysis endpoint, JSON export, SEO routes, mobile navigation and documentation. CLI demo and rule catalog sourced from the supplied PGSAFE v3 review archive.

## Run locally (Node 22+)

```powershell
npm install
npm test
npm run dev
```

Open http://localhost:3000. Run `npm run build` then `npm start` for production validation. Commit the generated package-lock.json after installation. This archive has no lockfile because registry access was unavailable during creation.

## Smoke test

With the server running, use Playground to analyze DROP COLUMN (expect PG002), CREATE INDEX (PG001), a nullable ADD COLUMN, and malformed SQL (expect error). Change PostgreSQL version, export JSON, search rules, check mobile navigation and all routes. Verify `npm audit` and `npm run build` before deployment.

## Deploy

Create a separate personal GitHub repository, push the source and import into Vercel using Next.js preset and Node 22+. Add pgsafe.sukoaa.com in project Domains and follow the displayed DNS instructions. Verify native parser packaging on the deployed Node runtime. Do not expose the public analyzer until abuse protection (distributed rate limits, request deadlines, hosting spend limits and isolation review) is configured. The endpoint uses a bounded subprocess and temporary files, not a database or shell. Per-instance concurrency is not a global rate limit. No SQL execution or intentional persistent SQL storage. Use local CLI for confidential input.

## Verification status

Catalog unit tests run during packaging. npm registry DNS unavailable; dependency install, Next build, browser checks and real CLI endpoint execution not verified here. No deployment performed. Roadmap is proposed, not a commitment. Studio page uses the supplied CLI demo, not fabricated extension screenshots.

## Website 1.1 upgrade

Run `npm ci`, `npm test`, `npm audit`, `npm run build`, then `npm run start -- -p 3001`.
The playground uses a dependency-free highlighted textarea, not Monaco. Highlighting is lexical, not a full PostgreSQL grammar. History is opt-in and stores counts only. HTML exports escape report text and can be printed from a browser.

Public Vercel deployment requires UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN (see .env.example). The shared fixed-window quota is 60 requests per minute across the deployment, not a per-user quota; Redis failure blocks analysis. Set PGSAFE_REQUIRE_RATE_LIMIT=1 on other public hosts. This is not a hostile-input sandbox. Verify hosted CLI tracing, abuse controls and actual Redis integration before launch. No SQL is executed.

CI checks dependencies, unit tests and build. Browser and real API smoke tests must still be run on the target deployment. Keep the existing working v1.0 folder as a rollback.

## Release and migration guide update

The guides, demo and release summaries distinguish the published stable CLI from the opt-in rehearsal RC and unreleased Dependency Explorer preview. Demos use reviewed synthetic evidence and run without public database execution.
