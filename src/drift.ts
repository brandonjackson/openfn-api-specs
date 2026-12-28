import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { contentHash, decodeSpecBytes } from './convert.js';
import { fetchIntrospection, introspectionSchema, schemaFacts } from './graphql.js';
import { adaptorDir, registryRoot, sourcePath } from './paths.js';
import type { SpecSource } from './types.js';
import { readJsonSafe as readJson } from './util.js';

/**
 * The drift check of the maintenance loop (AGENTS.md step 2): re-fetch every
 * committed upstream and compare its sha256 with the hash recorded at capture.
 * It only reads; re-capturing is `pnpm specs convert`. A `changed` verdict
 * says the bytes moved, not that the API did: AGENTS.md lists the upstreams
 * whose bytes move on every fetch.
 */

export type DriftVerdict = 'same' | 'changed' | 'unreachable';

export interface DriftTarget {
  adaptor: string;
  /** `upstream` for the primary document, else the part's file name. */
  file: string;
  url: string;
  /** `sha256:<hex>` recorded at capture; absent when it can't be re-fetched with a plain GET. */
  expected?: string;
  /** A GraphQL endpoint: re-run the introspection query and compare the schemas, not the bytes. */
  graphql?: boolean;
}

export interface DriftRow extends DriftTarget {
  verdict: DriftVerdict;
  detail: string;
}

/** Hash of fetched bytes the way `convert` hashes them (a gzip body is gunzipped first). */
export function fetchedHash(bytes: Uint8Array): string {
  return contentHash(decodeSpecBytes(bytes));
}

/**
 * Multi-file upstreams with no single `contentHash` (openlmis' RAMLs, mtn-momo's
 * APIM documents) record each file's hash in its attempt note, in this form.
 */
const NOTE_HASH = /saved verbatim as (upstream[\w.-]*\.[a-z]+) \((sha256:[0-9a-f]{64})\)/;

/** Every upstream document one adaptor's source.json says can be re-fetched. */
export function driftTargets(adaptor: string, src: SpecSource): DriftTarget[] {
  const out: DriftTarget[] = [];
  const up = src.upstream as
    | { specUrl?: string; format?: string; contentHash?: string; parts?: { file: string; specUrl: string; contentHash: string }[] }
    | undefined;
  if (up?.specUrl && up.contentHash) {
    out.push({ adaptor, file: 'upstream', url: up.specUrl, expected: up.contentHash, ...(up.format === 'graphql-introspection' ? { graphql: true } : {}) });
  }
  for (const part of up?.parts ?? []) {
    out.push({ adaptor, file: part.file, url: part.specUrl, expected: part.contentHash });
  }
  for (const attempt of (src.attempts ?? []) as { url?: string; result?: string; note?: string }[]) {
    const m = attempt.result === 'used' && attempt.url ? NOTE_HASH.exec(attempt.note ?? '') : null;
    if (m && !out.some((t) => t.file === m[1])) out.push({ adaptor, file: m[1], url: attempt.url!, expected: m[2] });
  }
  return out;
}

const PINNED_RAW = /^(https:\/\/raw\.githubusercontent\.com\/[^/]+\/[^/]+\/)[0-9a-f]{40}(\/.+)$/;

/**
 * What to fetch to see whether a target moved. A raw GitHub URL pinned to a
 * commit can never change, so the check would always say `same`; compare with
 * the default branch instead.
 */
export function driftUrl(url: string): string {
  return url.replace(PINNED_RAW, '$1HEAD$2');
}

export function allDriftTargets(only?: string): DriftTarget[] {
  const out: DriftTarget[] = [];
  for (const name of readdirSync(registryRoot()).sort()) {
    if (only && name !== only) continue;
    if (!existsSync(sourcePath(name))) continue;
    const src = readJson<SpecSource>(sourcePath(name));
    if (src) out.push(...driftTargets(name, src));
  }
  return out;
}

export async function checkTarget(target: DriftTarget, timeoutMs = 120_000): Promise<DriftRow> {
  try {
    if (target.graphql) return await checkGraphql(target, timeoutMs);
    const res = await fetch(driftUrl(target.url), {
      headers: { accept: 'application/json, application/yaml, text/yaml, */*' },
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) return { ...target, verdict: 'unreachable', detail: `HTTP ${res.status}` };
    const bytes = new Uint8Array(await res.arrayBuffer());
    // A login page or an error document is not a changed spec.
    const head = Buffer.from(bytes.slice(0, 200)).toString('utf8').trimStart().toLowerCase();
    if (head.startsWith('<!doctype html') || head.startsWith('<html')) {
      return { ...target, verdict: 'unreachable', detail: `answered an HTML page (${res.url})` };
    }
    const got = fetchedHash(bytes);
    if (got === target.expected) return { ...target, verdict: 'same', detail: '' };
    // A committed upstream that itself no longer matches its recorded hash is `pnpm test`'s to report.
    return { ...target, verdict: 'changed', detail: `${target.expected?.slice(0, 19)}… → ${got}` };
  } catch (err) {
    return { ...target, verdict: 'unreachable', detail: (err as Error).message };
  }
}

async function checkGraphql(target: DriftTarget, timeoutMs: number): Promise<DriftRow> {
  const committed = committedPath(target);
  if (!committed) return { ...target, verdict: 'changed', detail: 'no committed upstream' };
  const facts = (text: string) => schemaFacts(introspectionSchema(JSON.parse(text))!);
  const was = facts(readFileSync(committed, 'utf8'));
  const now = facts(await fetchIntrospection(target.url, timeoutMs));
  const added = [...now].filter((f) => !was.has(f)).length;
  const removed = [...was].filter((f) => !now.has(f)).length;
  if (!added && !removed) return { ...target, verdict: 'same', detail: '' };
  return { ...target, verdict: 'changed', detail: `schema: +${added} -${removed} declarations` };
}

/** The committed bytes of a target, for a caller that wants to diff. */
export function committedPath(target: DriftTarget): string | undefined {
  const dir = adaptorDir(target.adaptor);
  if (target.file !== 'upstream') return join(dir, target.file);
  return ['upstream.json', 'upstream.yaml', 'upstream.yml'].map((f) => join(dir, f)).find((p) => existsSync(p));
}

export function committedHash(target: DriftTarget): string | undefined {
  const p = committedPath(target);
  return p && existsSync(p) ? contentHash(readFileSync(p, 'utf8')) : undefined;
}
