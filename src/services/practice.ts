import { useSyncExternalStore } from 'react'
import { storage } from './storage'
import type { Exercise, ExerciseDifficulty, ExerciseKind } from '@/data/exercises/types'

export interface AttemptRecord {
  exerciseId: string
  universityId: string
  sectionId: string
  difficulty: ExerciseDifficulty
  kind: ExerciseKind
  /** 最近一次作答是否正确；首次正确率以 firstCorrect 为准 */
  correct: boolean
  userAnswer: string
  at: number
  /** 累计作答次数（含重复练习）；旧档案缺省时按 1 次处理 */
  count?: number
  /** 第一次作答是否正确（旧档案缺省时只能用最近一次近似） */
  firstCorrect?: boolean
  /** 首次答对之后的重复作答次数 */
  repeatCount?: number
  /** 重复作答中答对的次数 */
  repeatCorrect?: number
}

export interface WrongItem {
  exerciseId: string
  universityId: string
  sectionId: string
  difficulty: ExerciseDifficulty
  kind: ExerciseKind
  wrongCount: number
  reviewCount: number
  lastWrongAt: number
  lastUserAnswer: string
  mastered: boolean
  masteredAt?: number
  /** 手动收藏（解答题 / 证明题点「加入错题本」），区别于答错自动收录 */
  manual?: boolean
  guidedMistake?: { step: string; answer: string }
}

export interface MarkedItem {
  exerciseId: string
  universityId: string
  sectionId: string
  difficulty: ExerciseDifficulty
  kind: ExerciseKind
  at: number
}

export interface PracticeState {
  attempts: Record<string, AttemptRecord>
  wrong: Record<string, WrongItem>
  /** 手动标记的好题（答对 / 完成后收藏），与答错自动收录的错题分开存放 */
  marked: Record<string, MarkedItem>
}

const KEY = 'practice.v1'
const EMPTY: PracticeState = { attempts: {}, wrong: {}, marked: {} }

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function finiteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
}

function validIdentity(value: Record<string, unknown>, exerciseId: string): boolean {
  return value.exerciseId === exerciseId && typeof value.universityId === 'string' &&
    typeof value.sectionId === 'string' &&
    ['basic', 'intermediate', 'advanced', 'exam'].includes(String(value.difficulty)) &&
    ['choice', 'blank', 'solution', 'proof'].includes(String(value.kind))
}

/** 同步、防御性地校验账号缓存；旧档案缺少 marked 时按空集合读取。 */
function parsePracticeState(value: unknown): PracticeState | null {
  if (!isRecord(value)) return null
  const rawAttempts = value.attempts ?? {}
  const rawWrong = value.wrong ?? {}
  const rawMarked = value.marked ?? {}
  if (!isRecord(rawAttempts) || !isRecord(rawWrong) || !isRecord(rawMarked)) return null

  const attempts: [string, AttemptRecord][] = []
  for (const [exerciseId, raw] of Object.entries(rawAttempts)) {
    if (!exerciseId || !isRecord(raw) || !validIdentity(raw, exerciseId) ||
      typeof raw.correct !== 'boolean' || typeof raw.userAnswer !== 'string' || !finiteNumber(raw.at)) return null
    if (raw.count !== undefined && !(finiteNumber(raw.count) && Number.isSafeInteger(raw.count) && raw.count >= 1)) return null
    if (raw.repeatCount !== undefined && !(finiteNumber(raw.repeatCount) && Number.isSafeInteger(raw.repeatCount))) return null
    if (raw.repeatCorrect !== undefined && !(finiteNumber(raw.repeatCorrect) && Number.isSafeInteger(raw.repeatCorrect))) return null
    if (raw.firstCorrect !== undefined && typeof raw.firstCorrect !== 'boolean') return null
    attempts.push([exerciseId, raw as unknown as AttemptRecord])
  }

  const wrong: [string, WrongItem][] = []
  for (const [exerciseId, raw] of Object.entries(rawWrong)) {
    if (!exerciseId || !isRecord(raw) || !validIdentity(raw, exerciseId) ||
      ![raw.wrongCount, raw.reviewCount].every(item => finiteNumber(item) && Number.isSafeInteger(item)) ||
      !finiteNumber(raw.lastWrongAt) || typeof raw.lastUserAnswer !== 'string' || typeof raw.mastered !== 'boolean') return null
    if (raw.masteredAt !== undefined && !finiteNumber(raw.masteredAt)) return null
    if (raw.manual !== undefined && typeof raw.manual !== 'boolean') return null
    if (raw.guidedMistake !== undefined && (!isRecord(raw.guidedMistake) ||
      typeof raw.guidedMistake.step !== 'string' || typeof raw.guidedMistake.answer !== 'string')) return null
    wrong.push([exerciseId, raw as unknown as WrongItem])
  }

  const marked: [string, MarkedItem][] = []
  for (const [exerciseId, raw] of Object.entries(rawMarked)) {
    if (!exerciseId || !isRecord(raw) || !validIdentity(raw, exerciseId) || !finiteNumber(raw.at)) return null
    marked.push([exerciseId, raw as unknown as MarkedItem])
  }
  return { attempts: Object.fromEntries(attempts), wrong: Object.fromEntries(wrong), marked: Object.fromEntries(marked) }
}

function readState(): PracticeState {
  return storage.getValidated<PracticeState>(KEY, {
    fallback: EMPTY,
    validate: parsePracticeState,
    quarantine: 'corrupt',
  })
}

let state = readState()
const listeners = new Set<() => void>()

function notify() {
  listeners.forEach((listener) => listener())
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', event => {
    if (event.key !== null && event.key !== storage.getStorageKey(KEY)) return
    state = readState()
    notify()
  })
}

function commit(next: PracticeState) {
  state = next
  storage.set(KEY, state)
  notify()
}

export const practiceStore = {
  subscribe(fn: () => void) {
    listeners.add(fn)
    return () => {
      listeners.delete(fn)
    }
  },
  get: () => state,
  reload() {
    state = readState()
    notify()
  },
  replace(next: PracticeState) {
    const parsed = parsePracticeState(next)
    if (!parsed) throw new Error('练习记录格式无效')
    commit(parsed)
  },

  recordGuidedMistake(ex: Exercise, universityId: string, step: string, answer: string) {
    const prev = state.wrong[ex.id]
    const item: WrongItem = {
      exerciseId: ex.id, universityId, sectionId: ex.sectionId, difficulty: ex.difficulty, kind: ex.kind,
      wrongCount: (prev?.wrongCount ?? 0) + 1, reviewCount: prev?.reviewCount ?? 0,
      lastWrongAt: Date.now(), lastUserAnswer: prev?.lastUserAnswer ?? '', mastered: false,
      guidedMistake: { step, answer },
    }
    commit({ ...state, wrong: { ...state.wrong, [ex.id]: item } })
  },

  recordAttempt(ex: Exercise, universityId: string, userAnswer: string, correct: boolean) {
    const now = Date.now()
    const prev = state.attempts[ex.id]
    const attempts = {
      ...state.attempts,
      [ex.id]: {
        exerciseId: ex.id,
        universityId,
        sectionId: ex.sectionId,
        difficulty: ex.difficulty,
        kind: ex.kind,
        correct,
        userAnswer,
        at: now,
        count: (prev?.count ?? (prev ? 1 : 0)) + 1,
        firstCorrect: prev ? prev.firstCorrect ?? prev.correct : correct,
        repeatCount: (prev?.repeatCount ?? 0) + (prev ? 1 : 0),
        repeatCorrect: (prev?.repeatCorrect ?? 0) + (prev && correct ? 1 : 0),
      } satisfies AttemptRecord,
    }
    const wrong = { ...state.wrong }
    if (ex.kind !== 'proof' && ex.kind !== 'solution') {
      const prev = wrong[ex.id]
      if (!correct) {
        wrong[ex.id] = {
          exerciseId: ex.id,
          universityId,
          sectionId: ex.sectionId,
          difficulty: ex.difficulty,
          kind: ex.kind,
          wrongCount: (prev?.wrongCount ?? 0) + 1,
          reviewCount: prev?.reviewCount ?? 0,
          lastWrongAt: now,
          lastUserAnswer: userAnswer,
          mastered: false,
        }
      } else if (prev) {
        wrong[ex.id] = { ...prev, reviewCount: prev.reviewCount + 1 }
      }
    }
    commit({ attempts, wrong, marked: state.marked })
  },

  /** 手动把解答题 / 证明题收入错题本（不参与自动判分与正确率统计） */
  addToWrong(ex: Exercise, universityId: string) {
    const now = Date.now()
    const prev = state.wrong[ex.id]
    commit({
      ...state,
      wrong: {
        ...state.wrong,
        [ex.id]: {
          exerciseId: ex.id,
          universityId,
          sectionId: ex.sectionId,
          difficulty: ex.difficulty,
          kind: ex.kind,
          wrongCount: prev?.wrongCount ?? 0,
          reviewCount: prev?.reviewCount ?? 0,
          lastWrongAt: now,
          lastUserAnswer: prev?.lastUserAnswer ?? '',
          mastered: false,
          manual: true,
        },
      },
    })
  },

  setMastered(exerciseId: string, mastered: boolean) {
    const item = state.wrong[exerciseId]
    if (!item) return
    commit({
      ...state,
      wrong: {
        ...state.wrong,
        [exerciseId]: { ...item, mastered, masteredAt: mastered ? Date.now() : undefined },
      },
    })
  },

  removeWrong(exerciseId: string) {
    if (!state.wrong[exerciseId]) return
    const wrong = { ...state.wrong }
    delete wrong[exerciseId]
    commit({ ...state, wrong })
  },

  /** 标记好题：答对或自主完成后手动收藏，独立于错题本 */
  markExercise(ex: Exercise, universityId: string) {
    if (state.marked[ex.id]) return
    commit({
      ...state,
      marked: {
        ...state.marked,
        [ex.id]: {
          exerciseId: ex.id,
          universityId,
          sectionId: ex.sectionId,
          difficulty: ex.difficulty,
          kind: ex.kind,
          at: Date.now(),
        },
      },
    })
  },

  unmarkExercise(exerciseId: string) {
    if (!state.marked[exerciseId]) return
    const marked = { ...state.marked }
    delete marked[exerciseId]
    commit({ ...state, marked })
  },

  reset() {
    commit({ attempts: {}, wrong: {}, marked: {} })
  },
}

export function usePractice(): PracticeState {
  return useSyncExternalStore(practiceStore.subscribe, practiceStore.get)
}

export function wrongItems(s: PracticeState): WrongItem[] {
  return Object.values(s.wrong).sort((a, b) => b.lastWrongAt - a.lastWrongAt)
}

export function markedItems(s: PracticeState): MarkedItem[] {
  return Object.values(s.marked).sort((a, b) => b.at - a.at)
}

export function practiceStats(s: PracticeState) {
  const attempts = Object.values(s.attempts)
  const objective = attempts.filter((a) => a.kind !== 'proof' && a.kind !== 'solution')
  // 旧档案只有末次作答：次数按 1 计，首次正确性只能用末次近似
  const countOf = (a: AttemptRecord) => Math.max(1, a.count ?? 1)
  const firstCorrectOf = (a: AttemptRecord) => a.firstCorrect ?? a.correct
  const attemptTotal = objective.reduce((n, a) => n + countOf(a), 0)
  const firstCorrect = objective.filter(firstCorrectOf).length
  const repeatTotal = objective.reduce((n, a) => n + (a.repeatCount ?? 0), 0)
  const repeatCorrect = objective.reduce((n, a) => n + (a.repeatCorrect ?? 0), 0)
  const wrong = Object.values(s.wrong)
  return {
    /** 已完成题数：有作答记录的客观题，不同题目计一次 */
    answered: objective.length,
    completedCount: objective.length,
    /** 首次作答即正确的题数 */
    correct: firstCorrect,
    firstCorrect,
    firstAccuracy: objective.length ? Math.round((firstCorrect / objective.length) * 100) : 0,
    /** 兼容旧字段名，口径与首次正确率一致 */
    accuracy: objective.length ? Math.round((firstCorrect / objective.length) * 100) : 0,
    /** 累计作答次数（含重复练习） */
    attemptTotal,
    /** 首次之后的重复作答次数与其中答对的次数 */
    repeatTotal,
    repeatCorrect,
    repeatAccuracy: repeatTotal ? Math.round((repeatCorrect / repeatTotal) * 100) : null,
    /** 主观自评完成（解答 / 证明）的题数，不计入客观正确率 */
    selfReportedTotal: attempts.length - objective.length,
    wrongPending: wrong.filter((w) => !w.mastered).length,
    wrongMastered: wrong.filter((w) => w.mastered).length,
    wrongTotal: wrong.length,
    markedTotal: Object.keys(s.marked).length,
  }
}

export function sectionPractice(s: PracticeState, exercises: Exercise[]) {
  const gradable = exercises.filter((e) => e.kind !== 'proof' && e.kind !== 'solution')
  let answered = 0
  let correct = 0
  let attemptTotal = 0
  let repeatTotal = 0
  let repeatCorrect = 0
  for (const e of gradable) {
    const a = s.attempts[e.id]
    if (a) {
      answered++
      if (a.firstCorrect ?? a.correct) correct++
      attemptTotal += Math.max(1, a.count ?? 1)
      repeatTotal += a.repeatCount ?? 0
      repeatCorrect += a.repeatCorrect ?? 0
    }
  }
  return {
    total: gradable.length,
    answered,
    /** 首次作答即正确的题数 */
    correct,
    accuracy: answered ? Math.round((correct / answered) * 100) : 0,
    attemptTotal,
    repeatTotal,
    repeatAccuracy: repeatTotal ? Math.round((repeatCorrect / repeatTotal) * 100) : null,
  }
}
