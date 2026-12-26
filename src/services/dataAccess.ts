import type { LearningState } from './learning'
import type { PracticeState } from './practice'
import type { QuizBankState } from '@/quiz/types'
import type { LabProgressState } from './labProgress'
import {
  LEARNING_ENGINE_SYNC_SOURCE,
  engineSyncRecords,
  learningEngineStateFromRecords,
  type LearningEngineState,
} from './learningEngine/persist'

export type Dataset = 'learning' | 'practice' | 'wrong' | 'lab'
export type JsonRecord = Record<string, unknown>

export interface LocalLearningData {
  learning: LearningState
  practice: PracticeState
  randomQuiz: QuizBankState
  lab: LabProgressState
  /** 学习引擎记录（诊断 / 变式 / 引导进度）。旧数据没有这一段时按空集合处理。 */
  learningEngine?: LearningEngineState
  prefs: JsonRecord
}

export interface SyncRecord {
  id: string
  clientId: string
  version: number
  deleted: boolean
  clientUpdatedAt: string
  payload: JsonRecord
  [key: string]: unknown
}

export interface Snapshot {
  schemaVersion: 1
  datasets: Record<Dataset, SyncRecord[]>
  preferences: { payload: JsonRecord; version: number; updatedAt: string } | null
}

export interface LocalOperation {
  dataset: Dataset
  clientId: string
  idempotencyKey: string
  baseVersion: number
  recordId?: string
  clientUpdatedAt: string
  deleted: boolean
  payload: JsonRecord
  [key: string]: unknown
}

export interface OutboxItem {
  operation: LocalOperation
  state: 'pending' | 'unknown' | 'conflict'
  error?: string
}

export interface CloudState {
  versions: Record<string, number>
  outbox: OutboxItem[]
  preferences?: { payload: JsonRecord; version: number; updatedAt: string } | null
}

export function canonicalJson(value: unknown): string {
  return JSON.stringify(value, (_key, item) => {
    if (Array.isArray(item)) return item.map(entry => typeof entry === 'object' && entry !== null
      ? JSON.parse(canonicalJson(entry)) : entry)
    if (typeof item === 'object' && item !== null) {
      return Object.fromEntries(Object.keys(item).sort().map(key => [key, (item as JsonRecord)[key]]))
    }
    return item
  })
}

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function iso(value: unknown): string {
  const date = typeof value === 'number' ? value : Date.parse(String(value))
  return new Date(Number.isFinite(date) ? date : 0).toISOString()
}

export function recordKey(dataset: Dataset, clientId: string): string {
  return `${dataset}:${clientId}`
}

export function operationKey(operation: Pick<LocalOperation, 'dataset' | 'clientId'>): string {
  return recordKey(operation.dataset, operation.clientId)
}

function operation(dataset: Dataset, clientId: string, fields: JsonRecord, baseVersion: number, recordId?: string): LocalOperation {
  return {
    ...fields,
    dataset, clientId, baseVersion, recordId, deleted: fields.deleted === true,
    payload: fields.payload as JsonRecord,
    idempotencyKey: `cs3:${dataset}:${clientId}`,
    clientUpdatedAt: iso(fields.clientUpdatedAt ?? (isRecord(fields.payload) ? fields.payload.updatedAt ?? fields.payload.at : undefined)),
  }
}

export function localOperations(source: LocalLearningData, versions: Record<string, number>): LocalOperation[] {
  const operations: LocalOperation[] = []
  const add = (dataset: Dataset, clientId: string, payload: JsonRecord, fields: JsonRecord = {}, deleted = false) => {
    operations.push(operation(dataset, clientId, { payload, ...fields, deleted }, versions[recordKey(dataset, clientId)] ?? 0))
  }
  for (const [cardId, at] of Object.entries(source.learning.studied)) {
    add('learning', `study:${cardId}`, { studied: true, at }, { course_id: 'calculus', section_id: cardId, kind: 'study' })
  }
  for (const item of source.learning.recent) {
    add('learning', `recent:${item.sectionId}`, { ...item }, { course_id: 'calculus', section_id: item.sectionId, kind: 'recent' })
  }
  for (const [id, item] of Object.entries(source.practice.attempts)) {
    add('practice', `attempt:${id}`, { ...item }, { sourceDataset: 'exercises' })
  }
  for (const [id, item] of Object.entries(source.practice.wrong)) {
    add('practice', `wrong:${id}`, { ...item }, { sourceDataset: 'wrong' })
  }
  for (const [id, item] of Object.entries(source.practice.marked)) {
    add('practice', `marked:${id}`, { ...item }, { sourceDataset: 'marked' })
  }
  for (const [id, question] of Object.entries(source.randomQuiz.generated ?? {})) {
    add('practice', `quiz-generated:${id}`, { ...question }, { sourceDataset: 'randomQuiz' })
  }
  for (const attempt of source.randomQuiz.attempts) {
    add('practice', `quiz-attempt:${attempt.paperId}`, { ...attempt }, { sourceDataset: 'randomQuiz' })
  }
  for (const [id, item] of Object.entries(source.randomQuiz.wrong)) {
    add('practice', `quiz-wrong:${id}`, { ...item }, { sourceDataset: 'randomQuiz' })
  }
  for (const [id, draft] of Object.entries(source.randomQuiz.drafts)) {
    add('practice', `quiz-draft:${id}`, { ...draft }, { sourceDataset: 'randomQuiz' })
  }
  for (const [id, item] of Object.entries(source.lab.labs)) {
    add('lab', id, { ...item }, { lab_id: id })
  }
  // 学习引擎记录沿用既有 practice 数据集，通过 sourceDataset 区分，
  // 云端表结构与同步协议都不需要新增数据集。
  for (const record of engineSyncRecords(source.learningEngine)) {
    add('practice', record.clientId, record.payload, { sourceDataset: LEARNING_ENGINE_SYNC_SOURCE })
  }
  return operations
}

function applyLearning(source: LearningState, records: SyncRecord[]): LearningState {
  const learning: LearningState = { studied: {}, recent: [] }
  for (const record of records) {
    if (record.deleted || record.kind !== 'study' && record.kind !== 'recent') continue
    if (record.kind === 'study') learning.studied[String(record.section_id)] = Number(record.payload.at)
    else learning.recent.push({ sectionId: String(record.section_id), at: Number(record.payload.at) })
  }
  learning.recent = [...new Map(learning.recent.map(item => [item.sectionId, item])).values()]
    .sort((a, b) => b.at - a.at).slice(0, 8)
  return learning
}

function applyPractice(source: PracticeState, records: SyncRecord[]): PracticeState {
  const practice: PracticeState = { attempts: {}, wrong: {}, marked: {} }
  for (const record of records) {
    if (record.deleted) continue
    if (record.sourceDataset === 'exercises') practice.attempts[record.clientId.replace(/^attempt:/, '')] = record.payload as unknown as PracticeState['attempts'][string]
    else if (record.sourceDataset === 'wrong') practice.wrong[record.clientId.replace(/^wrong:/, '')] = record.payload as unknown as PracticeState['wrong'][string]
    else if (record.sourceDataset === 'marked') practice.marked[record.clientId.replace(/^marked:/, '')] = record.payload as unknown as PracticeState['marked'][string]
  }
  return practice
}

function applyQuiz(source: LocalLearningData, records: SyncRecord[]): QuizBankState {
  const attempts: QuizBankState['attempts'] = []
  const wrong = { ...source.randomQuiz.wrong }
  const drafts = { ...source.randomQuiz.drafts }
  const generated = { ...source.randomQuiz.generated }
  const seenPapers = new Set<string>()
  for (const record of records) {
    if (record.clientId.startsWith('quiz-generated:')) {
      const id = record.clientId.replace(/^quiz-generated:/, '')
      if (record.deleted) delete generated[id]
      else generated[id] = record.payload as unknown as NonNullable<QuizBankState['generated']>[string]
      continue
    }
    const id = record.clientId.replace(/^quiz-attempt:/, '').replace(/^quiz-wrong:/, '').replace(/^quiz-draft:/, '')
    if (record.clientId.startsWith('quiz-attempt:')) {
      const attempt = record.payload as unknown as QuizBankState['attempts'][number]
      if (!record.deleted) attempts.push(attempt)
      seenPapers.add(attempt.paperId)
    } else if (record.clientId.startsWith('quiz-wrong:')) {
      if (record.deleted) delete wrong[id]
      else wrong[id] = record.payload as unknown as QuizBankState['wrong'][string]
    } else if (record.clientId.startsWith('quiz-draft:')) {
      if (record.deleted || seenPapers.has(id)) delete drafts[id]
      else drafts[id] = record.payload as unknown as QuizBankState['drafts'][string]
    }
  }
  return { ...source.randomQuiz, generated, attempts, wrong, drafts, recentPracticeAt: attempts[0]?.submittedAt }}

export interface MergeResult {
  data: LocalLearningData
  pending: LocalOperation[]
  versions: Record<string, number>
  conflicts: OutboxItem[]
}

export function mergeSnapshot(source: LocalLearningData, snapshot: Snapshot, cloud: CloudState): MergeResult {
  const desired = new Map(localOperations(source, {}).map(op => [operationKey(op), op]))
  const remote = new Map<string, SyncRecord>()
  for (const [dataset, records] of Object.entries(snapshot.datasets) as [Dataset, SyncRecord[]][]) {
    for (const record of records) remote.set(recordKey(dataset, record.clientId), record)
  }
  const unknown = new Set(cloud.outbox.filter(item => item.state === 'unknown').map(item => operationKey(item.operation)))
  const conflicting = new Set(cloud.outbox.filter(item => item.state === 'conflict').map(item => operationKey(item.operation)))
  const localVersions = new Map(Object.entries(cloud.versions).map(([key, value]) => [key, Number(value) || 0]))
  const pending: LocalOperation[] = []
  const conflicts: OutboxItem[] = []
  for (const item of cloud.outbox) {
    if (item.state === 'conflict') conflicts.push(item)
    else if (item.state === 'pending' && !unknown.has(operationKey(item.operation))) pending.push(item.operation)
  }
  const keys = new Set([...desired.keys(), ...remote.keys()])
  for (const key of keys) {
    const local = desired.get(key)
    const server = remote.get(key)
    const serverVersion = server?.version ?? 0
    if (local) {
      const localVersion = Math.max(localVersions.get(key) ?? 0, serverVersion)
      if (unknown.has(key) || conflicting.has(key)) continue
      if (localVersion === 0) {
        if (!pending.some(item => operationKey(item) === key)) pending.push({ ...local, baseVersion: serverVersion })
      } else if (canonicalJson(local.payload) !== canonicalJson(server?.payload ?? {}) || Boolean(local.deleted) !== Boolean(server?.deleted)) {
        const next = { ...local, baseVersion: serverVersion }
        next.idempotencyKey = `cs3:${key}:${localVersion + 1}`
        if (!pending.some(item => operationKey(item) === key)) pending.push(next)
      }
      localVersions.set(key, localVersion + (pending.some(item => operationKey(item) === key) ? 1 : 0))
      if (server && !pending.some(item => operationKey(item) === key)) desired.set(key, {
        ...local, payload: server.payload, deleted: server.deleted, recordId: server.id,
      })
    } else if (server) {
      localVersions.set(key, serverVersion)
      const [, clientId] = key.split(/:(.*)/s)
      const dataset = key.slice(0, key.indexOf(':')) as Dataset
      desired.set(key, { ...server, dataset, clientId, payload: server.payload, deleted: server.deleted, idempotencyKey: '', baseVersion: serverVersion, clientUpdatedAt: server.clientUpdatedAt })
    }
  }
  const records = [...desired.values()].map(item => {
    const server = remote.get(operationKey(item))
    return {
      ...item, id: server?.id ?? '', version: localVersions.get(operationKey(item)) ?? 0,
      clientUpdatedAt: item.clientUpdatedAt,
      dataset: item.dataset,
      course_id: item.course_id, section_id: item.section_id, kind: item.kind,
    } as SyncRecord
  })
  const data: LocalLearningData = {
    learning: applyLearning(source.learning, records.filter(item => item.dataset === 'learning')),
    practice: applyPractice(source.practice, records.filter(item => item.dataset === 'practice')),
    randomQuiz: applyQuiz(source, records.filter(item => item.dataset === 'practice')),
    lab: { labs: Object.fromEntries(records.filter(item => item.dataset === 'lab' && !item.deleted)
      .map(item => [item.clientId, item.payload])) as unknown as LabProgressState['labs'] },
    learningEngine: learningEngineStateFromRecords(
      records.filter(item => item.dataset === 'practice' && item.sourceDataset === LEARNING_ENGINE_SYNC_SOURCE),
    ),
    prefs: cloud.outbox.some(item => item.operation.dataset === 'practice' && item.operation.clientId === '__preferences__')
      ? source.prefs : snapshot.preferences?.payload ?? source.prefs,
  }
  return { data, pending, versions: Object.fromEntries(localVersions), conflicts }
}

export function acknowledge(cloud: CloudState, result: { clientId: string; dataset: Dataset; record: SyncRecord }): CloudState {
  const key = recordKey(result.dataset, result.clientId)
  return {
    ...cloud,
    versions: { ...cloud.versions, [key]: result.record.version },
    outbox: cloud.outbox.filter(item => !(item.state === 'pending' && operationKey(item.operation) === key)),
  }
}
