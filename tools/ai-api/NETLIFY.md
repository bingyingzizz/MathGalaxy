# Dedicated GET API preview

This adapter does not change the website, existing CLI/HTTP/MCP transports, graph or audit. It exposes health, methods and the eight read-only retrieval/closure methods via GET /v1/METHOD. No proposal endpoint. Read /v1/methods for the query schema. Arrays accept comma-separated or repeated parameters; booleans are true/false; integers are decimal. All successful responses carry the actual graph SHA and snapshotMatch. Reviewed ignition only uses fingerprint-matched eligible PASS edges; it is not formal proof.

Run from the repository root with Node 22:

    node tools/ai-api/get.selftest.mjs
    node tools/ai-api/netlify-build.mjs

A mismatched graph/audit pair fails the default build. For temporary transport testing only:

    node tools/ai-api/netlify-build.mjs --allow-stale-preview

Use a dedicated unpublished Netlify deploy, never --prod. The existing probe production deployment and MathGalaxy website must remain unchanged. Do not claim a stale snapshot is current, or a reviewed candidate is a proof. Synchronize a genuine audited graph and rerun tests before accepting the preview. Do not regenerate verdicts or alter the audit hash to silence a mismatch.

Example routes: /v1/search?query=flat%20module ; /v1/node?id=... ; /v1/edge?id=... ; /v1/ignite?seeds=...,...&mode=reviewed. Read full proof before using it. Public production needs a separate resource/rate-limit review.

Verify a draft against the same checkout with Node 22 or later.

    node tools/ai-api/netlify-live.selftest.mjs https://DRAFT_HOST

The test checks all routes, error responses and the joint premises of imp.found-to-noself.
