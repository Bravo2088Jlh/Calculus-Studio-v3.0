import { COURSES } from '@/data/courses'
import { crossProblemById, type CrossProblem } from '@/data/crossProblems'
import { displaySource } from '@/data/cross/sources'
import { ALL_EXERCISES, exerciseById } from '@/data/exercises'
import { UNIVERSITY_MAP } from '@/data/universities'
import { OPTION_LETTERS } from '@/components/exercises/grading'
import type { Exercise, ExerciseDifficulty } from '@/data/exercises/types'
import type { QuizQuestion } from '@/quiz/types'
import { isOpenQuestion } from '@/quiz/questionGenerator'
import { QUIZ_QUESTION_BY_ID } from '@/data/quiz-bank'
import { CHAPTER_BY_ID } from '@/data/quiz-bank/chapters'
import { quizCheckpoints } from '@/quiz/guideCheckpoints'
import { buildIntegralGuide, type IntegralGuide } from '@/services/integralGuide'

/**
 * 题目 → 解题引导（calculus-solver）的桥接层。
 * 只做数据搬运与准入判定：题干、选项、答案、提示、解答原文一律取自教材数据，
 * 桥接层不生成题目、不推断答案，缺原文的题目直接判为不可引导。
 */

export type SolverArea = 'limit' | 'mvt' | 'indefinite' | 'definite' | 'integral' | 'other'

export const SOLVER_AREA_META: Record<SolverArea, { label: string; chapterHint: string }> = {
  integral: { label: '积分应用', chapterHint: '积分与应用' },
  other: { label: '综合推导', chapterHint: '解答与证明' },
  limit: { label: '极限', chapterHint: '函数、极限与连续' },
  mvt: { label: '中值定理', chapterHint: '微分中值定理与导数应用' },
  indefinite: { label: '不定积分', chapterHint: '一元函数积分学' },
  definite: { label: '定积分', chapterHint: '一元函数积分学' },
}

export interface SolverOption {
  label: string
  correct?: boolean
  why?: string
}

export interface SolverCheckpoint {
  title: string
  prompt: string
  options: SolverOption[]
  hints: [string, string]
}

export interface SolverPayload {
  /** 题目在本项目中的唯一 id（精选为 xp-*，习题为习题 id） */
  id: string
  area: SolverArea
  kind: 'choice' | 'judge' | 'blank' | 'solution' | 'proof'
  title: string
  /** 原题题干（含 $...$ 行内公式） */
  statement: string
  instruction: string
  options?: SolverOption[]
  accept?: string[]
  answerShow?: string
  hints: string[]
  steps: string[]
  difficulty: ExerciseDifficulty
  textbook: string
  section: string
  source: string
  returnTo: string
  checkpoints?: SolverCheckpoint[]
  integralGuide?: IntegralGuide
  origin?: 'quiz'
}

/** 同词不同义的章节：微分方程的初等积分法、幂级数里的泰勒级数，不属于这四域 */
const AREA_EXCLUDE = /微分方程|初等积分法|级数/

const AREA_RULES: Array<[RegExp, SolverArea]> = [
  [/不定积分/, 'indefinite'],
  [/定积分|变上限/, 'definite'],
  [/中值定理|罗尔|拉格朗日中值|柯西中值|泰勒公式/, 'mvt'],
  [/洛必达|极限|无穷小|无穷大|连续/, 'limit'],
]

const sectionMeta = new Map<string, { area: SolverArea; section: string; textbook: string; universityId: string }>()
for (const [universityId, course] of Object.entries(COURSES)) {
  for (const chapter of course.chapters) {
    for (const section of chapter.sections) {
      const hit = AREA_EXCLUDE.test(section.title) ? undefined : AREA_RULES.find(([re]) => re.test(section.title))
      const integralChapter = /积分/.test(chapter.title) && !/微分方程|级数/.test(chapter.title)
      sectionMeta.set(section.id, {
        area: hit?.[1] ?? (integralChapter ? 'integral' : 'other'),
        section: `${section.number} ${section.title}`,
        textbook: UNIVERSITY_MAP[universityId as keyof typeof UNIVERSITY_MAP]?.shortName ?? universityId,
        universityId,
      })
    }
  }
}

export function solverAreaOfSection(sectionId: string | undefined) {
  if (!sectionId) return null
  const meta = sectionMeta.get(sectionId)
  return meta ? { area: meta.area, section: meta.section, textbook: meta.textbook, universityId: meta.universityId } : null
}

function areaOfStatement(area: SolverArea, statement: string): SolverArea {
  if (!['indefinite', 'definite', 'integral'].includes(area)) return area
  if (/\\int\s*_/.test(statement) || /∫\s*[₀-₉]/.test(statement)) return 'definite'
  if (area === 'integral' && /(?:\\int|∫)/.test(statement)) return 'indefinite'
  return area
}

function integralPayload<T extends { area: SolverArea; statement: string; steps: string[]; hints: string[] }>(base: T): T & { integralGuide?: IntegralGuide } {
  const area = areaOfStatement(base.area, base.statement)
  return { ...base, area, integralGuide: buildIntegralGuide({ ...base, area }) ?? undefined }
}

/** 只有进阶与提升（压轴/较难）两档才提供逐题引导入口 */
export function isSolverDifficulty(difficulty: ExerciseDifficulty | undefined) {
  return (difficulty ?? 'intermediate') !== 'basic'
}

function learnPath(universityId: string, sectionId: string, id: string, difficulty?: ExerciseDifficulty) {
  const query = new URLSearchParams({ tab: id.startsWith('xp-') ? 'cross' : 'exercises', question: id })
  if (!id.startsWith('xp-')) query.set('tier', difficulty ?? 'intermediate')
  return `/universities/${universityId}/learn/${sectionId}?${query}`
}

/** 精选：choice 有 correct 字母才生成作答步；judge 缺 correct 时按解答题展示，不猜答案 */
export function solverPayloadOfCross(p: CrossProblem): SolverPayload | null {
  const meta = solverAreaOfSection(p.sectionId)
  if (!meta || (meta.area === 'other' && p.type !== 'proof' && p.type !== 'solution')) return null
  const base = integralPayload({
    id: p.id,
    area: meta.area,
    title: `${meta.section} · 教材精选`,
    statement: p.stem,
    hints: p.hint ?? [],
    steps: p.answer ?? [],
    difficulty: (p.difficulty ?? 'intermediate') as ExerciseDifficulty,
    textbook: `${meta.textbook}版`,
    section: meta.section,
    source: displaySource(p.source),
    returnTo: learnPath(meta.universityId, p.sectionId, p.id, p.difficulty),
  })
  const letters = p.options?.length ? p.options.map((_, i) => OPTION_LETTERS[i]) : []
  const answerLetter = p.type === 'choice' || p.type === 'judge' ? p.correct : undefined
  if ((p.type === 'choice' || p.type === 'judge') && p.options?.length === letters.length && !!answerLetter && letters.includes(answerLetter)) {
    return {
      ...base,
      kind: p.type === 'judge' ? 'judge' : 'choice',
      instruction: '解答下面的原题（题干与答案均取自跨教材精选原文）',
      options: p.options.map((label, i) => ({ label, correct: letters[i] === answerLetter })),
      answerShow: `${answerLetter}. ${p.options[letters.indexOf(answerLetter!)] ?? ''}`,
    }
  }
  if (p.type === 'blank' && (p.correct || p.accept?.length)) {
    return {
      ...base,
      kind: 'blank',
      instruction: '解答下面的原题（题干与答案均取自跨教材精选原文）',
      accept: [p.correct, ...(p.accept ?? [])].filter((x): x is string => !!x),
      answerShow: p.answerLatex ?? p.correct,
    }
  }
  if ((p.type === 'solution' || p.type === 'proof') && base.steps.length) {
    return { ...base, kind: p.type, instruction: '解答下面的原题（题干与解答均取自跨教材精选原文）' }
  }
  return null
}

/** 课后习题：同一套结构，choice 依赖 answer 字母，blank 依赖 answer/accept */
export function solverPayloadOfExercise(e: Exercise): SolverPayload | null {
  const meta = solverAreaOfSection(e.sectionId)
  if (!meta || (meta.area === 'other' && e.kind !== 'proof' && e.kind !== 'solution')) return null
  const base = integralPayload({
    id: e.id,
    area: meta.area,
    title: `${meta.section} · 课后习题`,
    statement: e.stem,
    hints: e.hint ?? e.analysis ?? [],
    steps: e.solution ?? e.analysis ?? [],
    difficulty: e.difficulty,
    textbook: `${meta.textbook}版`,
    section: meta.section,
    source: displaySource(e.source),
    returnTo: learnPath(meta.universityId, e.sectionId, e.id, e.difficulty),
  })
  const letters = e.options?.length ? e.options.map((_, i) => OPTION_LETTERS[i]) : []
  if (e.kind === 'choice' && e.options?.length === letters.length && !!e.answer && letters.includes(e.answer)) {
    return {
      ...base,
      kind: 'choice',
      instruction: '解答下面的习题（题干与答案均取自本项目习题库）',
      options: e.options.map((label, i) => ({ label, correct: letters[i] === e.answer })),
      answerShow: e.answerLatex ?? `${e.answer}. ${(e.options[e.answer ? letters.indexOf(e.answer) : -1] ?? '')}`,
    }
  }
  if (e.kind === 'blank' && (e.answer || e.accept?.length)) {
    return {
      ...base,
      kind: 'blank',
      instruction: '解答下面的习题（题干与答案均取自本项目习题库）',
      accept: [e.answer, ...(e.accept ?? [])].filter((x): x is string => !!x),
      answerShow: e.answerLatex ?? e.answer,
    }
  }
  if ((e.kind === 'solution' || e.kind === 'proof') && base.steps.length) {
    return { ...base, kind: e.kind, instruction: '解答下面的习题（题干与解答均取自本项目习题库）' }
  }
  return null
}

export function solverPayloadById(id: string | undefined): SolverPayload | null {
  if (!id) return null
  const quiz = QUIZ_QUESTION_BY_ID.get(id)
  if (quiz && canGuideQuizQuestion(quiz)) return solverPayloadOfQuiz(quiz)
  const cross = crossProblemById(id)
  if (cross) return solverPayloadOfCross(cross)
  const exercise = exerciseById(id) ?? ALL_EXERCISES.find((e) => e.id === id)
  return exercise ? solverPayloadOfExercise(exercise) : null
}

export function canGuideQuizQuestion(question: QuizQuestion) {
  if (isOpenQuestion(question)) return false
  return !!question.stem.trim() && question.explanation.some(line => line.trim()) &&
    (question.kind === 'truefalse' || question.options.some(option => option.id === question.answer))
}

export function solverPayloadOfQuiz(question: QuizQuestion): SolverPayload {
  if (isOpenQuestion(question)) throw new Error('解答与证明题不提供引导解题')
  const chapter = CHAPTER_BY_ID[question.chapter].title
  const options = question.kind === 'choice'
    ? question.options.map(option => ({label: option.text, correct: option.id === question.answer, why: option.misconception}))
    : [{label:'正确',correct:question.answer==='true',why:question.misconception},
       {label:'错误',correct:question.answer==='false',why:question.misconception}]
  // The generator appends the answer to its explanation for the report.
  const steps = question.templateId && question.explanation.length > 1
    ? question.explanation.slice(0,-1)
    : question.explanation
  return integralPayload({
    id:question.id, origin:'quiz',
    area:question.chapter===1?'limit':question.chapter===4?'indefinite':
      /中值定理/.test(question.topic)?'mvt':'other',
    kind:question.kind==='truefalse'?'judge':'choice',
    title:question.topic, section:chapter, statement:question.stem,
    options, hints:[], steps,
    checkpoints:quizCheckpoints(question),
    instruction:'先完成关键步骤，再选择原题答案。',
    difficulty:question.difficulty, textbook:'随机化题库', source:question.source,
    returnTo:'/randomized-quiz',
  })
}

/** 入口可见性：四域之内、难度非基础、且题目自带可核对的作答或解答数据 */
export function canGuideProblem(p: CrossProblem) {
  return isSolverDifficulty(p.difficulty) && solverPayloadOfCross(p) !== null
}

export function canGuideExercise(e: Exercise) {
  if (e.id.startsWith('xp-')) {
    const original = crossProblemById(e.id)
    if (original) return canGuideProblem(original)
  }
  return isSolverDifficulty(e.difficulty) && solverPayloadOfExercise(e) !== null
}

/** solver 单文件页面的站内路径（public/solver/calculus-solver.html） */
export const SOLVER_SRC = `${import.meta.env.BASE_URL}solver/calculus-solver.html`

/** 题目卡片入口地址 */
export function solverPathFor(problemId: string) {
  return `/solver?p=${encodeURIComponent(problemId)}`
}

/** 与引擎侧 decodeExternalParam 对齐：UTF-8 JSON 转 base64，供脱离宿主单独打开 */
export function encodeSolverParam(payload: SolverPayload) {
  const bytes = new TextEncoder().encode(JSON.stringify(payload))
  let binary = ''
  bytes.forEach((b) => {
    binary += String.fromCharCode(b)
  })
  return btoa(binary)
}
