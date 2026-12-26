import {
  acknowledge, canonicalJson, localOperations, mergeSnapshot, operationKey,
  type CloudState, type Dataset, type JsonRecord, type LocalLearningData,
  type LocalOperation, type OutboxItem, type Snapshot, type SyncRecord,
} from './dataAccess'

export interface SyncTransport {
  snapshot(signal: AbortSignal): Promise<Snapshot>
  batch(operations: LocalOperation[], signal: AbortSignal): Promise<BatchResponse>
  savePreferences(payload: JsonRecord, baseVersion: number | undefined, signal: AbortSignal): Promise<{ payload: JsonRecord; version: number; updatedAt: string }>
}

export interface BatchResponse {
  results: { clientId: string; dataset: Dataset; status: 'applied' | 'conflict'; record?: SyncRecord }[]
}

export interface SyncState {
  status: 'offline' | 'idle' | 'syncing' | 'conflict' | 'error'
  pending: number
  lastSyncedAt: string | null
  message: string | null
}

const EMPTY: CloudState = { versions: {}, outbox: [], preferences: null }

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function emptySnapshot(): Snapshot {
  return { schemaVersion: 1, datasets: { learning: [], practice: [], wrong: [], lab: [] }, preferences: null }
}

export class DataRepository {
  private cloud: CloudState = EMPTY
  private baseline = new Map<string, LocalOperation>()
  private baselinePrefs: JsonRecord = {}
  private controller: AbortController | null = null
  private running = false
  private stopped = false
  private queued = false
  private listeners = new Set<(state: SyncState) => void>()
  private state: SyncState = { status: 'idle', pending: 0, lastSyncedAt: null, message: null }

  constructor(
    private readonly key: string,
    private readonly load: () => LocalLearningData,
    private readonly save: (data: LocalLearningData) => void,
    private readonly transport: SyncTransport,
    private readonly persist: (key: string, value: unknown) => void,
    private readonly read: <T>(key: string, fallback: T) => T,
    private readonly now: () => number = Date.now,
  ) {
    const stored = read<CloudState>(key, EMPTY)
    if (isRecord(stored) && isRecord(stored.versions) && Array.isArray(stored.outbox)) {
      this.cloud = { versions: stored.versions, outbox: stored.outbox as OutboxItem[], preferences: null }
    }
    this.baseline = new Map(localOperations(this.load(), {}).map(op => [operationKey(op), op]))
    this.baselinePrefs = this.load().prefs
    const pending = this.cloud.outbox.length
    if (pending) this.state = { ...this.state, pending, status: 'error', message: '部分记录尚未同步，请重试或导出备份。' }
  }

  subscribe = (listener: (state: SyncState) => void): (() => void) => {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  getState = (): SyncState => this.state

  private update(patch: Partial<SyncState>) {
    this.state = { ...this.state, ...patch }
    this.listeners.forEach(listener => listener(this.state))
  }

  private commitCloud(next: CloudState) {
    if (this.stopped) return
    this.cloud = next
    this.persist(this.key, next)
    this.update({ pending: next.outbox.length })
  }

  private queueLocal() {
    const current = new Map(localOperations(this.load(), this.cloud.versions).map(op => [operationKey(op), op]))
    const outbox = this.cloud.outbox.filter(item => item.state !== 'pending' ||
      current.has(operationKey(item.operation)) || this.baseline.has(operationKey(item.operation)))
    for (const key of this.baseline.keys()) {
      if (!current.has(key) && !outbox.some(item => operationKey(item.operation) === key)) {
        const previous = this.baseline.get(key)!
        outbox.push({ state: 'pending', operation: {
          ...previous, payload: {}, deleted: true, idempotencyKey: `cs3:${key}:delete:${this.now()}`,
          clientUpdatedAt: new Date(this.now()).toISOString(),
        } })
      }
    }
    for (const [key, op] of current) {
      const pending = outbox.find(item => item.state === 'pending' && operationKey(item.operation) === key)
      const previous = this.baseline.get(key)
      const changed = !previous || canonicalJson(previous.payload) !== canonicalJson(op.payload) || previous.deleted !== op.deleted
      if (changed && !pending) outbox.push({ state: 'pending', operation: op })
      else if (changed && pending && canonicalJson(pending.operation.payload) !== canonicalJson(op.payload)) {
        pending.operation = { ...op, idempotencyKey: `cs3:${key}:${this.now()}` }
      }
      if (pending?.operation.deleted && !op.deleted) {
        pending.operation = { ...op, idempotencyKey: `cs3:${key}:restore:${this.now()}` }
      }
    }
    this.baseline = current
    this.commitCloud({ ...this.cloud, outbox })
  }

  localChanged() {
    if (this.running) {
      this.queued = true
      return
    }
    this.queueLocal()
  }

  private async apiFetch(path: string, init: RequestInit, signal: AbortSignal): Promise<unknown> {
    const response = await fetch(path, { ...init, credentials: 'same-origin', signal })
    if (!response.ok) {
      const body = await response.json().catch(() => null) as { error?: string } | null
      if (response.status === 401 && typeof window !== 'undefined') window.dispatchEvent(new Event('cs3:auth-expired'))
      throw Object.assign(new Error(body?.error ?? `http_${response.status}`), { status: response.status })
    }
    return response.json()
  }

  async sync({ retryUnknown = false }: { retryUnknown?: boolean } = {}) {
    if (this.stopped) return
    if (this.running) {
      this.queued = true
      return
    }
    this.running = true
    this.controller = new AbortController()
    this.update({ status: 'syncing', message: null })
    let prefsUnsynced = false
    try {
      if (retryUnknown) this.commitCloud({ ...this.cloud, outbox: this.cloud.outbox.map(item =>
        item.state === 'unknown' ? { ...item, state: 'pending' } : item) })
      const snapshot = await this.transport.snapshot(this.controller.signal)
      if (this.stopped) return
      const localPrefs = this.load().prefs
      const prefsChanged = canonicalJson(localPrefs) !== canonicalJson(this.baselinePrefs)
      const basePrefsVersion = snapshot.preferences?.version
      if (prefsChanged) snapshot.preferences = { payload: localPrefs, version: (snapshot.preferences?.version ?? 0) + 1, updatedAt: new Date().toISOString() }
      const merged = mergeSnapshot(this.load(), snapshot, this.cloud)
      this.save(merged.data)
      const pendingOutbox = merged.pending.map(operation => ({ operation, state: 'pending' as const }))
      this.commitCloud({ ...this.cloud, outbox: [...pendingOutbox, ...this.cloud.outbox.filter(item => item.state === 'unknown'), ...merged.conflicts], versions: merged.versions, preferences: snapshot.preferences })
      this.baseline = new Map(localOperations(this.load(), merged.versions).map(op => [operationKey(op), op]))
      this.baselinePrefs = this.load().prefs
      if (merged.conflicts.length) this.update({ status: 'conflict', message: '部分记录存在版本冲突，已保留本地副本。' })

      if (prefsChanged) {
        try {
          const saved = await this.transport.savePreferences(localPrefs, basePrefsVersion, this.controller.signal)
          this.commitCloud({ ...this.cloud, preferences: saved })
        } catch (error) {
          prefsUnsynced = true
          this.update({ status: 'error', message: (error as Error & { status?: number }).status === 409 ? '偏好设置存在版本冲突。' : '偏好设置尚未同步。' })
        }
      }

      for (let offset = 0; offset < merged.pending.length; offset += 100) {
        const batch = merged.pending.slice(offset, offset + 100)
        let response: BatchResponse
        try {
          response = await this.transport.batch(batch, this.controller.signal) as BatchResponse
          if (this.stopped) return
        } catch (error) {
          const keys = new Set(batch.map(operationKey))
          this.commitCloud({ ...this.cloud, outbox: this.cloud.outbox.map(item =>
            keys.has(operationKey(item.operation)) ? { ...item, state: 'unknown', error: 'sync_unconfirmed' } : item) })
          this.update({ status: 'error', message: '云端写入结果未确认，本地进度已保留。' })
          continue
        }
        for (const result of response.results) {
          const key = operationKey(result)
          if (result.status === 'applied' && result.record) {
            this.cloud = acknowledge(this.cloud, { ...result, record: result.record })
          } else if (result.status === 'conflict') {
            this.cloud = { ...this.cloud, outbox: this.cloud.outbox.map(item =>
              operationKey(item.operation) === key ? { ...item, state: 'conflict' } : item) }
          }
        }
        this.commitCloud(this.cloud)
      }
      const latest = await this.transport.snapshot(this.controller.signal)
      if (this.stopped) return
      const finalMerge = mergeSnapshot(this.load(), latest, this.cloud)
      if (prefsUnsynced) finalMerge.data.prefs = this.load().prefs
      this.save(finalMerge.data)
      const newlyQueued = finalMerge.pending.map(operation => ({ operation, state: 'pending' as const }))
      this.commitCloud({ ...this.cloud, versions: finalMerge.versions, outbox: [
        ...newlyQueued,
        ...this.cloud.outbox.filter(item => item.state === 'unknown'), ...finalMerge.conflicts,
      ], preferences: latest.preferences })
      const baseline = new Map(localOperations(this.load(), finalMerge.versions).map(op => [operationKey(op), op]))
      const unsynced = new Set([
        ...newlyQueued.map(item => operationKey(item.operation)),
        ...this.cloud.outbox.filter(item => item.state === 'unknown' || item.state === 'conflict')
          .map(item => operationKey(item.operation)),
      ])
      for (const key of unsynced) baseline.delete(key)
      this.baseline = baseline
      if (!prefsUnsynced) this.baselinePrefs = this.load().prefs
      if (this.state.status !== 'conflict' && this.state.status !== 'error') {
        const unresolved = this.cloud.outbox.length
        this.update(unresolved
          ? { status: 'error', message: '部分记录尚未同步，请重试或导出备份。' }
          : { status: 'idle', lastSyncedAt: new Date().toISOString() })
      }
    } catch (error) {
      if ((error as Error).name !== 'AbortError') {
        this.update({ status: navigator.onLine === false ? 'offline' : 'error', message: '云端暂不可用，继续使用本地学习数据。' })
      }
    } finally {
      this.running = false
      this.controller = null
      if (this.queued) {
        this.queued = false
        void this.sync()
      }
    }
  }

  stop() {
    this.stopped = true
    this.controller?.abort()
  }

  async migrateBackup(raw: string): Promise<void> {
    const { parseBackup } = await import('./backup')
    const backup = await parseBackup(raw)
    const source: LocalLearningData = {
      learning: backup.learning ?? { studied: {}, recent: [] },
      practice: backup.practice ?? { attempts: {}, wrong: {}, marked: {} },
      randomQuiz: backup.randomQuiz ?? { version: 1, attempts: [], wrong: {}, knowledge: {}, drafts: {} },
      lab: backup.lab ?? { labs: {} },
      learningEngine: backup.learningEngine,
      prefs: backup.prefs && typeof backup.prefs === 'object' && !Array.isArray(backup.prefs) ? backup.prefs : {},
    }
    const now = new Date().toISOString()
    const datasets: Snapshot['datasets'] = { learning: [], practice: [], wrong: [], lab: [] }
    for (const op of localOperations(source, {})) {
      datasets[op.dataset].push({
        ...op, id: '', version: 0,
      })
    }
    const response = await fetch('/functions/v1/app/api/migrations/import', {
      method: 'POST', credentials: 'same-origin',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ mode: 'merge', snapshot: {
        schemaVersion: 1, generatedAt: now, datasets,
        preferences: Object.keys(source.prefs).length ? { payload: source.prefs } : null,
      } }),
    })
    if (!response.ok) throw new Error(response.status === 400 ? 'invalid_backup' : 'migration_failed')
  }

  async request<T>(path: string, init?: RequestInit): Promise<T> {
    return await this.apiFetch(path, init ?? {}, new AbortController().signal) as T
  }
}

export function createHttpTransport(): SyncTransport {
  const send = async (method: 'POST' | 'PUT', path: string, body: unknown, signal: AbortSignal) => {
    const response = await fetch(path, {
      method, credentials: 'same-origin', signal,
      headers: { 'content-type': 'application/json' }, body: JSON.stringify(body),
    })
    if (!response.ok) {
      const payload = await response.json().catch(() => null) as { error?: string } | null
      throw Object.assign(new Error(payload?.error ?? `http_${response.status}`), { status: response.status })
    }
    return await response.json()
  }
  return {
    snapshot: async signal => {
      const response = await fetch('/functions/v1/app/api/sync/snapshot', { credentials: 'same-origin', signal })
      if (!response.ok) throw new Error(`snapshot_${response.status}`)
      return await response.json() as Snapshot
    },
    batch: (operations, signal) => send('POST', '/functions/v1/app/api/sync/batch', { operations }, signal),
    savePreferences: (payload, baseVersion, signal) => send('PUT', '/functions/v1/app/api/preferences', { payload, baseVersion }, signal),
  };
}

export { emptySnapshot }
