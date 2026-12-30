import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { createConformer } from '../../src/conform.js';
import { openapiPath, registryRoot } from '../../src/paths.js';

/** How many `conform-specs-<n>.test.ts` files share the work. Node runs test files in parallel. */
const SHARDS = 4;

/**
 * Compile every response schema of every committed spec, for shard `n` (1-based).
 * Specs are dealt out largest first, so each shard gets a similar load; the
 * shards together always cover the whole registry.
 */
export function compileSpecs(n: number): void {
  const names = readdirSync(registryRoot())
    .filter((name) => existsSync(openapiPath(name)))
    .map((name) => ({ name, size: statSync(openapiPath(name)).size }))
    .sort((a, b) => b.size - a.size || a.name.localeCompare(b.name))
    .filter((_, i) => i % SHARDS === n - 1)
    .map((x) => x.name);

  test(`every committed spec compiles its response schemas without error (shard ${n} of ${SHARDS})`, () => {
    // A schema-error on any operation means the spec has a $ref or keyword Ajv
    // cannot take, which pnpm test's dangling-ref check should already prevent.
    const failures: string[] = [];
    for (const name of names) {
      const c = createConformer(JSON.parse(readFileSync(openapiPath(name), 'utf8')));
      for (const key of c.operations()) {
        const [method, path] = key.split(' ');
        // A probe with an empty object body: only schema-error kinds are interesting here.
        const v = c.check({ method, path: path.replace(/\{[^}]+\}/g, 'x'), status: 200, responseBody: {} });
        for (const x of v) if (x.kind === 'schema-error') failures.push(`${name}: ${x.message}`);
      }
    }
    assert.ok(names.length > 0);
    assert.deepEqual(failures, []);
  });
}
