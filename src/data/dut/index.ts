import { ch1 } from './ch1'
import { ch2 } from './ch2'
import { ch3 } from './ch3'
import { ch4 } from './ch4'
import { lowerVolumeChapters } from './rechapter'
import type { CourseCard, CourseChapter, CourseExample, CourseSection } from '../types'

export const dutChapters: CourseChapter[] = [ch1, ch2, ch3, ch4, ...lowerVolumeChapters]

export const dutSections: CourseSection[] = dutChapters.flatMap((c) => c.sections)

export interface CourseExampleRef {
  example: CourseExample
  section: CourseSection
  chapter: CourseChapter
}

export const dutExampleRefs: CourseExampleRef[] = dutChapters.flatMap((chapter) =>
  chapter.sections.flatMap((section) => section.examples.map((example) => ({ example, section, chapter }))),
)

export function findDutChapter(id: string | undefined): CourseChapter | undefined {
  return dutChapters.find((c) => c.id === id)
}

export function findDutSection(id: string | undefined): CourseSection | undefined {
  return dutSections.find((s) => s.id === id)
}

export function findDutCard(id: string | undefined): CourseCard | undefined {
  for (const s of dutSections) {
    const card = s.cards.find((c) => c.id === id)
    if (card) return card
  }
  return undefined
}

export function findDutExample(id: string | undefined): CourseExampleRef | undefined {
  return dutExampleRefs.find((r) => r.example.id === id)
}

export function sectionOfCard(cardId: string): CourseSection | undefined {
  return dutSections.find((s) => s.cards.some((c) => c.id === cardId))
}

export const dutTotals = {
  chapters: dutChapters.length,
  sections: dutSections.length,
  cards: dutSections.reduce((n, s) => n + s.cards.length, 0),
  examples: dutExampleRefs.length,
}