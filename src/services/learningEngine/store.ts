/**
 * 学习引擎本地记录存储。
 *
 * 存放在现有命名空间存储（游客空间或账号空间）里，与练习记录、随机题库记录同源，
 * 因此云端同步的既有协议不会被破坏；新增字段全部可选，读取旧数据时按空集合处理。
 */

import { useSyncExternalStore } from 'react'
import { storage } from '@/services/storage'
import {
  emptyLearningEngineState,
  parseLearningEngineState,
  type DiagnosisAnswerRecord,
  type DiagnosisSession,
  type GuideProgress,
  type LearningEngineState,
  type VariantRecord,
} from './persist'

export type { DiagnosisAnswerRecord, DiagnosisSession, GuideProgress, LearningEngineState, VariantRecord }

const KEY = 'learningEngine.v1'
const EMPTY: LearningEngineState = emptyLearningEngineState()

function parseState(value: unknown): LearningEngineState | null {
  return parseLearningEngineState(value)
}

function readState(): LearningEngineState {
  return storage.getValidated<LearningEngineState>(KEY, {
    fallback: EMPTY,
    validate: parseState,
    quarantine: 'corrupt',
  })
}

let state = readState()
const listeners = new Set<() => void>()

function notify() {
  listeners.forEach((listener) => listener())
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key !== null && event.key !== storage.getStorageKey(KEY)) return
    state = readState()
    notify()
  })
}

function commit(next: LearningEngineState) {
  state = next
  storage.set(KEY, state)
  notify()
}

function newId(prefix: string): string {
  const random = Math.random().toString(36).slice(2, 8)
  return `${prefix}-${Date.now().toString(36)}-${random}`
}

export const learningEngineStore = {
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
  replace(next: LearningEngineState) {
    const parsed = parseState(next)
    if (!parsed) throw new Error('学习引擎记录格式无效')
    commit(parsed)
  },

  saveDiagnosis(session: DiagnosisSession) {
    const others = state.diagnoses.filter((item) => item.id !== session.id)
    commit({ ...state, diagnoses: [session, ...others].slice(0, 50) })
  },

  removeDiagnosis(sessionId: string) {
    commit({ ...state, diagnoses: state.diagnoses.filter((item) => item.id !== sessionId) })
  },

  recordVariant(record: Omit<VariantRecord, 'id'> & { id?: string }) {
    const item: VariantRecord = { ...record, id: record.id ?? newId('variant') }
    commit({ ...state, variants: [item, ...state.variants].slice(0, 200) })
  },

  saveGuide(progress: GuideProgress) {
    commit({ ...state, guides: { ...state.guides, [progress.exerciseId]: progress } })
  },

  reset() {
    commit({ version: 1, diagnoses: [], variants: [], guides: {} })
  },
}

export function useLearningEngine(): LearningEngineState {
  return useSyncExternalStore(learningEngineStore.subscribe, learningEngineStore.get, learningEngineStore.get)
}

/** 诊断 / 变式产生的作答证据，可直接喂给统一计算服务。 */
export function engineEvidence(state: LearningEngineState) {
  const evidence = []
  for (const session of state.diagnoses) {
    for (const answer of session.answers) {
      if (!answer.knowledgePointId) continue
      evidence.push({
        questionId: `diagnosis:${session.id}:${answer.questionId}`,
        knowledgePointId: answer.knowledgePointId,
        correct: answer.correct,
        independent: answer.independent,
        at: answer.at,
        kind: answer.kind,
        origin: 'diagnosis' as const,
      })
    }
  }
  for (const record of state.variants) {
    if (!record.knowledgePointId) continue
    evidence.push({
      questionId: `variant:${record.id}`,
      knowledgePointId: record.knowledgePointId,
      correct: record.correct,
      independent: true,
      at: record.at,
      kind: 'choice' as const,
      origin: 'variant' as const,
    })
  }
  return evidence
}
