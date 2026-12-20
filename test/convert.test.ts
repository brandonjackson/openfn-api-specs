import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import {
  buildOpenapi,
  capture,
  contentHash,
  decodeSpecBytes,
  mergeOpenapi,
  detect,
  parseSpec,
  staleUpstreams,
} from '../src/convert.js';
import { countOperations } from '../src/util.js';

/**
 * The capture step's contract (AGENTS.md rule 2): the upstream bytes are
 * committed byte-for-byte and the recorded `contentHash` describes exactly those
 * bytes. These tests run entirely offline — `capture()` takes pre-fetched bytes —
 * so they gate the behaviour without reaching the network.
 */

const OPENAPI_31 = JSON.stringify({
  openapi: '3.1.0',
  info: { title: 'Demo', version: '1.0' },
  paths: { '/things': { get: { responses: { 200: { description: 'OK' } } } } },
});

const SWAGGER = JSON.stringify({
  swagger: '2.0',
  info: { title: 'Demo', version: '1.0' },
  host: 'demo.test',
  paths: { '/things': { get: { operationId: 'listThings', responses: { 200: { description: 'OK' } } } } },
});

const DISCOVERY = JSON.stringify({
  kind: 'discovery#restDescription',
  name: 'demo',
  version: 'v1',
  title: 'Demo',
  baseUrl: 'https://demo.googleapis.com/',
  resources: { things: { methods: { list: { id: 'demo.things.list', path: 'v1/things', httpMethod: 'GET' } } } },
});

test('detect maps each upstream format to the origin AGENTS.md prescribes', () => {
  assert.deepEqual(detect(JSON.parse(OPENAPI_31), 'json'), {
    kind: 'openapi',
    format: 'openapi-3.1',
    origin: 'found-openapi',
    ext: 'json',
  });
  assert.equal(detect({ openapi: '3.0.3' }, 'yaml').format, 'openapi-3.0');
  assert.deepEqual(detect(JSON.parse(SWAGGER), 'json'), {
    kind: 'swagger',
    format: 'swagger-2.0',
    origin: 'converted',
    ext: 'json',
  });
  assert.equal(detect(JSON.parse(DISCOVERY), 'json').origin, 'converted');
});

test('detect rejects anything that is not a spec we can serve', () => {
  assert.throws(() => detect({ swagger: '1.2' }, 'json'), /Unrecognised upstream spec/);
  assert.throws(() => detect({}, 'json'), /Unrecognised upstream spec/);
});

test('parseSpec reads JSON, and falls back to YAML', async () => {
  assert.deepEqual(await parseSpec(OPENAPI_31), { doc: JSON.parse(OPENAPI_31), ext: 'json' });
  const { doc, ext } = await parseSpec('openapi: 3.1.0\ninfo:\n  title: Demo\n  version: "1.0"\npaths: {}\n');
  assert.equal(ext, 'yaml');
  assert.equal(doc.openapi, '3.1.0');
  assert.equal(doc.info.title, 'Demo');
});

test('an OpenAPI 3.x upstream passes through, gaining only the adaptor stamp', () => {
  const upstream = JSON.parse(OPENAPI_31);
  const { openapi } = buildOpenapi(upstream, 'demo', 'json');
  assert.equal(openapi.info['x-openfn-adaptor'], 'demo');
  assert.equal(openapi.openapi, '3.1.0');
  // The stamp must not leak into the parse of the verbatim upstream, which is
  // what gets hashed and committed.
  assert.equal(upstream.info['x-openfn-adaptor'], undefined);
});

test('a 3.0 upstream has tuple-form items rewritten to anyOf, leaving example data alone', () => {
  const upstream = {
    openapi: '3.0.0',
    info: { title: 'T', version: '1' },
    paths: {
      '/caps': {
        get: {
          responses: {
            '200': {
              description: 'ok',
              content: {
                'application/json': {
                  schema: {
                    type: 'array',
                    items: [{ type: 'string' }, { type: 'number' }],
                    example: { items: [1, 2] },
                  },
                },
              },
            },
          },
        },
      },
    },
  };
  const { openapi, warnings } = buildOpenapi(upstream, 'demo', 'json');
  const schema = openapi.paths['/caps'].get.responses['200'].content['application/json'].schema;
  assert.deepEqual(schema.items, { anyOf: [{ type: 'string' }, { type: 'number' }] });
  assert.deepEqual(schema.example, { items: [1, 2] });
  assert.equal(warnings.length, 1);
  // The verbatim upstream parse is untouched.
  assert.ok(Array.isArray((upstream.paths['/caps'].get.responses['200'].content['application/json'].schema as any).items));
});

test('labelled response status keys are re-keyed to the bare code, variants merged', () => {
  const env = (ref: string) => ({ 'application/json': { schema: { $ref: `#/components/schemas/${ref}` } } });
  const upstream = {
    openapi: '3.0.3',
    info: { title: 'T', version: '1' },
    paths: {
      '/login': {
        post: {
          responses: {
            '200 - OK': { description: 'OK', content: env('Ok') },
            '401 - Invalid Token': { description: 'Invalid token', content: env('Bad') },
            '401 - No header': { description: 'No header', content: env('Missing') },
            '99': { description: 'Vendor business code', content: env('Fail') },
          },
        },
      },
    },
  };
  const { openapi, warnings } = buildOpenapi(upstream, 'demo', 'json');
  const responses = openapi.paths['/login'].post.responses;
  assert.deepEqual(Object.keys(responses).sort(), ['200', '401', '99']);
  assert.equal(responses['200'].description, 'OK');
  assert.equal(responses['401'].description, 'Invalid token / No header');
  assert.deepEqual(responses['401'].content['application/json'].schema, {
    oneOf: [{ $ref: '#/components/schemas/Bad' }, { $ref: '#/components/schemas/Missing' }],
  });
  // No evidence which HTTP status a bare vendor code rides on: left alone.
  assert.ok(responses['99']);
  assert.ok(warnings.some((w) => w.includes('re-keyed 3 labelled response status key(s)')));
  // The verbatim upstream parse is untouched.
  assert.ok(upstream.paths['/login'].post.responses['200 - OK']);
});

test('countOperations counts path+method pairs', () => {
  assert.equal(countOperations(JSON.parse(OPENAPI_31)), 1);
  assert.equal(countOperations({ paths: { '/a': { get: {}, post: {}, parameters: [] }, '/b': { put: {} } } }), 3);
  assert.equal(countOperations({}), 0);
});

test('capture commits the bytes verbatim and hashes exactly what it wrote', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'capture-'));
  const result = await capture({
    adaptor: 'demo',
    specUrl: 'https://demo.test/openapi.json',
    upstreamBase: join(dir, 'upstream'),
    openapiTarget: join(dir, 'openapi.json'),
    today: '2026-09-03',
    bytes: OPENAPI_31,
  });

  assert.equal(result.upstreamPath, join(dir, 'upstream.json'));
  const written = readFileSync(result.upstreamPath, 'utf8');
  assert.equal(written, OPENAPI_31, 'upstream is written byte-for-byte, not reserialised');
  assert.equal(result.contentHash, contentHash(written));
  assert.equal(result.upstream.contentHash, result.contentHash);
  assert.equal(result.upstream.fetchedAt, '2026-09-03');
  assert.equal(result.upstream.format, 'openapi-3.1');
  assert.equal(result.operations, 1);

  const served = JSON.parse(readFileSync(join(dir, 'openapi.json'), 'utf8'));
  assert.equal(served.info['x-openfn-adaptor'], 'demo');
});

test('a YAML upstream keeps its .yaml extension and its original bytes', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'capture-yaml-'));
  const yaml = 'swagger: "2.0"\ninfo:\n  title: Demo\n  version: "1.0"\nhost: demo.test\npaths: {}\n';
  const result = await capture({
    adaptor: 'demo',
    specUrl: 'https://demo.test/swagger.yaml',
    upstreamBase: join(dir, 'upstream'),
    openapiTarget: join(dir, 'openapi.json'),
    today: '2026-09-03',
    bytes: yaml,
  });
  assert.equal(result.upstreamPath, join(dir, 'upstream.yaml'));
  assert.equal(readFileSync(result.upstreamPath, 'utf8'), yaml);
  assert.equal(result.detected.origin, 'converted');
  assert.equal(JSON.parse(readFileSync(join(dir, 'openapi.json'), 'utf8')).openapi, '3.0.3');
});

test('staleUpstreams finds the leftovers a format change would shadow', () => {
  const dir = mkdtempSync(join(tmpdir(), 'stale-'));
  writeFileSync(join(dir, 'upstream.json'), '{}');
  writeFileSync(join(dir, 'upstream.yaml'), '{}');
  assert.deepEqual(staleUpstreams(join(dir, 'upstream'), 'yaml'), [join(dir, 'upstream.json')]);
  assert.deepEqual(staleUpstreams(join(dir, 'upstream'), 'json'), [join(dir, 'upstream.yaml')]);
});

test('mergeOpenapi adds a further vendor document and refuses conflicting redefinitions', () => {
  const base: any = {
    openapi: '3.1.0', info: { title: 'Send', version: '1' },
    paths: { '/v3/lists': { get: { operationId: 'lists', responses: { '200': { description: 'ok' } } } } },
    components: { securitySchemes: { basicAuth: { type: 'http', scheme: 'basic' } }, schemas: { Err: { type: 'object' } } },
  };
  const part: any = {
    openapi: '3.1.0', info: { title: 'Validate', version: '1' },
    'x-tagGroups': [{ name: 'Mailgun Validate', tags: ['Validations'] }],
    paths: { '/v4/address/validate': { get: { operationId: 'validate', responses: { '200': { description: 'ok' } } }, post: { operationId: 'validatePost', responses: { '200': { description: 'ok' } } } } },
    components: { securitySchemes: { basicAuth: { scheme: 'basic', type: 'http' } }, schemas: { Err: { type: 'object' }, Result: { type: 'object' } } },
  };
  const added = mergeOpenapi(base, part, 'upstream-validate.yaml');
  assert.deepEqual(added, { paths: 1, operations: 2 });
  assert.ok(base.paths['/v4/address/validate'].post);
  assert.deepEqual(base['x-tagGroups'], [{ name: 'Mailgun Validate', tags: ['Validations'] }]);
  assert.ok(base.components.schemas.Result, 'new components are added; identical ones (in any key order) are shared');
  const clash: any = { paths: {}, components: { schemas: { Err: { type: 'string' } } } };
  assert.throws(() => mergeOpenapi(base, clash, 'x.yaml'), /components\.schemas\.Err is already defined differently/);
  const opClash: any = { paths: { '/v3/lists': { get: { operationId: 'other', responses: {} } } } };
  assert.throws(() => mergeOpenapi(base, opClash, 'x.yaml'), /GET \/v3\/lists is already defined differently/);
});

test('mergeOpenapi gives paths from a part on another host that part\'s servers', () => {
  const base: any = { openapi: '3.0.3', info: { title: 'OCL', version: '1' }, servers: [{ url: 'https://api.example.org' }], paths: {} };
  const fhir: any = {
    openapi: '3.0.3', info: { title: 'FHIR', version: '1' }, servers: [{ url: 'https://fhir.example.org' }],
    paths: { '/fhir/metadata': { get: { operationId: 'meta', responses: { '200': { description: 'ok' } } } } },
  };
  mergeOpenapi(base, fhir, 'upstream-fhir.json');
  assert.deepEqual(base.paths['/fhir/metadata'].servers, [{ url: 'https://fhir.example.org' }]);
  assert.deepEqual(base.servers, [{ url: 'https://api.example.org' }], 'the document keeps its own base');
  const sameHost: any = { servers: [{ url: 'https://api.example.org' }], paths: { '/x': { get: { responses: {} } } } };
  mergeOpenapi(base, sameHost, 'upstream-x.json');
  assert.equal(base.paths['/x'].servers, undefined, 'a part on the primary host adds no path-level servers');
});

test('a gzip-compressed spec file is gunzipped before it is parsed and hashed', () => {
  assert.equal(decodeSpecBytes(gzipSync(Buffer.from(OPENAPI_31))), OPENAPI_31);
  assert.equal(decodeSpecBytes(Buffer.from(OPENAPI_31)), OPENAPI_31, 'plain bytes pass through');
});
