import { useSyncExternalStore } from 'react'
import { learningStore } from './learning'
import { practiceStore } from './practice'
import { labProgressStore } from './labProgress'
import { quizBankStore } from './quizBank'
import { learningEngineStore } from './learningEngine/store'
import { emptyLearningEngineState } from './learningEngine/persist'
import { storage, validateStorageNamespace } from './storage'
import { readLocalPreferences } from './prefs'
import type { UserPreferences } from '@/types'
import {
  DataRepository,
  createHttpTransport,
  type SyncState,
  type SyncTransport,
} from './cloudSync'
import type { LocalLearningData } from './dataAccess'

const IDLE: SyncState = { status: 'idle', pending: 0, lastSyncedAt: null, message: null }
let repository: DataRepository | null = null
let sessionUserId: string | null = null
let generation = 0
let applying = false
let timer: number | null = null
let prefsListener: ((prefs: UserPreferences) => void) | null = null
let guestSnapshot: LocalLearningData | null = null
const listeners = new Set<() => void>()
const repositorySubscriptions: (() => void)[] = []

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function emptyLocal(): LocalLearningData {
  return {
    learning: { studied: {}, recent: [] },
    practice: { attempts: {}, wrong: {}, marked: {} },
    randomQuiz: { version: 1, attempts: [], wrong: {}, knowledge: {}, drafts: {} },
    lab: { labs: {} },
    learningEngine: emptyLearningEngineState(),
    prefs: {},
  }
}

function readLocal(): LocalLearningData {
  return {
    learning: learningStore.get(),
    practice: practiceStore.get(),
    randomQuiz: quizBankStore.get(),
    lab: labProgressStore.get(),
    learningEngine: learningEngineStore.get(),
    prefs: readLocalPreferences(),
  }
}

function saveLocal(data: LocalLearningData) {
  applying = true
  try {
    learningStore.replace(data.learning)
    practiceStore.replace(data.practice)
    labProgressStore.replace(data.lab)
    quizBankStore.replaceState(data.randomQuiz)
    learningEngineStore.replace(data.learningEngine ?? emptyLearningEngineState())
    const prefs = isRecord(data.prefs) ? data.prefs : {}
    storage.set('prefs', prefs)
    prefsListener?.(prefs as unknown as UserPreferences)
  } finally {
    applying = false
  }
}

function reloadActiveStores() {
  learningStore.reload()
  practiceStore.reload()
  labProgressStore.reload()
  quizBankStore.reload()
  learningEngineStore.reload()
  prefsListener?.(readLocalPreferences() as unknown as UserPreferences)
}

function clearTimer() {
  if (timer !== null) window.clearTimeout(timer)
  timer = null
}

function detachRepository() {
  clearTimer()
  const previous = repository
  repository = null
  generation++
  previous?.stop()
  repositorySubscriptions.splice(0).forEach(unsubscribe => unsubscribe())
}

function abortError(): Error {
  return Object.assign(new Error('账号存储会话已结束'), { name: 'AbortError' })
}

function createRepository(userId: string, token: number): DataRepository {
  const isActive = () => token === generation && sessionUserId === userId && storage.getNamespace() === userId
  const transport = createHttpTransport()
  const guardedTransport: SyncTransport = {
    snapshot: signal => isActive() ? transport.snapshot(signal) : Promise.reject(abortError()),
    batch: (operations, signal) => isActive() ? transport.batch(operations, signal) : Promise.reject(abortError()),
    savePreferences: (payload, baseVersion, signal) => isActive()
      ? transport.savePreferences(payload, baseVersion, signal)
      : Promise.reject(abortError()),
  }
  return new DataRepository(
    `sync.cloud.v1.${userId}`,
    () => isActive() ? readLocal() : emptyLocal(),
    data => { if (isActive()) saveLocal(data) },
    guardedTransport,
    (key, value) => { if (isActive()) storage.set(key, value) },
    <T>(key: string, fallback: T): T => isActive() ? storage.get<T>(key, fallback) : fallback,
  )
}

function changed() {
  if (applying || !sessionUserId || !repository) return
  const target = repository
  target.localChanged()
  clearTimer()
  timer = window.setTimeout(() => {
    timer = null
    if (repository === target && sessionUserId) void target.sync()
  }, 1500)
}

learningStore.subscribe(changed)
practiceStore.subscribe(changed)
labProgressStore.subscribe(changed)
quizBankStore.subscribe(changed)
learningEngineStore.subscribe(changed)

export const dataSync = {
  getState: (): SyncState => repository?.getState() ?? IDLE,
  subscribe: (listener: () => void) => {
    listeners.add(listener)
    const unsubscribe = repository?.subscribe(listener)
    return () => {
      listeners.delete(listener)
      unsubscribe?.()
    }
  },
  startSession(userId: string) {
    const namespace = validateStorageNamespace(userId)
    if (sessionUserId === namespace && storage.getNamespace() === namespace) return

    // 游客数据只留在原键和当前内存中；切换后绝不会成为新账号的同步基线。
    if (sessionUserId) saveLocal(readLocal())
    else guestSnapshot = readLocal()

    detachRepository()
    storage.setNamespace(namespace)
    sessionUserId = namespace
    applying = true
    try {
      reloadActiveStores()
    } finally {
      applying = false
    }

    const token = generation
    repository = createRepository(namespace, token)
    listeners.forEach(listener => repositorySubscriptions.push(repository!.subscribe(listener)))
    listeners.forEach(listener => listener())
    void repository.sync()
  },
  endSession() {
    if (!sessionUserId && storage.getNamespace() === null) return
    if (sessionUserId) saveLocal(readLocal())
    detachRepository()

    storage.setNamespace(null)
    sessionUserId = null
    if (storage.isHealthy()) {
      applying = true
      try {
        reloadActiveStores()
      } finally {
        applying = false
      }
    } else if (guestSnapshot) {
      saveLocal(guestSnapshot)
    }
    guestSnapshot = null
    listeners.forEach(listener => listener())
  },
  sync: (retryUnknown = false) => repository?.sync({ retryUnknown }),
  migrateBackup: (raw: string) => {
    if (!repository) throw new Error('账号会话尚未建立，未导入任何数据。')
    return repository.migrateBackup(raw)
  },
  preferencesChanged() {
    changed()
  },
  setPreferencesListener(listener: (prefs: UserPreferences) => void) {
    prefsListener = listener
    return () => {
      if (prefsListener === listener) prefsListener = null
    }
  },
}

if (typeof window !== 'undefined') {
  window.addEventListener('online', () => { if (sessionUserId) void dataSync.sync() })
}

export function useSyncState(): SyncState {
  return useSyncExternalStore(dataSync.subscribe, dataSync.getState, dataSync.getState)
}
