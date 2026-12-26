import type { QuizQuestion } from '@/quiz/types'
import { stableStringify } from '@/quiz/templateIntegrity'

export const QUIZ_QUESTIONS: QuizQuestion[] = []

export const QUIZ_QUESTION_BY_ID = new Map<string, QuizQuestion>()

function registerQuestions(questions: readonly QuizQuestion[]) {
  for (const q of questions) {
    const existing = QUIZ_QUESTION_BY_ID.get(q.id)
    if (existing) {
      if (stableStringify(existing) !== stableStringify(q)) throw new Error(`动态题目 ID 内容冲突：${q.id}`)
      continue
    }
    QUIZ_QUESTION_BY_ID.set(q.id,q)
    QUIZ_QUESTIONS.push(q)
  }
}

export const registerGenerated = registerQuestions

/** Compatibility archive loaded only when a saved record references an old static question. */
export async function loadLegacyQuestions(ids: ReadonlySet<string>): Promise<void> {
  if ([...ids].every(id => QUIZ_QUESTION_BY_ID.has(id))) return
  const { default: archive } = await import('./legacy-questions.json')
  registerQuestions((archive as QuizQuestion[]).filter(question => ids.has(question.id)))
}

export function clearGenerated() {
  for (let index = QUIZ_QUESTIONS.length - 1; index >= 0; index--) {
    const question = QUIZ_QUESTIONS[index]
    if (!question.templateId) continue
    QUIZ_QUESTION_BY_ID.delete(question.id)
    QUIZ_QUESTIONS.splice(index, 1)
  }
}
