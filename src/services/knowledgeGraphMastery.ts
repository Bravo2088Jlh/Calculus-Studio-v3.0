import type { PracticeState } from '@/services/practice'
import { calculateMastery, learningAttempts } from '@/quiz/masteryCalculator'
import type { LearningAttempt } from '@/quiz/masteryCalculator'
import type { QuizAttempt, QuizQuestion } from '@/quiz/types'
import type {
  GraphMastery,
  GraphMasteryMap,
  KnowledgeGraph,
  KnowledgeGraphNode,
  LearningPathStep,
} from '@/data/knowledgeGraphTypes'
import { BKT_STATUS_LABEL } from './learningEngine/bkt'
import type { BktEvidence } from './learningEngine/bkt'
import { computeNodeStates, remainingEvidence } from './learningEngine/knowledgeState'
import type { NodeKnowledgeState } from './learningEngine/knowledgeState'

/**
 * 旧口径的样本门槛（30 道首次作答）已不再作为解锁条件。
 * 现在按贝叶斯证据条数与证据充分程度给出「已掌握 / 推定掌握 / 待巩固 / 证据不足」四态。
 */
export const GRAPH_MINIMUM_SAMPLES = 30

export interface KnowledgeGraphSummary {
  total: number
  chapters: number
  knowledge: number
  formulas: number
  theorems: number
  assessed: number
  unassessed: number
  consolidate: number
  presumed: number
  mastered: number
}

export interface GraphAssessmentExtras {
  practice?: PracticeState | null
  /** 诊断与变式验证产生的证据。 */
  engine?: readonly BktEvidence[]
}

function toGraphMastery(node: KnowledgeGraphNode, state: NodeKnowledgeState): GraphMastery {
  return {
    status: state.status,
    score: state.probability === null ? null : Math.round(state.probability * 100),
    probability: state.probability,
    total: state.evidenceCount,
    correct: state.correct,
    accuracy: state.accuracy === null ? 0 : Math.round(state.accuracy * 100),
    remaining: remainingEvidence(state.status, state.evidenceCount),
    topics: [...node.quizTopics],
    evidenceTier: state.evidenceTier,
  }
}

/**
 * 评估知识图谱上每个节点的掌握状态。
 *
 * 证据来源合并了随机题库作答、课后练习作答以及诊断 / 变式验证记录；
 * 没有作答证据的节点一律为「证据不足」，不会给出任何掌握概率。
 */
export function assessKnowledgeGraph(
  graph: KnowledgeGraph,
  attempts: readonly QuizAttempt[],
  bank: readonly QuizQuestion[],
  extras: GraphAssessmentExtras = {},
): GraphMasteryMap {
  const states = computeNodeStates(graph, {
    quizAttempts: attempts,
    quizBank: bank,
    practice: extras.practice ?? null,
    extra: extras.engine ?? [],
  })
  const mastery: GraphMasteryMap = {}
  for (const node of graph.nodes) {
    const state = states[node.id]
    if (!state) continue
    mastery[node.id] = toGraphMastery(node, state)
  }
  return mastery
}

function emptyMastery(node: KnowledgeGraphNode): GraphMastery {
  return {
    status: 'insufficient',
    score: null,
    probability: null,
    total: 0,
    correct: 0,
    accuracy: 0,
    remaining: 2,
    topics: [...node.quizTopics],
    evidenceTier: 'none',
  }
}

/** Prerequisite-first depth-first topological order, including the target. */
export function buildLearningPath(
  graph: KnowledgeGraph,
  mastery: GraphMasteryMap,
  targetId: string,
): LearningPathStep[] {
  const byId = new Map(graph.nodes.map(node => [node.id, node]))
  if (!byId.has(targetId)) return []
  const result: LearningPathStep[] = []
  const visited = new Set<string>()
  const visiting = new Set<string>()

  const visit = (id: string) => {
    if (visited.has(id)) return
    if (visiting.has(id)) throw new Error(`Prerequisite cycle at ${id}`)
    const node = byId.get(id)
    if (!node) return
    visiting.add(id)
    for (const prerequisiteId of node.prerequisiteIds) visit(prerequisiteId)
    visiting.delete(id)
    visited.add(id)
    const state = mastery[id] ?? emptyMastery(node)
    const reason = id === targetId ? '目标节点' : '前置基础'
    const hint = state.status === 'insufficient'
      ? `；尚无足够作答证据（已记录 ${state.total} 条独立作答），先补做专项练习`
      : `；${BKT_STATUS_LABEL[state.status]}（模型估计 ${state.score ?? 0}%，实际正确率 ${state.accuracy}%）`
    result.push({
      nodeId: node.id,
      title: node.title,
      subtitle: node.subtitle,
      kind: node.kind,
      reason: reason + hint,
      mastery: { ...state, topics: [...state.topics] },
    })
  }

  visit(targetId)
  return result
}

export function weakKnowledgeNodes(graph: KnowledgeGraph, mastery: GraphMasteryMap): KnowledgeGraphNode[] {
  return graph.nodes
    .filter(node => node.kind === 'knowledge')
    .filter(node => {
      const status = mastery[node.id]?.status
      return status === 'consolidate'
    })
    .sort((a, b) => {
      const aScore = mastery[a.id]?.score ?? Number.MAX_SAFE_INTEGER
      const bScore = mastery[b.id]?.score ?? Number.MAX_SAFE_INTEGER
      return aScore - bScore || a.order - b.order
    })
}

export function knowledgeGraphSummary(graph: KnowledgeGraph, mastery: GraphMasteryMap): KnowledgeGraphSummary {
  const summary: KnowledgeGraphSummary = {
    total: graph.nodes.length,
    chapters: graph.nodes.filter(node => node.kind === 'chapter').length,
    knowledge: graph.nodes.filter(node => node.kind === 'knowledge').length,
    formulas: graph.nodes.filter(node => node.kind === 'formula').length,
    theorems: graph.nodes.filter(node => node.kind === 'theorem').length,
    assessed: 0,
    unassessed: 0,
    consolidate: 0,
    presumed: 0,
    mastered: 0,
  }
  for (const node of graph.nodes) {
    const status = mastery[node.id]?.status ?? 'insufficient'
    if (status === 'insufficient') summary.unassessed += 1
    else {
      summary.assessed += 1
      summary[status] += 1
    }
  }
  return summary
}

/** 旧口径的掌握分统计仍被其它模块使用，保留以便历史记录对照。 */
export function legacyMasteryScore(records: readonly LearningAttempt[]): number | null {
  return calculateMastery([...records], GRAPH_MINIMUM_SAMPLES).score
}

export { learningAttempts }
