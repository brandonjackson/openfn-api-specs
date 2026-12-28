import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildOpenapi, detect } from '../src/convert.js';
import { createConformer } from '../src/conform.js';
import { graphqlRootField, type GraphqlConfig } from '../src/graphql.js';

const S = (name: string) => ({ kind: 'SCALAR', name });
const NN = (ofType: unknown) => ({ kind: 'NON_NULL', name: null, ofType });
const L = (ofType: unknown) => ({ kind: 'LIST', name: null, ofType });
const O = (name: string, kind = 'OBJECT') => ({ kind, name });
const field = (name: string, type: unknown, extra = {}) => ({ name, args: [], type, isDeprecated: false, ...extra });

const doc = {
  data: {
    __schema: {
      queryType: { name: 'Queries' },
      mutationType: { name: 'Mutations' },
      subscriptionType: { name: 'Subs' },
      types: [
        { kind: 'OBJECT', name: 'Queries', fields: [
          field('item', NN(O('ItemResponse', 'UNION')), { args: [{ name: 'id', type: NN(S('ID')) }], description: 'Reads one\nitem. And more.' }),
          field('server', S('String')),
        ] },
        { kind: 'OBJECT', name: 'Mutations', fields: [field('server', S('String'), { isDeprecated: true })] },
        { kind: 'OBJECT', name: 'Subs', fields: [field('ping', S('String'))] },
        { kind: 'OBJECT', name: 'Item', fields: [field('tags', L(NN(S('String')))), field('kind', NN(O('Kind', 'ENUM'))), field('odd', S('Money'))] },
        { kind: 'ENUM', name: 'Kind', enumValues: [{ name: 'A' }, { name: 'B' }] },
        { kind: 'UNION', name: 'ItemResponse', possibleTypes: [O('Item')] },
        { kind: 'INPUT_OBJECT', name: 'ItemInput', inputFields: [{ name: 'id', type: NN(S('ID')) }, { name: 'n', type: NN(S('Int')), defaultValue: '1' }, { name: 'note', type: S('String') }] },
        { kind: 'SCALAR', name: 'String' },
        { kind: 'OBJECT', name: '__Type', fields: [] },
      ],
    },
  },
};
const config: GraphqlConfig = { info: { title: 'T', version: '1' }, servers: [], description: 'The endpoint.', tags: { item: 'items', server: 'server' } };

test('an introspection result is detected, and needs its graphql.json', () => {
  assert.deepEqual(detect(doc, 'json'), { kind: 'graphql', format: 'graphql-introspection', origin: 'converted', ext: 'json' });
  assert.throws(() => buildOpenapi(doc, 'x', 'json'), /graphql\.json/);
});

test('each root field is one operation; a mutation named like a query gets a suffix; subscriptions are skipped', () => {
  const { openapi, warnings } = buildOpenapi(doc, 'x', 'json', config);
  assert.deepEqual(Object.keys(openapi.paths), ['/graphql', '/graphql#item', '/graphql#server', '/graphql#serverMutation']);
  const item = openapi.paths['/graphql#item'].post;
  assert.equal(item.summary, 'Reads one item');
  assert.deepEqual(item.tags, ['items']);
  assert.equal(openapi.paths['/graphql#serverMutation'].post.deprecated, true);
  // A field graphql.json doesn't place, and a scalar with no mapping, are reported rather than guessed.
  assert.ok(warnings.some((w) => /serverMutation/.test(w)));
  assert.ok(warnings.some((w) => /Money/.test(w)));
});

test('types: nullability, lists, enums, unions, and required only where a request must send it', () => {
  const s = buildOpenapi(doc, 'x', 'json', config).openapi.components.schemas;
  assert.deepEqual(s.Item.properties.tags, { type: 'array', items: { type: 'string' }, nullable: true });
  assert.deepEqual(s.Item.properties.kind, { $ref: '#/components/schemas/Kind' });
  assert.equal(s.Item.required, undefined);
  assert.deepEqual(s.Kind, { type: 'string', enum: ['A', 'B'] });
  assert.deepEqual(s.ItemResponse.oneOf, [{ $ref: '#/components/schemas/Item' }]);
  assert.deepEqual(s.ItemInput.required, ['id']);
  assert.equal(s.__Type, undefined);
});

test('the root field of a request body', () => {
  const root = (query: unknown, operationName?: string) => graphqlRootField({ query, operationName });
  assert.deepEqual(root('{ items { id } }'), { field: 'items', mutation: false });
  assert.deepEqual(root('query q($f: F = {a: 1}, $s: String!) @d(x: "}{") { alias: items(f: $f) { id } }'), { field: 'items', mutation: false });
  assert.deepEqual(root('# note {\n mutation { server { x } }'), { field: 'server', mutation: true });
  assert.deepEqual(root('fragment F on Item { id } query { item { ...F } }'), { field: 'item', mutation: false });
  assert.deepEqual(root('query a { one } mutation b { two }', 'b'), { field: 'two', mutation: true });
  // Other APIs have a body field called `query` too.
  for (const other of ['select * from Contacts;', 'query', '', undefined, { a: 1 }]) assert.equal(root(other), undefined);
});

test('the conformer matches a GraphQL request to its root field, and checks only what was selected', () => {
  const c = createConformer(buildOpenapi(doc, 'x', 'json', config).openapi);
  const post = (query: string, data: unknown) =>
    c.check({ method: 'POST', path: '/graphql', status: 200, requestBody: { query }, responseBody: { data } });
  assert.equal(c.match('POST', '/graphql', { query: 'mutation { server }' })?.path, '/graphql#serverMutation');
  assert.equal(c.match('POST', '/graphql', { query: '{ server }' })?.path, '/graphql#server');
  assert.equal(c.match('POST', '/graphql', { query: '{ nope }' })?.path, '/graphql');
  assert.equal(c.match('POST', '/graphql')?.path, '/graphql');
  assert.deepEqual(post('{ item(id: 1) { ... on Item { kind } } }', { item: { kind: 'A' } }), []);
  assert.equal(post('{ item(id: 1) { ... on Item { kind } } }', { item: { kind: 'Z' } })[0].kind, 'response-schema');
  assert.deepEqual(c.coverage().hit, ['POST /graphql#item']);
});
