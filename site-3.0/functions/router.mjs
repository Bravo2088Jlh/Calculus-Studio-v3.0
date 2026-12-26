import {
  AppError, applicationPath, errorJson, json, readJson, requireTrustedOrigin, rows,
} from './http.mjs';
import { canonicalUsername, isUuid, validatePassword } from './validate.mjs';
import { hashPassword, verifyPassword, verifyPasswordAgainstDummy } from './passwords.mjs';
import {
  SESSION_TTL_MS, clearSessionCookie, createSession, revokeAllSessions, revokeSession, sessionCookie, validateSession,
} from './sessions.mjs';
import { consume } from './limiter.mjs';
import {
  audit, hasRole, isAdmin, loadPrincipal, requireClassMember, requireClassTeacher,
} from './permissions.mjs';
import {
  bootstrapOwner, deleteUser, getAuditLog, getAuthorizations, getOverview, grantAdmin,
  listUsers as listAdminUsers, revokeAdmin, setUserStatus,
} from './admin.mjs';
import { DATASETS, savePreferences, syncBatch, syncSnapshot } from './records.mjs';
import { listFeedback, myFeedback, replyFeedback, submitFeedback } from './feedback.mjs';
import {
  byokState, deleteByokConnection, saveByokConnection, startAiChat, testByokConnection,
} from './aiChat.mjs';

const SESSION_TTL_SECONDS = Math.floor(SESSION_TTL_MS / 1000);
const MAX_CLASS_NAME = 120;
const MAX_TEXT = 4000;

class SessionRequired extends Error {
  constructor(state) {
    super('login_required');
    this.state = state;
  }
}

function fail(code, status) {
  throw new AppError(code, status);
}

function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function text(value, maxLength, code = 'invalid_input') {
  if (typeof value !== 'string') fail(code, 400);
  const cleaned = value.trim();
  if (!cleaned || [...cleaned].length > maxLength) fail(code, 400);
  return cleaned;
}

function optionalText(value, maxLength) {
  if (value == null) return '';
  if (typeof value !== 'string' || [...value].length > maxLength) fail('invalid_input', 400);
  return value.trim();
}

function timestamp(value) {
  if (typeof value !== 'string' || !Number.isFinite(Date.parse(value))) fail('invalid_input', 400);
  return new Date(value).toISOString();
}

function retryAfter(result) {
  return { 'retry-after': String(Math.max(1, Math.ceil(result.retryAfterMs / 1000))) };
}

async function requireSession(db, request) {
  const result = await validateSession(db, request);
  if (result.state !== 'valid') throw new SessionRequired(result.state);
  return result.session;
}

async function principalFor(db, request) {
  const session = await requireSession(db, request);
  try {
    return await loadPrincipal(db, session.userId);
  } catch (error) {
    if (error instanceof AppError) throw new SessionRequired('invalid');
    throw error;
  }
}

function unauthorized(state) {
  return state === 'invalid'
    ? errorJson('login_required', 401, { 'set-cookie': clearSessionCookie() })
    : errorJson('login_required', 401);
}

async function register(db, request) {
  const body = await readJson(request);
  const username = canonicalUsername(body?.username);
  const password = validatePassword(body?.password);
  const limit = await consume(db, 'register', username);
  if (!limit.allowed) return errorJson('rate_limited', 429, retryAfter(limit));
  const existing = rows(await db.from('users').select('id').eq('username', username).limit(1));
  if (existing.length > 0) return errorJson('username_taken', 409);
  const derived = await hashPassword(password);
  const id = crypto.randomUUID();
  const created = rows(await db.from('users').insertIfAbsent({
    id,
    username,
    display_name: username,
    password_salt: derived.salt,
    password_hash: derived.hash,
    password_iterations: derived.iterations,
    status: 'active',
    created_at: new Date().toISOString(),
  }, { onConflict: 'username' }).select('id,username,display_name,created_at'));
  if (created.length !== 1) return errorJson('username_taken', 409);
  rows(await db.from('user_roles').insert({ user_id: id, role: 'open' }).select('user_id,role'));
  const { token } = await createSession(db, id);
  return json({ user: created[0], roles: ['open'] }, 201, {
    'set-cookie': sessionCookie(token, SESSION_TTL_SECONDS),
  });
}

async function verifyCredentials(db, username, password) {
  const found = rows(await db.from('users')
    .select('id,username,display_name,status,password_salt,password_hash,password_iterations')
    .eq('username', username).limit(1));
  if (found.length !== 1) {
    await verifyPasswordAgainstDummy(password);
    return null;
  }
  const user = found[0];
  const ok = await verifyPassword(password, {
    salt: user.password_salt, hash: user.password_hash, iterations: user.password_iterations,
  });
  if (!ok || user.status !== 'active') return null;
  return user;
}

async function startSession(db, principal, scope) {
  const { token, digest } = await createSession(db, principal.id);
  try {
    await audit(db, principal, 'auth.login', 'user', principal.id, { scope });
  } catch (error) {
    try {
      await revokeSession(db, digest);
    } catch {
      // Keep the original audit failure; the cookie is never returned without a recorded login.
    }
    throw error;
  }
  return token;
}

async function login(db, request) {
  const body = await readJson(request);
  const username = canonicalUsername(body?.username);
  const limit = await consume(db, 'login', username);
  if (!limit.allowed) return errorJson('rate_limited', 429, retryAfter(limit));
  if (typeof body?.password !== 'string' || !body.password || new TextEncoder().encode(body.password).length > 256) {
    fail('invalid_input', 400);
  }
  const user = await verifyCredentials(db, username, body.password);
  if (!user) return errorJson('invalid_credentials', 401);
  const principal = await loadPrincipal(db, user.id);
  const token = await startSession(db, principal, 'user');
  return json({ user: principal }, 200, { 'set-cookie': sessionCookie(token, SESSION_TTL_SECONDS) });
}

async function adminLogin(db, request) {
  const body = await readJson(request);
  const username = canonicalUsername(body?.username);
  const limit = await consume(db, 'adminLogin', username);
  if (!limit.allowed) return errorJson('rate_limited', 429, retryAfter(limit));
  if (typeof body?.password !== 'string' || !body.password || new TextEncoder().encode(body.password).length > 256) {
    fail('invalid_input', 400);
  }
  const user = await verifyCredentials(db, username, body.password);
  if (!user) return errorJson('invalid_credentials', 401);
  const principal = await loadPrincipal(db, user.id);
  if (!isAdmin(principal)) return errorJson('admin_required', 403);
  const token = await startSession(db, principal, 'admin');
  return json({ user: principal }, 200, { 'set-cookie': sessionCookie(token, SESSION_TTL_SECONDS) });
}

async function logout(db, request) {
  const result = await validateSession(db, request);
  if (result.state === 'valid') {
    try {
      await revokeSession(db, result.session.digest);
    } catch {
      return errorJson('logout_unconfirmed', 503);
    }
  }
  return json({ ok: true }, 200, { 'set-cookie': clearSessionCookie() });
}

async function changePassword(db, principal, request) {
  const body = await readJson(request);
  if (typeof body?.currentPassword !== 'string' || !body.currentPassword
      || new TextEncoder().encode(body.currentPassword).length > 256) {
    fail('invalid_input', 400);
  }
  const newPassword = validatePassword(body?.newPassword);
  const limit = await consume(db, 'password', principal.username);
  if (!limit.allowed) return errorJson('rate_limited', 429, retryAfter(limit));
  const users = rows(await db.from('users')
    .select('id,password_salt,password_hash,password_iterations').eq('id', principal.id).limit(1));
  if (users.length !== 1) fail('login_required', 401);
  const valid = await verifyPassword(body.currentPassword, {
    salt: users[0].password_salt, hash: users[0].password_hash, iterations: users[0].password_iterations,
  });
  if (!valid) return errorJson('invalid_credentials', 401);
  const derived = await hashPassword(newPassword);
  const updated = rows(await db.from('users').update({
    password_salt: derived.salt,
    password_hash: derived.hash,
    password_iterations: derived.iterations,
    must_change_password: false,
  }).eq('id', principal.id).select('id'));
  if (updated.length !== 1) fail('service_unavailable', 503);
  await revokeAllSessions(db, principal.id);
  const { token } = await createSession(db, principal.id);
  await audit(db, principal, 'user.password.change', 'user', principal.id);
  const next = await loadPrincipal(db, principal.id);
  return json({ ok: true, user: next }, 200, {
    'set-cookie': sessionCookie(token, SESSION_TTL_SECONDS),
  });
}

async function listClasses(db, principal) {
  const owned = rows(await db.from('classes').select('*').eq('owner_teacher_id', principal.id)
    .eq('archived', false).order('created_at', { ascending: false }).limit(100));
  const memberships = rows(await db.from('class_members').select('class_id,role')
    .eq('user_id', principal.id).limit(100));
  const classes = new Map(owned.map((item) => [item.id, { ...item, role: 'teacher' }]));
  for (const membership of memberships) {
    if (classes.has(membership.class_id)) continue;
    const found = rows(await db.from('classes').select('*').eq('id', membership.class_id).limit(1));
    if (found[0] && !found[0].archived) classes.set(found[0].id, { ...found[0], role: membership.role });
  }
  return [...classes.values()].sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
}

async function createClass(db, principal, request) {
  if (!hasRole(principal, 'teacher') && !isAdmin(principal)) fail('forbidden', 403);
  const body = await readJson(request);
  const now = new Date().toISOString();
  const created = rows(await db.from('classes').insert({
    id: crypto.randomUUID(),
    name: text(body?.name, MAX_CLASS_NAME),
    description: optionalText(body?.description, MAX_TEXT),
    owner_teacher_id: principal.id,
    archived: false,
    created_at: now,
    updated_at: now,
  }).select('*'));
  await audit(db, principal, 'class.create', 'class', created[0].id, { name: created[0].name });
  return json({ ...created[0], role: 'teacher' }, 201);
}

async function getClass(db, principal, classId) {
  const access = await requireClassMember(db, principal, classId);
  return json({ ...access.classroom, role: access.role });
}

async function listMembers(db, principal, classId) {
  await requireClassTeacher(db, principal, classId);
  const members = rows(await db.from('class_members').select('class_id,user_id,role,joined_at')
    .eq('class_id', classId).order('joined_at', { ascending: true }).limit(200));
  const result = [];
  for (const member of members) {
    const users = rows(await db.from('users').select('id,username,display_name,status')
      .eq('id', member.user_id).limit(1));
    if (users[0]) result.push({ ...member, user: users[0] });
  }
  return json(result);
}

async function addMember(db, principal, classId, request) {
  await requireClassTeacher(db, principal, classId);
  const body = await readJson(request);
  if (!isUuid(body?.userId) || !['student', 'teacher'].includes(body?.role)) fail('invalid_input', 400);
  const users = rows(await db.from('users').select('id,status').eq('id', body.userId).limit(1));
  if (users.length !== 1 || users[0].status !== 'active') fail('not_found', 404);
  const existing = rows(await db.from('class_members').select('role')
    .eq('class_id', classId).eq('user_id', body.userId).limit(1));
  if (existing.length === 1) {
    const updated = rows(await db.from('class_members').update({ role: body.role })
      .eq('class_id', classId).eq('user_id', body.userId).select('class_id,user_id,role,joined_at'));
    await audit(db, principal, 'class.member.update', 'class', classId, { userId: body.userId, role: body.role });
    return json(updated[0]);
  }
  const created = rows(await db.from('class_members').insert({
    class_id: classId, user_id: body.userId, role: body.role, joined_at: new Date().toISOString(),
  }).select('class_id,user_id,role,joined_at'));
  await audit(db, principal, 'class.member.add', 'class', classId, { userId: body.userId, role: body.role });
  return json(created[0], 201);
}

async function listTasks(db, principal, classId) {
  await requireClassMember(db, principal, classId);
  const tasks = rows(await db.from('teaching_tasks').select('*').eq('class_id', classId)
    .order('created_at', { ascending: false }).limit(200));
  return json(tasks);
}

async function createTask(db, principal, classId, request) {
  await requireClassTeacher(db, principal, classId);
  const body = await readJson(request);
  const now = new Date().toISOString();
  const created = rows(await db.from('teaching_tasks').insert({
    id: crypto.randomUUID(),
    class_id: classId,
    teacher_id: principal.id,
    title: text(body?.title, 200),
    description: optionalText(body?.description, MAX_TEXT),
    due_at: body?.dueAt ? timestamp(body.dueAt) : null,
    payload: isRecord(body?.payload) ? body.payload : {},
    created_at: now,
    updated_at: now,
  }).select('*'));
  await audit(db, principal, 'task.create', 'teaching_task', created[0].id, { classId });
  return json(created[0], 201);
}

async function listGrades(db, principal, classId) {
  await requireClassTeacher(db, principal, classId);
  const grades = rows(await db.from('grades').select('*').eq('class_id', classId)
    .order('updated_at', { ascending: false }).limit(500));
  return json(grades);
}

async function myGrades(db, principal) {
  const grades = rows(await db.from('grades').select('*').eq('student_id', principal.id)
    .order('updated_at', { ascending: false }).limit(500));
  return json(grades);
}

async function createGrade(db, principal, classId, request) {
  await requireClassTeacher(db, principal, classId);
  const body = await readJson(request);
  if (!isUuid(body?.studentId) || !Number.isInteger(body?.score) || body.score < 0 || body.score > 100) {
    fail('invalid_input', 400);
  }
  if (body.taskId != null && !isUuid(body.taskId)) fail('invalid_input', 400);
  const membership = rows(await db.from('class_members').select('role')
    .eq('class_id', classId).eq('user_id', body.studentId).limit(1));
  if (membership.length !== 1 || membership[0].role !== 'student') fail('not_found', 404);
  if (body.taskId) {
    const tasks = rows(await db.from('teaching_tasks').select('id').eq('id', body.taskId).eq('class_id', classId).limit(1));
    if (tasks.length !== 1) fail('not_found', 404);
  }
  const now = new Date().toISOString();
  const created = rows(await db.from('grades').insert({
    id: crypto.randomUUID(), class_id: classId, student_id: body.studentId, teacher_id: principal.id,
    task_id: body.taskId ?? null, score: body.score, feedback: optionalText(body?.feedback, MAX_TEXT),
    payload: isRecord(body?.payload) ? body.payload : {}, created_at: now, updated_at: now,
  }).select('*'));
  await audit(db, principal, 'grade.create', 'grade', created[0].id, { classId, studentId: body.studentId });
  return json(created[0], 201);
}

async function exportMigration(db, principal) {
  const snapshot = await syncSnapshot(db, principal);
  const now = new Date().toISOString();
  const created = rows(await db.from('data_migrations').insert({
    id: crypto.randomUUID(), owner_id: principal.id, kind: 'export', status: 'completed',
    source_schema: 1, mode: 'merge', snapshot, stats: { datasets: Object.keys(snapshot.datasets).length },
    error_code: null, created_at: now, updated_at: now,
  }).select('*'));
  return json({ id: created[0].id, status: created[0].status, snapshot }, 201);
}

async function importMigration(db, principal, request) {
  const body = await readJson(request);
  const snapshot = body?.snapshot;
  if (!isRecord(snapshot) || snapshot.schemaVersion !== 1 || !isRecord(snapshot.datasets)) fail('invalid_input', 400);
  if (snapshot.preferences != null && (!isRecord(snapshot.preferences) || !isRecord(snapshot.preferences.payload))) {
    fail('invalid_input', 400);
  }
  if (body?.mode !== 'merge') fail('invalid_input', 400);
  const now = new Date().toISOString();
  const migrationId = crypto.randomUUID();
  const operations = [];
  for (const [dataset, records] of Object.entries(snapshot.datasets)) {
    if (!DATASETS[dataset] || !Array.isArray(records)) fail('invalid_input', 400);
    records.forEach((record, index) => {
      if (!isRecord(record) || typeof record.clientId !== 'string' || !isRecord(record.payload)) fail('invalid_input', 400);
      operations.push({
        idempotencyKey: `migration:${migrationId}:${dataset}:${index}`,
        dataset,
        clientId: record.clientId,
        // Record IDs are global within a dataset table. Allocate destination IDs
        // instead of colliding with the source owner's rows; clientId provides merge identity.
        classId: null,
        deleted: record.deleted === true,
        clientUpdatedAt: record.clientUpdatedAt ?? snapshot.generatedAt ?? now,
        payload: record.payload,
        ...Object.fromEntries(DATASETS[dataset].fields.map((field) => [
          field === 'dataset' ? 'sourceDataset' : field,
          dataset === 'practice' && field === 'dataset' ? record.sourceDataset : record[field],
        ])),
      });
    });
  }
  if (operations.length > 5000) fail('invalid_input', 400);
  rows(await db.from('data_migrations').insert({
    id: migrationId, owner_id: principal.id, kind: 'import', status: 'running',
    source_schema: 1, mode: 'merge', snapshot: null, stats: null, error_code: null,
    created_at: now, updated_at: now,
  }).select('*'));
  try {
    let applied = 0;
    let conflicts = 0;
    for (let index = 0; index < operations.length; index += 100) {
      const result = await syncBatch(db, principal, { operations: operations.slice(index, index + 100) });
      applied += result.applied;
      conflicts += result.conflicts;
    }
    const stats = { received: operations.length, applied, conflicts };
    if (isRecord(snapshot.preferences)) {
      const current = rows(await db.from('user_preferences').select('*').eq('owner_id', principal.id).limit(1));
      await savePreferences(db, principal, {
        payload: { ...(current[0]?.payload ?? {}), ...snapshot.preferences.payload },
        baseVersion: current[0]?.version,
      });
      stats.preferencesImported = true;
    }
    const updated = rows(await db.from('data_migrations').update({
      status: 'completed', stats, updated_at: new Date().toISOString(),
    }).eq('id', migrationId).eq('owner_id', principal.id).select('*'));
    await audit(db, principal, 'migration.import', 'migration', migrationId, stats);
    return json({ id: migrationId, status: updated[0].status, stats }, 201);
  } catch (error) {
    const code = error instanceof AppError ? error.code : 'migration_failed';
    try {
      await db.from('data_migrations').update({
        status: 'failed', error_code: code, updated_at: new Date().toISOString(),
      }).eq('id', migrationId).eq('owner_id', principal.id).select('id');
    } catch {
      // Preserve the original import failure when recording the failure also fails.
    }
    throw error;
  }
}

async function getMigration(db, principal, migrationId) {
  if (!isUuid(migrationId)) fail('not_found', 404);
  const found = rows(await db.from('data_migrations').select('*')
    .eq('id', migrationId).eq('owner_id', principal.id).limit(1));
  if (found.length !== 1) fail('not_found', 404);
  return json(found[0]);
}

async function route(db, request, origin, bootstrapToken, injectedDeps) {
  requireTrustedOrigin(request, origin);
  const deps = { secretBox: null, fetchImpl: null, now: () => Date.now(), ...injectedDeps };
  const path = applicationPath(request);
  const method = request.method;

  if (path === '/api/health' && method === 'GET') {
    return json({
      ok: true,
      service: 'calculus-studio-3.0',
      phase: '2A',
      schemaVersion: 1,
      ai: {
        transport: 'byok',
        inference: deps.secretBox?.ready === true ? 'enabled' : 'encryption_secret_missing',
        masterKeyStatus: deps.secretKeyStatus ?? 'unknown',
      },
    });
  }
  if (path === '/api/register' && method === 'POST') return register(db, request);
  if (path === '/api/login' && method === 'POST') return login(db, request);
  if (path === '/api/logout' && method === 'POST') return logout(db, request);
  if (path === '/api/admin/bootstrap' && method === 'POST') {
    return bootstrapOwner(db, request, typeof bootstrapToken === 'function' ? bootstrapToken() : bootstrapToken);
  }
  if (path === '/api/admin/login' && method === 'POST') return adminLogin(db, request);

  const principal = await principalFor(db, request);

  if (principal.mustChangePassword && path !== '/api/me' && path !== '/api/me/password') {
    fail('password_change_required', 403);
  }
  if (path === '/api/me' && method === 'GET') return json({ user: principal });
  if (path === '/api/me/password' && method === 'PUT') return changePassword(db, principal, request);
  if (path === '/api/classes' && method === 'GET') return json(await listClasses(db, principal));
  if (path === '/api/classes' && method === 'POST') return createClass(db, principal, request);

  const classMatch = path.match(/^\/api\/classes\/([0-9a-f-]{36})$/i);
  if (classMatch && method === 'GET') return getClass(db, principal, classMatch[1]);
  const membersMatch = path.match(/^\/api\/classes\/([0-9a-f-]{36})\/members$/i);
  if (membersMatch && method === 'GET') return listMembers(db, principal, membersMatch[1]);
  if (membersMatch && method === 'POST') return addMember(db, principal, membersMatch[1], request);
  const tasksMatch = path.match(/^\/api\/classes\/([0-9a-f-]{36})\/tasks$/i);
  if (tasksMatch && method === 'GET') return listTasks(db, principal, tasksMatch[1]);
  if (tasksMatch && method === 'POST') return createTask(db, principal, tasksMatch[1], request);
  const gradesMatch = path.match(/^\/api\/classes\/([0-9a-f-]{36})\/grades$/i);
  if (gradesMatch && method === 'GET') return listGrades(db, principal, gradesMatch[1]);
  if (gradesMatch && method === 'POST') return createGrade(db, principal, gradesMatch[1], request);

  if (path === '/api/me/grades' && method === 'GET') return myGrades(db, principal);
  if (path === '/api/sync/snapshot' && method === 'GET') return json(await syncSnapshot(db, principal));
  if (path === '/api/sync/batch' && method === 'POST') return json(await syncBatch(db, principal, await readJson(request)));
  if (path === '/api/preferences' && method === 'PUT') {
    const saved = await savePreferences(db, principal, await readJson(request));
    return json({ payload: saved.payload, version: Number(saved.version), updatedAt: saved.updated_at });
  }

  if (path === '/api/feedback' && method === 'POST') return submitFeedback(db, principal, request);
  if (path === '/api/feedback/mine' && method === 'GET') return myFeedback(db, principal);

  if (path === '/api/migrations/export' && method === 'POST') return exportMigration(db, principal);
  if (path === '/api/migrations/import' && method === 'POST') return importMigration(db, principal, request);
  const migrationMatch = path.match(/^\/api\/migrations\/([0-9a-f-]{36})$/i);
  if (migrationMatch && method === 'GET') return getMigration(db, principal, migrationMatch[1]);

  if ((path === '/api/ai/state' || path === '/api/ai/byok') && method === 'GET') {
    return byokState(db, principal, deps);
  }
  if (path === '/api/ai/byok' && (method === 'PUT' || method === 'POST')) {
    return saveByokConnection(db, principal, request, deps);
  }
  if (path === '/api/ai/byok' && method === 'DELETE') return deleteByokConnection(db, principal, request, deps);
  if (path === '/api/ai/byok/test' && method === 'POST') return testByokConnection(db, principal, request, deps);
  // 聊天接口自行返回 SSE Response，不经过 json()，也不做额外包装。
  if (path === '/api/ai/chat' && method === 'POST') return startAiChat(db, principal, request, deps);

  if (path === '/api/admin/overview' && method === 'GET') return getOverview(db, principal);
  if (path === '/api/admin/users' && method === 'GET') return listAdminUsers(db, principal, request);
  const userMatch = path.match(/^\/api\/admin\/users\/([0-9a-f-]{36})$/i);
  if (userMatch && method === 'DELETE') return deleteUser(db, principal, userMatch[1], request);
  const statusMatch = path.match(/^\/api\/admin\/users\/([0-9a-f-]{36})\/(ban|unban)$/i);
  if (statusMatch && method === 'POST') {
    return setUserStatus(db, principal, statusMatch[1], request, statusMatch[2].toLowerCase() === 'ban' ? 'banned' : 'active');
  }
  if (path === '/api/admin/authorizations' && method === 'GET') return getAuthorizations(db, principal);
  const adminMatch = path.match(/^\/api\/admin\/users\/([0-9a-f-]{36})\/admin$/i);
  if (adminMatch && method === 'POST') return grantAdmin(db, principal, adminMatch[1], request);
  if (adminMatch && method === 'DELETE') return revokeAdmin(db, principal, adminMatch[1], request);
  if (path === '/api/admin/audit' && method === 'GET') return getAuditLog(db, principal);
  if (path === '/api/admin/feedback' && method === 'GET') return listFeedback(db, principal, request);
  const feedbackReplyMatch = path.match(/^\/api\/admin\/feedback\/([0-9a-f-]{36})\/reply$/i);
  if (feedbackReplyMatch && method === 'POST') return replyFeedback(db, principal, feedbackReplyMatch[1], request);

  if (/^\/api\/(?:me|classes|sync|preferences|migrations|feedback|ai|admin)(?:\/|$)/.test(path)
      || /^\/api\/(?:register|login|logout)$/.test(path)) {
    fail('method_not_allowed', 405);
  }
  fail('not_found', 404);
}

export function createApplication({ db, origin, bootstrapToken, deps }) {
  return async function handle(ctx) {
    try {
      return await route(db, ctx.request, typeof origin === 'function' ? origin() : origin, bootstrapToken, deps);
    } catch (error) {
      if (error instanceof SessionRequired) return unauthorized(error.state);
      if (error instanceof AppError) return errorJson(error.code, error.status);
      return errorJson('service_unavailable', 503);
    }
  };
}
