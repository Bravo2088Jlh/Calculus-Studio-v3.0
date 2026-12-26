import { findCard, findSection, getCourse } from './courses'
import { KNOWLEDGE_CONCEPTS } from './knowledgeGraphCatalog'
import { SECTION_CONCEPTS_BY_ID } from './knowledgeGraphSectionConcepts'
import { KIND_LABEL } from './types'
import type { CourseSection } from './types'
import type {
  GraphNodeContent,
  KnowledgeGraph,
  KnowledgeGraphEdge,
  KnowledgeGraphNode,
} from './knowledgeGraphTypes'

function unique<T>(values: readonly T[]): T[] {
  return [...new Set(values)]
}

function mappedSections(universityId: string, conceptId: string, sections: readonly CourseSection[]): CourseSection[] {
  return sections.filter(section => SECTION_CONCEPTS_BY_ID[universityId]?.[section.id]?.includes(conceptId))
}

function buildKnowledgeGraph(universityId: string): KnowledgeGraph {
  const course = getCourse(universityId)
  if (!course) throw new Error(`Unknown course: ${universityId}`)

  const assignments = SECTION_CONCEPTS_BY_ID[universityId]
  if (!assignments) throw new Error(`Missing concept assignments: ${universityId}`)
  const actualSectionIds = new Set(course.sections.map(section => section.id))
  const mappedIds = new Set(Object.keys(assignments))
  for (const id of actualSectionIds) {
    if (!mappedIds.has(id)) throw new Error(`Missing canonical concepts for ${id}`)
  }
  for (const id of mappedIds) {
    if (!actualSectionIds.has(id)) throw new Error(`Stale canonical concepts for ${id}`)
  }

  const sectionById = new Map(course.sections.map(section => [section.id, section]))
  const nodes: KnowledgeGraphNode[] = []
  const edges: KnowledgeGraphEdge[] = []
  const edgeKeys = new Set<string>()
  const sectionNodes = new Map<string, KnowledgeGraphNode>()
  const chapterNodes = new Map<string, KnowledgeGraphNode>()
  const cardNodes = new Map<string, KnowledgeGraphNode>()

  const addEdge = (source: string, target: string, kind: KnowledgeGraphEdge['kind']) => {
    if (source === target) return
    const key = `${kind}\u0000${source}\u0000${target}`
    if (edgeKeys.has(key)) return
    edgeKeys.add(key)
    edges.push({ id: `edge:${key}`, source, target, kind })
  }

  const topicsForSections = (sections: readonly CourseSection[]) => unique(sections.flatMap(section =>
    (assignments[section.id] ?? []).flatMap(conceptId => KNOWLEDGE_CONCEPTS[conceptId]?.quizTopics ?? []),
  ))

  // Chapters and knowledge nodes use the actual textbook order.
  course.chapters.forEach((chapter, chapterIndex) => {
    const sections = chapter.sections
    const node: KnowledgeGraphNode = {
      id: `kg:${universityId}:chapter:${chapter.id}`,
      universityId,
      kind: 'chapter',
      chapterId: chapter.id,
      title: chapter.title,
      subtitle: chapter.subtitle || `第 ${chapter.number} 章`,
      summary: chapter.subtitle,
      prerequisiteIds: [],
      relatedIds: [],
      quizTopics: topicsForSections(sections),
      order: chapterIndex * 100000,
    }
    nodes.push(node)
    chapterNodes.set(chapter.id, node)
    for (const section of sections) addEdge(node.id, `kg:${universityId}:section:${section.id}`, 'contains')
  })

  course.chapters.forEach((chapter, chapterIndex) => {
    chapter.sections.forEach((section, sectionIndex) => {
      const conceptIds = assignments[section.id] ?? []
      if (!conceptIds.length) throw new Error(`Section has no canonical concept: ${section.id}`)
      const node: KnowledgeGraphNode = {
        id: `kg:${universityId}:section:${section.id}`,
        universityId,
        kind: 'knowledge',
        chapterId: section.chapterId,
        sectionId: section.id,
        title: section.title,
        subtitle: section.number,
        summary: section.intro,
        prerequisiteIds: [],
        relatedIds: [],
        quizTopics: unique(conceptIds.flatMap(id => KNOWLEDGE_CONCEPTS[id]?.quizTopics ?? [])),
        order: chapterIndex * 100000 + (sectionIndex + 1) * 1000,
      }
      nodes.push(node)
      sectionNodes.set(section.id, node)
    })
  })

  for (const section of course.sections) {
    const node = sectionNodes.get(section.id)!
    const conceptIds = assignments[section.id]
    const prerequisiteSectionIds = unique(conceptIds.flatMap(conceptId =>
      (KNOWLEDGE_CONCEPTS[conceptId]?.prerequisites ?? [])
        // A combined section that already teaches the prerequisite needs no
        // edge to another section teaching the same canonical concept.
        .filter(prerequisiteId => !conceptIds.includes(prerequisiteId))
        .flatMap(prerequisiteId =>
          mappedSections(universityId, prerequisiteId, course.sections).map(candidate => candidate.id),
        ),
    )).filter(id => id !== section.id)
    const relatedSectionIds = unique(conceptIds.flatMap(conceptId =>
      (KNOWLEDGE_CONCEPTS[conceptId]?.related ?? [])
        .filter(relatedId => !conceptIds.includes(relatedId))
        .flatMap(relatedId =>
          mappedSections(universityId, relatedId, course.sections).map(candidate => candidate.id),
        ),
    )).filter(id => id !== section.id)
    const orderOf = (id: string) => sectionNodes.get(id)?.order ?? Number.MAX_SAFE_INTEGER
    node.prerequisiteIds = prerequisiteSectionIds.sort((a, b) => orderOf(a) - orderOf(b)).map(id => sectionNodes.get(id)!.id)
    node.relatedIds = relatedSectionIds.sort((a, b) => orderOf(a) - orderOf(b)).map(id => sectionNodes.get(id)!.id)
    for (const id of node.prerequisiteIds) addEdge(id, node.id, 'prerequisite')
    for (const id of node.relatedIds) addEdge(node.id, id, 'related')
  }

  // Only theorem/corollary/formula cards become card nodes.  Ownership always
  // comes from card.sectionId, never from a legacy numeric card id.
  for (const section of course.sections) {
    for (const card of section.cards) {
      if (card.kind !== 'theorem' && card.kind !== 'corollary' && card.kind !== 'formula') continue
      const owner = findSection(universityId, card.sectionId)
      if (!owner) throw new Error(`Card ${card.id} references missing section ${card.sectionId}`)
      const ownerChapterIndex = course.chapters.findIndex(chapter => chapter.id === owner.chapterId)
      const ownerSectionIndex = course.chapters[ownerChapterIndex]?.sections.findIndex(item => item.id === owner.id) ?? 0
      const ownerCardIndex = owner.cards.findIndex(item => item.id === card.id)
      const parent = sectionNodes.get(owner.id)!
      const node: KnowledgeGraphNode = {
        id: `kg:${universityId}:card:${card.id}`,
        universityId,
        kind: card.kind === 'formula' ? 'formula' : 'theorem',
        chapterId: owner.chapterId,
        sectionId: owner.id,
        cardId: card.id,
        title: card.title,
        subtitle: `${KIND_LABEL[card.kind]} · ${owner.number}`,
        summary: card.brief,
        formula: card.formulas?.[0],
        prerequisiteIds: [parent.id],
        relatedIds: [],
        quizTopics: [...parent.quizTopics],
        order: ownerChapterIndex * 100000 + (ownerSectionIndex + 1) * 1000 + ownerCardIndex + 1,
      }
      nodes.push(node)
      cardNodes.set(card.id, node)
      addEdge(parent.id, node.id, 'contains')
      addEdge(parent.id, node.id, 'prerequisite')
    }
  }

  for (const section of course.sections) {
    const siblings = section.cards
      .filter(card => card.kind === 'theorem' || card.kind === 'corollary' || card.kind === 'formula')
      .map(card => cardNodes.get(card.id))
      .filter((node): node is KnowledgeGraphNode => !!node)
    for (const card of section.cards) {
      const node = cardNodes.get(card.id)
      if (!node) continue
      node.relatedIds = siblings.filter(sibling => sibling.id !== node.id).slice(0, 2).map(sibling => sibling.id)
      for (const id of node.relatedIds) addEdge(node.id, id, 'related')
    }
  }

  // Aggregate cross-chapter dependencies without mixing textbook versions.
  for (const sourceChapter of course.chapters) {
    const sourceNode = chapterNodes.get(sourceChapter.id)!
    const prerequisiteChapterIds = unique(sourceChapter.sections.flatMap(section =>
      (sectionNodes.get(section.id)?.prerequisiteIds ?? []).map(id => sectionNodes.get(id)?.sectionId)
        .map(prerequisiteSectionId => prerequisiteSectionId ? sectionById.get(prerequisiteSectionId)?.chapterId : undefined),
    )).filter((id): id is string => !!id && id !== sourceChapter.id)
    const relatedChapterIds = unique(sourceChapter.sections.flatMap(section =>
      (sectionNodes.get(section.id)?.relatedIds ?? []).map(id => sectionNodes.get(id)?.sectionId)
        .map(relatedSectionId => relatedSectionId ? sectionById.get(relatedSectionId)?.chapterId : undefined),
    )).filter((id): id is string => !!id && id !== sourceChapter.id)
    const chapterOrder = (id: string) => chapterNodes.get(id)?.order ?? Number.MAX_SAFE_INTEGER
    sourceNode.prerequisiteIds = prerequisiteChapterIds.sort((a, b) => chapterOrder(a) - chapterOrder(b)).map(id => chapterNodes.get(id)!.id)
    sourceNode.relatedIds = relatedChapterIds.sort((a, b) => chapterOrder(a) - chapterOrder(b)).map(id => chapterNodes.get(id)!.id)
    for (const id of sourceNode.prerequisiteIds) addEdge(id, sourceNode.id, 'prerequisite')
    for (const id of sourceNode.relatedIds) addEdge(sourceNode.id, id, 'related')
  }

  const byId = new Map(nodes.map(node => [node.id, node]))
  if (byId.size !== nodes.length) throw new Error(`Duplicate graph nodes in ${universityId}`)
  for (const edge of edges) {
    if (!byId.has(edge.source) || !byId.has(edge.target)) throw new Error(`Dangling graph edge in ${universityId}: ${edge.id}`)
  }
  return { universityId, nodes: nodes.sort((a, b) => a.order - b.order || a.id.localeCompare(b.id)), edges }
}

export const KNOWLEDGE_GRAPHS: Record<string, KnowledgeGraph> = Object.fromEntries(
  Object.keys(SECTION_CONCEPTS_BY_ID).map(universityId => [universityId, buildKnowledgeGraph(universityId)]),
)

export function getKnowledgeGraph(universityId: string | null | undefined): KnowledgeGraph | undefined {
  return universityId ? KNOWLEDGE_GRAPHS[universityId] : undefined
}

export function getGraphNode(graph: KnowledgeGraph, id: string): KnowledgeGraphNode | undefined {
  return graph.nodes.find(node => node.id === id)
}

export function graphNodeContent(graph: KnowledgeGraph, node: KnowledgeGraphNode): GraphNodeContent {
  const section = node.sectionId ? findSection(graph.universityId, node.sectionId) : undefined
  const card = node.cardId ? findCard(graph.universityId, node.cardId) : undefined
  return { node, section: card ? section ?? findSection(graph.universityId, card.sectionId) : section, card }
}
