import type { Exercise, ExerciseDifficulty } from './types'

const source = 'Phase C.1.2 结构化升级'

export function choice(id: string, sectionId: string, difficulty: ExerciseDifficulty, stem: string,
  options: [string, string, string, string], answer: 'A' | 'B' | 'C' | 'D', analysis: string[]): Exercise {
  return { id, sectionId, difficulty, kind: 'choice', stem, options, answer, analysis, source, revision: 2 }
}

export function blank(id: string, sectionId: string, difficulty: ExerciseDifficulty, stem: string,
  answer: string, answerLatex: string, accept: string[], analysis: string[]): Exercise {
  return { id, sectionId, difficulty, kind: 'blank', stem, answer, answerLatex, accept, analysis, source, revision: 2 }
}

export function proof(id: string, sectionId: string, difficulty: ExerciseDifficulty, stem: string,
  hint: string[], solution: string[], analysis: string[]): Exercise {
  return { id, sectionId, difficulty, kind: 'proof', stem, hint, solution, analysis, source, revision: 2 }
}

export function solution(id: string, sectionId: string, difficulty: ExerciseDifficulty, stem: string,
  hint: string[], solution: string[], analysis: string[]): Exercise {
  return { id, sectionId, difficulty, kind: 'solution', stem, hint, solution, analysis, source, revision: 2 }
}
