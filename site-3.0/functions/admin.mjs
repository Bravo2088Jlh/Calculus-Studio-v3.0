// 管理员后台的数据面：总览、用户检索、封禁/恢复、所有者授权与操作日志。
// 所有入口都在服务端重新校验 principal；这里不处理 Cookie，也不返回口令派生数据。
import { AppError, json, readJson, rows } from './http.mjs';
import { consume } from './limiter.mjs';
import { hashPassword, timingSafeEqual } from './passwords.mjs';
import { revokeAllSessions, sha256Hex } from './sessions.mjs';
import { canonicalUsername, isUuid, validatePassword } from './validate.mjs';
import {
  audit, isPlatformOwner, requireAdmin, requireOwner,
} from './permissions.mjs';

const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_USERS = 5000;
const QUERY_PAGE = 1000;
const MAX_AUDIT = 300;
const MAX_SEARCH = 64;
const MAX_REASON = 300;
const MAX_DELETE_SNAPSHOT = 100_000;
const DELETE_CLEANUP = [
  { table: 'auth_sessions', column: 'user_id', projection: 'token_digest' },
  { table: 'user_roles', column: 'user_id', projection: 'user_id,role' },
  { table: 'class_members', column: 'user_id', projection: 'class_id,user_id' },
  { table: 'learning_records', column: 'owner_id', projection: 'id' },
  { table: 'practice_records', column: 'owner_id', projection: 'id' },
  { table: 'wrong_questions', column: 'owner_id', projection: 'id' },
  { table: 'lab_progress', column: 'owner_id', projection: 'id' },
  { table: 'user_preferences', column: 'owner_id', projection: 'owner_id' },
  { table: 'data_migrations', column: 'owner_id', projection: 'id' },
  { table: 'sync_operations', column: 'owner_id', projection: 'id' },
  { table: 'byok_connections', column: 'owner_id', projection: 'id' },
  { table: 'idempotency_keys', column: 'owner_id', projection: 'owner_id,key' },
  { table: 'grades', column: 'student_id', projection: 'id' },
  { table: 'feedback', column: 'user_id', projection: 'id' },
];

const ADMIN_ROLES = new Set(['admin', 'platform_owner']);

function fail(code, status) {
  throw new AppError(code, status);
}

function optionalReason(value) {
  if (value == null) return '';
  if (typeof value !== 'string' || [...value].length > MAX_REASON) fail('invalid_input', 400);
  return value.trim();
}

function profile(row, roles, lastLoginAt = null) {
  return {
    id: row.id,
    username: row.username,
    displayName: row.display_name ?? row.username,
    status: row.status,
    createdAt: row.created_at,
    mustChangePassword: row.must_change_password === true,
    roles: [...roles],
    lastLoginAt,
  };
}

function publicProfile(user, roles, loginAt = null) {
  return {
    id: user.id,
    username: user.username,
    displayName: user.displayName,
    status: user.status,
    createdAt: user.createdAt,
    mustChangePassword: user.mustChangePassword === true,
    roles: [...roles],
    lastLoginAt: loginAt,
  };
}

async function loadDirectory(db) {
  const users = await selectAll(db, 'users',
    'id,username,display_name,status,created_at,must_change_password',
    { order: { column: 'created_at', ascending: false }, max: MAX_USERS });
  const roleRows = await selectAll(db, 'user_roles', 'user_id,role', { max: MAX_USERS * 2 });
  const rolesByUser = new Map();
  for (const row of roleRows) {
    if (!rolesByUser.has(row.user_id)) rolesByUser.set(row.user_id, []);
    rolesByUser.get(row.user_id).push(row.role);
  }
  return users.map((row) => profile(row, rolesByUser.get(row.id) ?? []));
}

async function loadSnapshot(db) {
  const users = await loadDirectory(db);
  const sessions = await selectAll(db, 'auth_sessions', 'user_id,created_at',
    { order: { column: 'created_at', ascending: false }, max: MAX_USERS * 2 });
  const lastLogin = new Map();
  for (const session of sessions) {
    if (!lastLogin.has(session.user_id)) lastLogin.set(session.user_id, session.created_at);
  }
  return {
    users: users.map((user) => ({ ...user, lastLoginAt: lastLogin.get(user.id) ?? null })),
    sessions,
  };
}

async function readTarget(db, userId) {
  if (!isUuid(userId)) fail('not_found', 404);
  const users = rows(await db.from('users')
    .select('id,username,display_name,status,created_at,must_change_password').eq('id', userId).limit(1));
  if (users.length !== 1) fail('not_found', 404);
  const roleRows = rows(await db.from('user_roles').select('role').eq('user_id', userId).limit(10));
  return profile(users[0], roleRows.map((row) => row.role));
}

async function lastLoginAt(db, userId) {
  const found = rows(await db.from('auth_sessions').select('created_at')
    .eq('user_id', userId).order('created_at', { ascending: false }).limit(1));
  return found[0]?.created_at ?? null;
}

// 所有者不可被任何管理员改动；管理员之间也不能互相封禁或授权；任何人都不能封禁自己。
function assertManageable(principal, target) {
  if (target.roles.includes('platform_owner')) fail('owner_protected', 403);
  if (target.id === principal.id) fail('self_protected', 403);
  if (target.roles.includes('admin') && !isPlatformOwner(principal)) fail('admin_protected', 403);
}

function isAdministrator(entry) {
  return entry.roles.some((role) => ADMIN_ROLES.has(role));
}

// 用户列表按角色置顶：平台所有者 → 管理员 → 普通用户，同组内保持原顺序（注册时间倒序）。
function rolePriority(entry) {
  if (entry.roles.includes('platform_owner')) return 0;
  if (entry.roles.includes('admin')) return 1;
  return 2;
}

function utcDay(ms) {
  return new Date(ms).toISOString().slice(0, 10);
}

// 托管数据库单次查询上限 1000 行，超过会直接失败；目录按页合并，保持原有总上限。
async function selectAll(db, table, columns, { order = null, max, filters = [] }) {
  const collected = [];
  for (let offset = 0; offset < max; offset += QUERY_PAGE) {
    const upper = Math.min(offset + QUERY_PAGE, max) - 1;
    let query = db.from(table).select(columns).range(offset, upper);
    for (const filter of filters) query = query.eq(filter.column, filter.value);
    if (order) query = query.order(order.column, { ascending: order.ascending });
    const page = rows(await query);
    collected.push(...page);
    if (page.length < upper - offset + 1) break;
  }
  return collected;
}

export async function bootstrapOwner(db, request, configuredToken) {
  const body = await readJson(request);
  if (typeof configuredToken !== 'string' || configuredToken.length < 32) {
    fail('bootstrap_not_configured', 503);
  }
  const username = canonicalUsername(body?.username);
  const password = validatePassword(body?.password);
  if (typeof body?.token !== 'string' || body.token.length === 0 || body.token.length > 512) {
    fail('bootstrap_denied', 403);
  }
  const limit = await consume(db, 'bootstrap', 'global');
  if (!limit.allowed) {
    return json({ error: 'rate_limited' }, 429, {
      'retry-after': String(Math.max(1, Math.ceil(limit.retryAfterMs / 1000))),
    });
  }
  const providedDigest = await sha256Hex(body.token);
  const expectedDigest = await sha256Hex(configuredToken);
  if (!timingSafeEqual(providedDigest, expectedDigest)) fail('bootstrap_denied', 403);

  const claimedOwner = rows(await db.from('platform_state')
    .select('value').eq('key', 'owner_user_id').limit(1));
  if (claimedOwner.length > 0) fail('owner_exists', 409);
  const existing = rows(await db.from('users').select('id').eq('username', username).limit(1));
  if (existing.length > 0) fail('username_taken', 409);

  const derived = await hashPassword(password);
  const userId = crypto.randomUUID();
  const now = new Date().toISOString();
  const claimed = rows(await db.from('platform_state').insertIfAbsent({
    key: 'owner_user_id', value: userId, updated_at: now,
  }, { onConflict: 'key' }).select('key'));
  if (claimed.length !== 1) fail('owner_exists', 409);

  try {
    const created = rows(await db.from('users').insertIfAbsent({
      id: userId,
      username,
      display_name: username,
      password_salt: derived.salt,
      password_hash: derived.hash,
      password_iterations: derived.iterations,
      status: 'active',
      must_change_password: true,
      created_at: now,
    }, { onConflict: 'username' }).select('id,username,created_at'));
    if (created.length !== 1) fail('username_taken', 409);
    rows(await db.from('user_roles').insert({ user_id: userId, role: 'open' }).select('user_id,role'));
    rows(await db.from('user_roles').insert({ user_id: userId, role: 'platform_owner' }).select('user_id,role'));
    await db.from('audit_logs').insert({
      id: crypto.randomUUID(),
      actor_id: null,
      action: 'platform.bootstrap',
      target_type: 'user',
      target_id: userId,
      payload: { username },
      created_at: now,
    });
    return json({ ok: true, user: { id: userId, username, roles: ['open', 'platform_owner'] } }, 201);
  } catch (error) {
    // 初始化失败时释放一次性占位，并尽力清理已写入的用户，允许所有者重试。
    try {
      await db.from('platform_state').delete().eq('key', 'owner_user_id').eq('value', userId).select('key');
      await db.from('user_roles').delete().eq('user_id', userId).select('user_id,role');
      await db.from('users').delete().eq('id', userId).select('id');
    } catch {
      // Preserve the original failure; a partial failure is safer than hiding it.
    }
    throw error;
  }
}

export async function getOverview(db, principal) {
  requireAdmin(principal);
  const { users, sessions } = await loadSnapshot(db);
  const now = Date.now();
  const activeCutoff = now - 7 * DAY_MS;
  const activeIds = new Set(sessions
    .filter((session) => {
      const created = Date.parse(session.created_at);
      return Number.isFinite(created) && created >= activeCutoff;
    })
    .map((session) => session.user_id));
  const dayCounts = new Map();
  const start = now - 13 * DAY_MS;
  for (const user of users) {
    const created = Date.parse(user.createdAt);
    if (!Number.isFinite(created) || created < start - DAY_MS) continue;
    const key = utcDay(created);
    dayCounts.set(key, (dayCounts.get(key) ?? 0) + 1);
  }
  const registrations = [];
  for (let offset = 13; offset >= 0; offset -= 1) {
    const key = utcDay(now - offset * DAY_MS);
    registrations.push({ date: key, count: dayCounts.get(key) ?? 0 });
  }
  return json({
    totalUsers: users.length,
    bannedUsers: users.filter((user) => user.status !== 'active').length,
    activeUsers7d: users.filter((user) => user.status === 'active' && activeIds.has(user.id)).length,
    newUsers7d: users.filter((user) => Date.parse(user.createdAt) >= activeCutoff).length,
    newUsers30d: users.filter((user) => Date.parse(user.createdAt) >= now - 30 * DAY_MS).length,
    administratorCount: users.filter(isAdministrator).length,
    pendingPasswordChanges: users.filter((user) => user.mustChangePassword).length,
    registrations,
    generatedAt: new Date(now).toISOString(),
  });
}

export async function listUsers(db, principal, request) {
  requireAdmin(principal);
  const params = new URL(request.url).searchParams;
  const query = (params.get('query') ?? '').trim().toLowerCase();
  if ([...query].length > MAX_SEARCH) fail('invalid_input', 400);
  const status = params.get('status') ?? 'all';
  if (!['all', 'active', 'banned'].includes(status)) fail('invalid_input', 400);
  const page = Number(params.get('page') ?? '1');
  const pageSize = Number(params.get('pageSize') ?? '20');
  if (!Number.isSafeInteger(page) || page < 1) fail('invalid_input', 400);
  if (!Number.isSafeInteger(pageSize) || pageSize < 1 || pageSize > 50) fail('invalid_input', 400);

  const { users } = await loadSnapshot(db);
  const filtered = users.filter((user) => {
    if (status !== 'all' && user.status !== status) return false;
    if (!query) return true;
    return user.username.toLowerCase().includes(query)
      || user.displayName.toLowerCase().includes(query)
      || user.id.toLowerCase() === query;
  }).sort((left, right) => rolePriority(left) - rolePriority(right));
  const start = (page - 1) * pageSize;
  return json({
    users: filtered.slice(start, start + pageSize),
    total: filtered.length,
    page,
    pageSize,
    counts: {
      all: users.length,
      active: users.filter((user) => user.status === 'active').length,
      banned: users.filter((user) => user.status !== 'active').length,
      administrators: users.filter(isAdministrator).length,
    },
  });
}

export async function setUserStatus(db, principal, userId, request, status) {
  requireAdmin(principal);
  const body = await readJson(request);
  const reason = optionalReason(body?.reason);
  const target = await readTarget(db, userId);
  assertManageable(principal, target);
  if (status === 'banned' && target.status === 'banned') fail('user_already_banned', 409);
  if (status === 'active' && target.status === 'active') fail('user_already_active', 409);

  const updated = rows(await db.from('users').update({ status }).eq('id', target.id)
    .select('id,username,display_name,status,created_at,must_change_password'));
  if (updated.length !== 1) fail('service_unavailable', 503);
  try {
    if (status === 'banned') await revokeAllSessions(db, target.id);
    await audit(db, principal, status === 'banned' ? 'user.ban' : 'user.unban', 'user', target.id, {
      username: target.username, reason: reason || null,
    });
  } catch (error) {
    // 未写入审计的封禁/恢复不保留；已撤销的会话保持撤销，用户可重新登录。
    try {
      await db.from('users').update({ status: target.status }).eq('id', target.id).select('id');
    } catch {
      // Keep the original failure.
    }
    throw error;
  }
  return json(profile(updated[0], target.roles, await lastLoginAt(db, target.id)));
}

function checkedMutation(result) {
  if (result?.error) throw new AppError('database_unavailable', 503);
}

async function assertDeletable(db, target) {
  if (target.status !== 'banned') fail('user_not_banned', 409);
  const ownedClasses = rows(await db.from('classes').select('id')
    .eq('owner_teacher_id', target.id).limit(1));
  if (ownedClasses.length > 0) fail('user_owns_classes', 409);
  const teacherMemberships = rows(await db.from('class_members').select('class_id')
    .eq('user_id', target.id).eq('role', 'teacher').limit(1));
  const teachingTasks = rows(await db.from('teaching_tasks').select('id')
    .eq('teacher_id', target.id).limit(1));
  const taughtGrades = rows(await db.from('grades').select('id')
    .eq('teacher_id', target.id).limit(1));
  if (teacherMemberships.length > 0 || teachingTasks.length > 0 || taughtGrades.length > 0) {
    fail('user_has_teaching_responsibility', 409);
  }
}

async function deleteUserData(db, targetId) {
  for (const spec of DELETE_CLEANUP) {
    checkedMutation(await db.from(spec.table).delete().eq(spec.column, targetId).select(spec.projection));
  }
}

function* chunks(values, size = 200) {
  for (let offset = 0; offset < values.length; offset += size) yield values.slice(offset, offset + size);
}

async function restoreDeletedData(db, snapshots) {
  await deleteUserData(db, snapshots.targetId);
  for (const { spec, records } of snapshots.records) {
    for (const batch of chunks(records)) {
      checkedMutation(await db.from(spec.table).insert(batch));
    }
  }
}

export async function deleteUser(db, principal, userId, request) {
  requireOwner(principal);
  const body = await readJson(request);
  const reason = optionalReason(body?.reason);
  const target = await readTarget(db, userId);
  assertManageable(principal, target);
  await assertDeletable(db, target);

  const records = [];
  for (const spec of DELETE_CLEANUP) {
    const found = await selectAll(db, spec.table, '*', {
      max: MAX_DELETE_SNAPSHOT,
      filters: [{ column: spec.column, value: target.id }],
    });
    records.push({ spec, records: found });
  }
  const actorAudits = await selectAll(db, 'audit_logs', 'id,actor_id', {
    max: MAX_DELETE_SNAPSHOT,
    filters: [{ column: 'actor_id', value: target.id }],
  });
  const snapshots = { targetId: target.id, records };
  const deletionAuditId = crypto.randomUUID();
  let deletionAuditInserted = false;
  let mutated = false;

  try {
    mutated = true;
    await deleteUserData(db, target.id);
    for (const batch of chunks(actorAudits.map((entry) => entry.id))) {
      checkedMutation(await db.from('audit_logs').update({ actor_id: null })
        .in('id', batch).select('id'));
    }
    checkedMutation(await db.from('audit_logs').insert({
      id: deletionAuditId,
      actor_id: principal.id,
      action: 'user.delete',
      target_type: 'user',
      target_id: target.id,
      payload: { username: target.username, reason: reason || null },
      created_at: new Date().toISOString(),
    }));
    deletionAuditInserted = true;
    const deleted = rows(await db.from('users').delete().eq('id', target.id).select('id'));
    if (deleted.length !== 1) fail('service_unavailable', 503);
  } catch (error) {
    if (mutated) {
      const attempts = [];
      if (deletionAuditInserted) {
        attempts.push(() => db.from('audit_logs').delete().eq('id', deletionAuditId).select('id'));
      }
      attempts.push(() => restoreDeletedData(db, snapshots));
      for (const batch of chunks(actorAudits.map((entry) => entry.id))) {
        attempts.push(() => db.from('audit_logs').update({ actor_id: target.id })
          .in('id', batch).select('id'));
      }
      for (const attempt of attempts) {
        try { checkedMutation(await attempt()); } catch { /* Keep the original deletion failure. */ }
      }
    }
    throw error;
  }
  return json({ deleted: true });
}

export async function grantAdmin(db, principal, userId, request) {
  requireOwner(principal);
  const body = await readJson(request);
  const reason = optionalReason(body?.reason);
  const target = await readTarget(db, userId);
  if (target.roles.includes('platform_owner')) fail('owner_protected', 403);
  if (target.roles.includes('admin')) fail('already_admin', 409);
  if (target.status !== 'active') fail('user_not_active', 409);

  const inserted = rows(await db.from('user_roles').insertIfAbsent({
    user_id: target.id, role: 'admin',
  }, { onConflict: 'user_id,role' }).select('user_id,role'));
  if (inserted.length !== 1) fail('already_admin', 409);
  try {
    await audit(db, principal, 'admin.grant', 'user', target.id, {
      username: target.username, reason: reason || null,
    });
  } catch (error) {
    try {
      await db.from('user_roles').delete().eq('user_id', target.id).eq('role', 'admin').select('user_id,role');
    } catch {
      // Keep the original failure.
    }
    throw error;
  }
  return json(publicProfile(target, [...target.roles, 'admin'], await lastLoginAt(db, target.id)));
}

export async function revokeAdmin(db, principal, userId, request) {
  requireOwner(principal);
  const body = await readJson(request);
  const reason = optionalReason(body?.reason);
  const target = await readTarget(db, userId);
  if (target.roles.includes('platform_owner')) fail('owner_protected', 403);
  if (!target.roles.includes('admin')) fail('not_admin', 409);

  const removed = rows(await db.from('user_roles').delete()
    .eq('user_id', target.id).eq('role', 'admin').select('user_id,role'));
  if (removed.length !== 1) fail('not_admin', 409);
  try {
    await audit(db, principal, 'admin.revoke', 'user', target.id, {
      username: target.username, reason: reason || null,
    });
  } catch (error) {
    try {
      await db.from('user_roles').insertIfAbsent({ user_id: target.id, role: 'admin' },
        { onConflict: 'user_id,role' }).select('user_id,role');
    } catch {
      // Keep the original failure.
    }
    throw error;
  }
  return json(publicProfile(target, target.roles.filter((role) => role !== 'admin'), await lastLoginAt(db, target.id)));
}

async function recentAudit(db, actions = null) {
  const entries = rows(await db.from('audit_logs')
    .select('id,actor_id,action,target_type,target_id,payload,created_at')
    .order('created_at', { ascending: false }).limit(MAX_AUDIT));
  const directory = await loadDirectory(db);
  const byId = new Map(directory.map((user) => [user.id, user]));
  return entries
    .filter((entry) => !actions || actions.includes(entry.action))
    .map((entry) => {
      const actor = entry.actor_id ? byId.get(entry.actor_id) : null;
      return {
        id: entry.id,
        action: entry.action,
        targetType: entry.target_type,
        targetId: entry.target_id,
        payload: entry.payload,
        createdAt: entry.created_at,
        actor: actor ? { id: actor.id, username: actor.username, displayName: actor.displayName } : null,
      };
    });
}

export async function getAuthorizations(db, principal) {
  requireAdmin(principal);
  const { users } = await loadSnapshot(db);
  const administrators = users
    .filter((user) => user.status === 'active' && isAdministrator(user))
    .sort((left, right) => {
      const leftOwner = left.roles.includes('platform_owner') ? 0 : 1;
      const rightOwner = right.roles.includes('platform_owner') ? 0 : 1;
      return leftOwner - rightOwner || String(left.createdAt).localeCompare(String(right.createdAt));
    });
  return json({
    administrators,
    history: await recentAudit(db, ['platform.bootstrap', 'admin.grant', 'admin.revoke']),
  });
}

export async function getAuditLog(db, principal) {
  requireAdmin(principal);
  return json({ entries: await recentAudit(db) });
}