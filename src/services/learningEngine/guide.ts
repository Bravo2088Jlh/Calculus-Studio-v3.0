/**
 * 自适应引导解题。
 *
 * 交互阶梯：自主尝试 → 检查当前步骤 → 一级提示 → 二级提示 → 关键步骤 → 完整解析。
 *
 * 判断能力边界：
 * - 有可机械核验步骤的题目，用 verifyStep 判断用户当前步骤是否成立；
 * - 无法机械核验的开放式推导，返回 unknown，由用户自评或经授权的 AI 导师判断，
 *   绝不伪造自动判分能力；
 * - 记录提示使用情况，区分独立解题与辅助解题。
 */

import type { Exercise } from '@/data/exercises/types'
import { verifyStep } from './errorAnalysis'

export type GuideStage = 'attempt' | 'check' | 'hint1' | 'hint2' | 'key' | 'solution'

export const GUIDE_STAGES: GuideStage[] = ['attempt', 'check', 'hint1', 'hint2', 'key', 'solution']

export const GUIDE_STAGE_LABEL: Record<GuideStage, string> = {
  attempt: '自主尝试',
  check: '检查当前步骤',
  hint1: '一级提示',
  hint2: '二级提示',
  key: '关键步骤',
  solution: '完整解析',
}

export const GUIDE_STAGE_NOTE: Record<GuideStage, string> = {
  attempt: '先写出你的思路或答案，再逐步展开提示。',
  check: '把你正在做的那一步写下来，系统会尽量做机械核验。',
  hint1: '给出方向性提示，不直接给出答案。',
  hint2: '给出更具体的提示，接近解题入口。',
  key: '展示关键步骤，请对照自己的推导检查。',
  solution: '完整解析（含标准步骤与易错点）。',
}

/** 属于「提示」的阶段：出现这些阶段即视为使用了辅助。 */
export const HINT_STAGES: GuideStage[] = ['hint1', 'hint2', 'key', 'solution']

export interface GuideStageView {
  stage: GuideStage
  label: string
  note: string
  content: string[]
  available: boolean
}

export interface GuideLadder {
  stages: GuideStageView[]
  /** 当前阶段索引（0–5）。 */
  index: number
  current: GuideStage
  hintsUsed: number
  /** 是否在没有任何提示的情况下完成。 */
  answeredIndependently: boolean
}

function referenceSteps(exercise: Exercise): string[] {
  if (exercise.solution?.length) return exercise.solution
  return exercise.analysis ?? []
}

function hintAt(exercise: Exercise, index: number): string[] {
  const hints = exercise.hint ?? []
  if (!hints.length) return []
  const hint = hints[Math.min(index, hints.length - 1)]
  return hint ? [hint] : []
}

/** 构建引导阶梯。stage 为已到达的阶段索引。 */
export function buildGuideLadder(exercise: Exercise, stage: number, hintsUsed = 0): GuideLadder {
  const index = Math.max(0, Math.min(GUIDE_STAGES.length - 1, stage))
  const steps = referenceSteps(exercise)
  const stages: GuideStageView[] = GUIDE_STAGES.map((item, position) => {
    let content: string[] = []
    let available = true
    switch (item) {
      case 'attempt':
        content = ['写出你的思路或答案，系统不会先给提示。']
        break
      case 'check':
        content = [
          '写下你当前正在做的那一步（可以只写一行），系统会尝试机械核验。',
          '核验不了的部分请对照参考步骤自查，或请求 AI 导师复核。',
        ]
        available = steps.length > 0
        break
      case 'hint1':
        content = hintAt(exercise, 0)
        available = content.length > 0
        break
      case 'hint2':
        content = hintAt(exercise, 1)
        available = content.length > 0
        break
      case 'key':
        content = steps.slice(0, 2)
        available = steps.length > 0
        break
      case 'solution':
        content = [...steps, ...(exercise.analysis ?? []).filter((line) => !steps.includes(line))]
        available = steps.length > 0 || (exercise.analysis ?? []).length > 0
        break
    }
    return {
      stage: item,
      label: GUIDE_STAGE_LABEL[item],
      note: GUIDE_STAGE_NOTE[item],
      content,
      available,
      // 未到达的阶段不展示内容
      ...(position > index ? { content: [] } : {}),
    }
  })
  return {
    stages,
    index,
    current: GUIDE_STAGES[index],
    hintsUsed,
    answeredIndependently: hintsUsed === 0,
  }
}

/** 机械核验用户当前步骤。 */
export function checkCurrentStep(
  exercise: Exercise,
  learnerStep: string,
): { verdict: 'ok' | 'invalid' | 'unknown'; basis: string } {
  return verifyStep(learnerStep, referenceSteps(exercise))
}

/** 提示使用统计：区分独立解题与辅助解题。 */
export function summarizeGuideUsage(stage: number, hintsUsed: number): {
  mode: 'independent' | 'assisted'
  label: string
} {
  if (hintsUsed === 0 && stage <= 1) {
    return { mode: 'independent', label: '独立解题（未使用提示）' }
  }
  return { mode: 'assisted', label: `辅助解题（使用了 ${hintsUsed} 级提示）` }
}
