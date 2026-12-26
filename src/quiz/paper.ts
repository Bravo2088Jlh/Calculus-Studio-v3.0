import {
  QUIZ_SELF_GRADE_LABEL,
  type QuizAnswer,
  type QuizAttempt,
  type QuizAttemptAnswer,
  type QuizBooleanAnswer,
  type QuizChapterId,
  type QuizChoiceQuestion,
  type QuizDifficulty,
  type QuizGroupStat,
  type QuizOption,
  type QuizOptionId,
  type QuizPaper,
  type QuizPaperConfig,
  type QuizPaperItem,
  type QuizQuestion,
  type QuizSelfGrade,
} from './types'
import { isOpenQuestion } from './questionGenerator'

const OPTION_IDS: QuizOptionId[] = ['A', 'B', 'C', 'D']

export type RandomSource = () => number

export type PaperGenerationResult =
  | { ok: true; paper: QuizPaper }
  | { ok: false; available: number; requested: number }

function shuffled<T>(values: readonly T[], random: RandomSource): T[] {
  const result = [...values]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function makeId(random: RandomSource): string {
  return `quiz-${Date.now().toString(36)}-${Math.floor(random() * 0xffffff).toString(36).padStart(6, '0')}`
}

export function eligibleQuestions(questions: readonly QuizQuestion[], config: QuizPaperConfig): QuizQuestion[] {
  return questions.filter(
    (question) =>
      config.chapters.includes(question.chapter) &&
      (config.kind === 'mixed' ||
        (config.kind === 'open' ? question.kind === 'solution' || question.kind === 'proof' : question.kind === config.kind)) &&
      (config.difficulty === 'mixed' || question.difficulty === config.difficulty),
  )
}

function allocateByChapter(
  questions: readonly QuizQuestion[],
  chapters: readonly QuizChapterId[],
  count: number,
  random: RandomSource,
  shuffleQuestions: boolean,
): QuizQuestion[] {
  const uniqueChapters = [...new Set(chapters)]
  const pools = new Map<QuizChapterId, QuizQuestion[]>()
  for (const chapter of uniqueChapters) {
    const pool = questions.filter((question) => question.chapter === chapter)
    pools.set(chapter, shuffleQuestions ? shuffled(pool, random) : pool)
  }

  const quotas = new Map<QuizChapterId, number>()
  const base = Math.floor(count / uniqueChapters.length)
  const remainder = count % uniqueChapters.length
  uniqueChapters.forEach((chapter, index) => quotas.set(chapter, base + (index < remainder ? 1 : 0)))

  const selected: QuizQuestion[] = []
  for (const chapter of uniqueChapters) {
    const pool = pools.get(chapter) ?? []
    const take = Math.min(quotas.get(chapter) ?? 0, pool.length)
    selected.push(...pool.splice(0, take))
  }

  const leftovers = uniqueChapters.flatMap((chapter) => pools.get(chapter) ?? [])
  selected.push(...(shuffleQuestions ? shuffled(leftovers, random) : leftovers).slice(0, count - selected.length))
  return shuffleQuestions ? shuffled(selected, random) : selected
}

function toPaperItems(questions: readonly QuizQuestion[], config: QuizPaperConfig, random: RandomSource): QuizPaperItem[] {
  return questions.map((question) => {
    let optionOrder: QuizOptionId[] = []
    if (question.kind === 'choice') {
      if (config.shuffleOptions) optionOrder = shuffled(OPTION_IDS, random)
      else if (question.templateId) {
        // Stable display order keeps the internal answer IDs compatible with older papers.
        let hash = 2166136261
        for (const character of question.id) hash = Math.imul(hash ^ character.charCodeAt(0), 16777619)
        const offset = (hash >>> 0) % OPTION_IDS.length
        optionOrder = [...OPTION_IDS.slice(offset), ...OPTION_IDS.slice(0, offset)]
      } else optionOrder = [...OPTION_IDS]
    }
    return { questionId: question.id, optionOrder }
  })
}

export function generateRandomPaper(
  questions: readonly QuizQuestion[],
  config: QuizPaperConfig,
  random: RandomSource = Math.random,
): PaperGenerationResult {
  const eligible = eligibleQuestions(questions, config)
  if (!Number.isInteger(config.count) || config.count < 1 || config.chapters.length === 0) {
    return { ok: false, available: eligible.length, requested: config.count }
  }
  if (eligible.length < config.count) return { ok: false, available: eligible.length, requested: config.count }

  const selected = eligible.every(question=>question.structure)
    ? diversifyOrder(eligible, random, config.shuffleQuestions).slice(0, config.count)
    : allocateByChapter(eligible, config.chapters, config.count, random, config.shuffleQuestions)
  return {
    ok: true,
    paper: {
      id: makeId(random),
      config,
      source: 'random',
      items: toPaperItems(selected, config, random),
      createdAt: Date.now(),
    },
  }
}

function diversifyOrder(questions: QuizQuestion[], random: RandomSource, shuffle: boolean): QuizQuestion[] {
  const pool=shuffle?shuffled(questions,random):[...questions]
  const ordered: QuizQuestion[]=[]
  const remaining = new Map<string | undefined,number>()
  for (const q of pool) remaining.set(q.structure,(remaining.get(q.structure)??0)+1)
  while(pool.length) {
    const previous=ordered.at(-1)
    let index=0, priority=-Infinity
    pool.forEach((q,i)=>{
      const score=(q.structure!==previous?.structure?questions.length:0)+(remaining.get(q.structure)??0)
        +(q.topic!==previous?.topic?0.5:0)
      if(score>priority) {
        index=i
        priority=score
      }
    })
    const [question]=pool.splice(index,1)
    remaining.set(question.structure,(remaining.get(question.structure)??1)-1)
    ordered.push(question)
  }
  return ordered
}

export function generateWrongPaper(
  questions: readonly QuizQuestion[],
  questionIds: readonly string[],
  random: RandomSource = Math.random,
): PaperGenerationResult {
  const byId = new Map(questions.map((question) => [question.id, question]))
  const uniqueIds = [...new Set(questionIds)]
  const selected = uniqueIds.map((id) => byId.get(id)).filter((question): question is QuizQuestion => question !== undefined)
  if (selected.length === 0) return { ok: false, available: 0, requested: uniqueIds.length }

  const config: QuizPaperConfig = {
    chapters: [...new Set(selected.map((question) => question.chapter))],
    kind: 'mixed',
    count: selected.length,
    difficulty: 'mixed',
    shuffleQuestions: true,
    shuffleOptions: true,
  }
  return {
    ok: true,
    paper: {
      id: makeId(random),
      config,
      source: 'wrong',
      items: toPaperItems(shuffled(selected, random), config, random),
      createdAt: Date.now(),
    },
  }
}

export function isSelfGrade(answer: unknown): answer is QuizSelfGrade {
  return answer === 'self-correct' || answer === 'self-partial' || answer === 'self-wrong'
}

export function isAnswerForQuestion(question: QuizQuestion, answer: unknown): answer is QuizAnswer {
  if (question.kind === 'choice') return typeof answer === 'string' && OPTION_IDS.includes(answer as QuizOptionId)
  if (question.kind === 'truefalse') return answer === 'true' || answer === 'false'
  return isSelfGrade(answer)
}

export function isCorrectAnswer(question: QuizQuestion, answer: unknown): boolean {
  if (!isAnswerForQuestion(question, answer)) return false
  // 开放题没有客观标准答案，自评只用于复盘，不能折算为客观正确。
  if (isOpenQuestion(question)) return false
  return answer === question.answer
}

export function objectiveStats(attempt: Pick<QuizAttempt, 'answers'>, bank: readonly QuizQuestion[]) {
  const byId = new Map(bank.map((question) => [question.id, question]))
  let correct = 0
  let total = 0
  for (const answer of attempt.answers) {
    const question = byId.get(answer.questionId)
    if (!question || isOpenQuestion(question)) continue
    total += 1
    if (answer.correct) correct += 1
  }
  return { correct, total, accuracy: total ? Math.round((correct / total) * 100) : 0 }
}

export function gradePaper(paper: QuizPaper, answers: Record<string, QuizAnswer>, bank: readonly QuizQuestion[]): QuizAttempt {
  const byId = new Map(bank.map((question) => [question.id, question]))
  const graded: QuizAttemptAnswer[] = paper.items.map((item) => {
    const question = byId.get(item.questionId)
    if (!question) throw new Error(`题库中不存在题目：${item.questionId}`)
    const submitted = answers[item.questionId] ?? null
    if (isOpenQuestion(question)) {
      return {
        questionId: item.questionId,
        answer: null,
        ...(isSelfGrade(submitted) ? { selfGrade: submitted } : {}),
        correct: false,
      }
    }
    const correct = isCorrectAnswer(question, submitted)
    return { questionId: item.questionId, answer: submitted, correct }
  })
  const objective = objectiveStats({ answers: graded }, bank)
  return {
    id: makeId(Math.random),
    paperId: paper.id,
    submittedAt: Date.now(),
    source: paper.source,
    config: paper.config,
    items: paper.items,
    answers: graded,
    correctCount: objective.correct,
    total: graded.length,
    accuracy: objective.accuracy,
    score: objective.accuracy,
  }
}

export function questionForItem(item: QuizPaperItem, bank: readonly QuizQuestion[]): QuizQuestion {
  const question = bank.find((candidate) => candidate.id === item.questionId)
  if (!question) throw new Error(`题库中不存在题目：${item.questionId}`)
  return question
}

export function displayedOption(question: QuizChoiceQuestion, item: QuizPaperItem, optionId: QuizOptionId): { label: string; option: QuizOption } | null {
  const index = item.optionOrder.indexOf(optionId)
  const option = question.options.find((candidate) => candidate.id === optionId)
  return index >= 0 && option ? { label: OPTION_IDS[index], option } : null
}

export function correctOptionLabel(question: QuizChoiceQuestion, item: QuizPaperItem): string {
  return displayedOption(question, item, question.answer)?.label ?? question.answer
}

export function answerLabel(question: QuizQuestion, answer: QuizAnswer | null, item?: QuizPaperItem): string {
  if (answer === null) return '未作答'
  if (question.kind === 'truefalse') return (answer as QuizBooleanAnswer) === 'true' ? '正确' : '错误'
  if (isOpenQuestion(question)) {
    return QUIZ_SELF_GRADE_LABEL[answer as QuizSelfGrade] ?? '已作答'
  }
  return item ? displayedOption(question, item, answer as QuizOptionId)?.label ?? answer : String(answer)
}

export function selectedMisconception(question: QuizQuestion, answer: QuizAnswer | null): string | null {
  if (isOpenQuestion(question)) return null
  if (question.kind === 'truefalse') return question.misconception
  if (!answer || answer === question.answer) return null
  return question.options.find((option) => option.id === answer)?.misconception ?? null
}

function stat(key: string, label: string, correct: number, total: number): QuizGroupStat {
  return { key, label, correct, total, accuracy: total ? Math.round((correct / total) * 100) : 0 }
}

export function summarizeAttempt(attempt: QuizAttempt, bank: readonly QuizQuestion[]) {
  const byId = new Map(bank.map((question) => [question.id, question]))
  const chapterMap = new Map<QuizChapterId, { correct: number; total: number }>()
  const difficultyMap = new Map<QuizDifficulty, { correct: number; total: number }>()
  const topicMap = new Map<string, { correct: number; total: number }>()
  for (const answer of attempt.answers) {
    const question = byId.get(answer.questionId)
    if (!question || isOpenQuestion(question)) continue

    const chapter = chapterMap.get(question.chapter) ?? { correct: 0, total: 0 }
    chapter.total += 1
    if (answer.correct) chapter.correct += 1
    chapterMap.set(question.chapter, chapter)

    const difficulty = difficultyMap.get(question.difficulty) ?? { correct: 0, total: 0 }
    difficulty.total += 1
    if (answer.correct) difficulty.correct += 1
    difficultyMap.set(question.difficulty, difficulty)

    const topicKey = `${question.chapter}:${question.topic}`
    const topic = topicMap.get(topicKey) ?? { correct: 0, total: 0 }
    topic.total += 1
    if (answer.correct) topic.correct += 1
    topicMap.set(topicKey, topic)
  }

  const chapterLabels: Record<QuizChapterId, string> = { 1: '函数与极限', 2: '连续与导数', 3: '中值定理与导数应用', 4: '不定积分' }
  const difficultyLabels: Record<QuizDifficulty, string> = { basic: '基础', intermediate: '进阶', advanced: '提升', exam: '考研' }
  return {
    chapters: [...chapterMap].map(([chapter, value]) => stat(String(chapter), `第${chapter}章 ${chapterLabels[chapter]}`, value.correct, value.total)),
    difficulties: [...difficultyMap].map(([difficulty, value]) => stat(difficulty, difficultyLabels[difficulty], value.correct, value.total)),
    topics: [...topicMap].map(([key, value]) => stat(key, key.slice(2), value.correct, value.total)).filter((group) => group.correct < group.total),
  }
}
