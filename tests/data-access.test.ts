import assert from 'node:assert/strict'
import test from 'node:test'
import { DataRepository, type SyncTransport } from '../src/services/cloudSync'
import { canonicalJson, localOperations, mergeSnapshot, operationKey, type LocalLearningData, type Snapshot, type SyncRecord } from '../src/services/dataAccess'

function empty(): LocalLearningData {
  return {
    learning: { studied: {}, recent: [] },
    practice: { attempts: {}, wrong: {}, marked: {} },
    randomQuiz: { version: 1, attempts: [], wrong: {}, knowledge: {}, drafts: {} },
    lab: { labs: {} }, prefs: { theme: 'light' },
  }
}

function snapshot(records: SyncRecord[] = []): Snapshot {
  return { schemaVersion: 1, datasets: { learning: [], practice: [], wrong: [], lab: [] }, preferences: null, ...{ datasets: {
    learning: records.filter(item => item.dataset === 'learning'), practice: records.filter(item => item.dataset === 'practice'),
    wrong: [], lab: records.filter(item => item.dataset === 'lab'),
  } } }
}

test('guest migration uploads a merge snapshot to the authenticated migration endpoint', async () => {
  const originalFetch = globalThis.fetch
  let called = ''
  globalThis.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
    called = String(url)
    assert.equal(init?.method, 'POST')
    assert.equal(init?.credentials, 'same-origin')
    const body = JSON.parse(String(init?.body))
    assert.equal(body.mode, 'merge')
    assert.equal(body.snapshot.datasets.learning[0].clientId, 'study:guest-card')
    assert.equal(body.snapshot.datasets.learning[0].payload.at, 42)
    return new Response(JSON.stringify({ status: 'completed' }), { status: 201 })
  }) as typeof fetch
  try {
    const repository = new DataRepository('migration-test', () => empty(), () => {}, {} as SyncTransport, () => {}, (_key, fallback) => fallback)
    await repository.migrateBackup(JSON.stringify({
      app: 'calculus-studio', version: 1, exportedAt: new Date(42).toISOString(),
      learning: { studied: { 'guest-card': 42 }, recent: [] },
    }))
    assert.equal(called, '/functions/v1/app/api/migrations/import')
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('legacy learning, practice, quiz and lab convert without losing identifiers', () => {
  const data = empty()
  data.learning = { studied: { 'dut-1-1:card': 10 }, recent: [{ sectionId: 'dut-1-1', at: 11 }] }
  data.practice.attempts['ex-1'] = { exerciseId: 'ex-1', universityId: 'dut', sectionId: 'dut-1-1', difficulty: 'basic', kind: 'choice', correct: true, userAnswer: 'A', at: 12 }
  data.lab.labs.derivative = { labId: 'derivative', openedCount: 1, lastOpenedAt: 13, verifyTotal: 1, verifyCorrect: 1, completed: true }
  data.randomQuiz.attempts.push({ id: 'a', paperId: 'p', submittedAt: 14, source: 'random', config: { chapters: [1], kind: 'choice', count: 1, difficulty: 'basic', shuffleQuestions: false, shuffleOptions: false }, items: [], answers: [], correctCount: 0, total: 0, accuracy: 0, score: 0 })
  const operations = localOperations(data, {})
  assert.deepEqual(new Set(operations.map(operationKey)), new Set(['learning:study:dut-1-1:card', 'learning:recent:dut-1-1', 'practice:attempt:ex-1', 'practice:quiz-attempt:p', 'lab:derivative']))
  assert.equal(new Set(operations.map(item => item.idempotencyKey)).size, operations.length)
})

test('cloud records merge with offline records and deduplicate by client id', () => {
  const local = empty()
  local.learning.studied.local = 20
  const remote = snapshot([{ id: 'r1', clientId: 'study:remote', dataset: 'learning', course_id: 'calculus', section_id: 'remote', kind: 'study', payload: { at: 30 }, deleted: false, version: 4, clientUpdatedAt: new Date(30).toISOString() }])
  const merged = mergeSnapshot(local, remote, { versions: {}, outbox: [] })
  assert.equal(merged.data.learning.studied.local, 20)
  assert.equal(merged.data.learning.studied.remote, 30)
  assert.equal(merged.pending.length, 1)
  assert.equal(merged.versions['learning:study:remote'], 4)
})

test('canonical JSON ignores object key order', () => {
  assert.equal(canonicalJson({ b: 1, a: { d: 2, c: 3 } }), canonicalJson({ a: { c: 3, d: 2 }, b: 1 }))
})

test('edits made during an in-flight sync remain queued for the next sync', async () => {
  let data = empty()
  data.learning.studied.first = 100
  const records = new Map<string, SyncRecord>()
  let snapshots = 0
  let batches = 0
  let releaseSecond!: () => void
  let startedSecond!: () => void
  const secondStarted = new Promise<void>(resolve => { startedSecond = resolve })
  const secondGate = new Promise<void>(resolve => { releaseSecond = resolve })
  const transport: SyncTransport = {
    snapshot: async () => {
      snapshots++
      if (snapshots === 2) {
        data = { ...data, learning: { studied: { first: 100, added: 200 }, recent: [] } }
        repository.localChanged()
      }
      return snapshot([...records.values()])
    },
    batch: async operations => {
      batches++
      if (batches === 2) {
        startedSecond()
        await secondGate
      }
      return { results: operations.map(op => {
        const key = operationKey(op)
        const record: SyncRecord = { ...op, id: key, version: 1 }
        records.set(key, record)
        return { clientId: op.clientId, dataset: op.dataset, status: 'applied' as const, record }
      }) }
    },
    savePreferences: async payload => ({ payload, version: 1, updatedAt: new Date().toISOString() }),
  }
  const store = new Map<string, string>()
  const repository = new DataRepository('concurrent', () => data, next => { data = next }, transport,
    (key, value) => store.set(key, JSON.stringify(value)), (key, fallback) => store.has(key) ? JSON.parse(store.get(key)!) : fallback)
  let idle!: () => void
  const settled = new Promise<void>(resolve => { idle = resolve })
  repository.subscribe(state => { if (state.status === 'idle' && state.pending === 0) idle() })
  const firstSync = repository.sync()
  await secondStarted
  assert.equal(data.learning.studied.added, 200)
  assert.equal(JSON.parse(store.get('concurrent')!).outbox.length, 1)
  assert.equal(JSON.parse(store.get('concurrent')!).outbox[0].operation.clientId, 'study:added')
  releaseSecond()
  await firstSync
  await settled
  assert.equal(batches, 2)
  assert.equal(repository.getState().pending, 0)
  assert.equal(records.get('learning:study:added')?.payload.at, 200)
})

test('a stopped repository cannot write stale data after an account switch', async () => {
  let data = empty()
  data.learning.studied.private = 100
  let release!: () => void
  const gate = new Promise<void>(resolve => { release = resolve })
  const transport: SyncTransport = {
    snapshot: async () => { await gate; return snapshot() },
    batch: async () => { throw new Error('should not send') },
    savePreferences: async payload => ({ payload, version: 1, updatedAt: new Date().toISOString() }),
  }
  const repository = new DataRepository('stopped', () => data, next => { data = next }, transport,
    () => {}, (_key, fallback) => fallback)
  const syncing = repository.sync()
  repository.stop()
  data = empty()
  release()
  await syncing
  assert.deepEqual(data, empty())
})

test('repository syncs, acknowledges, propagates deletions, and does not replay unknown writes', async () => {
  let data = empty()
  data.learning.studied.card = 100
  const records = new Map<string, SyncRecord>()
  let batches = 0
  let failBatch = false
  const transport: SyncTransport = {
    snapshot: async () => snapshot([...records.values()]),
    batch: async operations => {
      batches++
      if (failBatch) throw new Error('network')
      return { results: operations.map(op => {
        const key = operationKey(op)
        const record: SyncRecord = { ...op, id: records.get(key)?.id ?? key, version: (records.get(key)?.version ?? op.baseVersion) + 1 }
        records.set(key, record)
        return { clientId: op.clientId, dataset: op.dataset, status: 'applied' as const, record }
      }) }
    },
    savePreferences: async payload => ({ payload, version: 1, updatedAt: new Date().toISOString() }),
  }
  const store = new Map<string, string>()
  const repository = new DataRepository('test', () => data, next => { data = next }, transport,
    (key, value) => store.set(key, JSON.stringify(value)), (key, fallback) => store.has(key) ? JSON.parse(store.get(key)!) : fallback)
  await repository.sync()
  assert.equal(batches, 1)
  assert.equal(repository.getState().pending, 0)
  assert.equal(data.learning.studied.card, 100)

  data = { ...data, learning: { studied: {}, recent: [] } }
  repository.localChanged()
  await repository.sync()
  assert.equal(records.get('learning:study:card')?.deleted, true)

  data = { ...data, learning: { studied: { unknown: 200 }, recent: [] } }
  repository.localChanged()
  failBatch = true
  await repository.sync()
  assert.equal(repository.getState().status, 'error')
  assert.equal(repository.getState().pending, 1)
  assert.equal(JSON.parse(store.get('test')!).outbox[0].state, 'unknown')
  failBatch = false
  await repository.sync()
  assert.equal(batches, 3, 'unknown result must not be automatically replayed')
  await repository.sync({ retryUnknown: true })
  assert.equal(batches, 4)
  assert.equal(repository.getState().pending, 0)
})
