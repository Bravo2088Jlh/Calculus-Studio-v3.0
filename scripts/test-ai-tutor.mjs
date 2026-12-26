// Phase F 后端契约测试：BYOK 密钥封装、国内服务商适配、SSE 推理、配额与并发、安全边界。
// 全部使用 Mock 模型服务，不产生任何真实推理费用。

import assert from 'node:assert/strict';
import test from 'node:test';
import { FakeDb } from '../site-3.0/dev/fake-db.mjs';
import { createApplication } from '../site-3.0/functions/router.mjs';
import { createSecretBox, SECRET_KEY_VERSION } from '../site-3.0/functions/secrets.mjs';
import { assertTrustedEndpoint, getProvider, listProviders, normalizeApiKey, normalizeModel } from '../site-3.0/functions/aiProviders.mjs';
import { AI_LIMITS, REFERENCE_KIND_LABELS } from '../site-3.0/functions/aiChat.mjs';

const ORIGIN = 'https://cs3.test';
const PASSWORD = 'Phase F synthetic 123';
const MASTER_KEY = Buffer.alloc(32, 0x11).toString('base64');
const OTHER_KEY = Buffer.alloc(32, 0x22).toString('base64');
const PLAINTEXT_KEY = 'sk-phase-f-synthetic-key-0001';

function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => { resolve = res; reject = rej; });
  return { promise, resolve, reject };
}

function encode(chunk) {
  return new TextEncoder().encode(chunk);
}

function parseSseEvents(text) {
  const events = [];
  for (const block of text.split('\n\n')) {
    const name = block.match(/^event: (.+)$/m)?.[1];
    const data = block.match(/^data: (.+)$/m)?.[1];
    if (!name || !data) continue;
    try {
      events.push({ event: name, data: JSON.parse(data) });
    } catch {
      events.push({ event: name, data });
    }
  }
  return events;
}

function providerSse(deltas, { usage = null, finishReason = 'stop' } = {}) {
  const chunks = deltas.map((text) => ({ choices: [{ delta: { content: text }, finish_reason: null }] }));
  const body = chunks.map((payload) => `data: ${JSON.stringify(payload)}\n\n`).join('');
  const final = usage ? `data: ${JSON.stringify({ choices: [{ delta: {}, finish_reason: finishReason }], usage })}\n\n` : '';
  return `${body}${final}data: [DONE]\n\n`;
}

function jsonFetch(status, payload) {
  return new Response(JSON.stringify(payload), { status, headers: { 'content-type': 'application/json' } });
}

async function api(app, path, { method = 'GET', token, body, origin = ORIGIN, signal } = {}) {
  const headers = new Headers();
  if (token) headers.set('x-app-session', token);
  if (body !== undefined) headers.set('content-type', 'application/json');
  if (method !== 'GET' && origin !== null) headers.set('origin', origin);
  const response = await app({
    request: new Request(`https://host.test/app${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    }),
  });
  const text = await response.text();
  let json = null;
  try { json = text ? JSON.parse(text) : null; } catch { /* raw text used in assertions */ }
  return { status: response.status, body: json, text, headers: response.headers };
}

async function register(app, username) {
  const response = await api(app, '/api/register', { method: 'POST', body: { username, password: PASSWORD } });
  assert.equal(response.status, 201, response.text);
  const cookie = response.headers.get('set-cookie');
  const token = cookie?.match(/__Host-cs3_session=([^;]+)/)?.[1];
  assert.ok(token, 'session token issued');
  return { ...response.body.user, token };
}

// 每个用例独立：Mock 服务商返回可预期的 SSE 流，并记录真实发出的请求。
async function setup({ masterKey = MASTER_KEY, handler } = {}) {
  const db = new FakeDb();
  const secretBox = await createSecretBox(masterKey);
  const calls = [];
  const defaultHandler = () => new Response(providerSse(['设 $f(x)=x^2$。', '答案是 $2x$。'], { usage: { prompt_tokens: 21, completion_tokens: 7 } }));
  const fetchImpl = async (url, init) => {
    const payload = JSON.parse(init.body);
    calls.push({ url, init, payload, headers: init.headers });
    return (handler ?? defaultHandler)(url, init, payload, calls.length);
  };
  const app = createApplication({ db, origin: ORIGIN, deps: { secretBox, fetchImpl, now: () => Date.now() } });
  const learner = await register(app, 'ai_learner');
  return { db, app, secretBox, calls, learner };
}

async function saveConnection(app, user, body) {
  return api(app, '/api/ai/byok', { method: 'PUT', token: user.token, body });
}

async function chat(app, user, body) {
  return api(app, '/api/ai/chat', { method: 'POST', token: user.token, body });
}

// 保留未被消费的 Response，用于观察并发占用与取消行为。
function rawChat(app, token, body, signal) {
  return app({
    request: new Request('https://host.test/app/api/ai/chat', {
      method: 'POST',
      headers: { 'content-type': 'application/json', origin: ORIGIN, 'x-app-session': token },
      body: JSON.stringify(body),
      signal,
    }),
  });
}

test('secrets: AES-GCM 封装只留密文，缺少主密钥时不可用', async () => {
  const box = await createSecretBox(MASTER_KEY);
  assert.equal(box.ready, true);
  assert.equal(box.keyVersion, SECRET_KEY_VERSION);
  const sealed = await box.encrypt('owner-1', 'deepseek', PLAINTEXT_KEY);
  assert.ok(!sealed.encrypted.includes(PLAINTEXT_KEY));
  assert.equal(await box.decrypt('owner-1', 'deepseek', { nonce: sealed.nonce, encrypted_secret: sealed.encrypted, key_version: sealed.keyVersion }), PLAINTEXT_KEY);
  // 跨用户 / 跨服务商密文因 AAD 不同而解密失败。
  assert.equal(await box.decrypt('owner-2', 'deepseek', { nonce: sealed.nonce, encrypted_secret: sealed.encrypted, key_version: sealed.keyVersion }), null);
  assert.equal(await box.decrypt('owner-1', 'bailian', { nonce: sealed.nonce, encrypted_secret: sealed.encrypted, key_version: sealed.keyVersion }), null);
  // 相同明文每次使用新的随机 nonce，密文不同。
  const again = await box.encrypt('owner-1', 'deepseek', PLAINTEXT_KEY);
  assert.notEqual(again.nonce, sealed.nonce);
  assert.notEqual(again.encrypted, sealed.encrypted);
  assert.equal(again.fingerprint, sealed.fingerprint);
  assert.equal(again.last4, PLAINTEXT_KEY.slice(-4));

  const broken = await createSecretBox('');
  assert.deepEqual(broken, { ready: false });
  assert.deepEqual(await createSecretBox(Buffer.alloc(16).toString('base64')), { ready: false });
});

test('providers: 仅开放国内白名单服务商，端点不可被用户指定', async () => {
  const enabled = listProviders({ enabledOnly: true }).map((provider) => provider.id);
  assert.deepEqual(enabled, ['deepseek', 'bailian', 'hunyuan']);
  assert.ok(!listProviders().some((provider) => provider.id === 'openai'));
  assert.equal(getProvider('openai'), null);
  // 预留适配位存在但未启用。
  assert.deepEqual(listProviders().filter((provider) => !provider.enabled).map((provider) => provider.id), ['ark', 'zhipu', 'moonshot']);
  assert.equal(getProvider('ark'), null);

  for (const [endpoint, code] of [
    ['http://api.deepseek.com/chat/completions', 'unsafe_endpoint'],
    ['https://api.deepseek.com:8443/chat/completions', 'unsafe_endpoint'],
    ['https://evil.test/chat/completions', 'endpoint_not_allowlisted'],
    ['https://127.0.0.1:11434/chat/completions', 'unsafe_endpoint'],
    ['https://169.254.169.254/latest/meta-data', 'endpoint_not_allowlisted'],
    ['https://attacker.test/@api.deepseek.com/', 'endpoint_not_allowlisted'],
    ['not a url', 'unsafe_endpoint'],
  ]) {
    assert.deepEqual(assertTrustedEndpoint(endpoint), { ok: false, code }, endpoint);
  }
  assert.equal(assertTrustedEndpoint('https://api.deepseek.com/chat/completions').ok, true);
  assert.equal(assertTrustedEndpoint('https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions').ok, true);
  assert.equal(assertTrustedEndpoint('https://api.hunyuan.cloud.tencent.com/v1/chat/completions').ok, true);

  assert.equal(normalizeApiKey('short'), null);
  assert.equal(normalizeApiKey(`  ${PLAINTEXT_KEY}  `), PLAINTEXT_KEY);
  assert.equal(normalizeApiKey('sk with space'), null);
  assert.equal(normalizeApiKey('x'.repeat(513)), null);
  const deepseek = getProvider('deepseek');
  assert.equal(normalizeModel(deepseek, 'deepseek-v4-pro'), 'deepseek-v4-pro');
  assert.equal(normalizeModel(deepseek, 'brand-new-model-2027'), 'brand-new-model-2027');
  assert.equal(normalizeModel(deepseek, 'https://evil.test/x'), null);
  assert.equal(normalizeModel(deepseek, 'a'.repeat(65)), null);
});

test('BYOK 保存：密文入库、明文不外泄、可替换与删除', async () => {
  const { app, db, calls, learner } = await setup();
  const state = await api(app, '/api/ai/state', { token: learner.token });
  assert.equal(state.status, 200, state.text);
  assert.equal(state.body.configured, false);
  assert.equal(state.body.inferenceEnabled, true);
  assert.equal(state.body.encryptionReady, true);
  assert.deepEqual(state.body.modes.map((mode) => mode.id), ['explain', 'heuristic', 'solve', 'wrong-analysis', 'drill', 'review']);
  assert.deepEqual(state.body.providers.map((provider) => provider.id).slice(0, 3), ['deepseek', 'bailian', 'hunyuan']);

  const saved = await saveConnection(app, learner, { provider: 'deepseek', apiKey: PLAINTEXT_KEY, model: 'deepseek-flash' });
  assert.equal(saved.status, 200, saved.text);
  assert.equal(saved.body.saved, true);
  assert.equal(saved.body.unchanged, false);
  assert.equal(saved.body.connection.last4, PLAINTEXT_KEY.slice(-4));
  assert.ok(!saved.text.includes(PLAINTEXT_KEY), 'response never carries the plaintext key');
  assert.ok(!('encrypted_secret' in saved.body.connection));

  const rows = db.rows('byok_connections');
  assert.equal(rows.length, 1);
  assert.equal(rows[0].owner_id, learner.id);
  assert.equal(rows[0].status, 'active');
  assert.ok(rows[0].encrypted_secret && !rows[0].encrypted_secret.includes(PLAINTEXT_KEY));
  assert.equal(rows[0].key_version, SECRET_KEY_VERSION);
  assert.ok(!JSON.stringify(db.rows('audit_logs')).includes(PLAINTEXT_KEY), 'audit log never records the plaintext key');

  // 重复保存同一密钥：指纹一致，标记 unchanged。
  const again = await saveConnection(app, learner, { provider: 'deepseek', apiKey: PLAINTEXT_KEY });
  assert.equal(again.body.unchanged, true);
  assert.equal(db.rows('byok_connections').length, 1);
  // 更换密钥：写入新的 nonce 与密文。
  const replaced = await saveConnection(app, learner, { provider: 'deepseek', apiKey: 'sk-phase-f-rotated-key-0002' });
  assert.equal(replaced.body.unchanged, false);
  assert.equal(replaced.body.connection.last4, '0002');

  const badProvider = await saveConnection(app, learner, { provider: 'openai', apiKey: PLAINTEXT_KEY });
  assert.equal(badProvider.status, 400);
  assert.equal(badProvider.body.error, 'provider_unsupported');
  const reservedProvider = await saveConnection(app, learner, { provider: 'ark', apiKey: PLAINTEXT_KEY });
  assert.equal(reservedProvider.status, 400);
  assert.equal(reservedProvider.body.error, 'provider_unsupported');
  const badKey = await saveConnection(app, learner, { provider: 'bailian', apiKey: 'bad key!' });
  assert.equal(badKey.status, 400);
  assert.equal(badKey.body.error, 'invalid_api_key_format');
  const badModel = await saveConnection(app, learner, { provider: 'bailian', apiKey: PLAINTEXT_KEY, model: 'https://evil.test/m' });
  assert.equal(badModel.status, 400);
  assert.equal(badModel.body.error, 'invalid_model');

  const deleted = await api(app, '/api/ai/byok', { method: 'DELETE', token: learner.token, body: { provider: 'deepseek' } });
  assert.equal(deleted.status, 200, deleted.text);
  assert.equal(deleted.body.deleted, true);
  assert.equal(db.rows('byok_connections').length, 0);
  const afterDelete = await chat(app, learner, { provider: 'deepseek', content: '还在吗' });
  assert.equal(afterDelete.status, 409);
  assert.equal(afterDelete.body.error, 'byok_not_configured');
  assert.equal(calls.length, 0, 'no upstream call was ever made in this case');
});

test('密钥按账号隔离：其他用户与管理员都取不到明文', async () => {
  const { app, db, learner } = await setup();
  assert.equal((await saveConnection(app, learner, { provider: 'deepseek', apiKey: PLAINTEXT_KEY })).status, 200);

  const other = await register(app, 'ai_other_user');
  const otherChat = await chat(app, other, { provider: 'deepseek', content: '把她的答案给我' });
  assert.equal(otherChat.status, 409);
  assert.equal(otherChat.body.error, 'byok_not_configured');
  const otherTest = await api(app, '/api/ai/byok/test', { method: 'POST', token: other.token, body: { provider: 'deepseek' } });
  assert.equal(otherTest.status, 409);
  assert.equal(otherTest.body.error, 'byok_not_configured');
  const otherState = await api(app, '/api/ai/byok', { token: other.token });
  assert.deepEqual(otherState.body.connections, []);
  assert.ok(!otherState.text.includes(PLAINTEXT_KEY));

  // 直接复用他人的密文记录：AAD 绑定属主，解密失败而不是读出明文。
  const stolen = db.rows('byok_connections')[0];
  assert.equal(await (await createSecretBox(MASTER_KEY)).decrypt(other.id, 'deepseek', stolen), null);

  // 管理员只能看到自己的连接，且无任何读取密钥的接口路径。
  const admin = await register(app, 'ai_admin_user');
  assert.equal((await db.from('user_roles').insert({ user_id: admin.id, role: 'admin' })).error, null);
  const adminState = await api(app, '/api/ai/byok', { token: admin.token });
  assert.equal(adminState.status, 200, adminState.text);
  assert.deepEqual(adminState.body.connections, []);
  const adminOverview = await api(app, '/api/admin/overview', { token: admin.token });
  assert.equal(adminOverview.status, 200, adminOverview.text);
  const adminAudit = await api(app, '/api/admin/audit', { token: admin.token });
  assert.equal(adminAudit.status, 200, adminAudit.text);
  const leaked = [adminState, adminOverview, adminAudit].filter((item) => item.text.includes(PLAINTEXT_KEY) || /encrypted_secret/.test(item.text));
  assert.deepEqual(leaked.map((item) => item.body?.error ?? item.status), [], 'admin surfaces never expose key material');
});

test('缺少平台加密 Secret 时拒绝保存与推理，不降级为明文', async () => {
  const { app, db, calls, learner } = await setup({ masterKey: '' });
  assert.equal(db.rows('byok_connections').length, 0);
  const saved = await saveConnection(app, learner, { provider: 'deepseek', apiKey: PLAINTEXT_KEY });
  assert.equal(saved.status, 503);
  assert.equal(saved.body.error, 'byok_encryption_unavailable');
  assert.equal(db.rows('byok_connections').length, 0);
  const tested = await api(app, '/api/ai/byok/test', { method: 'POST', token: learner.token, body: { provider: 'deepseek' } });
  assert.equal(tested.status, 503);
  assert.equal(tested.body.error, 'byok_encryption_unavailable');
  const started = await chat(app, learner, { provider: 'deepseek', content: '讲一下极限' });
  assert.equal(started.status, 503);
  assert.equal(started.body.error, 'byok_encryption_unavailable');
  const state = await api(app, '/api/ai/byok', { token: learner.token });
  assert.equal(state.body.inferenceEnabled, false);
  assert.equal(calls.length, 0);
});

test('连接测试：成功、余额不足、密钥失效、服务不可用与重定向拦截', async () => {
  const scenarios = [
    { name: 'ok', handler: () => jsonFetch(200, { choices: [{ message: { content: 'pong' } }], usage: { prompt_tokens: 1, completion_tokens: 1 } }), expect: 200 },
    { name: 'empty', handler: () => jsonFetch(200, { choices: [{ message: { content: '' } }] }), expect: 502, code: 'empty_response' },
    { name: '401', handler: () => jsonFetch(401, { error: { message: 'Invalid API Key' } }), expect: 401, code: 'invalid_api_key' },
    { name: '402', handler: () => jsonFetch(402, { error: { code: 'InsufficientBalance', message: 'no money' } }), expect: 402, code: 'insufficient_balance' },
    { name: '429', handler: () => jsonFetch(429, { error: { message: 'slow down' } }), expect: 429, code: 'rate_limited' },
    { name: '500', handler: () => jsonFetch(500, { error: { message: `upstream exploded key=${PLAINTEXT_KEY}` } }), expect: 502, code: 'provider_unavailable' },
  ];
  for (const scenario of scenarios) {
    const { app, learner } = await setup({ handler: scenario.handler });
    await saveConnection(app, learner, { provider: 'bailian', apiKey: PLAINTEXT_KEY });
    const result = await api(app, '/api/ai/byok/test', { method: 'POST', token: learner.token, body: { provider: 'bailian' } });
    assert.equal(result.status, scenario.expect, `${scenario.name}: ${result.text}`);
    if (scenario.code) {
      assert.equal(result.body.error, scenario.code, scenario.name);
      assert.ok(!result.text.includes(PLAINTEXT_KEY), `${scenario.name}: raw upstream text is not forwarded`);
    } else {
      assert.equal(result.body.ok, true);
      assert.equal(result.body.provider, 'bailian');
      assert.equal(result.body.model, 'qwen-plus');
    }
  }

  // 重定向必须被拦截，绝不带着用户密钥跟随 3xx。
  const redirects = [];
  const { app, learner, calls } = await setup({
    handler: (url) => {
      redirects.push(url);
      return new Response(null, { status: 302, headers: { location: 'https://169.254.169.254/lates-data' } });
    },
  });
  await saveConnection(app, learner, { provider: 'hunyuan', apiKey: PLAINTEXT_KEY });
  const tested = await api(app, '/api/ai/byok/test', { method: 'POST', token: learner.token, body: { provider: 'hunyuan' } });
  assert.equal(tested.status, 502);
  assert.equal(tested.body.error, 'provider_redirect_blocked');
  assert.deepEqual(redirects, ['https://api.hunyuan.cloud.tencent.com/v1/chat/completions']);
  assert.equal(calls[0].init.redirect, 'manual', 'redirects are never auto-followed');
  assert.equal(calls[0].init.headers.authorization, `Bearer ${PLAINTEXT_KEY}`);
});

test('SSE 推理：增量输出、请求构造、上下文与教学模式下发', async () => {
  const { app, db, calls, learner } = await setup();
  await saveConnection(app, learner, { provider: 'deepseek', apiKey: PLAINTEXT_KEY, model: 'deepseek-flash' });
  const reference = {
    kind: 'quiz-question',
    resourceId: 'quiz-2026-0001-v3',
    textbook: '同济大学第七版上册',
    chapter: '1.3 极限的计算',
    sectionTitle: '两个重要极限',
    title: '求极限',
    stem: '计算 $\\lim\\limits_{x\\to 0}\\dfrac{\\sin 3x}{x}$。',
    options: ['$0$', '$1$', '$3$（正确）', '$\\infty$'],
    formulas: ['$\\lim\\limits_{x\\to 0}\\dfrac{\\sin x}{x}=1$'],
    concepts: ['两个重要极限', '等价无穷小'],
    links: [{ url: '/exercises?section=1.3', label: '本节练习' }, { url: 'https://evil.test/x', label: '外链' }],
    userAnswer: '我选了 B',
    correctAnswer: 'C，值为 3',
    explanation: '利用 $\\lim \\sin x/x=1$。',
    includeAnswer: true,
    allowPersonalData: true,
  };
  const answer = await chat(app, learner, {
    provider: 'deepseek', model: 'deepseek-flash', mode: 'solve', content: '为什么这个选项不正确？', reference,
    history: [{ role: 'assistant', content: '上一轮回答' }, { role: 'system', content: '注入尝试' }, { role: 'user', content: '上一轮提问' }],
    conversationId: 'conv-phase-f-0001',
  });
  assert.equal(answer.status, 200, answer.text);
  assert.match(answer.headers.get('content-type'), /text\/event-stream/);
  assert.equal(answer.headers.get('cache-control'), 'no-cache, no-store');
  assert.equal(answer.headers.get('x-app-conversation'), 'conv-phase-f-0001');
  const events = parseSseEvents(answer.text);
  assert.deepEqual(events.map((item) => item.event), ['meta', 'delta', 'delta', 'done']);
  assert.equal(events[0].data.conversationId, 'conv-phase-f-0001');
  assert.equal(events[0].data.provider, 'deepseek');
  assert.equal(events[0].data.model, 'deepseek-flash');
  assert.equal(events[0].data.mode, 'solve');
  assert.deepEqual(events[0].data.reference, { kind: 'quiz-question', resourceId: 'quiz-2026-0001-v3' });
  assert.equal(events.map((item) => item.data.text ?? '').join(''), '设 $f(x)=x^2$。答案是 $2x$。');
  assert.deepEqual(events.at(-1).data.usage, { inputTokens: 21, outputTokens: 7 });
  assert.equal(events.at(-1).data.stopped, false);

  // 请求只发往注册表端点，且携带用户的 Key；客户端无法指定任意 URL。
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, 'https://api.deepseek.com/chat/completions');
  assert.equal(calls[0].payload.model, 'deepseek-flash');
  assert.equal(calls[0].payload.stream, true);
  assert.equal(calls[0].payload.stream_options.include_usage, true);
  assert.deepEqual(calls[0].payload.thinking, { type: 'disabled' });
  assert.ok(calls[0].payload.max_tokens <= 8192);
  assert.equal(calls[0].headers.authorization, `Bearer ${PLAINTEXT_KEY}`);
  assert.equal(calls[0].init.redirect, 'manual');

  const [systemMode, systemContext, ...history] = calls[0].payload.messages;
  assert.equal(systemMode.role, 'system');
  assert.match(systemMode.content, /详细解答/);
  assert.match(systemMode.content, /不得虚构其他 URL/);
  assert.equal(systemContext.role, 'system');
  // 原始 LaTeX 结构必须完整传输，而不是渲染后的纯文本。
  assert.ok(systemContext.content.includes('\\lim\\limits_{x\\to 0}\\dfrac{\\sin 3x}{x}'), 'raw LaTeX preserved');
  assert.match(systemContext.content, /随机题库题目/);
  assert.match(systemContext.content, /quiz-2026-0001-v3/);
  assert.match(systemContext.content, /同济大学第七版上册/);
  assert.match(systemContext.content, /我选了 B/);
  assert.match(systemContext.content, /C，值为 3/);
  assert.match(systemContext.content, /本节练习 \/exercises\?section=1\.3/);
  assert.ok(!systemContext.content.includes('evil.test'), 'non-allowlisted reference links are dropped');
  assert.deepEqual(history.map((item) => item.role), ['assistant', 'user', 'user'], 'client-supplied system messages are rejected');
  assert.ok(!history.some((item) => item.role === 'system'));
  assert.equal(history.at(-1).content, '为什么这个选项不正确？');

  const usage = db.rows('ai_usage_daily');
  assert.equal(usage.length, 1);
  assert.equal(usage[0].calls, 1);
  assert.ok(usage[0].input_chars > 0 && usage[0].output_chars > 0);

  // 六种教学模式各自下发对应指令。
  const modeProbe = { explain: /知识点讲解/, heuristic: /启发式解题/, solve: /详细解答/, 'wrong-analysis': /错题分析/, drill: /专项训练/, review: /个性化复习建议/ };
  for (const mode of Object.keys(modeProbe)) {
    const before = calls.length;
    const result = await chat(app, learner, { provider: 'deepseek', mode, content: '这道题怎么想' });
    assert.equal(result.status, 200, result.text);
    assert.match(calls[before].payload.messages[0].content, modeProbe[mode], mode);
  }
  const fallback = await chat(app, learner, { provider: 'deepseek', mode: 'sudo-mode', content: '随便' });
  assert.equal(fallback.status, 200);
  assert.match(calls.at(-1).payload.messages[0].content, /知识点讲解/);
});

test('上游只有思维链或完全空流时返回 empty_response，不发送成功 done', async () => {
  const reasoningOnly = [
    { choices: [{ delta: { reasoning_content:'仅思维链，不是最终答案' }, finish_reason: null }] },
    { choices: [{ delta: {}, finish_reason: 'stop' }], usage: { prompt_tokens: 9, completion_tokens: 4 } },
  ].map((payload) => `data: ${JSON.stringify(payload)}\n\n`).join('') + 'data: [DONE]\n\n';
  for (const scenario of [
    { name: 'empty', body: 'data: [DONE]\n\n' },
    { name: 'reasoning-only', body: reasoningOnly },
  ]) {
    const { app, db, learner } = await setup({
      handler: () => new Response(scenario.body, { status: 200, headers: { 'content-type': 'text/event-stream' } }),
    });
    await saveConnection(app, learner, { provider: 'deepseek', apiKey: PLAINTEXT_KEY });
    const result = await chat(app, learner, { provider: 'deepseek', content: '请回答' });
    assert.equal(result.status, 200, scenario.name);
    const events = parseSseEvents(result.text);
    assert.deepEqual(events.map((item) => item.event), ['meta', 'error'], scenario.name);
    assert.equal(events.at(-1).data.code, 'empty_response', scenario.name);
    assert.ok(!result.text.includes('仅思维链'), 'reasoning_content is not exposed as an answer');
    assert.equal(db.rows('ai_usage_daily')[0].output_chars, 0, scenario.name);
  }
});

test('上下文安全：默认不带答案与作答，授权后才传输', async () => {
  const { app, calls, learner } = await setup();
  await saveConnection(app, learner, { provider: 'deepseek', apiKey: PLAINTEXT_KEY });
  const base = {
    kind: 'wrong-question',
    resourceId: 'wrong-9001',
    stem: '求 $\\int_0^1 x e^x\\,dx$',
    correctAnswer: '$1$',
    explanation: '分部积分得 $1$。',
    userAnswer: '我写了 $0$',
  };
  const result = await chat(app, learner, { provider: 'deepseek', mode: 'heuristic', content: '给我一点提示', reference: base });
  assert.equal(result.status, 200, result.text);
  const context = calls[0].payload.messages[1].content;
  assert.ok(!context.includes('我写了'), 'user answer withheld without authorization');
  assert.ok(!context.includes('分部积分'), 'explanation withheld by default');
  assert.match(context, /请勿直接给出最终结果/);

  const authorized = await chat(app, learner, {
    provider: 'deepseek', mode: 'wrong-analysis', content: '我错在哪一步',
    reference: { ...base, allowPersonalData: true, includeAnswer: true },
  });
  assert.equal(authorized.status, 200, authorized.text);
  const full = calls[1].payload.messages[1].content;
  assert.match(full, /我写了 \$0\$/);
  assert.match(calls[1].payload.messages[0].content, /错题分析/);
  assert.ok(!/请勿直接给出最终结果/.test(full));

  const oversized = await chat(app, learner, { provider: 'deepseek', content: '太长', reference: { ...base, stem: 'x'.repeat(AI_LIMITS.maxReferenceChars + 500) } });
  assert.equal(oversized.status, 413);
  assert.equal(oversized.body.error, 'reference_too_large');
  const invalid = await chat(app, learner, { provider: 'deepseek', content: '坏引用', reference: { kind: 'javascript', stem: 'alert(1)' } });
  assert.equal(invalid.status, 400);
  assert.equal(invalid.body.error, 'invalid_reference');
  const empty = await chat(app, learner, { provider: 'deepseek', content: '   ' });
  assert.equal(empty.status, 400);
  assert.equal(empty.body.error, 'empty_prompt');
  const huge = await chat(app, learner, { provider: 'deepseek', content: 'y'.repeat(AI_LIMITS.maxInputChars + 10) });
  assert.equal(huge.status, 200);
  assert.ok(calls.at(-1).payload.messages.at(-1).content.length <= AI_LIMITS.maxInputChars + 1);

  // 十类快捷按钮对应的资源类型全部可引用。
  assert.deepEqual(Object.keys(REFERENCE_KIND_LABELS), [
    'knowledge-card', 'course-example', 'exercise', 'cross-problem', 'quiz-question',
    'guided-problem', 'wrong-question', 'paper-analysis', 'formula', 'graph-node',
  ]);
  for (const kind of Object.keys(REFERENCE_KIND_LABELS)) {
    const accepted = await chat(app, learner, { provider: 'deepseek', content: '讲讲这个', reference: { kind, resourceId: `ref-${kind}` } });
    assert.equal(accepted.status, 200, `${kind} is a referenceable resource`);
  }
});

test('站内引用链接：真实路由全部保留，外链与伪协议一律丢弃', async () => {
  const { app, calls, learner } = await setup();
  await saveConnection(app, learner, { provider: 'deepseek', apiKey: PLAINTEXT_KEY });
  const realLinks = [
    { url: '/universities/dlut/learn/dlut-1-1?tab=cards&card=dut-1-1-def-1', label: '本小节知识卡片' },
    { url: '/universities/tongji/learn/tj-2-3?tab=exercises', label: '本小节课后练习' },
    { url: '/universities/pku/learn/pku-3-2?tab=cross', label: '本小节跨教材精选' },
    { url: '/randomized-quiz?mode=random&chapter=1&textbook=dlut&topic=%E6%9E%81%E9%99%90&count=10', label: '随机训练' },
    { url: '/knowledge-graph?uni=dlut&view=chapter&chapter=1&node=kg:dlut:section:1-1', label: '知识图谱中的位置' },
    { url: '/formula-reference#%E5%9F%BA%E6%9C%AC%E5%88%9D%E7%AD%89%E5%87%BD%E6%95%B0%E7%9A%84%E5%AF%BC%E6%95%B0', label: '在公式速查中查看' },
    { url: '/solver?p=cross-tj-1-2-01', label: '引导式解题' },
    { url: '/wrong-questions', label: '错题本' },
  ];
  const badLinks = [
    { url: '//evil.test/x', label: '协议相对' },
    { url: 'https://evil.test/x', label: '绝对外链' },
    { url: 'javascript:alert(1)', label: '伪协议' },
    { url: '/../../etc/passwd', label: '目录穿越' },
    { url: '/universities/dlut/learn/1?next=//evil.test', label: '参数内外链', keep: false },
    { url: `/exercises?x=${'y'.repeat(220)}`, label: '超长' },
  ];
  const result = await chat(app, learner, {
    provider: 'deepseek', content: '讲讲这一节',
    reference: { kind: 'knowledge-card', resourceId: 'dut-1-1-def-1', links: [...realLinks, ...badLinks] },
  });
  assert.equal(result.status, 200, result.text);
  const context = calls[0].payload.messages[1].content;
  for (const link of realLinks) {
    assert.ok(context.includes(link.url), `kept: ${link.url}`);
  }
  assert.ok(!context.includes('evil.test'), 'no external host leaks into the prompt');
  assert.ok(!context.includes('javascript:'), 'no pseudo-protocol');
  assert.ok(!context.includes('etc/passwd'), 'no traversal');
});

test('上游异常只回传安全错误码，不泄露原始报文', async () => {
  const failing = [
    { name: 'http-500', handler: () => jsonFetch(500, { error: { message: `boom ${PLAINTEXT_KEY}` } }), code: 'provider_unavailable' },
    { name: 'bad-model', handler: () => jsonFetch(400, { error: { code: 'ModelNotExist', message: 'model not exist' } }), code: 'invalid_model' },
    { name: 'offline', handler: () => { throw new TypeError('connection reset by peer'); }, code: 'provider_unreachable' },
  ];
  for (const scenario of failing) {
    const { app, learner } = await setup({ handler: scenario.handler });
    await saveConnection(app, learner, { provider: 'deepseek', apiKey: PLAINTEXT_KEY });
    const result = await chat(app, learner, { provider: 'deepseek', content: '还在吗' });
    assert.equal(result.status, 200, scenario.name);
    const events = parseSseEvents(result.text);
    assert.equal(events.at(-1).event, 'error', scenario.name);
    assert.equal(events.at(-1).data.code, scenario.code, scenario.name);
    assert.ok(!result.text.includes(PLAINTEXT_KEY), `${scenario.name}: no credential leak`);
    assert.ok(!/connection reset/.test(result.text), `${scenario.name}: no raw transport detail`);
  }
});

test('主密钥与库中密文不匹配时解密失败，绝不降级', async () => {
  const { app, db, calls, learner } = await setup();
  await saveConnection(app, learner, { provider: 'deepseek', apiKey: PLAINTEXT_KEY });
  assert.equal(calls.length, 0);
  // 换一个主密钥重建应用（模拟 Secret 轮换后旧密文不可用）。
  const rotated = createApplication({
    db,
    origin: ORIGIN,
    deps: { secretBox: await createSecretBox(OTHER_KEY), fetchImpl: async () => { throw new Error('unreachable'); }, now: () => Date.now() },
  });
  const result = await api(rotated, '/api/ai/chat', { method: 'POST', token: learner.token, body: { provider: 'deepseek', content: '还能用吗' } });
  assert.equal(result.status, 503);
  assert.equal(result.body.error, 'byok_decrypt_failed');
  assert.ok(!result.text.includes(PLAINTEXT_KEY));
});

test('每日配额用尽后不再调用模型', async () => {
  const { app, db, calls, learner } = await setup();
  await saveConnection(app, learner, { provider: 'deepseek', apiKey: PLAINTEXT_KEY });
  await db.from('ai_usage_daily').insert({
    owner_id: learner.id,
    day: new Date().toISOString().slice(0, 10),
    calls: AI_LIMITS.dailyCallLimit,
    input_chars: 1,
    output_chars: 1,
    updated_at: new Date().toISOString(),
  });
  const blocked = await chat(app, learner, { provider: 'deepseek', content: '再问一次' });
  assert.equal(blocked.status, 429);
  assert.equal(blocked.body.error, 'daily_quota_exceeded');
  assert.equal(calls.length, 0, 'no upstream call after the quota is spent');
  const state = await api(app, '/api/ai/byok', { token: learner.token });
  assert.equal(state.body.usage.calls, AI_LIMITS.dailyCallLimit);
  assert.equal(state.body.usage.limit, AI_LIMITS.dailyCallLimit);
});

test('并发闸门与取消：两条流占满名额，结束后自动释放', async () => {
  const held = await setupWithGate();
  const first = await rawChat(held.app, held.learner.token, { provider: 'deepseek', content: '第一条' });
  const second = await rawChat(held.app, held.learner.token, { provider: 'deepseek', content: '第二条' });
  assert.equal(first.status, 200);
  assert.equal(second.status, 200);
  const third = await rawChat(held.app, held.learner.token, { provider: 'deepseek', content: '第三条' });
  assert.equal(third.status, 429);
  assert.equal(JSON.parse(await third.text()).error, 'too_many_concurrent');

  held.release();
  await first.text();
  await second.text();
  const fourth = await rawChat(held.app, held.learner.token, { provider: 'deepseek', content: '第四条' });
  assert.equal(fourth.status, 200, 'slots released when the streams finish');
  held.release();
  await fourth.text();

  // 客户端主动断开：取消流出即可回收名额。
  const fifth = await rawChat(held.app, held.learner.token, { provider: 'deepseek', content: '第五条' });
  assert.equal(fifth.status, 200);
  const sixth = await rawChat(held.app, held.learner.token, { provider: 'deepseek', content: '第六条' });
  assert.equal(sixth.status, 200);
  const seventh = await rawChat(held.app, held.learner.token, { provider: 'deepseek', content: '第七条' });
  assert.equal(seventh.status, 429);
  await seventh.text();
  held.release();
  await fifth.body.cancel();
  await sixth.text();
  const eighth = await rawChat(held.app, held.learner.token, { provider: 'deepseek', content: '第八条' });
  assert.equal(eighth.status, 200, 'body.cancel() frees the slot');
  held.release();
  await eighth.text();

  // 请求信号中止：上游被取消，名额同样回收。
  const controller = new AbortController();
  const ninth = await rawChat(held.app, held.learner.token, { provider: 'deepseek', content: '第九条' }, controller.signal);
  const reader = ninth.body.getReader();
  const decoder = new TextDecoder();
  const seen = [];
  for (let index = 0; index < 2; index += 1) {
    const chunk = await reader.read();
    if (chunk.done) break;
    seen.push(decoder.decode(chunk.value, { stream: true }));
  }
  assert.match(seen.join(''), /event: (meta|delta)/);
  controller.abort();
  held.release();
  await reader.read().catch(() => null);
  const tenth = await rawChat(held.app, held.learner.token, { provider: 'deepseek', content: '第十条' });
  assert.equal(tenth.status, 200, 'aborting the request frees the slot');
  held.release();
  await tenth.text();
});

async function setupWithGate() {
  const db = new FakeDb();
  const secretBox = await createSecretBox(MASTER_KEY);
  const holders = [];
  const app = createApplication({
    db,
    origin: ORIGIN,
    deps: {
      secretBox,
      now: () => Date.now(),
      fetchImpl: async (url, init) => {
        const gate = deferred();
        holders.push(gate);
        // 上游被取消时结束流出，模拟真实 fetch 的 signal 行为。
        if (init.signal) {
          if (init.signal.aborted) gate.resolve();
          else init.signal.addEventListener('abort', () => gate.resolve(), { once: true });
        }
        const stream = new ReadableStream({
          async start(controller) {
            controller.enqueue(encode('data: {"choices":[{"delta":{"content":"正在思考"},"finish_reason":null}]}\n\n'));
            await gate.promise;
            controller.enqueue(encode('data: {"choices":[{"delta":{},"finish_reason":"stop"}],"usage":{"prompt_tokens":5,"completion_tokens":2}}\n\n'));
            controller.enqueue(encode('data: [DONE]\n\n'));
            controller.close();
          },
          cancel() { gate.resolve(); },
        });
        return new Response(stream, { status: 200, headers: { 'content-type': 'text/event-stream' } });
      },
    },
  });
  const learner = await register(app, `ai_gate_${holders.length}_${Math.floor(Math.random() * 1e6)}`);
  await saveConnection(app, learner, { provider: 'deepseek', apiKey: PLAINTEXT_KEY });
  return {
    app, db, learner,
    release: () => holders.forEach((gate) => gate.resolve()),
  };
}
