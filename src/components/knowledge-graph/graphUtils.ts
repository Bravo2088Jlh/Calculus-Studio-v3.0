import type { KnowledgeGraph, KnowledgeGraphNode, GraphMasteryStatus } from '@/data/knowledgeGraphTypes'
import { QUIZ_CHAPTERS } from '@/data/quiz-bank/chapters'
import { labsForSection } from '@/lab/engine/registry'

export const MASTERY_META: Record<GraphMasteryStatus, { label: string; color: string; soft: string; stroke: string }> = {
  mastered: { label: '已掌握', color: 'rgb(var(--c-success))', soft: 'rgb(var(--c-success-soft))', stroke: 'rgb(var(--c-success) / 0.55)' },
  presumed: { label: '推定掌握', color: 'rgb(var(--c-accent))', soft: 'rgb(var(--c-accent-50))', stroke: 'rgb(var(--c-accent) / 0.55)' },
  consolidate: { label: '待巩固', color: 'rgb(var(--c-warning))', soft: 'rgb(var(--c-warning-soft))', stroke: 'rgb(var(--c-warning) / 0.55)' },
  insufficient: { label: '证据不足', color: 'rgb(var(--c-ink-faint))', soft: 'rgb(var(--c-paper-sunken))', stroke: 'rgb(var(--c-line-strong))' },
}

export const NODE_KIND_META = {
  chapter: { label: '章节', symbol: '章' },
  knowledge: { label: '知识点', symbol: '知' },
  formula: { label: '公式', symbol: '公' },
  theorem: { label: '定理', symbol: '定' },
} as const

export function highlightedNodeIds(graph: KnowledgeGraph, selectedId: string | null): Set<string> {
  const ids = new Set<string>()
  if (!selectedId) return ids
  const byId = new Map(graph.nodes.map((node) => [node.id, node]))
  const selected = byId.get(selectedId)
  if (!selected) return ids

  ids.add(selectedId)
  const queue = [...selected.prerequisiteIds]
  while (queue.length) {
    const id = queue.shift()!
    if (ids.has(id)) continue
    const node = byId.get(id)
    if (!node) continue
    ids.add(id)
    queue.push(...node.prerequisiteIds)
  }
  for (const node of graph.nodes) {
    if (node.prerequisiteIds.includes(selectedId)) ids.add(node.id)
    if (node.relatedIds.includes(selectedId) || selected.relatedIds.includes(node.id)) ids.add(node.id)
  }
  for (const edge of graph.edges) {
    if (edge.kind === 'contains' && (edge.source === selectedId || edge.target === selectedId)) {
      ids.add(edge.source)
      ids.add(edge.target)
    }
  }
  return ids
}

export function nodeLearningUrl(node: KnowledgeGraphNode, tab: 'cards' | 'examples' | 'exercises' = 'cards') {
  if (!node.sectionId) return `/universities/${node.universityId}`
  const params = new URLSearchParams({ tab })
  if (node.cardId && tab !== 'exercises') params.set('card', node.cardId)
  return `/universities/${node.universityId}/learn/${node.sectionId}?${params.toString()}`
}

export function nodeQuizUrl(node: KnowledgeGraphNode, mode: 'weak' | 'adaptive' = 'weak') {
  if (!node.quizTopics.length) return nodeLearningUrl(node, 'exercises')
  const topic = node.quizTopics[0]
  const chapter = QUIZ_CHAPTERS.find((item) => item.topics.includes(topic))?.id
  const params = new URLSearchParams({ mode, textbook: node.universityId, topic })
  if (chapter) params.set('chapter', String(chapter))
  return `/randomized-quiz?${params.toString()}`
}

export function nodeWrongUrl(node: KnowledgeGraphNode) {
  const params = new URLSearchParams({ uni: node.universityId })
  if (node.sectionId) params.set('section', node.sectionId)
  return `/wrong-questions?${params.toString()}`
}

export function nodeLabs(node: KnowledgeGraphNode) {
  return node.sectionId ? labsForSection(node.universityId, node.sectionId) : []
}

export function truncateLabel(value: string, max: number) {
  return value.length > max ? `${value.slice(0, Math.max(1, max - 1))}…` : value
}
