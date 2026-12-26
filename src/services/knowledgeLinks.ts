import { findChapter, findSection } from '@/data/courses'
import type { CourseCard, CourseExample } from '@/data/types'
import { SECTION_CONCEPTS_BY_ID } from '@/data/knowledgeGraphSectionConcepts'
import { KNOWLEDGE_CONCEPTS, getKnowledgeConcept } from '@/data/knowledgeGraphCatalog'
import { QUIZ_CHAPTERS } from '@/data/quiz-bank/chapters'
import { sectionExerciseTotal } from '@/data/exercises'
import { crossProblemsForSection } from '@/data/crossProblems'
import { crossVersionSections } from '@/data/conceptLinks'

export interface SectionConceptRef {
  id: string
  title: string
}

export interface QuizTopicRef {
  topic: string
  chapter: number
}

export interface SectionLinks {
  universityId: string
  sectionId: string
  concepts: SectionConceptRef[]
  exerciseCount: number
  crossCount: number
  quiz?: QuizTopicRef
  cardsUrl: string
  exercisesUrl: string
  crossUrl: string
  quizUrl?: string
  graphUrl: string
}

const QUIZ_TOPIC_META = new Map<string, QuizTopicRef>()
for (const chapter of QUIZ_CHAPTERS) {
  for (const topic of chapter.topics) {
    if (!QUIZ_TOPIC_META.has(topic)) QUIZ_TOPIC_META.set(topic, { topic, chapter: chapter.id })
  }
}

const SECTION_LINKS_CACHE = new Map<string, SectionLinks>()

function learnUrl(universityId: string, sectionId: string, query: Record<string, string>) {
  const params = new URLSearchParams(query)
  return `/universities/${universityId}/learn/${sectionId}?${params.toString()}`
}

function quizUrlForTopic(topic: string, chapter: number, universityId: string) {
  const params = new URLSearchParams({
    mode: 'random',
    chapter: String(chapter),
    textbook: universityId,
    topic,
    count: '10',
  })
  return `/randomized-quiz?${params.toString()}`
}

export function sectionLinks(universityId: string | undefined, sectionId: string | undefined): SectionLinks | null {
  if (!universityId || !sectionId) return null
  const key = `${universityId}:${sectionId}`
  const cached = SECTION_LINKS_CACHE.get(key)
  if (cached) return cached
  const section = findSection(universityId, sectionId)
  if (!section) return null
  const concepts = (SECTION_CONCEPTS_BY_ID[universityId]?.[sectionId] ?? []).map((id) => ({
    id,
    title: getKnowledgeConcept(id)?.title ?? id,
  }))
  let quiz: QuizTopicRef | undefined
  for (const concept of concepts) {
    for (const topic of KNOWLEDGE_CONCEPTS[concept.id]?.quizTopics ?? []) {
      const meta = QUIZ_TOPIC_META.get(topic)
      if (meta) {
        quiz = meta
        break
      }
    }
    if (quiz) break
  }
  const chapterId = section.chapterId
  const graphParams = new URLSearchParams({
    uni: universityId,
    view: 'chapter',
    chapter: chapterId,
    node: `kg:${universityId}:section:${sectionId}`,
  })
  const crossCount = crossVersionSections(sectionId).length + crossProblemsForSection(sectionId).length
  const links: SectionLinks = {
    universityId,
    sectionId,
    concepts,
    exerciseCount: sectionExerciseTotal(sectionId),
    crossCount,
    quiz,
    cardsUrl: learnUrl(universityId, sectionId, { tab: 'cards' }),
    exercisesUrl: learnUrl(universityId, sectionId, { tab: 'exercises' }),
    crossUrl: learnUrl(universityId, sectionId, { tab: 'cross' }),
    quizUrl: quiz ? quizUrlForTopic(quiz.topic, quiz.chapter, universityId) : undefined,
    graphUrl: `/knowledge-graph?${graphParams.toString()}`,
  }
  SECTION_LINKS_CACHE.set(key, links)
  return links
}

export function graphUrlForCard(universityId: string, card: CourseCard): string {
  const links = sectionLinks(universityId, card.sectionId)
  if (!links) return `/knowledge-graph?uni=${encodeURIComponent(universityId)}`
  if (card.kind !== 'theorem' && card.kind !== 'corollary' && card.kind !== 'formula') return links.graphUrl
  const params = new URLSearchParams(links.graphUrl.split('?')[1] ?? '')
  params.set('node', `kg:${universityId}:card:${card.id}`)
  return `/knowledge-graph?${params.toString()}`
}

export function cardForExample(universityId: string | undefined, example: CourseExample): CourseCard | null {
  if (!universityId) return null
  const section = findSection(universityId, example.sectionId)
  return section?.cards.find((card) => (card.exampleIds ?? []).includes(example.id)) ?? null
}

export function mainCardForSection(universityId: string | undefined, sectionId: string | undefined): CourseCard | null {
  if (!universityId || !sectionId) return null
  const section = findSection(universityId, sectionId)
  const cards = section?.cards ?? []
  return cards.find((card) => card.tags?.includes('core'))
    ?? cards.find((card) => card.kind === 'theorem')
    ?? cards[0]
    ?? null
}

const CONCEPT_SECTIONS = new Map<string, { universityId: string; sectionId: string }[]>()
for (const [universityId, sections] of Object.entries(SECTION_CONCEPTS_BY_ID)) {
  for (const [sectionId, conceptIds] of Object.entries(sections)) {
    for (const conceptId of conceptIds) {
      const list = CONCEPT_SECTIONS.get(conceptId) ?? []
      list.push({ universityId, sectionId })
      CONCEPT_SECTIONS.set(conceptId, list)
    }
  }
}

const UNIVERSITY_ORDER = ['dlut', 'tongji', 'pku']

function orderedUniversities(preferred?: string | null) {
  return [...new Set([preferred, ...UNIVERSITY_ORDER].filter((value): value is string => !!value))]
}

const QUIZ_REVIEW_CACHE = new Map<string, string | null>()

/** 随机题库中的 topic 是展示字符串；用 canonical concept 找到对应教材小节并回到图谱/卡片复习。 */
export function reviewUrlForQuizTopic(topic: string, preferredUniversity?: string | null): string | null {
  const key = `${topic}:${preferredUniversity ?? ''}`
  if (QUIZ_REVIEW_CACHE.has(key)) return QUIZ_REVIEW_CACHE.get(key) ?? null
  const conceptIds = Object.values(KNOWLEDGE_CONCEPTS)
    .filter((concept) => concept.quizTopics.includes(topic))
    .map((concept) => concept.id)
  let result: string | null = null
  for (const universityId of orderedUniversities(preferredUniversity)) {
    for (const conceptId of conceptIds) {
      for (const ref of CONCEPT_SECTIONS.get(conceptId) ?? []) {
        if (ref.universityId !== universityId) continue
        const links = sectionLinks(universityId, ref.sectionId)
        if (links) {
          result = links.graphUrl
          break
        }
      }
      if (result) break
    }
    if (result) break
  }
  QUIZ_REVIEW_CACHE.set(key, result)
  return result
}

export function reviewUrlForSection(universityId: string, sectionId: string, cardId?: string): string | null {
  const base = learnUrl(universityId, sectionId, cardId ? { tab: 'cards', card: cardId } : { tab: 'cards' })
  return findSection(universityId, sectionId) ? base : null
}

export function graphChapterExists(universityId: string, sectionId: string): boolean {
  const section = findSection(universityId, sectionId)
  return !!(section && findChapter(universityId, section.chapterId))
}
