/**
 * Convert a **GraphQL introspection** result (a server's own machine
 * description of its schema) into an OpenAPI 3.0.3 document.
 *
 * Every GraphQL request is the same `POST /graphql`, so the root fields are what
 * an operation is here. OpenAPI allows one operation per method per path, so
 * each root field gets a `/graphql#<field>` path variant with its own
 * operationId and response envelope; at runtime all of them are the same POST.
 *
 *  - Every root field of the query and mutation types becomes one operation, and
 *    a mutation that shares its name with a query gets a `Mutation` suffix.
 *    Subscriptions run over another transport and are not operations.
 *  - Every named type becomes a component schema (root types included); scalars
 *    are inlined. Interfaces keep their own fields only.
 *  - Hard-wrapped descriptions are joined onto one line.
 *  - Output fields are never `required`: a response carries only what the
 *    caller's selection set asked for.
 *
 * What introspection can't say (title, servers, auth, which resource a root
 * field belongs to) comes from the adaptor's committed `graphql.json`.
 */

export interface GraphqlConfig {
  info: Record<string, unknown>;
  servers: unknown[];
  security?: unknown[];
  securitySchemes?: Record<string, unknown>;
  /** The plain `/graphql` operation's description. */
  description: string;
  /** Root field name (as in the path variant) -> resource tag. */
  tags: Record<string, string>;
}

interface TypeRef {
  kind: string;
  name: string | null;
  ofType?: TypeRef | null;
}
interface InputValue {
  name: string;
  description?: string | null;
  type: TypeRef;
  defaultValue?: string | null;
}
interface Field {
  name: string;
  description?: string | null;
  args: InputValue[];
  type: TypeRef;
  isDeprecated?: boolean;
}
interface NamedType {
  kind: string;
  name: string;
  description?: string | null;
  fields?: Field[] | null;
  inputFields?: InputValue[] | null;
  enumValues?: { name: string }[] | null;
  possibleTypes?: TypeRef[] | null;
}
export interface IntrospectionSchema {
  queryType: { name: string };
  mutationType?: { name: string } | null;
  subscriptionType?: { name: string } | null;
  types: NamedType[];
}

export interface GraphqlConvertResult {
  openapi: any;
  warnings: string[];
}

const TYPE_REF = 'kind name ofType { '.repeat(7) + 'kind name' + ' }'.repeat(7);

/** The query graphql-js's getIntrospectionQuery() sends, with no options. */
export const INTROSPECTION_QUERY = `query IntrospectionQuery {
  __schema {
    queryType { name }
    mutationType { name }
    subscriptionType { name }
    types { ...FullType }
    directives { name description locations args { ...InputValue } }
  }
}
fragment FullType on __Type {
  kind name description
  fields(includeDeprecated: true) {
    name description args { ...InputValue } type { ...TypeRef } isDeprecated deprecationReason
  }
  inputFields { ...InputValue }
  interfaces { ...TypeRef }
  enumValues(includeDeprecated: true) { name description isDeprecated deprecationReason }
  possibleTypes { ...TypeRef }
}
fragment InputValue on __InputValue { name description type { ...TypeRef } defaultValue }
fragment TypeRef on __Type { ${TYPE_REF} }`;

/** The `__schema` of an introspection response, or undefined when it isn't one. */
export function introspectionSchema(doc: any): IntrospectionSchema | undefined {
  const s = doc?.data?.__schema ?? doc?.__schema;
  return s && Array.isArray(s.types) && s.queryType?.name ? s : undefined;
}

/** POST the introspection query and return the response body as sent. */
export async function fetchIntrospection(url: string, timeoutMs = 120_000): Promise<string> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ query: INTROSPECTION_QUERY, operationName: 'IntrospectionQuery' }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const text = await res.text();
  let doc: any;
  try {
    doc = JSON.parse(text);
  } catch {
    throw new Error('did not answer JSON');
  }
  if (!introspectionSchema(doc)) throw new Error('answered no introspection result (introspection may be off)');
  return text;
}

const typeText = (t: TypeRef): string =>
  t.kind === 'NON_NULL' ? `${typeText(t.ofType!)}!` : t.kind === 'LIST' ? `[${typeText(t.ofType!)}]` : t.name!;

/**
 * One line per thing a schema declares, so two introspection results can be
 * compared by meaning: the response's bytes move with key order and with the
 * exact query sent.
 */
export function schemaFacts(schema: IntrospectionSchema): Set<string> {
  const out = new Set<string>();
  const note = (s: string, d?: string | null) => out.add(d ? `${s} # ${d}` : s);
  for (const t of schema.types) {
    if (t.name.startsWith('__')) continue;
    note(`${t.kind} ${t.name}`, t.description);
    for (const f of t.fields ?? []) {
      note(`${t.name}.${f.name}: ${typeText(f.type)}${f.isDeprecated ? ' (deprecated)' : ''}`, f.description);
      for (const a of f.args) note(`${t.name}.${f.name}(${a.name}: ${typeText(a.type)}${a.defaultValue ? ` = ${a.defaultValue}` : ''})`, a.description);
    }
    for (const f of t.inputFields ?? []) note(`${t.name}.${f.name}: ${typeText(f.type)}${f.defaultValue ? ` = ${f.defaultValue}` : ''}`, f.description);
    for (const v of t.enumValues ?? []) note(`${t.name}.${v.name}`);
    if (t.kind === 'UNION') for (const p of t.possibleTypes ?? []) note(`${t.name} | ${p.name}`);
  }
  return out;
}

const SCALARS: Record<string, any> = {
  String: { type: 'string' },
  ID: { type: 'string' },
  Boolean: { type: 'boolean' },
  Int: { type: 'integer', format: 'int32' },
  Float: { type: 'number', format: 'double' },
  DateTime: { type: 'string', format: 'date-time' },
  NaiveDateTime: { type: 'string', format: 'date-time' },
  NaiveDate: { type: 'string', format: 'date' },
  JSON: { description: 'Arbitrary JSON value.' },
  JSONObject: { type: 'object', additionalProperties: true },
};

/** Descriptions arrive hard-wrapped; join them onto one line. */
const oneLine = (d?: string | null) => d?.replace(/\s+/g, ' ').trim() || undefined;

const ref = (name: string) => ({ $ref: `#/components/schemas/${name}` });
const pascal = (s: string) => s[0].toUpperCase() + s.slice(1);

export function graphqlToOpenApi(doc: any, adaptorName: string, config: GraphqlConfig): GraphqlConvertResult {
  const schema = introspectionSchema(doc);
  if (!schema) throw new Error('Not a GraphQL introspection result.');
  const warnings: string[] = [];
  const unknownScalars = new Set<string>();

  const typeSchema = (t: TypeRef, nullable = true): any => {
    if (t.kind === 'NON_NULL') return typeSchema(t.ofType!, false);
    let out: any;
    if (t.kind === 'LIST') out = { type: 'array', items: typeSchema(t.ofType!, false) };
    else if (t.kind === 'SCALAR') {
      if (!SCALARS[t.name!]) unknownScalars.add(t.name!);
      out = { ...(SCALARS[t.name!] ?? {}) };
      // An untyped schema already admits null.
      if (!out.type) return out;
    } else out = ref(t.name!);
    return nullable ? { ...out, nullable: true } : out;
  };

  const property = (f: { type: TypeRef; description?: string | null; isDeprecated?: boolean }): any => {
    const out = typeSchema(f.type);
    if (f.isDeprecated) out.deprecated = true;
    const text = oneLine(f.description);
    if (text) out.description = text;
    return out;
  };

  const schemas: Record<string, any> = {};
  for (const t of [...schema.types].sort((a, b) => (a.name < b.name ? -1 : 1))) {
    if (t.name.startsWith('__') || t.kind === 'SCALAR') continue;
    let out: any;
    if (t.kind === 'ENUM') out = { type: 'string', enum: (t.enumValues ?? []).map((v) => v.name) };
    else if (t.kind === 'UNION') {
      out = {
        oneOf: (t.possibleTypes ?? []).map((p) => ref(p.name!)),
        description: [oneLine(t.description), 'GraphQL union; the `__typename` field identifies the member returned.'].filter(Boolean).join(' '),
      };
    } else if (t.kind === 'INPUT_OBJECT') {
      out = { type: 'object', properties: Object.fromEntries((t.inputFields ?? []).map((f) => [f.name, property(f)])) };
      const required = (t.inputFields ?? []).filter((f) => f.type.kind === 'NON_NULL' && f.defaultValue == null).map((f) => f.name);
      if (required.length) out.required = required;
    } else {
      out = {
        type: 'object',
        properties: {
          __typename: { type: 'string', description: 'GraphQL type name of this object.' },
          ...Object.fromEntries((t.fields ?? []).map((f) => [f.name, property(f)])),
        },
      };
    }
    const text = oneLine(t.description);
    if (text && t.kind !== 'UNION') out.description = text;
    schemas[t.name] = out;
  }

  schemas.GraphQLRequest = {
    type: 'object',
    description: 'A GraphQL request body.',
    required: ['query'],
    properties: {
      query: { type: 'string', description: 'The GraphQL query or mutation document.' },
      operationName: { type: 'string', nullable: true, description: 'Name of the operation to run when the document defines several.' },
      variables: { type: 'object', nullable: true, additionalProperties: true, description: 'Variable values for the document.' },
    },
  };
  schemas.GraphQLError = {
    type: 'object',
    description: 'One entry of the GraphQL `errors` array.',
    properties: {
      message: { type: 'string' },
      path: { type: 'array', items: {}, nullable: true },
      locations: { type: 'array', nullable: true, items: { type: 'object', properties: { line: { type: 'integer' }, column: { type: 'integer' } } } },
      extensions: { type: 'object', additionalProperties: true, nullable: true },
    },
  };
  schemas.GraphQLResponse = {
    type: 'object',
    description: 'Generic GraphQL response envelope: `data` plus any `errors`.',
    properties: {
      data: { type: 'object', additionalProperties: true, nullable: true },
      errors: { type: 'array', items: ref('GraphQLError') },
    },
  };

  const requestBody = { required: true, content: { 'application/json': { schema: ref('GraphQLRequest') } } };
  const paths: Record<string, any> = {
    '/graphql': {
      post: {
        operationId: 'graphqlRequest',
        tags: ['graphql'],
        summary: 'Execute an arbitrary GraphQL query or mutation',
        description: config.description,
        requestBody,
        responses: {
          200: {
            description: 'GraphQL response. HTTP 200 is returned even for GraphQL-level errors.',
            content: { 'application/json': { schema: ref('GraphQLResponse') } },
          },
        },
      },
    },
  };

  const untagged: string[] = [];
  const rootFields = (name?: string | null) => schema.types.find((t) => t.name === name)?.fields ?? [];
  const roots = [
    { kind: 'query', fields: rootFields(schema.queryType.name) },
    { kind: 'mutation', fields: rootFields(schema.mutationType?.name) },
  ];
  for (const { kind, fields } of roots) {
    for (const f of fields) {
      const id = paths[`/graphql#${f.name}`] ? `${f.name}Mutation` : f.name;
      const envelope = `${pascal(id)}Envelope`;
      if (schemas[envelope]) throw new Error(`schema name clash: ${envelope}`);
      schemas[envelope] = {
        type: 'object',
        description: `HTTP response envelope for the \`${f.name}\` GraphQL ${kind}.`,
        properties: {
          data: { type: 'object', nullable: true, properties: { [f.name]: typeSchema(f.type) } },
          errors: { type: 'array', items: ref('GraphQLError') },
        },
      };
      const tag = config.tags[id];
      if (!tag) untagged.push(id);
      const text = oneLine(f.description);
      const args = f.args.length ? `(${f.args.map((a) => a.name).join(', ')})` : '';
      paths[`/graphql#${id}`] = {
        post: {
          operationId: id,
          tags: [tag ?? 'graphql'],
          summary: text ? summaryOf(text) : `GraphQL ${kind} \`${f.name}\``,
          description:
            `GraphQL ${kind} \`${f.name}\`${args}. Send it as \`{ query, variables }\` to POST {baseUrl}/graphql; ` +
            `the selection set determines which fields of the payload come back.${text ? ` ${text}` : ''}`,
          requestBody,
          responses: {
            200: {
              description: `\`${f.name}\` payload under \`data\`, plus any GraphQL \`errors\`.`,
              content: { 'application/json': { schema: ref(envelope) } },
            },
          },
          ...(f.isDeprecated ? { deprecated: true } : {}),
        },
      };
    }
  }

  if (unknownScalars.size) warnings.push(`custom scalar(s) with no mapping, left untyped: ${[...unknownScalars].join(', ')}`);
  if (untagged.length) warnings.push(`${untagged.length} root field(s) with no tag in graphql.json, filed under \`graphql\`: ${untagged.join(', ')}`);

  const tags = [...new Set(Object.values(paths).map((p: any) => p.post.tags[0] as string))].sort();
  return {
    openapi: {
      openapi: '3.0.3',
      info: { ...config.info, 'x-openfn-adaptor': adaptorName },
      servers: config.servers,
      ...(config.security ? { security: config.security } : {}),
      tags: tags.map((name) => ({ name })),
      paths,
      components: { ...(config.securitySchemes ? { securitySchemes: config.securitySchemes } : {}), schemas },
    },
    warnings,
  };
}

/** The first sentence of a (one-line) description, at most 120 characters. */
function summaryOf(text: string): string {
  return text.split('. ')[0].slice(0, 120).trim();
}

/**
 * The first root field a GraphQL request body runs, and whether it is a
 * mutation; undefined for a body that is not a GraphQL request. With several
 * operations in the document, `operationName` picks one, as on a server.
 */
export function graphqlRootField(body: unknown): { field: string; mutation: boolean } | undefined {
  const { query, operationName } = (body ?? {}) as { query?: unknown; operationName?: unknown };
  if (typeof query !== 'string' || !/^\s*(?:#|\{|(?:query|mutation|subscription|fragment)\b)/.test(query)) return undefined;
  const tokens = query.match(/"""[\s\S]*?"""|"(?:\\.|[^"\\])*"|#[^\n]*|\.\.\.|[_A-Za-z]\w*|[^\s,\w]/g)?.filter((t) => t[0] !== '#') ?? [];
  let depth = 0;
  let kind = 'query';
  let name: string | undefined;
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (depth === 0 && /^(?:query|mutation|subscription|fragment)$/.test(t)) {
      kind = t;
      name = /^\w/.test(tokens[i + 1] ?? '') ? tokens[++i] : undefined;
    } else if (t === '{' && depth === 0 && kind !== 'fragment' && kind !== 'subscription' && (typeof operationName !== 'string' || !operationName || name === operationName)) {
      const field = tokens[i + 2] === ':' ? tokens[i + 3] : tokens[i + 1];
      return /^[_A-Za-z]/.test(field ?? '') ? { field, mutation: kind === 'mutation' } : undefined;
    } else if (t === '{' || t === '(') depth++;
    else if (t === '}' || t === ')') {
      depth--;
      if (depth === 0 && t === '}') {
        kind = 'query';
        name = undefined;
      }
    }
  }
  return undefined;
}
