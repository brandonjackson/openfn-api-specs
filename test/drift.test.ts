import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gzipSync } from 'node:zlib';
import { contentHash } from '../src/convert.js';
import { readFileSync } from 'node:fs';
import { allDriftTargets, checkTarget, committedHash, driftTargets, driftUrl, fetchedHash } from '../src/drift.js';
import { upstreamPath } from '../src/paths.js';
import type { SpecSource } from '../src/types.js';

const HASH = 'sha256:' + 'a'.repeat(64);

test('a gzip body hashes as its decompressed document (claude)', () => {
  const doc = '{"openapi":"3.1.0"}';
  assert.equal(fetchedHash(gzipSync(doc)), contentHash(doc));
  assert.equal(fetchedHash(Buffer.from(doc)), contentHash(doc));
});

test('targets: the primary upstream, its parts, and hashes recorded in attempt notes', () => {
  const src = {
    upstream: {
      specUrl: 'https://v.example/a.yaml', format: 'openapi-3.1', contentHash: HASH, fetchedAt: '2026-01-01',
      parts: [{ file: 'upstream-b.yaml', specUrl: 'https://v.example/b.yaml', format: 'openapi-3.1', contentHash: HASH, fetchedAt: '2026-01-01' }],
    },
    attempts: [
      { kind: 'raml', url: 'https://v.example/c.yaml', result: 'used', note: `C service; saved verbatim as upstream-c.yaml (${HASH}).` },
      { kind: 'docs', url: 'https://v.example/docs', result: 'used', note: 'no hash here' },
      { kind: 'raml', url: 'https://v.example/d.yaml', result: 'rejected', note: `saved verbatim as upstream-d.yaml (${HASH})` },
    ],
  } as unknown as SpecSource;
  assert.deepEqual(driftTargets('x', src).map((t) => t.file), ['upstream', 'upstream-b.yaml', 'upstream-c.yaml']);
});

test('a GraphQL upstream is compared by schema, so reordered types are not drift', async () => {
  const src = { upstream: { specUrl: 'https://v.example/graphql', format: 'graphql-introspection', contentHash: HASH } } as unknown as SpecSource;
  assert.equal(driftTargets('x', src)[0].graphql, true);

  const committed = JSON.parse(readFileSync(upstreamPath('msupply'), 'utf8'));
  const target = driftTargets('msupply', { upstream: src.upstream } as SpecSource)[0];
  const realFetch = globalThis.fetch;
  let sent: any;
  const answer = (doc: unknown) => {
    globalThis.fetch = (async (_url: string, init: RequestInit) => {
      sent = { method: init.method, body: JSON.parse(String(init.body)) };
      return new Response(JSON.stringify(doc), { status: 200 });
    }) as typeof fetch;
  };
  try {
    const shuffled = structuredClone(committed);
    shuffled.data.__schema.types.reverse();
    answer(shuffled);
    assert.equal((await checkTarget(target)).verdict, 'same');
    assert.equal(sent.method, 'POST');
    assert.equal(sent.body.operationName, 'IntrospectionQuery');

    const grown = structuredClone(committed);
    const query = grown.data.__schema.types.find((t: any) => t.name === grown.data.__schema.queryType.name);
    query.fields.push({ name: 'brandNew', args: [], type: { kind: 'SCALAR', name: 'String' }, isDeprecated: false });
    answer(grown);
    const row = await checkTarget(target);
    assert.equal(row.verdict, 'changed');
    assert.match(row.detail, /\+1 -0/);

    answer({ errors: [{ message: 'introspection disabled' }] });
    assert.equal((await checkTarget(target)).verdict, 'unreachable');
  } finally {
    globalThis.fetch = realFetch;
  }
});

test('every recorded hash in the registry matches the committed file it names', () => {
  const targets = allDriftTargets();
  assert.ok(targets.length > 50, `expected the registry's upstreams, got ${targets.length}`);
  for (const t of targets) assert.equal(committedHash(t), t.expected, `${t.adaptor}/${t.file}`);
});

test('an upstream pinned to a commit is compared with the default branch', () => {
  const sha = 'b06a5e5cde3ae6f73da6755f397ddbc955c2a589';
  assert.equal(
    driftUrl(`https://raw.githubusercontent.com/o/r/${sha}/static/schema.json`),
    'https://raw.githubusercontent.com/o/r/HEAD/static/schema.json'
  );
  for (const url of ['https://raw.githubusercontent.com/o/r/main/schema.json', `https://v.example/${sha}/schema.json`]) {
    assert.equal(driftUrl(url), url);
  }
});
