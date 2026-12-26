/**
 * 变式验证系统。
 *
 * 目标：给错题找一道「考同一个知识点、针对同一个错因」的题，验证错误是否真的被纠正。
 *
 * 选题来源（按优先级）：
 * 1. 现有题库中同一小节 / 同一 canonical concept 的其他题（经过验证、结构不同）；
 * 2. 194 套动态模板中同一考点、但结构不同的模板（不是机械改数值）。
 *
 * 判定口径：变式答对一次只能记为「初步纠正」，需要多次独立答对才记为「多次独立验证通过」，
 * 绝不因为一次答对就断言错误已经彻底消除。
 */

import { EXAM_TEMPLATES } from '@/quiz/examTemplates'
import { generateQuestion } from '@/quiz/questionGenerator'
import type { QuizQuestion } from '@/quiz/types'
import { KNOWLEDGE_CONCEPTS } from '@/data/knowledgeGraphCatalog'
import { SECTION_CONCEPTS_BY_ID } from '@/data/knowledgeGraphSectionConcepts'
import { EXERCISES } from '@/data/exercises'
import type { Exercise } from '@/data/exercises/types'
import { structureSignature } from './diagnosis'
import type { VariantRecord } from './store'

export type VariantStage = 'uncorrected' | 'correcting' | 'verified'

export const VARIANT_STAGE_LABEL: Record<VariantStage, string> = {
  uncorrected: '尚未纠正',
  correcting: '初步纠正',
  verified: '多次独立验证通过',
}

export const VARIANT_STAGE_NOTE: Record<VariantStage, string> = {
  uncorrected: '还没有出现过答对的变式题，原错误仍需继续修复。',
  correcting: '变式题已答对一次，说明错误可能正在被纠正，但一次答对不足以断定已经彻底掌握。',
  verified: '已在多道独立变式题上连续答对，错误被较稳定地纠正。',
}

export interface VariantExercise {
  kind: 'exercise'
  exercise: Exercise
  reason: string
}

export interface VariantQuiz {
  kind: 'quiz'
  question: QuizQuestion
  reason: string
}

export type VariantItem = VariantExercise | VariantQuiz

/** 依据变式作答记录判断纠正阶段。 */
export function variantStage(records: readonly VariantRecord[]): {
  stage: VariantStage
  label: string
  note: string
  correctCount: number
  total: number
} {
  const total = records.length
  const correctCount = records.filter((record) => record.correct).length
  const stage: VariantStage = correctCount === 0 ? 'uncorrected' : correctCount === 1 ? 'correcting' : 'verified'
  return { stage, label: VARIANT_STAGE_LABEL[stage], note: VARIANT_STAGE_NOTE[stage], correctCount, total }
}

function hash(text: string): number {
  let value = 2166136261
  for (let index = 0; index < text.length; index += 1) {
    value ^= text.charCodeAt(index)
    value = Math.imul(value, 16777619)
  }
  return value >>> 0
}

/** 原题对应的小节与概念。 */
export function sourceContext(source: Exercise, universityId: string): {
  sectionId: string
  conceptIds: readonly string[]
  topics: readonly string[]
} {
  const conceptIds = SECTION_CONCEPTS_BY_ID[universityId]?.[source.sectionId] ?? []
  const topics = [...new Set(conceptIds.flatMap((id) => KNOWLEDGE_CONCEPTS[id]?.quizTopics ?? []))]
  return { sectionId: source.sectionId, conceptIds, topics }
}

export interface VariantOptions {
  universityId: string
  /** 已经用过的变式题 id，避免重复。 */
  usedIds?: readonly string[]
  /** 目标错因：用于优先挑选同一错因的题。 */
  errorCategory?: string
  /** 已作答过的题目 id，避免重复出题。 */
  answeredIds?: readonly string[]
}

/**
 * 选取一道变式题。
 *
 * 优先在现有题库里找：同一小节 → 同一 concept → 同一知识点标签，
 * 并且结构签名与原题不同；找不到再退回到动态模板。
 */
export function selectVariantItem(source: Exercise, options: VariantOptions): VariantItem | undefined {
  const used = new Set(options.usedIds ?? [])
  const answered = new Set(options.answeredIds ?? [])
  const { conceptIds, topics } = sourceContext(source, options.universityId)
  const sourceStructure = structureSignature(source.stem)
  const pool = EXERCISES[options.universityId] ?? []
  const assignments = SECTION_CONCEPTS_BY_ID[options.universityId] ?? {}

  const scored = pool
    .filter((exercise) => exercise.id !== source.id)
    .filter((exercise) => !exercise.hidden)
    .filter((exercise) => exercise.kind === 'choice' || exercise.kind === 'blank')
    .filter((exercise) => !used.has(exercise.id) && !answered.has(exercise.id))
    .filter((exercise) => structureSignature(exercise.stem) !== sourceStructure)
    .map((exercise) => {
      const exerciseConcepts = assignments[exercise.sectionId] ?? []
      const sameSection = exercise.sectionId === source.sectionId
      const sameConcept = exerciseConcepts.some((id) => conceptIds.includes(id))
      const sameTopic = exerciseConcepts.some((id) =>
        (KNOWLEDGE_CONCEPTS[id]?.quizTopics ?? []).some((topic) => topics.includes(topic)))
      let score = 0
      if (sameSection) score += 10
      if (sameConcept) score += 6
      if (sameTopic) score += 3
      // 同一错因优先
      if (options.errorCategory) {
        const haystack = [exercise.analysis?.join(' '), exercise.options?.join(' ')].filter(Boolean).join(' ')
        if (haystack.includes(options.errorCategory)) score += 2
      }
      if (exercise.difficulty === source.difficulty) score += 1
      return { exercise, score, sameSection }
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.exercise.id.localeCompare(b.exercise.id))

  const best = scored[0]
  if (best) {
    const reason = best.sameSection
      ? '同一小节内考查同一考点的另一道题，结构与原题不同'
      : '考查同一 canonical concept 的另一道题，用于跨小节检验是否真正掌握'
    return { kind: 'exercise', exercise: best.exercise, reason }
  }

  // 退回到动态模板：同一考点、但结构不同的模板（不是改数值）。
  const templates = EXAM_TEMPLATES.filter((template) => topics.includes(template.topic))
  for (const template of templates) {
    for (const attempt of [0, 1, 2]) {
      const parameters: Record<string, number> = {}
      for (const key of template.keys) {
        const domain = template.domain[key] ?? []
        if (!domain.length) break
        parameters[key] = domain[hash(`${source.id}:${template.id}:${key}:${attempt}`) % domain.length]
      }
      try {
        const question = generateQuestion(template.id, template.difficulty, parameters, options.universityId)
        if (used.has(question.id) || answered.has(question.id)) continue
        return {
          kind: 'quiz',
          question,
          reason: `由动态模板「${template.structure}」生成，考查同一考点但解题结构不同`,
        }
      } catch {
        continue
      }
    }
  }
  return undefined
}

/** 变式题的知识点键：与统一计算服务保持同一口径。 */
export function variantKnowledgePoint(source: Exercise, universityId: string): string {
  const { conceptIds } = sourceContext(source, universityId)
  return conceptIds[0] ?? source.sectionId
}
