import type { MathSpec, QuestionTemplate } from './questionTemplates'
import type { QuizChapterId, QuizDifficulty } from './types'

export type Pair = readonly [number, number]
export type Value = number | Pair
export type Parameters = Record<string, number>
export type Domain = Record<string, readonly number[]>
export interface ExamTemplate extends QuestionTemplate {
  difficulty: QuizDifficulty
  structure: string
  domain: Domain
}

export const small = [2, 3, 4, 5, 6, 7] as const
export const signed = [-3, -2, -1, 1, 2, 3] as const
export const powers = [2, 3, 4] as const
export function term(a: number, expr: string) {
  return a === 1 ? expr : a === -1 ? '-' + expr : String(a) + expr
}
export function shift(x: string, a: number) {
  return a === 0 ? x : a > 0 ? `${x}+${a}` : `${x}-${-a}`
}
export const math = (expression: string) => '$' + expression + '$'

export function fraction(value: Value) {
  if (typeof value === 'number') return String(value)
  const [n, d] = value
  if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d) || d === 0) throw new Error('无效有理数')
  let a = Math.abs(n), b = Math.abs(d)
  while (b) [a, b] = [b, a % b]
  const numerator = Math.abs(n) / a
  const denominator = Math.abs(d) / a
  const sign = n * d < 0 ? '-' : ''
  return denominator === 1 ? sign + numerator : sign + `\\frac{${numerator}}{${denominator}}`
}
const numeric = (v: Value) => typeof v === 'number' ? v : v[0] / v[1]

export function values(stem: string, options: readonly Value[], expected: () => number,
  explanation: string[], errors: string[]): MathSpec {
  return labels(stem, options.map(v => math(fraction(v))), options.map(numeric), expected, explanation, errors)
}

/** Use a distinct semantic value for each admissible mathematical conclusion. */
export function labels(stem: string, options: readonly string[], semantics: readonly number[],
  expected: () => number, explanation: string[], errors: string[]): MathSpec {
  return { stem, options: [...options], explanation, reasons: ['正确。', ...errors],
    constantSemantics: semantics, evaluate: i => semantics[i], target: expected }
}

export function primitives(stem: string, expressions: string[], evaluate: (index: number, x: number) => number,
  integrand: (x: number) => number, explanation: string[], errors: string[], points?: number[]): MathSpec {
  const derivative = (i: number, x: number) => {
    const h = 1e-4
    return (evaluate(i, x - 2*h) - 8*evaluate(i, x - h) + 8*evaluate(i, x + h) - evaluate(i, x + 2*h))/(12*h)
  }
  return { stem, options: expressions.map(s => math(s + '+C')), explanation,
    reasons: ['正确。', ...errors], evaluate: derivative, target: integrand, points, tolerance: 1e-7 }
}

export function exam(id: string, chapter: QuizChapterId, topic: string, difficulty: QuizDifficulty,
  structure: string, domain: Domain, build: (p: Parameters) => MathSpec, version = 2): ExamTemplate {
  // Saved papers reference this version. Replace a changed answer or parameter domain with a new ID.
  return { id: id + '-v' + version, version, chapter, topic, difficulty, structure, domain, keys: Object.keys(domain), build }
}
