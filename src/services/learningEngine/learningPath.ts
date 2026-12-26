/**
 * 个性化学习路径推荐。
 *
 * 每条推荐都必须回答五个问题：
 * 1. 为什么推荐（依据是直接作答证据，还是先修关系推断）；
 * 2. 当前薄弱环节是什么；
 * 3. 与后续知识的关系；
 * 4. 建议阅读哪些知识卡片；
 * 5. 建议完成哪些专项练习。
 *
 * 重要约束：先修关系只能作为推荐依据或明确标记的间接推断，不能替代真实作答证据。
 * 因此推断出来的推荐会带上 basis: 'inference' 与「尚无直接作答证据」的说明。
 */

import { findSection, getCourse } from '@/data/courses'
import { KNOWLEDGE_CONCEPTS } from '@/data/knowledgeGraphCatalog'
import { exercisesForSection } from '@/data/exercises'
import type { CourseCard } from '@/data/types'
import type { KnowledgeGraph } from '@/data/knowledgeGraphTypes'
import { BKT_STATUS_LABEL } from './bkt'
import type { BktStatus } from './bkt'
import { computeNodeStates } from './knowledgeState'
import type { EvidenceSources, NodeKnowledgeState } from './knowledgeState'

export type PathBasis = 'evidence' | 'inference'

export interface PathRecommendation {
  nodeId: string
  title: string
  sectionId?: string
  status: BktStatus
  basis: PathBasis
  /** 依据说明：证据结论或推断结论的明确区分。 */
  basisNote: string
  why: string
  weakLink: string
  relation: string
  cardIds: string[]
  exerciseIds: string[]
  probability: number | null
  accuracy: number | null
  evidenceCount: number
  order: number
}

export interface LearningPathOptions {
  limit?: number
  /** 优先安排这些小节的学习（来自用户当前所在章节）。 */
  focusSectionIds?: readonly string[]
}

const CARD_PRIORITY: Record<CourseCard['kind'], number> = {
  definition: 0,
  theorem: 1,
  formula: 2,
  method: 3,
  corollary: 4,
}

/** 选卡片：先选带 core 标签的，再按类型优先级，最多 4 张。 */
export function pickCards(universityId: string, sectionId: string, limit = 4): string[] {
  const section = findSection(universityId, sectionId)
  if (!section) return []
  const scored = section.cards.map((card) => {
    const core = card.tags?.includes('core') ? 0 : 1
    return { card, rank: core * 10 + CARD_PRIORITY[card.kind] }
  })
  scored.sort((a, b) => a.rank - b.rank)
  return scored.slice(0, limit).map((item) => item.card.id)
}

/** 选练习：优先错题本里的题，其次本小节尚未作答的题。 */
export function pickExercises(
  universityId: string,
  sectionId: string,
  wrongExerciseIds: readonly string[],
  limit = 4,
): string[] {
  const list = exercisesForSection(sectionId).filter((exercise) => exercise.kind === 'choice' || exercise.kind === 'blank')
  const wrong = new Set(wrongExerciseIds)
  const sorted = [...list].sort((a, b) => {
    const aw = wrong.has(a.id) ? 0 : 1
    const bw = wrong.has(b.id) ? 0 : 1
    if (aw !== bw) return aw - bw
    return a.difficulty === b.difficulty ? 0 : a.difficulty === 'basic' ? -1 : 1
  })
  return sorted.slice(0, limit).map((exercise) => exercise.id)
}

function dependentsOf(graph: KnowledgeGraph, nodeId: string): string[] {
  return graph.nodes
    .filter((node) => node.prerequisiteIds.includes(nodeId))
    .map((node) => node.title)
}

/**
 * 生成学习路径推荐。
 *
 * @param sources 统一的作答证据来源
 */
export function recommendLearningPath(
  graph: KnowledgeGraph,
  sources: EvidenceSources,
  options: LearningPathOptions = {},
): PathRecommendation[] {
  const limit = options.limit ?? 6
  const nodeStates = computeNodeStates(graph, sources)
  const recommendations: PathRecommendation[] = []
  const focus = new Set(options.focusSectionIds ?? [])

  const knowledgeNodes = graph.nodes.filter((node) => node.kind === 'knowledge')

  const weakEvidenceNodes = knowledgeNodes.filter((node) => {
    const state = nodeStates[node.id]
    if (!state || state.evidenceCount === 0) return false
    return state.status === 'consolidate' || (state.accuracy !== null && state.accuracy < 0.6)
  })

  for (const node of weakEvidenceNodes) {
    const state = nodeStates[node.id]
    const concepts = node.quizTopics
    const weakConcept = concepts
      .map((topic) => KNOWLEDGE_CONCEPTS[Object.keys(KNOWLEDGE_CONCEPTS).find((id) =>
        KNOWLEDGE_CONCEPTS[id].quizTopics.includes(topic)) ?? '']?.title)
      .filter(Boolean)[0]
    const probabilityText = state.probability === null
      ? '模型未给出概率'
      : `模型估计掌握概率约 ${Math.round(state.probability * 100)}%`
    const dependents = dependentsOf(graph, node.id)
    recommendations.push({
      nodeId: node.id,
      title: node.title,
      sectionId: node.sectionId,
      status: state.status,
      basis: 'evidence',
      basisNote: `依据 ${state.evidenceCount} 次独立作答（${BKT_STATUS_LABEL[state.status]}）`,
      why: `你在本小节 ${state.evidenceCount} 次独立作答中答对 ${state.correct} 次，正确率 ${Math.round((state.accuracy ?? 0) * 100)}%，${probabilityText}，因此建议优先巩固。`,
      weakLink: weakConcept
        ? `薄弱环节集中在「${weakConcept}」相关的小节内容`
        : '本小节的整体掌握度偏低',
      relation: dependents.length
        ? `它是「${dependents.slice(0, 3).join('、')}」的前置知识，打牢后才好推进。`
        : '本小节是后续章节的共同基础。',
      cardIds: node.sectionId ? pickCards(graph.universityId, node.sectionId) : [],
      exerciseIds: node.sectionId ? pickExercises(graph.universityId, node.sectionId, [], 4) : [],
      probability: state.probability,
      accuracy: state.accuracy,
      evidenceCount: state.evidenceCount,
      order: node.order,
    })
  }

  // 间接推断：证据不足且上游存在薄弱环节的小节。
  const weakIds = new Set(weakEvidenceNodes.map((node) => node.id))
  const inferred = knowledgeNodes.filter((node) => {
    const state = nodeStates[node.id]
    if (!state || state.evidenceCount > 0) return false
    if (weakIds.has(node.id)) return false
    return node.prerequisiteIds.some((id) => weakIds.has(id))
  })

  for (const node of inferred) {
    const upstream = node.prerequisiteIds
      .map((id) => graph.nodes.find((item) => item.id === id))
      .filter((item): item is NonNullable<typeof item> => !!item && weakIds.has(item.id))
    const upstreamTitles = upstream.map((item) => item.title)
    const dependents = dependentsOf(graph, node.id)
    recommendations.push({
      nodeId: node.id,
      title: node.title,
      sectionId: node.sectionId,
      status: nodeStates[node.id]?.status ?? 'insufficient',
      basis: 'inference',
      basisNote: '先修关系推断：本小节尚无直接作答证据，不能据此判定掌握程度',
      why: `先修知识「${upstreamTitles.join('、')}」尚不稳固，按先修依赖推断，本小节很可能同样薄弱；这条推荐属于间接推断，不是掌握结论。`,
      weakLink: `上游薄弱环节：${upstreamTitles.join('、')}`,
      relation: dependents.length
        ? `本小节又是「${dependents.slice(0, 3).join('、')}」的前置知识。`
        : '本小节是本章节后续内容的衔接点。',
      cardIds: node.sectionId ? pickCards(graph.universityId, node.sectionId) : [],
      exerciseIds: node.sectionId ? pickExercises(graph.universityId, node.sectionId, [], 4) : [],
      probability: null,
      accuracy: null,
      evidenceCount: 0,
      order: node.order,
    })
  }

  recommendations.sort((a, b) => {
    if (a.basis !== b.basis) return a.basis === 'evidence' ? -1 : 1
    const focusDiff = Number(focus.has(b.sectionId ?? '')) - Number(focus.has(a.sectionId ?? ''))
    if (focusDiff) return focusDiff
    return a.order - b.order
  })
  return recommendations.slice(0, limit)
}

/** 小节标题，供 UI 直接展示。 */
export function sectionTitle(universityId: string, sectionId: string): string {
  const section = findSection(universityId, sectionId)
  return section ? `${section.number} ${section.title}` : sectionId
}

/** 章节标题，供 UI 直接展示。 */
export function chapterTitle(universityId: string, chapterId: string): string {
  const chapter = getCourse(universityId)?.chapters.find((item) => item.id === chapterId)
  return chapter ? `第${chapter.number}章 ${chapter.title}` : chapterId
}

export type { NodeKnowledgeState }
