import type { CourseCard, CourseSection } from './types'

export type GraphNodeKind = 'chapter' | 'knowledge' | 'formula' | 'theorem'
export type GraphEdgeKind = 'contains' | 'prerequisite' | 'related'
/** 掌握状态：已掌握 / 推定掌握 / 待巩固 / 证据不足 */
export type GraphMasteryStatus = 'mastered' | 'presumed' | 'consolidate' | 'insufficient'
/** 证据充分程度 */
export type GraphEvidenceTier = 'none' | 'weak' | 'moderate' | 'strong'

export interface KnowledgeGraphNode {
  id: string
  universityId: string
  kind: GraphNodeKind
  chapterId: string
  sectionId?: string
  cardId?: string
  title: string
  subtitle: string
  summary: string
  formula?: string
  prerequisiteIds: string[]
  relatedIds: string[]
  quizTopics: string[]
  order: number
}

export interface KnowledgeGraphEdge {
  id: string
  source: string
  target: string
  kind: GraphEdgeKind
}

export interface KnowledgeGraph {
  universityId: string
  nodes: KnowledgeGraphNode[]
  edges: KnowledgeGraphEdge[]
}

export interface GraphMastery {
  status: GraphMasteryStatus
  /** 模型估计掌握度（0–100）；没有任何作答证据时为 null */
  score: number | null
  /** 模型估计的掌握概率（0–1）；没有任何作答证据时为 null */
  probability: number | null
  /** 参与计算的独立作答条数 */
  total: number
  correct: number
  /** 实际答题正确率（0–100） */
  accuracy: number
  /** 距离下一个状态门槛还需要的独立作答条数 */
  remaining: number
  topics: string[]
  evidenceTier: GraphEvidenceTier
}

export type GraphMasteryMap = Record<string, GraphMastery>

export interface LearningPathStep {
  nodeId: string
  title: string
  subtitle: string
  kind: GraphNodeKind
  reason: string
  mastery: GraphMastery
}

export interface GraphNodeContent {
  node: KnowledgeGraphNode
  section?: CourseSection
  card?: CourseCard
}
