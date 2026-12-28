/**
 * `pnpm specs <command>` — maintain up-to-date API specs for every OpenFn adaptor.
 *
 * The system is a loop with an agentic "finding" step:
 *
 *   1. list      — pull the adaptor list from openfn/adaptors (cached).
 *   2. status    — which adaptors have an OpenAPI spec + data-object schemas.
 *   3. instructions <a|--missing|--all>
 *                — emit a per-adaptor work order. An AI agent executes it: find
 *                  an official OpenAPI spec online (save), find another standard
 *                  (save + convert), or do a documenting pass over the vendor
 *                  docs (generate). It writes openapi.json + source.json.
 *   4. data-objects <a|--all>
 *                — extract one standalone JSON Schema per data object (the
 *                  closure of the API's response resources) into data-schemas/.
 *   5. index <a|--all>
 *                — write endpoints.md: one line per operation, grouped by
 *                  resource. The compact view an AI assistant reads instead of
 *                  the multi-megabyte openapi.json.
 *   6. manifest  — rebuild the aggregate index/coverage report.
 *
 * See specs/adaptors/README.md for the on-disk layout.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { loadAdaptors, type AdaptorInfo } from './adaptors.js';
import { buildOpenapi, capture, contentHash, decodeSpecBytes, mergeOpenapi, parseSpec, staleUpstreams } from './convert.js';
import { createConformer, formatConformanceReport, parseExchangesJsonl } from './conform.js';
import { extractDataObjects } from './data-objects.js';
import { allDriftTargets, checkTarget } from './drift.js';
import { buildEndpointIndex, renderEndpointIndex } from './endpoints.js';
import { instructionsFor } from './instructions.js';
import { buildManifest } from './manifest.js';
import { report as buildReport, orphanDirs, type FeedbackRow } from './report.js';
import { buildStatusData, renderSite } from './site.js';
import { deriveSubset } from './subset.js';
import {
  adaptorDir,
  dataSchemasDir,
  dataSchemasIndexPath,
  endpointsPath,
  manifestPath,
  openapiPath,
  sourcePath,
  upstreamPath,
} from './paths.js';
import type { FeedbackStatus, SpecSource, SpecSupplement, SpecUpstreamPart } from './types.js';
import { readJson } from './util.js';

const today = (): string => new Date().toISOString().slice(0, 10);

function writeJson(path: string, value: unknown): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(value, null, 2) + '\n');
}

function has(path: string): boolean {
  return existsSync(path);
}

/** Resolve which adaptors a command targets from argv (names, --all, --missing). */
function selectTargets(all: AdaptorInfo[], argv: string[]): AdaptorInfo[] {
  if (argv.includes('--all')) return all;
  if (argv.includes('--missing')) return all.filter((a) => !has(openapiPath(a.name)));
  const names = argv.filter((a) => !a.startsWith('--'));
  if (names.length === 0) return [];
  const set = new Set(names);
  const chosen = all.filter((a) => set.has(a.name));
  const unknown = names.filter((n) => !all.some((a) => a.name === n));
  if (unknown.length) throw new Error(`Unknown adaptor(s): ${unknown.join(', ')}`);
  return chosen;
}

async function cmdList(argv: string[]): Promise<void> {
  const adaptors = await loadAdaptors(argv.includes('--refresh'));
  const rest = adaptors.filter((a) => a.rest).length;
  console.log(`${adaptors.length} adaptors (${rest} REST, ${adaptors.length - rest} non-REST)`);
  for (const a of adaptors) {
    console.log(`  ${a.rest ? ' ' : '·'} ${a.name}${a.note ? `  — ${a.note}` : ''}`);
  }
}

async function cmdStatus(argv: string[]): Promise<void> {
  const adaptors = await loadAdaptors();
  const rows = adaptors.map((a) => ({
    name: a.name,
    rest: a.rest,
    openapi: has(openapiPath(a.name)),
    dataSchemas: has(dataSchemasIndexPath(a.name)),
  }));

  if (argv.includes('--json')) {
    console.log(JSON.stringify(rows, null, 2));
    return;
  }

  for (const r of rows) {
    const o = r.openapi ? '✓' : '✗';
    const d = r.dataSchemas ? '✓' : '✗';
    console.log(`  openapi:${o}  data-schemas:${d}  ${r.name}`);
  }
  const withO = rows.filter((r) => r.openapi).length;
  const withD = rows.filter((r) => r.dataSchemas).length;
  console.log(`\n${'─'.repeat(50)}`);
  console.log(`  ${withO}/${rows.length} have OpenAPI, ${withD}/${rows.length} have data-schemas`);
}

async function cmdMissing(): Promise<void> {
  const adaptors = await loadAdaptors();
  const missing = adaptors.filter((a) => !has(openapiPath(a.name)));
  console.log(missing.map((a) => a.name).join('\n'));
}

async function cmdInstructions(argv: string[]): Promise<void> {
  const adaptors = await loadAdaptors();
  const targets = selectTargets(adaptors, argv);
  if (targets.length === 0) {
    throw new Error('Specify adaptor name(s), --missing, or --all.');
  }
  console.log(targets.map(instructionsFor).join('\n\n' + '═'.repeat(72) + '\n\n'));
}

async function cmdDataObjects(argv: string[]): Promise<void> {
  const adaptors = await loadAdaptors();
  const targets = argv.includes('--all')
    ? adaptors.filter((a) => has(openapiPath(a.name)))
    : selectTargets(adaptors, argv);
  if (targets.length === 0) throw new Error('Specify adaptor name(s) or --all.');
  const keepDate = argv.includes('--keep-date');

  for (const a of targets) {
    const p = openapiPath(a.name);
    if (!has(p)) {
      console.log(`  ✗ ${a.name}: no openapi.json`);
      continue;
    }
    const raw = JSON.parse(readFileSync(p, 'utf8'));
    // `--keep-date`: after an extractor change the spec is the same spec, so keep
    // the committed capture date instead of restamping every file with today's.
    const committed = keepDate && has(dataSchemasIndexPath(a.name))
      ? JSON.parse(readFileSync(dataSchemasIndexPath(a.name), 'utf8')).capturedAt
      : undefined;
    const { objects, index } = extractDataObjects(raw, a.name, committed ?? today());

    // Rewrite the folder from scratch so a shrunk object set leaves no stragglers.
    const dir = dataSchemasDir(a.name);
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir, { recursive: true });
    for (const obj of objects) writeJson(join(dir, obj.file), obj.schema);
    writeJson(dataSchemasIndexPath(a.name), index);

    const res = index.resources.length;
    console.log(`  ✓ ${a.name}: ${objects.length} data object(s) (${res} resource(s)) → data-schemas/`);
  }
}

/**
 * `index <a…|--all>` — write `endpoints.md`: the compact endpoint list an AI
 * assistant (or a human) reads to pick an operation without opening the full
 * spec. Pure function of openapi.json; `pnpm test` re-derives it and fails on
 * drift, exactly as for data-schemas.
 */
async function cmdIndex(argv: string[]): Promise<void> {
  const adaptors = await loadAdaptors();
  const targets = argv.includes('--all')
    ? adaptors.filter((a) => has(openapiPath(a.name)))
    : selectTargets(adaptors, argv);
  if (targets.length === 0) throw new Error('Specify adaptor name(s) or --all.');

  for (const a of targets) {
    const p = openapiPath(a.name);
    if (!has(p)) {
      console.log(`  ✗ ${a.name}: no openapi.json`);
      continue;
    }
    const index = buildEndpointIndex(JSON.parse(readFileSync(p, 'utf8')), a.name);
    const md = renderEndpointIndex(index);
    const target = endpointsPath(a.name);
    const before = has(target) ? readFileSync(target, 'utf8') : undefined;
    writeFileSync(target, md);
    const mark = before === undefined ? '+' : before === md ? '=' : '~';
    console.log(
      `  ${mark} ${a.name}: ${index.operations} operation(s) in ${index.groups.length} resource(s) → endpoints.md ` +
        `(${(md.length / 1024).toFixed(0)} KiB)`
    );
  }
}

/** Read the `--flag=value` form out of argv. */
function flag(argv: string[], name: string): string | undefined {
  const hit = argv.find((a) => a.startsWith(`--${name}=`));
  return hit?.slice(name.length + 3);
}

/**
 * Merge every `upstream.parts[]` file into the openapi.json `capture()` just
 * wrote. Each part must be an OpenAPI 3.x or Swagger 2.0 document (Swagger is
 * converted exactly as a primary would be), must still hash to its
 * recorded `contentHash`, and must not redefine anything the primary (or an
 * earlier part) already defines differently.
 */
/** Upstream formats a part may be in: each converts to OpenAPI 3.x before the merge. */
const PART_KINDS = new Set(['openapi', 'swagger']);

async function applyUpstreamParts(adaptor: string, dir: string, parts: SpecUpstreamPart[] | undefined): Promise<number> {
  if (!parts?.length) return 0;
  const openapi = JSON.parse(readFileSync(openapiPath(adaptor), 'utf8'));
  let added = 0;
  for (const part of parts) {
    const file = join(dir, part.file);
    if (!existsSync(file)) throw new Error(`${adaptor}: upstream part ${part.file} is recorded but not committed`);
    const text = readFileSync(file, 'utf8');
    if (contentHash(text) !== part.contentHash) {
      throw new Error(`${adaptor}: ${part.file} no longer matches its recorded contentHash (verbatim files are never edited)`);
    }
    const { doc, ext } = await parseSpec(text);
    const built = buildOpenapi(doc, adaptor, ext);
    if (!PART_KINDS.has(built.detected.kind)) throw new Error(`${adaptor}: ${part.file} is ${built.detected.format}; parts must be OpenAPI 3.x or Swagger 2.0`);
    added += mergeOpenapi(openapi, built.openapi, part.file).operations;
  }
  writeFileSync(openapiPath(adaptor), JSON.stringify(openapi, null, 2) + '\n');
  return added;
}

/**
 * Merge the agent-authored `supplement` fragment (if any) into openapi.json,
 * after the upstream and its parts. mergeOpenapi throws on any redefinition, so
 * a supplement can only add operations the upstream lacks, never override one.
 */
async function applySupplement(adaptor: string, dir: string, supplement: SpecSupplement | undefined): Promise<number> {
  if (!supplement) return 0;
  const file = join(dir, supplement.file);
  if (!existsSync(file)) throw new Error(`${adaptor}: supplement ${supplement.file} is recorded but not committed`);
  const { doc } = await parseSpec(readFileSync(file, 'utf8'));
  if (!/^3\./.test(String(doc?.openapi))) throw new Error(`${adaptor}: ${supplement.file} must be an OpenAPI 3.x document`);
  const openapi = JSON.parse(readFileSync(openapiPath(adaptor), 'utf8'));
  const { operations } = mergeOpenapi(openapi, doc, supplement.file);
  writeFileSync(openapiPath(adaptor), JSON.stringify(openapi, null, 2) + '\n');
  return operations;
}

/**
 * `convert <adaptor> --url=<specUrl>` — the capture step of the loop. Fetches an
 * upstream machine spec, commits it verbatim as `upstream.<ext>`, derives the
 * full-coverage `openapi.json`, and records the provenance (origin, format,
 * contentHash, the `used` attempt) in source.json.
 *
 * With no `--url`, it re-derives `openapi.json` from the upstream already
 * committed for that adaptor. Use that after changing a converter: the upstream
 * bytes (and so `upstream.contentHash`) have not moved, only the derivation has,
 * and nothing should be refetched to rebuild it.
 *
 * `--from=<file>` captures bytes the agent already fetched by other means, while
 * still recording `--url` as the canonical `specUrl`. Some vendors only serve
 * their spec to a logged-in client (DHIS2 and OpenMRS both publish theirs from
 * an authenticated endpoint on their own demo servers), and credentials must
 * never end up in a committed `specUrl`. The verbatim contract is unchanged: the
 * bytes on disk are written and hashed exactly as read.
 *
 * `--add-part=<specUrl> --part=<name>` captures a further vendor document for
 * the same API (`upstream-<name>.<ext>`, recorded under `upstream.parts`), for
 * vendors that split one API across several specs. A part may be OpenAPI 3.x or
 * Swagger 2.0, and may live on its own host (its paths then carry its servers). Parts are merged into
 * openapi.json on every derivation, including the no-`--url` rebuild.
 *
 * The `coverage`/`completeness` claims are NOT written here: whether a spec
 * really covers the whole vendor API is the agent's judgement to make and
 * record, not something a fetch can assert. Pass `--complete` once verified.
 */
/**
 * A `coverage: subset` adaptor with a `subsetRule` serves the rule applied to
 * the converted upstream, not the whole upstream. Run after every capture so a
 * refreshed upstream can never leave a stale (or accidentally full) subset.
 */
function applySubsetRule(name: string, source: Partial<SpecSource>): void {
  if (source.coverage !== 'subset' || !source.subsetRule) return;
  const full = JSON.parse(readFileSync(openapiPath(name), 'utf8'));
  const sub = deriveSubset(full, source.subsetRule);
  writeJson(openapiPath(name), sub.openapi);
  const schemas = Object.keys(sub.openapi.components?.schemas ?? {}).length;
  console.log(`    subset (source.json subsetRule): ${sub.paths} paths, ${sub.operations} operations, ${schemas} schemas`);
}

async function cmdConvert(argv: string[]): Promise<void> {
  const adaptors = await loadAdaptors();
  const targets = selectTargets(adaptors, argv);
  if (targets.length !== 1) throw new Error('Specify exactly one adaptor name.');
  const [adaptor] = targets;

  const dir = adaptorDir(adaptor.name);
  mkdirSync(dir, { recursive: true });

  const existing: Partial<SpecSource> = existsSync(sourcePath(adaptor.name))
    ? JSON.parse(readFileSync(sourcePath(adaptor.name), 'utf8'))
    : {};

  // No --url: rebuild from the upstream we already hold, and leave the curated
  // provenance (claims, notes, attempt trail) exactly as it is.
  // --add-part: capture one more vendor document for the same API, then
  // rebuild from the primary plus every part.
  const partUrl = flag(argv, 'add-part');
  if (partUrl) {
    const name = flag(argv, 'part');
    if (!name || !/^[a-z0-9-]+$/.test(name)) throw new Error('--add-part needs --part=<name> (lowercase, digits, dashes).');
    if (!existing.upstream) throw new Error(`${adaptor.name} has no primary upstream; capture one with --url first.`);
    const from = flag(argv, 'from');
    let text: string;
    if (from) text = decodeSpecBytes(readFileSync(from));
    else {
      const res = await fetch(partUrl, { headers: { accept: 'application/json, application/yaml, text/yaml, */*' } });
      if (!res.ok) throw new Error(`Fetch failed: ${res.status} ${res.statusText} — ${partUrl}`);
      text = decodeSpecBytes(new Uint8Array(await res.arrayBuffer()));
    }
    const { doc, ext } = await parseSpec(text);
    const detected = buildOpenapi(doc, adaptor.name, ext).detected;
    if (!PART_KINDS.has(detected.kind)) throw new Error(`${partUrl} is ${detected.format}; parts must be OpenAPI 3.x or Swagger 2.0`);
    const file = `upstream-${name}.${ext}`;
    writeFileSync(join(dir, file), text);
    const part: SpecUpstreamPart = { file, specUrl: partUrl, format: detected.format, contentHash: contentHash(text), fetchedAt: today() };
    const parts = [...(existing.upstream.parts ?? []).filter((p) => p.file !== file), part];
    const source = {
      ...existing,
      upstream: { ...existing.upstream, parts },
      attempts: [...(existing.attempts ?? []).filter((a) => a.url !== partUrl), { kind: detected.kind, url: partUrl, result: 'used' as const }],
      sources: [...new Set([...(existing.sources ?? []), partUrl])],
      lastCheckedAt: today(),
    } as SpecSource;
    writeJson(sourcePath(adaptor.name), source);
    console.log(`  + ${adaptor.name}: ${file} (${detected.format}) recorded as an upstream part; re-deriving`);
    return cmdConvert(argv.filter((a) => !/^--(add-part|part|from)=/.test(a)));
  }

  const url = flag(argv, 'url');
  if (!url) {
    const committed = upstreamPath(adaptor.name);
    if (!existsSync(committed)) {
      throw new Error(`No upstream committed for ${adaptor.name} — specify --url=<upstream spec URL>.`);
    }
    const before = readFileSync(openapiPath(adaptor.name), 'utf8');
    const rebuilt = await capture({
      adaptor: adaptor.name,
      specUrl: existing.upstream?.specUrl ?? committed,
      upstreamBase: join(dir, 'upstream'),
      openapiTarget: openapiPath(adaptor.name),
      today: today(),
      bytes: readFileSync(committed, 'utf8'),
    });
    const fromParts = await applyUpstreamParts(adaptor.name, dir, existing.upstream?.parts);
    const fromSupplement = await applySupplement(adaptor.name, dir, existing.supplement);
    applySubsetRule(adaptor.name, existing);
    const after = readFileSync(openapiPath(adaptor.name), 'utf8');
    console.log(
      `  ${before === after ? '=' : '~'} ${adaptor.name}: re-derived from ${committed.split('/').pop()}` +
        `${existing.upstream?.parts?.length ? ` + ${existing.upstream.parts.length} part(s)` : ''}` +
        `${existing.supplement ? ` + ${existing.supplement.file}` : ''} — ` +
        `${before === after ? 'unchanged' : `rebuilt (${before.length} → ${after.length} bytes)`} ` +
        `(${rebuilt.operations + fromParts + fromSupplement} operations)`
    );
    for (const w of rebuilt.warnings.slice(0, 10)) console.log(`    ! ${w}`);
    if (before !== after) console.log(`    next: pnpm specs data-objects ${adaptor.name} && pnpm specs index ${adaptor.name} && pnpm test`);
    return;
  }

  // --from: bytes fetched out of band (an authenticated endpoint, say). The URL
  // still goes on record as where the spec canonically lives.
  const from = flag(argv, 'from');
  if (from && !existsSync(from)) throw new Error(`--from file not found: ${from}`);
  const result = await capture({
    adaptor: adaptor.name,
    specUrl: url,
    upstreamBase: join(dir, 'upstream'),
    openapiTarget: openapiPath(adaptor.name),
    today: today(),
    graphql: argv.includes('--graphql') || (existing.upstream?.format === 'graphql-introspection' && existing.upstream.specUrl === url),
    ...(from ? { bytes: decodeSpecBytes(readFileSync(from)) } : {}),
  });

  // A re-capture in a different format must not leave the old file behind:
  // upstreamPath() resolves json before yaml, so a leftover would shadow it.
  const keepExt = result.upstreamPath.split('.').pop()!;
  for (const stale of staleUpstreams(join(dir, 'upstream'), keepExt)) {
    unlinkSync(stale);
    console.log(`  removed stale ${stale.split('/').pop()}`);
  }

  // Merge into any existing provenance rather than clobbering hand-written
  // notes and the attempt trail that got us here.
  const attempts = (existing.attempts ?? []).filter((a) => a.url !== url);
  attempts.push({ kind: result.detected.kind, url, result: 'used' });

  const source: SpecSource = {
    ...existing,
    adaptor: adaptor.name,
    npm: adaptor.npm,
    origin: result.detected.origin,
    upstreamFormat: result.detected.format,
    upstream: existing.upstream?.parts?.length ? { ...result.upstream, parts: existing.upstream.parts } : result.upstream,
    attempts,
    sources: [...new Set([url, ...(existing.sources ?? [])])],
    capturedAt: today(),
    lastCheckedAt: today(),
  };
  if (argv.includes('--complete')) {
    source.coverage = 'full';
    source.completeness = 'complete';
  }
  const note = flag(argv, 'note');
  if (note) source.notes = note;
  writeJson(sourcePath(adaptor.name), source);
  const fromParts = await applyUpstreamParts(adaptor.name, dir, source.upstream?.parts);
  if (fromParts) console.log(`  + merged ${fromParts} operation(s) from ${source.upstream!.parts!.length} upstream part(s)`);
  const fromSupplement = await applySupplement(adaptor.name, dir, source.supplement);
  if (fromSupplement) console.log(`  + merged ${fromSupplement} agent-authored operation(s) from ${source.supplement!.file}`);
  applySubsetRule(adaptor.name, source);

  const schemas = Object.keys(result.openapi.components?.schemas ?? {}).length;
  console.log(
    `  ✓ ${adaptor.name}: ${result.detected.format} → ${result.openapi.openapi} ` +
      `(${result.operations} operations, ${schemas} schemas)`
  );
  console.log(`    upstream: ${result.upstreamPath.split('/').pop()} (${(result.bytes / 1024).toFixed(0)} KiB, ${result.contentHash.slice(0, 19)}…)`);
  for (const w of result.warnings.slice(0, 10)) console.log(`    ! ${w}`);
  if (result.warnings.length > 10) console.log(`    ! …and ${result.warnings.length - 10} more warning(s)`);
  console.log(`    next: pnpm specs data-objects ${adaptor.name} && pnpm specs index ${adaptor.name} && pnpm test`);
}

async function cmdReport(argv: string[]): Promise<void> {
  const adaptors = await loadAdaptors(argv.includes('--refresh'));
  const staleArg = argv.find((a) => a.startsWith('--stale='));
  const staleAfterDays = staleArg ? parseInt(staleArg.slice('--stale='.length), 10) : 90;
  const rows = buildReport(adaptors, new Date(), staleAfterDays);

  if (argv.includes('--json')) {
    console.log(JSON.stringify({ staleAfterDays, rows, orphans: orphanDirs(adaptors) }, null, 2));
    return;
  }

  const counts: Record<FeedbackStatus, FeedbackRow[]> = {
    wrong: [], 'at-risk': [], missing: [], new: [], incomplete: [], stale: [], ok: [],
  };
  for (const r of rows) counts[r.status].push(r);

  const ICON: Record<FeedbackStatus, string> = {
    ok: '✓', new: '+', missing: '?', stale: '~', incomplete: '◐', 'at-risk': '!', wrong: '✗',
  };
  // Show everything that isn't ok, grouped; ok is just a tally.
  for (const status of ['wrong', 'at-risk', 'missing', 'new', 'incomplete', 'stale'] as FeedbackStatus[]) {
    for (const r of counts[status]) console.log(`  ${ICON[status]} ${status.padEnd(10)} ${r.adaptor.padEnd(20)} ${r.reason}`);
  }
  const orphans = orphanDirs(adaptors);
  for (const name of orphans) console.log(`  ✗ orphan     ${name.padEnd(20)} directory not in adaptor list`);

  console.log(`\n${'─'.repeat(60)}`);
  const summary = (['ok', 'incomplete', 'stale', 'missing', 'new', 'at-risk', 'wrong'] as FeedbackStatus[])
    .map((s) => `${s}:${counts[s].length}`)
    .join('  ');
  console.log(`  ${summary}${orphans.length ? `  orphan:${orphans.length}` : ''}   (stale > ${staleAfterDays}d)`);
}

/** `drift [<a>]`: re-fetch each committed upstream and compare hashes. Never writes. */
async function cmdDrift(argv: string[]): Promise<void> {
  const only = argv.find((a) => !a.startsWith('--'));
  const targets = allDriftTargets(only);
  if (only && !targets.length) throw new Error(`${only}: no re-fetchable upstream recorded in source.json`);
  const rows = await Promise.all(targets.map((t) => checkTarget(t)));
  if (argv.includes('--json')) {
    console.log(JSON.stringify(rows, null, 2));
    return;
  }
  const ICON = { same: '✓', changed: '!', unreachable: '?' } as const;
  for (const r of rows) {
    if (r.verdict === 'same') continue;
    console.log(`  ${ICON[r.verdict]} ${r.verdict.padEnd(11)} ${r.adaptor.padEnd(18)} ${r.file.padEnd(34)} ${r.detail}`);
  }
  const tally = (v: string) => rows.filter((r) => r.verdict === v).length;
  console.log(`\n${'─'.repeat(60)}`);
  console.log(`  same:${tally('same')}  changed:${tally('changed')}  unreachable:${tally('unreachable')}`);
}

async function cmdSite(argv: string[]): Promise<void> {
  const adaptors = await loadAdaptors(argv.includes('--refresh'));
  const staleArg = argv.find((a) => a.startsWith('--stale='));
  const staleAfterDays = staleArg ? parseInt(staleArg.slice('--stale='.length), 10) : 90;
  const outArg = argv.find((a) => a.startsWith('--out='));
  const outDir = outArg ? outArg.slice('--out='.length) : join(process.cwd(), 'site');

  const data = buildStatusData(adaptors, new Date(), staleAfterDays);
  const html = renderSite(data);

  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), html);
  // .nojekyll keeps GitHub Pages from running the static files through Jekyll.
  writeFileSync(join(outDir, '.nojekyll'), '');

  const { byStatus } = data.totals;
  console.log(`site → ${join(outDir, 'index.html')}`);
  console.log(
    `  ${data.totals.adaptors} adaptors — ` +
      `ok:${byStatus.ok} incomplete:${byStatus.incomplete} stale:${byStatus.stale} ` +
      `missing:${byStatus.missing} new:${byStatus.new} at-risk:${byStatus['at-risk']} wrong:${byStatus.wrong}`
  );
}

async function cmdManifest(): Promise<void> {
  const adaptors = await loadAdaptors();
  const manifest = buildManifest(adaptors);
  writeJson(manifestPath(), manifest);
  const { withOpenapi, withDataSchemas, dataObjects, adaptors: n } = manifest.totals;
  console.log(
    `manifest.json: ${n} adaptors, ${withOpenapi} with OpenAPI, ${withDataSchemas} with data-schemas ` +
      `(${dataObjects} data objects total)`
  );
  console.log(`  by origin: ${JSON.stringify(manifest.totals.byOrigin)}`);
}

const USAGE = `Usage: pnpm specs <command>

  list [--refresh]              List adaptors from openfn/adaptors (cached).
  status [--json]               Coverage: which adaptors have openapi + data-schemas.
  report [--json] [--refresh] [--stale=<days>]
                                Feedback buckets (ok/incomplete/stale/missing/new/wrong).
  drift [<a>] [--json]          Re-fetch every committed upstream and compare its sha256 with
                                the recorded hash (same / changed / unreachable).
                                Read-only; \`changed\` means the bytes moved, see AGENTS.md.
  missing                       Print adaptors with no OpenAPI spec (newline-separated).
  instructions <a…|--missing|--all>
                                Emit agentic work order(s) for finding/generating specs.
  convert <a> [--url=<specUrl>] [--graphql] [--from=<file>] [--complete] [--note=<text>]
  convert <a> --add-part=<specUrl> --part=<name> [--from=<file>]
                                Capture an upstream machine spec (OpenAPI 3.x / Swagger 2.0 /
                                Google Discovery): commit it verbatim as upstream.<ext>, derive
                                openapi.json, record provenance + contentHash. With no --url,
                                re-derive openapi.json from the committed upstream. --from reads
                                the bytes from a local file (for specs behind a login) while
                                still recording --url as the canonical spec URL. A
                                coverage:subset adaptor with a subsetRule in source.json
                                serves that rule applied to the upstream (src/subset.ts).
  data-objects <a…|--all>       Extract standalone data-object schemas into data-schemas/.
                                --keep-date keeps the committed capture date (after an extractor change).
  index <a…|--all>              Write endpoints.md: one line per operation, grouped by resource.
  manifest                      Rebuild specs/adaptors/manifest.json.
  site [--out=<dir>] [--stale=<days>] [--refresh]
                                Build the static status dashboard (index.html) for GitHub Pages.
  conform <a> --exchanges=<file.jsonl> [--prefix=<path>]… [--strict-additional]
              [--no-requests] [--ignore-format=<name>]… [--json]
                                Check recorded HTTP exchanges (one JSON object per line:
                                method, path, status, requestBody?, responseBody?,
                                contentType?) against the adaptor's openapi.json. Prints
                                violations grouped by operation plus spec-operation coverage;
                                exits 1 on any violation unless --json.
`;

/** `conform <a> --exchanges=<file>`: validate recorded traffic against an adaptor's spec. */
function cmdConform(argv: string[]): void {
  const names = argv.filter((a) => !a.startsWith('--'));
  if (names.length !== 1) throw new Error('conform: expected exactly one adaptor name');
  const [name] = names;
  const flag = (k: string): string[] =>
    argv.filter((a) => a.startsWith(`--${k}=`)).map((a) => a.slice(k.length + 3));
  const [file] = flag('exchanges');
  if (!file) throw new Error('conform: --exchanges=<file.jsonl> is required');
  const spec = readJson<any>(openapiPath(name));
  if (!spec) throw new Error(`conform: no openapi.json for '${name}'`);
  const exchanges = parseExchangesJsonl(readFileSync(file, 'utf8'));
  const conformer = createConformer(spec, {
    serverPrefixes: flag('prefix'),
    strictAdditional: argv.includes('--strict-additional'),
    checkRequests: !argv.includes('--no-requests'),
    ignoreFormats: flag('ignore-format'),
  });
  const violations = conformer.checkAll(exchanges);
  const coverage = conformer.coverage();
  if (argv.includes('--json')) {
    console.log(JSON.stringify({ adaptor: name, violations, coverage }, null, 2));
    return;
  }
  console.log(formatConformanceReport(violations, coverage));
  if (violations.length) process.exitCode = 1;
}

async function main(): Promise<void> {
  const [cmd, ...argv] = process.argv.slice(2);
  switch (cmd) {
    case 'list':
      return cmdList(argv);
    case 'status':
      return cmdStatus(argv);
    case 'report':
      return cmdReport(argv);
    case 'drift':
      return cmdDrift(argv);
    case 'missing':
      return cmdMissing();
    case 'instructions':
      return cmdInstructions(argv);
    case 'convert':
      return cmdConvert(argv);
    case 'data-objects':
      return cmdDataObjects(argv);
    case 'index':
      return cmdIndex(argv);
    case 'manifest':
      return cmdManifest();
    case 'site':
      return cmdSite(argv);
    case 'conform':
      return cmdConform(argv);
    case undefined:
    case '--help':
    case '-h':
      console.log(USAGE);
      return;
    default:
      throw new Error(`Unknown command: ${cmd}\n\n${USAGE}`);
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
