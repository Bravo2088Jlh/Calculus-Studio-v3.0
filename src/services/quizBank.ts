import { useSyncExternalStore } from 'react'
import { QUIZ_QUESTION_BY_ID, QUIZ_QUESTIONS, clearGenerated, loadLegacyQuestions, registerGenerated } from '@/data/quiz-bank'
import { GENERATED_SNAPSHOT_VERSION, isOpenQuestion, questionBaseId, restoreGenerated } from '@/quiz/questionGenerator'
import { learningAttempts } from '@/quiz/masteryCalculator'
import { gradePaper, isAnswerForQuestion, isCorrectAnswer, isSelfGrade, objectiveStats } from '@/quiz/paper'
import type {
  QuizAnswer,
  QuizAttempt,
  QuizBankState,
  QuizDraft,
  QuizKnowledgeStat,
  QuizPaper,
  QuizPaperConfig,
  QuizPaperItem,
  QuizQuestion,
  QuizSelfGrade,
  QuizWrongItem,
} from '@/quiz/types'
import { storage } from './storage'

const KEY = 'randomQuiz.v1'
const OPTION_IDS = ['A', 'B', 'C', 'D'] as const

function emptyState(): QuizBankState {
  return { version: 1, attempts: [], wrong: {}, knowledge: {}, drafts: {} }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function finiteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

function validCachedConfig(value: unknown): boolean {
  return isRecord(value) && Array.isArray(value.chapters) &&
    ['choice', 'truefalse', 'solution', 'proof', 'open', 'mixed'].includes(String(value.kind)) &&
    ['basic', 'intermediate', 'advanced', 'exam', 'mixed'].includes(String(value.difficulty)) &&
    typeof value.count === 'number' && Number.isInteger(value.count) && value.count > 0 &&
    typeof value.shuffleQuestions === 'boolean' && typeof value.shuffleOptions === 'boolean'
}

function validCachedItems(value: unknown): boolean {
  return Array.isArray(value) && value.every(item => isRecord(item) &&
    typeof item.questionId === 'string' && (item.optionOrder === undefined ||
      Array.isArray(item.optionOrder) && item.optionOrder.every(option => typeof option === 'string')))
}

/** B4 之前的试卷没有 optionOrder；旧版按原始 A–D 顺序展示，迁移时补默认顺序。 */
function withDefaultOptionOrder(item: unknown): unknown {
  if (!isRecord(item) || typeof item.questionId !== 'string' || item.optionOrder !== undefined) return item
  const question = QUIZ_QUESTION_BY_ID.get(item.questionId)
  return { ...item, optionOrder: question?.kind === 'choice' ? [...OPTION_IDS] : [] }
}

function migratePaperItems(items: unknown): unknown {
  return Array.isArray(items) ? items.map(withDefaultOptionOrder) : items
}

function validCachedAttempt(value: unknown): boolean {
  return isRecord(value) && typeof value.id === 'string' && typeof value.paperId === 'string' &&
    finiteNumber(value.submittedAt) && (value.source === 'random' || value.source === 'wrong') &&
    validCachedConfig(value.config) && validCachedItems(value.items) && Array.isArray(value.answers) &&
    value.answers.every(answer => isRecord(answer) && typeof answer.questionId === 'string' &&
      (answer.answer === null || typeof answer.answer === 'string') && typeof answer.correct === 'boolean' &&
      (answer.selfGrade === undefined || isSelfGrade(answer.selfGrade))) &&
    [value.correctCount, value.total, value.accuracy, value.score].every(finiteNumber) &&
    (value.responses === undefined || isRecord(value.responses) &&
      Object.values(value.responses).every(text => typeof text === 'string'))
}

function validCachedWrongItem(value: unknown): boolean {
  return isRecord(value) && typeof value.questionId === 'string' &&
    [value.wrongCount, value.reviewCount, value.lastWrongAt].every(finiteNumber) &&
    typeof value.mastered === 'boolean' && (value.lastAnswer === null || typeof value.lastAnswer === 'string') &&
    (value.masteredAt === undefined || finiteNumber(value.masteredAt)) &&
    (value.guidedMistake === undefined || isRecord(value.guidedMistake) &&
      typeof value.guidedMistake.step === 'string' && typeof value.guidedMistake.answer === 'string')
}

function validCachedDraft(value: unknown): boolean {
  return isRecord(value) && isRecord(value.paper) && typeof value.paper.id === 'string' &&
    validCachedConfig(value.paper.config) && (value.paper.source === 'random' || value.paper.source === 'wrong') &&
    validCachedItems(value.paper.items) && finiteNumber(value.paper.createdAt) && isRecord(value.answers) &&
    Object.values(value.answers).every(answer => typeof answer === 'string') && Array.isArray(value.marked) &&
    value.marked.every(id => typeof id === 'string') && typeof value.currentIndex === 'number' &&
    Number.isInteger(value.currentIndex) && value.currentIndex >= 0 && finiteNumber(value.updatedAt) &&
    (value.responses === undefined || isRecord(value.responses) &&
      Object.values(value.responses).every(text => typeof text === 'string'))
}

function validCachedGeneratedQuestion(value: unknown): boolean {
  if (!isRecord(value) || typeof value.templateId !== 'string' || !value.templateId ||
    !isRecord(value.parameters) || !Object.values(value.parameters).every(parameter =>
      typeof parameter === 'number' && Number.isSafeInteger(parameter)) ||
    !['choice', 'truefalse', 'solution', 'proof'].includes(String(value.kind)) ||
    !['basic', 'intermediate', 'advanced', 'exam'].includes(String(value.difficulty)) ||
    typeof value.textbook !== 'string' || !value.textbook || value.textbook.length > 64) return false
  if (value.snapshotVersion === undefined) {
    return value.templateVersion === undefined && value.contentHash === undefined
  }
  return value.snapshotVersion === GENERATED_SNAPSHOT_VERSION &&
    Number.isSafeInteger(value.templateVersion) && (value.templateVersion as number) >= 1 &&
    typeof value.contentHash === 'string' && /^[a-f0-9]{64}$/.test(value.contentHash)
}

/** startSession 必须同步完成；这里做结构性校验，完整异步校验仍由 validateState 提供。 */
function parseCachedQuizState(value: unknown): QuizBankState | null {
  if (!isRecord(value) || (value.version !== undefined && value.version !== 1) ||
    !Array.isArray(value.attempts) || !isRecord(value.wrong) || !isRecord(value.drafts) ||
    value.knowledge !== undefined && !isRecord(value.knowledge) ||
    value.generated !== undefined && !isRecord(value.generated)) return null
  if (!value.attempts.every(validCachedAttempt) || !Object.values(value.wrong).every(validCachedWrongItem) ||
    !Object.values(value.drafts).every(validCachedDraft)) return null
  if (value.knowledge !== undefined && !Object.values(value.knowledge).every(stat => isRecord(stat) &&
    [1, 2, 3, 4].includes(Number(stat.chapter)) && typeof stat.topic === 'string' &&
    [stat.correct, stat.total, stat.lastAt].every(finiteNumber))) return null
  // 持久化写入的是可重建的题目摘要；新版额外固定模板版本与完整生成内容哈希。
  if (value.generated !== undefined && !Object.values(value.generated).every(validCachedGeneratedQuestion)) return null
  return value as unknown as QuizBankState
}

function legacyQuestionIds(value: unknown): Set<string> {
  const ids = new Set<string>()
  if (!isRecord(value)) return ids
  const add = (id: unknown) => {
    if (typeof id === 'string' && /^qb-c[1-4]-\d{3}$/.test(id)) ids.add(id)
  }
  const addItems = (items: unknown) => {
    if (Array.isArray(items)) for (const item of items) if (isRecord(item)) add(item.questionId)
  }
  if (Array.isArray(value.attempts)) for (const attempt of value.attempts) if (isRecord(attempt)) addItems(attempt.items)
  if (isRecord(value.wrong)) for (const id of Object.keys(value.wrong)) add(id)
  if (isRecord(value.drafts)) {
    for (const draft of Object.values(value.drafts)) if (isRecord(draft) && isRecord(draft.paper)) addItems(draft.paper.items)
  }
  return ids
}

function parseWrongItem(questionId: string, value: unknown): QuizWrongItem | null {
  if (!QUIZ_QUESTION_BY_ID.has(questionId) || !isRecord(value)) return null
  if (![value.wrongCount, value.reviewCount, value.lastWrongAt].every(finiteNumber) || typeof value.mastered !== 'boolean' || !validAnswer(questionId, value.lastAnswer)) return null
  if (!Number.isInteger(value.wrongCount) || !Number.isInteger(value.reviewCount) || (value.wrongCount as number) < 0 || (value.reviewCount as number) < 0 || (value.lastWrongAt as number) < 0) return null
  return {
    questionId,
    wrongCount: value.wrongCount as number,
    reviewCount: value.reviewCount as number,
    lastWrongAt: value.lastWrongAt as number,
    lastAnswer: value.lastAnswer,
    guidedMistake: isRecord(value.guidedMistake) && typeof value.guidedMistake.step === 'string' &&
      typeof value.guidedMistake.answer === 'string' ? {step:value.guidedMistake.step, answer:value.guidedMistake.answer} : undefined,
    mastered: value.mastered,
    masteredAt: finiteNumber(value.masteredAt) ? value.masteredAt : undefined,
  }
}

function normalizeState(value: unknown): QuizBankState {
  if (!isRecord(value)) return emptyState()
  let damaged = false
  const generated = restoreGenerated(value.generated, () => { damaged = true })
  if (damaged) storage.set('randomQuiz.recovery', value)
  registerGenerated(generated)
  const attempts: QuizAttempt[] = []
  const paperIds = new Set<string>()
  if (Array.isArray(value.attempts)) {
    for (const raw of value.attempts) {
      const attempt = parseAttempt(raw)
      if (attempt && !paperIds.has(attempt.paperId)) {
        attempts.push(attempt)
        paperIds.add(attempt.paperId)
      }
    }
  }
  const wrong: Record<string, QuizWrongItem> = {}
  if (isRecord(value.wrong)) {
    for (const [questionId, raw] of Object.entries(value.wrong)) {
      const item = parseWrongItem(questionId, raw)
      if (item) wrong[questionId] = item
    }
  }
  const drafts: Record<string, QuizDraft> = {}
  if (isRecord(value.drafts)) {
    for (const [paperId, raw] of Object.entries(value.drafts)) {
      const draft = parseDraft(raw)
      if (draft && draft.paper.id === paperId && !paperIds.has(paperId)) drafts[paperId] = draft
    }
  }
  attempts.sort((a, b) => b.submittedAt - a.submittedAt)
  return {
    version: 1,
    ...(value.generated !== undefined || generated.length ? { generated: Object.fromEntries(generated.map(q => [q.id, q])) } : {}),
    attempts,
    wrong,
    knowledge: knowledgeFromAttempts(attempts),
    drafts,
    ...(attempts[0] ? { recentPracticeAt: attempts[0].submittedAt } : {}),
  }
}

const previousState = storage.getValidated<unknown>(KEY, {
  fallback: emptyState(),
  validate: parseCachedQuizState,
  quarantine: 'corrupt',
})
let state = normalizeState(previousState)
const listeners = new Set<() => void>()
let revision = 0

export async function initializeQuizBank() {
  const namespace = storage.getNamespace()
  const snapshot = storage.get<unknown>(KEY, emptyState())
  const ids = legacyQuestionIds(snapshot)
  const currentRevision = revision
  if (ids.size > 0) await loadLegacyQuestions(ids)
  if (currentRevision !== revision || storage.getNamespace() !== namespace) return
  clearGenerated()
  state = normalizeState(snapshot)
  storedQuestions = compactQuestions(state.generated)
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', async (event) => {
    if (event.key !== null && event.key !== storage.getStorageKey(KEY)) return
    const namespace = storage.getNamespace()
    const snapshot = storage.get<unknown>(KEY, emptyState())
    const currentRevision = ++revision
    const ids = legacyQuestionIds(snapshot)
    if ([...ids].some(id => !QUIZ_QUESTION_BY_ID.has(id))) {
      try { await loadLegacyQuestions(ids) } catch { return }
    }
    if (currentRevision !== revision || storage.getNamespace() !== namespace) return
    clearGenerated()
    state = normalizeState(snapshot)
    storedQuestions = compactQuestions(state.generated)
    listeners.forEach((listener) => listener())
  })
}

function commit(next: QuizBankState) {
  revision++
  const previousQuestions = state.generated
  state = next
  if (previousQuestions !== next.generated) storedQuestions = compactQuestions(next.generated)
  storage.set(KEY, { ...state, generated: storedQuestions })
  listeners.forEach((listener) => listener())
}

function compactQuestions(questions: QuizBankState['generated']) {
  return Object.fromEntries(Object.entries(questions ?? {}).map(([id, question]) => {
    const { templateId, templateVersion, contentHash, parameters, difficulty, textbook, kind } = question
    return [id, { snapshotVersion: GENERATED_SNAPSHOT_VERSION, templateId, templateVersion, contentHash,
      parameters, difficulty, textbook, kind }]
  }))
}

let storedQuestions = compactQuestions(state.generated)

function updateDraft(paperId: string, update: (draft: QuizDraft) => QuizDraft) {
  const draft = state.drafts[paperId]
  if (!draft) return
  commit({ ...state, drafts: { ...state.drafts, [paperId]: { ...update(draft), updatedAt: Date.now() } } })
}

function knowledgeFromAttempts(attempts: readonly QuizAttempt[]): Record<string, QuizKnowledgeStat> {
  const knowledge: Record<string, QuizKnowledgeStat> = {}
  const seen = new Set<string>()
  for (const attempt of [...attempts].sort((a,b)=>a.submittedAt-b.submittedAt)) {
    for (const answer of attempt.answers) {
      const question = QUIZ_QUESTION_BY_ID.get(answer.questionId)
      if (!question || isOpenQuestion(question)) continue
      const identity=questionBaseId(answer.questionId)
      if(answer.answer===null||seen.has(identity)) continue
      seen.add(identity)
      const key = `${question.chapter}:${question.topic}`
      const current = knowledge[key] ?? { chapter: question.chapter, topic: question.topic, correct: 0, total: 0, lastAt: 0 }
      current.total += 1
      if (answer.correct) current.correct += 1
      current.lastAt = Math.max(current.lastAt, attempt.submittedAt)
      knowledge[key] = current
    }
  }
  return knowledge
}

function validConfig(value: unknown): value is QuizPaperConfig {
  if (!isRecord(value) || !Array.isArray(value.chapters)) return false
  return (
    value.chapters.length > 0 &&
    new Set(value.chapters).size === value.chapters.length &&
    value.chapters.every((chapter) => chapter === 1 || chapter === 2 || chapter === 3 || chapter === 4) &&
    ['choice', 'truefalse', 'solution', 'proof', 'open', 'mixed'].includes(String(value.kind)) &&
    ['basic', 'intermediate', 'advanced', 'exam', 'mixed'].includes(String(value.difficulty)) &&
    typeof value.count === 'number' &&
    Number.isInteger(value.count) &&
    value.count > 0 &&
    value.count <= 500 &&
    typeof value.shuffleQuestions === 'boolean' &&
    typeof value.shuffleOptions === 'boolean'
  )
}

function validItem(value: unknown): value is QuizPaperItem {
  if (!isRecord(value) || typeof value.questionId !== 'string' || !Array.isArray(value.optionOrder)) return false
  const question = QUIZ_QUESTION_BY_ID.get(value.questionId)
  if (!question) return false
  if (question.kind !== 'choice') return value.optionOrder.length === 0
  const optionOrder = value.optionOrder as unknown[]
  return optionOrder.length === 4 && OPTION_IDS.every((id) => optionOrder.includes(id)) && new Set(optionOrder).size === 4
}

function validPaper(value: unknown): value is QuizPaper {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    validConfig(value.config) &&
    (value.source === 'random' || value.source === 'wrong') &&
    Array.isArray(value.items) &&
    value.items.length > 0 &&
    (value.config as QuizPaperConfig).count === value.items.length &&
    value.items.every(validItem) &&
    (value.items as QuizPaperItem[]).every((item) => {
      const question = QUIZ_QUESTION_BY_ID.get(item.questionId)
      const config = value.config as QuizPaperConfig
      return question !== undefined &&
        config.chapters.includes(question.chapter) &&
        (config.kind === 'mixed' || (config.kind === 'open'
          ? question.kind === 'solution' || question.kind === 'proof'
          : config.kind === question.kind)) &&
        (config.difficulty === 'mixed' || config.difficulty === question.difficulty)
    }) &&
    new Set((value.items as QuizPaperItem[]).map((item) => item.questionId)).size === value.items.length &&
    finiteNumber(value.createdAt)
  )
}

function validAnswer(questionId: string, value: unknown): value is QuizAnswer | null {
  if (value === null) return true
  const question = QUIZ_QUESTION_BY_ID.get(questionId)
  return question ? isAnswerForQuestion(question, value) : false
}

function parseAttempt(value: unknown): QuizAttempt | null {
  if (!isRecord(value)) return null
  const items = migratePaperItems(value.items)
  if (!validPaper({ id: value.paperId, config: value.config, source: value.source, items, createdAt: value.submittedAt })) return null
  if (typeof value.id !== 'string' || typeof value.paperId !== 'string' || !finiteNumber(value.submittedAt) || !Array.isArray(value.answers)) return null
  const itemIds = (items as QuizPaperItem[]).map((item) => item.questionId)
  if (value.answers.length !== itemIds.length) return null
  const answers: QuizAttempt['answers'] = []
  for (let index = 0; index < itemIds.length; index++) {
    const raw = value.answers[index]
    const questionId = itemIds[index]
    if (!isRecord(raw) || raw.questionId !== questionId || !validAnswer(questionId, raw.answer)) return null
    if (raw.selfGrade !== undefined && !isSelfGrade(raw.selfGrade)) return null
    const question = QUIZ_QUESTION_BY_ID.get(questionId) as QuizQuestion
    if (isOpenQuestion(question)) {
      const selfGrade = isSelfGrade(raw.selfGrade) ? raw.selfGrade : isSelfGrade(raw.answer) ? raw.answer : undefined
      answers.push({ questionId, answer: null, ...(selfGrade ? { selfGrade } : {}), correct: false,
        responseTime: finiteNumber(raw.responseTime) && raw.responseTime>=0 ? raw.responseTime : undefined })
    } else {
      answers.push({ questionId, answer: raw.answer, correct: isCorrectAnswer(question, raw.answer),
        responseTime: finiteNumber(raw.responseTime) && raw.responseTime>=0 ? raw.responseTime : undefined })
    }
  }
  const objective = objectiveStats({ answers }, QUIZ_QUESTIONS)
  const correctCount = objective.correct
  const total = answers.length
  const accuracy = objective.accuracy
  return {
    id: value.id,
    paperId: value.paperId,
    submittedAt: value.submittedAt,
    source: value.source as QuizAttempt['source'],
    config: value.config as QuizPaperConfig,
    items: items as QuizPaperItem[],
    answers,
    ...(isRecord(value.responses) ? { responses: Object.fromEntries(Object.entries(value.responses).filter((entry): entry is [string,string] =>
      itemIds.includes(entry[0]) && typeof entry[1] === 'string')) } : {}),
    correctCount,
    total,
    accuracy,
    score: accuracy,
  }
}

function parseDraft(value: unknown): QuizDraft | null {
  if (!isRecord(value) || !isRecord(value.paper)) return null
  const paper = { ...value.paper, items: migratePaperItems(value.paper.items) }
  if (!validPaper(paper) || !isRecord(value.answers) || !Array.isArray(value.marked)) return null
  const answers: Record<string, QuizAnswer> = {}
  for (const [questionId, answer] of Object.entries(value.answers)) {
    if (!validAnswer(questionId, answer) || answer === null) return null
    answers[questionId] = answer
  }
  const itemIds = paper.items.map((item: QuizPaperItem) => item.questionId)
  if (!Object.keys(answers).every((questionId) => itemIds.includes(questionId))) return null
  if (!value.marked.every((questionId) => typeof questionId === 'string' && itemIds.includes(questionId))) return null
  if (typeof value.currentIndex !== 'number' || !Number.isInteger(value.currentIndex) || value.currentIndex < 0 || value.currentIndex >= itemIds.length) return null
  return {
    paper,
    answers,
    marked: [...new Set(value.marked)] as string[],
    currentIndex: value.currentIndex,
    updatedAt: finiteNumber(value.updatedAt) ? value.updatedAt : Date.now(),
    responseTimes: isRecord(value.responseTimes) ? Object.fromEntries(Object.entries(value.responseTimes).filter((entry): entry is [string,number] =>
      itemIds.includes(entry[0]) && finiteNumber(entry[1]) && entry[1]>=0)) : {},
    viewedAt: finiteNumber(value.viewedAt) ? value.viewedAt : Date.now(),
    ...(isRecord(value.responses) ? { responses: Object.fromEntries(Object.entries(value.responses).filter((entry): entry is [string,string] =>
      itemIds.includes(entry[0]) && typeof entry[1] === 'string')) } : {}),
  }
}

function parseState(value: unknown): QuizBankState {
  if (!isRecord(value) || (value.version !== undefined && value.version !== 1) ||
    !Array.isArray(value.attempts) || !isRecord(value.wrong) || !isRecord(value.drafts)) {
    throw new Error('随机题库档案字段不完整或版本不受支持。')
  }
  const generated = restoreGenerated(value.generated)
  const generatedBefore = QUIZ_QUESTIONS.filter((question) => !!question.templateId)
  clearGenerated()
  registerGenerated(generated)
  try {
    const attempts: QuizAttempt[] = []
    const paperIds = new Set<string>()
    const attemptIds = new Set<string>()
    for (const raw of value.attempts) {
      const attempt = parseAttempt(raw)
      if (!attempt || paperIds.has(attempt.paperId) || attemptIds.has(attempt.id)) {
        throw new Error('随机题库试卷记录无效或重复。')
      }
      attempts.push(attempt)
      paperIds.add(attempt.paperId)
      attemptIds.add(attempt.id)
    }
    const wrong: Record<string, QuizWrongItem> = {}
    for (const [questionId, raw] of Object.entries(value.wrong)) {
      const item = parseWrongItem(questionId, raw)
      if (!item) throw new Error('随机题库错题记录无效。')
      wrong[questionId] = item
    }
    const drafts: Record<string, QuizDraft> = {}
    for (const [paperId, raw] of Object.entries(value.drafts)) {
      const draft = parseDraft(raw)
      if (!draft || draft.paper.id !== paperId || paperIds.has(paperId)) throw new Error('随机题库未完成试卷无效。')
      drafts[paperId] = draft
    }
    attempts.sort((a, b) => b.submittedAt - a.submittedAt)
    return {
      version: 1,
      ...(value.generated !== undefined || generated.length ? { generated: Object.fromEntries(generated.map(question => [question.id, question])) } : {}),
      attempts,
      wrong,
      knowledge: knowledgeFromAttempts(attempts),
      drafts,
      ...(attempts[0] ? { recentPracticeAt: attempts[0].submittedAt } : {}),
    }
  } finally {
    clearGenerated()
    registerGenerated(generatedBefore)
  }
}

async function parseArchive(raw: string): Promise<QuizBankState> {
  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    throw new Error('文件不是有效的 JSON，无法导入。')
  }
  if (!isRecord(parsed) || parsed.format !== 'calculus-studio.random-quiz' || parsed.version !== 1 || !isRecord(parsed.data)) {
    throw new Error('这不是 Calculus Studio 随机题库档案，或档案版本不受支持。')
  }
  await loadLegacyQuestions(legacyQuestionIds(parsed.data))
  return parseState(parsed.data)
}

export function serializeQuizArchive(source: QuizBankState): string {
  return JSON.stringify({ format: 'calculus-studio.random-quiz', version: 1, exportedAt: new Date().toISOString(),
    question_attempts: learningAttempts(source.attempts,QUIZ_QUESTIONS),
    data: { ...source, generated: compactQuestions(source.generated) } }, null, 2)
}

export const quizBankStore = {
  subscribe(fn: () => void) {
    listeners.add(fn)
    return () => {
      listeners.delete(fn)
    }
  },
  get: () => state,
  persistedState: () => ({ ...state, generated: storedQuestions }),
  reload() {
    revision++
    const cached = storage.getValidated<QuizBankState>(KEY, {
      fallback: emptyState(),
      validate: parseCachedQuizState,
      quarantine: 'corrupt',
    })
    clearGenerated()
    state = normalizeState(cached)
    storedQuestions = compactQuestions(state.generated)
    listeners.forEach((listener) => listener())
  },

  startPaper(paper: QuizPaper) {
    const existing = state.drafts[paper.id]
    if (existing) return existing
    const draft: QuizDraft = { paper, answers: {}, marked: [], currentIndex: 0, updatedAt: Date.now(), viewedAt: Date.now(), responseTimes:{} }
    const generated = { ...state.generated }
    for (const item of paper.items) {
      const q=QUIZ_QUESTION_BY_ID.get(item.questionId)
      if(q?.templateId) generated[q.id]=q
    }
    commit({ ...state, generated, drafts: { ...state.drafts, [paper.id]: draft } })
    return draft
  },

  answer(paperId: string, questionId: string, answer: QuizAnswer) {
    const question = QUIZ_QUESTION_BY_ID.get(questionId)
    if (!question || !isAnswerForQuestion(question, answer)) return
    updateDraft(paperId, (draft) => {
      if(draft.paper.items[draft.currentIndex]?.questionId!==questionId) return draft
      return { ...draft, answers: { ...draft.answers, [questionId]: answer }, viewedAt:Date.now(),
        responseTimes:{...draft.responseTimes,[questionId]:(draft.responseTimes?.[questionId]??0)+Math.max(0,Date.now()-(draft.viewedAt??Date.now()))} }
    })
  },

  saveResponse(paperId: string, questionId: string, text: string) {
    if (!QUIZ_QUESTION_BY_ID.get(questionId)) return
    updateDraft(paperId, (draft) => draft.paper.items.some((item) => item.questionId === questionId)
      ? { ...draft, responses: { ...draft.responses, [questionId]: text.slice(0, 5000) } }
      : draft)
  },

  toggleMarked(paperId: string, questionId: string) {
    updateDraft(paperId, (draft) => ({
      ...draft,
      marked: draft.marked.includes(questionId) ? draft.marked.filter((id) => id !== questionId) : [...draft.marked, questionId],
    }))
  },

  goTo(paperId: string, currentIndex: number) {
    updateDraft(paperId, (draft) => {
      const id=draft.paper.items[draft.currentIndex].questionId
      return {...draft, currentIndex: Math.max(0, Math.min(draft.paper.items.length - 1, currentIndex)),viewedAt:Date.now(),
        responseTimes:{...draft.responseTimes,[id]:(draft.responseTimes?.[id]??0)+Math.max(0,Date.now()-(draft.viewedAt??Date.now()))}}
    })
  },

  discardDraft(paperId: string) {
    if (!state.drafts[paperId]) return
    const drafts = { ...state.drafts }
    delete drafts[paperId]
    commit({ ...state, drafts })
  },

  submit(paperId: string): QuizAttempt | null {
    const draft = state.drafts[paperId]
    if (!draft || state.attempts.some((attempt) => attempt.paperId === paperId)) return null
    const attempt = gradePaper(draft.paper, draft.answers, QUIZ_QUESTIONS)
    if (draft.responses && Object.keys(draft.responses).length) attempt.responses = { ...draft.responses }
    for(const answer of attempt.answers) answer.responseTime=draft.responseTimes?.[answer.questionId]
    const wrong = { ...state.wrong }
    for (const answer of attempt.answers) {
      const question = QUIZ_QUESTION_BY_ID.get(answer.questionId)
      // 开放题没有客观对错，不自动进入错题本，也不影响掌握度。
      if (!question || isOpenQuestion(question)) continue
      const previous = wrong[answer.questionId]
      if (!answer.correct) {
        wrong[answer.questionId] = {
          questionId: answer.questionId,
          wrongCount: (previous?.wrongCount ?? 0) + 1,
          reviewCount: previous?.reviewCount ?? 0,
          lastWrongAt: attempt.submittedAt,
          lastAnswer: answer.answer,
          mastered: false,
        }
      } else if (previous) {
        wrong[answer.questionId] = { ...previous, reviewCount: previous.reviewCount + 1, mastered: true, masteredAt: attempt.submittedAt }
      }
    }
    const drafts = { ...state.drafts }
    delete drafts[paperId]
    const attempts = [attempt, ...state.attempts]
    commit({
      ...state,
      attempts,
      wrong,
      drafts,
      knowledge: knowledgeFromAttempts(attempts),
      recentPracticeAt: attempt.submittedAt,
    })
    return attempt
  },

  /** 开放题提交后自评：只更新复盘记录，不改变客观得分、掌握度或错题本。 */
  selfGrade(attemptId: string, questionId: string, grade: QuizSelfGrade) {
    const attempt = state.attempts.find(item => item.id === attemptId)
    if (!attempt) return
    const question = QUIZ_QUESTION_BY_ID.get(questionId)
    if (!question || !isOpenQuestion(question) || !isSelfGrade(grade)) return
    const answers = attempt.answers.map(answer => answer.questionId === questionId
      ? { ...answer, selfGrade: grade }
      : answer)
    const attempts = state.attempts.map(item => item.id === attemptId ? { ...item, answers } : item)
    commit({ ...state, attempts })
  },

  recordGuidedMistake(questionId: string, step: string, answer: string) {
    const question = QUIZ_QUESTION_BY_ID.get(questionId)
    if (!question) return
    const previous = state.wrong[questionId]
    const item: QuizWrongItem = {
      questionId, guidedMistake: {step, answer},
      wrongCount:(previous?.wrongCount ?? 0)+1, reviewCount:previous?.reviewCount ?? 0,
      lastWrongAt:Date.now(), lastAnswer:previous?.lastAnswer ?? null, mastered:false,
    }
    commit({...state, wrong:{...state.wrong, [questionId]:item}})
  },

  setMastered(questionId: string, mastered: boolean) {
    const item = state.wrong[questionId]
    if (!item) return
    commit({ ...state, wrong: { ...state.wrong, [questionId]: { ...item, mastered, masteredAt: mastered ? Date.now() : undefined } } })
  },

  removeWrong(questionId: string) {
    if (!state.wrong[questionId]) return
    const wrong = { ...state.wrong }
    delete wrong[questionId]
    commit({ ...state, wrong })
  },

  /** 严格解析完整备份中的随机题库段；不会注册动态题。 */
  async validateState(value: unknown): Promise<QuizBankState> {
    await loadLegacyQuestions(legacyQuestionIds(value))
    return parseState(value)
  },

  replaceState(next: QuizBankState, persist = true) {
    const parsed = parseState(next)
    clearGenerated()
    registerGenerated(Object.values(parsed.generated ?? {}))
    revision++
    state = parsed
    storedQuestions = compactQuestions(parsed.generated)
    if (persist) storage.set(KEY, { ...state, generated: storedQuestions })
    listeners.forEach((listener) => listener())
  },

  /** 同一试卷在多个设备提交时保留最新提交。 */
  mergeState(imported: QuizBankState) {
    const generated = { ...(state.generated ?? {}), ...(imported.generated ?? {}) }
    registerGenerated(Object.values(imported.generated ?? {}))
    const attemptsByPaper = new Map(state.attempts.map((attempt) => [attempt.paperId, attempt]))
    const attemptIds = new Map(state.attempts.map((attempt) => [attempt.id, attempt.paperId]))
    for (const attempt of imported.attempts) {
      const conflictingPaper = attemptIds.get(attempt.id)
      if (conflictingPaper !== undefined && conflictingPaper !== attempt.paperId) continue
      const previous = attemptsByPaper.get(attempt.paperId)
      if (!previous || attempt.submittedAt >= previous.submittedAt) {
        if (previous) attemptIds.delete(previous.id)
        attemptsByPaper.set(attempt.paperId, attempt)
        attemptIds.set(attempt.id, attempt.paperId)
      }
    }
    const attempts = [...attemptsByPaper.values()].sort((a, b) => b.submittedAt - a.submittedAt)
    const wrong = { ...state.wrong }
    for (const [questionId, item] of Object.entries(imported.wrong)) {
      const previous = wrong[questionId]
      if (!previous || Math.max(item.lastWrongAt, item.masteredAt ?? 0) >= Math.max(previous.lastWrongAt, previous.masteredAt ?? 0)) wrong[questionId] = item
    }
    const drafts = { ...state.drafts }
    for (const [paperId, draft] of Object.entries(imported.drafts)) {
      const previous = drafts[paperId]
      if (!attemptsByPaper.has(paperId) && (!previous || draft.updatedAt >= previous.updatedAt)) drafts[paperId] = draft
    }
    for (const attempt of attempts) delete drafts[attempt.paperId]
    const next: QuizBankState = {
      version: 1,
      generated,
      attempts,
      wrong,
      drafts,
      knowledge: knowledgeFromAttempts(attempts),
      ...(attempts[0] ? { recentPracticeAt: attempts[0].submittedAt } : {}),
    }
    commit(next)
    return { attempts: imported.attempts.length, wrong: Object.keys(imported.wrong).length, generated: Object.keys(imported.generated ?? {}).length }
  },

  async importArchive(raw: string): Promise<{ attempts: number; wrong: number }> {
    const next = await parseArchive(raw)
    storage.set('randomQuiz.beforeImport', state)
    this.replaceState(next)
    return { attempts: next.attempts.length, wrong: Object.keys(next.wrong).length }
  },

  reset() {
    clearGenerated()
    commit(emptyState())
  },
}

export function useQuizBank(): QuizBankState {
  return useSyncExternalStore(quizBankStore.subscribe, quizBankStore.get, quizBankStore.get)
}

export function quizWrongItems(source: QuizBankState): QuizWrongItem[] {
  return Object.values(source.wrong).sort((a, b) => b.lastWrongAt - a.lastWrongAt)
}

export function quizKnowledgeStats(source: QuizBankState): QuizKnowledgeStat[] {
  return Object.values(source.knowledge).sort((a, b) => a.chapter - b.chapter || a.topic.localeCompare(b.topic, 'zh-CN'))
}
