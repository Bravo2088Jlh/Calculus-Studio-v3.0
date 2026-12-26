import { useSyncExternalStore } from 'react'
import { storage } from './storage'
import { isLocalDesktop, isStaticHosting } from './runtime'

const API = '/functions/v1/app/api'
const CHAT_KEY = 'ai.conversations.v1'
const MAX_CONVERSATIONS = 20
const MAX_MESSAGES = 60
const DEFAULT_HISTORY = 12

export type ReferenceKind =
  | 'knowledge-card'
  | 'course-example'
  | 'exercise'
  | 'cross-problem'
  | 'quiz-question'
  | 'guided-problem'
  | 'wrong-question'
  | 'paper-analysis'
  | 'formula'
  | 'graph-node'

/** 与服务端 REFERENCE_KIND_LABELS 一一对应，未知类型服务端会直接拒绝。 */
export const REFERENCE_KIND_LABELS: Record<ReferenceKind, string> = {
  'knowledge-card': '知识卡片',
  'course-example': '课堂例题',
  exercise: '课后练习',
  'cross-problem': '跨教材精选题',
  'quiz-question': '随机题库题目',
  'guided-problem': '引导式解题题目',
  'wrong-question': '错题本题目',
  'paper-analysis': '历史试卷解析',
  formula: '公式速查条目',
  'graph-node': '知识图谱节点',
}

export type TeachingMode = 'explain' | 'heuristic' | 'solve' | 'wrong-analysis' | 'drill' | 'review'

export const TEACHING_MODE_LABELS: Record<TeachingMode, string> = {
  explain: '知识点讲解',
  heuristic: '启发式解题',
  solve: '详细解答',
  'wrong-analysis': '错题分析',
  drill: '专项训练',
  review: '个性化复习建议',
}

/** 默认是否随请求附带站内标准答案与解析（启发式模式永远不带）。 */
export const MODE_DEFAULT_ANSWER: Record<TeachingMode, boolean> = {
  explain: false,
  heuristic: false,
  solve: true,
  'wrong-analysis': true,
  drill: false,
  review: false,
}

export interface AiLink {
  url: string
  label: string
}

export interface AiReference {
  kind: ReferenceKind
  resourceId: string
  title?: string
  textbook?: string
  chapter?: string
  sectionId?: string
  sectionTitle?: string
  stem?: string
  options?: string[]
  formulas?: string[]
  concepts?: string[]
  links?: AiLink[]
  userAnswer?: string
  correctAnswer?: string
  explanation?: string
  allowPersonalData?: boolean
  includeAnswer?: boolean
}

export interface AiProvider {
  id: string
  label: string
  enabled: boolean
  endpoint: string
  docsUrl: string | null
  keyPlaceholder: string
  models: string[]
  maxOutputTokens: number
  supportsStream: boolean
  notice: string
}

export interface AiConnection {
  provider: string
  last4: string
  status: string
  keyVersion: number
  createdAt: string | null
  updatedAt: string | null
}

export interface AiStatePayload {
  configured: boolean
  inferenceEnabled: boolean
  encryptionReady: boolean
  providers: AiProvider[]
  connections: AiConnection[]
  usage: { calls: number; limit: number; outputTokensDefault: number }
  modes: { id: TeachingMode; label: string }[]
  limits: { inputChars: number; referenceChars: number; historyMessages: number }
}

export type MessageStatus = 'streaming' | 'done' | 'stopped' | 'error'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  at: number
  mode?: TeachingMode
  /** 该条提问实际传输的引用资源，重新生成时沿用，避免与后来切换的引用混用 */
  ref?: AiReference
  status: MessageStatus
  error?: string
}

export interface Conversation {
  id: string
  title: string
  createdAt: number
  updatedAt: number
  messages: ChatMessage[]
}

export interface ChatBody {
  content: string
  mode: TeachingMode
  provider: string
  model: string
  conversationId: string
  history: { role: 'user' | 'assistant'; content: string }[]
  reference?: AiReference
}

export interface AiSnapshot {
  probed: boolean
  /** 本地桌面版没有 /functions 代理，AI 能力不可用但其余功能不受影响 */
  hosted: boolean
  loading: boolean
  byok: AiStatePayload | null
  needsLogin: boolean
  loadError: string | null
  conversations: Conversation[]
  activeId: string
  reference: AiReference | null
  mode: TeachingMode
  provider: string
  model: string
  includeAnswer: boolean
  allowPersonalData: boolean
  panelOpen: boolean
  panelWide: boolean
  streaming: boolean
  busy: null | 'save' | 'test' | 'delete'
  notice: string | null
  error: string | null
}

// 解析函数依赖这些常量，必须在模块顶层 state 初始化（loadConversations）之前就绪，
// 否则本地存在历史对话时会触发 TDZ，导致整站白屏。
const KIND_KEYS = Object.keys(REFERENCE_KIND_LABELS) as ReferenceKind[]
const MODE_KEYS = Object.keys(TEACHING_MODE_LABELS) as TeachingMode[]

let state: AiSnapshot = {
  probed: false,
  hosted: true,
  loading: false,
  byok: null,
  needsLogin: false,
  loadError: null,
  conversations: loadConversations(),
  activeId: '',
  reference: null,
  mode: 'explain',
  provider: '',
  model: '',
  includeAnswer: false,
  allowPersonalData: false,
  panelOpen: false,
  panelWide: false,
  streaming: false,
  busy: null,
  notice: null,
  error: null,
}

const listeners = new Set<() => void>()
let abort: AbortController | null = null
let persistTimer: ReturnType<typeof setTimeout> | undefined

function notify() {
  listeners.forEach((fn) => fn())
}

function commit(patch: Partial<AiSnapshot>) {
  state = { ...state, ...patch }
  notify()
}

function persist() {
  clearTimeout(persistTimer)
  persistTimer = setTimeout(() => {
    const trimmed = state.conversations.slice(0, MAX_CONVERSATIONS).map((conv) => ({
      ...conv,
      messages: conv.messages.slice(-MAX_MESSAGES).map((m) => ({ ...m, status: m.status === 'streaming' ? ('stopped' as const) : m.status })),
    }))
    storage.set(CHAT_KEY, trimmed)
  }, 400)
}

function newId(): string {
  const value = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `cs-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`
  return value.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 64)
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function parseReference(value: unknown): AiReference | null {
  if (!isRecord(value)) return null
  const kind = String(value.kind ?? '')
  if (!KIND_KEYS.includes(kind as ReferenceKind)) return null
  const text = (item: unknown) => (typeof item === 'string' ? item.slice(0, 20000) : undefined)
  const list = (item: unknown) => (Array.isArray(item) ? item.filter((x): x is string => typeof x === 'string').slice(0, 24) : undefined)
  const links = Array.isArray(value.links)
    ? value.links.filter((l): l is AiLink => isRecord(l) && typeof l.url === 'string' && typeof l.label === 'string').slice(0, 8)
    : undefined
  return {
    kind: kind as ReferenceKind,
    resourceId: text(value.resourceId) ?? '',
    title: text(value.title),
    textbook: text(value.textbook),
    chapter: text(value.chapter),
    sectionId: text(value.sectionId),
    sectionTitle: text(value.sectionTitle),
    stem: text(value.stem),
    options: list(value.options),
    formulas: list(value.formulas),
    concepts: list(value.concepts),
    links,
    userAnswer: text(value.userAnswer),
    correctAnswer: text(value.correctAnswer),
    explanation: text(value.explanation),
    allowPersonalData: value.allowPersonalData === true,
    includeAnswer: value.includeAnswer === true,
  }
}

function parseMessage(value: unknown): ChatMessage | null {
  if (!isRecord(value) || (value.role !== 'user' && value.role !== 'assistant')) return null
  if (typeof value.content !== 'string' || typeof value.at !== 'number') return null
  const status = value.status
  return {
    id: typeof value.id === 'string' ? value.id : newId(),
    role: value.role,
    content: value.content.slice(0, 20000),
    at: value.at,
    mode: MODE_KEYS.includes(String(value.mode) as TeachingMode) ? (value.mode as TeachingMode) : undefined,
    ref: value.ref === undefined ? undefined : parseReference(value.ref) ?? undefined,
    status: status === 'done' || status === 'stopped' || status === 'error' || status === 'streaming' ? status : 'done',
    error: typeof value.error === 'string' ? value.error.slice(0, 400) : undefined,
  }
}

function parseConversation(value: unknown): Conversation | null {
  if (!isRecord(value) || typeof value.id !== 'string' || !Array.isArray(value.messages)) return null
  const messages = value.messages
    .map((item) => {
      try {
        return parseMessage(item)
      } catch {
        return null
      }
    })
    .filter((m): m is ChatMessage => m !== null)
  return {
    id: value.id,
    title: typeof value.title === 'string' ? value.title.slice(0, 60) : '未命名对话',
    createdAt: typeof value.createdAt === 'number' ? value.createdAt : Date.now(),
    updatedAt: typeof value.updatedAt === 'number' ? value.updatedAt : Date.now(),
    messages,
  }
}

/** 启动时读取历史对话：任何单条损坏或被旧版本写坏的数据都只跳过该条，绝不让整站崩溃。 */
function loadConversations(): Conversation[] {
  try {
    const parsed = storage.get<unknown>(CHAT_KEY, [])
    if (!Array.isArray(parsed)) return []
    const conversations: Conversation[] = []
    for (const item of parsed) {
      if (conversations.length >= MAX_CONVERSATIONS) break
      try {
        const conversation = parseConversation(item)
        if (conversation) conversations.push(conversation)
      } catch {
        /* 跳过损坏的单条对话，保留其余历史。 */
      }
    }
    return conversations
  } catch {
    return []
  }
}

/** 服务端与上游的错误码统一翻译成中文提示，绝不回显上游报文。 */
export const AI_ERROR_TEXT: Record<string, string> = {
  login_required: '请先登录账号，再配置你自己的模型服务。',
  session_expired: '登录状态已过期，请重新登录后继续。',
  local_desktop: '本机离线版不携带云端 AI 服务，请使用完整网页版使用 AI 导师。',
  static_hosting: 'GitHub Pages 静态版不连接云端 AI 服务，请在完整网页版使用 AI 导师。',
  byok_encryption_unavailable: '本站尚未配置密钥加密能力，AI 推理已停用；密钥不会被明文保存。',
  byok_not_configured: '还没有配置模型服务，请先在设置里填写服务商与 API Key。',
  byok_revoked: '该 API Key 已被撤销，请重新保存后再试。',
  byok_decrypt_failed: '无法解密已保存的密钥，请在设置中重新填写 API Key。',
  byok_save_failed: '密钥保存失败，请稍后重试。',
  byok_connection_not_found: '没有找到这条模型服务连接。',
  provider_unsupported: '该服务商暂未开放，请选择 DeepSeek、阿里云百炼或腾讯云。',
  invalid_api_key_format: 'API Key 格式不符合该服务商的要求。',
  invalid_api_key: '服务商拒绝了这把 API Key，请检查是否填写正确、是否已过期。',
  invalid_model: '模型名不合法，请从下拉列表中选择或检查服务商控制台。',
  insufficient_balance: '服务商返回余额不足，请在你自己的账号里充值后再试。',
  rate_limited: '服务商限流，请稍后再试或更换模型。',
  provider_unavailable: '服务商暂时不可用，请稍后重试。',
  provider_redirect_blocked: '服务商返回了重定向，出于安全策略已拦截，本次请求未转发密钥。',
  provider_unreachable: '无法连接模型服务商，请检查网络、API Key 与模型名。',
  provider_error: '模型服务商返回错误，本次调用可能已在其控制台计费。',
  provider_timeout: '模型服务商响应超时，本次回答已结束，可重新提问。',
  empty_response: '模型本次没有返回正文，请重新提问或稍后再试。',
  too_many_requests: '操作过于频繁，请稍后再试。',
  too_many_concurrent: '同时进行的请求已达上限（2 条），请等待上一条回答完成。',
  daily_quota_exceeded: '今日调用次数已用完，明天会自动恢复。',
  empty_prompt: '请先输入想问的问题。',
  invalid_input: '提交的内容格式不正确，请调整后重试。',
  invalid_reference: '引用的资源信息无效，请重新从题目或卡片打开 AI 面板。',
  reference_too_large: '引用内容过长，已超出单次上下文限制，请精简后再问。',
  input_too_long: '输入内容过长，请精简后再发送。',
  payload_too_large: '请求体过大，请精简输入或引用内容。',
  origin_forbidden: '请求来源不被允许，请刷新页面后重试。',
  database_unavailable: '账号数据服务暂不可用，请稍后重试。',
  service_unavailable: '服务暂时不可用，请稍后重试。',
  network_error: '网络连接失败，请检查网络后重试。',
  invalid_response: '服务返回了无法解析的内容，请刷新页面后重试。',
  not_found: '接口不存在，请确认使用的是网页版而非本机桌面版。',
}

export function aiErrorText(code: string | undefined | null): string {
  if (!code) return 'AI 服务暂时不可用，请稍后重试。'
  return AI_ERROR_TEXT[code] ?? `AI 服务返回错误（${code}），本次调用可能已在服务商侧计费。`
}

async function callJson<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${API}${path}`, {
      credentials: 'same-origin',
      ...init,
      headers: { 'content-type': 'application/json', ...init?.headers },
    })
  } catch {
    throw Object.assign(new Error('network_error'), { status: 0 })
  }
  const payload = await response.json().catch(() => null) as (T & { error?: string }) | null
  if (!response.ok) {
    throw Object.assign(new Error(payload?.error ?? `http_${response.status}`), { status: response.status })
  }
  if (payload == null) throw Object.assign(new Error('invalid_response'), { status: response.status })
  return payload
}

function activeConversation(): Conversation {
  const found = state.conversations.find((c) => c.id === state.activeId)
  if (found) return found
  const created: Conversation = { id: newId(), title: '新的对话', createdAt: Date.now(), updatedAt: Date.now(), messages: [] }
  state = { ...state, conversations: [created, ...state.conversations], activeId: created.id }
  return created
}

function replaceConversation(next: Conversation) {
  const updatedAt = Date.now()
  const conversations = [
    { ...next, updatedAt },
    ...state.conversations.filter((c) => c.id !== next.id),
  ].slice(0, MAX_CONVERSATIONS)
  commit({ conversations, activeId: next.id })
  persist()
}

function titleFrom(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  return clean.length > 24 ? `${clean.slice(0, 24)}…` : clean || '新的对话'
}

/** 出站引用：仅在用户明确授权时携带个人作答与站内答案。 */
function outboundReference(): AiReference | undefined {
  const reference = state.reference
  if (!reference) return undefined
  const includeAnswer = reference.includeAnswer === true || (state.includeAnswer && state.mode !== 'heuristic')
  const allowPersonalData = state.allowPersonalData
  return {
    ...reference,
    includeAnswer,
    allowPersonalData,
    userAnswer: allowPersonalData ? reference.userAnswer ?? '' : '',
    correctAnswer: includeAnswer ? reference.correctAnswer ?? '' : '',
    explanation: includeAnswer ? reference.explanation ?? '' : '',
  }
}

function parseEventBlock(block: string): { event: string; data: Record<string, unknown> } | null {
  let event = 'message'
  const dataLines: string[] = []
  for (const line of block.split('\n')) {
    if (line.startsWith(':')) continue
    if (line.startsWith('event:')) event = line.slice(6).trim()
    else if (line.startsWith('data:')) dataLines.push(line.slice(5).replace(/^ /, ''))
  }
  if (dataLines.length === 0) return null
  try {
    const parsed = JSON.parse(dataLines.join('\n'))
    return isRecord(parsed) ? { event, data: parsed as Record<string, unknown> } : null
  } catch {
    return null
  }
}

async function runStream(body: ChatBody, conversation: Conversation, assistantId: string) {
  const controller = new AbortController()
  abort = controller
  let answerDelta = ''
  let receivedAnswer = false
  let terminal: 'done' | 'stopped' | 'error' = 'done'
  let errorCode: string | null = null
  const flush = () => {
    if (!answerDelta) return
    const extra = answerDelta
    answerDelta = ''
    conversation.messages = conversation.messages.map((m) =>
      m.id === assistantId ? { ...m, content: m.content + extra } : m,
    )
    state = { ...state, conversations: [...state.conversations] }
    notify()
  }
  try {
    const response = await fetch(`${API}/ai/chat`, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'content-type': 'application/json', accept: 'text/event-stream' },
      body: JSON.stringify(body),
      signal: controller.signal,
    })
    if (!response.ok) {
      const payload = await response.json().catch(() => null) as { error?: string } | null
      errorCode = payload?.error ?? `http_${response.status}`
      terminal = 'error'
    } else if (!response.body) {
      errorCode = 'provider_unreachable'
      terminal = 'error'
    } else {
      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })
        let cut = buffer.indexOf('\n\n')
        while (cut >= 0) {
          const block = buffer.slice(0, cut)
          buffer = buffer.slice(cut + 2)
          cut = buffer.indexOf('\n\n')
          const parsedEvent = parseEventBlock(block)
          if (!parsedEvent) continue
          if (parsedEvent.event === 'delta') {
            const text = parsedEvent.data.text
            if (typeof text === 'string' && text.length > 0) {
              receivedAnswer = true
              answerDelta += text
              flush()
            }
          } else if (parsedEvent.event === 'error') {
            errorCode = typeof parsedEvent.data.code === 'string' ? parsedEvent.data.code : 'provider_error'
            terminal = 'error'
          }
        }
      }
      flush()
    }
  } catch (error) {
    flush()
    if (controller.signal.aborted) {
      terminal = 'stopped'
    } else {
      const code = error instanceof Error && /^[a-z_]+$/.test(error.message) ? error.message : 'network_error'
      errorCode = code
      terminal = 'error'
    }
  } finally {
    abort = null
    if (terminal === 'done' && !receivedAnswer) {
      terminal = 'error'
      errorCode = 'empty_response'
    }
    conversation.messages = conversation.messages.map((m) =>
      m.id === assistantId
        ? { ...m, status: terminal, error: terminal === 'error' ? aiErrorText(errorCode) : undefined }
        : m,
    )
    replaceConversation(conversation)
    commit({ streaming: false })
  }
}

export const aiStore = {
  subscribe(fn: () => void) {
    listeners.add(fn)
    return () => {
      listeners.delete(fn)
    }
  },
  get: () => state,

  /** 首次打开 AI 入口时探测后端是否可用并加载 BYOK 状态，之后复用缓存。 */
  async probe(force = false) {
    if (state.probed && !force) return
    if (!state.probed) {
      const local = await isLocalDesktop()
      if (local) {
        commit({ probed: true, hosted: false, loadError: isStaticHosting() ? AI_ERROR_TEXT.static_hosting : AI_ERROR_TEXT.local_desktop })
        return
      }
      commit({ probed: true, hosted: true })
    }
    await aiStore.refresh()
  },

  async refresh() {
    if (!state.hosted) return
    commit({ loading: true, loadError: null })
    try {
      const payload = await callJson<AiStatePayload>('/ai/state')
      const provider = state.provider && payload.providers.some((p) => p.id === state.provider && p.enabled)
        ? state.provider
        : payload.connections[0]?.provider ?? payload.providers.find((p) => p.enabled)?.id ?? ''
      const models = payload.providers.find((p) => p.id === provider)?.models ?? []
      commit({
        byok: payload,
        needsLogin: false,
        loading: false,
        provider,
        model: state.model && models.includes(state.model) ? state.model : models[0] ?? '',
      })
    } catch (error) {
      const err = error as Error & { status?: number }
      commit({
        loading: false,
        needsLogin: err.status === 401,
        loadError: aiErrorText(err.message),
      })
    }
  },

  setProviderModel(provider: string, model: string) {
    commit({ provider, model })
  },

  setMode(mode: TeachingMode) {
    commit({ mode, includeAnswer: MODE_DEFAULT_ANSWER[mode] })
  },

  setIncludeAnswer(value: boolean) {
    commit({ includeAnswer: value })
  },

  setAllowPersonalData(value: boolean) {
    commit({ allowPersonalData: value })
  },

  /** 引用资源：整体替换旧引用，避免新旧题目上下文混用。 */
  setReference(reference: AiReference | null) {
    const same = reference && state.reference && state.reference.kind === reference.kind && state.reference.resourceId === reference.resourceId
    if (same) {
      commit({ panelOpen: true })
      return
    }
    commit({
      reference,
      allowPersonalData: false,
      includeAnswer: reference ? MODE_DEFAULT_ANSWER[state.mode] : false,
      panelOpen: reference ? true : state.panelOpen,
      error: null,
    })
  },

  clearReference() {
    commit({ reference: null, allowPersonalData: false })
  },

  openPanel(reference?: AiReference | null) {
    if (reference) aiStore.setReference(reference)
    commit({ panelOpen: true })
    if (!state.probed) void aiStore.probe()
  },

  closePanel() {
    commit({ panelOpen: false })
  },

  togglePanelWide() {
    commit({ panelWide: !state.panelWide })
  },

  newConversation() {
    const created: Conversation = { id: newId(), title: '新的对话', createdAt: Date.now(), updatedAt: Date.now(), messages: [] }
    commit({ conversations: [created, ...state.conversations], activeId: created.id, reference: state.reference, error: null })
    persist()
  },

  selectConversation(id: string) {
    if (!state.conversations.some((c) => c.id === id)) return
    commit({ activeId: id })
  },

  removeConversation(id: string) {
    const conversations = state.conversations.filter((c) => c.id !== id)
    const activeId = state.activeId === id ? conversations[0]?.id ?? '' : state.activeId
    commit({ conversations, activeId })
    persist()
  },

  /** 清空本机对话记录，不触碰学习数据。 */
  clearAll() {
    if (abort) aiStore.stop()
    commit({ conversations: [], activeId: '' })
    storage.remove(CHAT_KEY)
    persist()
  },

  clearFeedback() {
    commit({ notice: null, error: null })
  },

  async saveConnection(input: { provider: string; apiKey: string; model: string }) {
    commit({ busy: 'save', error: null, notice: null })
    try {
      const result = await callJson<{ saved: boolean; connection: AiConnection }>('/ai/byok', {
        method: 'PUT',
        body: JSON.stringify({ provider: input.provider, apiKey: input.apiKey, model: input.model }),
      })
      await aiStore.refresh()
      commit({
        busy: null,
        provider: input.provider,
        model: input.model || state.model,
        notice: `已加密保存 API Key（尾号 ${result.connection.last4}），明文未留在本机。`,
      })
      return true
    } catch (error) {
      commit({ busy: null, error: aiErrorText((error as Error).message) })
      return false
    }
  },

  async deleteConnection(provider: string) {
    commit({ busy: 'delete', error: null, notice: null })
    try {
      await callJson('/ai/byok', { method: 'DELETE', body: JSON.stringify({ provider }) })
      await aiStore.refresh()
      commit({ busy: null, notice: '已删除该服务商的密钥，后续调用会立即失效。' })
      return true
    } catch (error) {
      commit({ busy: null, error: aiErrorText((error as Error).message) })
      return false
    }
  },

  async testConnection(input: { provider: string; model: string }) {
    commit({ busy: 'test', error: null, notice: null })
    try {
      const result = await callJson<{ ok: boolean; latencyMs: number; model: string }>('/ai/byok/test', {
        method: 'POST',
        body: JSON.stringify({ provider: input.provider, model: input.model }),
      })
      commit({ busy: null, notice: `连接成功（${result.model}，${result.latencyMs} ms）。本次为最小 ping 调用，费用按你的服务商账单结算。` })
      return true
    } catch (error) {
      commit({ busy: null, error: aiErrorText((error as Error).message) })
      return false
    }
  },

  async send(text: string) {
    const content = text.trim()
    if (!content) return
    if (state.streaming) return
    if (!state.hosted) {
      commit({ error: isStaticHosting() ? AI_ERROR_TEXT.static_hosting : AI_ERROR_TEXT.local_desktop })
      return
    }
    if (content.length > (state.byok?.limits.inputChars ?? 6000)) {
      commit({ error: AI_ERROR_TEXT.input_too_long })
      return
    }
    const conversation = activeConversation()
    const limit = state.byok?.limits.historyMessages ?? DEFAULT_HISTORY
    const history = conversation.messages
      .filter((m) => m.status === 'done' && m.content.trim())
      .slice(-limit)
      .map((m) => ({ role: m.role, content: m.content }))
    const reference = outboundReference()
    const userMessage: ChatMessage = {
      id: newId(), role: 'user', content, at: Date.now(), mode: state.mode, ref: reference, status: 'done',
    }
    const assistantMessage: ChatMessage = { id: newId(), role: 'assistant', content: '', at: Date.now(), mode: state.mode, status: 'streaming' }
    const next: Conversation = {
      ...conversation,
      title: conversation.messages.length === 0 ? titleFrom(content) : conversation.title,
      messages: [...conversation.messages, userMessage, assistantMessage].slice(-MAX_MESSAGES),
    }
    replaceConversation(next)
    commit({ streaming: true, error: null })
    await runStream(
      { content, mode: state.mode, provider: state.provider, model: state.model, conversationId: next.id, history, reference },
      next,
      assistantMessage.id,
    )
  },

  stop() {
    abort?.abort()
    abort = null
  },

  /** 重新生成：沿用该轮提问原本携带的引用，不受后来切换引用影响。 */
  async regenerate() {
    const conversation = state.conversations.find((c) => c.id === state.activeId)
    if (!conversation || state.streaming) return
    let lastUserIndex = -1
    for (let i = conversation.messages.length - 1; i >= 0; i -= 1) {
      if (conversation.messages[i].role === 'user') {
        lastUserIndex = i
        break
      }
    }
    if (lastUserIndex < 0) return
    const source = conversation.messages[lastUserIndex]
    const kept = conversation.messages.slice(0, lastUserIndex)
    commit({ reference: source.ref ?? null, mode: source.mode ?? state.mode })
    const trimmed: Conversation = { ...conversation, messages: kept }
    commit({ conversations: state.conversations.map((c) => (c.id === trimmed.id ? trimmed : c)) })
    await aiStore.send(source.content)
  },

  /** 供页面卸载时收尾：中断流出，保留已收到的文本。 */
  dispose() {
    abort?.abort()
    abort = null
    if (state.streaming) commit({ streaming: false })
  },
}

export function useAi(): AiSnapshot {
  return useSyncExternalStore(aiStore.subscribe, aiStore.get, aiStore.get)
}

export function activeMessages(snapshot: AiSnapshot): ChatMessage[] {
  return snapshot.conversations.find((c) => c.id === snapshot.activeId)?.messages ?? []
}

const QUESTION_KINDS = new Set<ReferenceKind>(['exercise', 'cross-problem', 'quiz-question', 'guided-problem', 'wrong-question', 'course-example'])

/** 输入框上方的引用摘要文案。 */
export function referenceLabel(reference: AiReference | null): string {
  if (!reference) return ''
  if (reference.kind === 'knowledge-card') return '已引用当前知识卡片'
  if (reference.kind === 'formula') return '已引用当前公式条目'
  if (reference.kind === 'graph-node') return '已引用当前图谱节点'
  if (reference.kind === 'paper-analysis') return '已引用当前历史试卷'
  return QUESTION_KINDS.has(reference.kind) ? '已引用当前题目' : `已引用当前${REFERENCE_KIND_LABELS[reference.kind]}`
}
