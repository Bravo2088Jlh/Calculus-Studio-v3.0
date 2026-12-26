import { learningStore, parseLearningState, type LearningState } from './learning'
import { practiceStore, type AttemptRecord, type MarkedItem, type PracticeState, type WrongItem } from './practice'
import { storage } from './storage'
import { quizBankStore } from './quizBank'
import { LAB_PROGRESS_KEY, labProgressStore, type LabProgressState } from './labProgress'
import { learningEngineStore } from './learningEngine/store'
import {
  mergeLearningEngineStates,
  parseLearningEngineState,
  type LearningEngineState,
} from './learningEngine/persist'
import type { QuizBankState } from '@/quiz/types'

export interface Backup {
  app: 'calculus-studio'
  version: 1
  exportedAt: string
  learning: LearningState
  practice: PracticeState
  prefs: unknown
  randomQuiz?: QuizBankState
  lab?: LabProgressState
  /** 学习引擎记录（诊断 / 变式 / 引导进度）。旧备份没有这一段，按空集合处理。 */
  learningEngine?: LearningEngineState
}

export type ImportStrategy = 'merge' | 'overwrite'

export interface ImportResult {
  strategy: ImportStrategy
  learning: { studied: number; recent: number }
  practice: { attempts: number; wrong: number; marked: number }
  randomQuiz: { attempts: number; wrong: number; generated: number }
  prefsImported: boolean
  labs: number
  learningEngine: { diagnoses: number; variants: number; guides: number }
}

interface ParsedBackup {
  learning?: LearningState
  practice?: PracticeState
  prefs?: Record<string, unknown> | null
  randomQuiz?: QuizBankState
  lab?: LabProgressState
  learningEngine?: LearningEngineState
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function finiteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

function safeCount(value: unknown, minimum: number): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= minimum
}

function parseAttempt(value: unknown): AttemptRecord | null {
  if (!isRecord(value) || typeof value.exerciseId !== 'string' || !value.exerciseId ||
    typeof value.universityId !== 'string' || typeof value.sectionId !== 'string' ||
    !['basic', 'intermediate', 'advanced', 'exam'].includes(String(value.difficulty)) ||
    !['choice', 'blank', 'solution', 'proof'].includes(String(value.kind)) ||
    typeof value.correct !== 'boolean' || typeof value.userAnswer !== 'string' ||
    !finiteNumber(value.at) || value.at < 0) return null
  if (value.count !== undefined && !safeCount(value.count, 1)) return null
  if (value.repeatCount !== undefined && !safeCount(value.repeatCount, 0)) return null
  if (value.repeatCorrect !== undefined && !safeCount(value.repeatCorrect, 0)) return null
  if (value.firstCorrect !== undefined && typeof value.firstCorrect !== 'boolean') return null
  return {
    exerciseId: value.exerciseId,
    universityId: value.universityId,
    sectionId: value.sectionId,
    difficulty: value.difficulty as AttemptRecord['difficulty'],
    kind: value.kind as AttemptRecord['kind'],
    correct: value.correct,
    userAnswer: value.userAnswer,
    at: value.at,
    ...(value.count !== undefined ? { count: value.count } : {}),
    ...(value.firstCorrect !== undefined ? { firstCorrect: value.firstCorrect } : {}),
    ...(value.repeatCount !== undefined ? { repeatCount: value.repeatCount } : {}),
    ...(value.repeatCorrect !== undefined ? { repeatCorrect: value.repeatCorrect } : {}),
  }
}

function parseWrongItem(value: unknown): WrongItem | null {
  if (!isRecord(value) || typeof value.exerciseId !== 'string' || !value.exerciseId ||
    typeof value.universityId !== 'string' || typeof value.sectionId !== 'string' ||
    !['basic', 'intermediate', 'advanced', 'exam'].includes(String(value.difficulty)) ||
    !['choice', 'blank', 'solution', 'proof'].includes(String(value.kind)) ||
    !Number.isInteger(value.wrongCount) || !Number.isInteger(value.reviewCount) ||
    (value.wrongCount as number) < 0 || (value.reviewCount as number) < 0 ||
    !finiteNumber(value.lastWrongAt) || value.lastWrongAt < 0 ||
    typeof value.lastUserAnswer !== 'string' || typeof value.mastered !== 'boolean' ||
    (value.masteredAt !== undefined && !finiteNumber(value.masteredAt)) ||
    (value.manual !== undefined && typeof value.manual !== 'boolean')) return null
  if (value.guidedMistake !== undefined && (!isRecord(value.guidedMistake) ||
    typeof value.guidedMistake.step !== 'string' || typeof value.guidedMistake.answer !== 'string')) return null
  return {
    exerciseId: value.exerciseId,
    universityId: value.universityId,
    sectionId: value.sectionId,
    difficulty: value.difficulty as WrongItem['difficulty'],
    kind: value.kind as WrongItem['kind'],
    wrongCount: value.wrongCount as number,
    reviewCount: value.reviewCount as number,
    lastWrongAt: value.lastWrongAt,
    lastUserAnswer: value.lastUserAnswer,
    mastered: value.mastered,
    ...(value.masteredAt !== undefined ? { masteredAt: value.masteredAt as number } : {}),
    ...(value.manual !== undefined ? { manual: value.manual as boolean } : {}),
    ...(value.guidedMistake !== undefined
      ? { guidedMistake: value.guidedMistake as WrongItem['guidedMistake'] }
      : {}),
  }
}

function parseMarkedItem(value: unknown): MarkedItem | null {
  if (!isRecord(value) || typeof value.exerciseId !== 'string' || !value.exerciseId ||
    typeof value.universityId !== 'string' || typeof value.sectionId !== 'string' ||
    !['basic', 'intermediate', 'advanced', 'exam'].includes(String(value.difficulty)) ||
    !['choice', 'blank', 'solution', 'proof'].includes(String(value.kind)) ||
    !finiteNumber(value.at) || value.at < 0) return null
  return {
    exerciseId: value.exerciseId,
    universityId: value.universityId,
    sectionId: value.sectionId,
    difficulty: value.difficulty as MarkedItem['difficulty'],
    kind: value.kind as MarkedItem['kind'],
    at: value.at,
  }
}

function parsePractice(value: unknown): PracticeState | null {
  if (!isRecord(value) || !isRecord(value.attempts) || !isRecord(value.wrong)) return null
  const attempts: Record<string, AttemptRecord> = {}
  for (const [exerciseId, raw] of Object.entries(value.attempts)) {
    const attempt = parseAttempt(raw)
    if (!attempt || attempt.exerciseId !== exerciseId) return null
    attempts[exerciseId] = attempt
  }
  const wrong: Record<string, WrongItem> = {}
  for (const [exerciseId, raw] of Object.entries(value.wrong)) {
    const item = parseWrongItem(raw)
    if (!item || item.exerciseId !== exerciseId) return null
    wrong[exerciseId] = item
  }
  const marked: Record<string, MarkedItem> = {}
  if (value.marked !== undefined) {
    if (!isRecord(value.marked)) return null
    for (const [exerciseId, raw] of Object.entries(value.marked)) {
      const item = parseMarkedItem(raw)
      if (!item || item.exerciseId !== exerciseId) return null
      marked[exerciseId] = item
    }
  }
  return { attempts, wrong, marked }
}

function parseLab(value: unknown): LabProgressState | null {
  if (!isRecord(value) || !isRecord(value.labs)) return null
  const entries = Object.entries(value.labs)
  for (const [id, record] of entries) {
    if (!/^[a-z][a-z0-9-]*$/.test(id) || !isRecord(record) || record.labId !== id ||
      ![record.openedCount, record.verifyTotal, record.verifyCorrect, record.lastOpenedAt]
        .every(field => finiteNumber(field) && Number.isSafeInteger(field) && field >= 0) ||
      Number(record.verifyCorrect) > Number(record.verifyTotal) || typeof record.completed !== 'boolean') return null
    if (record.lastState !== undefined) {
      const params = record.lastState
      if (!isRecord(params) || typeof params.presetId !== 'string' ||
        !isRecord(params.num) || !Object.values(params.num).every(finiteNumber) ||
        !isRecord(params.sel) || !Object.values(params.sel).every(item => typeof item === 'string') ||
        !isRecord(params.flag) || !Object.values(params.flag).every(item => typeof item === 'boolean')) return null
    }
  }
  return { labs: Object.fromEntries(entries) as LabProgressState['labs'] }
}

/** 先完整解析和校验，确认没有任何一段有效数据被写入后才开始恢复。 */
export async function parseBackup(raw: string): Promise<ParsedBackup> {
  let value: unknown
  try {
    value = JSON.parse(raw)
  } catch {
    throw new Error('文件不是有效的 JSON，未导入任何数据。')
  }
  if (!isRecord(value) || value.app !== 'calculus-studio') throw new Error('这不是 Calculus Studio 学习档案。')
  if (value.version !== undefined && value.version !== 0 && value.version !== 1) {
    throw new Error('备份版本不受支持，未导入任何数据。')
  }
  if (value.exportedAt !== undefined && (typeof value.exportedAt !== 'string' || !Number.isFinite(Date.parse(value.exportedAt)))) {
    throw new Error('备份导出时间无效，未导入任何数据。')
  }
  const hasData = ['learning', 'practice', 'prefs', 'randomQuiz', 'lab', 'learningEngine'].some((key) => key in value)
  if (!hasData) throw new Error('备份中没有可恢复的学习数据。')

  const parsed: ParsedBackup = {}
  if ('learning' in value) {
    const learning = parseLearningState(value.learning)
    if (!learning) throw new Error('备份中的学习记录结构损坏，未导入任何数据。')
    parsed.learning = learning
  }
  if ('practice' in value) {
    const practice = parsePractice(value.practice)
    if (!practice) throw new Error('备份中的练习记录结构损坏，未导入任何数据。')
    parsed.practice = practice
  }
  if ('prefs' in value) {
    if (value.prefs !== null && !isRecord(value.prefs)) throw new Error('备份中的偏好结构损坏，未导入任何数据。')
    parsed.prefs = value.prefs as Record<string, unknown> | null
  }
  if ('randomQuiz' in value) {
    try {
      parsed.randomQuiz = await quizBankStore.validateState(value.randomQuiz)
    } catch (error) {
      throw new Error(error instanceof Error ? '备份中的随机题库无效：' + error.message : '备份中的随机题库无效。')
    }
  }
  if ('lab' in value) {
    const lab = parseLab(value.lab)
    if (!lab) throw new Error('备份中的数学实验记录结构损坏，未导入任何数据。')
    parsed.lab = lab
  }
  if ('learningEngine' in value) {
    const engine = parseLearningEngineState(value.learningEngine)
    if (!engine) throw new Error('备份中的学习引擎记录结构损坏，未导入任何数据。')
    parsed.learningEngine = engine
  }
  return parsed
}

function mergeLearning(current: LearningState, imported: LearningState): LearningState {
  const studied = { ...current.studied }
  for (const [cardId, at] of Object.entries(imported.studied)) {
    if (studied[cardId] === undefined || at >= studied[cardId]) studied[cardId] = at
  }
  const recent = [...current.recent, ...imported.recent]
    .sort((a, b) => b.at - a.at)
    .filter((item, index, all) => all.findIndex((candidate) => candidate.sectionId === item.sectionId) === index)
    .slice(0, 8)
  return { studied, recent }
}

function mergePractice(current: PracticeState, imported: PracticeState): PracticeState {
  const attempts = { ...current.attempts }
  for (const [exerciseId, attempt] of Object.entries(imported.attempts)) {
    const previous = attempts[exerciseId]
    if (!previous || attempt.at >= previous.at) attempts[exerciseId] = attempt
  }
  const wrong = { ...current.wrong }
  for (const [exerciseId, item] of Object.entries(imported.wrong)) {
    const previous = wrong[exerciseId]
    if (!previous || item.lastWrongAt >= previous.lastWrongAt) wrong[exerciseId] = item
  }
  const marked = { ...current.marked }
  for (const [exerciseId, item] of Object.entries(imported.marked)) {
    const previous = marked[exerciseId]
    if (!previous || item.at >= previous.at) marked[exerciseId] = item
  }
  return { attempts, wrong, marked }
}

function writePractice(next: PracticeState): void {
  practiceStore.replace(next)
}

function canonicalJson(value: unknown): string {
  return JSON.stringify(value, (_key, item: unknown) => isRecord(item)
    ? Object.fromEntries(Object.keys(item).sort().map(key => [key, item[key]]))
    : item)
}

/** 从内存中的服务状态导出，即使本地存储不可用也能备份本次会话进度。 */
export function buildBackup(): Backup {
  return {
    app: 'calculus-studio',
    version: 1,
    exportedAt: new Date().toISOString(),
    learning: learningStore.get(),
    practice: practiceStore.get(),
    prefs: storage.get('prefs', null),
    randomQuiz: quizBankStore.get(),
    lab: labProgressStore.get(),
    learningEngine: learningEngineStore.get(),
  }
}

export async function importBackup(raw: string, strategy: ImportStrategy = 'merge'): Promise<ImportResult> {
  if (strategy !== 'merge' && strategy !== 'overwrite') throw new Error('未知的导入策略。')
  const imported = await parseBackup(raw)
  const before = buildBackup()
  const previousQuiz = before.randomQuiz
  if (!previousQuiz) throw new Error('当前随机题库状态不可用，未导入任何数据。')

  const learning = strategy === 'overwrite'
    ? imported.learning ?? before.learning
    : imported.learning ? mergeLearning(before.learning, imported.learning) : before.learning
  const practice = strategy === 'overwrite'
    ? imported.practice ?? before.practice
    : imported.practice ? mergePractice(before.practice, imported.practice) : before.practice
  const prefs = imported.prefs === undefined || imported.prefs === null
    ? before.prefs
    : strategy === 'overwrite' || before.prefs === null
      ? imported.prefs
      : isRecord(before.prefs) && isRecord(imported.prefs) ? { ...before.prefs, ...imported.prefs } : imported.prefs

  const previousLab = labProgressStore.get()
  const lab = imported.lab && strategy === 'merge' ? { labs: { ...previousLab.labs } } : imported.lab
  if (lab && imported.lab && strategy === 'merge') {
    for (const [id, record] of Object.entries(imported.lab.labs)) {
      const previous = lab.labs[id]
      if (!previous || record.lastOpenedAt >= previous.lastOpenedAt) lab.labs[id] = record
    }
  }

  const previousEngine = learningEngineStore.get()
  const learningEngine = imported.learningEngine
    ? strategy === 'overwrite'
      ? imported.learningEngine
      : mergeLearningEngineStates(previousEngine, imported.learningEngine)
    : previousEngine

  storage.set('backup.beforeImport', before)
  try {
    learningStore.replace(learning)
    writePractice(practice)
    if (prefs !== null && !storage.set('prefs', prefs)) throw new Error('本地存储写入失败，导入未持久化。')
    if (imported.randomQuiz) {
      if (strategy === 'overwrite') quizBankStore.replaceState(imported.randomQuiz)
      else quizBankStore.mergeState(imported.randomQuiz)
    }
    if (lab) labProgressStore.replace(lab)
    learningEngineStore.replace(learningEngine)
    const persisted: [string, unknown][] = [
      ['learning.dut', learningStore.get()],
      ['practice.v1', practiceStore.get()],
      ['prefs', prefs],
    ]
    if (imported.randomQuiz) persisted.push(['randomQuiz.v1', quizBankStore.persistedState()])
    if (lab) persisted.push([LAB_PROGRESS_KEY, lab])
    persisted.push(['learningEngine.v1', learningEngineStore.get()])
    if (persisted.some(([key, value]) => canonicalJson(storage.get(key, null)) !== canonicalJson(value))) {
      const key = persisted.find(([key, value]) => canonicalJson(storage.get(key, null)) !== canonicalJson(value))![0]
      throw new Error(`本地存储写入失败：${key}，导入未持久化。`)
    }
  } catch (error) {
    learningStore.replace(before.learning)
    writePractice(before.practice)
    storage.set('prefs', before.prefs)
    quizBankStore.replaceState(previousQuiz)
    if (lab) labProgressStore.replace(previousLab)
    learningEngineStore.replace(previousEngine)
    throw error instanceof Error ? error : new Error('导入失败，已恢复导入前状态。')
  }

  const quiz = quizBankStore.get()
  const engine = learningEngineStore.get()
  return {
    strategy,
    learning: { studied: Object.keys(learning.studied).length, recent: learning.recent.length },
    practice: { attempts: Object.keys(practice.attempts).length, wrong: Object.keys(practice.wrong).length, marked: Object.keys(practice.marked).length },
    randomQuiz: {
      attempts: quiz.attempts.length,
      wrong: Object.keys(quiz.wrong).length,
      generated: Object.keys(quiz.generated ?? {}).length,
    },
    prefsImported: imported.prefs !== undefined && imported.prefs !== null,
    labs: Object.keys(labProgressStore.get().labs).length,
    learningEngine: {
      diagnoses: engine.diagnoses.length,
      variants: engine.variants.length,
      guides: Object.keys(engine.guides).length,
    },
  }
}

export function downloadBackup(): void {
  const data = buildBackup()
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  const stamp = new Date().toISOString().slice(0, 10)
  a.href = url
  a.download = `calculus-studio-backup-${stamp}.json`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}
