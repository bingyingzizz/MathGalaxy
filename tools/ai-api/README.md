# MathGalaxy AI Interface v1

Zero-dependency, read-only interface to the generated graph. API version 1.0.0 is independent of content version (currently v0.9.5). Use Node.js 22+ or Bun for the CLI; the MCP and HTTP servers use Node.js built-ins. No changes to the existing website, graph schema, renderer or human-facing mg.mjs.

## Quick start
From the repository root:

    node tools/ai-api/cli.mjs meta
    '{"query":"Hahn-Banach","limit":5}' | node tools/ai-api/cli.mjs search -
    '{"id":"thm.hahn-banach"}' | node tools/ai-api/cli.mjs node -
    '{"id":"imp.product"}' | node tools/ai-api/cli.mjs edge -
    '{"seeds":["ax.power","ax.pair","ax.union","ax.sep"],"goal":"thm.product","maxRounds":2}' | node tools/ai-api/cli.mjs ignite -

Use a UTF-8 JSON file or a shell with UTF-8 stdin for non-ASCII arguments. CLI also accepts JSON as one argument, and --graph FILE / --audit FILE (or none) before the method.

## Transports
All transports call the same core and return the same versioned result envelope.

- CLI: node tools/ai-api/cli.mjs METHOD [JSON|-]
- MCP stdio: node tools/ai-api/mcp.mjs. Add to a compatible MCP client's configuration with command "node", args containing the absolute path to mcp.mjs. Supports 2025-03-26 and 2024-11-05 negotiation; no remote MCP server.
- HTTP: node tools/ai-api/http.mjs; GET /v1/health, /v1/meta, /v1/methods; POST /v1/METHOD with JSON arguments. Default 127.0.0.1:8787. Example: curl -H 'Content-Type: application/json' -d '{"id":"imp.product"}' http://127.0.0.1:8787/v1/edge. Loopback only; no browser origins, remote binding, or public deployment. Do not expose without separate authentication, rate limiting and deployment review.

Environment: MATHGALAXY_GRAPH, MATHGALAXY_AUDIT (none disables), MATHGALAXY_PORT. The snapshot is fixed when the process starts; restart to load a new graph. No auto-download or hidden network requests.

## Methods
| Method | Purpose |
|---|---|
| meta | Versions, snapshot hash, audit status counts, regions and clusters |
| search | Ranked lexical retrieval (ID, names, aliases, hooks, Chinese/English text), filters, pagination |
| node | Full node, notes, references, translation metadata |
| edge | Entire edge including proof(s), all premises and audit metadata |
| neighbors | Directional incident edges, full endpoints, pagination |
| dependencies | Bounded backwards dependency or forward impact subgraph |
| subgraph | Bounded neighborhood of multiple nodes |
| ignite | Candidate graph closure with joint premises, audit filter, trace and missing prerequisites |
| proposal | Portable candidate draft, exact statement duplicate check, never writes graph |

Search ranking is explicitly api-lexical-v1, not a promise of identical ranking to the website's browser search. Existing browser search and mg.mjs remain unchanged.

## Audit and ignition semantics

A node is a mathematical text, not a proposition instantiated for an arbitrary object. Supplying a seed asserts only that the caller has selected that node as a graph-level starting point. The closure routine never binds variables, establishes assumptions, checks type compatibility, or proves mathematics. An external model must do those tasks.

An implication is a hyperedge: every source is required simultaneously. Equivalence has two directions; inspect the original proofs and labels. Definition references and analogies are never fired. Weak edges, skeletons, missing proofs and known FAIL/UNCERTAIN (including stale historical failures) cannot fire. Reviewed mode uses only fingerprint-matched PASS edges with text. Explore mode additionally permits unreviewed or stale historical PASS edges with an explicit audit flag. PASS means historical single-reviewer assessment, not formal verification and not a certificate for the upstream dependency closure.

Every response contains the graph SHA-256. The optional audit-baseline.json contains compact Task 6 verdicts for currently public edge IDs, no raw observations. Its original audit snapshot may differ from the published graph; fingerprints determine matches. Each fingerprint covers the edge and full content of each endpoint (excluding derived layer). Changes invalidate the audit match; unrelated graph changes do not. Missing sidecar means no reviewed inference edges. A changed failed proof stays blocked until a fresh independent review supplies a matching verdict. The import command requires an explicitly identified audited graph hash, covers all logical edges, and refuses overwrites:

    node tools/ai-api/import-audit.mjs GRAPH VERDICTS_TSV NEW_AUDIT_JSON EXPECTED_SHA256

Do not mechanically regenerate PASS verdicts after edits. Import only actual review results tied to their audited snapshot.

Ignition outputs steps, newNodes, frontier (including missing premises and blocked reasons), optional goal trace and truncation flag. Each step references its complete source set and original proof ID. The result is always a candidate navigation trace, even in reviewed mode. It is not a Lean proof or mathematical certification. Use edge to retrieve proof text, then check actual hypotheses. Bounds prevent huge traversal results.

Proposal validates IDs, required fields, existing premises and target/new node structure. It returns a hash-addressed unreviewed draft; save the JSON response and submit via the existing content workflow. It cannot automatically update the graph, audit or publish. Exact duplicate text detection is not semantic deduplication.

## Validation
    node tools/ai-api/selftest.mjs

Tests cover real graph snapshot, historical audit counts, synthetic hypergraph conjunction, audit invalidation, skeleton and weak-edge exclusion, cycles, truncation, aliases, proposal validation, HTTP and MCP stdio. No Lean, external model API, npm package, or network beyond a local test listener.
