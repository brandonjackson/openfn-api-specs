/**
 * Conformance engine: does an observed HTTP exchange conform to an adaptor's
 * OpenAPI spec?
 *
 * The engine is deliberately transport-agnostic. It takes a spec and a
 * recorded request/response pair (`Exchange`) and returns `Violation`s. Who
 * produced the traffic — openfn-mocker's in-process driver, a real adaptor run
 * against a live instance, a captured HAR — is none of its business, so the
 * specs repo never learns the shape of any one consumer.
 *
 *   const c = createConformer(getOpenapi('dhis2'));
 *   c.check({ method: 'GET', path: '/api/organisationUnits', status: 200, responseBody });
 *   c.coverage();   // which spec operations the traffic exercised
 *
 * Matching: the exchange's concrete path (query string ignored) is matched
 * against every operation's path template, first bare and then behind each
 * `servers[].url` path prefix (CommCare's `/a/{domain}`, for instance) or any
 * trailing part of it (a base URL that already absorbs `/openmrs` out of
 * `/openmrs/ws/rest/v1`), with the most literal template winning. The response schema is chosen by the
 * *actual* status (`responses[status]`, then `2XX`-style ranges, then
 * `default`), not by the spec's preferred success code.
 *
 * Validation uses Ajv against the spec's own `components`, so every `$ref`
 * resolves the way the spec author wrote it. OpenAPI 3.0 and generator idioms
 * that are not JSON Schema 2020-12 (`nullable`, boolean `exclusiveMinimum`, a
 * non-array `required`, `type: any`, a Java-only regex `pattern`) are
 * rewritten on a private copy; the committed spec is never touched.
 *
 * Sparse responses: when a GET sends a field-selection parameter its operation
 * documents (`fields`, `opt_fields`, `$select`, `_elements`; see
 * `selectsFields`), the fields it did not ask for are absent by design, so the
 * response is checked without `required`. Types, enums, formats and closed
 * objects are still enforced on every field that is there.
 *
 * Read-only and write-only properties: OpenAPI applies `required` to a
 * `readOnly` property in responses only, and to a `writeOnly` one in requests
 * only (see `dropDirectionalRequired`). Serializer-generated specs (Django REST
 * Framework's, for one) use a single schema for both directions and rely on it.
 */
import Ajv2020Module, { type ErrorObject, type ValidateFunction } from 'ajv/dist/2020.js';
import addFormatsModule from 'ajv-formats';

// Both packages are CommonJS with `module.exports = X; exports.default = X`, so
// under NodeNext the default import is typed as the module namespace while the
// runtime value is X itself; `.default` is X in both worlds.
const Ajv2020 = Ajv2020Module.default;
const addFormats = addFormatsModule.default;
import { graphqlRootField } from './graphql.js';
import { parseSpec, type ParsedOperation, type ParsedSpec } from './spec-parser.js';

/** One observed request/response pair, as sent and received. */
export interface Exchange {
  /** HTTP method, any case ('GET'). */
  method: string;
  /** Concrete request path as sent, query string allowed ('/api/organisationUnits/abc?fields=id'). */
  path: string;
  /** Response status code. */
  status: number;
  /** Parsed request body, when one was sent. */
  requestBody?: unknown;
  /** Parsed response body. Omit (undefined) when the response had none. */
  responseBody?: unknown;
  /** Response Content-Type, when known. Non-JSON responses are not schema-checked. */
  contentType?: string;
  /**
   * Request Content-Type, when known. A non-JSON request body (a multipart
   * upload, a raw media PUT) is not checked against the JSON request schema.
   */
  requestContentType?: string;
}

export type ViolationKind =
  /** No operation in the spec matches this method + path. */
  | 'unknown-operation'
  /**
   * The operation matched but the spec documents no response for this status.
   * A 2xx the spec doesn't list is reported here even when the spec has a
   * `default`, as long as the operation documents some other success status:
   * `default` almost always describes errors, so falling back to it would let a
   * 201-for-200 slip through.
   */
  | 'unknown-status'
  /** The response's media type is not one the spec documents for this status. */
  | 'content-type'
  /** The response body does not satisfy the documented schema for this status. */
  | 'response-schema'
  /** The request body does not satisfy the documented request schema. */
  | 'request-schema'
  /** The spec's schema itself could not be compiled (dangling $ref, malformed keyword). */
  | 'schema-error';

/** The value a JSON pointer names, or undefined. */
const valueAt = (body: unknown, pointer: string): unknown =>
  pointer.split('/').slice(1).reduce<any>((v, k) => v?.[k.replace(/~1/g, '/').replace(/~0/g, '~')], body);

export interface Violation {
  kind: ViolationKind;
  /** 'GET /api/organisationUnits/{id}' — the matched spec operation, when there is one. */
  operation?: string;
  /** The exchange that produced this violation, as 'GET /api/organisationUnits/abc'. */
  exchange: string;
  /** JSON pointer into the offending body ('/organisationUnits/0/created'). */
  pointer?: string;
  message: string;
}

export interface ConformOptions {
  /**
   * Treat properties the spec does not list as violations wherever an object
   * schema declares `properties` but is silent on `additionalProperties`.
   * Default false: extra fields pass unless the spec forbids them, because real
   * servers grow fields faster than specs do and drift should surface as a
   * signal, not noise.
   */
  strictAdditional?: boolean;
  /** Validate request bodies too (default true). Turn off for traffic you don't control. */
  checkRequests?: boolean;
  /** `format` names to skip entirely (e.g. ['date-time'] where a vendor is sloppy). */
  ignoreFormats?: string[];
  /**
   * Extra path prefixes to try in front of every template, on top of those
   * derived from `servers[].url`. A runner that mounts the API under `/dhis2`
   * passes ['/dhis2'].
   */
  serverPrefixes?: string[];
}

export interface Coverage {
  /** Spec operations exercised by at least one checked exchange. */
  hit: string[];
  /** Spec operations no checked exchange reached. */
  missed: string[];
  /** Exchanges that matched no operation, as 'GET /some/path'. */
  unmatched: string[];
  /** Total exchanges checked. */
  exchanges: number;
}

export interface Conformer {
  /**
   * Resolve a method + concrete path to the spec operation it hits, if any.
   * Pass the parsed request body too when there is one: a discriminator
   * (`#operation=create`) can be carried by a form or JSON body field.
   */
  match(method: string, path: string, requestBody?: unknown): ParsedOperation | undefined;
  /** Check one exchange; records it for coverage. */
  check(exchange: Exchange): Violation[];
  /** Check many exchanges; violations in input order. */
  checkAll(exchanges: Iterable<Exchange>): Violation[];
  /** Which operations the traffic checked so far did and did not exercise. */
  coverage(): Coverage;
  /** Every operation in the spec, as 'METHOD /template'. */
  operations(): string[];
}

/* ------------------------------------------------------------------ *
 * Path matching
 * ------------------------------------------------------------------ */

interface Matcher {
  op: ParsedOperation;
  key: string;
  regex: RegExp;
  /** Literal (non-parameter) segments — more is more specific. */
  literals: number;
  params: number;
  /**
   * Literal characters across the template, parameter names excluded: the
   * tiebreak between templates with the same segment counts, so a partly
   * literal segment (Maximo's `getlist~{attribute}`) beats a bare `{param}`.
   */
  literalChars: number;
  /**
   * Discriminator carried by the template key itself after `?` or `#`, e.g.
   * Azure Storage's `/{container}/{blob}?comp=lease` / `#BlockBlob` (Swagger
   * `x-ms-paths`) or DHIS2's `/api/organisationUnits/#getGeoJson`. Matched
   * softly: a request whose query satisfies it wins over the bare template;
   * otherwise the bare template wins; a discriminated key the request does not
   * satisfy is the last resort (flag-only ones, signalled out of band such as
   * by a header, before ones that name query parameters the request lacks).
   */
  query?: Array<{ key: string; value?: string }>;
  /**
   * Stricter form of `regex`, present when a path parameter has an `enum`: that
   * segment must be one of its values. Matched softly: a template whose enums
   * hold beats one whose don't, however specific, so FHIR's `/Patient/1/$meta`
   * is `/{resourceType}/{id}/$meta` and not `/Patient/{id}/{resourceType}`.
   */
  enumRegex?: RegExp;
}

const escapeRegex = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Strip query/fragment and a trailing slash (but keep the root '/'). */
export function normalizePath(path: string): string {
  let p = path;
  const q = p.search(/[?#]/);
  if (q >= 0) p = p.slice(0, q);
  if (!p.startsWith('/')) p = '/' + p;
  if (p.length > 1) p = p.replace(/\/+$/, '');
  return p;
}

/** Resolve a local `#/components/...` `$ref` (one hop is all parameters need). */
function resolveLocalRef(openapi: any, node: any): any {
  if (typeof node?.$ref !== 'string' || !node.$ref.startsWith('#/')) return node;
  let cur = openapi;
  for (const seg of node.$ref.slice(2).split('/')) cur = cur?.[seg.replace(/~1/g, '/').replace(/~0/g, '~')];
  return cur ?? node;
}

/**
 * Whether a regex pattern (as a string) contains a literal `/` outside any
 * character class: `^[a-z0-9]+(?:/[a-z0-9]+)*$` does (Azure's blob name),
 * `^[^/]+$` does not.
 */
export function patternAdmitsSlash(pattern: string): boolean {
  let inClass = false;
  for (let i = 0; i < pattern.length; i++) {
    const c = pattern[i];
    if (c === '\\') {
      if (pattern[i + 1] === '/' && !inClass) return true;
      i++;
      continue;
    }
    if (inClass) {
      if (c === ']') inClass = false;
    } else if (c === '[') inClass = true;
    else if (c === '/') return true;
  }
  return false;
}

/**
 * Path parameters that may span slashes: those marked `x-smithy-greedy: true`
 * (S3's `{Key+}`), and the template's final parameter when its schema
 * `pattern` admits a literal `/` (Azure's `{blob}`, a name like
 * `exports/2026/q1.csv`). Parameters given as `$ref`s are resolved first.
 */
function greedyParams(openapi: any, op: ParsedOperation): Set<string> | undefined {
  const item = openapi?.paths?.[op.path];
  const params = [...(item?.parameters ?? []), ...(item?.[op.method.toLowerCase()]?.parameters ?? [])]
    .map((p: any) => resolveLocalRef(openapi, p))
    .filter((p: any) => p?.in === 'path');
  const last = /\{([^}]+)\}$/.exec(normalizePath(op.path))?.[1];
  const names = params
    .filter(
      (p: any) =>
        p['x-smithy-greedy'] === true ||
        (String(p.name) === last && typeof p.schema?.pattern === 'string' && patternAdmitsSlash(p.schema.pattern))
    )
    .map((p: any) => String(p.name));
  return names.length ? new Set(names) : undefined;
}

/** Path parameters whose schema has an `enum`, with the regex source for its values. */
function enumParams(openapi: any, op: ParsedOperation): Map<string, string> {
  const item = openapi?.paths?.[op.path];
  const out = new Map<string, string>();
  for (const raw of [...(item?.parameters ?? []), ...(item?.[op.method.toLowerCase()]?.parameters ?? [])]) {
    const p = resolveLocalRef(openapi, raw);
    const values = p?.in === 'path' ? resolveLocalRef(openapi, p.schema)?.enum : undefined;
    if (Array.isArray(values) && values.length) out.set(String(p.name), `(?:${values.map((v) => escapeRegex(String(v))).join('|')})`);
  }
  return out;
}

/**
 * One template segment → regex source; `{x}` (possibly embedded) becomes a
 * non-slash run. A whole-segment parameter named in `greedy` (a Smithy greedy
 * label such as S3's `{Key+}`, marked `x-smithy-greedy` by src/smithy.ts)
 * spans slashes, so `/{Bucket}/{Key}` matches `/b/reports/2026/q1.csv`.
 */
function segmentSource(seg: string, greedy?: Set<string>, enums?: Map<string, string>): { src: string; isParam: boolean } {
  if (!seg.includes('{')) return { src: escapeRegex(seg), isParam: false };
  const whole = /^\{([^}]+)\}$/.exec(seg);
  if (whole && enums?.has(whole[1])) return { src: enums.get(whole[1])!, isParam: true };
  if (whole && greedy?.has(whole[1])) return { src: '.+', isParam: true };
  const src = seg
    .split(/(\{[^}]+\})/)
    .filter(Boolean)
    .map((part) => {
      if (!/^\{[^}]+\}$/.test(part)) return escapeRegex(part);
      return routerRegexSpansSegments(part) ? '.+' : '[^/]+';
    })
    .join('');
  return { src, isParam: true };
}

/**
 * Does a `{name:regex}` template variable (gorilla/mux and Spring style, as in
 * SurveyCTO's `/api/v1/forms/data/wide/json/{formID:.+}`) admit `/`?
 */
function routerRegexSpansSegments(part: string): boolean {
  const inner = part.slice(1, -1);
  const colon = inner.indexOf(':');
  if (colon < 0) return false;
  try {
    return new RegExp(`^(?:${inner.slice(colon + 1)})$`).test('a/b');
  } catch {
    return false;
  }
}

/**
 * Trailing-slash-insensitive form of a path template. Unlike `normalizePath`
 * this keeps `#`: some generators (DHIS2) mint keys like
 * `/api/organisationUnits/#getGeoJson` for content-negotiated variants, and a
 * request path never carries a fragment, so those stay distinct and unmatched
 * instead of shadowing the real `/api/organisationUnits` operation.
 */
function normalizeTemplate(template: string): string {
  let p = template.startsWith('/') ? template : '/' + template;
  const q = p.search(/[?#]/);
  if (q >= 0) p = p.slice(0, q);
  if (p.length > 1) p = p.replace(/\/+$/, '');
  return p;
}

/** The `?a=b&c` / `#a=b&c` part of a template key, as soft match requirements (undefined when absent). */
function templateQuery(template: string): Matcher['query'] {
  const q = template.search(/[?#]/);
  if (q < 0) return undefined;
  const reqs = template
    .slice(q + 1)
    .split('&')
    .filter(Boolean)
    .map((pair) => {
      const eq = pair.indexOf('=');
      return eq < 0 ? { key: pair } : { key: pair.slice(0, eq), value: pair.slice(eq + 1) };
    });
  return reqs.length ? reqs : undefined;
}

/**
 * How far the request's query string (or flat body) satisfies a template's soft
 * query requirement: `all` when every requirement holds, `valued` when every
 * `key=value` requirement holds (flag-only ones may be missing), and `count`,
 * the number of requirements that hold.
 */
function querySatisfaction(
  reqs: NonNullable<Matcher['query']>,
  path: string,
  requestBody?: unknown
): { all: boolean; valued: boolean; count: number } {
  const q = path.indexOf('?');
  const params = new URLSearchParams(q < 0 ? '' : path.slice(q + 1).split('#')[0]);
  // RPC-style APIs that multiplex one URL (vtiger's POST /webservice.php with
  // `operation=create` in a form body) carry the discriminator in the body, so
  // a flat body's scalar fields count as parameters too.
  if (requestBody && typeof requestBody === 'object' && !Array.isArray(requestBody)) {
    for (const [k, v] of Object.entries(requestBody as Record<string, unknown>)) {
      if (!params.has(k) && (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean')) params.append(k, String(v));
    }
  }
  // Values compare case-insensitively: RPC dispatchers normalise them (vtiger
  // lower-cases `operation`, so the adaptor's `listTypes` is the spec's `listtypes`).
  let all = true;
  let valued = true;
  let count = 0;
  for (const r of reqs) {
    const ok =
      r.value === undefined
        ? params.has(r.key)
        : params.getAll(r.key).some((v) => v.toLowerCase() === r.value!.toLowerCase());
    if (ok) count++;
    else {
      all = false;
      if (r.value !== undefined) valued = false;
    }
  }
  return { all, valued, count };
}

function compileTemplate(template: string, greedy?: Set<string>, enums?: Map<string, string>): { src: string; literals: number; params: number; literalChars: number } {
  const segs = normalizeTemplate(template).split('/').filter(Boolean);
  let literals = 0;
  let params = 0;
  const src = segs
    .map((seg) => {
      const s = segmentSource(seg, greedy, enums);
      if (s.isParam) params++;
      else literals++;
      return '/' + s.src;
    })
    .join('');
  const literalChars = segs.join('/').replace(/\{[^}]*\}/g, '').length;
  return { src: src || '/', literals, params, literalChars };
}

/** Path prefixes implied by `servers[].url` ('' for a bare host). Template variables become wildcards. */
export function serverPathPrefixes(openapi: any): string[] {
  const servers: any[] = Array.isArray(openapi?.servers) ? openapi.servers : [];
  const out = new Set<string>();
  for (const s of servers) {
    if (typeof s?.url !== 'string') continue;
    const url: string = s.url;
    // Templated hosts ('https://{tenant}.example.com/v1') are not valid URLs, so
    // split by hand: an optional scheme://host, then the path (variables kept).
    const m = url.match(/^(?:[a-z][a-z0-9+.-]*:)?\/\/[^/]*(\/.*)?$/i);
    const pathname = m ? m[1] ?? '' : url.startsWith('/') ? url : '';
    const norm = normalizePath(pathname);
    out.add(norm === '/' ? '' : norm);
  }
  return [...out];
}

/** '/a/b/c' → ['/a/b/c', '/b/c', '/c'] ('' stays ['']). */
export function trailingSubPaths(prefix: string): string[] {
  if (!prefix) return [''];
  const segs = prefix.split('/').filter(Boolean);
  return segs.map((_, i) => '/' + segs.slice(i).join('/'));
}

/* ------------------------------------------------------------------ *
 * Schema preparation for Ajv
 * ------------------------------------------------------------------ */

const JSON_TYPES = new Set(['null', 'boolean', 'object', 'array', 'number', 'string', 'integer']);

const KNOWN_FORMATS = new Set([
  'date', 'time', 'date-time', 'iso-time', 'iso-date-time', 'duration', 'uri', 'uri-reference',
  'uri-template', 'url', 'email', 'hostname', 'ipv4', 'ipv6', 'regex', 'uuid', 'json-pointer',
  'json-pointer-uri-fragment', 'relative-json-pointer', 'byte', 'int32', 'int64', 'float',
  'double', 'password', 'binary',
]);

/**
 * Rewrite a deep copy of the spec so Ajv (2020-12) accepts OpenAPI-flavoured
 * schemas: `nullable` → union with null, boolean `exclusiveMinimum/Maximum`
 * (draft-4 via Swagger conversions) → numeric, and optionally the closed-object
 * rule for `strictAdditional`. Also collects every `format` name used.
 */
function prepareSpec(openapi: any, opts: ConformOptions): { doc: any; formats: Set<string> } {
  const doc = JSON.parse(JSON.stringify(openapi));
  const formats = new Set<string>();
  const seen = new WeakSet<object>();

  const walk = (node: any, inSchema: boolean): void => {
    if (!node || typeof node !== 'object' || seen.has(node)) return;
    seen.add(node);
    if (Array.isArray(node)) {
      for (const item of node) walk(item, inSchema);
      return;
    }
    if (inSchema) {
      if (node.nullable === true) {
        delete node.nullable;
        // `nullable` with an `enum` that doesn't list null (Stripe, Twilio, OCL):
        // OpenAPI 3.0.3 reads that strictly, but the vendors mean what they
        // flag and do return null, so the enum is widened too.
        if (Array.isArray(node.enum) && !node.enum.includes(null)) node.enum.push(null);
        if (typeof node.type === 'string') node.type = [node.type, 'null'];
        else if (Array.isArray(node.type)) {
          if (!node.type.includes('null')) node.type.push('null');
        } else {
          // No `type` to widen: the shape lives in `$ref` / `anyOf` / `oneOf` /
          // `allOf` (Stripe: `{ anyOf: [{ $ref }], nullable: true }`). Wrap the
          // whole constraint so null is accepted alongside it.
          const inner: Record<string, any> = {};
          for (const [k, v] of Object.entries(node)) {
            if (['description', 'title', 'example', 'examples', 'deprecated', 'readOnly', 'writeOnly', 'xml', 'externalDocs'].includes(k)) continue;
            inner[k] = v;
            delete node[k];
          }
          if (Object.keys(inner).length) node.anyOf = [inner, { type: 'null' }];
          else node.type = ['null', 'object', 'array', 'string', 'number', 'boolean', 'integer'];
        }
      }
      for (const k of ['exclusiveMinimum', 'exclusiveMaximum'] as const) {
        if (typeof node[k] === 'boolean') {
          const bound = k === 'exclusiveMinimum' ? 'minimum' : 'maximum';
          if (node[k] === true && typeof node[bound] === 'number') {
            node[k] = node[bound];
            delete node[bound];
          } else delete node[k];
        }
      }
      // Swagger-1.2-style `required: true` on a property (and other non-array
      // values) is not JSON Schema; Ajv refuses to compile it, so drop it. An
      // object is left alone: this walk also visits `properties` maps, where
      // `required` is a field's name (DHIS2's schema Property) and holds its schema.
      if (node.required !== undefined && (node.required === null || typeof node.required !== 'object')) delete node.required;
      // Non-JSON-Schema type names (`any` from DHIS2's generator, Swagger's
      // `file`) constrain nothing Ajv can check: drop them, keeping real ones.
      if (typeof node.type === 'string' && !JSON_TYPES.has(node.type)) delete node.type;
      else if (Array.isArray(node.type)) {
        node.type = node.type.filter((t: unknown) => typeof t === 'string' && JSON_TYPES.has(t));
        if (node.type.length === 0) delete node.type;
        else if (node.type.length === 1) node.type = node.type[0];
      }
      // A `pattern` in a dialect JS cannot compile (Java inline flags `(?i)`,
      // possessive quantifiers) would throw at compile time; it cannot be
      // checked here, so drop it rather than fail the whole schema.
      if (typeof node.pattern === 'string') {
        try {
          new RegExp(node.pattern);
        } catch {
          delete node.pattern;
        }
      }
      // `format: uri` is checked as a URI *reference*. OpenAPI treats `format`
      // as an annotation, not a wire contract, and hyperlink fields routinely
      // carry relative references: Twilio's own pagination links (`uri`,
      // `first_page_uri`) are site-relative paths under properties its spec
      // marks `uri`. Asserting absolute-URI there flags the real API's
      // behaviour, not a bug in the payload.
      if (node.format === 'uri') node.format = 'uri-reference';
      // `allOf: [{ $ref: Base }, { properties: {...}, additionalProperties: false }]`
      // is the classic composition mistake: each allOf member is validated on its
      // own, so the closed member rejects every property Base contributes and no
      // value can satisfy the whole (Meta's WhatsApp message schemas). The author
      // meant "nothing beyond the union of the members", which 2020-12 spells as
      // `unevaluatedProperties: false` on the allOf node itself.
      if (Array.isArray(node.allOf) && node.allOf.length > 1) {
        let closed = false;
        for (const member of node.allOf) {
          if (member && typeof member === 'object' && !member.$ref && member.additionalProperties === false) {
            delete member.additionalProperties;
            closed = true;
          }
        }
        if (closed && node.unevaluatedProperties === undefined) node.unevaluatedProperties = false;
      }
      if (typeof node.format === 'string') formats.add(node.format);
      if (
        opts.strictAdditional &&
        node.type === 'object' &&
        node.properties &&
        node.additionalProperties === undefined &&
        !node.$ref
      ) {
        node.additionalProperties = false;
      }
    }
    for (const [k, v] of Object.entries(node)) {
      // Everything under components.schemas / a `schema` key is schema territory;
      // `properties`/`items`/combinators keep us there. Anything else (paths,
      // parameters, examples) is OpenAPI plumbing that Ajv must ignore.
      const enters = k === 'schema' || k === 'schemas';
      const stays = inSchema && !['example', 'examples', 'xml', 'externalDocs', 'discriminator'].includes(k);
      walk(v, enters || stays);
    }
  };

  walk(doc, false);
  tagUnions(doc);
  return { doc, formats };
}

/**
 * Give every `oneOf` whose branches are told apart by one tag property an Ajv
 * `discriminator`, so a failure is reported against the branch the payload
 * names instead of against all of them: a Patient with a bad date inside a FHIR
 * Bundle (a union of 146 resource types) is one violation, not four hundred.
 *
 * Only a tag that each branch requires and pins to its own string values
 * qualifies, so what passes and what fails is unchanged. The vendor's own
 * `discriminator` is dropped first: Ajv rejects its `mapping`, and it may name a
 * property the branches never pin.
 */
function tagUnions(doc: any): void {
  const values = (branch: any, tag: string): string[] | undefined => {
    const schema = resolveLocalRef(doc, branch);
    const prop = schema?.properties?.[tag];
    if (!prop || typeof prop !== 'object' || prop.readOnly || prop.writeOnly) return undefined;
    if (!Array.isArray(schema.required) || !schema.required.includes(tag)) return undefined;
    const vals = prop.const !== undefined ? [prop.const] : prop.enum;
    return Array.isArray(vals) && vals.length > 0 && vals.every((v) => typeof v === 'string' && v !== '') ? vals : undefined;
  };
  const tagOf = (branches: any[]): string | undefined =>
    Object.keys(resolveLocalRef(doc, branches[0])?.properties ?? {}).find((tag) => {
      const all = branches.map((b) => values(b, tag));
      if (all.some((v) => v === undefined)) return false;
      const flat = all.flat();
      return new Set(flat).size === flat.length;
    });
  const walk = (node: any): void => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) return node.forEach(walk);
    if (typeof node.discriminator?.propertyName === 'string') delete node.discriminator;
    if (Array.isArray(node.oneOf) && node.oneOf.length > 1) {
      const tag = tagOf(node.oneOf);
      if (tag) node.discriminator = { propertyName: tag };
    }
    for (const [k, v] of Object.entries(node)) if (!['example', 'examples', 'enum', 'const', 'default'].includes(k)) walk(v);
  };
  walk(doc);
}

const SPEC_ID = 'urn:openfn:api-spec';
const SPARSE_ID = 'urn:openfn:api-spec:sparse';
const REQUEST_ID = 'urn:openfn:api-spec:request';

/** JSON-pointer-escape and URI-encode one pointer segment for an Ajv `$ref` fragment. */
const pointerSeg = (s: string): string => encodeURIComponent(s.replace(/~/g, '~0').replace(/\//g, '~1'));

function isJsonMedia(mediaType: string): boolean {
  const mt = mediaType.split(';')[0].trim().toLowerCase();
  return mt === 'application/json' || mt.endsWith('+json') || mt === 'text/json';
}

/** Pick the JSON media type key under a `content` map, preferring the exchange's own. */
function pickJsonMedia(content: Record<string, any> | undefined, preferred?: string): string | undefined {
  if (!content) return undefined;
  const keys = Object.keys(content);
  if (preferred) {
    const want = preferred.split(';')[0].trim().toLowerCase();
    const exact = keys.find((k) => k.split(';')[0].trim().toLowerCase() === want);
    if (exact) return exact;
  }
  return keys.find((k) => k.split(';')[0].trim() === 'application/json') ?? keys.find(isJsonMedia) ?? keys.find((k) => k.includes('*'));
}

/** Query parameters that narrow a response to the named fields, as vendors spell them. */
const FIELD_SELECTORS = new Set(['fields', '_fields', '$fields', 'opt_fields', '$select', '_elements']);

/**
 * Does this request ask for a subset of the response's fields? True when it
 * sends a non-empty field-selection parameter that the matched operation
 * documents. A lone `*` selects everything, so it stays a full read.
 */
export function selectsFields(path: string, documentedQueryParams: Iterable<string>): boolean {
  const q = path.indexOf('?');
  if (q < 0) return false;
  const documented = new Set(documentedQueryParams);
  for (const [k, v] of new URLSearchParams(path.slice(q + 1).split('#')[0])) {
    // DHIS2 and friends also take the array spelling, `fields[]=id`.
    const name = k.replace(/\[\]$/, '');
    if (FIELD_SELECTORS.has(name) && documented.has(name) && v.trim() !== '' && v.trim() !== '*') return true;
  }
  return false;
}

/**
 * A copy of an already prepared spec in which no schema requires a property,
 * for sparse responses. `oneOf` becomes `anyOf`: branches told apart only by
 * what they require would otherwise all match, and fail for matching.
 */
function relaxRequired(doc: any): any {
  const out = JSON.parse(JSON.stringify(doc));
  // `named`: this node maps names to schemas (`properties`, `components.schemas`),
  // so its keys are field names, one of which may itself be called `required`.
  const walk = (node: any, inSchema: boolean, named: boolean): void => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      for (const item of node) walk(item, inSchema, false);
      return;
    }
    if (inSchema && !named) {
      delete node.required;
      if (Array.isArray(node.oneOf)) {
        if (node.anyOf === undefined) node.anyOf = node.oneOf;
        else node.allOf = [...(node.allOf ?? []), { anyOf: node.oneOf }];
        delete node.oneOf;
        // The tag is no longer required, so it no longer tells branches apart.
        if (typeof node.discriminator?.propertyName === 'string') delete node.discriminator;
      }
    }
    for (const [k, v] of Object.entries(node)) {
      if (inSchema && !named && ['example', 'examples', 'enum', 'const', 'default'].includes(k)) continue;
      const maps = inSchema && !named && ['properties', 'patternProperties', '$defs', 'definitions'].includes(k);
      const enters = !inSchema && (k === 'schema' || k === 'schemas');
      walk(v, inSchema || enters, maps || (enters && k === 'schemas'));
    }
  };
  walk(out, false, false);
  return out;
}

/**
 * A copy of an already prepared spec in which a property carrying `flag` is
 * never required, or undefined when that changes nothing. OpenAPI: a required
 * `readOnly` property binds the response only, a `writeOnly` one the request only.
 */
function dropDirectionalRequired(doc: any, flag: 'readOnly' | 'writeOnly'): any | undefined {
  const flagged = (prop: any, depth = 0): boolean => {
    if (!prop || typeof prop !== 'object' || depth > 5) return false;
    if (prop[flag] === true) return true;
    if (typeof prop.$ref === 'string') return flagged(resolveLocalRef(doc, prop), depth + 1);
    return Array.isArray(prop.allOf) && prop.allOf.some((m: any) => flagged(m, depth + 1));
  };
  const drops = (node: any): boolean =>
    Array.isArray(node.required) &&
    node.properties !== null && typeof node.properties === 'object' &&
    node.required.some((name: string) => Object.hasOwn(node.properties, name) && flagged(node.properties[name]));
  let found = false;
  const out = JSON.parse(
    JSON.stringify(doc, (_key, node) => {
      if (!node || typeof node !== 'object' || Array.isArray(node) || !drops(node)) return node;
      found = true;
      return {
        ...node,
        required: node.required.filter((name: string) => !(Object.hasOwn(node.properties, name) && flagged(node.properties[name]))),
      };
    })
  );
  return found ? out : undefined;
}

const isSuccessKey = (k: string): boolean => /^2(\d\d|xx)$/i.test(k);

function statusKey(responses: Record<string, any> | undefined, status: number): string | undefined {
  if (!responses) return undefined;
  const exact = String(status);
  if (responses[exact]) return exact;
  const range = `${Math.floor(status / 100)}XX`;
  if (responses[range]) return range;
  if (responses[range.toLowerCase()]) return range.toLowerCase();
  // An undocumented success status does not fall back to `default` when the
  // operation documents its success status(es): `default` is the error shape in
  // practice, and using it would accept a 201 where the API returns 200.
  if (status >= 200 && status < 300 && Object.keys(responses).some(isSuccessKey)) return undefined;
  if (responses.default) return 'default';
  return undefined;
}

const baseMedia = (ct: string): string => ct.split(';')[0].trim().toLowerCase();

/**
 * Does a response's Content-Type match one the spec documents? Exact base type,
 * a wildcard (`*\/*`, `text/*`), `application/octet-stream` (raw bytes, so any
 * type), or any two JSON-family types (`application/json` vs
 * `application/problem+json`), which servers use interchangeably.
 */
function mediaDocumented(content: Record<string, any>, contentType: string): boolean {
  const got = baseMedia(contentType);
  return Object.keys(content).some((k) => {
    const want = baseMedia(k);
    // application/octet-stream documents "raw bytes": a download endpoint that
    // returns the stored file's own type (text/csv, image/png) still matches.
    if (want === got || want === '*/*' || want === 'application/octet-stream') return true;
    if (want.endsWith('/*') && got.startsWith(want.slice(0, -1))) return true;
    return isJsonMedia(want) && isJsonMedia(got);
  });
}

/* ------------------------------------------------------------------ *
 * The conformer
 * ------------------------------------------------------------------ */

export function createConformer(openapi: any, opts: ConformOptions = {}): Conformer {
  if (!openapi || typeof openapi !== 'object' || !openapi.paths) {
    throw new Error('createConformer: expected an OpenAPI document with `paths`');
  }
  const checkRequests = opts.checkRequests ?? true;
  const ignoreFormats = new Set(opts.ignoreFormats ?? []);

  const parsed: ParsedSpec = parseSpec(openapi);
  const { doc: prepared, formats } = prepareSpec(openapi, opts);
  const doc = dropDirectionalRequired(prepared, 'writeOnly') ?? prepared;

  const ajv = new Ajv2020({
    strict: false,
    allErrors: true,
    validateSchema: false,
    validateFormats: true,
    allowUnionTypes: true,
    discriminator: true, // set by tagUnions
    // Vendors write JS-flavoured patterns (`\_`, `\@`) that the `u` flag rejects.
    unicodeRegExp: false,
  });
  addFormats(ajv);
  // `byte` means "base64-encoded", and plenty of APIs encode with the URL-safe
  // alphabet and no padding under it: Gmail's message `payload.body.data` and
  // attachment `data` are base64url, though the Discovery document Google
  // generates the spec from calls them `byte`. Accept either alphabet, padded
  // or not, so real payloads are not flagged for the spec's imprecision.
  ajv.addFormat('byte', /^(?:[A-Za-z0-9+/_-]{4})*(?:[A-Za-z0-9+/_-]{2}={0,2}|[A-Za-z0-9+/_-]{3}=?)?$/);
  for (const f of formats) {
    // Vendor-specific or ignored formats validate as pass-through rather than throwing.
    if (ignoreFormats.has(f) || !KNOWN_FORMATS.has(f)) ajv.addFormat(f, true);
  }
  ajv.addSchema(doc, SPEC_ID);

  // --- matchers -----------------------------------------------------------
  // A client's base URL may absorb any leading part of the server path: an
  // OpenMRS credential points at `https://host/openmrs`, so the adaptor sends
  // `/ws/rest/v1/patient` against a spec whose server is
  // `https://demo.openmrs.org/openmrs/ws/rest/v1` and whose path is `/patient`.
  // So every trailing sub-path of a derived server prefix is tried too.
  const optPrefixes = (opts.serverPrefixes ?? []).map((p) => {
    const n = normalizePath(p);
    return n === '/' ? '' : n;
  });
  const prefixes = Array.from(
    new Set(['', ...serverPathPrefixes(openapi).flatMap(trailingSubPaths), ...optPrefixes])
  );

  // OpenAPI lets a path item (or one operation) override the document's
  // servers: OpenMRS's FHIR2 servlet sits at `/openmrs/ws/fhir2/R4`, beside the
  // REST module's `/openmrs/ws/rest/v1`, not under it. Such an operation is
  // matched under its own servers' prefixes instead of the document's.
  const prefixesFor = (op: ParsedOperation): string[] => {
    const item = openapi?.paths?.[op.path];
    const local = item?.[op.method.toLowerCase()]?.servers ?? item?.servers;
    if (!Array.isArray(local) || local.length === 0) return prefixes;
    return Array.from(
      new Set(['', ...serverPathPrefixes({ servers: local }).flatMap(trailingSubPaths), ...optPrefixes])
    );
  };

  const matchers: Matcher[] = [];
  for (const op of parsed.operations) {
    const key = `${op.method} ${op.path}`;
    const greedy = greedyParams(openapi, op);
    const enums = enumParams(openapi, op);
    const t = compileTemplate(op.path, greedy);
    const strict = enums.size ? compileTemplate(op.path, greedy, enums) : undefined;
    for (const prefix of prefixesFor(op)) {
      const p = prefix ? compileTemplate(prefix) : { src: '', literals: 0, params: 0, literalChars: 0 };
      matchers.push({
        op,
        key,
        regex: new RegExp(`^${p.src}${t.src === '/' ? '/?' : t.src}$`),
        literals: t.literals + p.literals,
        params: t.params + p.params,
        literalChars: t.literalChars + p.literalChars,
        query: templateQuery(op.path),
        enumRegex: strict && new RegExp(`^${p.src}${strict.src}$`),
      });
    }
  }
  // Most specific first: more literal segments, then fewer params, then more
  // literal characters (a partly literal segment beats a bare parameter).
  matchers.sort((a, b) => b.literals - a.literals || a.params - b.params || b.literalChars - a.literalChars);

  // Every GraphQL request is the same POST, so its spec gives each root field a
  // `/graphql#<field>` variant (src/graphql.ts); the document in the body says
  // which one a request is. A field the spec lacks falls back to the bare path.
  const matchGraphql = (method: string, path: string, requestBody: unknown): ParsedOperation | undefined => {
    const root = graphqlRootField(requestBody);
    if (!root) return undefined;
    const names = root.mutation ? [`${root.field}Mutation`, root.field] : [root.field];
    for (const name of names) {
      const hit = matchers.find((c) => c.op.method === method && c.op.path.endsWith(`#${name}`) && c.regex.test(path));
      if (hit) return hit.op;
    }
    return undefined;
  };

  const match = (method: string, path: string, requestBody?: unknown): ParsedOperation | undefined => {
    const m = method.toUpperCase();
    const p = normalizePath(path);
    const graphql = matchGraphql(m, p, requestBody);
    if (graphql) return graphql;
    // Tiers, each already ordered most-specific first: a template whose
    // discriminator the request's query (or flat body) satisfies; a bare template; a
    // flag-only discriminator the request lacks (signalled out of band, e.g.
    // Azure's `#BlockBlob` via a header); a discriminator naming query
    // parameters the request lacks (`#comp=lease`), as a last resort.
    //
    // Within the first tier, and against a template whose `key=value`
    // requirements all hold but whose flag-only ones are absent, the template
    // satisfying MORE requirements wins: Azure's `?restype=container&comp=list`
    // is ListBlobs (`#restype=container&comp=list&flat`), not GetProperties
    // (`#restype=container`), though the `flat` flag is never sent.
    const best: Array<ParsedOperation | undefined> = [undefined, undefined, undefined, undefined];
    let offEnum: ParsedOperation | undefined;
    let full: { op: ParsedOperation; count: number } | undefined;
    let partial: { op: ParsedOperation; count: number } | undefined;
    for (const cand of matchers) {
      if (cand.op.method !== m || !cand.regex.test(p)) continue;
      if (!cand.query) {
        if (cand.enumRegex && !cand.enumRegex.test(p)) offEnum ??= cand.op;
        else best[1] ??= cand.op;
        continue;
      }
      const sat = querySatisfaction(cand.query, path, requestBody);
      if (sat.all) {
        if (!full || sat.count > full.count) full = { op: cand.op, count: sat.count };
      } else if (sat.valued && sat.count > 0) {
        if (!partial || sat.count > partial.count) partial = { op: cand.op, count: sat.count };
      }
      const tier = cand.query.every((r) => r.value === undefined) ? 2 : 3;
      best[tier] ??= cand.op;
    }
    if (partial && partial.count > (full?.count ?? 0)) return partial.op;
    if (full) return full.op;
    return best[1] ?? offEnum ?? best[2] ?? best[3];
  };

  // --- schema lookup --------------------------------------------------------
  const compiled = new Map<string, ValidateFunction | Error>();
  let sparseReady = false;
  let requestReady = false;
  const validatorFor = (pointerSegs: string[], use: 'response' | 'sparse' | 'request' = 'response'): ValidateFunction | Error => {
    if (use === 'sparse' && !sparseReady) {
      ajv.addSchema(relaxRequired(doc), SPARSE_ID);
      sparseReady = true;
    }
    if (use === 'request' && !requestReady) {
      ajv.addSchema(dropDirectionalRequired(prepared, 'readOnly') ?? { ...prepared }, REQUEST_ID);
      requestReady = true;
    }
    const ref = `${{ response: SPEC_ID, sparse: SPARSE_ID, request: REQUEST_ID }[use]}#/${pointerSegs.map(pointerSeg).join('/')}`;
    const cached = compiled.get(ref);
    if (cached) return cached;
    let v: ValidateFunction | Error;
    try {
      v = ajv.compile({ $ref: ref });
    } catch (err) {
      v = err instanceof Error ? err : new Error(String(err));
    }
    compiled.set(ref, v);
    return v;
  };

  const rawOp = (op: ParsedOperation): any => openapi.paths?.[op.path]?.[op.method.toLowerCase()];

  const queryParams = (op: ParsedOperation): string[] =>
    [...(openapi.paths?.[op.path]?.parameters ?? []), ...(rawOp(op)?.parameters ?? [])]
      .map((p: any) => resolveLocalRef(openapi, p))
      .filter((p: any) => p?.in === 'query')
      .map((p: any) => String(p.name));

  const describeErrors = (errors: ErrorObject[] | null | undefined, body: unknown): Array<{ pointer: string; message: string }> => {
    const out: Array<{ pointer: string; message: string }> = [];
    const seenMsgs = new Set<string>();
    for (const e of errors ?? []) {
      const pointer = e.instancePath || '/';
      let message = e.message ?? e.keyword;
      if (e.keyword === 'additionalProperties' && e.params?.additionalProperty) {
        message = `unexpected property '${e.params.additionalProperty}'`;
      } else if (e.keyword === 'required' && e.params?.missingProperty) {
        message = `missing required property '${e.params.missingProperty}'`;
      } else if (e.keyword === 'enum' && Array.isArray(e.params?.allowedValues)) {
        message = `must be one of ${JSON.stringify(e.params.allowedValues)}`;
      } else if (e.keyword === 'oneOf') {
        // Matching no branch and matching several are different faults: the
        // second is usually the spec's (one branch is a subtype of another).
        const matched = e.params?.passingSchemas as number[] | null | undefined;
        message += matched?.length ? ` (matches ${matched.length}: ${matched.join(', ')})` : ' (matches none)';
      } else if (e.keyword === 'discriminator') {
        message = `'${e.params?.tag}' names no documented variant (got ${JSON.stringify(e.params?.tagValue)})`;
      } else if (e.keyword === 'type') {
        message = `must be ${e.params?.type}`;
      }
      // A null where the spec declares a plain type is its own kind of fault: often
      // the spec's, for never saying the field is nullable.
      if (['type', 'enum', 'const', 'oneOf', 'anyOf'].includes(e.keyword) && valueAt(body, e.instancePath) === null) message += ' (got null)';
      const sig = `${pointer}|${message}`;
      if (seenMsgs.has(sig)) continue;
      seenMsgs.add(sig);
      out.push({ pointer, message });
    }
    return out;
  };

  // --- coverage state ---------------------------------------------------------
  const allOps = parsed.operations.map((op) => `${op.method} ${op.path}`);
  const hit = new Set<string>();
  const unmatched: string[] = [];
  let exchanges = 0;

  const check = (ex: Exchange): Violation[] => {
    exchanges++;
    const label = `${ex.method.toUpperCase()} ${normalizePath(ex.path)}`;
    const op = match(ex.method, ex.path, ex.requestBody);
    if (!op) {
      unmatched.push(label);
      return [{ kind: 'unknown-operation', exchange: label, message: `no operation in the spec matches ${label}` }];
    }
    const opKey = `${op.method} ${op.path}`;
    hit.add(opKey);
    const violations: Violation[] = [];
    const raw = rawOp(op);
    const methodLower = op.method.toLowerCase();

    // Request body.
    if (checkRequests && ex.requestBody !== undefined && raw?.requestBody) {
      const rb = parsed.deref(raw.requestBody);
      // JSON Patch (`application/json-patch+json`, an array) and the resource itself
      // are different schemas on one operation, so the request's own type decides.
      const media = pickJsonMedia(rb?.content, ex.requestContentType);
      // Only a JSON body is checked against the JSON schema. Without a request
      // Content-Type, an unparsed (string) body on an operation that also
      // documents a non-JSON media type (Google's /upload multipart/related, a
      // raw */* blob) is taken to be that form.
      const declared = ex.requestContentType;
      const nonJsonBody = declared
        ? !isJsonMedia(declared)
        : typeof ex.requestBody === 'string' &&
          Object.keys(rb?.content ?? {}).some((k) => !isJsonMedia(k) && k.split(';')[0].trim() !== 'application/x-www-form-urlencoded');
      if (media && !nonJsonBody && rb.content[media]?.schema) {
        const segs = raw.requestBody.$ref
          ? [...String(raw.requestBody.$ref).replace(/^#\//, '').split('/').map((s) => s.replace(/~1/g, '/').replace(/~0/g, '~')), 'content', media, 'schema']
          : ['paths', op.path, methodLower, 'requestBody', 'content', media, 'schema'];
        const v = validatorFor(segs, 'request');
        if (v instanceof Error) {
          violations.push({ kind: 'schema-error', operation: opKey, exchange: label, message: `request schema failed to compile: ${v.message}` });
        } else if (!v(ex.requestBody)) {
          for (const e of describeErrors(v.errors, ex.requestBody)) {
            violations.push({ kind: 'request-schema', operation: opKey, exchange: label, pointer: e.pointer, message: e.message });
          }
        }
      }
    }

    // Response body.
    const responses = raw?.responses as Record<string, any> | undefined;
    const sk = statusKey(responses, ex.status);
    if (!sk) {
      violations.push({
        kind: 'unknown-status',
        operation: opKey,
        exchange: label,
        message: `spec documents no response for status ${ex.status} (documented: ${Object.keys(responses ?? {}).join(', ') || 'none'})`,
      });
      return violations;
    }
    if (ex.responseBody === undefined) return violations;
    const respNode = responses![sk];
    const resp = parsed.deref(respNode);
    // Content type: only judged when the spec documents a body for this status
    // and the exchange says what it sent.
    if (ex.contentType && resp?.content && Object.keys(resp.content).length && !mediaDocumented(resp.content, ex.contentType)) {
      violations.push({
        kind: 'content-type',
        operation: opKey,
        exchange: label,
        message: `response is ${baseMedia(ex.contentType)}; spec documents ${Object.keys(resp.content).join(', ')} for status ${sk}`,
      });
      return violations;
    }
    if (ex.contentType && !isJsonMedia(ex.contentType)) return violations;
    const media = pickJsonMedia(resp?.content, ex.contentType);
    if (!media || !resp.content[media]?.schema) return violations;
    const segs = respNode.$ref
      ? [...String(respNode.$ref).replace(/^#\//, '').split('/').map((s: string) => s.replace(/~1/g, '/').replace(/~0/g, '~')), 'content', media, 'schema']
      : ['paths', op.path, methodLower, 'responses', sk, 'content', media, 'schema'];
    // A GraphQL response always carries just the selected fields.
    const sparse =
      isSuccessKey(sk) &&
      (op.method === 'GET' ? selectsFields(ex.path, queryParams(op)) : op.path.includes('#') && graphqlRootField(ex.requestBody) !== undefined);
    const v = validatorFor(segs, sparse ? 'sparse' : 'response');
    if (v instanceof Error) {
      violations.push({ kind: 'schema-error', operation: opKey, exchange: label, message: `response schema failed to compile: ${v.message}` });
    } else if (!v(ex.responseBody)) {
      for (const e of describeErrors(v.errors, ex.responseBody)) {
        violations.push({ kind: 'response-schema', operation: opKey, exchange: label, pointer: e.pointer, message: e.message });
      }
    }
    return violations;
  };

  return {
    match,
    check,
    checkAll(list) {
      const out: Violation[] = [];
      for (const ex of list) out.push(...check(ex));
      return out;
    },
    coverage() {
      return {
        hit: allOps.filter((k) => hit.has(k)),
        missed: allOps.filter((k) => !hit.has(k)),
        unmatched: [...unmatched],
        exchanges,
      };
    },
    operations: () => [...allOps],
  };
}

/* ------------------------------------------------------------------ *
 * Exchange files (JSON Lines) — the hand-off format between a traffic
 * producer and this engine.
 * ------------------------------------------------------------------ */

/** Parse a JSON Lines document of Exchange records. Blank lines are skipped; bad lines throw with their line number. */
export function parseExchangesJsonl(text: string): Exchange[] {
  const out: Exchange[] = [];
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    let rec: any;
    try {
      rec = JSON.parse(line);
    } catch (err) {
      throw new Error(`exchanges line ${i + 1}: invalid JSON (${(err as Error).message})`);
    }
    if (typeof rec?.method !== 'string' || typeof rec?.path !== 'string' || typeof rec?.status !== 'number') {
      throw new Error(`exchanges line ${i + 1}: need string method, string path and numeric status`);
    }
    out.push(rec as Exchange);
  }
  return out;
}

/** Serialize exchanges as JSON Lines (one record per line, trailing newline). */
export function toExchangesJsonl(exchanges: Iterable<Exchange>): string {
  let s = '';
  for (const ex of exchanges) s += JSON.stringify(ex) + '\n';
  return s;
}

/** Group violations by operation (unmatched exchanges under '(unmatched)'). */
export function groupViolations(violations: Violation[]): Map<string, Violation[]> {
  const groups = new Map<string, Violation[]>();
  for (const v of violations) {
    const k = v.operation ?? '(unmatched)';
    const list = groups.get(k) ?? [];
    list.push(v);
    groups.set(k, list);
  }
  return groups;
}

/** Human-readable report: violations grouped by operation, then a coverage summary. */
export function formatConformanceReport(violations: Violation[], coverage: Coverage): string {
  const lines: string[] = [];
  if (violations.length === 0) {
    lines.push(`✓ ${coverage.exchanges} exchange(s), no violations`);
  } else {
    lines.push(`✗ ${violations.length} violation(s) across ${coverage.exchanges} exchange(s)`);
    for (const [op, list] of groupViolations(violations)) {
      lines.push('', `  ${op}`);
      const byExchange = new Map<string, Violation[]>();
      for (const v of list) byExchange.set(v.exchange, [...(byExchange.get(v.exchange) ?? []), v]);
      for (const [ex, vs] of byExchange) {
        if (ex !== op) lines.push(`    ${ex}`);
        for (const v of vs) {
          const where = v.pointer && v.pointer !== '/' ? ` ${v.pointer}` : '';
          lines.push(`      [${v.kind}]${where}: ${v.message}`);
        }
      }
    }
  }
  const total = coverage.hit.length + coverage.missed.length;
  lines.push('', `Coverage: ${coverage.hit.length}/${total} spec operation(s) exercised; ${coverage.unmatched.length} exchange(s) matched no operation.`);
  if (coverage.missed.length) {
    lines.push('  Not exercised:');
    for (const m of coverage.missed) lines.push(`    ${m}`);
  }
  return lines.join('\n');
}
