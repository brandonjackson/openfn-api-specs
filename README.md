# openfn-api-specs

Maintained **OpenAPI 3.x specs** and standalone **data-object schemas** for every
adaptor in [OpenFn/adaptors](https://github.com/OpenFn/adaptors) — one focused
API spec per adaptor, and from each, the set of data objects that system returns
as clean, reusable JSON Schema files.

This started life inside [openfn-mocker](https://github.com/brandonjackson/openfn-mocker)
and was extracted here so the specs can be a shared source of truth.

## Why

The schemas serve two independent consumers, and neither should leak into the
other:

1. **Seed-data generation** (openfn-mocker): assembles a mock seed dump from
   these objects. That mapping lives in mocker, not in these files.
2. **Lightning tooling**: expected trigger payloads, data-mapping, type-checking
   and testing — built on "what the data coming in looks like". This needs the
   object types pristine, so no seed/mocker shape is baked in here.

## Full coverage, not a slice

Every adaptor inherits generic `get()`/`post()`/`request()` builders, so a
workflow can call **any** endpoint of the vendor's API — not just the adaptor's
named operations. Each `openapi.json` therefore aims to describe the **whole
vendor API**. Where a machine spec exists upstream it is committed **verbatim**
as `upstream.json` (the source of truth) and the served spec is derived from it.
A narrowed view, if ever needed, is derived from the full spec — never
hand-authored on its own.

The agent-run **maintenance loop** that keeps this copy correct and current —
the environment definition, the feedback buckets (new / missing / stale /
incomplete / at-risk / wrong), the provenance schema, and the audit log — lives
in [`AGENTS.md`](./AGENTS.md).

## Layout

```
specs/adaptors/
  _adaptors.json          cached adaptor list from openfn/adaptors
  manifest.json           aggregate coverage index
  maintenance-log.jsonl   append-only audit log (scrapes, problems, fixes)
  <adaptor>/
    upstream.json         verbatim upstream machine spec (source of truth), when one exists
    openapi.json          full-coverage OpenAPI 3.x (found, converted, or generated)
    source.json           provenance: origin, coverage, completeness, upstream, dates
    endpoints.md          one line per operation, grouped by resource (derived; the compact
                          view for an AI assistant — pick an operation here, then look its
                          operationId up in openapi.json)
    data-schemas/
      <Object>.json       one standalone JSON Schema per data object
      index.json          lists the objects + which are top-level resources
```

`source.json.origin`:

| origin           | meaning                                                              |
| ---------------- | -------------------------------------------------------------------- |
| `found-openapi`  | an official OpenAPI 3.x doc was found online and saved verbatim      |
| `converted`      | another machine spec (Swagger 2.0 / Discovery / Postman / WSDL / GraphQL) converted to OpenAPI 3.x |
| `generated`      | no machine spec existed — authored from the vendor docs (documenting pass) |
| `synthesized`    | non-REST adaptor (DB / protocol / internal) — modelled from the adaptor's own operation surface |

## Maintenance CLI

```
pnpm install
pnpm specs list                       # adaptor list from openfn/adaptors (cached)
pnpm specs status                     # who has openapi.json + data-schemas/
pnpm specs missing                    # adaptors with no OpenAPI spec
pnpm specs drift [<a>]                # re-fetch committed upstreams, compare hashes (read-only)
pnpm specs instructions <a|--missing> # per-adaptor agentic work order (the finding step)
pnpm specs convert <a> [--url=<spec>] # capture an upstream machine spec (the capture step)
pnpm specs data-objects <a|--all>     # extract standalone data-object schemas
pnpm specs manifest                   # rebuild manifest.json
pnpm specs site                       # build the static status dashboard (site/index.html)
pnpm specs conform <a> --exchanges=<f> # check recorded HTTP traffic against an adaptor's spec
```

The **finding step is agentic**: `pnpm specs instructions` emits a precise work
order (which endpoints the adaptor calls, where to look for a spec, the required
OpenAPI shape, where to save files). An AI agent — or a human — executes it,
doing the web research a fixed scraper can't. The tool handles the deterministic
parts: listing, status, data-object extraction, and the manifest.

Once a spec URL is found, `pnpm specs convert <adaptor> --url=<specUrl>` does the
capture: it recognises OpenAPI 3.x (JSON or YAML), Swagger 2.0 and Google
Discovery documents, writes the fetched bytes verbatim to `upstream.<ext>`,
derives the full-coverage `openapi.json`, and records the origin, format and
`contentHash` in `source.json`. It deliberately does *not* write the
`coverage`/`completeness` claim — whether a spec really covers the whole vendor
API is a judgement to make and record, not something a fetch can assert; pass
`--complete` once you have verified it.

Run it with no `--url` to re-derive `openapi.json` from the upstream already
committed — what you want after changing a converter, since the upstream bytes
(and so the `contentHash`) have not moved.


## Conformance engine

`createConformer(openapi)` (exported from the package, and behind
`pnpm specs conform`) answers one question: does an observed HTTP exchange
conform to the spec? It is transport-agnostic on purpose. You hand it a
recorded request/response pair and it returns violations, so the same engine
checks a mock server, a real adaptor run against a live instance, or a captured
HAR, without this repo knowing anything about who produced the traffic.

```ts
import { createConformer, getOpenapi } from 'openfn-api-specs';

const c = createConformer(getOpenapi('dhis2'), { serverPrefixes: ['/dhis2'] });
c.check({ method: 'GET', path: '/dhis2/api/organisationUnits?fields=id', status: 200, responseBody });
// -> [{ kind: 'response-schema', operation: 'GET /api/organisationUnits', pointer: '/pager', message: '...' }]
c.coverage(); // { hit, missed, unmatched, exchanges } — which spec operations the traffic reached
```

- **Matching**: concrete path (query string ignored) against every operation's
  template, bare and behind each `servers[].url` path prefix (CommCare's
  `/a/{domain}`), most-literal template wins. Extra mount prefixes go in
  `serverPrefixes`.
- **Status**: the schema for the status that actually came back
  (`responses[status]`, then `2XX`-style ranges, then `default`), never the
  spec's preferred success code. An undocumented status is an `unknown-status`
  violation. A 2xx never falls back to `default` when the operation documents
  its success status(es): `default` is the error shape in practice, so a `201`
  where the spec says `200` is reported, not waved through.
- **Content type**: when the spec documents a body for the status and the
  exchange carries a `Content-Type`, a media type the spec does not list is a
  `content-type` violation (JSON-family types, wildcards and
  `application/octet-stream`, which documents raw bytes of any type, all match).
- **Sparse responses**: when a GET sends a field-selection parameter its
  operation documents (`fields`, `opt_fields`, `$select`, `_elements`), a field
  it did not ask for is absent by design, so `required` is not enforced on the
  response. Types, enums and formats still are. `fields=*` is a full read.
- **Tolerance**: extra fields pass unless the spec forbids them
  (`strictAdditional: true` flips that), unknown vendor `format`s pass,
  `ignoreFormats` silences a known one, `checkRequests: false` skips request
  bodies for traffic you don't control. Non-JSON responses are not
  schema-checked (beyond the content-type check).
- **Hand-off format**: JSON Lines of `{ method, path, status, requestBody?,
  responseBody?, contentType? }` (`parseExchangesJsonl` / `toExchangesJsonl`).
  A traffic producer writes that file; `pnpm specs conform <adaptor>
  --exchanges=<file>` prints violations grouped by operation plus coverage and
  exits 1 on any violation (`--json` for a machine-readable report).

OpenAPI 3.0 idioms that JSON Schema 2020-12 lacks (`nullable`, boolean
`exclusiveMinimum`, a non-array `required`) are rewritten on a private copy of
the spec before validation; the committed `openapi.json` is never touched.

## Status dashboard

`pnpm specs site` builds a single self-contained `site/index.html` — a static
dashboard, styled to match the [openfn-mocker](https://openfn-mocker-production.up.railway.app/)
sandbox, that shows for every adaptor:

- **What quality of spec we hold** — the provenance tier (Vendor OpenAPI →
  Converted → Synthesized → Documented) plus its coverage/completeness claim and
  the feedback bucket (`ok` / `incomplete` / `stale` / `at-risk` / `wrong`),
  computed with the same logic as `pnpm specs report`.
- **How recently it was updated** — captured / last-checked dates shown as live
  relative time, flagged once past the staleness threshold.
- **Any notes** — the free-text provenance notes from `source.json`, in an
  expandable row alongside the upstream URL and links to the spec files.

The [`Deploy status dashboard`](.github/workflows/pages.yml) workflow rebuilds
and publishes it to **GitHub Pages** on every push to `main`, on a weekly
schedule (so the staleness clock re-evaluates without a push), and on demand.
Enable it once under **Settings → Pages → Source: GitHub Actions**.

## Data objects

`data-schemas/<Object>.json` files are the transitive `$ref` closure of the
API's **response resources** (every domain object an operation returns, plus the
nested types they reference; request/error plumbing excluded). Each is **JSON
Schema 2020-12** (OpenAPI 3.0-isms like `nullable` normalised), self-identifying
via `$id`/`title`/`x-openfn-adaptor`, with an `x-source` pointer to the
originating `components.schemas` entry and internal refs rewritten to sibling
files (`{"$ref": "Organization.json"}`). The verbatim OpenAPI form of every
schema also lives in `openapi.json`, so both dialects are available.

## Programmatic API

```ts
import {
  listAdaptors, getManifest,
  getOpenapi, getSource,
  getDataObjects, getDataObject, getDataObjectIndex,
} from 'openfn-api-specs';

const patient = getDataObject('fhir', 'Patient');   // one JSON Schema
const all = getDataObjects('dhis2');                // { OrganisationUnit: {...}, ... }
const spec = getOpenapi('twilio');                  // OpenAPI 3.x document
```

Reads resolve to the specs shipped with the installed package — a fixed
snapshot pinned to that version.

### Live specs (`fetch*`)

For the latest specs without bumping your dependency, use the async `fetch*`
variants. Each pulls the live file from [jsDelivr](https://www.jsdelivr.com/)
(which mirrors this public repo) and falls back to the bundled snapshot when the
CDN is unreachable (offline, air-gapped CI):

```ts
import {
  fetchOpenapi, fetchManifest,
  fetchDataObjects, fetchDataObject, fetchDataObjectIndex,
} from 'openfn-api-specs';

const spec = await fetchOpenapi('twilio');          // latest OpenAPI 3.x document
const all = await fetchDataObjects('dhis2');        // latest { OrganisationUnit: {...}, ... }
```

Behaviour is tunable via environment variables:

| variable                       | default                              | meaning                              |
| ------------------------------ | ------------------------------------ | ------------------------------------ |
| `OPENFN_API_SPECS_REF`         | `main`                               | git ref to fetch                     |
| `OPENFN_API_SPECS_REPO`        | `brandonjackson/openfn-api-specs`    | owner/repo to fetch from             |
| `OPENFN_API_SPECS_DISABLE_CDN` | _(unset)_                            | `1` to always use the bundled snapshot |
| `OPENFN_API_SPECS_TIMEOUT_MS`  | `5000`                               | per-request timeout in milliseconds  |
