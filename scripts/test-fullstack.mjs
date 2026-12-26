import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { FakeDb } from '../site-3.0/dev/fake-db.mjs';
import { createApplication } from '../site-3.0/functions/router.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SCHEMA_DIR = fileURLToPath(new URL('../site-3.0/schema/', import.meta.url));
const ORIGIN = 'https://cs3.test';
const PASSWORD = 'Correct Horse Battery Staple 1';
const BOOTSTRAP_TOKEN = 'phase-2a-synthetic-bootstrap-token-0123456789';
const OWNER_INITIAL_PASSWORD = 'Owner Initial Password 123';
const OWNER_PASSWORD = 'Owner Rotated Password 456';

function sessionToken(response) {
  const cookie = response.headers.get('set-cookie');
  assert.ok(cookie, 'expected a session cookie');
  const match = cookie.match(/__Host-cs3_session=([^;]+)/);
  assert.ok(match, 'session cookie has the expected name');
  return match[1];
}

function userFixture(id, username) {
  return {
    id,
    username,
    display_name: username,
    password_salt: 'c2FsdA==',
    password_hash: 'aGFzaA==',
    password_iterations: 600000,
    status: 'active',
    created_at: '2026-01-01T00:00:00.000Z',
  };
}

function learningOperation(overrides = {}) {
  return {
    idempotencyKey: 'sync-key-0001',
    dataset: 'learning',
    clientId: 'shared-client',
    payload: { answer: 'teacher' },
    baseVersion: 0,
    clientUpdatedAt: '2026-01-01T00:00:00.000Z',
    course_id: 'calculus-1',
    section_id: 'limits',
    kind: 'practice',
    ...overrides,
  };
}

async function requestJson(app, path, { method = 'GET', token, body, origin = ORIGIN, headers = {} } = {}) {
  const requestHeaders = new Headers(headers);
  if (token) requestHeaders.set('x-app-session', token);
  if (body !== undefined) requestHeaders.set('content-type', 'application/json');
  if (method !== 'GET' && origin !== null) requestHeaders.set('origin', origin);
  const response = await app({
    request: new Request(`https://host.test/app${path}`, {
      method,
      headers: requestHeaders,
      body: body === undefined ? undefined : JSON.stringify(body),
    }),
  });
  const text = await response.text();
  let json = null;
  try { json = text ? JSON.parse(text) : null; } catch { /* Keep raw text for assertion messages. */ }
  return { status: response.status, body: json, text, headers: response.headers };
}

async function register(app, username) {
  const response = await requestJson(app, '/api/register', {
    method: 'POST',
    body: { username, password: PASSWORD },
  });
  assert.equal(response.status, 201, response.text);
  assert.equal(response.body.user.username, username);
  assert.ok(Number.isFinite(Date.parse(response.body.user.created_at)), response.text);
  assert.deepEqual(response.body.roles, ['open']);
  return { ...response.body.user, token: sessionToken(response) };
}

test('schema batches contain at most 20 allowed statements', async (t) => {
  const files = (await readdir(SCHEMA_DIR)).filter((name) => name.endsWith('.sql')).sort();
  assert.deepEqual(files, [
    '001-identity-tenancy.sql', '002-learning-sync.sql', '003-teaching-byok.sql', '004-admin-governance.sql',
    '005-ai-tutor.sql', '006-feedback.sql',
  ]);
  for (const file of files) {
    const sql = await readFile(`${SCHEMA_DIR}${file}`, 'utf8');
    const stripped = sql.replace(/--.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
    const statements = stripped.split(';').map((statement) => statement.trim()).filter(Boolean);
    assert.ok(statements.length > 0, `${file} is empty`);
    assert.ok(statements.length <= 20, `${file} has ${statements.length} statements`);
    for (const statement of statements) {
      assert.match(statement,
        /^(?:CREATE\s+(?:TABLE|INDEX)\b|ALTER\s+TABLE\s+app\.\w+\s+ADD\s+COLUMN\b)/i,
        `${file} contains a disallowed operation`);
    }
    console.log(`[schema] ${file}: ${statements.length} statements`);
  }
});

test('fake db enforces constraints, conflict-ignore inserts, CAS, and error results', async () => {
  const db = new FakeDb();
  const user = userFixture('00000000-0000-4000-8000-000000000001', 'fake_user');
  const inserted = await db.from('users').insert(user).select('id');
  assert.equal(inserted.error, null);
  assert.deepEqual(inserted.data, [{ id: user.id }]);

  const duplicate = await db.from('users').insert({ ...user, id: '00000000-0000-4000-8000-000000000002' });
  assert.equal(duplicate.error.code, '23505');
  const ignored = await db.from('users').insertIfAbsent({
    ...user, id: '00000000-0000-4000-8000-000000000003',
  }, { onConflict: 'username' }).select('id');
  assert.equal(ignored.error, null);
  assert.deepEqual(ignored.data, []);

  const badForeignKey = await db.from('user_roles').insert({
    user_id: '00000000-0000-4000-8000-000000000099', role: 'open',
  });
  assert.equal(badForeignKey.error.code, '23503');

  const recordId = '00000000-0000-4000-8000-000000000010';
  const record = {
    id: recordId,
    owner_id: user.id,
    client_id: 'cas-record',
    course_id: 'calculus-1',
    section_id: 'limits',
    kind: 'practice',
    payload: { value: 1 },
    deleted: false,
    version: 1,
    client_updated_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z',
  };
  assert.equal((await db.from('learning_records').insert(record)).error, null);
  const stale = await db.from('learning_records').update({ payload: { value: 2 }, version: 2 })
    .eq('id', recordId).eq('version', 0).select('version');
  assert.equal(stale.error, null);
  assert.deepEqual(stale.data, []);
  const current = await db.from('learning_records').update({ payload: { value: 2 }, version: 2 })
    .eq('id', recordId).eq('version', 1).select('version,payload');
  assert.deepEqual(current.data, [{ version: 2, payload: { value: 2 } }]);

  db.failNext({ table: 'users', operation: 'select', code: 'XX000' });
  const failed = await db.from('users').select('id');
  assert.equal(failed.data, null);
  assert.equal(failed.error.code, 'XX000');
});

test('Phase 1A backend through createApplication', { timeout: 120_000 }, async (t) => {
  const db = new FakeDb();
  const app = createApplication({ db, origin: ORIGIN });
  const teacher = await register(app, 'phase_teacher');
  const student = await register(app, 'phase_student');
  const outsider = await register(app, 'phase_outsider');

  await t.test('registration and GET me use real sessions', async () => {
    assert.equal(db.count('users'), 3);
    const me = await requestJson(app, '/api/me', { token: teacher.token });
    assert.equal(me.status, 200, me.text);
    assert.equal(me.body.user.id, teacher.id);
    assert.deepEqual(me.body.user.roles, ['open']);
    const duplicate = await requestJson(app, '/api/register', {
      method: 'POST', body: { username: teacher.username, password: PASSWORD },
    });
    assert.equal(duplicate.status, 409);
    assert.equal(duplicate.body.error, 'username_taken');
    const missing = await requestJson(app, '/api/me');
    assert.equal(missing.status, 401);
    assert.equal(missing.body.error, 'login_required');
  });

  await t.test('password policy: at least 8 characters', async () => {
    const ok = await requestJson(app, '/api/register', {
      method: 'POST', body: { username: 'policy_eight', password: 'Abcd1234' },
    });
    assert.equal(ok.status, 201, ok.text);
    const short = await requestJson(app, '/api/register', {
      method: 'POST', body: { username: 'policy_seven', password: 'Abcd123' },
    });
    assert.equal(short.status, 400);
    assert.equal(short.body.error, 'invalid_password');
  });

  await t.test('login, logout, and revocation invalidate the session', async () => {
    const login = await requestJson(app, '/api/login', {
      method: 'POST', body: { username: teacher.username, password: PASSWORD },
    });
    assert.equal(login.status, 200, login.text);
    const token = sessionToken(login);
    assert.equal((await requestJson(app, '/api/me', { token })).status, 200);
    const logout = await requestJson(app, '/api/logout', { method: 'POST', token });
    assert.equal(logout.status, 200, logout.text);
    assert.match(logout.headers.get('set-cookie'), /Max-Age=0/);
    const revoked = await requestJson(app, '/api/me', { token });
    assert.equal(revoked.status, 401);
    assert.equal(revoked.body.error, 'login_required');
    assert.match(revoked.headers.get('set-cookie'), /Max-Age=0/);
    assert.ok(db.rows('auth_sessions').some((row) => row.user_id === teacher.id && row.revoked_at));
  });

  await t.test('password change verifies credentials, preserves roles, and rotates all sessions', async () => {
    await db.from('user_roles').insert({ user_id: outsider.id, role: 'student' }).select('user_id,role');
    const current = await requestJson(app, '/api/login', {
      method: 'POST', body: { username: outsider.username, password: PASSWORD },
    });
    assert.equal(current.status, 200, current.text);
    const currentToken = sessionToken(current);
    const wrong = await requestJson(app, '/api/me/password', {
      method: 'PUT', token: currentToken, body: { currentPassword: 'Wrong Password 123', newPassword: 'New Secure Password 123' },
    });
    assert.equal(wrong.status, 401);
    assert.equal(wrong.body.error, 'invalid_credentials');
    const changed = await requestJson(app, '/api/me/password', {
      method: 'PUT', token: currentToken, body: { currentPassword: PASSWORD, newPassword: 'New Secure Password 123' },
    });
    assert.equal(changed.status, 200, changed.text);
    const newToken = sessionToken(changed);
    assert.notEqual(newToken, currentToken);
    assert.match(changed.headers.get('set-cookie'), /HttpOnly; Secure; SameSite=Lax/);
    assert.equal((await requestJson(app, '/api/me', { token: currentToken })).status, 401);
    assert.equal((await requestJson(app, '/api/me', { token: outsider.token })).status, 401);
    assert.equal((await requestJson(app, '/api/me', { token: newToken })).status, 200);
    const oldLogin = await requestJson(app, '/api/login', {
      method: 'POST', body: { username: outsider.username, password: PASSWORD },
    });
    assert.equal(oldLogin.status, 401);
    const newLogin = await requestJson(app, '/api/login', {
      method: 'POST', body: { username: outsider.username, password: 'New Secure Password 123' },
    });
    assert.equal(newLogin.status, 200, newLogin.text);
    outsider.token = sessionToken(newLogin);
    assert.deepEqual(newLogin.body.user.roles, ['open', 'student']);
    assert.equal(db.rows('audit_logs').some((row) => row.action === 'user.password.change' && row.target_id === outsider.id), true);
  });

  await t.test('role restriction and class member/teacher authorization', async () => {
    const denied = await requestJson(app, '/api/classes', {
      method: 'POST', token: teacher.token, body: { name: 'Restricted' },
    });
    assert.equal(denied.status, 403);

    const teacherRole = await db.from('user_roles').insert({ user_id: teacher.id, role: 'teacher' }).select('role');
    assert.equal(teacherRole.error, null);
    const adminOnly = await requestJson(app, '/api/admin/users', { token: teacher.token });
    assert.equal(adminOnly.status, 403);

    const classA = await requestJson(app, '/api/classes', {
      method: 'POST', token: teacher.token, body: { name: 'Class A', description: 'A' },
    });
    const classB = await requestJson(app, '/api/classes', {
      method: 'POST', token: teacher.token, body: { name: 'Class B', description: 'B' },
    });
    assert.equal(classA.status, 201, classA.text);
    assert.equal(classB.status, 201, classB.text);
    const classAId = classA.body.id;
    const classBId = classB.body.id;

    const add = await requestJson(app, `/api/classes/${classAId}/members`, {
      method: 'POST', token: teacher.token, body: { userId: student.id, role: 'student' },
    });
    assert.equal(add.status, 201, add.text);
    assert.equal((await requestJson(app, `/api/classes/${classAId}`, { token: student.token })).status, 200);
    assert.equal((await requestJson(app, `/api/classes/${classAId}`, { token: outsider.token })).status, 404);
    assert.equal((await requestJson(app, `/api/classes/${classBId}`, { token: student.token })).status, 404);

    const studentTask = await requestJson(app, `/api/classes/${classAId}/tasks`, {
      method: 'POST', token: student.token, body: { title: 'Not allowed' },
    });
    assert.equal(studentTask.status, 403);
    const task = await requestJson(app, `/api/classes/${classAId}/tasks`, {
      method: 'POST', token: teacher.token, body: { title: 'Limits', payload: { section: '1.2' } },
    });
    assert.equal(task.status, 201, task.text);
    const tasks = await requestJson(app, `/api/classes/${classAId}/tasks`, { token: student.token });
    assert.equal(tasks.status, 200);
    assert.equal(tasks.body.length, 1);

    const studentMembers = await requestJson(app, `/api/classes/${classAId}/members`, { token: student.token });
    assert.equal(studentMembers.status, 403);
    const members = await requestJson(app, `/api/classes/${classAId}/members`, { token: teacher.token });
    assert.equal(members.status, 200);
    assert.equal(members.body[0].user.id, student.id);

    const grade = await requestJson(app, `/api/classes/${classAId}/grades`, {
      method: 'POST', token: teacher.token,
      body: { studentId: student.id, taskId: task.body.id, score: 92, feedback: 'Good' },
    });
    assert.equal(grade.status, 201, grade.text);
    const myGrades = await requestJson(app, '/api/me/grades', { token: student.token });
    assert.equal(myGrades.status, 200);
    assert.equal(myGrades.body.length, 1);
    assert.equal(myGrades.body[0].score, 92);

    const crossClassTask = await requestJson(app, `/api/classes/${classBId}/grades`, {
      method: 'POST', token: teacher.token,
      body: { studentId: student.id, taskId: task.body.id, score: 80 },
    });
    assert.equal(crossClassTask.status, 404);

    await db.from('user_roles').delete().eq('user_id', teacher.id).eq('role', 'teacher').select('role');
    assert.equal(db.rows('user_roles').some((row) => row.user_id === teacher.id && row.role === 'teacher'), false);
  });

  await t.test('sync replay, idempotency conflict, version conflict, and user isolation', async () => {
    const operation = learningOperation();
    const first = await requestJson(app, '/api/sync/batch', {
      method: 'POST', token: teacher.token, body: { operations: [operation] },
    });
    assert.equal(first.status, 200, first.text);
    assert.equal(first.body.applied, 1);
    assert.equal(first.body.results[0].clientId, operation.clientId);
    assert.equal(first.body.results[0].dataset, 'learning');
    assert.equal(first.body.results[0].record.version, 1);

    const replay = await requestJson(app, '/api/sync/batch', {
      method: 'POST', token: teacher.token, body: { operations: [operation] },
    });
    assert.equal(replay.status, 200, replay.text);
    assert.equal(replay.body.results[0].replayed, true);
    assert.equal(db.rows('learning_records').filter((row) => row.owner_id === teacher.id).length, 1);
    assert.equal(db.rows('sync_operations').filter((row) => row.owner_id === teacher.id && row.idempotency_key === operation.idempotencyKey).length, 1);

    const changedReplay = await requestJson(app, '/api/sync/batch', {
      method: 'POST', token: teacher.token,
      body: { operations: [{ ...operation, payload: { answer: 'changed' } }] },
    });
    assert.equal(changedReplay.status, 409);
    assert.equal(changedReplay.body.error, 'idempotency_conflict');

    const update = learningOperation({
      idempotencyKey: 'sync-key-0002',
      payload: { answer: 'teacher-v2' },
      baseVersion: 1,
      clientUpdatedAt: '2026-01-02T00:00:00.000Z',
    });
    const updated = await requestJson(app, '/api/sync/batch', {
      method: 'POST', token: teacher.token, body: { operations: [update] },
    });
    assert.equal(updated.status, 200, updated.text);
    assert.equal(updated.body.results[0].record.version, 2);

    const stale = learningOperation({
      idempotencyKey: 'sync-key-0003',
      payload: { answer: 'stale' },
      baseVersion: 1,
      clientUpdatedAt: '2026-01-03T00:00:00.000Z',
    });
    const conflict = await requestJson(app, '/api/sync/batch', {
      method: 'POST', token: teacher.token, body: { operations: [stale] },
    });
    assert.equal(conflict.status, 200, conflict.text);
    assert.equal(conflict.body.conflicts, 1);
    assert.equal(conflict.body.results[0].status, 'conflict');
    assert.equal(conflict.body.results[0].clientId, operation.clientId);
    assert.equal(conflict.body.results[0].dataset, 'learning');
    assert.equal(conflict.body.results[0].record.version, 2);

    const isolated = learningOperation({ payload: { answer: 'outsider' } });
    const outsiderSync = await requestJson(app, '/api/sync/batch', {
      method: 'POST', token: outsider.token, body: { operations: [isolated] },
    });
    assert.equal(outsiderSync.status, 200, outsiderSync.text);
    assert.equal(outsiderSync.body.results[0].record.version, 1);
    const teacherSnapshot = await requestJson(app, '/api/sync/snapshot', { token: teacher.token });
    const outsiderSnapshot = await requestJson(app, '/api/sync/snapshot', { token: outsider.token });
    assert.equal(teacherSnapshot.body.datasets.learning.length, 1);
    assert.equal(teacherSnapshot.body.datasets.learning[0].payload.answer, 'teacher-v2');
    assert.equal(outsiderSnapshot.body.datasets.learning.length, 1);
    assert.equal(outsiderSnapshot.body.datasets.learning[0].payload.answer, 'outsider');
    assert.equal(db.rows('sync_operations').filter((row) => row.idempotency_key === operation.idempotencyKey).length, 2);
  });

  await t.test('a retry recovers a committed record when its idempotency log failed', async () => {
    const operation = learningOperation({ idempotencyKey: 'recover-key-0001', clientId: 'recover-client', payload: { answer: 'once' } });
    db.failNext({ table: 'sync_operations', operation: 'insert', code: 'XX000' });
    const first = await requestJson(app, '/api/sync/batch', {
      method: 'POST', token: outsider.token, body: { operations: [operation] },
    });
    assert.equal(first.status, 503, first.text);
    assert.equal(db.rows('learning_records').filter(row => row.client_id === operation.clientId).length, 1);
    assert.equal(db.rows('sync_operations').filter(row => row.idempotency_key === operation.idempotencyKey).length, 0);
    const replay = await requestJson(app, '/api/sync/batch', {
      method: 'POST', token: outsider.token, body: { operations: [operation] },
    });
    assert.equal(replay.status, 200, replay.text);
    assert.equal(replay.body.results[0].status, 'applied');
    assert.equal(replay.body.results[0].recovered, true);
    assert.equal(replay.body.results[0].record.version, 1);
    const replayAgain = await requestJson(app, '/api/sync/batch', {
      method: 'POST', token: outsider.token, body: { operations: [operation] },
    });
    assert.equal(replayAgain.body.results[0].replayed, true);
  });

  await t.test('snapshots paginate beyond one thousand records per dataset', async () => {
    const pageUser = await register(app, 'page_user');
    const now = new Date().toISOString();
    const records = Array.from({ length: 1005 }, (_, index) => ({
      id: crypto.randomUUID(), owner_id: pageUser.id, client_id: `page-${index}`,
      course_id: 'calculus-1', section_id: `section-${index}`, kind: 'study',
      payload: { at: index }, deleted: false, version: 1,
      client_updated_at: now, updated_at: now,
    }));
    assert.equal((await db.from('learning_records').insert(records)).error, null);
    const response = await requestJson(app, '/api/sync/snapshot', { token: pageUser.token });
    assert.equal(response.status, 200, response.text);
    assert.equal(response.body.datasets.learning.length, 1005);
    assert.equal(new Set(response.body.datasets.learning.map(row => row.clientId)).size, 1005);
  });

  await t.test('preferences CAS and bounded insert retry', async () => {
    const create = await requestJson(app, '/api/preferences', {
      method: 'PUT', token: teacher.token, body: { payload: { theme: 'dark' } },
    });
    assert.equal(create.status, 200, create.text);
    assert.equal(create.body.version, 1);
    const update = await requestJson(app, '/api/preferences', {
      method: 'PUT', token: teacher.token, body: { baseVersion: 1, payload: { theme: 'light', density: 'compact' } },
    });
    assert.equal(update.status, 200, update.text);
    assert.equal(update.body.version, 2);
    const stale = await requestJson(app, '/api/preferences', {
      method: 'PUT', token: teacher.token, body: { baseVersion: 1, payload: { theme: 'broken' } },
    });
    assert.equal(stale.status, 409);
    assert.equal(stale.body.error, 'write_conflict');

    const before = db.stats.insertIfAbsent;
    db.forceInsertConflict('user_preferences', 3);
    const exhausted = await requestJson(app, '/api/preferences', {
      method: 'PUT', token: outsider.token, body: { payload: { theme: 'race' } },
    });
    assert.equal(exhausted.status, 409, exhausted.text);
    assert.equal(exhausted.body.error, 'write_conflict');
    assert.equal(db.stats.insertIfAbsent - before, 3);
    assert.equal(db.count('user_preferences'), 1);
  });

  await t.test('migration export/import merge, idempotency, ownership, and failure recording', async () => {
    const practice = await requestJson(app, '/api/sync/batch', {
      method: 'POST', token: teacher.token,
      body: { operations: [{
        idempotencyKey: 'practice-key-0001', dataset: 'practice', clientId: 'practice-client',
        payload: { set: 'limits' }, clientUpdatedAt: '2026-01-04T00:00:00.000Z', sourceDataset: 'exercises',
      }] },
    });
    assert.equal(practice.status, 200, practice.text);
    assert.equal(practice.body.results[0].record.dataset, 'practice');
    assert.equal(practice.body.results[0].record.sourceDataset, 'exercises');
    const studentOnly = await requestJson(app, '/api/sync/batch', {
      method: 'POST', token: student.token,
      body: { operations: [{
        idempotencyKey: 'student-key-0001', dataset: 'wrong', clientId: 'student-only',
        payload: { question: 'q1' }, clientUpdatedAt: '2026-01-04T00:00:00.000Z', question_id: 'q1',
      }] },
    });
    assert.equal(studentOnly.status, 200, studentOnly.text);

    const exported = await requestJson(app, '/api/migrations/export', { method: 'POST', token: teacher.token });
    assert.equal(exported.status, 201, exported.text);
    assert.equal(exported.body.snapshot.schemaVersion, 1);
    assert.equal(exported.body.snapshot.datasets.learning.length, 1);
    assert.equal(exported.body.snapshot.datasets.practice.length, 1);
    assert.equal(exported.body.snapshot.preferences.version, 2);

    const imported = await requestJson(app, '/api/migrations/import', {
      method: 'POST', token: student.token, body: { mode: 'merge', snapshot: exported.body.snapshot },
    });
    assert.equal(imported.status, 201, imported.text);
    assert.deepEqual(imported.body.stats, { received: 2, applied: 2, conflicts: 0, preferencesImported: true });

    const repeated = await requestJson(app, '/api/migrations/import', {
      method: 'POST', token: student.token, body: { mode: 'merge', snapshot: exported.body.snapshot },
    });
    assert.equal(repeated.status, 201, repeated.text);
    assert.deepEqual(repeated.body.stats, { received: 2, applied: 2, conflicts: 0, preferencesImported: true });
    const studentSnapshot = await requestJson(app, '/api/sync/snapshot', { token: student.token });
    assert.equal(studentSnapshot.body.datasets.learning.length, 1);
    assert.notEqual(studentSnapshot.body.datasets.learning[0].id, exported.body.snapshot.datasets.learning[0].id);
    assert.equal(studentSnapshot.body.datasets.practice.length, 1);
    assert.equal(studentSnapshot.body.datasets.wrong.length, 1);
    assert.deepEqual(studentSnapshot.body.preferences.payload, { theme: 'light', density: 'compact' });

    const ownMigration = await requestJson(app, `/api/migrations/${imported.body.id}`, { token: student.token });
    assert.equal(ownMigration.status, 200);
    const foreignMigration = await requestJson(app, `/api/migrations/${imported.body.id}`, { token: teacher.token });
    assert.equal(foreignMigration.status, 404);

    db.failNext({ table: 'learning_records', operation: 'select', code: 'XX000', message: 'injected import failure' });
    const failed = await requestJson(app, '/api/migrations/import', {
      method: 'POST', token: student.token,
      body: { mode: 'merge', snapshot: { ...exported.body.snapshot, datasets: { learning: [exported.body.snapshot.datasets.learning[0]] } } },
    });
    assert.equal(failed.status, 503, failed.text);
    assert.equal(failed.body.error, 'database_unavailable');
    const failedRow = db.rows('data_migrations').find((row) => row.owner_id === student.id && row.kind === 'import' && row.status === 'failed');
    assert.ok(failedRow, 'failed import status was persisted');
    assert.equal(failedRow.error_code, 'database_unavailable');
  });

  await t.test('BYOK is closed without the encryption secret and untrusted origins are rejected', async () => {
    const byok = await requestJson(app, '/api/ai/byok', { token: teacher.token });
    assert.equal(byok.status, 200, byok.text);
    assert.equal(byok.body.configured, false);
    // 没有平台加密 Secret 时推理必须关闭，且不得降级为明文保存。
    assert.equal(byok.body.inferenceEnabled, false);
    assert.equal(byok.body.encryptionReady, false);
    const openai = await requestJson(app, '/api/ai/byok', {
      method: 'PUT', token: teacher.token, body: { provider: 'openai', apiKey: 'synthetic-not-a-secret' },
    });
    assert.equal(openai.status, 400);
    assert.equal(openai.body.error, 'provider_unsupported');
    const domestic = await requestJson(app, '/api/ai/byok', {
      method: 'PUT', token: teacher.token, body: { provider: 'deepseek', apiKey: 'sk-synthetic-test-key-0001' },
    });
    assert.equal(domestic.status, 503);
    assert.equal(domestic.body.error, 'byok_encryption_unavailable');
    assert.equal(db.count('byok_connections'), 0, 'no plaintext connection is written without a master key');
    const chat = await requestJson(app, '/api/ai/chat', {
      method: 'POST', token: teacher.token, body: { provider: 'deepseek', content: '这道题怎么做' },
    });
    assert.equal(chat.status, 503);
    assert.equal(chat.body.error, 'byok_encryption_unavailable');

    const before = db.count('users');
    const rejected = await requestJson(app, '/api/register', {
      method: 'POST', origin: 'https://evil.test', body: { username: 'evil_user', password: PASSWORD },
    });
    assert.equal(rejected.status, 403);
    assert.equal(rejected.body.error, 'origin_forbidden');
    const missingOrigin = await requestJson(app, '/api/login', {
      method: 'POST', origin: null, body: { username: teacher.username, password: PASSWORD },
    });
    assert.equal(missingOrigin.status, 403);
    assert.equal(db.count('users'), before);
  });
});

test('Phase 2A platform owner bootstrap, admin login, and governance', { timeout: 120_000 }, async (t) => {
  const db = new FakeDb();
  const app = createApplication({ db, origin: ORIGIN, bootstrapToken: BOOTSTRAP_TOKEN });
  const sensitive = /password_hash|password_salt|password_iterations|c2FsdA|aGFzaA/i;
  let owner;
  let candidate;
  let victim;
  let learner;
  let candidateAdminToken;

  const adminBootstrap = (token = BOOTSTRAP_TOKEN, username = 'platform_owner', password = OWNER_INITIAL_PASSWORD) =>
    requestJson(app, '/api/admin/bootstrap', { method: 'POST', body: { token, username, password } });

  await t.test('owner bootstrap is server-gated, one-time, and never leaks credentials', async () => {
    const noSecretApp = createApplication({ db: new FakeDb(), origin: ORIGIN });
    const unconfigured = await requestJson(noSecretApp, '/api/admin/bootstrap', {
      method: 'POST', body: { token: 'x'.repeat(40), username: 'owner_unconfigured', password: OWNER_INITIAL_PASSWORD },
    });
    assert.equal(unconfigured.status, 503);
    assert.equal(unconfigured.body.error, 'bootstrap_not_configured');

    const denied = await adminBootstrap('wrong-bootstrap-token-000000000000000000');
    assert.equal(denied.status, 403);
    assert.equal(denied.body.error, 'bootstrap_denied');
    assert.equal(db.count('users'), 0);
    assert.equal(db.count('platform_state'), 0);

    const created = await adminBootstrap();
    assert.equal(created.status, 201, created.text);
    assert.equal(created.body.user.username, 'platform_owner');
    assert.deepEqual(created.body.user.roles, ['open', 'platform_owner']);
    assert.doesNotMatch(created.text, sensitive);
    owner = { ...created.body.user, token: null };
    const ownerRow = db.rows('users')[0];
    assert.equal(ownerRow.status, 'active');
    assert.equal(ownerRow.must_change_password, true);
    assert.notEqual(ownerRow.password_hash, OWNER_INITIAL_PASSWORD);
    assert.ok(ownerRow.password_hash.length > 20);
    const state = db.rows('platform_state');
    assert.equal(state.length, 1);
    assert.equal(state[0].key, 'owner_user_id');
    assert.equal(state[0].value, owner.id);

    const again = await adminBootstrap();
    assert.equal(again.status, 409);
    assert.equal(again.body.error, 'owner_exists');
    assert.equal(db.count('users'), 1);

    const impersonation = await requestJson(app, '/api/register', {
      method: 'POST', body: { username: 'platform_owner', password: PASSWORD },
    });
    assert.equal(impersonation.status, 409);
    assert.equal(impersonation.body.error, 'username_taken');
  });

  await t.test('forced first-password change gates every other authenticated API', async () => {
    const initial = await requestJson(app, '/api/admin/login', {
      method: 'POST', body: { username: 'platform_owner', password: OWNER_INITIAL_PASSWORD },
    });
    assert.equal(initial.status, 200, initial.text);
    assert.equal(initial.body.user.mustChangePassword, true);
    assert.ok(initial.body.user.roles.includes('platform_owner'));
    const initialToken = sessionToken(initial);
    const cookie = initial.headers.get('set-cookie');
    assert.match(cookie, /__Host-cs3_session=/);
    assert.match(cookie, /Path=\//);
    assert.match(cookie, /HttpOnly/);
    assert.match(cookie, /Secure/);
    assert.match(cookie, /SameSite=Lax/);
    assert.match(cookie, /Max-Age=43200/);
    assert.doesNotMatch(initial.text, sensitive);

    const blocked = await requestJson(app, '/api/admin/overview', { token: initialToken });
    assert.equal(blocked.status, 403);
    assert.equal(blocked.body.error, 'password_change_required');
    const blockedSync = await requestJson(app, '/api/sync/snapshot', { token: initialToken });
    assert.equal(blockedSync.status, 403);
    assert.equal(blockedSync.body.error, 'password_change_required');
    const me = await requestJson(app, '/api/me', { token: initialToken });
    assert.equal(me.status, 200);

    const changed = await requestJson(app, '/api/me/password', {
      method: 'PUT', token: initialToken,
      body: { currentPassword: OWNER_INITIAL_PASSWORD, newPassword: OWNER_PASSWORD },
    });
    assert.equal(changed.status, 200, changed.text);
    assert.equal(changed.body.user.mustChangePassword, false);
    assert.ok(changed.body.user.roles.includes('platform_owner'));
    owner.token = sessionToken(changed);
    assert.notEqual(owner.token, initialToken);
    assert.equal((await requestJson(app, '/api/me', { token: initialToken })).status, 401);

    const oldPassword = await requestJson(app, '/api/login', {
      method: 'POST', body: { username: 'platform_owner', password: OWNER_INITIAL_PASSWORD },
    });
    assert.equal(oldPassword.status, 401);
    assert.equal((await requestJson(app, '/api/admin/overview', { token: owner.token })).status, 200);
  });

  await t.test('only the owner grants admin; users cannot self-elevate or use the legacy role endpoint', async () => {
    candidate = await register(app, 'phase2_candidate');
    victim = await register(app, 'phase2_victim');
    learner = await register(app, 'phase2_learner');
    assert.deepEqual((await requestJson(app, '/api/me', { token: victim.token })).body.user.roles, ['open']);

    const normalAdminLogin = await requestJson(app, '/api/admin/login', {
      method: 'POST', body: { username: candidate.username, password: PASSWORD },
    });
    assert.equal(normalAdminLogin.status, 403);
    assert.equal(normalAdminLogin.body.error, 'admin_required');
    assert.equal(normalAdminLogin.headers.get('set-cookie'), null);

    assert.equal((await requestJson(app, '/api/admin/overview')).status, 401);
    const learnerDenied = await requestJson(app, '/api/admin/overview', { token: learner.token });
    assert.equal(learnerDenied.status, 403);
    assert.equal(learnerDenied.body.error, 'admin_required');

    const legacy = await requestJson(app, `/api/admin/users/${victim.id}/roles`, {
      method: 'PUT', token: owner.token, body: { roles: ['open', 'admin'] },
    });
    assert.equal(legacy.status, 405);
    assert.equal(db.rows('user_roles').some((row) => row.user_id === victim.id && row.role === 'admin'), false);

    const grant = await requestJson(app, `/api/admin/users/${candidate.id}/admin`, {
      method: 'POST', token: owner.token, body: { reason: 'synthetic grant' },
    });
    assert.equal(grant.status, 200, grant.text);
    assert.ok(grant.body.roles.includes('admin'));
    assert.ok(db.rows('audit_logs').some((row) => row.action === 'admin.grant' && row.target_id === candidate.id));

    const candidateLogin = await requestJson(app, '/api/admin/login', {
      method: 'POST', body: { username: candidate.username, password: PASSWORD },
    });
    assert.equal(candidateLogin.status, 200, candidateLogin.text);
    assert.ok(candidateLogin.body.user.roles.includes('admin'));
    assert.match(candidateLogin.headers.get('set-cookie'), /Max-Age=43200/);
    candidateAdminToken = sessionToken(candidateLogin);

    const adminGrant = await requestJson(app, `/api/admin/users/${victim.id}/admin`, {
      method: 'POST', token: candidateAdminToken, body: {},
    });
    assert.equal(adminGrant.status, 403);
    assert.equal(adminGrant.body.error, 'owner_required');
    assert.equal(db.rows('user_roles').some((row) => row.user_id === victim.id && row.role === 'admin'), false);

    const adminBanOwner = await requestJson(app, `/api/admin/users/${owner.id}/ban`, {
      method: 'POST', token: candidateAdminToken, body: { reason: 'synthetic attempt' },
    });
    assert.equal(adminBanOwner.status, 403);
    assert.equal(adminBanOwner.body.error, 'owner_protected');
    assert.equal(db.rows('users').find((row) => row.id === owner.id).status, 'active');
  });

  await t.test('owner-only revoke, admin hierarchy, self-ban protection, and owner immutability', async () => {
    const grantVictim = await requestJson(app, `/api/admin/users/${victim.id}/admin`, {
      method: 'POST', token: owner.token, body: { reason: 'synthetic admin' },
    });
    assert.equal(grantVictim.status, 200, grantVictim.text);
    const adminBansAdmin = await requestJson(app, `/api/admin/users/${victim.id}/ban`, {
      method: 'POST', token: candidateAdminToken, body: { reason: 'synthetic hierarchy check' },
    });
    assert.equal(adminBansAdmin.status, 403);
    assert.equal(adminBansAdmin.body.error, 'admin_protected');

    const adminRevokesAdmin = await requestJson(app, `/api/admin/users/${victim.id}/admin`, {
      method: 'DELETE', token: candidateAdminToken, body: { reason: 'synthetic attempt' },
    });
    assert.equal(adminRevokesAdmin.status, 403);
    assert.equal(adminRevokesAdmin.body.error, 'owner_required');

    const revokeVictim = await requestJson(app, `/api/admin/users/${victim.id}/admin`, {
      method: 'DELETE', token: owner.token, body: { reason: 'synthetic revoke' },
    });
    assert.equal(revokeVictim.status, 200, revokeVictim.text);
    assert.equal(revokeVictim.body.roles.includes('admin'), false);
    assert.equal(db.rows('audit_logs').some((row) => row.action === 'admin.revoke' && row.target_id === victim.id), true);

    const selfBan = await requestJson(app, `/api/admin/users/${candidate.id}/ban`, {
      method: 'POST', token: candidateAdminToken, body: {},
    });
    assert.equal(selfBan.status, 403);
    assert.equal(selfBan.body.error, 'self_protected');
    const ownerSelfBan = await requestJson(app, `/api/admin/users/${owner.id}/ban`, {
      method: 'POST', token: owner.token, body: {},
    });
    assert.equal(ownerSelfBan.status, 403);
    assert.equal(ownerSelfBan.body.error, 'owner_protected');
    const ownerSelfGrant = await requestJson(app, `/api/admin/users/${owner.id}/admin`, {
      method: 'POST', token: owner.token, body: {},
    });
    assert.equal(ownerSelfGrant.status, 403);
    assert.equal(ownerSelfGrant.body.error, 'owner_protected');
    const ownerSelfRevoke = await requestJson(app, `/api/admin/users/${owner.id}/admin`, {
      method: 'DELETE', token: owner.token, body: {},
    });
    assert.equal(ownerSelfRevoke.status, 403);
    assert.equal(ownerSelfRevoke.body.error, 'owner_protected');
    assert.ok((await requestJson(app, '/api/me', { token: owner.token })).body.user.roles.includes('platform_owner'));
  });

  await t.test('ban revokes sessions, restore works, and user search exposes only safe profiles', async () => {
    const banned = await requestJson(app, `/api/admin/users/${learner.id}/ban`, {
      method: 'POST', token: candidateAdminToken, body: { reason: 'synthetic ban' },
    });
    assert.equal(banned.status, 200, banned.text);
    assert.equal(banned.body.status, 'banned');
    assert.doesNotMatch(banned.text, sensitive);
    assert.equal((await requestJson(app, '/api/me', { token: learner.token })).status, 401);
    const bannedLogin = await requestJson(app, '/api/login', {
      method: 'POST', body: { username: learner.username, password: PASSWORD },
    });
    assert.equal(bannedLogin.status, 401);
    assert.ok(db.rows('auth_sessions').some((row) => row.user_id === learner.id && row.revoked_at));

    const searchBanned = await requestJson(app, '/api/admin/users?query=phase2_learner&status=banned', {
      token: owner.token,
    });
    assert.equal(searchBanned.status, 200, searchBanned.text);
    assert.equal(searchBanned.body.total, 1);
    assert.equal(searchBanned.body.users[0].status, 'banned');
    assert.equal(searchBanned.body.users[0].mustChangePassword, false);
    assert.doesNotMatch(searchBanned.text, sensitive);

    const badQuery = await requestJson(app, '/api/admin/users?pageSize=100', { token: owner.token });
    assert.equal(badQuery.status, 400);

    const restored = await requestJson(app, `/api/admin/users/${learner.id}/unban`, {
      method: 'POST', token: owner.token, body: { reason: 'synthetic restore' },
    });
    assert.equal(restored.status, 200, restored.text);
    assert.equal(restored.body.status, 'active');
    const loginAfterRestore = await requestJson(app, '/api/login', {
      method: 'POST', body: { username: learner.username, password: PASSWORD },
    });
    assert.equal(loginAfterRestore.status, 200, loginAfterRestore.text);
    learner.token = sessionToken(loginAfterRestore);

    const search = await requestJson(app, '/api/admin/users?query=phase2_victim&status=all&page=1&pageSize=20', {
      token: owner.token,
    });
    assert.equal(search.status, 200, search.text);
    assert.equal(search.body.total, 1);
    assert.equal(search.body.users[0].id, victim.id);
    assert.deepEqual(search.body.users[0].roles, ['open']);
    assert.equal(search.body.counts.all, 4);
    assert.doesNotMatch(search.text, sensitive);
  });

  await t.test('user management pins platform owner and administrators to the top', async () => {
    const priority = (entry) => entry.roles.includes('platform_owner') ? 0
      : entry.roles.includes('admin') ? 1 : 2;
    const list = await requestJson(app, '/api/admin/users?status=all&page=1&pageSize=20', { token: owner.token });
    assert.equal(list.status, 200, list.text);
    const priorities = list.body.users.map(priority);
    assert.deepEqual(priorities, [...priorities].sort((a, b) => a - b));
    assert.equal(list.body.users[0].id, owner.id);
    assert.ok(list.body.users[1].roles.includes('admin'));
    assert.doesNotMatch(list.text, sensitive);
    // 置顶作用于整体排序：小分页下第一页仍是所有者，第二页是管理员。
    const firstPage = await requestJson(app, '/api/admin/users?status=all&page=1&pageSize=1', { token: owner.token });
    assert.equal(firstPage.body.users[0].id, owner.id);
    const secondPage = await requestJson(app, '/api/admin/users?status=all&page=2&pageSize=1', { token: owner.token });
    assert.ok(secondPage.body.users[0].roles.includes('admin'));
  });

  await t.test('overview, authorization history, and audit logs are owner/admin scoped', async () => {
    const overview = await requestJson(app, '/api/admin/overview', { token: owner.token });
    assert.equal(overview.status, 200, overview.text);
    assert.equal(overview.body.totalUsers, 4);
    assert.equal(overview.body.activeUsers7d, 4);
    assert.equal(overview.body.newUsers7d, 4);
    assert.equal(overview.body.newUsers30d, 4);
    assert.equal(overview.body.bannedUsers, 0);
    assert.equal(overview.body.administratorCount, 2);
    assert.equal(overview.body.pendingPasswordChanges, 0);
    assert.equal(overview.body.registrations.length, 14);
    assert.equal(overview.body.registrations.reduce((sum, day) => sum + day.count, 0), 4);
    assert.doesNotMatch(overview.text, sensitive);
    const adminOverview = await requestJson(app, '/api/admin/overview', { token: candidateAdminToken });
    assert.equal(adminOverview.status, 200);

    const authorizations = await requestJson(app, '/api/admin/authorizations', { token: owner.token });
    assert.equal(authorizations.status, 200, authorizations.text);
    assert.equal(authorizations.body.administrators.length, 2);
    assert.ok(authorizations.body.administrators.some((user) => user.roles.includes('platform_owner')));
    const historyActions = authorizations.body.history.map((entry) => entry.action);
    assert.ok(historyActions.includes('platform.bootstrap'));
    assert.ok(historyActions.includes('admin.grant'));
    assert.ok(historyActions.includes('admin.revoke'));
    assert.doesNotMatch(authorizations.text, sensitive);

    const audit = await requestJson(app, '/api/admin/audit', { token: candidateAdminToken });
    assert.equal(audit.status, 200, audit.text);
    const actions = new Set(audit.body.entries.map((entry) => entry.action));
    for (const action of ['auth.login', 'admin.grant', 'admin.revoke', 'user.ban', 'user.unban', 'platform.bootstrap']) {
      assert.ok(actions.has(action), `missing audit action ${action}`);
    }
    const bootstrapEntry = audit.body.entries.find((entry) => entry.action === 'platform.bootstrap');
    assert.ok(bootstrapEntry);
    assert.equal(bootstrapEntry.actor, null);
    const banEntry = audit.body.entries.find((entry) => entry.action === 'user.ban' && entry.targetId === learner.id);
    assert.ok(banEntry);
    assert.equal(banEntry.payload.reason, 'synthetic ban');
    assert.equal(banEntry.actor.id, candidate.id);
    assert.doesNotMatch(audit.text, sensitive);

    const revokeCandidate = await requestJson(app, `/api/admin/users/${candidate.id}/admin`, {
      method: 'DELETE', token: owner.token, body: { reason: 'synthetic revoke' },
    });
    assert.equal(revokeCandidate.status, 200, revokeCandidate.text);
    const demoted = await requestJson(app, '/api/admin/overview', { token: candidateAdminToken });
    assert.equal(demoted.status, 403);
    assert.equal(demoted.body.error, 'admin_required');
    assert.equal((await requestJson(app, '/api/me', { token: candidateAdminToken })).status, 200);

    const finalOverview = await requestJson(app, '/api/admin/overview', { token: owner.token });
    assert.equal(finalOverview.body.administratorCount, 1);
    const finalAuthorizations = await requestJson(app, '/api/admin/authorizations', { token: owner.token });
    assert.equal(finalAuthorizations.body.administrators.length, 1);
  });

  await t.test('CSRF origin checks and cookie/session properties remain enforced', async () => {
    const before = db.rows('user_roles').filter((row) => row.user_id === victim.id && row.role === 'admin').length;
    const rejected = await requestJson(app, `/api/admin/users/${victim.id}/admin`, {
      method: 'POST', token: owner.token, origin: 'https://evil.test', body: {},
    });
    assert.equal(rejected.status, 403);
    assert.equal(rejected.body.error, 'origin_forbidden');
    const after = db.rows('user_roles').filter((row) => row.user_id === victim.id && row.role === 'admin').length;
    assert.equal(before, 0);
    assert.equal(after, 0);

    const missingOrigin = await requestJson(app, `/api/admin/users/${learner.id}/ban`, {
      method: 'POST', token: owner.token, origin: null, body: {},
    });
    assert.equal(missingOrigin.status, 403);
    assert.equal(missingOrigin.body.error, 'origin_forbidden');

    const login = await requestJson(app, '/api/admin/login', {
      method: 'POST', body: { username: 'platform_owner', password: OWNER_PASSWORD },
    });
    assert.equal(login.status, 200, login.text);
    const setCookie = login.headers.get('set-cookie');
    assert.match(setCookie, /__Host-cs3_session=[^;]+; Path=\/; HttpOnly; Secure; SameSite=Lax; Max-Age=43200/);
    const token = setCookie.match(/__Host-cs3_session=([^;]+)/)[1];

    const sessions = db.rows('auth_sessions').filter((row) => row.user_id === owner.id && row.revoked_at == null);
    assert.ok(sessions.length > 0);
    for (const session of sessions) {
      assert.ok(Number.isFinite(Date.parse(session.expires_at)));
      assert.ok(Date.parse(session.expires_at) - Date.parse(session.created_at) === 12 * 60 * 60 * 1000);
      assert.match(session.token_digest, /^[0-9a-f]{64}$/);
      assert.notEqual(session.token_digest, token);
    }
  });

  await t.test('banned users are separated and deletion enforces owner, state, and teaching boundaries', async () => {
    const regrant = await requestJson(app, `/api/admin/users/${candidate.id}/admin`, {
      method: 'POST', token: owner.token, body: { reason: 'synthetic delete permission check' },
    });
    assert.equal(regrant.status, 200, regrant.text);

    const activeDelete = await requestJson(app, `/api/admin/users/${learner.id}`, {
      method: 'DELETE', token: owner.token, body: { reason: 'synthetic active delete' },
    });
    assert.equal(activeDelete.status, 409);
    assert.equal(activeDelete.body.error, 'user_not_banned');
    const adminDelete = await requestJson(app, `/api/admin/users/${learner.id}`, {
      method: 'DELETE', token: candidateAdminToken, body: { reason: 'synthetic admin delete' },
    });
    assert.equal(adminDelete.status, 403);
    assert.equal(adminDelete.body.error, 'owner_required');
    const ownerDelete = await requestJson(app, `/api/admin/users/${owner.id}`, {
      method: 'DELETE', token: owner.token, body: {},
    });
    assert.equal(ownerDelete.status, 403);
    assert.equal(ownerDelete.body.error, 'owner_protected');

    const banCandidate = await requestJson(app, `/api/admin/users/${candidate.id}/ban`, {
      method: 'POST', token: owner.token, body: { reason: 'synthetic hidden admin check' },
    });
    assert.equal(banCandidate.status, 200, banCandidate.text);
    const hiddenAdmin = await requestJson(app, '/api/admin/authorizations', { token: owner.token });
    assert.equal(hiddenAdmin.status, 200, hiddenAdmin.text);
    assert.equal(hiddenAdmin.body.administrators.some((entry) => entry.id === candidate.id), false);
    const unbanCandidate = await requestJson(app, `/api/admin/users/${candidate.id}/unban`, {
      method: 'POST', token: owner.token, body: { reason: 'synthetic restore admin' },
    });
    assert.equal(unbanCandidate.status, 200, unbanCandidate.text);

    const banLearner = await requestJson(app, `/api/admin/users/${learner.id}/ban`, {
      method: 'POST', token: owner.token, body: { reason: 'synthetic delete target' },
    });
    assert.equal(banLearner.status, 200, banLearner.text);
    const activeList = await requestJson(app, `/api/admin/users?query=${learner.username}&status=active`, { token: owner.token });
    const bannedList = await requestJson(app, `/api/admin/users?query=${learner.username}&status=banned`, { token: owner.token });
    assert.equal(activeList.body.total, 0);
    assert.equal(bannedList.body.total, 1);
    const csrfDelete = await requestJson(app, `/api/admin/users/${learner.id}`, {
      method: 'DELETE', token: owner.token, origin: 'https://evil.test', body: {},
    });
    assert.equal(csrfDelete.status, 403);
    assert.equal(csrfDelete.body.error, 'origin_forbidden');
    assert.ok(db.rows('users').some((row) => row.id === learner.id));

    const classOwner = await register(app, 'phase2_class_owner');
    await db.from('user_roles').insert({ user_id: classOwner.id, role: 'teacher' }).select('user_id,role');
    const createdClass = await requestJson(app, '/api/classes', {
      method: 'POST', token: classOwner.token, body: { name: 'Delete boundary class' },
    });
    assert.equal(createdClass.status, 201, createdClass.text);
    const classId = createdClass.body.id;
    await requestJson(app, `/api/admin/users/${classOwner.id}/ban`, {
      method: 'POST', token: owner.token, body: { reason: 'synthetic class owner' },
    });
    const ownedClassDelete = await requestJson(app, `/api/admin/users/${classOwner.id}`, {
      method: 'DELETE', token: owner.token, body: {},
    });
    assert.equal(ownedClassDelete.status, 409);
    assert.equal(ownedClassDelete.body.error, 'user_owns_classes');

    const teacherMember = await register(app, 'phase2_teacher_member');
    const membershipInsert = await db.from('class_members').insert({
      class_id: classId, user_id: teacherMember.id, role: 'teacher', joined_at: new Date().toISOString(),
    }).select('class_id,user_id');
    assert.equal(membershipInsert.error, null);
    await requestJson(app, `/api/admin/users/${teacherMember.id}/ban`, {
      method: 'POST', token: owner.token, body: { reason: 'synthetic teacher member' },
    });
    const teachingDelete = await requestJson(app, `/api/admin/users/${teacherMember.id}`, {
      method: 'DELETE', token: owner.token, body: {},
    });
    assert.equal(teachingDelete.status, 409);
    assert.equal(teachingDelete.body.error, 'user_has_teaching_responsibility');

    const rollbackTarget = await register(app, 'phase2_rollback_target');
    await requestJson(app, `/api/admin/users/${rollbackTarget.id}/ban`, {
      method: 'POST', token: owner.token, body: { reason: 'synthetic rollback target' },
    });
    const rollbackRecordId = crypto.randomUUID();
    const rollbackRecord = {
      id: rollbackRecordId,
      owner_id: rollbackTarget.id,
      client_id: 'rollback-client',
      course_id: 'calculus-1',
      section_id: 'limits',
      kind: 'practice',
      payload: { answer: 'keep' },
      deleted: false,
      version: 1,
      client_updated_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    assert.equal((await db.from('learning_records').insert(rollbackRecord)).error, null);
    db.failNext({ table: 'users', operation: 'delete', code: 'XX000' });
    const failedDelete = await requestJson(app, `/api/admin/users/${rollbackTarget.id}`, {
      method: 'DELETE', token: owner.token, body: { reason: 'synthetic rollback' },
    });
    assert.equal(failedDelete.status, 503);
    assert.equal(failedDelete.body.error, 'database_unavailable');
    assert.equal(db.rows('users').find((row) => row.id === rollbackTarget.id)?.status, 'banned');
    assert.deepEqual(db.rows('learning_records').find((row) => row.id === rollbackRecordId), rollbackRecord);
    assert.equal(db.rows('audit_logs').some((row) => row.action === 'user.delete' && row.target_id === rollbackTarget.id), false);
  });

  await t.test('owner deletion removes personal data, preserves audit, and invalidates sessions', async () => {
    const createdClass = await requestJson(app, '/api/classes', {
      method: 'POST', token: owner.token, body: { name: 'Delete cleanup class' },
    });
    assert.equal(createdClass.status, 201, createdClass.text);
    const classId = createdClass.body.id;
    const now = new Date().toISOString();
    const seed = [
      ['learning_records', {
        id: crypto.randomUUID(), owner_id: learner.id, client_id: 'delete-learning', course_id: 'calculus-1',
        section_id: 'limits', kind: 'practice', payload: { answer: 'x' }, deleted: false, version: 1,
        client_updated_at: now, updated_at: now,
      }],
      ['practice_records', {
        id: crypto.randomUUID(), owner_id: learner.id, client_id: 'delete-practice', dataset: 'dynamic',
        payload: { answers: [] }, deleted: false, version: 1, client_updated_at: now, updated_at: now,
      }],
      ['wrong_questions', {
        id: crypto.randomUUID(), owner_id: learner.id, client_id: 'delete-wrong', question_id: 'q1',
        payload: { note: 'x' }, deleted: false, version: 1, client_updated_at: now, updated_at: now,
      }],
      ['lab_progress', {
        id: crypto.randomUUID(), owner_id: learner.id, client_id: 'delete-lab', lab_id: 'derivative',
        payload: { x: 1 }, deleted: false, version: 1, client_updated_at: now, updated_at: now,
      }],
      ['user_preferences', { owner_id: learner.id, payload: { theme: 'dark' }, version: 1, updated_at: now }],
      ['data_migrations', {
        id: crypto.randomUUID(), owner_id: learner.id, kind: 'local', status: 'completed', source_schema: 1,
        mode: 'merge', snapshot: {}, stats: {}, created_at: now, updated_at: now,
      }],
      ['sync_operations', {
        id: crypto.randomUUID(), owner_id: learner.id, idempotency_key: 'delete-sync', dataset: 'learning',
        record_id: 'r1', operation: 'upsert', payload: {}, status: 'completed', created_at: now,
      }],
      ['byok_connections', {
        id: crypto.randomUUID(), owner_id: learner.id, provider: 'synthetic', encrypted_secret: 'cipher', nonce: 'nonce',
        key_version: 'v1', secret_fingerprint: 'fingerprint', last4: '0000', status: 'active', created_at: now, updated_at: now,
      }],
      ['idempotency_keys', {
        owner_id: learner.id, key: 'delete-key', operation: 'synthetic', request_hash: 'hash', response: {}, created_at: now,
      }],
      ['class_members', { class_id: classId, user_id: learner.id, role: 'student', joined_at: now }],
      ['grades', {
        id: crypto.randomUUID(), class_id: classId, student_id: learner.id, teacher_id: owner.id, task_id: null,
        score: 90, feedback: 'synthetic', payload: {}, created_at: now, updated_at: now,
      }],
    ];
    for (const [table, row] of seed) assert.equal((await db.from(table).insert(row)).error, null, table);

    const deleted = await requestJson(app, `/api/admin/users/${learner.id}`, {
      method: 'DELETE', token: owner.token, body: { reason: 'synthetic permanent delete' },
    });
    assert.equal(deleted.status, 200, deleted.text);
    assert.deepEqual(deleted.body, { deleted: true });
    assert.equal(db.rows('users').some((row) => row.id === learner.id), false);
    for (const [table, row] of seed) {
      const key = table === 'user_preferences' || table === 'idempotency_keys' ? 'owner_id'
        : table === 'class_members' ? 'user_id' : table === 'grades' ? 'student_id' : 'owner_id';
      assert.equal(db.rows(table).some((entry) => entry[key] === row[key]), false, table);
    }
    assert.equal(db.rows('auth_sessions').some((row) => row.user_id === learner.id), false);
    assert.equal(db.rows('user_roles').some((row) => row.user_id === learner.id), false);
    const deleteAudit = db.rows('audit_logs').find((row) => row.action === 'user.delete' && row.target_id === learner.id);
    assert.ok(deleteAudit);
    assert.equal(deleteAudit.actor_id, owner.id);
    assert.equal(deleteAudit.payload.reason, 'synthetic permanent delete');
    assert.equal(db.rows('audit_logs').filter((row) => row.actor_id === learner.id).length, 0);
    assert.equal((await requestJson(app, '/api/me', { token: learner.token })).status, 401);
    assert.equal((await requestJson(app, '/api/me', { token: owner.token })).status, 200);
    const afterDelete = await requestJson(app, `/api/admin/users?query=${learner.username}&status=banned`, { token: owner.token });
    assert.equal(afterDelete.body.total, 0);
  });

  await t.test('feedback reaches every admin and the reply returns to the user', async () => {
    const reporter = await register(app, 'phase2_reporter');
    const observer = await register(app, 'phase2_observer');

    const anonymous = await requestJson(app, '/api/feedback', {
      method: 'POST', body: { category: 'content', content: '游客不能提交' },
    });
    assert.equal(anonymous.status, 401);

    const empty = await requestJson(app, '/api/feedback', {
      method: 'POST', token: reporter.token, body: { category: 'content', content: '   ' },
    });
    assert.equal(empty.status, 400);
    assert.equal(empty.body.error, 'invalid_input');

    const submitted = await requestJson(app, '/api/feedback', {
      method: 'POST', token: reporter.token,
      body: { category: 'content', content: '同济第 3 章例 5 的符号写错了', pagePath: '/universities/tongji' },
    });
    assert.equal(submitted.status, 201, submitted.text);
    assert.equal(submitted.body.status, 'open');
    assert.equal(submitted.body.category, 'content');
    assert.equal(submitted.body.reply, null);
    const feedbackId = submitted.body.id;

    // 留出毫秒间隔，使两条反馈的 created_at 可区分（排序断言依赖它）。
    await new Promise((resolve) => setTimeout(resolve, 5));
    const second = await requestJson(app, '/api/feedback', {
      method: 'POST', token: observer.token, body: { category: 'feature', content: '希望增加学习提醒' },
    });
    assert.equal(second.status, 201, second.text);

    const mine = await requestJson(app, '/api/feedback/mine', { token: reporter.token });
    assert.equal(mine.status, 200, mine.text);
    assert.equal(mine.body.length, 1);
    assert.equal(mine.body[0].id, feedbackId);
    assert.equal(mine.body[0].user, undefined);
    const observerMine = await requestJson(app, '/api/feedback/mine', { token: observer.token });
    assert.equal(observerMine.body.length, 1);
    assert.notEqual(observerMine.body[0].id, feedbackId);

    const learnerDenied = await requestJson(app, '/api/admin/feedback', { token: reporter.token });
    assert.equal(learnerDenied.status, 403);
    assert.equal(learnerDenied.body.error, 'admin_required');

    const adminList = await requestJson(app, '/api/admin/feedback?status=all&page=1&pageSize=20', { token: owner.token });
    assert.equal(adminList.status, 200, adminList.text);
    assert.equal(adminList.body.total, 2);
    assert.deepEqual(adminList.body.counts, { all: 2, open: 2, replied: 0 });
    // 待回复在前，同状态内新提交在前。
    assert.equal(adminList.body.entries[0].id, second.body.id);
    assert.equal(adminList.body.entries[1].id, feedbackId);
    assert.equal(adminList.body.entries[1].user.username, reporter.username);
    assert.doesNotMatch(adminList.text, sensitive);

    const emptyReply = await requestJson(app, `/api/admin/feedback/${feedbackId}/reply`, {
      method: 'POST', token: owner.token, body: { reply: '' },
    });
    assert.equal(emptyReply.status, 400);

    const replied = await requestJson(app, `/api/admin/feedback/${feedbackId}/reply`, {
      method: 'POST', token: owner.token, body: { reply: '已核对并修订，感谢反馈。' },
    });
    assert.equal(replied.status, 200, replied.text);
    assert.equal(replied.body.status, 'replied');
    assert.equal(replied.body.reply, '已核对并修订，感谢反馈。');
    assert.equal(replied.body.repliedByName, 'platform_owner');

    const duplicate = await requestJson(app, `/api/admin/feedback/${feedbackId}/reply`, {
      method: 'POST', token: owner.token, body: { reply: '重复回复' },
    });
    assert.equal(duplicate.status, 409);
    assert.equal(duplicate.body.error, 'already_replied');

    const missing = await requestJson(app, '/api/admin/feedback/00000000-0000-4000-8000-000000000099/reply', {
      method: 'POST', token: owner.token, body: { reply: 'x' },
    });
    assert.equal(missing.status, 404);

    const mineAfter = await requestJson(app, '/api/feedback/mine', { token: reporter.token });
    assert.equal(mineAfter.body[0].status, 'replied');
    assert.equal(mineAfter.body[0].reply, '已核对并修订，感谢反馈。');

    const openOnly = await requestJson(app, '/api/admin/feedback?status=open', { token: owner.token });
    assert.equal(openOnly.body.total, 1);
    assert.equal(openOnly.body.entries[0].id, second.body.id);

    const audit = await requestJson(app, '/api/admin/audit', { token: owner.token });
    assert.ok(audit.body.entries.some((entry) => entry.action === 'feedback.reply' && entry.targetId === feedbackId));

    // 删除账号时一并清除该账号的反馈，已回复的其他反馈不受影响。
    const banObserver = await requestJson(app, `/api/admin/users/${observer.id}/ban`, {
      method: 'POST', token: owner.token, body: { reason: 'synthetic feedback cleanup' },
    });
    assert.equal(banObserver.status, 200, banObserver.text);
    const cleanup = await requestJson(app, `/api/admin/users/${observer.id}`, {
      method: 'DELETE', token: owner.token, body: {},
    });
    assert.equal(cleanup.status, 200, cleanup.text);
    assert.equal(db.rows('feedback').some((row) => row.user_id === observer.id), false);
    assert.ok(db.rows('feedback').some((row) => row.id === feedbackId));
  });
});
