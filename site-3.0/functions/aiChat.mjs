// AI 导师服务端：BYOK 配置、连接测试与流式推理。
// 原则：密钥只以 AES-GCM 密文入库；缺少平台加密 Secret 时一律拒绝推理，绝不降级为明文。

import { AppError, json, readJson, rows } from './http.mjs';
import { audit } from './permissions.mjs';
import { consume } from './limiter.mjs';
import { getProvider, listProviders, normalizeApiKey, normalizeModel, streamChatCompletion, collectChatCompletion, PROVIDER_LIMITS } from './aiProviders.mjs';

export const AI_LIMITS = {
  maxInputChars: 6000,
  maxReferenceChars: 12000,
  maxHistoryMessages: 12,
  maxOutputTokens: 4096,
  dailyCallLimit: 120,
  concurrentPerUser: 2,
  timeoutMs: 60000,
};

export const TEACHING_MODES = ['explain', 'heuristic', 'solve', 'wrong-analysis', 'drill', 'review'];
const MODE_LABELS = {
  explain: '知识点讲解',
  heuristic: '启发式解题',
  solve: '详细解答',
  'wrong-analysis': '错题分析',
  drill: '专项训练',
  review: '个性化复习建议',
};

// 与 src/routes.ts 的真实路由形态保持一致；协议相对地址、外链、脚本一律拒绝。
const INTERNAL_PATH_PATTERN = /^\/(?:universities|learn|exercises|cross|quiz|randomized-quiz|wrong|wrong-questions|graph|knowledge-graph|knowledge-cards|formulas|formula-reference|solver|lab|account|settings|ai-tutor)(?:[/?#][A-Za-z0-9_\-.:/?=&%#]*)?$/;

function isPlainRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function boundedText(value, maxChars) {
  if (typeof value !== 'string') return '';
  const trimmed = value.replace(/\r\n?/g, '\n').trim();
  return trimmed.length > maxChars ? `${trimmed.slice(0, maxChars)}…` : trimmed;
}

function textList(value, maxItems, maxChars) {
  if (!Array.isArray(value)) return [];
  return value.map((item) => boundedText(typeof item === 'string' ? item : isPlainRecord(item) ? item.text ?? '' : '', maxChars)).filter(Boolean).slice(0, maxItems);
}

function safeStringList(value, maxItems, pattern) {
  if (!Array.isArray(value)) return [];
  return value.filter((item) => typeof item === 'string' && pattern.test(item)).slice(0, maxItems);
}

// 站内推荐只允许真实路由形态，模型或前端伪造的外链/脚本地址一律丢弃。
function safeLinks(value, maxItems = 8) {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item) => isPlainRecord(item)
      && typeof item.url === 'string'
      && INTERNAL_PATH_PATTERN.test(item.url)
      // 参数里再藏一个 // 也可能会被某些渲染器当成协议相对地址。
      && !item.url.slice(1).includes('//')
      && item.url.length <= 200)
    .slice(0, maxItems)
    .map((item) => ({ url: item.url, label: boundedText(item.label, 60) || item.url }));
}

function parseReference(raw) {
  if (raw === undefined || raw === null) return null;
  if (!isPlainRecord(raw)) throw new AppError('invalid_reference', 400);
  const kind = boundedText(raw.kind, 32).toLowerCase();
  if (!/^[a-z][a-z0-9-]{1,31}$/.test(kind) || !Object.hasOwn(REFERENCE_KIND_LABELS, kind)) throw new AppError('invalid_reference', 400);
  const allowPersonal = raw.allowPersonalData === true;
  const includeAnswer = raw.includeAnswer === true;
  const reference = {
    kind,
    resourceId: boundedText(raw.resourceId, 80),
    title: boundedText(raw.title, 120),
    textbook: boundedText(raw.textbook, 40),
    chapter: boundedText(raw.chapter, 60),
    sectionId: boundedText(raw.sectionId, 60),
    sectionTitle: boundedText(raw.sectionTitle, 80),
    stem: boundedText(raw.stem, AI_LIMITS.maxReferenceChars),
    options: textList(raw.options, 8, 300),
    formulas: textList(raw.formulas, 24, 400),
    concepts: safeStringList(raw.concepts, 12, /^[\w\u4e00-\u9fa5 .·-]{1,40}$/),
    links: safeLinks(raw.links),
    userAnswer: allowPersonal ? boundedText(raw.userAnswer, 2000) : '',
    correctAnswer: includeAnswer ? boundedText(raw.correctAnswer, 1500) : '',
    explanation: includeAnswer ? boundedText(raw.explanation, 4000) : '',
    allowPersonalData: allowPersonal,
    includeAnswer,
  };
  const size = reference.stem.length + reference.options.join('').length + reference.formulas.join('').length
    + reference.userAnswer.length + reference.correctAnswer.length + reference.explanation.length;
  if (size > AI_LIMITS.maxReferenceChars) throw new AppError('reference_too_large', 413);
  if (!reference.resourceId && !reference.title && !reference.stem) throw new AppError('invalid_reference', 400);
  return reference;
}

// 十类可引用资源：服务端只接受这些 kind，未知类型直接拒绝，避免任意标签注入上下文块。
export const REFERENCE_KIND_LABELS = {
  'knowledge-card': '知识卡片', 'course-example': '课堂例题', 'exercise': '课后练习', 'cross-problem': '跨教材精选题',
  'quiz-question': '随机题库题目', 'guided-problem': '引导式解题题目', 'wrong-question': '错题本题目', 'paper-analysis': '历史试卷解析',
  'formula': '公式速查条目', 'graph-node': '知识图谱节点',
};

function referenceBlock(reference) {
  if (!reference) return '';
  const lines = ['【用户引用的学习资源】'];
  const typeName = REFERENCE_KIND_LABELS[reference.kind];
  lines.push(`类型：${typeName}；资源 ID：${reference.resourceId || '未提供'}`);
  if (reference.textbook) lines.push(`教材版本：${reference.textbook}`);
  if (reference.chapter || reference.sectionTitle) lines.push(`章节：${[reference.chapter, reference.sectionTitle].filter(Boolean).join(' / ')}`);
  if (reference.title) lines.push(`标题：${reference.title}`);
  if (reference.stem) lines.push(`题干/正文（保留原始 LaTeX）：\n${reference.stem}`);
  if (reference.options.length) lines.push(`选项：\n${reference.options.map((option, index) => `${index + 1}. ${option}`).join('\n')}`);
  if (reference.formulas.length) lines.push(`公式：\n${reference.formulas.join('\n')}`);
  if (reference.concepts.length) lines.push(`对应知识点：${reference.concepts.join('、')}`);
  if (reference.links.length) lines.push(`站内相关资源：${reference.links.map((link) => `${link.label} ${link.url}`).join('；')}`);
  if (reference.userAnswer) lines.push(`用户在该题的作答（用户已授权传输）：\n${reference.userAnswer}`);
  if (reference.correctAnswer) lines.push(`参考答案（本站已校对）：\n${reference.correctAnswer}`);
  if (reference.explanation) lines.push(`参考解析（本站已校对）：\n${reference.explanation}`);
  if (!reference.includeAnswer) lines.push('注意：本次未提供标准答案与解析，请勿直接给出最终结果。');
  return lines.join('\n');
}

function modeInstructions(mode, reference) {
  const base = '你是 Calculus Studio 的高数 AI 导师。回答使用 Markdown，公式一律用 $...$ 或 $$...$$ 的原始 LaTeX，不使用 HTML。';
  const guard = [
    '不确定的内容要明确说明，不要编造教材页码、真题年份或站内链接。',
    reference?.links?.length ? '推荐站内资源时只能使用上面列出的站内地址，不得虚构其他 URL。' : '本次没有可信的站内资源清单，不要给出任何站内链接。',
    '不要索要账号信息、API Key 或个人身份资料。',
  ].join('');
  const byMode = {
    explain: '模式：知识点讲解。讲清定义/定理的直觉、成立条件、常见易错点，必要时给一个典型小例子。',
    heuristic: '模式：启发式解题。只给思路线索、下一步提示和需要复习的知识点，禁止输出最终答案或完整解题过程；用户明确要求时才给下一步。',
    solve: '模式：详细解答。给出逐步推导，标注每步依据的定理或公式，最后给出可核对的结论。',
    'wrong-analysis': '模式：错题分析。先定位用户作答出错的具体步骤与错误概念，再给出正确思路要点与同类题复习建议。',
    drill: '模式：专项训练。围绕引用资源的知识点设计少量新题，题干自洽、难度递进，并说明考查点。',
    review: '模式：个性化复习建议。基于引用资源与用户作答情况，给出复习顺序、重点与自查问题。',
  };
  return `${base}\n${byMode[mode] ?? byMode.explain}\n${guard}`;
}

function buildMessages({ mode, reference, history, content }) {
  const messages = [{ role: 'system', content: modeInstructions(mode, reference) }];
  const context = referenceBlock(reference);
  if (context) messages.push({ role: 'system', content: context });
  for (const item of history) messages.push({ role: item.role, content: item.content });
  messages.push({ role: 'user', content });
  return messages;
}

function parseHistory(rawHistory) {
  if (!Array.isArray(rawHistory)) return [];
  const history = [];
  for (const item of rawHistory.slice(-AI_LIMITS.maxHistoryMessages)) {
    if (!isPlainRecord(item)) continue;
    const role = item.role === 'assistant' ? 'assistant' : item.role === 'user' ? 'user' : null;
    if (!role) continue;
    const content = boundedText(item.content, AI_LIMITS.maxInputChars);
    if (!content) continue;
    history.push({ role, content });
  }
  return history;
}

function maskedConnection(row) {
  return {
    provider: row.provider,
    last4: row.last4,
    status: row.status,
    keyVersion: row.key_version,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

async function listConnections(db, ownerId) {
  return rows(await db.from('byok_connections')
    .select('provider,last4,status,key_version,created_at,updated_at')
    .eq('owner_id', ownerId).eq('status', 'active').limit(10));
}

function todayKey(now) {
  return new Date(now).toISOString().slice(0, 10);
}

async function usageToday(db, ownerId, now) {
  const found = rows(await db.from('ai_usage_daily').select('calls,input_chars,output_chars')
    .eq('owner_id', ownerId).eq('day', todayKey(now)).limit(1));
  return found[0] ?? { calls: 0, input_chars: 0, output_chars: 0 };
}

async function recordUsage(db, ownerId, now, delta) {
  const day = todayKey(now);
  const existing = rows(await db.from('ai_usage_daily').select('owner_id,day,calls,input_chars,output_chars,updated_at')
    .eq('owner_id', ownerId).eq('day', day).limit(1));
  const stamp = new Date(now).toISOString();
  if (existing.length === 1) {
    const row = existing[0];
    await db.from('ai_usage_daily').update({
      calls: row.calls + delta.calls,
      input_chars: row.input_chars + delta.inputChars,
      output_chars: row.output_chars + delta.outputChars,
      updated_at: stamp,
    }).eq('owner_id', ownerId).eq('day', day);
    return;
  }
  await db.from('ai_usage_daily').insertIfAbsent({
    owner_id: ownerId, day, calls: delta.calls, input_chars: delta.inputChars, output_chars: delta.outputChars, updated_at: stamp,
  }, { onConflict: 'owner_id,day' }).select('owner_id');
}

// 单实例内的并发闸门；跨实例由每日配额与限流器共同兜底。
const inFlight = new Map();
function acquireOwner(ownerId) {
  const current = inFlight.get(ownerId) ?? 0;
  if (current >= AI_LIMITS.concurrentPerUser) return false;
  inFlight.set(ownerId, current + 1);
  return true;
}
function releaseOwner(ownerId) {
  const next = (inFlight.get(ownerId) ?? 1) - 1;
  if (next <= 0) inFlight.delete(ownerId);
  else inFlight.set(ownerId, next);
}

function requireBox(deps) {
  const box = deps.secretBox;
  if (!box || box.ready !== true) throw new AppError('byok_encryption_unavailable', 503);
  return box;
}

async function takeQuota(db, scope, username, now) {
  const result = await consume(db, scope, username, now);
  if (result.allowed !== true) throw new AppError('too_many_requests', 429);
  return result;
}

export async function byokState(db, principal, deps) {
  const connections = await listConnections(db, principal.id);
  const usage = await usageToday(db, principal.id, deps.now());
  return json({
    configured: connections.length > 0,
    inferenceEnabled: deps.secretBox?.ready === true,
    encryptionReady: deps.secretBox?.ready === true,
    providers: listProviders({ enabledOnly: false }),
    connections,
    usage: { calls: usage.calls, limit: AI_LIMITS.dailyCallLimit, outputTokensDefault: PROVIDER_LIMITS.defaultOutputTokens },
    modes: TEACHING_MODES.map((mode) => ({ id: mode, label: MODE_LABELS[mode] })),
    limits: { inputChars: AI_LIMITS.maxInputChars, referenceChars: AI_LIMITS.maxReferenceChars, historyMessages: AI_LIMITS.maxHistoryMessages },
  });
}

export async function saveByokConnection(db, principal, request, deps) {
  const payload = await readJson(request);
  if (!isPlainRecord(payload)) throw new AppError('invalid_input', 400);
  const provider = getProvider(payload.provider);
  if (!provider) throw new AppError('provider_unsupported', 400);
  const apiKey = normalizeApiKey(payload.apiKey);
  if (!apiKey) throw new AppError('invalid_api_key_format', 400);
  const model = normalizeModel(provider, payload.model ?? provider.models[0]);
  if (!model) throw new AppError('invalid_model', 400);
  await takeQuota(db, 'byokSave', principal.username, deps.now());
  const box = requireBox(deps);
  const sealed = await box.encrypt(principal.id, provider.id, apiKey);
  const stamp = new Date(deps.now()).toISOString();
  const existing = rows(await db.from('byok_connections').select('id,secret_fingerprint').eq('owner_id', principal.id).eq('provider', provider.id).limit(1));
  if (existing.length === 1) {
    const unchanged = existing[0].secret_fingerprint === sealed.fingerprint;
    const updated = rows(await db.from('byok_connections').update({
      encrypted_secret: sealed.encrypted,
      nonce: sealed.nonce,
      key_version: sealed.keyVersion,
      secret_fingerprint: sealed.fingerprint,
      last4: sealed.last4,
      status: 'active',
      updated_at: stamp,
    }).eq('owner_id', principal.id).eq('provider', provider.id).select('provider,last4,status'));
    if (updated.length !== 1) throw new AppError('byok_save_failed', 503);
    await audit(db, principal, 'ai_byok_save', 'byok_connection', provider.id, { provider: provider.id, unchanged, last4: sealed.last4, model });
    return json({ saved: true, unchanged, connection: maskedConnection({ ...updated[0], provider: provider.id, key_version: sealed.keyVersion, created_at: null, updated_at: stamp }), model });
  }
  const inserted = rows(await db.from('byok_connections').insertIfAbsent({
    id: crypto.randomUUID(),
    owner_id: principal.id,
    provider: provider.id,
    encrypted_secret: sealed.encrypted,
    nonce: sealed.nonce,
    key_version: sealed.keyVersion,
    secret_fingerprint: sealed.fingerprint,
    last4: sealed.last4,
    status: 'active',
    created_at: stamp,
    updated_at: stamp,
  }, { onConflict: 'owner_id,provider' }).select('provider,last4,status,key_version,created_at,updated_at'));
  if (inserted.length !== 1) throw new AppError('byok_save_failed', 503);
  await audit(db, principal, 'ai_byok_save', 'byok_connection', provider.id, { provider: provider.id, created: true, last4: sealed.last4, model });
  return json({ saved: true, unchanged: false, connection: inserted[0], model });
}

export async function deleteByokConnection(db, principal, request, deps) {
  let payload = {};
  try {
    payload = await readJson(request);
  } catch (error) {
    if (error?.code !== 'invalid_input') throw error;
  }
  const providerId = isPlainRecord(payload) && typeof payload.provider === 'string' ? payload.provider : new URL(request.url).searchParams.get('provider');
  const provider = getProvider(providerId);
  if (!provider) throw new AppError('provider_unsupported', 400);
  const removed = rows(await db.from('byok_connections').delete()
    .eq('owner_id', principal.id).eq('provider', provider.id).select('provider'));
  if (removed.length === 0) throw new AppError('byok_connection_not_found', 404);
  await audit(db, principal, 'ai_byok_delete', 'byok_connection', provider.id, { provider: provider.id });
  return json({ deleted: true, provider: provider.id });
}

function selectConnection(db, ownerId, providerId) {
  return db.from('byok_connections')
    .select('id,owner_id,provider,encrypted_secret,nonce,key_version,secret_fingerprint,last4,status')
    .eq('owner_id', ownerId).eq('provider', providerId).limit(1);
}

// 只有连接属主本人可以解密；管理员不在这条链路上，密钥对其他账号结构上不可用。
async function decryptFor(deps, db, principal, providerId) {
  const provider = getProvider(providerId);
  if (!provider) throw new AppError('provider_unsupported', 400);
  const box = requireBox(deps);
  const row = rows(await selectConnection(db, principal.id, provider.id))[0] ?? null;
  if (!row) throw new AppError('byok_not_configured', 409);
  if (row.status !== 'active') throw new AppError('byok_revoked', 409);
  const apiKey = await box.decrypt(principal.id, provider.id, row);
  if (!apiKey) throw new AppError('byok_decrypt_failed', 503);
  return { provider, apiKey, row };
}

export async function testByokConnection(db, principal, request, deps) {
  const payload = await readJson(request);
  if (!isPlainRecord(payload)) throw new AppError('invalid_input', 400);
  await takeQuota(db, 'byokTest', principal.username, deps.now());
  const { provider, apiKey } = await decryptFor(deps, db, principal, payload.provider);
  const model = normalizeModel(provider, payload.model) ?? normalizeModel(provider, provider.models[0]);
  if (!model) throw new AppError('invalid_model', 400);
  const started = deps.now();
  let outcome;
  try {
    outcome = await collectChatCompletion({
      provider,
      apiKey,
      model,
      messages: [{ role: 'user', content: 'ping' }],
      maxTokens: 16,
      temperature: 0,
      stream: false,
      signal: AbortSignal.timeout(Math.min(20000, AI_LIMITS.timeoutMs)),
      fetchImpl: deps.fetchImpl,
    });
  } catch (error) {
    const code = error instanceof Error && /^[a-z_]+$/.test(error.message) ? error.message : 'provider_unreachable';
    await audit(db, principal, 'ai_byok_test', 'byok_connection', provider.id, { provider: provider.id, ok: false, code });
    // 服务商侧的余额/限流原样映射成同族状态码，其余统一为 502，绝不回传上游报文。
    const status = code === 'invalid_api_key' ? 401 : code === 'insufficient_balance' ? 402 : code === 'rate_limited' ? 429 : 502;
    throw new AppError(code, status);
  }
  const echoed = typeof outcome.text === 'string' && outcome.text.length > 0;
  if (!echoed) {
    await audit(db, principal, 'ai_byok_test', 'byok_connection', provider.id, { provider: provider.id, ok: false, code: 'empty_response' });
    throw new AppError('empty_response', 502);
  }
  await audit(db, principal, 'ai_byok_test', 'byok_connection', provider.id, { provider: provider.id, ok: true, model, ms: deps.now() - started });
  return json({ ok: true, provider: provider.id, model, latencyMs: deps.now() - started, echoed });
}

function sseHeaders() {
  return {
    'content-type': 'text/event-stream; charset=utf-8',
    'cache-control': 'no-cache, no-store',
    connection: 'keep-alive',
    'x-accel-buffering': 'no',
  };
}

function sseEvent(name, payload) {
  return `event: ${name}\ndata: ${JSON.stringify(payload)}\n\n`;
}

export async function startAiChat(db, principal, request, deps) {
  const payload = await readJson(request);
  if (!isPlainRecord(payload)) throw new AppError('invalid_input', 400);
  const content = boundedText(payload.content, AI_LIMITS.maxInputChars);
  if (!content) throw new AppError('empty_prompt', 400);
  const mode = TEACHING_MODES.includes(payload.mode) ? payload.mode : 'explain';
  const reference = parseReference(payload.reference);
  const history = parseHistory(payload.history);
  const requested = getProvider(payload.provider);
  if (!requested) throw new AppError('provider_unsupported', 400);
  const model = normalizeModel(requested, payload.model) ?? normalizeModel(requested, requested.models[0]);
  if (!model) throw new AppError('invalid_model', 400);
  await takeQuota(db, 'aiChat', principal.username, deps.now());
  const usage = await usageToday(db, principal.id, deps.now());
  if (usage.calls >= AI_LIMITS.dailyCallLimit) throw new AppError('daily_quota_exceeded', 429);
  if (!acquireOwner(principal.id)) throw new AppError('too_many_concurrent', 429);
  // 并发名额一直占用到流出结束（或客户端断开），由 release() 统一释放。
  let released = false;
  const release = () => {
    if (released) return;
    released = true;
    releaseOwner(principal.id);
  };
  let prepared;
  try {
    prepared = await decryptFor(deps, db, principal, requested.id);
  } catch (error) {
    release();
    throw error;
  }
  const { provider, apiKey } = prepared;
  const maxTokens = Number.isSafeInteger(payload.maxTokens) && payload.maxTokens > 0
    ? Math.min(payload.maxTokens, provider.maxOutputTokens ?? AI_LIMITS.maxOutputTokens, AI_LIMITS.maxOutputTokens)
    : PROVIDER_LIMITS.defaultOutputTokens;
  const messages = buildMessages({ mode, reference, history, content });
  const inputChars = messages.reduce((sum, item) => sum + item.content.length, 0);
  const conversationId = typeof payload.conversationId === 'string' && /^[A-Za-z0-9_-]{8,64}$/.test(payload.conversationId)
    ? payload.conversationId
    : crypto.randomUUID();

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(new Error('provider_timeout')), AI_LIMITS.timeoutMs);
  if (typeof request.signal?.addEventListener === 'function') {
    request.signal.addEventListener('abort', () => controller.abort(new Error('aborted')), { once: true });
  } else if (request.signal) {
    request.signal.onabort = () => controller.abort(new Error('aborted'));
  }

  const stop = () => {
    clearTimeout(timeout);
    release();
  };

  const stream = new ReadableStream({
    async start(streamController) {
      let outputChars = 0;
      let usageInfo = null;
      const enqueue = (chunk) => {
        try {
          streamController.enqueue(new TextEncoder().encode(chunk));
        } catch {
          // 客户端已断开，后续事件无需再投递。
        }
      };
      enqueue(sseEvent('meta', { conversationId, provider: provider.id, model, mode, reference: reference ? { kind: reference.kind, resourceId: reference.resourceId } : null }));
      try {
        for await (const event of streamChatCompletion({
          provider, apiKey, model, messages, maxTokens, signal: controller.signal, fetchImpl: deps.fetchImpl, stream: true,
        })) {
          if (event.type === 'delta') {
            outputChars += event.text.length;
            enqueue(sseEvent('delta', { text: event.text }));
          } else if (event.type === 'done') {
            usageInfo = event.usage ?? null;
          }
        }
        if (outputChars > 0) {
          enqueue(sseEvent('done', { usage: usageInfo, outputChars, stopped: false }));
        } else {
          enqueue(sseEvent('error', { code: 'empty_response' }));
        }
      } catch (error) {
        const raw = error instanceof Error ? error.message : 'provider_unreachable';
        const code = /^[a-z_]+$/.test(raw) ? raw : 'provider_unreachable';
        enqueue(sseEvent('error', { code }));
      } finally {
        stop();
        try {
          await recordUsage(db, principal.id, deps.now(), { calls: 1, inputChars, outputChars });
        } catch {
          // 用量记录失败不改变已发出的回答
        }
        streamController.close();
      }
    },
    cancel() {
      controller.abort(new Error('aborted'));
      stop();
    },
  });

  return new Response(stream, { status: 200, headers: { ...sseHeaders(), 'x-app-conversation': conversationId } });
}
