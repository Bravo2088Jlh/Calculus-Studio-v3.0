import { useSyncExternalStore } from 'react'
import { storage } from './storage'
import type { LabParamState } from '@/lab/engine/types'

/**
 * 实验进度与学习记录（本地）。
 * 这是商业化与学习数据接口的落点：将来接云端账号时只需替换 storage 读写，
 * 实验页面与数学内核都不必改动。
 */

export interface LabRecord {
  labId: string
  /** 最近一次使用的函数/预置与参数，用于恢复现场 */
  lastState?: LabParamState
  openedCount: number
  lastOpenedAt: number
  verifyTotal: number
  verifyCorrect: number
  /** 完成过验证层（至少答对一次） */
  completed: boolean
}

export interface LabProgressState {
  labs: Record<string, LabRecord>
}

export const LAB_PROGRESS_KEY = 'lab.progress.v1'
const EMPTY: LabProgressState = { labs: {} }

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function finiteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

function parseLabProgressState(value: unknown): LabProgressState | null {
  if (!isRecord(value) || !isRecord(value.labs)) return null
  for (const [id, record] of Object.entries(value.labs)) {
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
  return value as unknown as LabProgressState
}

function readState(): LabProgressState {
  return storage.getValidated<LabProgressState>(LAB_PROGRESS_KEY, {
    fallback: EMPTY,
    validate: parseLabProgressState,
    quarantine: 'corrupt',
  })
}

let state = readState()
const listeners = new Set<() => void>()

function notify() {
  listeners.forEach((listener) => listener())
}

function commit(next: LabProgressState) {
  state = next
  storage.set(LAB_PROGRESS_KEY, state)
  notify()
}

function patch(labId: string, fn: (prev: LabRecord) => LabRecord) {
  const prev = state.labs[labId] ?? { labId, openedCount: 0, lastOpenedAt: 0, verifyTotal: 0, verifyCorrect: 0, completed: false }
  commit({ ...state, labs: { ...state.labs, [labId]: fn(prev) } })
}

export const labProgressStore = {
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
  replace(next: LabProgressState) {
    const parsed = parseLabProgressState(next)
    if (!parsed) throw new Error('实验进度格式无效')
    commit(parsed)
  },

  open(labId: string, st: LabParamState) {
    patch(labId, (p) => ({ ...p, lastState: st, lastOpenedAt: Date.now(), openedCount: p.openedCount + 1 }))
  },

  saveState(labId: string, st: LabParamState) {
    patch(labId, (p) => ({ ...p, lastState: st, lastOpenedAt: Date.now() }))
  },

  recordVerify(labId: string, correct: boolean) {
    patch(labId, (p) => ({
      ...p,
      verifyTotal: p.verifyTotal + 1,
      verifyCorrect: p.verifyCorrect + (correct ? 1 : 0),
      completed: p.completed || correct,
      lastOpenedAt: Date.now(),
    }))
  },

  reset() {
    commit({ labs: {} })
  },
}

export function useLabProgress(): LabProgressState {
  return useSyncExternalStore(labProgressStore.subscribe, labProgressStore.get)
}

export function labRecord(s: LabProgressState, labId: string): LabRecord | undefined {
  return s.labs[labId]
}

export function labProgressSummary(s: LabProgressState) {
  const records = Object.values(s.labs)
  return {
    opened: records.length,
    completed: records.filter((r) => r.completed).length,
    verifications: records.reduce((sum, r) => sum + r.verifyTotal, 0),
  }
}
