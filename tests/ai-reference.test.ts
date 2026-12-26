// Phase F 前端契约测试：十类资源引用、上下文保真、隐私门禁、SSE 流式与取消、安全渲染。
// 全部使用 Mock fetch，不产生任何真实推理费用。

import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'

import { COURSES } from '@/data/courses'
import { UNIVERSITIES } from '@/data/universities'
import { EXERCISES, exerciseById } from '@/data/exercises'
import { VISIBLE_CROSS_PROBLEMS, crossUniversity } from '@/data/crossProblems'
import { QUIZ_QUESTIONS, registerGenerated } from '@/data/quiz-bank'
import { generateAdaptiveQuestions } from '@/quiz/adaptiveQuizEngine'
import { generateQuestion } from '@/quiz/questionGenerator'
import { FORMULA_TOPICS } from '@/data/formulaReference'
import { getKnowledgeGraph, graphNodeContent } from '@/data/knowledgeGraph'
import { solverPayloadById } from '@/services/solverBridge'
import type { WrongItem } from '@/services/practice'
import type { QuizAttempt } from '@/quiz/types'
import {
  cardReference, exampleReference, exerciseReference, crossReference, quizReference,
  guidedReference, wrongReference, paperReference, formulaReference, graphReference,
  promptsFor, resolveShortPhrase, referenceFromExerciseId,
} from '@/services/aiReference'
import { AI_ERROR_TEXT, aiStore, type AiReference, type AiStatePayload, type ReferenceKind } from '@/services/ai'
import { AiMarkdown } from '@/components/ai/AiMarkdown'

const ALL_KINDS: ReferenceKind[] = [
  'knowledge-card', 'course-example', 'exercise', 'cross-problem', 'quiz-question',
  'guided-problem', 'wrong-question', 'paper-analysis', 'formula', 'graph-node',
]

const UNIVERSITY_IDS = UNIVERSITIES.map((u) => u.id)

function firstCard(universityId: string) {
  for (const chapter of COURSES[universityId].chapters) {
    for (const section of chapter.sections) {
      if (section.cards.length) return section.cards[0]
    }
  }
  throw new Error(`${universityId} 没有知识卡片`)
}

function firstExample(universityId: string) {
  for (const chapter of COURSES[universityId].chapters) {
    for (const section of chapter.sections) {
      const example = section.examples[0]
      if (example) return example
    }
  }
  throw new Error(`${universityId} 没有课堂例题`)
}

const sampleExercise = EXERCISES.dlut.find((e) => e.kind === 'choice')!
const sampleCross = VISIBLE_CROSS_PROBLEMS.find((p) => p.type === 'choice')!

// 随机题库是动态生成的：先按固定种子注册一批真实题目，再取样本。
let seed = 20261120
const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296 }
registerGenerated(generateAdaptiveQuestions(
  { chapters: [1, 2, 3, 4], kind: 'choice', count: 24, difficulty: 'mixed', shuffleQuestions: true, shuffleOptions: true },
  [], [], random,
))
const guidedQuestion = generateQuestion('implicit-second-v2', 'advanced', { a: 3, b: 2 })
registerGenerated([guidedQuestion])

const sampleQuiz = QUIZ_QUESTIONS.find((q) => q.kind === 'choice')!
const sampleFormulaTopic = FORMULA_TOPICS[0]
const sampleFormulaGroup = sampleFormulaTopic.groups[0]

function sampleWrongItem(): WrongItem {
  return {
    exerciseId: sampleExercise.id,
    universityId: 'dlut',
    sectionId: sampleExercise.sectionId,
    difficulty: sampleExercise.difficulty,
    kind: sampleExercise.kind,
    wrongCount: 2,
    reviewCount: 1,
    lastWrongAt: Date.now(),
    lastUserAnswer: '我选了 B，因为把等价无穷小直接用在了加减法上',
    mastered: false,
    guidedMistake: { step: '第 2 步：等价替换', answer: 'x - sin x ~ 0' },
  }
}

function sampleAttempt(): QuizAttempt {
  const questions = QUIZ_QUESTIONS.filter((q) => q.kind === 'choice').slice(0, 3)
  const answers = questions.map((q, index) => ({
    questionId: q.id,
    answer: (index === 0 ? q.answer : 'D') as QuizAttempt['answers'][number]['answer'],
    correct: index === 0,
  }))
  return {
    id: 'attempt-phase-f',
    paperId: 'paper-phase-f',
    submittedAt: Date.UTC(2026, 10, 20, 8, 30),
    source: 'random',
    config: {
      mode: 'random', textbook: 'dlut', chapters: [1, 2], kind: 'choice', count: 3,
      difficulty: 'mixed', shuffleQuestions: true, shuffleOptions: true,
    },
    items: questions.map((q) => ({ questionId: q.id, optionOrder: ['A', 'B', 'C', 'D'] as never })),
    answers,
    correctCount: 1,
    total: 3,
    accuracy: 33,
    score: 33,
  }
}

function sampleGraph() {
  const graph = getKnowledgeGraph('dlut')!
  const node = graph.nodes.find((n) => n.kind !== 'chapter' && n.formula)!
  return { node, content: graphNodeContent(graph, node) }
}

function sampleGuidedPayload() {
  const payload = solverPayloadById(guidedQuestion.id)
  assert.ok(payload, '隐函数二阶导题应可引导')
  return payload
}

/** 十类资源的真实引用样本，用于覆盖性断言。 */
function referenceSamples(): AiReference[] {
  const { node, content } = sampleGraph()
  return [
    cardReference('dlut', firstCard('dlut')),
    exampleReference('dlut', firstExample('dlut')),
    exerciseReference('dlut', sampleExercise, 'B'),
    crossReference(crossUniversity(sampleCross.sectionId) ?? 'dlut', sampleCross, 'B'),
    quizReference('dlut', sampleQuiz, 'B'),
    guidedReference(sampleGuidedPayload()),
    wrongReference('dlut', sampleWrongItem()),
    paperReference(sampleAttempt(), 'dlut'),
    formulaReference(sampleFormulaTopic, sampleFormulaGroup),
    graphReference(node, content),
  ]
}

// ---------------------------------------------------------------- 资源引用覆盖

test('十类资源都能生成引用，且覆盖全部 ReferenceKind', () => {
  const samples = referenceSamples()
  assert.equal(samples.length, 10)
  assert.deepEqual([...new Set(samples.map((r) => r.kind))].sort(), [...ALL_KINDS].sort())
  for (const ref of samples) {
    assert.ok(ref.resourceId, `${ref.kind} 缺少 resourceId`)
    assert.ok(ref.title && ref.title.length > 0, `${ref.kind} 缺少标题`)
    assert.ok(ref.stem && ref.stem.length > 0, `${ref.kind} 缺少上下文正文`)
  }
})

test('三套教材的知识卡片与例题都带上真实教材、章节与小节元数据', () => {
  for (const id of UNIVERSITY_IDS) {
    const university = UNIVERSITIES.find((u) => u.id === id)!
    for (const ref of [cardReference(id, firstCard(id)), exampleReference(id, firstExample(id))]) {
      assert.ok(ref.textbook?.includes(university.shortName), `${id} 教材标签缺失：${ref.textbook}`)
      assert.equal(ref.textbook, `${university.shortName}${university.textbook}`)
      assert.match(ref.chapter ?? '', /^第\d+章 /)
      assert.ok(ref.sectionId && ref.sectionTitle, `${id} 小节定位缺失`)
      const section = COURSES[id].chapters.flatMap((c) => c.sections).find((s) => s.id === ref.sectionId)
      assert.ok(section, `${id} 引用了不存在的小节 ${ref.sectionId}`)
      assert.equal(ref.sectionTitle, `${section.number} ${section.title}`)
    }
  }
})

test('课后练习、跨教材精选、随机题库、引导题的 resourceId 都指向真实题目', () => {
  assert.ok(exerciseById(sampleExercise.id))
  assert.ok(VISIBLE_CROSS_PROBLEMS.some((p) => p.id === sampleCross.id))
  assert.ok(QUIZ_QUESTIONS.some((q) => q.id === sampleQuiz.id))
  assert.ok(solverPayloadById(sampleGuidedPayload().id))
  assert.equal(referenceFromExerciseId(sampleExercise.id, 'dlut')?.resourceId, sampleExercise.id)
  assert.equal(referenceFromExerciseId('q-not-exists-0000', 'dlut'), null)
})

test('LaTeX 原始结构在题干、选项与公式中逐字保留', () => {
  const card = COURSES.dlut.chapters
    .flatMap((c) => c.sections)
    .flatMap((s) => s.cards)
    .find((c) => (c.formulas ?? []).some((f) => f.includes('\\frac') || f.includes('\\lim')))!
  const ref = cardReference('dlut', card)
  for (const formula of card.formulas ?? []) {
    assert.ok(ref.formulas?.includes(formula), `公式被改写：${formula}`)
  }
  const exercise = EXERCISES.dlut.find((e) => e.stem.includes('\\frac') || e.stem.includes('\\lim'))!
  const exRef = exerciseReference('dlut', exercise)
  assert.ok(exRef.stem?.includes('\\frac') || exRef.stem?.includes('\\lim'))
  assert.deepEqual(exRef.options, (exercise.options ?? []).slice(0, 8))
  const formulaRef = formulaReference(sampleFormulaTopic, sampleFormulaGroup)
  assert.deepEqual(formulaRef.formulas, sampleFormulaGroup.formulas.slice(0, 24))
})

test('所有引用默认不授权个人数据、不携带站内答案', () => {
  for (const ref of referenceSamples()) {
    assert.equal(ref.allowPersonalData, false, `${ref.kind} 自动授权了个人数据`)
    assert.equal(ref.includeAnswer, false, `${ref.kind} 默认携带了答案`)
  }
  const wrong = wrongReference('dlut', sampleWrongItem())
  assert.ok(wrong.userAnswer?.includes('等价无穷小'), '错题作答仍应登记在引用里，等待用户授权')
})

test('历史试卷引用的必发正文不含逐题作答与得分', () => {
  const attempt = sampleAttempt()
  const ref = paperReference(attempt, 'dlut')
  assert.ok(!ref.stem?.includes('作答'), '试卷 stem 泄漏了逐题作答')
  assert.ok(!ref.stem?.includes('33'), '试卷 stem 泄漏了得分')
  assert.ok(!ref.title?.includes('33'), '试卷标题泄漏了得分')
  assert.ok(ref.userAnswer?.includes('逐题结果'), '逐题结果应放在需授权的 userAnswer 中')
  assert.ok(ref.stem?.includes('涉及知识点'))
})

test('站内推荐链接全部来自真实索引，不含外部地址', () => {
  for (const ref of referenceSamples()) {
    for (const link of ref.links ?? []) {
      assert.ok(link.url.startsWith('/'), `${ref.kind} 出现了站外链接：${link.url}`)
      assert.ok(!link.url.includes('//'), `${ref.kind} 链接包含协议相对地址：${link.url}`)
      assert.ok(link.label.length > 0)
    }
  }
  const orphan = exerciseReference('dlut', { ...sampleExercise, sectionId: 'dut-99-99' })
  assert.deepEqual(orphan.links, [], '不存在的小节不得编造站内链接')
})

test('十类资源都配有快捷提问指令', () => {
  for (const kind of ALL_KINDS) {
    const prompts = promptsFor(kind)
    assert.ok(prompts.length >= 3, `${kind} 快捷指令不足`)
    for (const prompt of prompts) {
      assert.ok(prompt.label && prompt.prompt)
    }
  }
})

test('短问句展开为指向引用资源的明确指令', () => {
  const ref = cardReference('dlut', firstCard('dlut'))
  for (const phrase of ['为什么', '什么意思', '怎么做', '解释一下第二步', '答案是什么', '继续']) {
    const expanded = resolveShortPhrase(phrase, ref)
    assert.notEqual(expanded, phrase, `${phrase} 未被展开`)
    assert.ok(expanded.includes(ref.title!), `${phrase} 展开后未指向引用资源`)
  }
  assert.equal(resolveShortPhrase('为什么', null), '为什么', '无引用时不应改写用户输入')
  const long = '请帮我详细推导这一步的换元过程并说明定义域限制'
  assert.equal(resolveShortPhrase(long, ref), long, '长句不应被短语规则改写')
})

// ---------------------------------------------------------------- Mock fetch

interface Recorded { url: string; body: Record<string, unknown> | null }
const calls: Recorded[] = []
let responder: (url: string, body: Record<string, unknown> | null, signal?: AbortSignal) => Response

const realFetch = globalThis.fetch
globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
  const url = String(input)
  const body = typeof init?.body === 'string' ? JSON.parse(init.body) as Record<string, unknown> : null
  calls.push({ url, body })
  return responder(url, body, init?.signal ?? undefined)
}) as typeof fetch

function json(payload: unknown, status = 200) {
  return new Response(JSON.stringify(payload), { status, headers: { 'content-type': 'application/json' } })
}

function sse(chunks: string[], signal?: AbortSignal, gate?: Promise<void>) {
  const encoder = new TextEncoder()
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const fail = () => controller.error(new DOMException('Aborted', 'AbortError'))
      if (signal?.aborted) { fail(); return }
      signal?.addEventListener('abort', fail, { once: true })
      controller.enqueue(encoder.encode(chunks[0] ?? ''))
      if (gate) await gate
      try {
        for (const chunk of chunks.slice(1)) controller.enqueue(encoder.encode(chunk))
        controller.close()
      } catch { /* 已被取消 */ }
    },
  })
  return new Response(stream, { status: 200, headers: { 'content-type': 'text/event-stream' } })
}

const delta = (text: string) => `event: delta\ndata: ${JSON.stringify({ text })}\n\n`

const STATE_PAYLOAD: AiStatePayload = {
  configured: true,
  inferenceEnabled: true,
  encryptionReady: true,
  providers: [{
    id: 'deepseek', label: 'DeepSeek', enabled: true, endpoint: 'https://api.deepseek.com',
    docsUrl: null, keyPlaceholder: 'sk-…', models: ['deepseek-chat'], maxOutputTokens: 4096,
    supportsStream: true, notice: '',
  }],
  connections: [{ provider: 'deepseek', last4: '0001', status: 'active', keyVersion: 1, createdAt: null, updatedAt: null }],
  usage: { calls: 0, limit: 60, outputTokensDefault: 2048 },
  modes: [],
  limits: { inputChars: 6000, referenceChars: 12000, historyMessages: 12 },
}

function useChatResponder(build: (signal?: AbortSignal) => Response) {
  responder = (url, _body, signal) => {
    if (url.endsWith('/ai/state')) return json(STATE_PAYLOAD)
    if (url.endsWith('/ai/chat')) return build(signal)
    return json({ error: 'not_found' }, 404)
  }
}

function lastChatBody() {
  const chat = [...calls].reverse().find((c) => c.url.endsWith('/ai/chat'))
  assert.ok(chat, '没有发出 /ai/chat 请求')
  return chat!.body as { content: string; mode: string; reference?: AiReference }
}

async function waitForCall(count: number) {
  for (let i = 0; i < 200; i += 1) {
    if (calls.length >= count) return
    await new Promise((resolve) => setTimeout(resolve, 2))
  }
  throw new Error('等待 Mock 请求超时')
}

function resetStore(reference: AiReference | null) {
  aiStore.clearAll()
  aiStore.setAllowPersonalData(false)
  aiStore.setMode('explain')
  aiStore.setReference(reference)
  calls.length = 0
}

// ---------------------------------------------------------------- 隐私门禁

test('未勾选授权时，个人作答不会进入出站请求', async () => {
  useChatResponder(() => sse([delta('好的'), 'event: done\ndata: {}\n\n']))
  resetStore(wrongReference('dlut', sampleWrongItem()))
  await aiStore.send('为什么错了')
  const sent = lastChatBody().reference!
  assert.equal(sent.allowPersonalData, false)
  assert.equal(sent.userAnswer, '')
  assert.ok(sent.stem && sent.stem.length > 0, '题目本身仍应携带')
})

test('即使引用自称已授权，也必须由用户勾选才发送作答', async () => {
  useChatResponder(() => sse([delta('好的'), 'event: done\ndata: {}\n\n']))
  const forged = { ...wrongReference('dlut', sampleWrongItem()), allowPersonalData: true }
  resetStore(forged)
  await aiStore.send('分析我的错误')
  assert.equal(lastChatBody().reference!.userAnswer, '')
})

test('用户勾选授权后才携带作答，且答案随教学模式开关', async () => {
  useChatResponder(() => sse([delta('好的'), 'event: done\ndata: {}\n\n']))
  resetStore(wrongReference('dlut', sampleWrongItem()))
  aiStore.setAllowPersonalData(true)
  aiStore.setMode('solve')
  await aiStore.send('分析我的错误')
  const sent = lastChatBody().reference!
  assert.equal(sent.allowPersonalData, true)
  assert.ok(sent.userAnswer?.includes('等价无穷小'))
  assert.ok(sent.correctAnswer && sent.correctAnswer.length > 0)
})

test('启发式模式下即使打开答案开关也不泄漏标准答案', async () => {
  useChatResponder(() => sse([delta('先想想'), 'event: done\ndata: {}\n\n']))
  resetStore(exerciseReference('dlut', sampleExercise))
  aiStore.setMode('heuristic')
  aiStore.setIncludeAnswer(true)
  await aiStore.send('怎么做')
  const sent = lastChatBody().reference!
  assert.equal(sent.includeAnswer, false)
  assert.equal(sent.correctAnswer, '')
  assert.equal(sent.explanation, '')
})

test('切换引用会整体替换旧上下文并重置个人数据授权', () => {
  resetStore(wrongReference('dlut', sampleWrongItem()))
  aiStore.setAllowPersonalData(true)
  const next = cardReference('tongji', firstCard('tongji'))
  aiStore.setReference(next)
  const state = aiStore.get()
  assert.equal(state.reference?.resourceId, next.resourceId)
  assert.equal(state.reference?.kind, 'knowledge-card')
  assert.equal(state.allowPersonalData, false)
})

test('打开面板、引用资源与选择快捷指令都不触发模型调用', () => {
  useChatResponder(() => sse([delta('不该被调用')]))
  resetStore(null)
  aiStore.openPanel(cardReference('dlut', firstCard('dlut')))
  aiStore.setReference(exerciseReference('dlut', sampleExercise))
  aiStore.setMode('heuristic')
  const prompt = promptsFor('exercise')[0]
  aiStore.setMode(prompt.mode ?? 'explain')
  assert.equal(calls.filter((c) => c.url.endsWith('/ai/chat')).length, 0, '仅浏览与引用不应调用模型')
  assert.ok(calls.every((c) => !c.url.endsWith('/ai/chat')), '出现了意外的推理请求')
  assert.equal(aiStore.get().panelOpen, true)
  aiStore.closePanel()
  assert.equal(aiStore.get().panelOpen, false)
  assert.equal(aiStore.get().reference?.resourceId, sampleExercise.id, '关闭面板不应丢掉引用')
})

// ---------------------------------------------------------------- 流式与错误

test('SSE 增量按到达顺序拼接，结束后标记 done', async () => {
  useChatResponder(() => sse([delta('第一步：'), delta('设 $t=\\tan x$。'), 'event: done\ndata: {}\n\n']))
  resetStore(null)
  await aiStore.send('请讲解换元积分')
  const state = aiStore.get()
  const conversation = state.conversations.find((c) => c.id === state.activeId)!
  const assistant = conversation.messages.at(-1)!
  assert.equal(assistant.status, 'done')
  assert.equal(assistant.content, '第一步：设 $t=\\tan x$。')
  assert.equal(state.streaming, false)
})

test('空正文流进入明确错误终态，不再停留于思考中', async () => {
  for (const end of ['event: done\ndata: {}\n\n', 'event: error\ndata: {"code":"empty_response"}\n\n']) {
    useChatResponder(() => sse([end]))
    resetStore(null)
    await aiStore.send('测试空回答')
    const state = aiStore.get()
    const conversation = state.conversations.find((c) => c.id === state.activeId)!
    const assistant = conversation.messages.at(-1)!
    assert.equal(assistant.status, 'error')
    assert.equal(assistant.content, '')
    assert.equal(assistant.error, AI_ERROR_TEXT.empty_response)
    assert.equal(state.streaming, false)
  }
})

test('停止生成会中断请求并保留已收到的文本', async () => {
  let release = () => {}
  const gate = new Promise<void>((resolve) => { release = resolve })
  useChatResponder((signal) => sse([delta('已经收到的一半'), delta('不该出现的后半段')], signal, gate))
  resetStore(null)
  const pending = aiStore.send('讲长一点')
  await waitForCall(1)
  aiStore.stop()
  await pending
  release()
  const state = aiStore.get()
  const conversation = state.conversations.find((c) => c.id === state.activeId)!
  const assistant = conversation.messages.at(-1)!
  assert.equal(assistant.status, 'stopped')
  assert.equal(assistant.content, '已经收到的一半')
  assert.equal(state.streaming, false)
})

test('服务端错误码翻译成中文提示，不回显上游报文', async () => {
  for (const code of ['invalid_api_key', 'insufficient_balance', 'provider_timeout', 'daily_quota_exceeded', 'byok_encryption_unavailable']) {
    useChatResponder(() => json({ error: code }, 400))
    resetStore(null)
    await aiStore.send('测试错误码')
    const state = aiStore.get()
    const conversation = state.conversations.find((c) => c.id === state.activeId)!
    const assistant = conversation.messages.at(-1)!
    assert.equal(assistant.status, 'error')
    assert.equal(assistant.error, AI_ERROR_TEXT[code])
  }
})

test('流内 error 事件与网络异常都被安全处理', async () => {
  useChatResponder(() => sse([delta('开头'), 'event: error\ndata: {"code":"provider_redirect_blocked"}\n\n']))
  resetStore(null)
  await aiStore.send('测试流内错误')
  let state = aiStore.get()
  let conversation = state.conversations.find((c) => c.id === state.activeId)!
  assert.equal(conversation.messages.at(-1)!.error, AI_ERROR_TEXT.provider_redirect_blocked)

  responder = () => { throw new TypeError('Failed to fetch') }
  resetStore(null)
  await aiStore.send('测试断网')
  state = aiStore.get()
  conversation = state.conversations.find((c) => c.id === state.activeId)!
  assert.equal(conversation.messages.at(-1)!.error, AI_ERROR_TEXT.network_error)
})

test('重新生成沿用该轮原本的引用，不受后来切换影响', async () => {
  useChatResponder(() => sse([delta('回答'), 'event: done\ndata: {}\n\n']))
  const original = exerciseReference('dlut', sampleExercise)
  resetStore(original)
  await aiStore.send('这道题怎么做')
  aiStore.setReference(cardReference('pku', firstCard('pku')))
  await aiStore.regenerate()
  assert.equal(lastChatBody().reference?.resourceId, original.resourceId)
  assert.equal(lastChatBody().reference?.kind, 'exercise')
})

test('保存密钥后本机存储只留尾号，明文不落 localStorage', async () => {
  const plaintext = 'sk-phase-f-frontend-synthetic-9911'
  responder = (url) => {
    if (url.endsWith('/ai/state')) return json(STATE_PAYLOAD)
    return json({ saved: true, connection: STATE_PAYLOAD.connections[0] })
  }
  resetStore(null)
  const ok = await aiStore.saveConnection({ provider: 'deepseek', apiKey: plaintext, model: 'deepseek-chat' })
  assert.equal(ok, true)
  const store = globalThis.localStorage as unknown as { dump(): string }
  const dump = typeof store?.dump === 'function' ? store.dump() : ''
  assert.ok(!dump.includes(plaintext), '明文 API Key 出现在了 localStorage')
  assert.ok(!JSON.stringify(aiStore.get()).includes(plaintext), '明文 API Key 出现在了前端状态')
  assert.ok(aiStore.get().notice?.includes('0001'))
})

// ---------------------------------------------------------------- 安全渲染

function render(text: string) {
  return renderToStaticMarkup(createElement(StaticRouter, { location: '/' }, createElement(AiMarkdown, { text })))
}

test('模型输出按 React 节点渲染，脚本与事件属性不会进入 DOM', () => {
  const html = render('正常回答\n\n<script>alert(1)</script>\n\n<img src=x onerror="alert(2)">')
  assert.ok(!html.includes('<script'))
  assert.ok(!html.includes('onerror="'))
  assert.ok(!html.includes('<img'))
  assert.ok(html.includes('&lt;script&gt;'), '原始标签应被转义为文本')
})

test('只放行站内路由链接，外部与 javascript: 链接被降级为文本', () => {
  const internal = render('[去看知识卡片](/knowledge-cards?uni=dlut)')
  assert.ok(internal.includes('href="/knowledge-cards?uni=dlut"'))
  assert.ok(internal.includes('去看知识卡片'), '站内链接的文字标签丢失')
  for (const url of ['javascript:alert(1)', 'https://evil.example.com', '//evil.example.com', '/universities/../../etc']) {
    const html = render(`[点我](${url})`)
    assert.ok(!html.includes(`href="${url}"`), `危险链接被采用：${url}`)
    assert.ok(html.includes('外部链接未采用'), `危险链接未标注：${url}`)
  }
})

test('行内与块级 LaTeX 都交给 KaTeX 渲染', () => {
  const html = render('行内 $\\frac{1}{2}$ 与块级\n\n$$\\int_0^1 x\\,dx = \\frac{1}{2}$$')
  assert.ok(html.includes('katex'), 'LaTeX 未经过 KaTeX 渲染')
  assert.ok(!html.includes('dangerouslySetInnerHTML'))
})

test('全部 Mock 测试结束后恢复真实 fetch', () => {
  globalThis.fetch = realFetch
  assert.equal(globalThis.fetch, realFetch)
})