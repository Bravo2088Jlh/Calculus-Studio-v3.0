import { parseExpr } from './parser'
import { FN_LATEX, type FnName } from './funcs'

export type { FnName }

/** 实验室表达式的抽象语法树（一元函数 f(x)），纯数据，与解析、求值、绘图解耦。 */

export type ExprNode =
  | { k: 'num'; v: number }
  | { k: 'const'; v: number; name: 'e' | 'pi' }
  | { k: 'var' }
  | { k: 'add' | 'sub' | 'mul' | 'div' | 'pow'; a: ExprNode; b: ExprNode }
  | { k: 'neg'; a: ExprNode }
  | { k: 'fn'; name: FnName; a: ExprNode }

const POW = 4
const MUL = 3

function precOf(node: ExprNode): number {
  if (node.k === 'pow') return POW
  if (node.k === 'mul' || node.k === 'div') return MUL
  if (node.k === 'neg') return 2
  if (node.k === 'add' || node.k === 'sub') return 1
  return 5
}

function fmtNum(v: number): string {
  if (!Number.isFinite(v)) return String(v)
  if (Number.isInteger(v) && Math.abs(v) < 1e15) return String(v)
  const s = v.toPrecision(6)
  return s.includes('e') ? s : s.replace(/\.?0+$/, '')
}

function operand(node: ExprNode, min: number): string {
  const s = walk(node)
  return precOf(node) < min ? `\\left(${s}\\right)` : s
}

function walk(node: ExprNode): string {
  switch (node.k) {
    case 'num':
      return fmtNum(node.v)
    case 'const':
      return node.name === 'e' ? 'e' : '\\pi'
    case 'var':
      return 'x'
    case 'neg':
      return `-${operand(node.a, 2)}`
    case 'add':
      return `${operand(node.a, 1)} + ${operand(node.b, 1)}`
    case 'sub':
      return `${operand(node.a, 1)} - ${operand(node.b, MUL)}`
    case 'mul': {
      const a = operand(node.a, MUL)
      const b = operand(node.b, MUL)
      // 数字并列才需要显式乘号，其余按数学惯例直接并列
      const join = /[\d.]/.test(a.slice(-1)) && /^[\d.]/.test(b) ? ' \\cdot ' : ''
      return `${a}${join}${b}`
    }
    case 'div':
      return `\\dfrac{${walk(node.a)}}{${walk(node.b)}}`
    case 'pow':
      return `${operand(node.a, POW)}^{${walk(node.b)}}`
    case 'fn': {
      if (node.name === 'sqrt') return `\\sqrt{${walk(node.a)}}`
      if (node.name === 'abs') return `\\left|${walk(node.a)}\\right|`
      return `${FN_LATEX[node.name]}\\left(${walk(node.a)}\\right)`
    }
  }
}

/** AST → LaTeX 源（不含定界符）。 */
export function nodeToLatex(node: ExprNode): string {
  return walk(node)
}

/** 表达式字符串 → LaTeX 源；解析失败时返回原文（去掉空格后的可读形式）。 */
export function exprToLatex(source: string): string {
  const node = parseExpr(source)
  return node ? walk(node) : source
}

/** 若数值与某个简单分数 p/q（q ≤ 5040）足够接近，改用 \dfrac 排版，用于呈现泰勒系数。 */
function rationalLatex(av: number): string | null {
  if (!Number.isFinite(av) || Number.isInteger(av)) return null
  for (let q = 2; q <= 5040; q++) {
    const p = Math.round(av * q)
    if (p < 1) continue
    if (Math.abs(av - p / q) <= 1e-9 * Math.max(1, av)) return `\\dfrac{${p}}{${q}}`
  }
  return null
}

/** 系数数组 → 幂级数 LaTeX，如 x - \dfrac{1}{6} x^{3}。 */
export function coeffsToLatex(coeffs: number[], centerVar = 'x'): string {
  const parts: { text: string; neg: boolean }[] = []
  coeffs.forEach((c, k) => {
    if (!Number.isFinite(c) || Math.abs(c) < 1e-12) return
    const neg = c < 0
    const absC = Math.abs(c)
    const isOne = Math.abs(absC - 1) < 1e-12
    let term = ''
    if (k === 0 || !isOne) {
      const frac = rationalLatex(absC)
      term = frac ? `${frac} ` : `${fmtNum(absC)} `
    }
    if (k > 0) {
      const base = centerVar === 'x' ? 'x' : `\\left(${centerVar}\\right)`
      term += k === 1 ? base : `${base}^{${k}}`
    }
    if (!term.trim()) term = '1'
    parts.push({ text: term.trim(), neg })
  })
  if (parts.length === 0) return '0'
  return parts
    .map((p, i) => (i === 0 ? (p.neg ? '-' : '') + p.text : (p.neg ? ' - ' : ' + ') + p.text))
    .join('')
}
