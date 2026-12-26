// 国内模型服务商适配层：固定端点白名单 + OpenAI 兼容 chat/completions + SSE 增量解析。
// 端点只能来自本注册表，用户与前端都无法指定任意 URL，从结构上排除任意 URL 代理与 SSRF。

export const PROVIDER_LIMITS = {
  keyMaxChars: 512,
  modelMaxChars: 64,
  defaultOutputTokens: 1024,
};

const MODEL_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,63}$/;
const KEY_PATTERN = /^[!#&+-./:;=?@A-Za-z0-9_]{8,512}$/;

export const PROVIDERS = [
  {
    id: 'deepseek',
    label: 'DeepSeek',
    enabled: true,
    endpoint: 'https://api.deepseek.com/chat/completions',
    docsUrl: 'https://api-docs.deepseek.com/zh-cn/updates',
    keyPlaceholder: 'sk-…',
    // 官方更新日志：deepseek-chat / deepseek-reasoner 已于 2026-07-24 停用，
    // 当前可用名为 deepseek-flash（V4.1 Flash）与 deepseek-v4-pro。
    models: ['deepseek-flash', 'deepseek-v4-pro'],
    maxOutputTokens: 8192,
    supportsStream: true,
    notice: '旧模型名 deepseek-chat / deepseek-reasoner 已于 2026-07-24 停用，请选用下方新模型名。',
  },
  {
    id: 'bailian',
    label: '阿里云百炼（通义千问）',
    enabled: true,
    endpoint: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
    docsUrl: 'https://help.aliyun.com/zh/model-studio/compatibility-of-openai-with-dashscope',
    keyPlaceholder: 'sk-…',
    models: ['qwen-plus', 'qwen-max', 'qwen4-max', 'qwen3.5-flash'],
    maxOutputTokens: 8192,
    supportsStream: true,
    notice: 'API Key 按地域绑定：北京/新加坡等地域的 Key 不能互用，跨地域调用会返回 401。',
  },
  {
    id: 'hunyuan',
    label: '腾讯云（混元）',
    enabled: true,
    endpoint: 'https://api.hunyuan.cloud.tencent.com/v1/chat/completions',
    docsUrl: 'https://cloud.tencent.com/document/product/1729',
    keyPlaceholder: '混元 API Key',
    models: ['hunyuan-turbos-latest', 'hunyuan-lite', 'hunyuan-standard', 'hunyuan-pro'],
    maxOutputTokens: 4096,
    supportsStream: true,
    notice: '本站使用 OpenAI 兼容端点；混元老控制台 ChatCompletions 接口已预下线。',
  },
  // 预留适配位：本期不在设置页开放选择，接入前需按官方文档复核端点与模型名。
  { id: 'ark', label: '火山引擎豆包（方舟）', enabled: false, endpoint: 'https://ark.cn-beijing.volces.com/api/v3/chat/completions', models: [] },
  { id: 'zhipu', label: '智谱 GLM', enabled: false, endpoint: 'https://open.bigmodel.cn/api/paas/v4/chat/completions', models: [] },
  { id: 'moonshot', label: 'Moonshot Kimi', enabled: false, endpoint: 'https://api.moonshot.cn/v1/chat/completions', models: [] },
];

const BY_ID = new Map(PROVIDERS.map((provider) => [provider.id, provider]));

export function listProviders({ enabledOnly = false } = {}) {
  return PROVIDERS.filter((provider) => !enabledOnly || provider.enabled).map((provider) => ({
    id: provider.id,
    label: provider.label,
    enabled: provider.enabled === true,
    endpoint: provider.endpoint,
    docsUrl: provider.docsUrl ?? null,
    keyPlaceholder: provider.keyPlaceholder ?? '',
    models: [...provider.models],
    maxOutputTokens: provider.maxOutputTokens ?? PROVIDER_LIMITS.defaultOutputTokens,
    supportsStream: provider.supportsStream === true,
    notice: provider.notice ?? '',
  }));
}

export function getProvider(id) {
  const provider = BY_ID.get(typeof id === 'string' ? id : '');
  if (!provider) return null;
  return provider.enabled === true ? provider : null;
}

export function normalizeApiKey(rawKey) {
  if (typeof rawKey !== 'string') return null;
  const key = rawKey.trim();
  if (key.length < 8 || key.length > PROVIDER_LIMITS.keyMaxChars) return null;
  return KEY_PATTERN.test(key) ? key : null;
}

export function normalizeModel(provider, rawModel) {
  const model = typeof rawModel === 'string' ? rawModel.trim() : '';
  if (!model || model.length > PROVIDER_LIMITS.modelMaxChars) return null;
  if (!MODEL_PATTERN.test(model)) return null;
  if (provider.models.includes(model)) return model;
  // 允许服务商新增的模型名，但格式受限，避免把 URL 或注入内容当作模型名。
  return /^[a-z0-9][a-z0-9._:-]*$/i.test(model) ? model : null;
}

const TRUSTED_HOSTS = new Map(PROVIDERS.map((provider) => {
  const url = new URL(provider.endpoint);
  return [url.host, url.origin];
}));

// 每次真正发出请求前再校验一次：https、无内嵌凭据、无端口、主机在白名单内。
export function assertTrustedEndpoint(endpoint) {
  let url;
  try {
    url = new URL(endpoint);
  } catch {
    return { ok: false, code: 'unsafe_endpoint' };
  }
  if (url.protocol !== 'https:' || url.port !== '' || url.username || url.password) return { ok: false, code: 'unsafe_endpoint' };
  if (TRUSTED_HOSTS.get(url.host) !== url.origin) return { ok: false, code: 'endpoint_not_allowlisted' };
  if (url.pathname === '' || url.pathname === '/') return { ok: false, code: 'unsafe_endpoint' };
  return { ok: true };
}

function providerErrorMessage(status, payload) {
  const code = typeof payload?.error?.code === 'string' ? payload.error.code : typeof payload?.code === 'string' ? payload.code : '';
  if (status === 401 || status === 403) return 'invalid_api_key';
  if (status === 402) return 'insufficient_balance';
  if (status === 429) return 'rate_limited';
  if (status >= 500) return 'provider_unavailable';
  if (/model|not\s*exist|invalidparameter/i.test(String(code)) || /model/i.test(String(payload?.error?.message ?? payload?.message ?? ''))) return 'invalid_model';
  return 'provider_error';
}

async function readError(response) {
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }
  return { code: providerErrorMessage(response.status, payload), status: response.status };
}

function parseSseChunk(buffer) {
  const events = [];
  const parts = buffer.split('\n\n');
  const rest = parts.pop() ?? '';
  for (const part of parts) {
    const dataLines = part.split('\n').filter((line) => line.startsWith('data:')).map((line) => line.slice(5).trim());
    if (dataLines.length > 0) events.push(dataLines.join('\n'));
  }
  return { events, rest };
}

function deltaText(payload) {
  const choice = Array.isArray(payload?.choices) ? payload.choices[0] : null;
  const content = choice?.delta?.content ?? choice?.message?.content ?? '';
  return typeof content === 'string' ? content : '';
}

function usageOf(payload) {
  const usage = payload?.usage;
  if (!usage || typeof usage !== 'object') return null;
  return {
    inputTokens: Number.isFinite(usage.prompt_tokens) ? usage.prompt_tokens : null,
    outputTokens: Number.isFinite(usage.completion_tokens) ? usage.completion_tokens : null,
  };
}

// 逐段产出事件；调用方负责把事件转成 SSE 或聚合成完整回答。
export async function* streamChatCompletion({ provider, apiKey, model, messages, maxTokens, temperature = 0.3, signal, fetchImpl, stream = true }) {
  const check = assertTrustedEndpoint(provider.endpoint);
  if (!check.ok) throw new Error(check.code);
  const body = {
    model,
    messages,
    temperature,
    max_tokens: Math.max(64, Math.min(maxTokens, provider.maxOutputTokens ?? PROVIDER_LIMITS.defaultOutputTokens)),
  };
  if (provider.id === 'deepseek') body.thinking = { type: 'disabled' };
  if (stream) {
    body.stream = true;
    body.stream_options = { include_usage: true };
  }
  const doFetch = fetchImpl ?? fetch;
  let response;
  try {
    response = await doFetch(provider.endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${apiKey}` },
      body: JSON.stringify(body),
      signal,
      // 手动重定向：绝不带着用户密钥跟随 3xx，防止重定向型 SSRF。
      redirect: 'manual',
    });
  } catch (cause) {
    if (signal?.aborted) throw new Error('aborted');
    throw new Error('provider_unreachable');
  }
  if (response.status >= 300 && response.status < 400) {
    try { await response.body?.cancel(); } catch { /* 忽略 */ }
    throw new Error('provider_redirect_blocked');
  }
  if (!response.ok) {
    const failure = await readError(response);
    throw new Error(failure.code);
  }

  if (!stream) {
    const payload = await response.json();
    const text = deltaText(payload) ?? (Array.isArray(payload?.choices) ? payload.choices[0]?.message?.content ?? '' : '');
    yield { type: 'delta', text };
    yield { type: 'done', usage: usageOf(payload), finishReason: payload?.choices?.[0]?.finish_reason ?? null };
    return;
  }

  if (!response.body) throw new Error('provider_unreachable');
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let usage = null;
  let finishReason = null;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const parsed = parseSseChunk(buffer);
      buffer = parsed.rest;
      for (const data of parsed.events) {
        if (data === '[DONE]') continue;
        let payload;
        try {
          payload = JSON.parse(data);
        } catch {
          continue;
        }
        const text = deltaText(payload);
        if (text) yield { type: 'delta', text };
        if (usageOf(payload)) usage = usageOf(payload);
        const reason = payload?.choices?.[0]?.finish_reason;
        if (reason) finishReason = reason;
      }
    }
  } catch (cause) {
    if (signal?.aborted) throw new Error('aborted');
    throw new Error('provider_stream_interrupted');
  } finally {
    try { reader.releaseLock(); } catch { /* 已释放 */ }
  }
  yield { type: 'done', usage, finishReason };
}

export async function collectChatCompletion(args) {
  let text = '';
  let usage = null;
  for await (const event of streamChatCompletion(args)) {
    if (event.type === 'delta') text += event.text;
    if (event.type === 'done') usage = event.usage ?? usage;
  }
  return { text, usage };
}
