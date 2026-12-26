// 用户反馈：登录用户提交并查看自己的反馈与回复；管理员在后台统一查看并回复。
// 回复只允许一次（以 status=open 作为更新谓词），重复回复返回 already_replied。
import { AppError, errorJson, json, readJson, rows } from './http.mjs';
import { consume } from './limiter.mjs';
import { audit, requireAdmin } from './permissions.mjs';
import { isUuid } from './validate.mjs';

const MAX_CONTENT = 2000;
const MAX_REPLY = 2000;
const MAX_PAGE_PATH = 120;
const MAX_MINE = 50;
const MAX_SCAN = 5000;
const QUERY_PAGE = 1000;
const CATEGORIES = ['content', 'feature', 'usage', 'other'];

function fail(code, status) {
  throw new AppError(code, status);
}

function category(value) {
  return typeof value === 'string' && CATEGORIES.includes(value) ? value : 'other';
}

function text(value, maxLength) {
  if (typeof value !== 'string') fail('invalid_input', 400);
  const cleaned = value.trim();
  if (!cleaned || [...cleaned].length > maxLength) fail('invalid_input', 400);
  return cleaned;
}

function pagePath(value) {
  if (typeof value !== 'string') return '';
  const cleaned = value.trim();
  return [...cleaned].length > MAX_PAGE_PATH ? '' : cleaned;
}

function retryAfter(result) {
  return { 'retry-after': String(Math.max(1, Math.ceil(result.retryAfterMs / 1000))) };
}

function entry(row, user = null) {
  return {
    id: row.id,
    category: row.category,
    content: row.content,
    pagePath: row.page_path,
    status: row.status,
    reply: row.reply ?? null,
    repliedByName: row.replied_by_name ?? null,
    repliedAt: row.replied_at ?? null,
    createdAt: row.created_at,
    ...(user ? { user } : {}),
  };
}

async function userSummary(db, userId) {
  const found = rows(await db.from('users').select('id,username,display_name').eq('id', userId).limit(1));
  if (found.length !== 1) return null;
  return { id: found[0].id, username: found[0].username, displayName: found[0].display_name || found[0].username };
}

export async function submitFeedback(db, principal, request) {
  const body = await readJson(request);
  const content = text(body?.content, MAX_CONTENT);
  const limit = await consume(db, 'feedback', principal.username);
  if (!limit.allowed) return errorJson('rate_limited', 429, retryAfter(limit));
  const created = rows(await db.from('feedback').insert({
    id: crypto.randomUUID(),
    user_id: principal.id,
    category: category(body?.category),
    content,
    page_path: pagePath(body?.pagePath),
    status: 'open',
    reply: null,
    replied_by: null,
    replied_by_name: null,
    replied_at: null,
    created_at: new Date().toISOString(),
  }).select('*'));
  return json(entry(created[0]), 201);
}

export async function myFeedback(db, principal) {
  const found = rows(await db.from('feedback').select('*')
    .eq('user_id', principal.id).order('created_at', { ascending: false }).limit(MAX_MINE));
  return json(found.map((row) => entry(row)));
}

async function scanAll(db) {
  const collected = [];
  for (let offset = 0; offset < MAX_SCAN; offset += QUERY_PAGE) {
    const upper = Math.min(offset + QUERY_PAGE, MAX_SCAN) - 1;
    const page = rows(await db.from('feedback').select('*').range(offset, upper));
    collected.push(...page);
    if (page.length < upper - offset + 1) break;
  }
  return collected;
}

export async function listFeedback(db, principal, request) {
  requireAdmin(principal);
  const params = new URL(request.url).searchParams;
  const status = params.get('status') ?? 'all';
  if (!['all', 'open', 'replied'].includes(status)) fail('invalid_input', 400);
  const page = Number(params.get('page') ?? '1');
  const pageSize = Number(params.get('pageSize') ?? '20');
  if (!Number.isSafeInteger(page) || page < 1) fail('invalid_input', 400);
  if (!Number.isSafeInteger(pageSize) || pageSize < 1 || pageSize > 50) fail('invalid_input', 400);

  const all = await scanAll(db);
  // 待回复优先，其余按提交时间倒序；排序在切片前完成，保证分页稳定。
  const filtered = all
    .filter((row) => status === 'all' || row.status === status)
    .sort((left, right) => {
      if (left.status !== right.status) return left.status === 'open' ? -1 : 1;
      return String(right.created_at).localeCompare(String(left.created_at));
    });
  const start = (page - 1) * pageSize;
  const users = new Map();
  const entries = [];
  for (const row of filtered.slice(start, start + pageSize)) {
    if (!users.has(row.user_id)) users.set(row.user_id, await userSummary(db, row.user_id));
    entries.push(entry(row, users.get(row.user_id)));
  }
  return json({
    entries,
    total: filtered.length,
    page,
    pageSize,
    counts: {
      all: all.length,
      open: all.filter((row) => row.status === 'open').length,
      replied: all.filter((row) => row.status === 'replied').length,
    },
  });
}

export async function replyFeedback(db, principal, feedbackId, request) {
  requireAdmin(principal);
  if (!isUuid(feedbackId)) fail('not_found', 404);
  const body = await readJson(request);
  const reply = text(body?.reply, MAX_REPLY);
  const updated = rows(await db.from('feedback').update({
    status: 'replied',
    reply,
    replied_by: principal.id,
    replied_by_name: principal.display_name || principal.username,
    replied_at: new Date().toISOString(),
  }).eq('id', feedbackId).eq('status', 'open').select('*'));
  if (updated.length === 0) {
    const existing = rows(await db.from('feedback').select('id').eq('id', feedbackId).limit(1));
    if (existing.length === 0) fail('not_found', 404);
    fail('already_replied', 409);
  }
  const user = await userSummary(db, updated[0].user_id);
  try {
    await audit(db, principal, 'feedback.reply', 'feedback', feedbackId, {
      username: user?.username ?? null,
    });
  } catch (error) {
    try {
      await db.from('feedback').update({
        status: 'open', reply: null, replied_by: null, replied_by_name: null, replied_at: null,
      }).eq('id', feedbackId).select('id');
    } catch {
      // Keep the original failure; the unlogged reply stays visible in the admin list.
    }
    throw error;
  }
  return json(entry(updated[0], user));
}
