/**
 * The capture half of the finding step (AGENTS.md step 4): take the machine spec
 * URL an agent found and turn it into the three artifacts the registry serves —
 * a verbatim `upstream.<ext>`, a full-coverage `openapi.json`, and the
 * `upstream.*` provenance block (including the `contentHash` drift detector).
 *
 * Doing this in code rather than by hand is what makes the verbatim contract
 * hold: the upstream bytes are written exactly as fetched and hashed in the same
 * pass, so the hash can never describe a different file than the one committed.
 *
 * Five upstream formats are recognised and each maps to the origin AGENTS.md
 * prescribes for it:
 *
 *  | detected                    | origin         | openapi.json is…                    |
 *  | --------------------------- | -------------- | ----------------------------------- |
 *  | OpenAPI 3.x (JSON or YAML)  | found-openapi  | the upstream, rendered to JSON      |
 *  | Swagger 2.0                 | converted      | swaggerToOpenApi(upstream)          |
 *  | Google Discovery            | converted      | discoveryToOpenApi(upstream)        |
 *  | Smithy 2.0 JSON AST (AWS)   | converted      | smithyToOpenApi(upstream)           |
 *  | GraphQL introspection       | converted      | graphqlToOpenApi(upstream, config)  |
 *
 * A YAML upstream is parsed with the `yaml` package (a devDependency, imported
 * lazily so the published runtime never needs it) and the *original YAML bytes*
 * are what get committed and hashed — the JSON rendering is a derivative.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { discoveryToOpenApi } from './discovery.js';
import { fetchIntrospection, graphqlToOpenApi, introspectionSchema, type GraphqlConfig } from './graphql.js';
import { smithyToOpenApi } from './smithy.js';
import { swaggerToOpenApi } from './swagger.js';
import type { SpecOrigin } from './types.js';
import { countOperations } from './util.js';

/** What kind of machine spec the fetched bytes are. */
export type UpstreamKind = 'openapi' | 'swagger' | 'discovery' | 'smithy' | 'graphql';

export interface DetectedUpstream {
  kind: UpstreamKind;
  /** The `upstreamFormat` string for source.json (e.g. `openapi-3.1`). */
  format: string;
  /** The origin AGENTS.md prescribes for this kind. */
  origin: SpecOrigin;
  /** File extension for the verbatim copy (`json` or `yaml`). */
  ext: 'json' | 'yaml';
  /** The parsed document. */
  doc: any;
}

/** sha256 of the exact bytes we commit, in the `sha256:<hex>` form source.json uses. */
export function contentHash(bytes: Buffer | string): string {
  return 'sha256:' + createHash('sha256').update(bytes).digest('hex');
}

/** Parse fetched spec bytes as JSON, falling back to YAML. */
export async function parseSpec(text: string): Promise<{ doc: any; ext: 'json' | 'yaml' }> {
  try {
    return { doc: JSON.parse(text), ext: 'json' };
  } catch {
    // Not JSON — try YAML. `yaml` is a devDependency (maintenance-time only), so
    // import it lazily and say something useful if it is not installed.
    let parse: (s: string) => any;
    try {
      ({ parse } = await import('yaml'));
    } catch {
      throw new Error('Upstream is not JSON and the `yaml` package is not installed (run `pnpm install`).');
    }
    const doc = parse(text);
    if (!doc || typeof doc !== 'object') throw new Error('Upstream parsed as YAML but is not a document.');
    return { doc, ext: 'yaml' };
  }
}

/** Classify a parsed upstream document. Throws if it is not a spec we can serve. */
export function detect(doc: any, ext: 'json' | 'yaml'): Omit<DetectedUpstream, 'doc'> {
  if (typeof doc?.openapi === 'string' && /^3\./.test(doc.openapi)) {
    // 3.0.x and 3.1.x differ enough (nullable, examples, JSON Schema dialect)
    // that provenance records the minor version, not just "openapi-3".
    const format = /^3\.1/.test(doc.openapi) ? 'openapi-3.1' : 'openapi-3.0';
    return { kind: 'openapi', format, origin: 'found-openapi', ext };
  }
  if (doc?.swagger === '2.0') return { kind: 'swagger', format: 'swagger-2.0', origin: 'converted', ext };
  if (doc?.kind === 'discovery#restDescription') {
    return { kind: 'discovery', format: 'google-discovery', origin: 'converted', ext };
  }
  if (typeof doc?.smithy === 'string' && doc?.shapes && typeof doc.shapes === 'object') {
    return { kind: 'smithy', format: `smithy-${doc.smithy}`, origin: 'converted', ext };
  }
  if (introspectionSchema(doc)) return { kind: 'graphql', format: 'graphql-introspection', origin: 'converted', ext };
  throw new Error(
    `Unrecognised upstream spec (openapi=${doc?.openapi} swagger=${doc?.swagger} kind=${doc?.kind}). ` +
      'Supported: OpenAPI 3.x, Swagger 2.0, Google Discovery, Smithy JSON AST, GraphQL introspection.'
  );
}

export interface BuildResult {
  detected: Omit<DetectedUpstream, 'doc'>;
  openapi: any;
  warnings: string[];
}

/**
 * Produce the served `openapi.json` from a parsed upstream. An OpenAPI 3.x
 * upstream passes through untouched apart from the `x-openfn-adaptor` stamp
 * (AGENTS.md requires the file to be self-identifying); Swagger and Discovery
 * documents go through their converters.
 */
/** Keys whose values are instance data, not schemas: never rewritten. */
const DATA_KEYS = new Set(['example', 'examples', 'default', 'enum', 'const', 'x-examples']);

/**
 * OpenAPI 3.0's Schema Object requires `items` to be a single schema, but some
 * vendors publish draft-07 tuple form (`items: [A, B]`), which Ajv in the
 * conformance engine refuses to compile. The nearest 3.0 equivalent is
 * `items: { anyOf: [A, B] }` (positional ordering is lost, the member types
 * are kept). Mutates `node` in place and returns how many were rewritten.
 * The verbatim upstream is never touched; this only shapes the served copy.
 */
export function rewriteTupleItems(node: any): number {
  if (!node || typeof node !== 'object') return 0;
  let n = 0;
  if (Array.isArray(node)) {
    for (const v of node) n += rewriteTupleItems(v);
    return n;
  }
  if (Array.isArray(node.items) && (node.type === 'array' || node.type === undefined)) {
    node.items = { anyOf: node.items };
    n++;
  }
  for (const [k, v] of Object.entries(node)) {
    if (DATA_KEYS.has(k)) continue;
    n += rewriteTupleItems(v);
  }
  return n;
}

const HTTP_METHODS = ['get', 'put', 'post', 'delete', 'options', 'head', 'patch', 'trace'];
const STATUS_KEY = /^([1-5](?:\d\d|XX))\b\s*\S/;

/**
 * OpenAPI requires a Responses Object's keys to be an HTTP status code (`200`,
 * `4XX`) or `default`, but some vendors label them (`"200 - OK"`,
 * `"401 - No header"`, `"200 (With OTP)"`), which leaves the operation with no
 * response for the status the API actually sends. A key that starts with a
 * status code and then a label is re-keyed to the bare code; labelled variants
 * of the same code are merged, their descriptions joined and each media type's
 * schemas combined under `oneOf`. Keys that don't start with a status code
 * (e.g. a vendor business code like `"99"`) are left alone: nothing says which
 * HTTP status they ride on. Mutates `openapi` in place and returns the keys
 * rewritten. The verbatim upstream is never touched.
 */
export function normalizeResponseCodes(openapi: any): string[] {
  const rewritten: string[] = [];
  for (const [path, item] of Object.entries<any>(openapi?.paths ?? {})) {
    for (const method of HTTP_METHODS) {
      const responses = item?.[method]?.responses;
      if (!responses || typeof responses !== 'object') continue;
      if (!Object.keys(responses).some((k) => STATUS_KEY.test(k))) continue;
      const out: Record<string, any> = {};
      for (const [key, response] of Object.entries<any>(responses)) {
        const code = STATUS_KEY.exec(key)?.[1] ?? key;
        if (code !== key) rewritten.push(`${method.toUpperCase()} ${path} "${key}" -> ${code}`);
        const existing = out[code];
        if (!existing) {
          out[code] = code === key ? response : { ...response, description: response?.description ?? key };
          continue;
        }
        // A second variant of the same status: merge it into the first.
        const merged = { ...existing };
        merged.description = [existing.description, response?.description ?? key].filter(Boolean).join(' / ');
        if (existing.content || response?.content) {
          merged.content = { ...(existing.content ?? {}) };
          for (const [mt, media] of Object.entries<any>(response?.content ?? {})) {
            const prior = merged.content[mt];
            if (!prior?.schema || !media?.schema) {
              merged.content[mt] = prior ?? media;
              continue;
            }
            const variants = [...(prior.schema.oneOf && Object.keys(prior.schema).length === 1 ? prior.schema.oneOf : [prior.schema]), media.schema];
            merged.content[mt] = { ...prior, schema: { oneOf: variants } };
          }
        }
        out[code] = merged;
      }
      item[method].responses = out;
    }
  }
  return rewritten;
}

export function buildOpenapi(doc: any, adaptor: string, ext: 'json' | 'yaml', graphql?: GraphqlConfig): BuildResult {
  const detected = detect(doc, ext);
  switch (detected.kind) {
    case 'openapi': {
      // Structured clone so the stamp never mutates the caller's parse of the
      // verbatim upstream (which is what gets hashed).
      const openapi = JSON.parse(JSON.stringify(doc));
      openapi.info ??= {};
      openapi.info['x-openfn-adaptor'] = adaptor;
      const warnings: string[] = [];
      if (detected.format === 'openapi-3.0') {
        const n = rewriteTupleItems(openapi);
        if (n) warnings.push(`rewrote ${n} draft-07 tuple \`items: [..]\` array(s) as \`items: {anyOf: [..]}\` (array-valued items is invalid in OpenAPI 3.0)`);
      }
      const codes = normalizeResponseCodes(openapi);
      if (codes.length) warnings.push(`re-keyed ${codes.length} labelled response status key(s) to the bare code (a Responses Object key must be a status code): ${codes.join('; ')}`);
      return { detected, openapi, warnings };
    }
    case 'swagger': {
      const { openapi, warnings } = swaggerToOpenApi(doc, adaptor);
      return { detected, openapi, warnings };
    }
    case 'discovery': {
      const { openapi, warnings } = discoveryToOpenApi(doc, adaptor);
      return { detected, openapi, warnings };
    }
    case 'smithy': {
      const { openapi, warnings } = smithyToOpenApi(doc, adaptor);
      return { detected, openapi, warnings };
    }
    case 'graphql': {
      if (!graphql) throw new Error(`${adaptor}: a GraphQL upstream needs a graphql.json beside it (see src/graphql.ts)`);
      const { openapi, warnings } = graphqlToOpenApi(doc, adaptor, graphql);
      return { detected, openapi, warnings };
    }
  }
}

export interface CaptureOptions {
  adaptor: string;
  /** Where to fetch the upstream spec from. */
  specUrl: string;
  /** Absolute path to write the verbatim upstream to, minus the extension. */
  upstreamBase: string;
  /** Absolute path for the served openapi.json. */
  openapiTarget: string;
  /** ISO date (YYYY-MM-DD) recorded as `fetchedAt`. */
  today: string;
  /** Pre-fetched bytes (tests, or a spec already on disk). Skips the network. */
  bytes?: string;
  /** `specUrl` is a GraphQL endpoint: POST the introspection query to it. */
  graphql?: boolean;
}

export interface CaptureResult extends BuildResult {
  /** Path the verbatim upstream was written to. */
  upstreamPath: string;
  contentHash: string;
  bytes: number;
  operations: number;
  /** The `upstream` block to merge into source.json. */
  upstream: { specUrl: string; format: string; contentHash: string; fetchedAt: string };
}

/**
 * The text of a fetched spec. A vendor that only ships its spec gzip-compressed
 * as a file (Anthropic's `scripts/mock-spec.json.gz`, which is a gzip body, not
 * a `content-encoding`) is gunzipped here, so the committed upstream and its
 * `contentHash` are of the decompressed document: `curl | gunzip | sha256sum`.
 */
export function decodeSpecBytes(bytes: Uint8Array): string {
  const gzipped = bytes.length > 2 && bytes[0] === 0x1f && bytes[1] === 0x8b;
  return (gzipped ? gunzipSync(bytes) : Buffer.from(bytes)).toString('utf8');
}

/**
 * Fetch (or accept) an upstream spec, commit it verbatim, and write the derived
 * `openapi.json`. Returns everything source.json needs to record the capture.
 */
export async function capture(opts: CaptureOptions): Promise<CaptureResult> {
  let text = opts.bytes;
  if (text === undefined && opts.graphql) text = await fetchIntrospection(opts.specUrl);
  if (text === undefined) {
    const res = await fetch(opts.specUrl, { headers: { accept: 'application/json, application/yaml, text/yaml, */*' } });
    if (!res.ok) throw new Error(`Fetch failed: ${res.status} ${res.statusText} — ${opts.specUrl}`);
    text = decodeSpecBytes(new Uint8Array(await res.arrayBuffer()));
  }

  const { doc, ext } = await parseSpec(text);
  const configPath = join(dirname(opts.upstreamBase), 'graphql.json');
  const config = existsSync(configPath) ? (JSON.parse(readFileSync(configPath, 'utf8')) as GraphqlConfig) : undefined;
  const built = buildOpenapi(doc, opts.adaptor, ext, config);

  // The verbatim copy is the bytes as fetched — no reserialisation, no reformat.
  const upstreamPath = `${opts.upstreamBase}.${ext}`;
  writeFileSync(upstreamPath, text);
  writeFileSync(opts.openapiTarget, JSON.stringify(built.openapi, null, 2) + '\n');

  return {
    ...built,
    upstreamPath,
    contentHash: contentHash(text),
    bytes: Buffer.byteLength(text),
    operations: countOperations(built.openapi),
    upstream: {
      specUrl: opts.specUrl,
      format: built.detected.format,
      contentHash: contentHash(text),
      fetchedAt: opts.today,
    },
  };
}

/** The component sections an OpenAPI 3.x document can carry. */
const COMPONENT_SECTIONS = [
  'schemas', 'responses', 'parameters', 'examples', 'requestBodies', 'headers',
  'securitySchemes', 'links', 'callbacks', 'pathItems',
];

const PATH_METHODS = ['get', 'put', 'post', 'delete', 'options', 'head', 'patch', 'trace'];

/**
 * Merge one more vendor OpenAPI document (an `upstream.parts[]` file) into the
 * served document, in place. Paths and components are added as they are;
 * anything that would overwrite a different definition throws, because two
 * vendor files disagreeing about the same operation or schema is a finding to
 * resolve by hand, never something to paper over. Identical duplicates (a
 * shared `basicAuth` scheme, a common `Error` schema) are fine.
 *
 * A part served from a different host than the primary (OCL's FHIR R4
 * terminology service on fhir.openconceptlab.org beside api.openconceptlab.org)
 * keeps its own base: each path it adds carries the part's `servers` at
 * path-item level, which overrides the document's (OpenAPI 3.x §4.8.9), so a
 * consumer never resolves a FHIR operation against the primary host.
 */
export function mergeOpenapi(target: any, part: any, label: string): { paths: number; operations: number } {
  // Key order is presentation, not meaning: `{type, scheme}` equals `{scheme, type}`.
  const canon = (v: any): any =>
    Array.isArray(v) ? v.map(canon) : v && typeof v === 'object'
      ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canon(v[k])])) : v;
  const same = (a: unknown, b: unknown) => JSON.stringify(canon(a)) === JSON.stringify(canon(b));
  let paths = 0;
  let operations = 0;
  target.paths ??= {};
  const ownServers = Array.isArray(part.servers) && part.servers.length && !same(part.servers, target.servers ?? [])
    ? part.servers : undefined;
  for (const [path, item] of Object.entries<any>(part.paths ?? {})) {
    const existing = target.paths[path];
    if (!existing) {
      target.paths[path] = ownServers && item && !item.servers ? { servers: ownServers, ...item } : item;
      paths++;
      operations += PATH_METHODS.filter((m) => item?.[m]).length;
      continue;
    }
    for (const [key, value] of Object.entries<any>(item ?? {})) {
      if (existing[key] === undefined) {
        existing[key] = value;
        if (PATH_METHODS.includes(key)) operations++;
      } else if (!same(existing[key], value)) {
        throw new Error(`${label}: ${PATH_METHODS.includes(key) ? key.toUpperCase() : key} ${path} is already defined differently`);
      }
    }
  }
  for (const section of COMPONENT_SECTIONS) {
    const from = part.components?.[section];
    if (!from) continue;
    target.components ??= {};
    const into = (target.components[section] ??= {});
    for (const [name, value] of Object.entries(from)) {
      if (into[name] === undefined) into[name] = value;
      else if (!same(into[name], value)) {
        throw new Error(`${label}: components.${section}.${name} is already defined differently`);
      }
    }
  }
  const tagNames = new Set((target.tags ?? []).map((t: any) => t?.name));
  for (const tag of part.tags ?? []) {
    if (tagNames.has(tag?.name)) continue;
    (target.tags ??= []).push(tag);
    tagNames.add(tag?.name);
  }
  // Redoc's x-tagGroups: keep each document's own groups (by name, first wins).
  const groupNames = new Set((target['x-tagGroups'] ?? []).map((g: any) => g?.name));
  for (const group of part['x-tagGroups'] ?? []) {
    if (groupNames.has(group?.name)) continue;
    (target['x-tagGroups'] ??= []).push(group);
    groupNames.add(group?.name);
  }
  return { paths, operations };
}

/**
 * Verbatim upstream files left over from a previous capture in a different
 * format (e.g. re-capturing as YAML a spec that used to be JSON). The caller
 * deletes these so an adaptor never ships two `upstream.*` files both claiming
 * to be the source of truth — `upstreamPath()` resolves the first it finds, so a
 * leftover would silently shadow the real one.
 */
export function staleUpstreams(upstreamBase: string, keepExt: string): string[] {
  return ['json', 'yaml', 'yml']
    .filter((ext) => ext !== keepExt)
    .map((ext) => `${upstreamBase}.${ext}`)
    .filter((p) => existsSync(p));
}
