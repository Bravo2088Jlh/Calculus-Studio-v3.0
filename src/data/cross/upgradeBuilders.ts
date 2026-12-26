import type { CrossProblem } from '../crossProblems'
import type { ExerciseDifficulty } from '../exercises/types'

const source = 'Phase C.1.2 跨教材结构化升级'

export function crossChoice(id: string, sectionId: string, difficulty: ExerciseDifficulty, stem: string,
  options: [string, string, string, string], correct: 'A' | 'B' | 'C' | 'D', hint: string[], answer: string[]): CrossProblem {
  return { id, sectionId, type: 'choice', difficulty, stem, options, correct, hint, answer, source, revision: 2 }
}

export function crossBlank(id: string, sectionId: string, difficulty: ExerciseDifficulty, stem: string,
  correct: string, answerLatex: string, accept: string[], hint: string[], answer: string[]): CrossProblem {
  return { id, sectionId, type: 'blank', difficulty, stem, correct, answerLatex, accept, hint, answer, source, revision: 2 }
}

export function crossProof(id: string, sectionId: string, difficulty: ExerciseDifficulty, stem: string,
  hint: string[], answer: string[]): CrossProblem {
  return { id, sectionId, type: 'proof', difficulty, stem, hint, answer, source, revision: 2 }
}

export function crossSolution(id: string, sectionId: string, difficulty: ExerciseDifficulty, stem: string,
  hint: string[], answer: string[]): CrossProblem {
  return { id, sectionId, type: 'solution', difficulty, stem, hint, answer, source, revision: 2 }
}
