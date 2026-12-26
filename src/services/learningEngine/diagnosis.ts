/**
 * 快速知识诊断。
 *
 * 选题原则（与需求一一对应）：
 * - 只从用户声明「已学习」的章节里抽题，不考查未学内容；
 * - 优先覆盖核心概念与重要先修知识（按被依赖次数衡量重要性）；
 * - 避免重复数学结构（按题干结构签名去重）；
 * - 混合基础 / 进阶 / 提升 / 考研四种难度；
 * - 根据前序答题结果动态调整后续题目（答错优先补同一概念与先修，答对优先升难度）；
 * - 只使用题库中已有、经过验证的题目，不临时生成新题。
 */

import { getCourse } from '@/data/courses'
import type { CourseChapter, CourseSection } from '@/data/types'
import { KNOWLEDGE_CONCEPTS } from '@/data/knowledgeGraphCatalog'
import { SECTION_CONCEPTS_BY_ID } from '@/data/knowledgeGraphSectionConcepts'
import { exercisesForSection } from '@/data/exercises'
import type { Exercise } from '@/data/exercises/types'
import { DIFFICULTY_ORDER } from '@/data/exercises/types'
import type { ExerciseDifficulty } from '@/data/exercises/types'
import { analyzeError } from './errorAnalysis'
import type { ErrorCategory } from './errorAnalysis'
import { sectionKey } from './knowledgeState'
import { assessEvidenceSet, BKT_THRESHOLDS } from './bkt'
import type { BktEvidence, BktEvidenceTier, BktStatus } from './bkt'
import { pickCards, pickExercises } from './learningPath'

export interface DiagnosisScope {
  universityId: string
  /** 用户声明已学习的章节 id。 */
  chapterIds: string[]
}

export interface DiagnosisCandidate {
  exercise: Exercise
  sectionId: string
  chapterId: string
  conceptIds: readonly string[]
  /** 题干结构签名：用于避免重复考查同一种数学结构。 */
  structureKey: string
  difficulty: ExerciseDifficulty
}

/** 被依赖次数：先修知识的覆盖优先级。 */
export function conceptImportance(conceptId: string): number {
  let count = 0
  for (const concept of Object.values(KNOWLEDGE_CONCEPTS)) {
    if (concept.prerequisites.includes(conceptId)) count += 1
  }
  return count
}

/** 题干结构签名：抽掉数字后取前 48 个字符。 */
export function structureSignature(stem: string): string {
  return stem
    .replace(/\d+(?:\.\d+)?/g, '#')
    .replace(/[（(][^）)]*[）)]/g, '')
    .replace(/\s+/g, '')
    .slice(0, 48)
}

function chapterSections(universityId: string, chapterIds: readonly string[]): CourseSection[] {
  const course = getCourse(universityId)
  if (!course) return []
  const wanted = new Set(chapterIds)
  const chapters: CourseChapter[] = course.chapters.filter((chapter) => wanted.has(chapter.id))
  return chapters.flatMap((chapter) => chapter.sections)
}

/** 诊断题池：只包含客观题（选择 / 填空），解答与证明题不做自动判分。 */
export function buildDiagnosisPool(scope: DiagnosisScope): DiagnosisCandidate[] {
  const assignments = SECTION_CONCEPTS_BY_ID[scope.universityId] ?? {}
  const pool: DiagnosisCandidate[] = []
  for (const section of chapterSections(scope.universityId, scope.chapterIds)) {
    const conceptIds = assignments[section.id] ?? []
    for (const exercise of exercisesForSection(section.id)) {
      if (exercise.hidden) continue
      if (exercise.kind !== 'choice' && exercise.kind !== 'blank') continue
      pool.push({
        exercise,
        sectionId: section.id,
        chapterId: section.chapterId,
        conceptIds,
        structureKey: structureSignature(exercise.stem),
        difficulty: exercise.difficulty,
      })
    }
  }
  return pool
}

export interface DiagnosisAnswerSummary {
  candidate: DiagnosisCandidate
  correct: boolean
}

export interface DiagnosisSelectionOptions {
  count?: number
  /** 已经出现过的题目 id，避免重复出题。 */
  answeredIds?: readonly string[]
  /** 本次诊断的总题数上限；已答满时不再出题。 */
  maxTotal?: number
  random?: () => number
}

/** 难度配比：基础 2 / 进阶 3 / 提升 2 / 考研 2（按总数等比缩放）。 */
function difficultyQuota(count: number): Record<ExerciseDifficulty, number> {
  const ratio: Record<ExerciseDifficulty, number> = {
    basic: 0.22,
    intermediate: 0.33,
    advanced: 0.22,
    exam: 0.23,
  }
  const quota = { basic: 0, intermediate: 0, advanced: 0, exam: 0 }
  let assigned = 0
  for (const key of DIFFICULTY_ORDER) {
    const value = Math.max(0, Math.round(count * ratio[key]))
    quota[key] = value
    assigned += value
  }
  let index = 0
  while (assigned < count) {
    quota[DIFFICULTY_ORDER[index % DIFFICULTY_ORDER.length]] += 1
    assigned += 1
    index += 1
  }
  return quota
}

/**
 * 动态选取下一道诊断题。
 *
 * @param history 已作答记录，用于根据前序表现调整后续选题
 */
export function selectDiagnosisQuestion(
  pool: readonly DiagnosisCandidate[],
  history: readonly DiagnosisAnswerSummary[],
  options: DiagnosisSelectionOptions = {},
): DiagnosisCandidate | undefined {
  const count = options.count ?? 9
  const random = options.random ?? Math.random
  const answered = new Set(options.answeredIds ?? history.map((item) => item.candidate.exercise.id))
  if (options.maxTotal !== undefined && history.length >= options.maxTotal) return undefined
  const remaining = pool.filter((candidate) => !answered.has(candidate.exercise.id))
  if (!remaining.length) return undefined

  const quota = difficultyQuota(count)
  const used = new Map<string, number>()
  for (const item of history) {
    const key = item.candidate.difficulty
    used.set(key, (used.get(key) ?? 0) + 1)
  }

  const structures = new Set(history.map((item) => item.candidate.structureKey))
  const coveredSections = new Set(history.map((item) => item.candidate.sectionId))
  const coveredConcepts = new Set(history.flatMap((item) => item.candidate.conceptIds))
  const last = history[history.length - 1]

  const scored = remaining.map((candidate) => {
    let score = 0
    // 概念重要性：越是重要先修越优先
    const importance = candidate.conceptIds.reduce((max, id) => Math.max(max, conceptImportance(id)), 0)
    score += importance * 3
    // 覆盖新的小节 / 新的概念
    if (!coveredSections.has(candidate.sectionId)) score += 8
    const novelConcept = candidate.conceptIds.some((id) => !coveredConcepts.has(id))
    if (novelConcept) score += 6
    // 难度配比：超出配比的难度降权，欠配额的提权
    const usedCount = used.get(candidate.difficulty) ?? 0
    const target = quota[candidate.difficulty] ?? 0
    score += usedCount < target ? 6 : -6
    // 结构重复降权
    if (structures.has(candidate.structureKey)) score -= 12
    // 自适应：前序表现
    if (last) {
      const sameSection = last.candidate.sectionId === candidate.sectionId
      const sameConcept = candidate.conceptIds.some((id) => last.candidate.conceptIds.includes(id))
      if (!last.correct) {
        // 答错：优先补同一概念（更基础的题）或其先修所在的小节
        if (sameSection) score += 10
        if (sameConcept) score += 8
        const difficultyGap =
          DIFFICULTY_ORDER.indexOf(candidate.difficulty) - DIFFICULTY_ORDER.indexOf(last.candidate.difficulty)
        if (difficultyGap < 0) score += 6
      } else {
        // 答对：优先在同概念上提高难度
        if (sameConcept) score += 4
        const difficultyGap =
          DIFFICULTY_ORDER.indexOf(candidate.difficulty) - DIFFICULTY_ORDER.indexOf(last.candidate.difficulty)
        if (difficultyGap > 0) score += 3
      }
    }
    score += random() * 1.5
    return { candidate, score }
  })

  scored.sort((a, b) => b.score - a.score)
  return scored[0]?.candidate
}

/** 一次性生成完整诊断卷（8–10 题），兼顾覆盖度与难度配比。 */
export function buildDiagnosisPaper(
  scope: DiagnosisScope,
  options: DiagnosisSelectionOptions = {},
): DiagnosisCandidate[] {
  const count = Math.min(10, Math.max(8, options.count ?? 9))
  const pool = buildDiagnosisPool(scope)
  const history: DiagnosisAnswerSummary[] = []
  const answeredIds = new Set(options.answeredIds ?? [])
  const selected: DiagnosisCandidate[] = []
  while (selected.length < count) {
    const next = selectDiagnosisQuestion(pool, history, {
      count,
      answeredIds: [...answeredIds],
      random: options.random,
    })
    if (!next) break
    selected.push(next)
    answeredIds.add(next.exercise.id)
    // 构造纸时按「已作答且正确」推进，用于难度与结构的配平
    history.push({ candidate: next, correct: true })
  }
  return selected
}

export interface DiagnosisFinding {
  sectionId: string
  sectionTitle: string
  conceptIds: string[]
  conceptTitles: string[]
  total: number
  correct: number
  errorCategories: { category: ErrorCategory; count: number }[]
  status: BktStatus
  comment: string
}

/** 知识点级模型状态：概率来自 BKT，未经人群校准，只作为同一口径下的相对参考。 */
export interface DiagnosisConceptState {
  conceptId: string
  title: string
  sectionIds: string[]
  status: BktStatus
  probability: number | null
  accuracy: number | null
  correctCount: number
  wrongCount: number
  evidenceCount: number
  evidenceTier: BktEvidenceTier
}

/** 优先学习清单条目：掌握概率 + 知识依赖 + 可直达的卡片 / 练习入口。 */
export interface DiagnosisPriorityItem {
  sectionId: string
  sectionTitle: string
  chapterTitle: string
  status: BktStatus
  probability: number | null
  accuracy: number | null
  correctCount: number
  wrongCount: number
  evidenceCount: number
  weakConceptTitles: string[]
  prerequisiteTitles: string[]
  dependentTitles: string[]
  cardIds: string[]
  exerciseIds: string[]
}

export interface DiagnosisReport {
  sessionId: string
  universityId: string
  createdAt: number
  total: number
  correct: number
  accuracy: number
  /** 证据充分程度：初步诊断与充分证据分开呈现。 */
  evidenceLevel: 'preliminary' | 'sufficient'
  evidenceNote: string
  findings: DiagnosisFinding[]
  weakPoints: { sectionId: string; title: string; reason: string }[]
  suggestions: string[]
  /** 本次诊断覆盖到的知识点状态（热力图数据源）。 */
  conceptStates: DiagnosisConceptState[]
  /** 证据支持且全部答对的知识点。 */
  strongConcepts: DiagnosisConceptState[]
  /** 出现错误作答的知识点。 */
  weakConcepts: DiagnosisConceptState[]
  /** 独立证据不足两条、暂不能下结论的知识点。 */
  pendingConcepts: DiagnosisConceptState[]
  /** 优先学习清单：按掌握概率、证据充分程度与先修依赖排序。 */
  priorityItems: DiagnosisPriorityItem[]
}

export interface DiagnosisReportAnswer {
  candidate: DiagnosisCandidate
  correct: boolean
  userAnswer: string
  assisted: boolean
  at?: number
}

const STATUS_LABEL: Record<BktStatus, string> = {
  mastered: '已掌握',
  presumed: '推定掌握',
  consolidate: '待巩固',
  insufficient: '证据不足',
}

/** 汇总诊断结果并生成报告。 */
export function buildDiagnosisReport(
  sessionId: string,
  universityId: string,
  answers: readonly DiagnosisReportAnswer[],
  createdAt: number,
): DiagnosisReport {
  const total = answers.length
  const correct = answers.filter((item) => item.correct).length
  const bySection = new Map<string, DiagnosisFinding>()
  for (const answer of answers) {
    const { candidate } = answer
    let finding = bySection.get(candidate.sectionId)
    if (!finding) {
      const section = getCourse(universityId)?.chapters
        .flatMap((chapter) => chapter.sections)
        .find((item) => item.id === candidate.sectionId)
      finding = {
        sectionId: candidate.sectionId,
        sectionTitle: section ? `${section.number} ${section.title}` : candidate.sectionId,
        conceptIds: [...candidate.conceptIds],
        conceptTitles: candidate.conceptIds.map((id) => KNOWLEDGE_CONCEPTS[id]?.title ?? id),
        total: 0,
        correct: 0,
        errorCategories: [],
        status: 'insufficient',
        comment: '',
      }
      bySection.set(candidate.sectionId, finding)
    }
    finding.total += 1
    if (answer.correct) {
      finding.correct += 1
      continue
    }
    const analysis = analyzeError(
      {
        kind: candidate.exercise.kind === 'choice' ? 'choice' : 'blank',
        stem: candidate.exercise.stem,
        options: candidate.exercise.options?.map((text, index) => ({ id: String.fromCharCode(65 + index), text })),
        answer: candidate.exercise.answer,
        accept: candidate.exercise.accept,
        analysis: candidate.exercise.analysis,
      },
      answer.userAnswer,
    )
    const hit = finding.errorCategories.find((item) => item.category === analysis.category)
    if (hit) hit.count += 1
    else finding.errorCategories.push({ category: analysis.category, count: 1 })
  }

  const independent = answers.filter((item) => !item.assisted).length
  const evidenceLevel: 'preliminary' | 'sufficient' = independent >= 8 ? 'sufficient' : 'preliminary'
  const evidenceNote = evidenceLevel === 'sufficient'
    ? `本次诊断包含 ${independent} 道独立作答，证据较充分，可以作为相关章节的初步掌握依据。`
    : `本次诊断仅包含 ${independent} 道独立作答，属于初步诊断，结论需继续练习验证。`

  const findings = [...bySection.values()].map((finding) => {
    const ratio = finding.total ? finding.correct / finding.total : 0
    // 与 BKT 判定保持同一口径：本次诊断内证据条数不足时只判「证据不足」。
    const status: BktStatus = finding.total < BKT_THRESHOLDS.minimumEvidence
      ? 'insufficient'
      : ratio >= 0.85 ? 'presumed' : 'consolidate'
    const worst = [...finding.errorCategories].sort((a, b) => b.count - a.count)[0]
    finding.status = status
    finding.comment = worst
      ? `本小节 ${finding.total} 题错 ${finding.total - finding.correct} 题，主要错因倾向「${ERROR_LABEL[worst.category]}」。`
      : `本小节 ${finding.total} 题正确 ${finding.correct} 题。`
    return finding
  })

  const weakPoints = findings
    .filter((finding) => finding.correct < finding.total)
    .map((finding) => ({
      sectionId: finding.sectionId,
      title: finding.sectionTitle,
      reason: finding.comment,
    }))

  const suggestions: string[] = []
  for (const finding of findings) {
    if (finding.correct === finding.total) continue
    suggestions.push(`重做「${finding.sectionTitle}」的课后练习，重点关注${finding.conceptTitles.join('、')}。`)
  }
  if (!suggestions.length) suggestions.push('本次诊断未发现明显薄弱环节，可继续学习后续章节。')

  // 知识点级状态：复用统一 BKT 口径，概率为模型估计；证据不足时不给掌握结论。
  const assignments = SECTION_CONCEPTS_BY_ID[universityId] ?? {}
  const course = getCourse(universityId)
  const chapterBySection = new Map<string, string>()
  const chapterTitles = new Map<string, string>()
  for (const chapter of course?.chapters ?? []) {
    chapterTitles.set(chapter.id, `第${chapter.number}章 ${chapter.title}`)
    for (const section of chapter.sections) chapterBySection.set(section.id, chapter.id)
  }
  const conceptSections = new Map<string, Set<string>>()
  const conceptEvidence = new Map<string, BktEvidence[]>()
  answers.forEach((answer, index) => {
    for (const conceptId of answer.candidate.conceptIds) {
      const sections = conceptSections.get(conceptId) ?? new Set<string>()
      sections.add(answer.candidate.sectionId)
      conceptSections.set(conceptId, sections)
      const list = conceptEvidence.get(conceptId) ?? []
      list.push({
        questionId: answer.candidate.exercise.id,
        knowledgePointId: conceptId,
        correct: answer.correct,
        independent: !answer.assisted,
        at: answer.at ?? createdAt + index,
        kind: answer.candidate.exercise.kind === 'choice' ? 'choice' : 'blank',
      })
      conceptEvidence.set(conceptId, list)
    }
  })
  // 已考查小节内未被抽中的知识点也列入范围，归入「样本不足待诊断」。
  for (const sectionId of new Set(answers.map((answer) => answer.candidate.sectionId))) {
    for (const conceptId of assignments[sectionId] ?? []) {
      if (!conceptSections.has(conceptId)) conceptSections.set(conceptId, new Set([sectionId]))
    }
  }
  const conceptStates: DiagnosisConceptState[] = []
  for (const [conceptId, sections] of conceptSections) {
    const state = assessEvidenceSet(conceptEvidence.get(conceptId) ?? [], conceptId)
    conceptStates.push({
      conceptId,
      title: KNOWLEDGE_CONCEPTS[conceptId]?.title ?? conceptId,
      sectionIds: [...sections],
      status: state.status,
      probability: state.probability,
      accuracy: state.accuracy,
      correctCount: state.correctCount,
      wrongCount: state.wrongCount,
      evidenceCount: state.evidenceCount,
      evidenceTier: state.evidenceTier,
    })
  }
  const strongConcepts = conceptStates.filter(
    (item) => item.wrongCount === 0 && item.evidenceCount >= BKT_THRESHOLDS.minimumEvidence,
  )
  const weakConcepts = conceptStates
    .filter((item) => item.wrongCount > 0)
    .sort((a, b) => b.wrongCount - a.wrongCount || (a.probability ?? 0) - (b.probability ?? 0))
  const pendingConcepts = conceptStates.filter(
    (item) => item.wrongCount === 0 && item.evidenceCount < BKT_THRESHOLDS.minimumEvidence,
  )

  // 优先学习清单：按掌握概率 + 知识依赖排序，附带可直达的卡片与练习。
  const priorityItems: DiagnosisPriorityItem[] = findings.map((finding) => {
    const sectionAnswers = answers.filter((item) => item.candidate.sectionId === finding.sectionId)
    const evidence: BktEvidence[] = sectionAnswers.map((item, index) => ({
      questionId: item.candidate.exercise.id,
      knowledgePointId: finding.sectionId,
      correct: item.correct,
      independent: !item.assisted,
      at: item.at ?? createdAt + index,
      kind: item.candidate.exercise.kind === 'choice' ? 'choice' : 'blank',
    }))
    const state = assessEvidenceSet(evidence, finding.sectionId)
    const conceptIds = [...new Set(sectionAnswers.flatMap((item) => [...item.candidate.conceptIds]))]
    const weakConceptTitles = conceptIds
      .map((id) => conceptStates.find((item) => item.conceptId === id))
      .filter((item): item is DiagnosisConceptState => !!item && item.wrongCount > 0)
      .map((item) => item.title)
    const prerequisites = new Set<string>()
    const dependents = new Set<string>()
    for (const conceptId of conceptIds) {
      const concept = KNOWLEDGE_CONCEPTS[conceptId]
      if (!concept) continue
      for (const id of concept.prerequisites) {
        const title = KNOWLEDGE_CONCEPTS[id]?.title
        if (title) prerequisites.add(title)
      }
      for (const other of Object.values(KNOWLEDGE_CONCEPTS)) {
        if (other.prerequisites.includes(conceptId)) dependents.add(other.title)
      }
    }
    return {
      sectionId: finding.sectionId,
      sectionTitle: finding.sectionTitle,
      chapterTitle: chapterTitles.get(chapterBySection.get(finding.sectionId) ?? '') ?? '',
      status: state.status,
      probability: state.probability,
      accuracy: state.accuracy,
      correctCount: state.correctCount,
      wrongCount: state.wrongCount,
      evidenceCount: state.evidenceCount,
      weakConceptTitles,
      prerequisiteTitles: [...prerequisites].slice(0, 4),
      dependentTitles: [...dependents].slice(0, 4),
      cardIds: pickCards(universityId, finding.sectionId, 3),
      exerciseIds: pickExercises(universityId, finding.sectionId, [], 3),
    }
  })
  const priorityRank = (item: DiagnosisPriorityItem): number => {
    if (item.wrongCount > 0) return 0
    if (item.evidenceCount < BKT_THRESHOLDS.minimumEvidence) return 1
    return 2
  }
  priorityItems.sort(
    (a, b) => priorityRank(a) - priorityRank(b)
      || (a.probability ?? -1) - (b.probability ?? -1)
      || b.wrongCount - a.wrongCount,
  )

  return {
    sessionId,
    universityId,
    createdAt,
    total,
    correct,
    accuracy: total ? Math.round((correct / total) * 100) : 0,
    evidenceLevel,
    evidenceNote,
    findings,
    weakPoints,
    suggestions,
    conceptStates,
    strongConcepts,
    weakConcepts,
    pendingConcepts,
    priorityItems,
  }
}

const ERROR_LABEL: Record<ErrorCategory, string> = {
  concept: '概念理解错误',
  formula: '公式使用错误',
  condition: '定理条件遗漏',
  calculation: '计算错误',
  notation: '符号错误',
  domain: '定义域或参数范围错误',
  method: '解题方法选择错误',
  case: '分类讨论遗漏',
  reasoning: '推理及证明错误',
  unknown: '尚无法确定',
}

/** 诊断作答回填到统一计算服务的证据键。 */
export function diagnosisEvidenceKey(sectionId: string): string {
  return sectionKey(sectionId)
}

export { STATUS_LABEL as DIAGNOSIS_STATUS_LABEL }
