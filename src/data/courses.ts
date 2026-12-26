import { dutChapters } from './dut'
import { tongjiChapters } from './tongji'
import { pkuChapters } from './pku'
import { formulaCardsForSection } from './formulaCards'
import { enhancementFor } from './enhancements'
import { CARD_OVERRIDES } from './enhancements/cardOverrides'
import { getCardTags } from './enhancements/cardTags'
import type { CourseCard, CourseChapter, CourseExample, CourseSection } from './types'

export interface CourseExampleRef {
  example: CourseExample
  section: CourseSection
  chapter: CourseChapter
}

export interface Course {
  universityId: string
  chapters: CourseChapter[]
  sections: CourseSection[]
  exampleRefs: CourseExampleRef[]
  totals: { chapters: number; sections: number; cards: number; examples: number }
}

function enrichCard(card: CourseCard): CourseCard {
  const override = CARD_OVERRIDES[card.id]
  return {
    ...card,
    ...override,
    tags: getCardTags(card.id, [...(card.tags ?? []), ...(override?.tags ?? [])]),
  }
}

function buildCourse(universityId: string, chapters: CourseChapter[]): Course {
  chapters = chapters.map((chapter) => ({
    ...chapter,
    sections: chapter.sections.map((section) => {
      const extra = enhancementFor(universityId, section.id)
      const extraCards = (extra?.cards ?? []).map((card) => ({ ...card, sectionId: section.id }))
      const extraExamples = (extra?.examples ?? []).map((example) => ({ ...example, sectionId: section.id }))
      const extraFormulas = formulaCardsForSection(universityId, section.id)
      return {
        ...section,
        cards: [...section.cards, ...extraCards, ...extraFormulas].map(enrichCard),
        examples: [...section.examples, ...extraExamples],
      }
    }),
  }))
  const sections = chapters.flatMap((c) => c.sections)
  const exampleRefs: CourseExampleRef[] = chapters.flatMap((chapter) =>
    chapter.sections.flatMap((section) => section.examples.map((example) => ({ example, section, chapter }))),
  )
  return {
    universityId,
    chapters,
    sections,
    exampleRefs,
    totals: {
      chapters: chapters.length,
      sections: sections.length,
      cards: sections.reduce((n, s) => n + s.cards.length, 0),
      examples: exampleRefs.length,
    },
  }
}

export const COURSES: Record<string, Course> = {
  dlut: buildCourse('dlut', dutChapters),
  tongji: buildCourse('tongji', tongjiChapters),
  pku: buildCourse('pku', pkuChapters),
}

export function getCourse(universityId: string | undefined): Course | undefined {
  if (!universityId) return undefined
  return COURSES[universityId]
}

export function hasCourse(universityId: string | undefined): boolean {
  return !!getCourse(universityId)
}

export function findChapter(universityId: string | undefined, id: string | undefined): CourseChapter | undefined {
  return getCourse(universityId)?.chapters.find((c) => c.id === id)
}

export function findSection(universityId: string | undefined, id: string | undefined): CourseSection | undefined {
  return getCourse(universityId)?.sections.find((s) => s.id === id)
}

export function findCard(universityId: string | undefined, id: string | undefined): CourseCard | undefined {
  const course = getCourse(universityId)
  if (!course) return undefined
  for (const s of course.sections) {
    const card = s.cards.find((c) => c.id === id)
    if (card) return card
  }
  return undefined
}

export function findExample(universityId: string | undefined, id: string | undefined): CourseExampleRef | undefined {
  return getCourse(universityId)?.exampleRefs.find((r) => r.example.id === id)
}

export function sectionOfCard(universityId: string | undefined, cardId: string | undefined): CourseSection | undefined {
  return getCourse(universityId)?.sections.find((s) => s.cards.some((c) => c.id === cardId))
}

export function resolveSection(sectionId: string | undefined): { universityId: string; section: CourseSection } | undefined {
  if (!sectionId) return undefined
  for (const course of Object.values(COURSES)) {
    const section = course.sections.find((s) => s.id === sectionId)
    if (section) return { universityId: course.universityId, section }
  }
  return undefined
}

export function resolveCard(cardId: string | undefined): { universityId: string; card: CourseCard; section: CourseSection } | undefined {
  if (!cardId) return undefined
  for (const course of Object.values(COURSES)) {
    for (const section of course.sections) {
      const card = section.cards.find((c) => c.id === cardId)
      if (card) return { universityId: course.universityId, card, section }
    }
  }
  return undefined
}

export function courseProgress(course: Course, studied: Record<string, number>) {
  const total = course.totals.cards
  const done = course.sections.reduce((n, s) => n + s.cards.filter((c) => studied[c.id]).length, 0)
  return { total, done, pct: total ? Math.round((done / total) * 100) : 0 }
}