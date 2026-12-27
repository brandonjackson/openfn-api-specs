import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gzipSync } from 'node:zlib';
import { contentHash } from '../src/convert.js';
import { allDriftTargets, committedHash, driftTargets, driftUrl, fetchedHash } from '../src/drift.js';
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

test('a GraphQL introspection upstream is a manual check, not a GET', () => {
  const src = { upstream: { specUrl: 'https://v.example/graphql', format: 'graphql-introspection', contentHash: HASH } } as unknown as SpecSource;
  assert.match(driftTargets('x', src)[0].manual ?? '', /introspection/);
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
