import test from 'node:test'
import assert from 'node:assert/strict'
import { getCourse } from '@/data/courses'
import { KNOWLEDGE_CONCEPTS } from '@/data/knowledgeGraphCatalog'
import { SECTION_CONCEPTS_BY_ID } from '@/data/knowledgeGraphSectionConcepts'
import { KNOWLEDGE_GRAPHS } from '@/data/knowledgeGraph'
import { EXERCISES, exercisesForSection } from '@/data/exercises'
import type { Exercise } from '@/data/exercises/types'
import type { QuizChoiceQuestion, QuizAttempt } from '@/quiz/types'
import {
  assessBkt,
  assessEvidenceSet,
  bktLearn,
  bktPosterior,
  bktSequence,
  BKT_DEFAULT_PARAMS,
  BKT_GUESS_BY_KIND,
  BKT_THRESHOLDS,
  calibrateBkt,
  emptyBktState,
  evidenceTier,
  resetBktCalibration,
  type BktEvidence,
} from '@/services/learningEngine/bkt'
import {
  collectEvidence,
  computeConceptStates,
  computeKnowledgeStates,
  computeNodeStates,
  conceptEvidenceIds,
  isSectionKey,
  remainingEvidence,
  sectionIdFromKey,
  sectionKey,
} from '@/services/learningEngine/knowledgeState'
import {
  buildDiagnosisPaper,
  buildDiagnosisPool,
  buildDiagnosisReport,
  conceptImportance,
  selectDiagnosisQuestion,
  structureSignature,
} from '@/services/learningEngine/diagnosis'
import {
  analyzeError,
  classifyByText,
  emptyAnalysis,
  EVIDENCE_STRENGTH_LABEL,
  evidenceStrength,
  locateFirstInvalidStep,
  matchBlankAnswer,
  matchChoiceAnswer,
  verifyStep,
} from '@/services/learningEngine/errorAnalysis'
import { selectVariantItem, variantStage, variantKnowledgePoint } from '@/services/learningEngine/variant'
import { buildGuideLadder, checkCurrentStep, GUIDE_STAGES, summarizeGuideUsage } from '@/services/learningEngine/guide'
import { recommendLearningPath, pickCards, pickExercises } from '@/services/learningEngine/learningPath'
import {
  emptyLearningEngineState,
  engineSyncRecords,
  learningEngineStateFromRecords,
  mergeLearningEngineStates,
  parseLearningEngineState,
} from '@/services/learningEngine/persist'
import { localOperations, mergeSnapshot, type LocalLearningData, type Snapshot } from '@/services/dataAccess'

const universities = ['dlut', 'tongji', 'pku'] as const

function evidence(
  knowledgePointId: string,
  correct: boolean,
  at: number,
  overrides: Partial<BktEvidence> = {},
): BktEvidence {
  return {
    questionId: `q-${knowledgePointId}-${at}`,
    knowledgePointId,
    correct,
    independent: true,
    at,
    kind: 'choice',
    ...overrides,
  }
}

function localData(): LocalLearningData {
  return {
    learning: { studied: {}, recent: [] },
    practice: { attempts: {}, wrong: {}, marked: {} },
    randomQuiz: { version: 1, attempts: [], wrong: {}, knowledge: {}, drafts: {} },
    lab: { labs: {} },
    learningEngine: emptyLearningEngineState(),
    prefs: {},
  }
}

function emptySnapshot(): Snapshot {
  return {
    schemaVersion: 1,
    datasets: { learning: [], practice: [], wrong: [], lab: [] },
    preferences: null,
  }
}

/** 选一个有客观题的章节，用于诊断 / 变式 / 学习路径测试。 */
function chapterWithPool(universityId: string, chapterCount: number): string[] {
  const course = getCourse(universityId)!
  const chapters = course.chapters.slice(0, chapterCount)
  return chapters.map((chapter) => chapter.id)
}

// ---------------------------------------------------------------- BKT 数学

test('BKT 后验更新满足贝叶斯公式，学习转移把概率向 1 推近', () => {
  const params = { prior: 0.25, guess: 0.25, slip: 0.1, learnRate: 0.15 }
  const p = 0.4
  const expectedCorrect = (p * (1 - params.slip)) / (p * (1 - params.slip) + (1 - p) * params.guess)
  assert.equal(bktPosterior(p, true, params), expectedCorrect)
  const expectedWrong = (p * params.slip) / (p * params.slip + (1 - p) * (1 - params.guess))
  assert.equal(bktPosterior(p, false, params), expectedWrong)
  assert.equal(bktLearn(0.5, 0.15), 0.5 + 0.5 * 0.15)
  assert.ok(bktLearn(0.9, 0.15) > 0.9)
  assert.ok(bktLearn(0.9, 0.15) < 1)
  assert.equal(bktPosterior(1, true, params), 1)
  assert.equal(bktPosterior(0, false, params), 0)
})

test('一次答对不判定已掌握，一次答错不判定未掌握', () => {
  const one = assessEvidenceSet([evidence('kp', true, 1)])
  assert.equal(one.evidenceCount, 1)
  assert.notEqual(one.status, 'mastered')
  const wrong = assessEvidenceSet([evidence('kp', false, 1)])
  assert.notEqual(wrong.status, 'mastered')
  assert.notEqual(wrong.status, 'presumed')
  assert.equal(wrong.status, 'insufficient')
})

test('没有直接作答证据的知识点不产生任何掌握概率', () => {
  assert.deepEqual(assessBkt([]), {})
  const empty = emptyBktState('kp')
  assert.equal(empty.probability, null)
  assert.equal(empty.accuracy, null)
  assert.equal(empty.status, 'insufficient')
  assert.equal(empty.evidenceTier, 'none')
  const assisted = assessEvidenceSet([evidence('kp', true, 1, { independent: false })])
  assert.equal(assisted.probability, null)
  assert.equal(assisted.assistedCount, 1)
  assert.equal(assisted.evidenceCount, 0)
  assert.equal(assisted.status, 'insufficient')
})

test('提示后作答与主观自评不进入客观掌握度，但会被分开记录', () => {
  const list = [
    evidence('kp', true, 1),
    evidence('kp', false, 2, { independent: false }),
    evidence('kp', true, 3, { kind: 'proof' }),
  ]
  const state = assessEvidenceSet(list)
  assert.equal(state.evidenceCount, 1)
  assert.equal(state.assistedCount, 1)
  assert.equal(state.selfReportedCount, 1)
  assert.equal(state.correctCount, 1)
  assert.equal(state.wrongCount, 0)
})

test('证据充分但掌握概率较低时判「待巩固」，不会被误标为证据不足', () => {
  // 先连续答错再答对：概率仍低于 0.5，但独立证据已有三条。
  const lowProbability = assessEvidenceSet([
    evidence('kp', false, 1),
    evidence('kp', false, 2),
    evidence('kp', true, 3),
  ])
  assert.ok(lowProbability.probability !== null && lowProbability.probability < 0.5)
  assert.equal(lowProbability.evidenceCount, 3)
  assert.equal(lowProbability.status, 'consolidate')

  // 两条证据、概率同样很低，也属于「有一定证据 → 待巩固」，而不是证据不足。
  const twoWrong = assessEvidenceSet([evidence('kp', false, 1), evidence('kp', false, 2)])
  assert.equal(twoWrong.status, 'consolidate')
  assert.equal(twoWrong.evidenceTier, 'moderate')
})

test('证据不足与概率独立判定：一条证据无论对错都只判证据不足', () => {
  const oneRight = assessEvidenceSet([evidence('kp', true, 1)])
  const oneWrong = assessEvidenceSet([evidence('kp', false, 1)])
  assert.equal(oneRight.status, 'insufficient')
  assert.equal(oneWrong.status, 'insufficient')
  // 但概率仍会给出，供界面展示方向，不产生掌握结论。
  assert.ok(oneRight.probability !== null && oneRight.probability > 0)
  assert.ok(oneWrong.probability !== null && oneWrong.probability > 0)
})

test('连续答对三条证据达标才判已掌握，两条证据最多推定掌握', () => {
  const two = assessEvidenceSet([evidence('kp', true, 1), evidence('kp', true, 2)])
  assert.equal(two.evidenceCount, 2)
  assert.equal(two.status, 'presumed')
  const three = assessEvidenceSet([evidence('kp', true, 1), evidence('kp', true, 2), evidence('kp', true, 3)])
  assert.ok(three.probability !== null && three.probability >= BKT_THRESHOLDS.masteredProbability)
  assert.equal(three.status, 'mastered')
})

test('重复练习同一道题会累积证据，但不会把一次答对当成已掌握', () => {
  const repeated = assessEvidenceSet([
    { ...evidence('kp', true, 1), knowledgePointId: 'kp', questionId: 'q-1' },
    { ...evidence('kp', true, 2), knowledgePointId: 'kp', questionId: 'q-1' },
    { ...evidence('kp', true, 3), knowledgePointId: 'kp', questionId: 'q-1' },
  ])
  assert.equal(repeated.evidenceCount, 3)
  assert.equal(repeated.status, 'mastered')
  const once = assessEvidenceSet([{ ...evidence('kp', true, 1), questionId: 'q-1' }])
  assert.equal(once.status, 'insufficient')
})

test('全部作答都带提示时没有任何客观证据，状态仍是证据不足', () => {
  const assisted = assessEvidenceSet([
    evidence('kp', true, 1, { independent: false }),
    evidence('kp', true, 2, { independent: false }),
    evidence('kp', true, 3, { independent: false }),
  ])
  assert.equal(assisted.probability, null)
  assert.equal(assisted.assistedCount, 3)
  assert.equal(assisted.evidenceCount, 0)
  assert.equal(assisted.status, 'insufficient')
})

test('不同题型的猜测概率不同，且解答证明题不参与客观掌握度', () => {
  assert.equal(BKT_GUESS_BY_KIND.choice, 0.25)
  assert.equal(BKT_GUESS_BY_KIND.truefalse, 0.5)
  assert.equal(BKT_GUESS_BY_KIND.blank, 0.2)
  assert.equal(BKT_GUESS_BY_KIND.solution, 0)
  assert.equal(BKT_GUESS_BY_KIND.proof, 0)
  const choiceGain = bktSequence([{ correct: true, kind: 'choice' }]) - BKT_DEFAULT_PARAMS.prior
  const truefalseGain = bktSequence([{ correct: true, kind: 'truefalse' }]) - BKT_DEFAULT_PARAMS.prior
  assert.ok(truefalseGain < choiceGain)
  const afterWrong = bktSequence([
    { correct: false, kind: 'choice' },
    { correct: false, kind: 'choice' },
  ])
  assert.ok(afterWrong < BKT_DEFAULT_PARAMS.prior)
})

test('证据条数门槛决定状态升级，单次答对仍需要足够证据', () => {
  const three = assessEvidenceSet([evidence('kp', true, 1), evidence('kp', true, 2), evidence('kp', true, 3)])
  assert.ok(three.probability !== null)
  assert.ok(three.evidenceCount >= BKT_THRESHOLDS.masteredEvidence)
  const two = assessEvidenceSet([evidence('kp', true, 1), evidence('kp', true, 2)])
  assert.ok(two.evidenceCount < BKT_THRESHOLDS.masteredEvidence)
  assert.notEqual(two.status, 'mastered')
  assert.equal(evidenceTier(0), 'none')
  assert.equal(evidenceTier(1), 'weak')
  assert.equal(evidenceTier(4), 'strong')
})

test('证据链顺序敏感：同一组作答的顺序不同，后验结果不同', () => {
  const wrongThenRight = bktSequence([
    { correct: false, kind: 'choice' },
    { correct: true, kind: 'choice' },
  ])
  const rightThenWrong = bktSequence([
    { correct: true, kind: 'choice' },
    { correct: false, kind: 'choice' },
  ])
  assert.notEqual(wrongThenRight, rightThenWrong)
  // 标准 BKT 在两次作答之间做学习转移，因此后一次作答的权重更高：
  // 先错后对时答对会明显拉高概率，先对后错时答错会明显压低概率。
  assert.ok(wrongThenRight > rightThenWrong)
  // 单次作答的方向仍然符合直觉
  assert.ok(bktSequence([{ correct: true, kind: 'choice' }]) > bktSequence([{ correct: false, kind: 'choice' }]))
})

test('猜测答对不会把掌握概率推到与真实掌握同等的水平', () => {
  const guessed = assessEvidenceSet([evidence('kp', true, 1, { kind: 'choice' })])
  const genuine = assessEvidenceSet([
    evidence('kp', true, 1),
    evidence('kp', true, 2),
    evidence('kp', true, 3),
    evidence('kp', true, 4),
  ])
  assert.ok((guessed.probability ?? 0) < (genuine.probability ?? 0))
  assert.equal(guessed.status, 'insufficient')
  assert.equal(genuine.status, 'mastered')
})

test('校准接口可覆盖参数且能复位', () => {
  resetBktCalibration()
  const before = bktSequence([{ correct: true, kind: 'choice' }])
  calibrateBkt('choice', { guess: 0.9 })
  const after = bktSequence([{ correct: true, kind: 'choice' }])
  assert.ok(after < before)
  resetBktCalibration()
  assert.equal(bktSequence([{ correct: true, kind: 'choice' }]), before)
})

// -------------------------------------------------------- 统一证据采集服务

test('统一证据采集合并练习、错题与诊断证据并按唯一键去重', () => {
  const practice = {
    attempts: {
      'ex-1': { exerciseId: 'ex-1', universityId: 'dlut', sectionId: 'dut-1-1', difficulty: 'basic' as const, kind: 'choice' as const, correct: true, userAnswer: 'A', at: 10 },
      'ex-2': { exerciseId: 'ex-2', universityId: 'dlut', sectionId: 'dut-1-1', difficulty: 'basic' as const, kind: 'solution' as const, correct: true, userAnswer: '自主完成', at: 11 },
    },
    wrong: {},
    marked: {},
  }
  const list = collectEvidence({ practice })
  assert.equal(list.length, 2)
  const objective = list.find((item) => item.questionId === 'ex-1')!
  assert.equal(objective.knowledgePointId, sectionKey('dut-1-1'))
  assert.equal(objective.independent, true)
  const subjective = list.find((item) => item.questionId === 'ex-2')!
  assert.equal(subjective.independent, false)
  // 同一事件重复进入不会重复计数
  const duplicated = collectEvidence({ extra: [evidence('kp', true, 5), evidence('kp', true, 5)] })
  assert.equal(duplicated.length, 1)
})

test('旧随机题库作答记录仍能通过统一计算服务进入知识状态', () => {
  const question: QuizChoiceQuestion = {
    id: 'q-limit-1',
    chapter: 1,
    topic: '函数极限',
    difficulty: 'basic',
    stem: '求极限',
    explanation: ['解析'],
    source: 'test',
    kind: 'choice',
    options: [
      { id: 'A', text: '1', misconception: '' },
      { id: 'B', text: '2', misconception: '' },
      { id: 'C', text: '3', misconception: '' },
      { id: 'D', text: '4', misconception: '' },
    ],
    answer: 'A',
  }
  const attempt: QuizAttempt = {
    id: 'attempt-1',
    paperId: 'paper-1',
    submittedAt: 100,
    source: 'random',
    config: { chapters: [1], kind: 'choice', count: 1, difficulty: 'basic', shuffleQuestions: false, shuffleOptions: false },
    items: [{ questionId: question.id, optionOrder: ['A', 'B', 'C', 'D'] }],
    answers: [{ questionId: question.id, answer: 'A', correct: true }],
    correctCount: 1,
    total: 1,
    accuracy: 1,
    score: 100,
  }
  const list = collectEvidence({ quizAttempts: [attempt], quizBank: [question] })
  assert.equal(list.length, 1)
  assert.equal(list[0].knowledgePointId, '函数极限')
  assert.equal(list[0].correct, true)
  assert.equal(list[0].independent, true)
  // 旧记录进入统一口径后产生掌握概率
  const states = computeKnowledgeStates({ quizAttempts: [attempt], quizBank: [question] })
  assert.notEqual(states['函数极限'].probability, null)
  // 没有证据的知识点仍然不产生任何概率
  const scoped = computeKnowledgeStates({ quizAttempts: [attempt], quizBank: [question] }, ['未被考查的考点'])
  assert.equal(scoped['未被考查的考点'].probability, null)
  assert.equal(scoped['未被考查的考点'].status, 'insufficient')
})

test('没有证据的知识点在状态表里是证据不足而不是零概率', () => {
  const states = computeKnowledgeStates({ practice: null }, ['kp-none'])
  assert.equal(states['kp-none'].status, 'insufficient')
  assert.equal(states['kp-none'].probability, null)
  assert.equal(states['kp-none'].accuracy, null)
})

test('小节证据键可逆且互不混淆', () => {
  const key = sectionKey('dut-1-1')
  assert.equal(key, 'section:dut-1-1')
  assert.equal(isSectionKey(key), true)
  assert.equal(sectionIdFromKey(key), 'dut-1-1')
  assert.equal(isSectionKey('kp-x'), false)
  assert.notEqual(sectionKey('dut-1-1'), sectionKey('tj-1-1'))
})

test('canonical concept 状态跨教材合并同一概念的证据', () => {
  const conceptId = Object.keys(KNOWLEDGE_CONCEPTS).find((id) => KNOWLEDGE_CONCEPTS[id].quizTopics.length > 0)!
  const ids = conceptEvidenceIds(conceptId)
  assert.ok(ids.length > 0)
  const states = computeConceptStates({ practice: null })
  assert.equal(states[conceptId].status, 'insufficient')
  assert.equal(states[conceptId].probability, null)
  // 同一概念在三套教材里都对应到证据键
  const sectionIds = Object.values(SECTION_CONCEPTS_BY_ID).flatMap((assignments) =>
    Object.entries(assignments).filter(([, concepts]) => concepts.includes(conceptId)).map(([sectionId]) => sectionId))
  assert.ok(sectionIds.length > 0)
})

test('图谱节点状态在没有证据时不给结论', () => {
  const graph = KNOWLEDGE_GRAPHS.dlut
  const states = computeNodeStates(graph, { practice: null })
  const node = graph.nodes.find((item) => item.kind === 'knowledge')!
  assert.equal(states[node.id].status, 'insufficient')
  assert.equal(states[node.id].probability, null)
  assert.equal(states[node.id].evidenceCount, 0)
})

test('剩余证据条数随状态递减', () => {
  assert.equal(remainingEvidence('mastered', 5), 0)
  assert.equal(remainingEvidence('presumed', 1), 2)
  assert.equal(remainingEvidence('consolidate', 1), 1)
  assert.equal(remainingEvidence('insufficient', 0), 2)
})

// ------------------------------------------------------------------ 诊断

test('三套教材都能建立诊断题池，且只含客观题与已选章节', () => {
  for (const universityId of universities) {
    const course = getCourse(universityId)!
    const chapterIds = chapterWithPool(universityId, 2)
    const pool = buildDiagnosisPool({ universityId, chapterIds })
    assert.ok(pool.length > 0, universityId)
    const sectionIds = new Set(course.chapters
      .filter((chapter) => chapterIds.includes(chapter.id))
      .flatMap((chapter) => chapter.sections.map((section) => section.id)))
    for (const candidate of pool) {
      assert.ok(sectionIds.has(candidate.sectionId), `${universityId}: ${candidate.sectionId}`)
      assert.ok(candidate.exercise.kind === 'choice' || candidate.exercise.kind === 'blank')
      assert.notEqual(candidate.exercise.hidden, true)
    }
  }
})

test('诊断卷在 8–10 题之间，难度混合且不重复出题', () => {
  for (const universityId of universities) {
    const chapterIds = chapterWithPool(universityId, 3)
    const pool = buildDiagnosisPool({ universityId, chapterIds })
    assert.ok(pool.length >= 8, `${universityId} 题池不足：${pool.length}`)
    const paper = buildDiagnosisPaper({ universityId, chapterIds })
    assert.ok(paper.length >= 8 && paper.length <= 10, `${universityId}: ${paper.length}`)
    assert.equal(new Set(paper.map((item) => item.exercise.id)).size, paper.length)
    const difficulties = new Set(paper.map((item) => item.difficulty))
    assert.ok(difficulties.size >= 2, `${universityId}: ${[...difficulties].join(',')}`)
  }
})

test('诊断选题按前序作答动态调整：答错后降难度补同考点，答对后升难度', () => {
  const make = (id: string, difficulty: 'basic' | 'intermediate' | 'advanced') => ({
    exercise: { id, sectionId: 's1', difficulty, kind: 'choice', stem: `题目 ${id}`, analysis: [], source: 'test' } as Exercise,
    sectionId: 's1',
    chapterId: 'ch1',
    conceptIds: ['c1'],
    structureKey: id,
    difficulty,
  })
  const advanced = make('a', 'advanced')
  const basic = make('b', 'basic')
  const intermediate = make('c', 'intermediate')
  const pool = [advanced, basic, intermediate]
  const options = { count: 9, random: () => 0 }
  // 没有历史时按静态权重取第一道
  assert.equal(selectDiagnosisQuestion(pool, [], options)?.exercise.id, 'a')
  // 上一题答错 → 同一考点上更基础的题被优先选中
  const afterWrong = selectDiagnosisQuestion(pool, [{ candidate: advanced, correct: false }], options)
  assert.equal(afterWrong?.exercise.id, 'b')
  assert.equal(afterWrong?.difficulty, 'basic')
  // 上一题答对 → 同一考点上更难的题被优先选中
  const afterRight = selectDiagnosisQuestion(pool, [{ candidate: basic, correct: true }], options)
  assert.equal(afterRight?.exercise.id, 'a')
  assert.equal(afterRight?.difficulty, 'advanced')
})

test('诊断选题在真实题池上不会重复出题', () => {
  const pool = buildDiagnosisPool({ universityId: 'dlut', chapterIds: chapterWithPool('dlut', 2) })
  const first = pool.find((item) => item.difficulty === 'advanced') ?? pool[0]
  const next = selectDiagnosisQuestion(pool, [{ candidate: first, correct: false }], { count: 9, random: () => 0 })
  assert.ok(next)
  assert.notEqual(next.exercise.id, first.exercise.id)
})

test('已答过的题目不会再次出现，题池耗尽时返回 undefined', () => {
  const pool = buildDiagnosisPool({ universityId: 'dlut', chapterIds: chapterWithPool('dlut', 1) }).slice(0, 3)
  const first = selectDiagnosisQuestion(pool, [], { count: 9 })
  assert.ok(first)
  const second = selectDiagnosisQuestion(pool, [{ candidate: first, correct: true }], { count: 9 })
  assert.ok(second)
  assert.notEqual(second.exercise.id, first.exercise.id)
  assert.equal(selectDiagnosisQuestion(pool, pool.map((candidate) => ({ candidate, correct: true })), { count: 9 }), undefined)
})

test('诊断达到总题数上限后不再出题，交卷生成报告', () => {
  const pool = buildDiagnosisPool({ universityId: 'dlut', chapterIds: chapterWithPool('dlut', 2) })
  const history = pool.slice(0, 9).map((candidate) => ({ candidate, correct: true }))
  assert.equal(selectDiagnosisQuestion(pool, history, { count: 9, maxTotal: 9 }), undefined)
  const report = buildDiagnosisReport('s1', 'dlut', history.map((item) => ({
    candidate: item.candidate,
    correct: true,
    userAnswer: 'A',
    assisted: false,
  })), 1_000)
  assert.equal(report.total, 9)
  assert.equal(report.correct, 9)
  assert.equal(report.evidenceLevel, 'sufficient')
})

test('题干结构签名忽略数字差异，可识别同构题', () => {
  assert.equal(structureSignature('计算 $\\int_0^1 x^2 dx$'), structureSignature('计算 $\\int_0^2 x^3 dx$'))
  assert.notEqual(structureSignature('计算 $\\int_0^1 x^2 dx$'), structureSignature('求极限 $\\lim_{x\\to 0} \\frac{\\sin x}{x}$'))
})

test('概念重要性按被依赖次数计算，先修概念更靠前', () => {
  const depended = Object.keys(KNOWLEDGE_CONCEPTS).find((id) =>
    Object.values(KNOWLEDGE_CONCEPTS).some((concept) => concept.prerequisites.includes(id)))
  assert.ok(depended)
  assert.ok(conceptImportance(depended!) >= 1)
  const leaf = Object.keys(KNOWLEDGE_CONCEPTS).find((id) =>
    !Object.values(KNOWLEDGE_CONCEPTS).some((concept) => concept.prerequisites.includes(id)))
  assert.ok(leaf)
  assert.equal(conceptImportance(leaf!), 0)
})

test('诊断报告区分证据充分程度，并列出薄弱小节与建议', () => {
  const chapterIds = chapterWithPool('dlut', 2)
  const pool = buildDiagnosisPool({ universityId: 'dlut', chapterIds })
  const answers = pool.slice(0, 9).map((candidate, index) => ({
    candidate,
    correct: index % 3 !== 0,
    userAnswer: index % 3 !== 0 ? 'A' : 'B',
    assisted: false,
  }))
  const report = buildDiagnosisReport('session-1', 'dlut', answers, 100)
  assert.equal(report.total, 9)
  assert.equal(report.correct, answers.filter((item) => item.correct).length)
  assert.equal(report.evidenceLevel, 'sufficient')
  assert.ok(report.weakPoints.length > 0)
  assert.ok(report.suggestions.length > 0)
  assert.ok(report.findings.every((finding) => finding.total > 0))
  assert.ok(report.findings.some((finding) => finding.errorCategories.length > 0))
})

test('样本不足的诊断被标记为初步诊断，不给充分证据结论', () => {
  const chapterIds = chapterWithPool('dlut', 1)
  const pool = buildDiagnosisPool({ universityId: 'dlut', chapterIds })
  const answers = pool.slice(0, 3).map((candidate) => ({
    candidate,
    correct: true,
    userAnswer: 'A',
    assisted: false,
  }))
  const report = buildDiagnosisReport('session-2', 'dlut', answers, 100)
  assert.equal(report.evidenceLevel, 'preliminary')
  assert.match(report.evidenceNote, /初步诊断/)
})

test('提示后作答的诊断不算独立证据', () => {
  const chapterIds = chapterWithPool('dlut', 2)
  const pool = buildDiagnosisPool({ universityId: 'dlut', chapterIds })
  const answers = pool.slice(0, 9).map((candidate) => ({
    candidate, correct: true, userAnswer: 'A', assisted: true,
  }))
  const report = buildDiagnosisReport('session-3', 'dlut', answers, 100)
  assert.equal(report.evidenceLevel, 'preliminary')
  assert.match(report.evidenceNote, /仅包含 0 道独立作答/)
})

test('全对诊断不产生薄弱小节，并给出继续学习的建议', () => {
  const chapterIds = chapterWithPool('dlut', 2)
  const pool = buildDiagnosisPool({ universityId: 'dlut', chapterIds })
  const answers = pool.slice(0, 9).map((candidate) => ({
    candidate, correct: true, userAnswer: 'A', assisted: false,
  }))
  const report = buildDiagnosisReport('session-4', 'dlut', answers, 100)
  assert.equal(report.accuracy, 100)
  assert.equal(report.weakPoints.length, 0)
  assert.match(report.suggestions[0], /未发现明显薄弱环节/)
})

test('全错诊断把相关小节都标为薄弱环节', () => {
  const chapterIds = chapterWithPool('dlut', 2)
  const pool = buildDiagnosisPool({ universityId: 'dlut', chapterIds })
  const answers = pool.slice(0, 9).map((candidate) => ({
    candidate, correct: false, userAnswer: 'B', assisted: false,
  }))
  const report = buildDiagnosisReport('session-5', 'dlut', answers, 100)
  assert.equal(report.accuracy, 0)
  assert.ok(report.weakPoints.length > 0)
  assert.ok(report.findings.every((finding) => finding.correct === 0))
})

test('诊断中单题小节按证据不足处理，与 BKT 判定口径一致', () => {
  const chapterIds = chapterWithPool('dlut', 2)
  const pool = buildDiagnosisPool({ universityId: 'dlut', chapterIds })
  const report = buildDiagnosisReport('session-6', 'dlut', [
    { candidate: pool[0], correct: true, userAnswer: 'A', assisted: false },
  ], 100)
  assert.equal(report.findings[0].total, 1)
  assert.equal(report.findings[0].status, 'insufficient')
})

function groupBySection(pool: ReturnType<typeof buildDiagnosisPool>) {
  const groups = new Map<string, ReturnType<typeof buildDiagnosisPool>>()
  for (const candidate of pool) {
    groups.set(candidate.sectionId, [...(groups.get(candidate.sectionId) ?? []), candidate])
  }
  return [...groups.values()]
}

test('体检报告生成知识点热力图，并区分较好、薄弱与样本不足', () => {
  const chapterIds = chapterWithPool('dlut', 2)
  const pool = buildDiagnosisPool({ universityId: 'dlut', chapterIds })
  const groups = groupBySection(pool)
  const pair = groups.find((list) => list.length >= 2)!
  const other = groups.find((list) => list[0].sectionId !== pair[0].sectionId)!
  const answered = [...pair.slice(0, 2), other[0]]
  const report = buildDiagnosisReport('session-j1', 'dlut', answered.map((candidate) => ({
    candidate, correct: true, userAnswer: 'A', assisted: false,
  })), 100)
  assert.ok(report.conceptStates.length >= new Set(answered.flatMap((item) => item.conceptIds)).size)
  assert.ok(report.strongConcepts.length > 0)
  assert.ok(report.strongConcepts.every((item) =>
    item.wrongCount === 0 && item.evidenceCount >= BKT_THRESHOLDS.minimumEvidence))
  assert.ok(report.pendingConcepts.length > 0)
  assert.ok(report.pendingConcepts.every((item) =>
    item.wrongCount === 0 && item.evidenceCount < BKT_THRESHOLDS.minimumEvidence))
  assert.equal(report.weakConcepts.length, 0)
})

test('体检报告的优先学习清单把答错小节排前，并关联卡片、练习与先修关系', () => {
  const chapterIds = chapterWithPool('dlut', 2)
  const pool = buildDiagnosisPool({ universityId: 'dlut', chapterIds })
  const groups = groupBySection(pool)
  const target = groups.find((list) =>
    list.length >= 2 && list.some((item) => item.conceptIds.some((id) => (KNOWLEDGE_CONCEPTS[id]?.prerequisites.length ?? 0) > 0)))!
  const candidate = target.find((item) =>
    item.conceptIds.some((id) => (KNOWLEDGE_CONCEPTS[id]?.prerequisites.length ?? 0) > 0))!
  const sameSection = target.filter((item) => item.exercise.id !== candidate.exercise.id).slice(0, 2)
  const report = buildDiagnosisReport('session-j2', 'dlut', [
    { candidate, correct: false, userAnswer: 'B', assisted: false },
    ...sameSection.map((item, index) => ({ candidate: item, correct: index === 0, userAnswer: index === 0 ? 'A' : 'B', assisted: false })),
  ], 100)
  assert.ok(report.weakConcepts.length > 0)
  assert.ok(report.weakConcepts.every((item) => item.wrongCount > 0))
  assert.ok(report.priorityItems[0].wrongCount > 0)
  const item = report.priorityItems.find((entry) => entry.sectionId === candidate.sectionId)!
  assert.ok(item.cardIds.length > 0)
  assert.ok(item.exerciseIds.length > 0)
  assert.ok(item.prerequisiteTitles.length > 0)
  const sectionExercises = new Set(exercisesForSection(item.sectionId).map((exercise) => exercise.id))
  assert.ok(item.exerciseIds.every((id) => sectionExercises.has(id)))
})

test('提示后作答不进入知识点掌握度，热力图保持证据不足', () => {
  const pool = buildDiagnosisPool({ universityId: 'dlut', chapterIds: chapterWithPool('dlut', 1) })
  const report = buildDiagnosisReport('session-j3', 'dlut', [
    { candidate: pool[0], correct: true, userAnswer: 'A', assisted: true },
  ], 100)
  assert.ok(report.conceptStates.length > 0)
  assert.ok(report.conceptStates.every((item) =>
    item.probability === null && item.status === 'insufficient' && item.evidenceCount === 0))
  assert.equal(report.strongConcepts.length, 0)
  assert.ok(report.pendingConcepts.length > 0)
  assert.equal(report.priorityItems[0].probability, null)
  assert.equal(report.priorityItems[0].status, 'insufficient')
})

// ------------------------------------------------------------------ 错因

test('选择题错因按干扰项说明定位，不确定时归入尚无法确定', () => {
  const item = {
    kind: 'choice' as const,
    stem: '求导',
    options: [
      { id: 'A', text: 'x', misconception: '把常数项也求了导' },
      { id: 'B', text: '2x', misconception: '' },
    ],
    answer: 'B',
    analysis: ['解析'],
  }
  const hit = analyzeError(item, 'A')
  assert.equal(hit.category, 'concept')
  assert.ok(hit.confidence > 0)
  assert.ok(hit.basis.includes('把常数项也求了导'))
  const miss = analyzeError(item, 'B')
  assert.equal(miss.category, 'unknown')
  assert.equal(miss.needsUserProcess, true)
})

test('错因判定依据强度按启发式档位展示，不暴露伪精确百分比', () => {
  assert.equal(evidenceStrength(0.6), 'strong')
  assert.equal(evidenceStrength(0.55), 'strong')
  assert.equal(evidenceStrength(0.4), 'medium')
  assert.equal(evidenceStrength(0.35), 'medium')
  assert.equal(evidenceStrength(0.2), 'weak')
  assert.deepEqual(Object.values(EVIDENCE_STRENGTH_LABEL), ['强', '中', '弱'])
})

test('选择题在缺少干扰项说明时按选项文本结构给出可核验的错因', () => {
  const item = {
    kind: 'choice' as const,
    stem: '求极限',
    options: [
      { id: 'A', text: '1' },
      { id: 'B', text: '-1' },
      { id: 'C', text: '2' },
      { id: 'D', text: '0' },
    ],
    answer: 'A',
    analysis: [],
  }
  const sign = analyzeError(item, 'B')
  assert.equal(sign.category, 'notation')
  assert.ok(sign.basis.includes('-1') && sign.basis.includes('1'))
  const calculation = analyzeError(item, 'C')
  assert.equal(calculation.category, 'calculation')
  const unrelated = analyzeError({ ...item, options: [
    { id: 'A', text: '1' },
    { id: 'B', text: '无穷' },
  ] }, 'B')
  assert.equal(unrelated.category, 'unknown')
})

test('选择题作答记录为「字母+选项文本」时仍能定位到所选选项', () => {
  const item = {
    kind: 'choice' as const,
    stem: '求极限',
    options: [
      { id: 'A', text: '1', misconception: '把分子当成了 1' },
      { id: 'B', text: '2' },
    ],
    answer: 'B',
    analysis: [],
  }
  const hit = analyzeError(item, 'A（1）')
  assert.equal(hit.category, 'concept')
  assert.ok(hit.basis.includes('把分子当成了 1'))
})

test('区间端点开闭不同与未完成的乘法运算都能给出可核验的错因', () => {
  const domainItem = {
    kind: 'choice' as const,
    stem: '求定义域',
    options: [
      { id: 'A', text: '(1,2]' },
      { id: 'B', text: '[1,2]' },
    ],
    answer: 'A',
    analysis: [],
  }
  const domain = analyzeError(domainItem, 'B（[1,2]）')
  assert.equal(domain.category, 'domain')

  const calcItem = {
    kind: 'blank' as const,
    stem: '求梯度模',
    answer: '10',
    analysis: [],
  }
  const calc = analyzeError(calcItem, '1*0')
  assert.equal(calc.category, 'calculation')
})

test('填空题错因按可验证的典型错误答案匹配', () => {
  const item = {
    kind: 'blank' as const,
    stem: '求极限',
    answer: '1',
    accept: ['1'],
    analysis: ['注意正负号：容易写成 -1'],
  }
  const sign = analyzeError(item, '-1')
  assert.equal(sign.category, 'notation')
  assert.ok(sign.confidence > 0)
  const calculation = analyzeError({ ...item, analysis: [] }, '2')
  assert.equal(calculation.category, 'calculation')
  const partial = analyzeError({ ...item, analysis: [] }, '1.5')
  assert.ok(['calculation', 'condition', 'unknown'].includes(partial.category))
})

test('解答题在没有用户过程时不做任何错因结论', () => {
  const analysis = analyzeError({
    kind: 'solution',
    stem: '证明',
    solution: ['第一步', '第二步'],
  })
  assert.equal(analysis.category, 'unknown')
  assert.equal(analysis.stepLocated, false)
  assert.equal(analysis.needsUserProcess, true)
  assert.equal(analysis.confidence, 0)
})

test('有结构化步骤时定位首个不成立的步骤', () => {
  const located = locateFirstInvalidStep(['求导得 3x', '积分得 x^2'], ['求导得 2x', '积分得 x^2'])
  assert.ok(located)
  assert.equal(located.index, 0)
  assert.match(located.basis, /数值不同/)
  const analysis = analyzeError({
    kind: 'solution',
    stem: '证明',
    solution: ['求导得 2x', '积分得 x^2'],
  }, null, ['求导得 3x', '积分得 x^2'])
  assert.equal(analysis.category, 'calculation')
  assert.equal(analysis.stepLocated, true)
  assert.equal(analysis.stepIndex, 0)
})

test('用户过程与参考步骤写法不一致时不伪造自动定位结论', () => {
  const analysis = analyzeError({
    kind: 'proof',
    stem: '证明',
    solution: ['由罗尔定理，存在 ξ 使得 f\'(ξ)=0'],
  }, null, ['用中值定理可以知道结论成立'])
  assert.equal(analysis.category, 'unknown')
  assert.equal(analysis.stepLocated, false)
  assert.match(analysis.basis, /复核/)
})

test('机械核验只能给出三种结论，且开放式推导返回 unknown', () => {
  const reference = ['F(x)=x^2+1', 'F\'(x)=2x']
  assert.equal(verifyStep('F\'(x)=2x', reference).verdict, 'ok')
  assert.equal(verifyStep('F\'(x)=3x', reference).verdict, 'invalid')
  assert.equal(verifyStep('由拉格朗日中值定理知结论成立', reference).verdict, 'unknown')
  assert.equal(verifyStep('', reference).verdict, 'unknown')
})

test('错因分类关键词命中优先级稳定，缺信息时给出空分析', () => {
  assert.equal(classifyByText('遗漏了定义域条件')?.category, 'domain')
  assert.equal(classifyByText('没有分情况讨论')?.category, 'case')
  assert.equal(classifyByText('把公式记错了')?.category, 'formula')
  assert.equal(classifyByText(undefined), null)
  assert.equal(emptyAnalysis().category, 'unknown')
  assert.equal(emptyAnalysis().confidence, 0)
  assert.equal(matchBlankAnswer('', { kind: 'blank', stem: 'x' }), null)
  assert.equal(matchChoiceAnswer('Z', { kind: 'choice', stem: 'x' }), null)
})

// ------------------------------------------------------------------ 变式

test('变式题与原题考点一致但结构不同', () => {
  const universityId = 'dlut'
  const source = EXERCISES[universityId].find((exercise) => exercise.kind === 'choice' && !exercise.hidden)!
  const item = selectVariantItem(source, { universityId })
  assert.ok(item)
  assert.ok(item.reason.length > 0)
  if (item.kind === 'exercise') {
    assert.notEqual(item.exercise.id, source.id)
    assert.notEqual(structureSignature(item.exercise.stem), structureSignature(source.stem))
    assert.ok(item.exercise.kind === 'choice' || item.exercise.kind === 'blank')
    assert.ok(item.exercise.answer !== undefined && item.exercise.answer !== '')
    assert.notEqual(item.exercise.hidden, true)
  } else {
    assert.ok(item.question.id !== source.id)
  }
})

test('变式题不重复出题，用过的题会被排除', () => {
  const universityId = 'dlut'
  const source = EXERCISES[universityId].find((exercise) => exercise.kind === 'choice' && !exercise.hidden)!
  const first = selectVariantItem(source, { universityId })
  assert.ok(first)
  const firstId = first.kind === 'exercise' ? first.exercise.id : first.question.id
  const second = selectVariantItem(source, { universityId, usedIds: [firstId] })
  assert.ok(second)
  const secondId = second.kind === 'exercise' ? second.exercise.id : second.question.id
  assert.notEqual(secondId, firstId)
})

test('变式验证阶段：一次答对只记初步纠正，多次独立答对才记验证通过', () => {
  const base = { sourceExerciseId: 'ex-1', variantExerciseId: 'v-1', universityId: 'dlut', knowledgePointId: 'kp', at: 1 }
  assert.equal(variantStage([]).stage, 'uncorrected')
  const once = variantStage([{ ...base, id: 'r1', correct: true }])
  assert.equal(once.stage, 'correcting')
  assert.equal(once.label, '初步纠正')
  assert.match(once.note, /一次答对不足以/)
  const two = variantStage([
    { ...base, id: 'r1', correct: true },
    { ...base, id: 'r2', variantExerciseId: 'v-2', at: 2, correct: true },
  ])
  assert.equal(two.stage, 'verified')
  assert.equal(two.label, '多次独立验证通过')
  assert.equal(two.correctCount, 2)
})

test('变式题的知识点键与统一计算服务口径一致', () => {
  const universityId = 'dlut'
  const source = EXERCISES[universityId].find((exercise) => exercise.kind === 'choice')!
  const key = variantKnowledgePoint(source, universityId)
  const concepts = SECTION_CONCEPTS_BY_ID[universityId]?.[source.sectionId] ?? []
  if (concepts.length) assert.equal(key, concepts[0])
  else assert.equal(key, source.sectionId)
})

// ------------------------------------------------------------- 自适应引导

test('引导阶梯包含六个阶段，按已到达阶段推进', () => {
  const exercise = EXERCISES.dlut.find((item) => item.kind === 'solution' && (item.solution?.length ?? 0) > 0) as Exercise
  assert.ok(exercise)
  const ladder = buildGuideLadder(exercise, 0)
  assert.equal(ladder.stages.length, 6)
  assert.deepEqual(ladder.stages.map((item) => item.stage), GUIDE_STAGES)
  assert.equal(ladder.current, 'attempt')
  assert.ok(ladder.stages[0].content.length > 0)
  assert.equal(ladder.stages[5].content.length, 0)
  const later = buildGuideLadder(exercise, 5)
  assert.equal(later.current, 'solution')
  assert.ok(later.stages[5].content.length > 0)
})

test('提示使用情况区分独立解题与辅助解题', () => {
  assert.equal(summarizeGuideUsage(0, 0).mode, 'independent')
  assert.equal(summarizeGuideUsage(1, 0).mode, 'independent')
  assert.equal(summarizeGuideUsage(2, 1).mode, 'assisted')
  assert.match(summarizeGuideUsage(2, 1).label, /辅助解题/)
  assert.equal(summarizeGuideUsage(5, 4).mode, 'assisted')
})

test('引导核验对可核验步骤给出结论，对开放式推导不伪造判分', () => {
  const exercise = EXERCISES.dlut.find((item) => item.kind === 'solution' && (item.solution?.length ?? 0) > 0) as Exercise
  const reference = exercise.solution ?? exercise.analysis
  assert.ok(reference.length > 0)
  assert.equal(checkCurrentStep(exercise, reference[0]).verdict, 'ok')
  assert.equal(checkCurrentStep(exercise, '这里用了一个自创的方法来推导结论').verdict, 'unknown')
})

test('缺少提示与解析的题目不会虚构引导内容', () => {
  const bare: Exercise = {
    id: 'x', sectionId: 'dut-1-1', difficulty: 'basic', kind: 'choice',
    stem: '题目', analysis: [], source: 'test',
  }
  const ladder = buildGuideLadder(bare, 0)
  assert.equal(ladder.stages.find((item) => item.stage === 'hint1')!.available, false)
  assert.equal(ladder.stages.find((item) => item.stage === 'hint2')!.available, false)
  assert.equal(ladder.stages.find((item) => item.stage === 'key')!.available, false)
  assert.equal(ladder.stages.find((item) => item.stage === 'solution')!.available, false)
})

// -------------------------------------------------------------- 学习路径

test('学习路径推荐只使用真实资源，且每条都说明依据与薄弱环节', () => {
  const graph = KNOWLEDGE_GRAPHS.dlut
  const node = graph.nodes.find((item) => item.kind === 'knowledge' && item.sectionId &&
    exercisesForSection(item.sectionId).filter((exercise) => exercise.kind === 'choice').length >= 2)!
  assert.ok(node)
  const sectionId = node.sectionId!
  const choices = exercisesForSection(sectionId).filter((exercise) => exercise.kind === 'choice').slice(0, 2)
  const practice = {
    attempts: Object.fromEntries(choices.map((exercise, index) => [exercise.id, {
      exerciseId: exercise.id, universityId: 'dlut', sectionId,
      difficulty: exercise.difficulty, kind: exercise.kind, correct: index === 0,
      userAnswer: 'A', at: 100 + index,
    }])),
    wrong: {},
    marked: {},
  }
  const recommendations = recommendLearningPath(graph, { practice }, { limit: 8 })
  assert.ok(recommendations.length > 0)
  const evidenceBased = recommendations.filter((item) => item.basis === 'evidence')
  assert.ok(evidenceBased.length > 0)
  for (const item of recommendations) {
    assert.ok(item.why.length > 0)
    assert.ok(item.weakLink.length > 0)
    assert.ok(item.relation.length > 0)
    assert.ok(item.basis === 'evidence' || item.basis === 'inference')
    if (item.basis === 'inference') {
      assert.equal(item.probability, null)
      assert.equal(item.evidenceCount, 0)
      assert.match(item.basisNote, /推断/)
    }
    for (const cardId of item.cardIds) {
      assert.ok(exercisesForSection.length >= 0)
      assert.ok(item.sectionId)
    }
    for (const exerciseId of item.exerciseIds) {
      assert.ok(exercisesForSection(item.sectionId!).some((exercise) => exercise.id === exerciseId), exerciseId)
    }
  }
})

test('先修关系推断不会被当成掌握结论', () => {
  const graph = KNOWLEDGE_GRAPHS.dlut
  const recommendations = recommendLearningPath(graph, { practice: null }, { limit: 20 })
  for (const item of recommendations) {
    if (item.basis === 'inference') {
      assert.equal(item.probability, null)
      assert.equal(item.accuracy, null)
      assert.equal(item.evidenceCount, 0)
      assert.equal(item.status, 'insufficient')
    }
  }
})

test('推荐的知识卡片与专项练习都能在题库中找到', () => {
  const sectionId = Object.keys(SECTION_CONCEPTS_BY_ID.dlut).find((id) => exercisesForSection(id).length > 0)!
  const cards = pickCards('dlut', sectionId)
  const section = getCourse('dlut')!.chapters
    .flatMap((chapter) => chapter.sections)
    .find((item) => item.id === sectionId)!
  assert.ok(cards.length > 0)
  assert.ok(cards.every((id) => section.cards.some((card) => card.id === id)))
  const exercises = pickExercises('dlut', sectionId, [])
  assert.ok(exercises.length > 0)
  assert.ok(exercises.every((id) => exercisesForSection(sectionId).some((exercise) => exercise.id === id)))
})

// ------------------------------------------------------- 持久化与云同步兼容

test('学习引擎记录旧数据缺字段时按缺省补齐，不丢弃可解析部分', () => {
  const parsed = parseLearningEngineState({
    diagnoses: [{ id: 'd1', universityId: 'dlut', createdAt: 10, answers: [{ questionId: 'q1', correct: true, at: 11 }] }],
    variants: [{ id: 'v1', sourceExerciseId: 'a', variantExerciseId: 'b', correct: false, at: 12 }],
    guides: { 'ex-1': { updatedAt: 13 } },
  })
  assert.ok(parsed)
  assert.equal(parsed!.diagnoses.length, 1)
  assert.equal(parsed!.diagnoses[0].chapterIds.length, 0)
  assert.equal(parsed!.diagnoses[0].answers[0].independent, true)
  assert.equal(parsed!.variants.length, 1)
  assert.equal(parsed!.variants[0].universityId, '')
  assert.equal(parsed!.guides['ex-1'].hintsUsed, 0)
  assert.equal(parsed!.guides['ex-1'].exerciseId, 'ex-1')
  assert.equal(parseLearningEngineState(null), null)
  assert.equal(parseLearningEngineState('nope'), null)
})

test('损坏的单条记录不会让整份学习引擎数据作废', () => {
  const parsed = parseLearningEngineState({
    diagnoses: [
      { id: 'bad' },
      { id: 'good', universityId: 'dlut', createdAt: 10, answers: [] },
    ],
    variants: [{ id: 'v1' }],
  })
  assert.ok(parsed)
  assert.equal(parsed!.diagnoses.length, 1)
  assert.equal(parsed!.diagnoses[0].id, 'good')
  assert.equal(parsed!.variants.length, 0)
})

test('学习引擎记录编解码往返一致', () => {
  const state = {
    version: 1 as const,
    diagnoses: [{
      id: 'd1', universityId: 'dlut', chapterIds: ['dut-ch1'], createdAt: 10, completedAt: 20,
      questionIds: ['q1'], answers: [{
        questionId: 'q1', exerciseId: 'e1', sectionId: 'dut-1-1', knowledgePointId: 'section:dut-1-1',
        correct: true, independent: true, at: 15, kind: 'choice' as const, userAnswer: 'A',
      }],
    }],
    variants: [{ id: 'v1', sourceExerciseId: 'e1', variantExerciseId: 'e2', universityId: 'dlut', knowledgePointId: 'kp', correct: true, at: 30 }],
    guides: { 'e1': { exerciseId: 'e1', hintsUsed: 2, stage: 3, answeredIndependently: false, updatedAt: 40 } },
  }
  const records = engineSyncRecords(state)
  assert.equal(records.length, 3)
  assert.ok(records.some((item) => item.clientId.startsWith('engine-diagnosis:')))
  assert.ok(records.some((item) => item.clientId.startsWith('engine-variant:')))
  assert.ok(records.some((item) => item.clientId.startsWith('engine-guide:')))
  const restored = learningEngineStateFromRecords(records)
  assert.equal(restored.diagnoses.length, 1)
  assert.equal(restored.variants.length, 1)
  assert.equal(restored.guides.e1.hintsUsed, 2)
  assert.equal(restored.diagnoses[0].answers[0].userAnswer, 'A')
})

test('学习引擎记录沿用既有 practice 数据集，不新增同步数据集', () => {
  const data = localData()
  data.learningEngine = {
    version: 1,
    diagnoses: [],
    variants: [{ id: 'v1', sourceExerciseId: 'e1', variantExerciseId: 'e2', universityId: 'dlut', knowledgePointId: 'kp', correct: true, at: 30 }],
    guides: {},
  }
  const operations = localOperations(data, {})
  const engine = operations.filter((item) => item.clientId.startsWith('engine-'))
  assert.equal(engine.length, 1)
  assert.equal(engine[0].dataset, 'practice')
  assert.equal(engine[0].sourceDataset, 'learningEngine')
  assert.ok(!operations.some((item) => item.dataset === ('learningEngine' as never)))
})

test('云端合并能还原学习引擎记录，且不破坏既有数据集', () => {
  const local = localData()
  local.learningEngine = {
    version: 1,
    diagnoses: [],
    variants: [{ id: 'v1', sourceExerciseId: 'e1', variantExerciseId: 'e2', universityId: 'dlut', knowledgePointId: 'kp', correct: true, at: 30 }],
    guides: {},
  }
  const merged = mergeSnapshot(local, emptySnapshot(), { versions: {}, outbox: [] })
  assert.equal(merged.data.learningEngine?.variants.length, 1)
  assert.equal(merged.data.learningEngine?.variants[0].variantExerciseId, 'e2')
  // 既有数据集不受影响
  assert.deepEqual(merged.data.learning.studied, {})
  assert.deepEqual(merged.data.practice.attempts, {})
  assert.deepEqual(merged.data.practice.wrong, {})
})

test('云端已有的学习引擎记录会被合并回本地状态', () => {
  const local = localData()
  const snapshot: Snapshot = {
    ...emptySnapshot(),
    datasets: {
      ...emptySnapshot().datasets,
      practice: [{
        id: 'r1', clientId: 'engine-variant:v1', dataset: 'practice', sourceDataset: 'learningEngine',
        version: 1, deleted: false, clientUpdatedAt: new Date(30).toISOString(),
        payload: { id: 'v1', sourceExerciseId: 'e1', variantExerciseId: 'e2', universityId: 'dlut', knowledgePointId: 'kp', correct: true, at: 30 },
      }],
    },
  }
  const merged = mergeSnapshot(local, snapshot, { versions: {}, outbox: [] })
  assert.equal(merged.data.learningEngine?.variants.length, 1)
  assert.equal(merged.data.learningEngine?.variants[0].variantExerciseId, 'e2')
})

test('导入合并保留较新的一份学习引擎记录', () => {
  const current = {
    version: 1 as const,
    diagnoses: [{ id: 'd1', universityId: 'dlut', chapterIds: [], createdAt: 10, completedAt: 20, questionIds: [], answers: [] }],
    variants: [{ id: 'v1', sourceExerciseId: 'a', variantExerciseId: 'b', universityId: 'dlut', knowledgePointId: 'kp', correct: false, at: 10 }],
    guides: { 'e1': { exerciseId: 'e1', hintsUsed: 1, stage: 1, answeredIndependently: true, updatedAt: 10 } },
  }
  const imported = {
    version: 1 as const,
    diagnoses: [{ id: 'd1', universityId: 'dlut', chapterIds: [], createdAt: 10, completedAt: 30, questionIds: [], answers: [] }],
    variants: [{ id: 'v1', sourceExerciseId: 'a', variantExerciseId: 'b', universityId: 'dlut', knowledgePointId: 'kp', correct: true, at: 30 }],
    guides: { 'e1': { exerciseId: 'e1', hintsUsed: 3, stage: 3, answeredIndependently: false, updatedAt: 30 } },
  }
  const merged = mergeLearningEngineStates(current, imported)
  assert.equal(merged.diagnoses[0].completedAt, 30)
  assert.equal(merged.variants[0].correct, true)
  assert.equal(merged.guides.e1.hintsUsed, 3)
})

test('没有学习引擎段落的旧备份仍能正常合并，不影响既有记录', () => {
  const current = emptyLearningEngineState()
  const legacy = parseLearningEngineState({})
  assert.ok(legacy)
  const merged = mergeLearningEngineStates(current, legacy!)
  assert.equal(merged.diagnoses.length, 0)
  assert.equal(merged.variants.length, 0)
  assert.deepEqual(merged.guides, {})
})

// ----------------------------------------------------- 三套教材与无 AI 流程

test('三套教材的题库结构都能支撑诊断与变式流程', () => {
  for (const universityId of universities) {
    const course = getCourse(universityId)!
    const pool = EXERCISES[universityId] ?? []
    assert.ok(pool.length > 0, universityId)
    const objective = pool.filter((exercise) => exercise.kind === 'choice' || exercise.kind === 'blank')
    assert.ok(objective.length > 0, universityId)
    for (const exercise of objective.slice(0, 50)) {
      assert.ok(exercise.answer !== undefined && exercise.answer !== '', `${universityId}:${exercise.id}`)
      if (exercise.kind === 'choice') {
        assert.ok((exercise.options?.length ?? 0) >= 2)
      }
    }
    for (const chapter of course.chapters) {
      for (const section of chapter.sections) {
        assert.ok(course.chapters.some((c) => c.sections.some((s) => s.id === section.id)))
      }
    }
    // 三套教材都能建立图谱并给出节点状态
    const graph = KNOWLEDGE_GRAPHS[universityId]
    assert.ok(graph)
    const states = computeNodeStates(graph, { practice: null })
    assert.ok(Object.keys(states).length > 0)
    assert.ok(Object.values(states).every((state) => state.probability === null))
  }
})

test('未配置 AI 时学习流程仍然完整：诊断、错因、变式、引导都不依赖 AI', () => {
  const chapterIds = chapterWithPool('dlut', 2)
  const pool = buildDiagnosisPool({ universityId: 'dlut', chapterIds })
  const answers = pool.slice(0, 9).map((candidate) => ({
    candidate, correct: true, userAnswer: 'A', assisted: false,
  }))
  const report = buildDiagnosisReport('s', 'dlut', answers, 1)
  assert.equal(report.total, 9)
  assert.equal(report.evidenceLevel, 'sufficient')
  const error = analyzeError({ kind: 'choice', stem: 'x', answer: 'A', analysis: ['解析'] }, 'B')
  assert.ok(error.basis.length > 0)
  const source = EXERCISES.dlut.find((exercise) => exercise.kind === 'choice')!
  assert.ok(selectVariantItem(source, { universityId: 'dlut' }))
  const exercise = EXERCISES.dlut.find((item) => item.kind === 'solution')! as Exercise
  assert.equal(buildGuideLadder(exercise, 0).stages.length, 6)
  const graph = KNOWLEDGE_GRAPHS.dlut
  assert.ok(Array.isArray(recommendLearningPath(graph, { practice: null }, { limit: 3 })))
})
