import type { CourseCard, CourseExample } from '../types'

export interface SectionEnhancement {
  cards?: CourseCard[]
  examples?: CourseExample[]
}

export type SectionEnhancementMap = Record<string, SectionEnhancement>
