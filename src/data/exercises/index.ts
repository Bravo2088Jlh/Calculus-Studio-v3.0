import type { Exercise, ExerciseDifficulty } from './types'
import { DIFFICULTY_ORDER } from './types'
import { dlutExercises } from './dlut'
import { tongjiExercises } from './tongji'
import { pkuExercises } from './pku'
import {
  CROSS_EXERCISE_VERSIONS,
  CROSS_REVIEW_EXERCISE_VERSIONS,
  CROSS_PROBLEMS,
  crossUniversity,
} from '@/data/crossProblems'
import { assertVersionGraph } from './versions'

export const EXERCISES: Record<string, Exercise[]> = {
  dlut: dlutExercises,
  tongji: tongjiExercises,
  pku: pkuExercises,
}

/** 可见习题；被版本替换的旧题（hidden）仅保留在 BY_ID 中，供历史记录解析。 */
export const ALL_EXERCISES: Exercise[] = [...dlutExercises, ...tongjiExercises, ...pkuExercises].filter((e) => !e.hidden)

/** 三教材全部历史版本；跨教材全量版本另行保留，不改变课后练习统计口径。 */
export const TEXTBOOK_EXERCISE_VERSIONS: Exercise[] = [...dlutExercises, ...tongjiExercises, ...pkuExercises]
export const ALL_EXERCISE_VERSIONS: Exercise[] = [
  ...TEXTBOOK_EXERCISE_VERSIONS,
  ...CROSS_EXERCISE_VERSIONS,
  ...CROSS_REVIEW_EXERCISE_VERSIONS,
]
assertVersionGraph([...TEXTBOOK_EXERCISE_VERSIONS, ...CROSS_PROBLEMS])
assertVersionGraph(ALL_EXERCISE_VERSIONS)

const BY_ID = new Map<string, Exercise>()
const UNI_OF = new Map<string, string>()
const BY_SECTION = new Map<string, Exercise[]>()

for (const [uni, list] of Object.entries(EXERCISES)) {
  for (const e of list) {
    BY_ID.set(e.id, e)
    UNI_OF.set(e.id, uni)
    if (e.hidden) continue
    const arr = BY_SECTION.get(e.sectionId) ?? []
    arr.push(e)
    BY_SECTION.set(e.sectionId, arr)
  }
}
// 跨教材全部历史版本并入按 id 索引，使旧错题仍可解析；不计入小节课后练习列表。
for (const e of [...CROSS_EXERCISE_VERSIONS, ...CROSS_REVIEW_EXERCISE_VERSIONS]) {
  BY_ID.set(e.id, e)
  const uni = crossUniversity(e.sectionId)
  if (uni) UNI_OF.set(e.id, uni)
}
for (const arr of BY_SECTION.values()) {
  arr.sort((a, b) => DIFFICULTY_ORDER.indexOf(a.difficulty) - DIFFICULTY_ORDER.indexOf(b.difficulty))
}

export function exercisesForSection(sectionId: string | undefined): Exercise[] {
  if (!sectionId) return []
  return BY_SECTION.get(sectionId) ?? []
}

export function exerciseById(id: string | undefined): Exercise | undefined {
  if (!id) return undefined
  return BY_ID.get(id)
}

export function universityOfExercise(id: string | undefined): string | undefined {
  if (!id) return undefined
  return UNI_OF.get(id)
}

export function exercisesByDifficulty(sectionId: string | undefined): Record<ExerciseDifficulty, Exercise[]> {
  const list = exercisesForSection(sectionId)
  return {
    basic: list.filter((e) => e.difficulty === 'basic'),
    intermediate: list.filter((e) => e.difficulty === 'intermediate'),
    advanced: list.filter((e) => e.difficulty === 'advanced'),
    exam: list.filter((e) => e.difficulty === 'exam'),
  }
}

export function tierCounts(sectionId: string | undefined): Record<ExerciseDifficulty, number> {
  const g = exercisesByDifficulty(sectionId)
  return { basic: g.basic.length, intermediate: g.intermediate.length, advanced: g.advanced.length, exam: g.exam.length }
}

export function sectionExerciseTotal(sectionId: string | undefined): number {
  return exercisesForSection(sectionId).length
}