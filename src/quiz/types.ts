export type QuizChapterId = 1 | 2 | 3 | 4
export type QuizDifficulty = 'basic' | 'intermediate' | 'advanced' | 'exam'
export type QuizKind = 'choice' | 'truefalse' | 'solution' | 'proof'
export type QuizOptionId = 'A' | 'B' | 'C' | 'D'
export type QuizBooleanAnswer = 'true' | 'false'
/** 解答/证明题不做自动批改：提交并查看标准解答后，由用户单独自评。 */
export type QuizSelfGrade = 'self-correct' | 'self-partial' | 'self-wrong'
/** 旧版草稿可能把自评存进 answer；新数据只把客观题答案放进 answer。 */
export type QuizAnswer = QuizOptionId | QuizBooleanAnswer | QuizSelfGrade

export const QUIZ_SELF_GRADE_LABEL: Record<QuizSelfGrade, string> = {
  'self-correct': '自评正确',
  'self-partial': '部分正确',
  'self-wrong': '尚未掌握',
}

export interface QuizChapterMeta {
  id: QuizChapterId
  title: string
  shortTitle: string
  topics: string[]
}

export interface QuizOption {
  id: QuizOptionId
  text: string
  misconception: string
}

interface QuizQuestionBase {
  templateId?: string
  templateVersion?: number
  contentHash?: string
  structure?: string
  parameters?: Record<string, number>
  textbook?: string
  id: string
  chapter: QuizChapterId
  topic: string
  difficulty: QuizDifficulty
  stem: string
  explanation: string[]
  source: string
}

export interface QuizChoiceQuestion extends QuizQuestionBase {
  kind: 'choice'
  options: [QuizOption, QuizOption, QuizOption, QuizOption]
  answer: QuizOptionId
}

export interface QuizTrueFalseQuestion extends QuizQuestionBase {
  kind: 'truefalse'
  answer: QuizBooleanAnswer
  misconception: string
}

export interface QuizOpenQuestion extends QuizQuestionBase {
  kind: 'solution' | 'proof'
  /** 完整标准解答或证明，分步展示。 */
  solution: string[]
  /** 关键步骤，用于自评时逐条核对。 */
  keySteps: string[]
  /** 常见错误与失分点。 */
  pitfalls: string[]
  /** 自查清单。 */
  selfCheck: string[]
  /** 最终答案（若有），用于自评对照。 */
  answerText?: string
}

export type QuizQuestion = QuizChoiceQuestion | QuizTrueFalseQuestion | QuizOpenQuestion

export type QuizDifficultyFilter = QuizDifficulty | 'mixed'
export type QuizKindFilter = QuizKind | 'mixed' | 'open'

export interface QuizPaperConfig {
  mode?: 'free' | 'random' | 'weak' | 'adaptive' | 'review'
  topic?: string
  textbook?: string
  chapters: QuizChapterId[]
  kind: QuizKindFilter
  count: number
  difficulty: QuizDifficultyFilter
  shuffleQuestions: boolean
  shuffleOptions: boolean
}

export interface QuizPaperItem {
  questionId: string
  optionOrder: QuizOptionId[]
}

export type QuizPaperSource = 'random' | 'wrong'

export interface QuizPaper {
  id: string
  config: QuizPaperConfig
  source: QuizPaperSource
  items: QuizPaperItem[]
  createdAt: number
}

export interface QuizDraft {
  responseTimes?: Record<string, number>
  viewedAt?: number
  paper: QuizPaper
  answers: Record<string, QuizAnswer>
  /** 解答/证明题的作答草稿文本，仅本地保存，不参与判分。 */
  responses?: Record<string, string>
  marked: string[]
  currentIndex: number
  updatedAt: number
}

export interface QuizAttemptAnswer {
  responseTime?: number
  questionId: string
  /** 客观题答案；开放题固定为 null。 */
  answer: QuizAnswer | null
  /** 开放题提交后的自评，仅用于复盘，不计入客观掌握度。 */
  selfGrade?: QuizSelfGrade
  correct: boolean
}

export interface QuizAttempt {
  id: string
  paperId: string
  submittedAt: number
  source: QuizPaperSource
  config: QuizPaperConfig
  items: QuizPaperItem[]
  answers: QuizAttemptAnswer[]
  /** 解答/证明题的作答原文，随成绩记录保存以便复盘。 */
  responses?: Record<string, string>
  correctCount: number
  total: number
  accuracy: number
  score: number
}

export interface QuizWrongItem {
  guidedMistake?: { step: string; answer: string }
  questionId: string
  wrongCount: number
  reviewCount: number
  lastWrongAt: number
  lastAnswer: QuizAnswer | null
  mastered: boolean
  masteredAt?: number
}

export interface QuizKnowledgeStat {
  chapter: QuizChapterId
  topic: string
  correct: number
  total: number
  lastAt: number
}

export interface QuizBankState {
  generated?: Record<string, QuizQuestion>
  version: 1
  attempts: QuizAttempt[]
  wrong: Record<string, QuizWrongItem>
  knowledge: Record<string, QuizKnowledgeStat>
  drafts: Record<string, QuizDraft>
  recentPracticeAt?: number
}

export interface QuizGroupStat {
  key: string
  label: string
  correct: number
  total: number
  accuracy: number
}
