/**
 * 统一知识状态计算服务。
 *
 * 把三类历史作答合并成同一套「证据」口径，再交给贝叶斯知识追踪计算：
 * 1. 随机题库的历史作答（沿用旧 learningAttempts 的知识点口径，兼容旧记录）；
 * 2. 课后练习 / 跨教材精选的作答记录；
 * 3. 快速诊断与变式验证产生的作答记录。
 *
 * 关键约束：
 * - 没有作答证据的知识点不产生任何掌握概率（probability 保持 null）。
 * - 解答 / 证明题为主观自评，只记录辅助作答次数，不进入客观掌握度。
 * - 同一事件不会被重复计算（做题记录按唯一键去重）。
 */

import { learningAttempts } from '@/quiz/masteryCalculator'
import type { QuizAttempt, QuizQuestion } from '@/quiz/types'
import type { PracticeState } from '@/services/practice'
import { assessBkt, assessEvidenceSet, emptyBktState } from './bkt'
import type {
  BktEvidence,
  BktEvidenceTier,
  BktItemKind,
  BktKnowledgeState,
  BktStatus,
} from './bkt'
import { KNOWLEDGE_CONCEPTS } from '@/data/knowledgeGraphCatalog'
import { SECTION_CONCEPTS_BY_ID } from '@/data/knowledgeGraphSectionConcepts'
import type { KnowledgeGraph } from '@/data/knowledgeGraphTypes'

export const SECTION_KEY_PREFIX = 'section:'

/** 小节级证据键。三套教材的小节 id 天然不重叠，可以直接合并统计。 */
export function sectionKey(sectionId: string): string {
  return `${SECTION_KEY_PREFIX}${sectionId}`
}

export function isSectionKey(key: string): boolean {
  return key.startsWith(SECTION_KEY_PREFIX)
}

export function sectionIdFromKey(key: string): string {
  return key.slice(SECTION_KEY_PREFIX.length)
}

function quizKind(question: QuizQuestion | undefined): BktItemKind {
  if (!question) return 'choice'
  if (question.kind === 'choice') return 'choice'
  if (question.kind === 'truefalse') return 'truefalse'
  return question.kind === 'proof' ? 'proof' : 'solution'
}

export interface EvidenceSources {
  /** 随机题库的历史作答 */
  quizAttempts?: readonly QuizAttempt[]
  /** 随机题库题目（用于还原题型与知识点） */
  quizBank?: readonly QuizQuestion[]
  /** 课后练习记录 */
  practice?: PracticeState | null
  /** 诊断 / 变式验证等新增证据 */
  extra?: readonly BktEvidence[]
}

/**
 * 采集全部作答证据。
 *
 * 去重规则：
 * - 随机题库：只取首次作答，同一题重复练习不重复计数；
 * - 课后练习：每个练习 id 只保留最后一次作答；
 * - 新增证据：按 questionId + at 去重。
 */
export function collectEvidence(sources: EvidenceSources): BktEvidence[] {
  const evidence: BktEvidence[] = []
  const seen = new Set<string>()

  const attempts = sources.quizAttempts ?? []
  const bank = sources.quizBank ?? []
  if (attempts.length && bank.length) {
    const byId = new Map(bank.map((question) => [question.id, question]))
    const records = learningAttempts([...attempts], [...bank])
    for (const record of records) {
      // 只有首次作答进入客观掌握度：重复练习不重复计算，
      // 与旧口径 calculateMastery（只用 is_first_attempt）保持一致。
      if (!record.is_first_attempt) continue
      const key = `quiz:${record.question_id}:${record.timestamp}:${record.selected_answer}`
      if (seen.has(key)) continue
      seen.add(key)
      evidence.push({
        questionId: record.question_id,
        knowledgePointId: record.knowledge_point_id,
        correct: record.is_correct,
        independent: true,
        at: record.timestamp,
        kind: quizKind(byId.get(record.question_id)),
        origin: 'practice',
      })
    }
  }

  const practice = sources.practice
  if (practice) {
    for (const attempt of Object.values(practice.attempts)) {
      const key = `exercise:${attempt.exerciseId}`
      if (seen.has(key)) continue
      seen.add(key)
      const objective = attempt.kind === 'choice' || attempt.kind === 'blank'
      evidence.push({
        questionId: attempt.exerciseId,
        knowledgePointId: sectionKey(attempt.sectionId),
        correct: attempt.correct,
        // 解答 / 证明题为主观自评，不作为客观证据
        independent: objective,
        at: attempt.at,
        kind: attempt.kind as BktItemKind,
        origin: 'practice',
      })
    }
    for (const item of Object.values(practice.wrong)) {
      // 手动收藏的解答题没有客观对错，不当作错误证据
      if (item.manual) continue
      if (practice.attempts[item.exerciseId]) continue
      const key = `wrong:${item.exerciseId}`
      if (seen.has(key)) continue
      seen.add(key)
      evidence.push({
        questionId: item.exerciseId,
        knowledgePointId: sectionKey(item.sectionId),
        correct: false,
        independent: true,
        at: item.lastWrongAt,
        kind: item.kind as BktItemKind,
        origin: 'review',
      })
    }
  }

  for (const item of sources.extra ?? []) {
    const key = `extra:${item.questionId}:${item.at}:${item.knowledgePointId}`
    if (seen.has(key)) continue
    seen.add(key)
    evidence.push({ ...item })
  }

  return evidence
}

/**
 * 计算知识点状态。
 * @param scope 需要给出状态的知识点 id 列表；其中没有证据的会返回「证据不足」。
 */
export function computeKnowledgeStates(
  sources: EvidenceSources,
  scope?: readonly string[],
): Record<string, BktKnowledgeState> {
  const states = assessBkt(collectEvidence(sources))
  for (const id of scope ?? []) {
    if (!states[id]) states[id] = emptyBktState(id)
  }
  return states
}

/** 一个 canonical concept 对应的全部证据键：题目标签 + 三套教材中讲授它的小节。 */
export function conceptEvidenceIds(conceptId: string): string[] {
  const ids = [...(KNOWLEDGE_CONCEPTS[conceptId]?.quizTopics ?? [])]
  for (const assignments of Object.values(SECTION_CONCEPTS_BY_ID)) {
    for (const [sectionId, concepts] of Object.entries(assignments)) {
      if (concepts.includes(conceptId)) ids.push(sectionKey(sectionId))
    }
  }
  return [...new Set(ids)]
}

/** canonical concept 状态：跨教材合并同一概念的证据。 */
export function computeConceptStates(
  sources: EvidenceSources,
): Record<string, BktKnowledgeState> {
  const evidence = collectEvidence(sources)
  const states: Record<string, BktKnowledgeState> = {}
  for (const conceptId of Object.keys(KNOWLEDGE_CONCEPTS)) {
    const ids = new Set(conceptEvidenceIds(conceptId))
    const matched = evidence.filter((item) => ids.has(item.knowledgePointId))
    states[conceptId] = matched.length
      ? assessEvidenceSet(matched, conceptId)
      : emptyBktState(conceptId)
  }
  return states
}

export interface NodeKnowledgeState {
  nodeId: string
  status: BktStatus
  probability: number | null
  accuracy: number | null
  correct: number
  wrong: number
  evidenceCount: number
  evidenceTier: BktEvidenceTier
  assistedCount: number
  topics: string[]
}

/** 节点聚合口径：知识点节点取自身题目标签 + 所属小节；章节节点取下属小节；公式 / 定理节点取父小节。 */
export function nodeEvidenceIds(graph: KnowledgeGraph, nodeId: string): string[] {
  const node = graph.nodes.find((item) => item.id === nodeId)
  if (!node) return []
  if (node.kind === 'chapter') {
    const ids = new Set<string>()
    for (const section of graph.nodes.filter((item) => item.kind === 'knowledge' && item.chapterId === node.chapterId)) {
      for (const id of nodeEvidenceIds(graph, section.id)) ids.add(id)
    }
    return [...ids]
  }
  const ids = new Set<string>(node.quizTopics)
  if (node.sectionId) ids.add(sectionKey(node.sectionId))
  return [...ids]
}

/** 图谱节点级知识状态。 */
export function computeNodeStates(
  graph: KnowledgeGraph,
  sources: EvidenceSources | readonly BktEvidence[],
): Record<string, NodeKnowledgeState> {
  const evidence = Array.isArray(sources)
    ? [...sources]
    : collectEvidence(sources as EvidenceSources)
  const result: Record<string, NodeKnowledgeState> = {}
  for (const node of graph.nodes) {
    if (node.kind !== 'knowledge' && node.kind !== 'chapter' && node.kind !== 'formula' && node.kind !== 'theorem') continue
    const ids = new Set(nodeEvidenceIds(graph, node.id))
    const matched = evidence.filter((item) => ids.has(item.knowledgePointId))
    const state = matched.length
      ? assessEvidenceSet(matched, node.id)
      : emptyBktState(node.id)
    result[node.id] = {
      nodeId: node.id,
      status: state.status,
      probability: state.probability,
      accuracy: state.accuracy,
      correct: state.correctCount,
      wrong: state.wrongCount,
      evidenceCount: state.evidenceCount,
      evidenceTier: state.evidenceTier,
      assistedCount: state.assistedCount,
      topics: [...node.quizTopics],
    }
  }
  return result
}

/** 距离下一个状态门槛还差多少条独立证据。 */
export function remainingEvidence(status: BktStatus, evidenceCount: number): number {
  if (status === 'mastered') return 0
  if (status === 'presumed') return Math.max(0, 3 - evidenceCount)
  if (status === 'consolidate') return Math.max(0, 2 - evidenceCount)
  return Math.max(0, 2 - evidenceCount)
}
