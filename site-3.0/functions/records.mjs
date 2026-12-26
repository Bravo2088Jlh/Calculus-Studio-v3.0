import { AppError, rows } from './http.mjs';
import { sha256Hex } from './sessions.mjs';
import { requireClassMember } from './permissions.mjs';

export const DATASETS = {
  learning: {
    table: 'learning_records',
    fields: ['course_id', 'section_id', 'kind'],
  },
  practice: {
    table: 'practice_records',
    fields: ['dataset'],
  },
  wrong: {
    table: 'wrong_questions',
    fields: ['question_id'],
  },
  lab: {
    table: 'lab_progress',
    fields: ['lab_id'],
  },
};

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MAX_PAYLOAD_BYTES = 256 * 1024;

function fail(code, status) {
  throw new AppError(code, status);
}

function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function canonicalJson(value) {
  return JSON.stringify(value, (_key, item) => isRecord(item)
    ? Object.fromEntries(Object.keys(item).sort().map((key) => [key, item[key]]))
    : item);
}

function cleanText(value, maxLength, code = 'invalid_input') {
  if (typeof value !== 'string') fail(code, 400);
  const text = value.trim();
  if (!text || [...text].length > maxLength) fail(code, 400);
  return text;
}

function validTimestamp(value) {
  return typeof value === 'string' && Number.isFinite(Date.parse(value));
}

function validateOperation(raw) {
  if (!isRecord(raw) || !DATASETS[raw.dataset]) fail('invalid_input', 400);
  if (typeof raw.idempotencyKey !== 'string' || !/^[A-Za-z0-9._:-]{8,120}$/.test(raw.idempotencyKey)) {
    fail('invalid_input', 400);
  }
  const clientId = cleanText(raw.clientId, 200);
  const payload = raw.payload;
  if (!isRecord(payload)) fail('invalid_input', 400);
  if (new TextEncoder().encode(JSON.stringify(payload)).byteLength > MAX_PAYLOAD_BYTES) fail('payload_too_large', 413);
  if (raw.recordId != null && !UUID_RE.test(raw.recordId)) fail('invalid_input', 400);
  if (raw.baseVersion != null && (!Number.isSafeInteger(raw.baseVersion) || raw.baseVersion < 0)) fail('invalid_input', 400);
  if (!validTimestamp(raw.clientUpdatedAt)) fail('invalid_input', 400);
  if (raw.classId != null && !UUID_RE.test(raw.classId)) fail('invalid_input', 400);
  const fields = {};
  for (const field of DATASETS[raw.dataset].fields) {
    fields[field] = cleanText(raw.dataset === 'practice' && field === 'dataset' ? raw.sourceDataset : raw[field], 200);
  }
  return {
    idempotencyKey: raw.idempotencyKey,
    ...fields,
    dataset: raw.dataset,
    sourceDataset: raw.dataset === 'practice' ? fields.dataset : undefined,
    clientId,
    payload,
    recordId: raw.recordId ?? null,
    baseVersion: raw.baseVersion ?? null,
    clientUpdatedAt: new Date(raw.clientUpdatedAt).toISOString(),
    classId: raw.classId ?? null,
    deleted: raw.deleted === true,
  };
}

async function requestHash(operation) {
  return sha256Hex(canonicalJson({
    dataset: operation.dataset,
    clientId: operation.clientId,
    payload: operation.payload,
    deleted: operation.deleted,
    clientUpdatedAt: operation.clientUpdatedAt,
    classId: operation.classId,
    recordId: operation.recordId,
    ...Object.fromEntries(DATASETS[operation.dataset].fields.map((field) => [
      field, field === 'dataset' ? operation.sourceDataset : operation[field],
    ])),
  }));
}

function publicRecord(row, dataset) {  return {
    id: row.id,
    dataset,
    sourceDataset: dataset === 'practice' ? row.dataset : null,
    clientId: row.client_id,
    classId: row.class_id ?? null,
    payload: row.payload,
    deleted: row.deleted,
    version: Number(row.version),
    clientUpdatedAt: row.client_updated_at,
    updatedAt: row.updated_at,
    ...Object.fromEntries(Object.entries(row)
      .filter(([key]) => ['course_id', 'section_id', 'kind', 'question_id', 'lab_id'].includes(key))
      .map(([key, value]) => [key, value])),
  };
}

async function existingOperation(db, ownerId, key) {
  const found = rows(await db.from('sync_operations').select('*')
    .eq('owner_id', ownerId).eq('idempotency_key', key).limit(1));
  return found[0] ?? null;
}

async function saveOperation(db, principalId, operation, hash, response, now, status = 'applied', errorCode = null) {
  const saved = rows(await db.from('sync_operations').insert({
    id: crypto.randomUUID(), owner_id: principalId, idempotency_key: operation.idempotencyKey,
    dataset: operation.dataset, record_id: response.record.id, operation: operation.deleted ? 'delete' : 'upsert',
    payload: { requestHash: hash, response }, status, error_code: errorCode,
    created_at: now, processed_at: now,
  }).select('*'));
  return saved[0];
}

function recordMatches(existing, operation) {
  return existing.deleted === operation.deleted
    && existing.client_updated_at === operation.clientUpdatedAt
    && (existing.class_id ?? null) === (operation.classId ?? null)
    && canonicalJson(existing.payload) === canonicalJson(operation.payload)
    && DATASETS[operation.dataset].fields.every(field =>
      existing[field] === (field === 'dataset' ? operation.sourceDataset : operation[field]));
}

async function applyOne(db, principal, raw) {
  const operation = validateOperation(raw);
  if (operation.classId) await requireClassMember(db, principal, operation.classId);
  const hash = await requestHash(operation);
  const prior = await existingOperation(db, principal.id, operation.idempotencyKey);
  if (prior) {
    if (prior.payload?.requestHash !== hash) fail('idempotency_conflict', 409);
    return { ...prior.payload.response, replayed: true };
  }

  const config = DATASETS[operation.dataset];
  const existingRows = rows(await db.from(config.table).select('*')
    .eq('owner_id', principal.id).eq('client_id', operation.clientId).limit(1));
  const existing = existingRows[0] ?? null;
  if (existing && operation.recordId && existing.id !== operation.recordId) fail('idempotency_conflict', 409);
  const now = new Date().toISOString();

  if (existing && existing.version === (operation.baseVersion ?? 0) + 1 && recordMatches(existing, operation)) {
    const response = { status: 'applied', record: publicRecord(existing, operation.dataset), recovered: true };
    await saveOperation(db, principal.id, operation, hash, response, now);
    return response;
  }

  if (existing && operation.baseVersion !== existing.version) {
    const response = { status: 'conflict', record: publicRecord(existing, operation.dataset) };
    await saveOperation(db, principal.id, operation, hash, response, now, 'conflict', 'version_conflict');
    return response;
  }

  let saved;
  if (existing) {
    const values = {
      class_id: operation.classId,
      payload: operation.payload,
      deleted: operation.deleted,
      version: existing.version + 1,
      client_updated_at: operation.clientUpdatedAt,
      updated_at: now,
      ...Object.fromEntries(DATASETS[operation.dataset].fields.map((field) => [
      field, field === 'dataset' ? operation.sourceDataset : operation[field],
    ])),
    };
    const updated = rows(await db.from(config.table).update(values)
      .eq('id', existing.id).eq('owner_id', principal.id).eq('version', existing.version).select('*'));
    if (updated.length !== 1) {
      const response = { status: 'conflict', record: publicRecord(existing, operation.dataset) };
      await saveOperation(db, principal.id, operation, hash, response, now, 'conflict', 'version_conflict');
      return response;
    }
    saved = updated[0];
  } else {
    const id = operation.recordId ?? crypto.randomUUID();
    const values = {
      id, owner_id: principal.id, class_id: operation.classId, client_id: operation.clientId,
      payload: operation.payload, deleted: operation.deleted, version: 1,
      client_updated_at: operation.clientUpdatedAt, updated_at: now,
      ...Object.fromEntries(DATASETS[operation.dataset].fields.map((field) => [
      field, field === 'dataset' ? operation.sourceDataset : operation[field],
    ])),
    };
    const inserted = rows(await db.from(config.table).insertIfAbsent(values, {
      onConflict: 'owner_id,client_id',
    }).select('*'));
    if (inserted.length === 1) saved = inserted[0];
    else {
      const winner = rows(await db.from(config.table).select('*')
        .eq('owner_id', principal.id).eq('client_id', operation.clientId).limit(1));
      if (winner.length !== 1) fail('sync_unconfirmed', 503);
      const winnerRecord = winner[0];
      if (winnerRecord.version === 1 && recordMatches(winnerRecord, operation)) {
        const response = { status: 'applied', record: publicRecord(winnerRecord, operation.dataset), recovered: true };
        await saveOperation(db, principal.id, operation, hash, response, now);
        return response;
      }
      const response = { status: 'conflict', record: publicRecord(winnerRecord, operation.dataset) };
      await saveOperation(db, principal.id, operation, hash, response, now, 'conflict', 'version_conflict');
      return response;
    }
  }

  const response = { status: 'applied', record: publicRecord(saved, operation.dataset) };
  await saveOperation(db, principal.id, operation, hash, response, now);
  return response;
}

export async function syncBatch(db, principal, body) {
  if (!Array.isArray(body?.operations) || body.operations.length < 1 || body.operations.length > 100) {
    fail('invalid_input', 400);
  }
  const results = [];
  for (const operation of body.operations) {
    const result = await applyOne(db, principal, operation);
    results.push({ clientId: operation.clientId, dataset: operation.dataset, ...result });
  }
  return {
    applied: results.filter((item) => item.status === 'applied').length,
    conflicts: results.filter((item) => item.status === 'conflict').length,
    results,
  };
}

export async function syncSnapshot(db, principal) {
  const snapshot = { schemaVersion: 1, generatedAt: new Date().toISOString(), datasets: {} };
  for (const [name, config] of Object.entries(DATASETS)) {
    const records = [];
    for (let offset = 0; ; offset += 1000) {
      const page = rows(await db.from(config.table).select('*').eq('owner_id', principal.id)
        .order('updated_at', { ascending: false }).order('id', { ascending: false })
        .range(offset, offset + 999));
      records.push(...page);
      if (page.length < 1000) break;
    }
    snapshot.datasets[name] = records.map(row => publicRecord(row, name));
  }
  const preferences = rows(await db.from('user_preferences').select('*').eq('owner_id', principal.id).limit(1));
  snapshot.preferences = preferences[0]
    ? { payload: preferences[0].payload, version: Number(preferences[0].version), updatedAt: preferences[0].updated_at }
    : null;
  return snapshot;
}

const MAX_PREFERENCE_INSERT_ATTEMPTS = 3;

export async function savePreferences(db, principal, body) {
  if (!isRecord(body?.payload)) fail('invalid_input', 400);
  if (new TextEncoder().encode(JSON.stringify(body.payload)).byteLength > 64 * 1024) fail('payload_too_large', 413);
  const now = new Date().toISOString();
  for (let attempt = 0; attempt < MAX_PREFERENCE_INSERT_ATTEMPTS; attempt += 1) {
    const found = rows(await db.from('user_preferences').select('*').eq('owner_id', principal.id).limit(1));
    if (found.length === 1) {
      if (body.baseVersion != null && body.baseVersion !== found[0].version) fail('write_conflict', 409);
      const updated = rows(await db.from('user_preferences').update({
        payload: body.payload, version: found[0].version + 1, updated_at: now,
      }).eq('owner_id', principal.id).eq('version', found[0].version).select('*'));
      if (updated.length !== 1) fail('write_conflict', 409);
      return updated[0];
    }
    const inserted = rows(await db.from('user_preferences').insertIfAbsent({
      owner_id: principal.id, payload: body.payload, version: 1, updated_at: now,
    }, { onConflict: 'owner_id' }).select('*'));
    if (inserted.length === 1) return inserted[0];
  }
  fail('write_conflict', 409);
}
