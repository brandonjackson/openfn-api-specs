# AGENTS.md — maintenance loop for openfn-api-specs

This repo is a **tracked, full-coverage copy of the external API surface every
OpenFn adaptor can reach**. It is maintained by an agent (or a human) running the
loop described here. The human-facing overview is in `README.md`; this file is
the operating manual for keeping the copy correct and current.

## North star

**Every adaptor has a spec that is `complete`, `full` and checked within 90
days.** `manifest.json` carries the effective `completeness` and `coverage` for
every adaptor, and `pnpm specs report` buckets them. Both are what you steer by:
a run that doesn't move an adaptor toward `ok` hasn't moved the north star.
As of 2026-12-16, 58 of 104 are `ok`; 45 are best effort with a stated reason
(docs-only, private API, defunct vendor); 1 is a declared subset (msgraph); none
make no claim. "No claim" counts as incomplete, not as fine.

This spec is also **the denominator for the two sibling repos**, which is why
getting it right matters beyond this repo:

- openfn-mocker's mock coverage = spec operations its guide exercises ÷ all
  operations in `openapi.json` (its `coverage.json`).
- adaptors-storybook's snippet coverage = resource groups (the `##` headings
  in `endpoints.md`) with at least one snippet ÷ all resource groups (each
  package's `snippet-coverage.json`).

So a missing endpoint shows up downstream as a snippet or mock request that
"matched no spec operation", and a regrouping in `endpoints.md` moves the
storybook's percentages. Read those signals as input (step 2 of the loop), and
expect your changes to move the other repos' numbers.

## Why full coverage (read this first)

Every adaptor inherits generic builders — `get()`, `post()`, `request()`, etc. —
so a workflow can call **any** endpoint of the vendor's API, not just the
adaptor's named operations. Therefore:

- **`openapi.json` must describe the whole vendor API**, not a hand-picked slice.
- A narrowed view is legitimate **only when derived from a full source of truth**
  — never hand-authored on its own. The full spec stays the source of truth.
- Where a full machine spec exists upstream, we **commit it verbatim** as
  `upstream.<ext>` (`upstream.json`, or `upstream.yaml` for a YAML spec — kept
  byte-for-byte) and treat it as ground truth. It is **never edited**. If a content
  change is ever unavoidable (e.g. redacting an example value that trips secret
  scanning), it is the smallest possible change, recorded in `source.json`'s
  `modifications[]`, and logged — never silent. `pnpm test` re-hashes the committed
  upstream against `upstream.contentHash`, so a later edit can't slip in unnoticed.

"Full" means different things by origin, and provenance must say which:

| situation | source of truth | what "full" means | completeness |
| --------- | --------------- | ----------------- | ------------ |
| vendor OpenAPI, saved verbatim (`found-openapi`) | the upstream spec (`upstream.json`) | the vendor's own complete spec — the gold standard | `complete` (by definition; needs no separate claim) |
| other machine spec, converted (Swagger/Discovery/GraphQL/CSDL) | the upstream spec (`upstream.json`) | the entire documented API, once the conversion covers it | `complete` when declared (conversion can lose fidelity) |
| docs only, no machine spec | the vendor docs | the entire *documented* API, best-effort | `best-effort` |
| non-REST (SQL/Redis/SFTP/…) | the adaptor's operation surface | every operation the adaptor exposes | `complete` (bounded surface) |
| private / undocumented API | reverse-engineered from adaptor source + mocks | as much as can be recovered | `best-effort` |

A vendor-provided OpenAPI is the authoritative baseline, so `found-openapi` is
treated as `complete` without a separate claim. Authority still decays: a
`complete` spec is re-checked against `upstream.contentHash` and ages into
`stale`, and an explicit `coverage: subset` in `source.json` always overrides
the default (e.g. if we knowingly ship a narrowed view).

## The environment (what we track)

1. **The adaptor list** — `openfn/adaptors` `packages/*`. Adaptors are added and
   removed; the cached list is `_adaptors.json` (refresh with `pnpm specs list --refresh`).
2. **Each vendor's API surface** — which itself drifts as vendors ship changes.

Both axes move. The loop's job is to keep our copy converged on both.

## Layout

```
specs/adaptors/<adaptor>/
  upstream.json      verbatim upstream machine spec, exactly as fetched (source of
                     truth). Present when origin is found-openapi or converted.
  openapi.json       full-coverage OpenAPI 3.x we serve. Equals upstream normalised
                     to 3.x, the conversion of upstream, or authored from docs/surface.
  source.json        provenance (schema below)
  endpoints.md       one line per operation, grouped by resource — derived from
                     openapi.json. The compact view an AI assistant reads to pick an
                     operation (Stripe: ~60 KiB instead of ~8 MB); it then looks the
                     operationId up in openapi.json for the body/response shape.
  data-schemas/      JSON Schema per data object, derived from openapi.json + index.json
```

**Invariant:** `openapi.json` is full coverage. Any subset is derived from it and
`upstream.json`/`openapi.json` remain authoritative.

## Provenance — `source.json`

```jsonc
{
  "adaptor": "stripe",
  "npm": "@openfn/language-stripe",

  "origin": "found-openapi",        // found-openapi | converted | generated | synthesized
  "upstreamFormat": "openapi-3.1",  // openapi-3.1 | swagger-2.0 | google-discovery | csdl | graphql-introspection | docs | adaptor-surface

  "coverage": "full",               // full | subset
  "derivedFrom": null,              // when coverage=subset: the full artifact it was derived from (e.g. "upstream.json")
  "subsetRule": null,               // when coverage=subset: the mechanical narrowing rule (resources, maxSegments,
                                    // include, title, note) that `convert` re-applies after every capture
                                    // (src/subset.ts), so a refreshed upstream re-derives the subset (msgraph)

  "completeness": "complete",       // complete | best-effort
  "completenessReason": null,       // required when best-effort: docs-only | private-api | partial-docs | ...

  "upstream": {                     // present when a machine spec exists (found-openapi | converted)
    "specUrl": "https://…/openapi.json",
    "format": "openapi-3.1",
    "contentHash": "sha256:…",      // hash of upstream.json as fetched — drift detector
    "fetchedAt": "2026-07-06"
  },

  "attempts": [                     // the finding-step decision trail (why we landed where we did)
    { "kind": "openapi", "url": "https://…", "result": "used" },
    { "kind": "postman", "url": "https://…", "result": "not-found", "note": "no public workspace" }
  ],
  "verifiedAgainst": ["ast.json"],  // what the surface was cross-checked against

  "supplement": null,               // optional agent-authored OpenAPI fragment merged after
                                    // upstream: { file: "supplement.json", from: [urls], note }
                                    // — operations the vendor spec structurally omits (openmrs)

  "modifications": [],              // content edits forced onto a verbatim upstream —
                                    // MUST be empty for a clean copy; each entry is a
                                    // loud, reviewable exception (e.g. a redacted example)

  "sources": ["https://…"],         // URLs consulted
  "capturedAt": "2026-07-06",       // when this spec content was produced
  "lastCheckedAt": "2026-07-06",    // when we last verified against upstream (staleness clock)
  "notes": "…"
}
```

`attempts[].result` is one of `used | not-found | rejected`. Logging the misses
is what makes `generated`/`best-effort` trustworthy rather than lazy: it shows the
machine-spec hunting grounds were actually checked and came up empty.

## Feedback — `pnpm specs report`

Every adaptor lands in exactly one bucket:

- **ok** — full coverage, completeness acknowledged, validates, checked recently.
- **new** — present in `openfn/adaptors`, no directory here yet.
- **missing** — directory exists but no `openapi.json` or no `source.json`.
- **stale** — `lastCheckedAt` older than the threshold (default 90 days); not
  re-verified against upstream recently.
- **incomplete** — `coverage ≠ full`, or `completeness = best-effort`
  (knowingly partial: docs-only / private API). Surfaced, not hidden.
- **at-risk** — `upstream.contentHash` differs on re-fetch (the API moved under
  us), or `upstream.specUrl` no longer resolves.
- **wrong** — fails validation: invalid OpenAPI, data-schema drift, dangling
  `$ref`, or malformed provenance.

These same buckets, plus each adaptor's quality tier, freshness and notes, are
published as a static dashboard by `pnpm specs site` (a self-contained
`site/index.html`). The `Deploy status dashboard` GitHub Action rebuilds it on
every push to `main` and weekly, so the staleness clock re-evaluates over time.

**Coverage across repos.** `manifest.json` also gives each adaptor its
effective `coverage` and `completeness` (the report's defaulting rule: a
verbatim vendor OpenAPI is full + complete) and `resourceGroups`, the number of
resource groups in `endpoints.md`. This spec is the shared denominator for the
other two repos: openfn-mocker measures mock coverage as spec operations its
guide exercises, and adaptors-storybook measures snippet coverage as resource
groups with at least one snippet, using `operationResources()` to map a
conformer-matched operation to its group. The storybook shows all three.

## The loop (the agentic process)

1. **Refresh the environment.** `pnpm specs list --refresh`; diff against
   `_adaptors.json` to find added/removed adaptors.
2. **Get feedback.** `pnpm specs report` to bucket every adaptor. The report
   reads only what is committed and never fills in at-risk. To find drift, run
   `pnpm specs drift`: it re-fetches every committed upstream (parts and the
   per-file hashes in openlmis' and mtn-momo's attempt notes included) and
   compares sha256, printing `changed` or `unreachable` rows.
   `changed` means the bytes moved, not that the API did, so diff before
   re-capturing. An upstream whose `specUrl` is pinned to a commit
   (kobotoolbox, aws-s3) is compared with the repo's HEAD; re-capture it at the
   new commit. These move on every fetch and are no drift on their own:
   - Google Discovery documents (see step 4): key order.
   - ocl: defaults worked out at request time: `BundleMeta.lastUpdated`, and the
     `start_date`/`end_date` of `/admin/reports/monthly-usage/job/`, which move
     each month. Compare the derived `openapi.json` ignoring those.
   - mailgun: the committed copy carries the two redactions in
     `modifications[]`; a fresh fetch that differs only on those two lines is
     unchanged.
   - openmrs: the Bahmni demo sometimes repeats its `security` entry.
   - msupply is a GraphQL endpoint: the check re-runs the introspection query
     and compares what the schemas declare, so `changed` there is real drift.
     Re-capture with `convert msupply --url=<specUrl>`, then give each new root
     field it warns about a resource tag in `graphql.json` and run `convert
     msupply` again.
   - dhis2 (`unreachable`): the play instance serves the spec only to a
     logged-in client. Its public `/api/loginConfig` carries the demo login in
     `applicationNotification`; fetch the spec with that as Basic auth (GETs
     only), compare the sha256, and re-capture with `convert --from=<file>` so
     no credential reaches `specUrl`. The `required` lists of
     `MetadataExportParams` and `Grid` flip between two values across server
     restarts, and so does the type of `eventStatus` on
     `/api/analytics/trackedEntities/query/*` (array of strings, or a boolean
     defaulting to `[]`, which is wrong); a difference only there, on an
     unchanged `/api/system/info` revision, is no drift. divoc's Wayback snapshot and memento's Apiary blueprint
     answer 403 from this environment.
   Docs-only specs have no hash to compare, so an unchanged endpoint list is
   not an unchanged API: compare the pages' field tables too (Flutterwave
   rewrote all 57 reference pages in December 2026 with the same endpoints).
   For a spec derived from vendor source (openelis, openimis, primero,
   rapidpro, commcare, godata, ihris, sunbird-rc, openboxes), diff the API directories
   between the commit in its `notes` and HEAD, and compare each operation's
   parameters and body with its handler, not only the route list: openelis had
   49 operations with an undeclared request body that way.
   Compare the responses with the code that renders them too (Primero's jbuilder
   views), and what a list does with paging: primero had 30-odd operations whose
   body or parameters followed stale vendor docs. Running the docs' own example
   bodies through `specs conform` shows quickly where docs and spec part ways.
   An allowed-methods list decides what exists, not the docs or a pattern that fits the
   other resources: commcare had six web-user writes its server refuses, and a resource at
   the wrong path because the class sets its own name. Where docs and code disagree, look
   for the vendor's test of it (commcare's `form_id`, which its docs call `xform_id`).
   Also check
   the downstream signals: requests in adaptors-storybook's
   `packages/<a>/snippet-coverage.json` (`offSpec`) or openfn-mocker's
   ledgers (`unknown-operation`) that match no operation in our spec. Each is a
   candidate spec gap, though it may equally be a wrong snippet or mock; check
   the vendor before adding anything.
3. **Pick work**, in priority order: `wrong` → `at-risk` → `missing`/`new` →
   `incomplete` → `stale`. Within a bucket, prefer adaptors that openfn-mocker
   mocks or that have snippets in adaptors-storybook: their specs are the
   denominator other work is measured against.
4. **Do the finding step.** `pnpm specs instructions <adaptor>` emits a precise
   work order. Execute it — this is the agentic part, deliberately not a scraper:
   - Prefer a machine spec. `pnpm specs convert <adaptor> --url=<specUrl>` does
     the capture: it recognises OpenAPI 3.x (JSON or YAML), Swagger 2.0,
     Google Discovery, Smithy 2.0 (AWS's service models) and GraphQL
     introspection (`--graphql` on the first capture), writes the fetched bytes verbatim to `upstream.<ext>`,
     derives the full `openapi.json`, and records `origin`, `upstreamFormat` and
     `upstream.*` (incl. `contentHash`). Then verify the coverage yourself and
     claim `coverage: full` / `completeness: complete` (`--complete` writes both).
   - Vendor splits one API across several specs (Mailgun: Send, Validate,
     Inspect, Optimize)? Capture the primary with `--url`, then each other file
     with `pnpm specs convert <adaptor> --add-part=<specUrl> --part=<name>`. Each
     part is committed verbatim as `upstream-<name>.<ext>`, hash-locked under
     `upstream.parts[]`, and merged into `openapi.json` on every derivation; a
     part that redefines a path or component differently fails the merge. A part
     may be OpenAPI 3.x or Swagger 2.0 (converted as a primary would be), and may
     live on its own host: its paths then carry the part's `servers` at path-item
     level (OCL's FHIR R4 document on fhir.openconceptlab.org), and
     `endpoints.md` names that base beside the document's.
   - Vendor spec structurally can't describe part of the API (OpenMRS's Swagger
     generator walks only resource handlers, so its plain Spring controllers are
     absent from every generated document)? Author just those operations, from
     vendor source or docs, into `supplement.json` and record it under
     `source.json` `supplement` (`file`, `from[]`, `note`). `convert` merges it
     after the upstream and its parts on every derivation; the merge may only
     add, and fails on any redefinition of an upstream path or schema. It is
     agent-authored, never hashed as an upstream, and does not by itself earn a
     `complete` claim.
   - No machine spec → author the full documented API from vendor docs.
     `completeness: best-effort` with a reason.
   - Non-REST → synthesize the full operation surface from the adaptor.
   - Record every `attempt` (including the misses) and `verifiedAgainst`.
   - Google Discovery documents (bigquery, gemini, gmail, googledrive,
     googlehealthcare, googlesheets) come back with keys and parameters in a
     different order on every fetch, so their `contentHash` always differs.
     Before re-capturing one, compare the derived `openapi.json` with keys and
     arrays sorted; if only the order (or just `x-discovery-revision`) moved,
     keep the committed copy and log `checked`.
   - developers.hubtel.com answers 403 to non-browser User-Agents, Node's
     fetch included. To re-check or re-capture hubtel, download the spec with a
     browser User-Agent and pass it to `convert --url=<specUrl> --from=<file>`.
   - Re-capturing a drifted upstream: `convert --url` merges into `source.json`
     but drops the curated note on the re-used attempt; restore it. An adaptor
     whose `openapi.json` merges several upstreams by hand (sunbird-rc) or
     whose upstream carries `modifications[]` (mailgun) needs that step redone
     by hand after `convert`; check that it reproduces the committed
     `openapi.json` from the old upstream before trusting it on the new one.
   The standard procedure for this step — spec hunting, docs scraping, the
   OpenAPI house rules, and the cross-reference pass — is the
   [`api-spec-ingestion` skill](./.claude/skills/api-spec-ingestion/SKILL.md).

   The `coverage`/`completeness` claim is always the agent's, never the tool's: a
   fetch can prove what a document contains, not that the document covers the
   vendor's whole API. Where it doesn't, say so — a third-party rendering that
   lags the vendor, or an RPC surface that can't be enumerated, is
   `best-effort` with a reason, and stays visible in the report.
5. **Derive.** `pnpm specs data-objects <adaptor>` regenerates the data-schemas and
   `pnpm specs index <adaptor>` regenerates `endpoints.md`.
6. **Validate.** `pnpm test` (drift, dangling refs, provenance, OpenAPI shape).
   Fix and repeat until green.
7. **Log + commit.** Append maintenance-log entries (below) and commit. Git is
   the primary version/timestamp record; the log is the human-readable narrative.
8. **Rebuild the index.** `pnpm specs manifest`. The PR description says which
   adaptors moved bucket (e.g. `incomplete → ok`), so the change to the north
   star is visible in review. The storybook picks the new manifest up on its
   next daily deploy; openfn-mocker picks new specs up when its lockfile is
   bumped.

## Audit log — `specs/adaptors/maintenance-log.jsonl`

Append-only JSON Lines. **Write an entry only when something actually happened** —
a scrape/check was performed, a problem was detected, or a fix was applied. Never
log a clean no-op run (git already shows "nothing changed").

```jsonc
{ "ts": "2026-07-06T09:27:29Z", "adaptor": "stripe", "event": "upstream-changed",
  "detail": "contentHash changed since 2026-04-01", "from": "sha256:aaa", "to": "sha256:bbb", "by": "agent" }
```

`event` ∈ `scraped | checked | new | missing | stale | drift | upstream-changed | incomplete | fixed | error`.
Keep `detail` short; use `from`/`to` for before→after values. `by` is `agent` or `cli`.

## Invariants (enforced by `pnpm test` in CI)

- Every `openapi.json` is valid OpenAPI 3.x with `info.title` and `paths`.
- Every committed data-schema equals a fresh extraction (no drift).
- Every committed `endpoints.md` equals a fresh derivation from `openapi.json` (no drift).
- Every sibling `$ref` resolves; every data-object declares the 2020-12 dialect.
- `source.json` provenance is well-formed (origin in the enum, non-empty
  `sources`, `capturedAt`/`lastCheckedAt` are ISO dates).
- A `full`/`complete` claim must not silently regress — see the coverage checks.
- Every `openapi.json` compiles under the conformance engine (`src/conform.ts`):
  a response schema Ajv cannot take is a `schema-error` and fails
  `test/conform-specs-*.test.ts`.
- The committed `manifest.json` equals a fresh rebuild (so step 8 can't be
  skipped). It carries no build timestamp — `dataUpdatedAt` is derived from the
  registry's own dates, so a no-op rebuild is byte-identical.
