import test from 'node:test'
import assert from 'node:assert/strict'
import type { Exercise } from '@/data/exercises/types'
import { practiceStats, practiceStore, sectionPractice, type PracticeState } from '@/services/practice'

function exercise(id: string, kind: Exercise['kind'] = 'choice'): Exercise {
  return { id, sectionId: 'dut-1-1', difficulty: 'basic', kind, stem: '测试题', analysis: ['测试解析'], source: 'practice.test.ts' }
}

function fresh() {
  practiceStore.reset()
}

test('首次答对后再练习答错：首次正确率不受影响，重复正确率单独统计', () => {
  fresh()
  const ex = exercise('p1')
  practiceStore.recordAttempt(ex, 'dlut', 'A', true)
  practiceStore.recordAttempt(ex, 'dlut', 'B', false)
  const record = practiceStore.get().attempts[ex.id]
  assert.equal(record.count, 2)
  assert.equal(record.firstCorrect, true)
  assert.equal(record.repeatCount, 1)
  assert.equal(record.repeatCorrect, 0)
  const stats = practiceStats(practiceStore.get())
  assert.equal(stats.answered, 1)
  assert.equal(stats.firstCorrect, 1)
  assert.equal(stats.firstAccuracy, 100)
  assert.equal(stats.accuracy, 100)
  assert.equal(stats.attemptTotal, 2)
  assert.equal(stats.repeatTotal, 1)
  assert.equal(stats.repeatAccuracy, 0)
})

test('首次答错后重复答对：首次正确率保持 0，重复正确率 100', () => {
  fresh()
  const ex = exercise('p2')
  practiceStore.recordAttempt(ex, 'dlut', 'A', false)
  practiceStore.recordAttempt(ex, 'dlut', 'B', true)
  const stats = practiceStats(practiceStore.get())
  assert.equal(stats.answered, 1)
  assert.equal(stats.firstAccuracy, 0)
  assert.equal(stats.repeatTotal, 1)
  assert.equal(stats.repeatAccuracy, 100)
})

test('主观自评（解答 / 证明完成）不计入客观正确率与累计作答', () => {
  fresh()
  practiceStore.recordAttempt(exercise('p-sol', 'solution'), 'dlut', '自主完成', true)
  practiceStore.recordAttempt(exercise('p-proof', 'proof'), 'dlut', '自主完成', true)
  practiceStore.recordAttempt(exercise('p-choice'), 'dlut', 'A', false)
  const stats = practiceStats(practiceStore.get())
  assert.equal(stats.completedCount, 1)
  assert.equal(stats.selfReportedTotal, 2)
  assert.equal(stats.attemptTotal, 1)
  assert.equal(stats.firstAccuracy, 0)
  assert.equal(stats.repeatAccuracy, null)
})

test('旧档案无计数扩展字段：按 1 次近似，再次作答后从已知信息继续累计', () => {
  fresh()
  const legacy = {
    exerciseId: 'legacy', universityId: 'dlut', sectionId: 'dut-1-1', difficulty: 'basic',
    kind: 'choice', correct: true, userAnswer: 'A', at: 1,
  }
  practiceStore.replace({ attempts: { legacy }, wrong: {}, marked: {} } as unknown as PracticeState)
  let stats = practiceStats(practiceStore.get())
  assert.equal(stats.answered, 1)
  assert.equal(stats.attemptTotal, 1)
  assert.equal(stats.repeatTotal, 0)
  assert.equal(stats.repeatAccuracy, null)
  practiceStore.recordAttempt(exercise('legacy'), 'dlut', 'B', false)
  const record = practiceStore.get().attempts.legacy
  assert.equal(record.count, 2)
  assert.equal(record.firstCorrect, true)
  assert.equal(record.repeatCount, 1)
  stats = practiceStats(practiceStore.get())
  assert.equal(stats.firstAccuracy, 100)
  assert.equal(stats.repeatAccuracy, 0)
})

test('计数扩展字段经序列化往返后不重复累计', () => {
  fresh()
  const ex = exercise('round')
  practiceStore.recordAttempt(ex, 'dlut', 'A', true)
  practiceStore.recordAttempt(ex, 'dlut', 'B', false)
  const before = practiceStats(practiceStore.get())
  practiceStore.replace(JSON.parse(JSON.stringify(practiceStore.get())) as PracticeState)
  const after = practiceStats(practiceStore.get())
  assert.deepEqual(after, before)
  assert.equal(practiceStore.get().attempts.round.count, 2)
})

test('非法计数扩展字段被replace拒绝，不污染现有记录', () => {
  fresh()
  const base = {
    exerciseId: 'bad', universityId: 'dlut', sectionId: 'dut-1-1', difficulty: 'basic',
    kind: 'choice', correct: true, userAnswer: 'A', at: 1,
  }
  const wrap = (record: unknown) => ({ attempts: { bad: record }, wrong: {}, marked: {} } as unknown as PracticeState)
  assert.throws(() => practiceStore.replace(wrap({ ...base, count: 0 })), /练习记录格式无效/)
  assert.throws(() => practiceStore.replace(wrap({ ...base, count: 1.5 })), /练习记录格式无效/)
  assert.throws(() => practiceStore.replace(wrap({ ...base, firstCorrect: 'yes' })), /练习记录格式无效/)
  assert.throws(() => practiceStore.replace(wrap({ ...base, repeatCount: -1 })), /练习记录格式无效/)
  assert.equal(Object.keys(practiceStore.get().attempts).length, 0)
})

test('小节练习按首次作答口径统计，重复作答单独计数', () => {
  fresh()
  const a = exercise('s-a')
  const b = exercise('s-b')
  practiceStore.recordAttempt(a, 'dlut', 'A', true)
  practiceStore.recordAttempt(b, 'dlut', 'C', false)
  practiceStore.recordAttempt(b, 'dlut', 'C', true)
  const sp = sectionPractice(practiceStore.get(), [a, b])
  assert.equal(sp.answered, 2)
  assert.equal(sp.correct, 1)
  assert.equal(sp.accuracy, 50)
  assert.equal(sp.attemptTotal, 3)
  assert.equal(sp.repeatTotal, 1)
  assert.equal(sp.repeatAccuracy, 100)
})
