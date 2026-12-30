import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  createConformer,
  formatConformanceReport,
  normalizePath,
  patternAdmitsSlash,
  parseExchangesJsonl,
  serverPathPrefixes,
  toExchangesJsonl,
  trailingSubPaths,
  type Exchange,
} from '../src/conform.js';
import { openapiPath } from '../src/paths.js';

/** A small OpenAPI 3.0 doc with a templated server prefix, refs, nullable, and a range status. */
const doc = {
  openapi: '3.0.3',
  info: { title: 't', version: '1' },
  servers: [{ url: 'https://api.example.com/a/{domain}', variables: { domain: { default: 'demo' } } }],
  paths: {
    '/things': {
      get: {
        responses: {
          '200': { content: { 'application/json': { schema: { $ref: '#/components/schemas/ThingList' } } } },
          '4XX': { content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } } },
        },
      },
      post: {
        requestBody: { content: { 'application/json': { schema: { $ref: '#/components/schemas/NewThing' } } } },
        responses: {
          '201': { content: { 'application/json': { schema: { $ref: '#/components/schemas/Thing' } } } },
        },
      },
    },
    '/things/{id}': {
      get: {
        responses: {
          '200': { content: { 'application/json': { schema: { $ref: '#/components/schemas/Thing' } } } },
          default: { content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } } },
        },
      },
    },
    '/things/special': {
      get: { responses: { '200': { content: { 'application/json': { schema: { type: 'object', required: ['special'] } } } } } },
    },
    '/files/{id}.csv': {
      get: { responses: { '200': { content: { 'text/csv': { schema: { type: 'string' } } } } } },
    },
  },
  components: {
    schemas: {
      Thing: {
        type: 'object',
        required: ['id', 'name'],
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          deletedAt: { type: 'string', format: 'date-time', nullable: true },
          size: { type: 'integer', minimum: 0, exclusiveMinimum: true },
          kind: { type: 'string', format: 'vendor-kind' },
          link: { type: 'string', format: 'uri' },
          blob: { type: 'string', format: 'byte' },
        },
      },
      NewThing: { type: 'object', required: ['name'], properties: { name: { type: 'string' } } },
      ThingList: {
        type: 'object',
        required: ['data'],
        properties: { data: { type: 'array', items: { $ref: '#/components/schemas/Thing' } } },
      },
      Error: { type: 'object', required: ['message'], properties: { message: { type: 'string' } } },
    },
  },
};

const ok: Exchange = {
  method: 'GET',
  path: '/things/abc?fields=id',
  status: 200,
  responseBody: { id: 'abc', name: 'A', deletedAt: null, size: 1, kind: 'anything' },
};

test('normalizePath strips query, fragment and trailing slash', () => {
  assert.equal(normalizePath('/api/things/?x=1#f'), '/api/things');
  assert.equal(normalizePath('api/things'), '/api/things');
  assert.equal(normalizePath('/'), '/');
});

test('serverPathPrefixes keeps template variables and handles bare hosts', () => {
  assert.deepEqual(serverPathPrefixes(doc), ['/a/{domain}']);
  assert.deepEqual(serverPathPrefixes({ servers: [{ url: 'http://localhost:4010' }] }), ['']);
  assert.deepEqual(serverPathPrefixes({ servers: [{ url: 'https://{tenant}.example.com/v2/' }] }), ['/v2']);
  assert.deepEqual(serverPathPrefixes({}), []);
});

test('match resolves concrete paths to templates, bare or behind a server prefix', () => {
  const c = createConformer(doc);
  assert.equal(c.match('get', '/things')?.path, '/things');
  assert.equal(c.match('GET', '/things/abc')?.path, '/things/{id}');
  assert.equal(c.match('GET', '/a/demo/things/abc')?.path, '/things/{id}');
  assert.equal(c.match('GET', '/things/special')?.path, '/things/special', 'literal beats param');
  assert.equal(c.match('GET', '/files/report.csv')?.path, '/files/{id}.csv', 'embedded param');
  assert.equal(c.match('DELETE', '/things/abc'), undefined);
  assert.equal(c.match('GET', '/nothing'), undefined);
});

test('a partly literal segment beats a bare parameter, whichever is declared first', () => {
  const ok = { responses: { '200': { description: 'ok' } } };
  for (const order of [['child', 'lookup'], ['lookup', 'child']]) {
    const paths: Record<string, any> = {};
    for (const k of order) paths[k === 'child' ? '/os/{os}/{id}/{childRelation}' : '/os/{os}/{id}/getlist~{attribute}'] = { get: ok };
    const c = createConformer({ openapi: '3.0.3', info: { title: 't', version: '1' }, paths });
    assert.equal(c.match('GET', '/os/mxwo/1001/getlist~status')?.path, '/os/{os}/{id}/getlist~{attribute}', order.join(' then '));
    assert.equal(c.match('GET', '/os/mxwo/1001/worklog')?.path, '/os/{os}/{id}/{childRelation}', order.join(' then '));
  }
});

test('trailingSubPaths enumerates the base-URL absorptions of a server path', () => {
  assert.deepEqual(trailingSubPaths('/openmrs/ws/rest/v1'), ['/openmrs/ws/rest/v1', '/ws/rest/v1', '/rest/v1', '/v1']);
  assert.deepEqual(trailingSubPaths(''), ['']);
});

test('a base URL that absorbs part of the server path still matches', () => {
  const spec = {
    openapi: '3.0.3',
    servers: [{ url: 'https://demo.openmrs.org/openmrs/ws/rest/v1' }],
    paths: { '/patient': { get: { responses: { '200': { description: 'ok' } } } } },
  };
  const c = createConformer(spec);
  assert.equal(c.match('GET', '/openmrs/ws/rest/v1/patient')?.path, '/patient');
  assert.equal(c.match('GET', '/ws/rest/v1/patient')?.path, '/patient');
  assert.equal(c.match('GET', '/patient')?.path, '/patient');
  assert.equal(c.match('GET', '/v2/patient'), undefined);
});

test('an extra serverPrefixes option matches a mounted API', () => {
  const c = createConformer(doc, { serverPrefixes: ['/mock/'] });
  assert.equal(c.match('GET', '/mock/things/abc')?.path, '/things/{id}');
});

test('a conforming exchange yields no violations and counts toward coverage', () => {
  const c = createConformer(doc);
  assert.deepEqual(c.check(ok), []);
  const cov = c.coverage();
  assert.deepEqual(cov.hit, ['GET /things/{id}']);
  assert.equal(cov.exchanges, 1);
  assert.deepEqual(cov.unmatched, []);
  assert.ok(cov.missed.includes('POST /things'));
});

test('format: uri accepts a relative reference, as real hyperlink fields carry', () => {
  const c = createConformer(doc);
  // Twilio's pagination links are site-relative paths under `format: uri`
  // properties; that is the API's real behaviour, not a violation.
  assert.deepEqual(c.check({ ...ok, responseBody: { ...ok.responseBody as object, link: '/things/abc?Page=0' } }), []);
  // A string that is no kind of URI reference still fails.
  const bad = c.check({ ...ok, responseBody: { ...ok.responseBody as object, link: 'not a uri' } });
  assert.equal(bad.length, 1);
  assert.equal(bad[0].pointer, '/link');
});

test('format: byte accepts the URL-safe base64 alphabet and missing padding', () => {
  const c = createConformer(doc);
  const body = ok.responseBody as object;
  // Gmail returns base64url under Discovery's `byte`; padded standard base64
  // is the same field's other real form.
  assert.deepEqual(c.check({ ...ok, responseBody: { ...body, blob: 'a-b_cdEF' } }), []);
  assert.deepEqual(c.check({ ...ok, responseBody: { ...body, blob: 'SGVsbG8=' } }), []);
  // Something that is not base64 at all still fails.
  const bad = c.check({ ...ok, responseBody: { ...body, blob: 'not base64!' } });
  assert.equal(bad.length, 1);
  assert.equal(bad[0].pointer, '/blob');
});

test('response-schema violations carry the operation, pointer and a readable message', () => {
  const c = createConformer(doc);
  const v = c.check({
    method: 'GET',
    path: '/things',
    status: 200,
    responseBody: { data: [{ id: 1, name: 'x' }, { id: 'ok' }] },
  });
  const kinds = v.map((x) => x.kind);
  assert.ok(kinds.every((k) => k === 'response-schema'));
  assert.ok(v.some((x) => x.pointer === '/data/0/id' && x.message === 'must be string'));
  assert.ok(v.some((x) => x.pointer === '/data/1' && x.message === "missing required property 'name'"));
  assert.equal(v[0].operation, 'GET /things');
  assert.equal(v[0].exchange, 'GET /things');
});

test('nullable and boolean exclusiveMinimum are honoured after rewriting', () => {
  const c = createConformer(doc);
  assert.deepEqual(c.check({ ...ok, responseBody: { id: 'a', name: 'n', deletedAt: null } }), []);
  const v = c.check({ ...ok, responseBody: { id: 'a', name: 'n', size: 0 } });
  assert.equal(v.length, 1);
  assert.equal(v[0].pointer, '/size');
});

test('nullable on a $ref or a combinator (Stripe style) admits null and still checks the shape', () => {
  const spec = {
    openapi: '3.0.3',
    paths: {
      '/c': {
        get: {
          responses: {
            '200': {
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      address: { anyOf: [{ $ref: '#/components/schemas/Address' }], nullable: true, description: 'd' },
                      source: { anyOf: [{ type: 'string' }, { $ref: '#/components/schemas/Address' }], nullable: true },
                      plain: { $ref: '#/components/schemas/Address', nullable: true },
                      one: { oneOf: [{ type: 'integer' }], nullable: true },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    components: { schemas: { Address: { type: 'object', required: ['city'], properties: { city: { type: 'string' } } } } },
  };
  const c = createConformer(spec);
  assert.deepEqual(c.check({ method: 'GET', path: '/c', status: 200, responseBody: { address: null, source: null, plain: null, one: null } }), []);
  assert.deepEqual(c.check({ method: 'GET', path: '/c', status: 200, responseBody: { address: { city: 'x' }, source: 'src_1', plain: { city: 'y' }, one: 3 } }), []);
  const v = c.check({ method: 'GET', path: '/c', status: 200, responseBody: { address: {}, source: 5, one: 'no' } });
  assert.ok(v.some((x) => x.pointer === '/address'));
  assert.ok(v.some((x) => x.pointer === '/source'));
  assert.ok(v.some((x) => x.pointer === '/one'));
});

test('nullable on an enum that does not list null (Stripe, Twilio) admits null and still checks the values', () => {
  const schema = { type: 'object', properties: { usage: { type: 'string', nullable: true, enum: ['on_session', 'off_session'] } } };
  const c = createConformer({
    openapi: '3.0.3',
    paths: { '/c': { get: { responses: { '200': { content: { 'application/json': { schema } } } } } } },
  });
  const check = (usage: unknown) => c.check({ method: 'GET', path: '/c', status: 200, responseBody: { usage } });
  assert.deepEqual(check(null), []);
  assert.deepEqual(check('on_session'), []);
  assert.equal(check('never').length, 1);
});

test('a oneOf failure says whether no branch matched or several did', () => {
  const schema = { oneOf: [{ type: 'object', required: ['id'] }, { type: 'object', required: ['id'], properties: { parent: { type: 'object' } } }] };
  const c = createConformer({ openapi: '3.0.3', paths: { '/p': { get: { responses: { '200': { content: { 'application/json': { schema } } } } } } } });
  const check = (responseBody: unknown) => c.check({ method: 'GET', path: '/p', status: 200, responseBody }).map((v) => v.message);
  assert.deepEqual(check({ id: 'x' }), ['must match exactly one schema in oneOf (matches 2: 0, 1)']);
  assert.ok(check({}).includes('must match exactly one schema in oneOf (matches none)'));
  assert.deepEqual(check({ id: 'x', parent: 'p' }), []);
});

test('a null the spec does not allow is named as one', () => {
  const schema = { type: 'object', properties: { at: { type: 'string' }, state: { enum: ['on', 'off'] }, rows: { type: 'array', items: { type: 'number' } } } };
  const c = createConformer({ openapi: '3.0.3', paths: { '/p': { get: { responses: { '200': { content: { 'application/json': { schema } } } } } } } });
  const v = c.check({ method: 'GET', path: '/p', status: 200, responseBody: { at: null, state: null, rows: [1, null, 'x'] } });
  assert.deepEqual(v.map((x) => [x.pointer, x.message]), [
    ['/at', 'must be string (got null)'],
    ['/state', 'must be one of ["on","off"] (got null)'],
    ['/rows/1', 'must be number (got null)'],
    ['/rows/2', 'must be number'],
  ]);
});

test('a response to a documented field selection may omit required fields, but not mistype them', () => {
  const Thing = {
    type: 'object',
    required: ['id', 'kind'],
    properties: {
      id: { type: 'string' },
      kind: { type: 'string', enum: ['a', 'b'] },
      // A property that is itself named `required`: a field, not the keyword.
      required: { type: 'boolean' },
      owner: { oneOf: [{ type: 'object', required: ['user'] }, { type: 'object', required: ['team'] }] },
    },
  };
  const schema = { type: 'object', required: ['things'], properties: { things: { type: 'array', items: { $ref: '#/components/schemas/Thing' } } } };
  const get = (parameters: any[]) => ({ parameters, responses: { '200': { content: { 'application/json': { schema } } } } });
  const c = createConformer({
    openapi: '3.0.3',
    paths: { '/things': { get: get([{ $ref: '#/components/parameters/Fields' }]) }, '/plain': { get: get([]) } },
    components: { schemas: { Thing }, parameters: { Fields: { name: 'fields', in: 'query', schema: { type: 'string' } } } },
  });
  const check = (path: string, thing: unknown) =>
    c.check({ method: 'GET', path, status: 200, responseBody: { things: [thing] } });
  assert.deepEqual(check('/things?fields=id', { id: 'x' }), []);
  // Narrowed to fields neither `oneOf` branch requires: both match, which is fine.
  assert.deepEqual(check('/things?fields=owner[id]', { owner: { id: 1 } }), []);
  // What is there is still checked, including the field called `required`.
  assert.deepEqual(check('/things?fields=kind', { kind: 'z' }).map((v) => v.pointer), ['/things/0/kind']);
  assert.deepEqual(check('/things?fields=required', { required: 'yes' }).map((v) => v.pointer), ['/things/0/required']);
  // A full read, an empty selection, and a selector the operation does not document.
  for (const p of ['/things', '/things?fields=*', '/things?fields=', '/plain?fields=id']) {
    assert.ok(check(p, { id: 'x' }).some((v) => v.message.includes("'kind'")), p);
  }
});

test('a closed allOf member (Meta WhatsApp style) closes the union instead of rejecting the base', () => {
  const spec = {
    openapi: '3.1.0',
    paths: {
      '/m': {
        post: {
          requestBody: { content: { 'application/json': { schema: { $ref: '#/components/schemas/TextMessage' } } } },
          responses: { '200': { content: { 'application/json': { schema: { type: 'object' } } } } },
        },
      },
    },
    components: {
      schemas: {
        Base: { type: 'object', required: ['to', 'type'], properties: { to: { type: 'string' }, type: { type: 'string' } } },
        TextMessage: {
          allOf: [
            { $ref: '#/components/schemas/Base' },
            { type: 'object', additionalProperties: false, required: ['text'], properties: { type: { enum: ['text'] }, text: { type: 'object' } } },
          ],
        },
      },
    },
  };
  const c = createConformer(spec);
  const ok = { method: 'POST', path: '/m', status: 200, requestBody: { to: '1', type: 'text', text: {} }, responseBody: {} };
  assert.deepEqual(c.check(ok), []);
  // Still closed: a property no member declares is rejected.
  const extra = c.check({ ...ok, requestBody: { to: '1', type: 'text', text: {}, bogus: 1 } });
  assert.ok(extra.some((x) => x.kind === 'request-schema' && /unevaluated/.test(x.message)));
  // The committed spec is untouched.
  assert.equal((spec.components.schemas.TextMessage.allOf[1] as any).additionalProperties, false);
});

test('unknown vendor formats pass; ignoreFormats disables a known one', () => {
  const strict = createConformer(doc);
  const bad = { id: 'a', name: 'n', deletedAt: 'not-a-date' };
  assert.equal(strict.check({ ...ok, responseBody: bad }).length, 1, 'date-time enforced by default');
  const lax = createConformer(doc, { ignoreFormats: ['date-time'] });
  assert.deepEqual(lax.check({ ...ok, responseBody: bad }), []);
});

test('status resolution: exact, then range, then default, else unknown-status', () => {
  const c = createConformer(doc);
  assert.deepEqual(c.check({ method: 'GET', path: '/things', status: 404, responseBody: { message: 'nope' } }), [], '4XX range');
  assert.deepEqual(c.check({ method: 'GET', path: '/things/x', status: 500, responseBody: { message: 'boom' } }), [], 'default');
  const v = c.check({ method: 'GET', path: '/things', status: 500, responseBody: {} });
  assert.equal(v.length, 1);
  assert.equal(v[0].kind, 'unknown-status');
});

test('an undocumented success status never falls back to default when the op documents its success', () => {
  const c = createConformer(doc);
  // /things/{id} documents 200 + default: a 201 is a wrong success code, not an error.
  const v = c.check({ method: 'GET', path: '/things/x', status: 201, responseBody: { id: 'x', name: 'n' } });
  assert.deepEqual(v.map((x) => x.kind), ['unknown-status']);
  // An op that documents no success status at all still falls back to default.
  const onlyDefault = createConformer({
    openapi: '3.0.3',
    paths: { '/x': { get: { responses: { default: { content: { 'application/json': { schema: { type: 'object' } } } } } } } },
  });
  assert.deepEqual(onlyDefault.check({ method: 'GET', path: '/x', status: 200, responseBody: {} }), []);
});

test('content-type: flags a media type the spec does not document; JSON family and wildcards match', () => {
  const c = createConformer(doc);
  const csv = { method: 'GET', path: '/files/1.csv', status: 200, responseBody: 'a,b' };
  assert.deepEqual(c.check({ ...csv, contentType: 'text/csv; charset=utf-8' }), []);
  const v = c.check({ ...csv, contentType: 'application/json', responseBody: { a: 1 } });
  assert.deepEqual(v.map((x) => x.kind), ['content-type']);
  const ok = { method: 'GET', path: '/things/x', status: 200, responseBody: { id: 'x', name: 'n' } };
  assert.deepEqual(c.check({ ...ok, contentType: 'application/problem+json' }), [], 'JSON family is interchangeable');
  assert.deepEqual(c.check(ok), [], 'no content type: not judged');
  const text = c.check({ ...ok, contentType: 'text/plain', responseBody: 'hello' });
  assert.deepEqual(text.map((x) => x.kind), ['content-type']);
  const bytes = createConformer({
    openapi: '3.0.3',
    paths: { '/f': { get: { responses: { '200': { content: { 'application/octet-stream': { schema: { type: 'string', format: 'binary' } } } } } } } },
  });
  assert.deepEqual(bytes.check({ method: 'GET', path: '/f', status: 200, contentType: 'text/csv', responseBody: 'a,b' }), [], 'octet-stream accepts any type');
});

test('unknown operations are reported once and listed as unmatched', () => {
  const c = createConformer(doc);
  const v = c.check({ method: 'PUT', path: '/things/1', status: 200, responseBody: {} });
  assert.equal(v.length, 1);
  assert.equal(v[0].kind, 'unknown-operation');
  assert.deepEqual(c.coverage().unmatched, ['PUT /things/1']);
});

test('request bodies are checked unless checkRequests is off', () => {
  const ex: Exchange = { method: 'POST', path: '/things', status: 201, requestBody: {}, responseBody: { id: 'a', name: 'b' } };
  const on = createConformer(doc).check(ex);
  assert.equal(on.length, 1);
  assert.equal(on[0].kind, 'request-schema');
  assert.deepEqual(createConformer(doc, { checkRequests: false }).check(ex), []);
});

test('strictAdditional flags fields the spec does not list; default tolerates them', () => {
  const body = { id: 'a', name: 'b', extra: true };
  assert.deepEqual(createConformer(doc).check({ ...ok, responseBody: body }), []);
  const v = createConformer(doc, { strictAdditional: true }).check({ ...ok, responseBody: body });
  assert.equal(v.length, 1);
  assert.equal(v[0].message, "unexpected property 'extra'");
});

test('non-JSON responses and bodiless exchanges are not schema-checked', () => {
  const c = createConformer(doc);
  assert.deepEqual(c.check({ method: 'GET', path: '/files/x.csv', status: 200, responseBody: 'a,b', contentType: 'text/csv' }), []);
  assert.deepEqual(c.check({ method: 'GET', path: '/things/abc', status: 200 }), []);
  // A body of an undocumented media type is a content-type violation, never schema-checked.
  assert.deepEqual(c.check({ ...ok, contentType: 'application/pdf', responseBody: 'garbage' }).map((v) => v.kind), ['content-type']);
});

test('JSONL round-trips and rejects malformed lines with a line number', () => {
  const text = toExchangesJsonl([ok, { method: 'GET', path: '/things', status: 200 }]);
  assert.equal(text.split('\n').filter(Boolean).length, 2);
  assert.deepEqual(parseExchangesJsonl(text), [ok, { method: 'GET', path: '/things', status: 200 }]);
  assert.throws(() => parseExchangesJsonl('{"method":"GET"}'), /line 1/);
  assert.throws(() => parseExchangesJsonl('\n\nnot json'), /line 3/);
});

test('formatConformanceReport groups by operation and summarises coverage', () => {
  const c = createConformer(doc);
  const v = c.checkAll([ok, { method: 'GET', path: '/things', status: 200, responseBody: {} }]);
  const report = formatConformanceReport(v, c.coverage());
  assert.match(report, /1 violation\(s\) across 2 exchange\(s\)/);
  assert.match(report, /GET \/things\n\s+\[response-schema\]: missing required property 'data'/);
  assert.match(report, /Coverage: 2\/5 spec operation\(s\) exercised/);
});

test('works against a committed spec (dhis2): matches behind a mount, ignores query strings', () => {
  const spec = JSON.parse(readFileSync(openapiPath('dhis2'), 'utf8'));
  const c = createConformer(spec, { serverPrefixes: ['/dhis2'] });
  const op = c.match('GET', '/dhis2/api/organisationUnits/abc123?fields=id,name');
  assert.match(op?.path ?? '', /^\/api\/organisationUnits\/\{\w+\}$/);
  assert.equal(c.match('GET', '/api/organisationUnits/')?.path.replace(/\/$/, ''), '/api/organisationUnits');
  assert.ok(c.operations().length >= 10);
  const kinds = new Set(['unknown-operation', 'unknown-status', 'content-type', 'response-schema', 'request-schema', 'schema-error']);
  const v = c.check({ method: 'GET', path: '/api/organisationUnits', status: 200, responseBody: { organisationUnits: 'not-an-array' } });
  assert.ok(v.every((x) => kinds.has(x.kind) && x.kind !== 'schema-error'));
});

test('generator-only template keys with a fragment never shadow the real path', () => {
  const spec = {
    openapi: '3.0.3',
    paths: {
      '/things/': { get: { responses: { '200': { content: { 'application/json': { schema: { type: 'object', required: ['a'] } } } } } } },
      '/things/#asCsv': { get: { responses: { '200': { content: { 'text/csv': { schema: { type: 'string' } } } } } } },
    },
  };
  const c = createConformer(spec);
  assert.equal(c.match('GET', '/things')?.path, '/things/');
  assert.equal(c.match('GET', '/things#asCsv')?.path, '/things/');
  const v = c.check({ method: 'GET', path: '/things', status: 200, responseBody: {} });
  assert.equal(v.length, 1);
  assert.equal(v[0].kind, 'response-schema');
});

test('query-discriminated template keys (Swagger x-ms-paths) match softly', () => {
  const spec = {
    openapi: '3.0.3',
    paths: {
      '/{container}/{blob}': { get: { responses: { '200': { description: 'get blob' } } } },
      '/{container}/{blob}#comp=lease': { put: { operationId: 'lease', responses: { '200': { description: 'lease' } } } },
      '/{container}/{blob}?BlockBlob': { put: { operationId: 'putBlockBlob', responses: { '201': { description: 'created' } } } },
      '/{container}#restype=container': { put: { operationId: 'createContainer', responses: { '201': { description: 'created' } } } },
    },
  };
  const c = createConformer(spec);
  assert.equal(c.match('GET', '/c/hello.txt')?.path, '/{container}/{blob}');
  assert.equal(c.match('PUT', '/c/hello.txt?comp=lease')?.operationId, 'lease', 'satisfied discriminator wins');
  assert.equal(c.match('PUT', '/c/hello.txt')?.operationId, 'putBlockBlob', 'flag-only discriminator beats a query-param one the request lacks');
  assert.equal(c.match('PUT', '/c?restype=container')?.operationId, 'createContainer');
  assert.equal(c.match('PUT', '/c')?.operationId, 'createContainer', 'last-resort fallback when nothing else matches');
  assert.equal(c.check({ method: 'PUT', path: '/c/hello.txt', status: 201 }).length, 0);
  assert.ok(c.coverage().hit.includes('PUT /{container}/{blob}?BlockBlob'));
});

test('a discriminator can be carried by a flat request body (RPC over one URL)', () => {
  const spec = {
    openapi: '3.0.3',
    paths: {
      '/webservice.php#operation=query': { get: { operationId: 'query', responses: { '200': { description: 'ok' } } } },
      '/webservice.php#operation=create': { post: { operationId: 'create', responses: { '200': { description: 'ok' } } } },
      '/webservice.php#operation=update': { post: { operationId: 'update', responses: { '200': { description: 'ok' } } } },
    },
  };
  const c = createConformer(spec);
  assert.equal(c.match('GET', '/webservice.php?operation=query&query=select')?.operationId, 'query');
  assert.equal(c.match('POST', '/webservice.php', { operation: 'update', element: '{}' })?.operationId, 'update', 'body field satisfies the discriminator');
  assert.equal(c.check({ method: 'POST', path: '/webservice.php', status: 200, requestBody: { operation: 'update' } }).length, 0);
  assert.ok(c.coverage().hit.includes('POST /webservice.php#operation=update'));
  assert.ok(!c.coverage().hit.includes('POST /webservice.php#operation=create'));
  assert.equal(c.match('POST', '/webservice.php', { operation: 'Create' })?.operationId, 'create', 'discriminator values compare case-insensitively');
});

test('non-JSON type names and JS-incompatible patterns are dropped, not fatal', () => {
  const spec = {
    openapi: '3.0.3',
    paths: {
      '/x': {
        get: {
          responses: {
            '200': {
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      a: { type: 'any' },
                      b: { type: ['any', 'string'] },
                      c: { type: 'string', pattern: '^(?i)(?<lang>[a-z]{2})$' },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  };
  const c = createConformer(spec);
  assert.deepEqual(c.check({ method: 'GET', path: '/x', status: 200, responseBody: { a: 1, b: 'ok', c: 'EN' } }), []);
  const v = c.check({ method: 'GET', path: '/x', status: 200, responseBody: { b: 5 } });
  assert.equal(v.length, 1);
  assert.equal(v[0].pointer, '/b');
});

test('a path parameter marked x-smithy-greedy spans slashes; an ordinary one does not', () => {
  const spec = {
    openapi: '3.0.3',
    info: { title: 't', version: '1' },
    paths: {
      '/{Bucket}': { get: { operationId: 'ListObjects', responses: { '200': { description: 'ok' } } } },
      '/{Bucket}/{Key}': {
        get: {
          operationId: 'GetObject',
          parameters: [
            { name: 'Bucket', in: 'path', required: true, schema: { type: 'string' } },
            { name: 'Key', in: 'path', required: true, schema: { type: 'string' }, 'x-smithy-greedy': true },
          ],
          responses: { '200': { description: 'ok' } },
        },
      },
      '/things/{id}': { get: { operationId: 'GetThing', responses: { '200': { description: 'ok' } } } },
    },
  };
  const c = createConformer(spec);
  assert.equal(c.match('GET', '/b/reports/2026/q1.csv')?.operationId, 'GetObject');
  assert.equal(c.match('GET', '/b/q1.csv')?.operationId, 'GetObject');
  assert.equal(c.match('GET', '/b')?.operationId, 'ListObjects');
  assert.equal(c.match('GET', '/things/a')?.operationId, 'GetThing', 'a literal segment still wins');
  const plain = createConformer({ ...spec, paths: { '/things/{id}': spec.paths['/things/{id}'] } });
  assert.equal(plain.match('GET', '/things/a/b'), undefined, 'an ordinary parameter stops at a slash');
});

test('patternAdmitsSlash: a literal slash outside a character class', () => {
  assert.equal(patternAdmitsSlash('^[a-zA-Z0-9]+(?:/[a-zA-Z0-9]+)*(?:\\.[a-zA-Z0-9]+){0,1}$'), true);
  assert.equal(patternAdmitsSlash('^projects/[^/]+$'), true);
  assert.equal(patternAdmitsSlash('^[^/]+$'), false);
  assert.equal(patternAdmitsSlash('^[a-z\\/]+$'), false, 'an escaped slash inside a class is still in the class');
  assert.equal(patternAdmitsSlash('^a\\/b$'), true);
  assert.equal(patternAdmitsSlash('^[0-9]+$'), false);
});

test("a final $ref path parameter whose pattern admits '/' spans slashes (Azure's {blob})", () => {
  const spec = {
    openapi: '3.0.3',
    info: { title: 't', version: '1' },
    components: {
      parameters: {
        Blob: { name: 'blob', in: 'path', required: true, schema: { type: 'string', pattern: '^[a-z0-9]+(?:/[a-z0-9]+)*(?:\\.[a-z0-9]+)?$' } },
        Container: { name: 'container', in: 'path', required: true, schema: { type: 'string', pattern: '^[a-z0-9-]+$' } },
      },
    },
    paths: {
      '/{container}/{blob}': {
        put: {
          operationId: 'PutBlob',
          parameters: [{ $ref: '#/components/parameters/Container' }, { $ref: '#/components/parameters/Blob' }],
          responses: { '201': { description: 'ok' } },
        },
      },
      '/{container}/{item}/meta': {
        get: {
          operationId: 'Meta',
          parameters: [{ name: 'item', in: 'path', required: true, schema: { type: 'string', pattern: '^a/b$' } }],
          responses: { '200': { description: 'ok' } },
        },
      },
    },
  };
  const c = createConformer(spec);
  assert.equal(c.match('PUT', '/c/exports/2026/q1.csv')?.operationId, 'PutBlob');
  assert.equal(c.match('PUT', '/c/q1.csv')?.operationId, 'PutBlob');
  assert.equal(c.match('GET', '/c/x/y/meta'), undefined, 'only the final parameter is widened');
});

test('a non-JSON request body (requestContentType) is not checked against the JSON request schema', () => {
  const spec = {
    openapi: '3.0.3',
    info: { title: 't', version: '1' },
    paths: {
      '/upload/files': {
        post: {
          operationId: 'upload',
          requestBody: {
            content: {
              'application/json': { schema: { type: 'object', required: ['name'] } },
              'multipart/related': { schema: {} },
            },
          },
          responses: { '200': { description: 'ok' } },
        },
      },
    },
  };
  const c = createConformer(spec);
  const multipart = c.check({ method: 'POST', path: '/upload/files', status: 200, requestBody: '--b\r\n...', requestContentType: 'multipart/related; boundary=b' });
  assert.deepEqual(multipart.filter((v) => v.kind === 'request-schema'), []);
  const json = c.check({ method: 'POST', path: '/upload/files', status: 200, requestBody: {}, requestContentType: 'application/json' });
  assert.equal(json.filter((v) => v.kind === 'request-schema').length, 1, 'a JSON body is still checked');
  const unknown = c.check({ method: 'POST', path: '/upload/files', status: 200, requestBody: {} });
  assert.equal(unknown.filter((v) => v.kind === 'request-schema').length, 1, 'no content type: checked as before');
});


test('among satisfied discriminators the one matching more of the query wins, flag-only extras optional', () => {
  const spec = {
    openapi: '3.0.3',
    paths: {
      '/{c}#restype=container': { get: { operationId: 'GetProperties', responses: { '200': { description: 'ok' } } } },
      '/{c}#restype=container&comp=list&flat': { get: { operationId: 'ListBlobsFlat', responses: { '200': { description: 'ok' } } } },
      '/{c}#restype=container&comp=acl': { get: { operationId: 'GetAcl', responses: { '200': { description: 'ok' } } } },
    },
  };
  const c = createConformer(spec);
  assert.equal(c.match('GET', '/c?restype=container')?.operationId, 'GetProperties');
  assert.equal(c.match('GET', '/c?restype=container&comp=list')?.operationId, 'ListBlobsFlat');
  assert.equal(c.match('GET', '/c?comp=acl&restype=container')?.operationId, 'GetAcl');
});

test('a {x:.+} router-regex path variable spans segments; a plain one does not', () => {
  const c = createConformer({
    openapi: '3.0.3',
    info: { title: 't', version: '1' },
    paths: {
      '/files/{id:.+}': { get: { responses: { '200': { description: 'ok' } } } },
      '/items/{id}': { get: { responses: { '200': { description: 'ok' } } } },
    },
  });
  assert.equal(c.match('GET', '/files/a/b/c')?.path, '/files/{id:.+}');
  assert.equal(c.match('GET', '/items/a/b'), undefined);
});

test('a non-JSON request body (multipart upload) is not checked against the JSON request schema', () => {
  const c = createConformer({
    openapi: '3.0.3',
    info: { title: 't', version: '1' },
    paths: {
      '/upload/files': {
        post: {
          requestBody: {
            content: {
              'application/json': { schema: { type: 'object' } },
              'multipart/related': { schema: { type: 'object' } },
              '*/*': { schema: { type: 'string', format: 'binary' } },
            },
          },
          responses: { '200': { description: 'ok' } },
        },
      },
    },
  });
  const multipart = '--b\r\nContent-Type: application/json\r\n\r\n{}\r\n--b--\r\n';
  assert.deepEqual(c.check({ method: 'POST', path: '/upload/files', status: 200, requestBody: multipart }), []);
  assert.deepEqual(
    c.check({ method: 'POST', path: '/upload/files', status: 200, requestBody: [1], requestContentType: 'multipart/related; boundary=b' }),
    []
  );
  assert.equal(
    c.check({ method: 'POST', path: '/upload/files', status: 200, requestBody: [1], requestContentType: 'application/json' })[0]?.kind,
    'request-schema'
  );
});

test('path-level servers override the document servers when matching', () => {
  const spec = {
    openapi: '3.0.3',
    servers: [{ url: 'https://demo.openmrs.org/openmrs/ws/rest/v1' }],
    paths: {
      '/patient': { get: { responses: { '200': { description: 'ok' } } } },
      '/ws/fhir2/R4/Patient': {
        servers: [{ url: 'https://demo.openmrs.org/openmrs' }],
        get: { responses: { '200': { description: 'ok' } } },
      },
    },
  };
  const c = createConformer(spec);
  assert.equal(c.match('GET', '/openmrs/ws/fhir2/R4/Patient')?.path, '/ws/fhir2/R4/Patient');
  assert.equal(c.match('GET', '/ws/fhir2/R4/Patient')?.path, '/ws/fhir2/R4/Patient');
  // not under the document's server path, which the path item replaced
  assert.equal(c.match('GET', '/openmrs/ws/rest/v1/ws/fhir2/R4/Patient'), undefined);
  assert.equal(c.match('GET', '/ws/rest/v1/patient')?.path, '/patient');
  // a mount option still applies to both
  const mounted = createConformer(spec, { serverPrefixes: ['/mock'] });
  assert.equal(mounted.match('GET', '/mock/ws/fhir2/R4/Patient')?.path, '/ws/fhir2/R4/Patient');
});

test('a required readOnly property binds responses only, a writeOnly one requests only', () => {
  const Hook = {
    type: 'object',
    required: ['name', 'uid', 'state', 'secret'],
    properties: {
      name: { type: 'string' },
      uid: { type: 'string', readOnly: true },
      state: { allOf: [{ type: 'string' }], readOnly: true },
      secret: { type: 'string', writeOnly: true },
    },
  };
  const content = { 'application/json': { schema: { $ref: '#/components/schemas/Hook' } } };
  const c = createConformer({
    openapi: '3.0.3',
    paths: { '/hooks': { post: { requestBody: { content }, responses: { '201': { content } } } } },
    components: { schemas: { Hook } },
  });
  const post = (requestBody: unknown, responseBody: unknown) =>
    c.check({ method: 'POST', path: '/hooks', status: 201, requestHeaders: { 'content-type': 'application/json' }, requestBody, responseBody })
      .map((v) => `${v.kind}: ${v.message}`);
  const sent = { name: 'n', secret: 's' };
  const got = { name: 'n', uid: 'u', state: 'on' };
  assert.deepEqual(post(sent, got), []);
  assert.deepEqual(post({ name: 'n' }, got), ["request-schema: missing required property 'secret'"]);
  assert.deepEqual(post(sent, { name: 'n', state: 'on' }), ["response-schema: missing required property 'uid'"]);
  // What is sent is still typed.
  assert.equal(post({ ...sent, uid: 5 }, got).length, 1);
});

/** A FHIR-shaped union: branches told apart by a required single-value enum. */
const zoo = {
  openapi: '3.0.3',
  info: { title: 't', version: '1' },
  paths: {
    '/any': { get: { responses: { '200': { content: { 'application/json': { schema: { $ref: '#/components/schemas/Any' } } } } } } },
    '/Dog/{id}/{type}': {
      get: {
        parameters: [{ name: 'type', in: 'path', schema: { type: 'string', enum: ['Cat', 'Flea'] } }],
        responses: { '200': { description: 'ok' } },
      },
    },
    '/{type}/{id}/$meta': { get: { responses: { '200': { description: 'ok' } } } },
  },
  components: {
    schemas: {
      Any: {
        oneOf: [{ $ref: '#/components/schemas/Dog' }, { $ref: '#/components/schemas/Cat' }],
        discriminator: { propertyName: 'kind', mapping: { dog: '#/components/schemas/Dog' } },
      },
      Dog: { type: 'object', required: ['kind', 'bark'], properties: { kind: { type: 'string', enum: ['Dog'] }, bark: { type: 'string' } }, additionalProperties: false },
      Cat: { type: 'object', required: ['kind', 'lives'], properties: { kind: { type: 'string', enum: ['Cat'] }, lives: { type: 'integer' } }, additionalProperties: false },
    },
  },
};

test('a tagged oneOf reports only the branch the payload names', () => {
  const c = createConformer(zoo);
  const get = (responseBody: unknown) =>
    c.check({ method: 'GET', path: '/any', status: 200, responseBody }).map((v) => `${v.pointer} ${v.message}`);
  assert.deepEqual(get({ kind: 'Cat', lives: 9 }), []);
  assert.deepEqual(get({ kind: 'Cat', lives: 'nine' }), ['/lives must be integer']);
  assert.deepEqual(get({ kind: 'Cow' }), [`/ 'kind' names no documented variant (got "Cow")`]);
  assert.equal(get({}).length, 1);
});

test('a path parameter enum steers matching, but never leaves a request unmatched', () => {
  const c = createConformer(zoo);
  assert.equal(c.match('GET', '/Dog/1/Cat')?.path, '/Dog/{id}/{type}');
  assert.equal(c.match('GET', '/Dog/1/$meta')?.path, '/{type}/{id}/$meta');
  assert.equal(c.match('GET', '/Dog/1/Cow')?.path, '/Dog/{id}/{type}');
});

test('a request body is checked against the schema of its own JSON media type', () => {
  const c = createConformer({
    openapi: '3.0.3',
    paths: {
      '/x': {
        patch: {
          requestBody: { content: { 'application/json': { schema: { type: 'object' } }, 'application/json-patch+json': { schema: { type: 'array' } } } },
          responses: { '200': { description: 'ok' } },
        },
      },
    },
  });
  const patch = (requestContentType: string, requestBody: unknown) => c.check({ method: 'PATCH', path: '/x', status: 200, requestBody, requestContentType }).length;
  assert.equal(patch('application/json-patch+json; charset=utf-8', []), 0);
  assert.equal(patch('application/json-patch+json', {}), 1);
  assert.equal(patch('application/json', []), 1);
});
