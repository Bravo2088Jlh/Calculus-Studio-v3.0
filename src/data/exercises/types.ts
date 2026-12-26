export type ExerciseDifficulty = 'basic' | 'intermediate' | 'advanced' | 'exam'
export type ExerciseKind = 'choice' | 'blank' | 'solution' | 'proof'

/**
 * 练习题。四种题型：
 * - choice 选择题：options 四项，answer 为正确选项字母 A–D。
 * - blank 填空题：answer 为期望的简短答案文本，accept 为可接受的等价写法。
 * - solution 解答题：自主作答后点「完成」记录并展开完整解答对照，可手动加入错题本或标记收藏。
 * - proof 证明题：自主作答后点「完成」记录并展开完整证明对照，可手动加入错题本或标记收藏。
 * 所有题干与解析使用行内公式 $...$（KaTeX）。
 */
export interface Exercise {
  id: string
  sectionId: string
  difficulty: ExerciseDifficulty
  kind: ExerciseKind
  stem: string
  /** choice：四个选项 */
  options?: string[]
  /** choice：正确选项字母；blank：期望答案文本 */
  answer?: string
  /** blank：可接受的等价答案 */
  accept?: string[]
  /** 正确答案的展示形式（行内公式），用于批改后揭示 */
  answerLatex?: string
  /** solution / proof：提示步骤 */
  hint?: string[]
  /** solution / proof：完整解答 / 完整证明 */
  solution?: string[]
  /** 解析步骤（choice / blank） */
  analysis: string[]
  /** 命题来源 */
  source: string
  /** 可选配图（如函数图像题），渲染在题干下方 */
  figure?: { src: string; caption?: string }
  /** 题目修订号；缺省为 1。实质改题使用新 id 并递增修订号。 */
  revision?: number
  /** 旧版本题面：题干核心内容已修订，列表不再展示，历史作答记录仍可解析到原题。 */
  hidden?: boolean
  /** 指向替代该题的新版本 id（配合 hidden 使用，便于追溯版本关系）。 */
  supersededBy?: string
  /** 已勘误说明：历史版本保留时标注原题错误，并引导到正确版本。 */
  erratum?: string
}

export const DIFFICULTY_META: Record<
  ExerciseDifficulty,
  { label: string; short: string; color: string; soft: string; solid: string; desc: string }
> = {
  basic: {
    label: '基础',
    short: '基础',
    color: 'rgb(var(--c-success))',
    soft: 'rgb(var(--c-success-soft))',
    solid: 'rgb(var(--c-success-solid))',
    desc: '紧扣课程例题，巩固概念与基本运算',
  },
  intermediate: {
    label: '进阶',
    short: '进阶',
    color: 'rgb(var(--c-warning))',
    soft: 'rgb(var(--c-warning-soft))',
    solid: 'rgb(var(--c-warning-solid))',
    desc: '参考课后习题与高校期末考试，强化方法',
  },
  advanced: {
    label: '提升',
    short: '提升',
    color: 'rgb(var(--c-danger))',
    soft: 'rgb(var(--c-danger-soft))',
    solid: 'rgb(var(--c-danger-solid))',
    desc: '参考考研真题与大学生数学竞赛，拔高思维',
  },
  exam: {
    label: '考研',
    short: '考研',
    color: 'rgb(var(--c-accent))',
    soft: 'rgb(var(--c-accent-50))',
    solid: 'rgb(var(--c-accent-solid))',
    desc: '对标考研真题综合度：多知识点联动、含参数讨论与方法选择',
  },
}

export const DIFFICULTY_ORDER: ExerciseDifficulty[] = ['basic', 'intermediate', 'advanced', 'exam']

export const KIND_LABEL: Record<ExerciseKind, string> = {
  choice: '选择题',
  blank: '填空题',
  solution: '解答题',
  proof: '证明题',
}

/** 简单小节 2/4/2，内容较多且较难的小节 4/8/4 */
export const TIER_COUNTS = {
  light: { basic: 2, intermediate: 4, advanced: 2 },
  heavy: { basic: 4, intermediate: 8, advanced: 4 },
} as const