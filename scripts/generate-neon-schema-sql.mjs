import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SCHEMA_PATH = path.join(ROOT, 'dataconnect/schema/schema.gql');
const OUTPUT_PATH = path.join(ROOT, 'server/neon-api/migrations/001_initial_schema.sql');

const schema = fs.readFileSync(SCHEMA_PATH, 'utf8');

function snake(value) {
  return value.replace(/[A-Z]/g, (match) => `_${match.toLowerCase()}`).replace(/^_/, '');
}

function q(value) {
  return `"${String(value).replace(/"/g, '""')}"`;
}

function sqlString(value) {
  return `'${String(value).replace(/'/g, "''")}'`;
}

function directiveArg(text, name) {
  const match = text.match(new RegExp(`${name}:\\s*"([^"]+)"`));
  return match?.[1] ?? null;
}

function directiveFields(text) {
  const match = text.match(/fields:\s*\[([^\]]*)\]/);
  if (!match) return [];
  return [...match[1].matchAll(/"([^"]+)"/g)].map((field) => field[1]);
}

function parseDirectives(header) {
  return [...header.matchAll(/@(unique|index)\(([^)]*)\)/g)].map((match) => ({
    kind: match[1],
    args: match[2],
    fields: directiveFields(match[2]),
    indexName: directiveArg(match[2], 'indexName'),
  }));
}

function splitTypeBlocks(text) {
  const blocks = [];
  const regex = /type\s+(\w+)\s+([\s\S]*?)\{([\s\S]*?)\n\}/g;
  let match;
  while ((match = regex.exec(text))) {
    const [, typeName, header, body] = match;
    const tableName = directiveArg(header, 'name');
    if (!tableName) continue;
    blocks.push({typeName, tableName, header, body});
  }
  return blocks;
}

function parseField(line) {
  const clean = line.trim();
  if (!clean || clean.startsWith('#')) return null;
  const match = clean.match(/^(\w+):\s*([\w\[\]!]+)(.*)$/);
  if (!match) return null;
  const [, fieldName, rawType, attrs] = match;
  return {
    fieldName,
    rawType,
    attrs,
    required: rawType.endsWith('!'),
    baseType: rawType.replace(/[!\[\]]/g, ''),
  };
}

function colName(field) {
  return directiveArg(field.attrs, 'name') ?? snake(field.fieldName);
}

function dataType(field) {
  const override = directiveArg(field.attrs, 'dataType');
  if (override) return override;
  switch (field.baseType) {
    case 'UUID':
      return 'uuid';
    case 'String':
      return 'text';
    case 'Timestamp':
      return 'timestamptz';
    case 'Date':
      return 'date';
    case 'Int':
      return 'integer';
    case 'Float':
      return 'double precision';
    case 'Boolean':
      return 'boolean';
    default:
      return null;
  }
}

function defaultSql(field) {
  const expr = directiveArg(field.attrs, 'expr');
  if (expr === 'uuidV4()') return 'DEFAULT gen_random_uuid()';
  if (expr === 'request.time') return 'DEFAULT now()';

  const rawValue = field.attrs.match(/@default\(value:\s*([^)]+)\)/)?.[1]?.trim();
  if (!rawValue) return '';
  if (rawValue === 'true' || rawValue === 'false') return `DEFAULT ${rawValue}`;
  if (/^-?\d+(\.\d+)?$/.test(rawValue)) return `DEFAULT ${rawValue}`;
  if (rawValue.startsWith('"') && rawValue.endsWith('"')) {
    return `DEFAULT ${sqlString(rawValue.slice(1, -1))}`;
  }
  return '';
}

function indexName(table, parts, unique = false) {
  const suffix = unique ? 'uidx' : 'idx';
  const raw = `${table}_${parts.join('_')}_${suffix}`;
  return raw.length <= 60 ? raw : `${raw.slice(0, 51)}_${hash(raw)}`;
}

function constraintName(table, parts, suffix = 'fkey') {
  const raw = `${table}_${parts.join('_')}_${suffix}`;
  return raw.length <= 60 ? raw : `${raw.slice(0, 51)}_${hash(raw)}`;
}

function hash(value) {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) h = ((h << 5) - h + value.charCodeAt(i)) | 0;
  return Math.abs(h).toString(36).slice(0, 8);
}

const blocks = splitTypeBlocks(schema);
const tableByType = new Map(blocks.map((block) => [block.typeName, block.tableName]));
const tableModels = [];
const foreignKeys = [];

for (const block of blocks) {
  const fields = block.body.split('\n').map(parseField).filter(Boolean);
  const scalarFields = fields.filter((field) => dataType(field));
  const colByField = new Map(scalarFields.map((field) => [field.fieldName, colName(field)]));
  const columns = scalarFields.map((field) => {
    const pieces = [q(colName(field)), dataType(field)];
    const def = defaultSql(field);
    if (def) pieces.push(def);
    if (field.required) pieces.push('NOT NULL');
    return `  ${pieces.join(' ')}`;
  });

  if (colByField.has('id')) {
    columns.push(`  CONSTRAINT ${q(`${block.tableName}_pkey`)} PRIMARY KEY (${q(colByField.get('id'))})`);
  }

  const uniqueIndexes = [];
  const indexes = [];
  for (const directive of parseDirectives(block.header)) {
    const cols = directive.fields.map((field) => colByField.get(field)).filter(Boolean);
    if (cols.length !== directive.fields.length || cols.length === 0) continue;
    const name = directive.indexName ?? indexName(block.tableName, cols, directive.kind === 'unique');
    const target = `public.${q(block.tableName)} (${cols.map(q).join(', ')})`;
    if (directive.kind === 'unique') uniqueIndexes.push(`CREATE UNIQUE INDEX IF NOT EXISTS ${q(name)} ON ${target};`);
    else indexes.push(`CREATE INDEX IF NOT EXISTS ${q(name)} ON ${target};`);
  }

  for (const field of scalarFields) {
    if (!field.attrs.includes('@unique')) continue;
    const col = colName(field);
    uniqueIndexes.push(`CREATE UNIQUE INDEX IF NOT EXISTS ${q(indexName(block.tableName, [col], true))} ON public.${q(block.tableName)} (${q(col)});`);
  }

  for (const field of fields.filter((candidate) => candidate.attrs.includes('@ref'))) {
    const targetTable = tableByType.get(field.baseType);
    if (!targetTable) continue;
    const localFields = directiveFields(field.attrs.match(/@ref\(([^)]*)\)/)?.[1] ?? '');
    const refFields = [...(field.attrs.match(/references:\s*\[([^\]]*)\]/)?.[1] ?? '').matchAll(/"([^"]+)"/g)].map((match) => match[1]);
    const localCols = localFields.map((name) => colByField.get(name)).filter(Boolean);
    const refModel = blocks.find((candidate) => candidate.tableName === targetTable);
    const refScalarFields = refModel.body.split('\n').map(parseField).filter(Boolean).filter((candidate) => dataType(candidate));
    const refColByField = new Map(refScalarFields.map((candidate) => [candidate.fieldName, colName(candidate)]));
    const refCols = refFields.map((name) => refColByField.get(name)).filter(Boolean);
    if (!localCols.length || localCols.length !== refCols.length) continue;
    const explicit = directiveArg(field.attrs, 'constraintName');
    const name = explicit ?? constraintName(block.tableName, localCols);
    foreignKeys.push(
      `ALTER TABLE public.${q(block.tableName)} ADD CONSTRAINT ${q(name)} FOREIGN KEY (${localCols.map(q).join(', ')}) REFERENCES public.${q(targetTable)} (${refCols.map(q).join(', ')});`,
    );
  }

  tableModels.push({
    tableName: block.tableName,
    create: `CREATE TABLE IF NOT EXISTS public.${q(block.tableName)} (\n${columns.join(',\n')}\n);`,
    uniqueIndexes,
    indexes,
  });
}

const sql = [
  '-- Generated from dataconnect/schema/schema.gql. Do not edit by hand; run scripts/generate-neon-schema-sql.mjs.',
  'CREATE EXTENSION IF NOT EXISTS pgcrypto;',
  '',
  ...tableModels.map((model) => model.create),
  '',
  '-- Foreign keys are added after table creation so forward references are valid.',
  ...foreignKeys.map((statement) => `DO $$\nBEGIN\n  ${statement}\nEXCEPTION WHEN duplicate_object THEN\n  NULL;\nEND $$;`),
  '',
  '-- Unique constraints and secondary indexes from Data Connect directives.',
  ...tableModels.flatMap((model) => [...model.uniqueIndexes, ...model.indexes]),
  '',
].join('\n\n');

fs.mkdirSync(path.dirname(OUTPUT_PATH), {recursive: true});
fs.writeFileSync(OUTPUT_PATH, sql);
console.log(`Wrote ${path.relative(ROOT, OUTPUT_PATH)} for ${tableModels.length} tables.`);
