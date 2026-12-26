import type { ExprNode } from './ast'
import type { Jet } from './jet'
import {
  jAcos,
  jAdd,
  jAsin,
  jAtan,
  jCos,
  jCosh,
  jDiv,
  jExp,
  jLn,
  jMul,
  jNeg,
  jPow,
  jRecip,
  jScale,
  jSin,
  jSinh,
  jSqrt,
  jSub,
  jTanh,
  jetConst,
  jetX,
  jetZero,
} from './jet'

/** 逐点求值：AST 直接求 f(x)，非法处（0 分母、负数开方/取对数）返回 NaN。 */
export function evalNode(node: ExprNode, x: number): number {
  switch (node.k) {
    case 'num':
      return node.v
    case 'const':
      return node.v
    case 'var':
      return x
    case 'add':
      return evalNode(node.a, x) + evalNode(node.b, x)
    case 'sub':
      return evalNode(node.a, x) - evalNode(node.b, x)
    case 'mul':
      return evalNode(node.a, x) * evalNode(node.b, x)
    case 'div': {
      const denominator = evalNode(node.b, x)
      return denominator === 0 ? NaN : evalNode(node.a, x) / denominator
    }
    case 'pow': {
      const base = evalNode(node.a, x)
      const exponent = evalNode(node.b, x)
      if (!Number.isFinite(base) || !Number.isFinite(exponent)) return NaN
      if (base === 0 && exponent <= 0) return NaN
      if (base < 0 && !Number.isInteger(exponent)) return NaN
      return Math.pow(base, exponent)
    }
    case 'neg':
      return -evalNode(node.a, x)
    case 'fn': {
      const u = evalNode(node.a, x)
      switch (node.name) {
        case 'sin':
          return Math.sin(u)
        case 'cos':
          return Math.cos(u)
        case 'tan':
          return Math.abs(Math.cos(u)) < 1e-14 ? NaN : Math.tan(u)
        case 'cot': {
          const sine = Math.sin(u)
          return Math.abs(sine) < 1e-14 ? NaN : Math.cos(u) / sine
        }
        case 'sec':
          return Math.abs(Math.cos(u)) < 1e-14 ? NaN : 1 / Math.cos(u)
        case 'csc': {
          const sine = Math.sin(u)
          return Math.abs(sine) < 1e-14 ? NaN : 1 / sine
        }
        case 'asin':
          return Math.abs(u) <= 1 ? Math.asin(u) : NaN
        case 'acos':
          return Math.abs(u) <= 1 ? Math.acos(u) : NaN
        case 'atan':
          return Math.atan(u)
        case 'sinh':
          return Math.sinh(u)
        case 'cosh':
          return Math.cosh(u)
        case 'tanh':
          return Math.tanh(u)
        case 'lg':
          return u > 0 ? Math.log10(u) : NaN
        case 'exp':
          return Math.exp(u)
        case 'ln':
          return u > 0 ? Math.log(u) : NaN
        case 'sqrt':
          return u >= 0 ? Math.sqrt(u) : NaN
        case 'abs':
          return Math.abs(u)
      }
    }
  }
  return NaN
}

/**
 * 泰勒模式自动微分：返回 f 在中心 a 处的系数 c[0..order]，c[k] = f^(k)(a)/k!。
 * 因此 c[1] 即 f'(a)、c[2]·2! 即 f''(a)，且泰勒多项式系数即 c 本身。
 * 极点（如 1/x 在 0）与不可展开处返回含 NaN 的系数，由调用方降级处理。
 */
export function jetOf(node: ExprNode, a: number, order: number): Jet {
  if (order <= 0) return [evalNode(node, a)]
  switch (node.k) {
    case 'num':
      return jetConst(node.v, order)
    case 'const':
      return jetConst(node.v, order)
    case 'var':
      return jetX(a, order)
    case 'add':
      return jAdd(jetOf(node.a, a, order), jetOf(node.b, a, order))
    case 'sub':
      return jSub(jetOf(node.a, a, order), jetOf(node.b, a, order))
    case 'mul':
      return jMul(jetOf(node.a, a, order), jetOf(node.b, a, order), order)
    case 'div':
      return jDiv(jetOf(node.a, a, order), jetOf(node.b, a, order))
    case 'pow': {
      const base = jetOf(node.a, a, order)
      if (node.b.k === 'num') return jPow(base, node.b.v)
      if (node.b.k === 'const') return jPow(base, node.b.v)
      return jExp(jMul(jetOf(node.b, a, order), jLn(base), order), order)
    }
    case 'neg':
      return jNeg(jetOf(node.a, a, order))
    case 'fn': {
      const u = jetOf(node.a, a, order)
      switch (node.name) {
        case 'sin':
          return jSin(u)
        case 'cos':
          return jCos(u)
        case 'tan':
          return Math.abs(Math.cos(u[0])) < 1e-14 ? u.map(() => NaN) : jDiv(jSin(u), jCos(u))
        case 'cot':
          return Math.abs(Math.sin(u[0])) < 1e-14 ? u.map(() => NaN) : jDiv(jCos(u), jSin(u))
        case 'sec':
          return Math.abs(Math.cos(u[0])) < 1e-14 ? u.map(() => NaN) : jRecip(jCos(u))
        case 'csc':
          return Math.abs(Math.sin(u[0])) < 1e-14 ? u.map(() => NaN) : jRecip(jSin(u))
        case 'asin':
          return jAsin(u)
        case 'acos':
          return jAcos(u)
        case 'atan':
          return jAtan(u)
        case 'sinh':
          return jSinh(u)
        case 'cosh':
          return jCosh(u)
        case 'tanh':
          return jTanh(u)
        case 'lg':
          return jScale(jLn(u), 1 / Math.LN10)
        case 'exp':
          return jExp(u, order)
        case 'ln':
          return jLn(u)
        case 'sqrt':
          return jSqrt(u)
        case 'abs': {
          if (u[0] !== 0) return u.map((c) => (u[0] < 0 ? -c : c))
          const firstNonzero = u.findIndex((c, k) => k > 0 && c !== 0)
          if (firstNonzero === -1) return u.map(() => 0)
          if (firstNonzero % 2 === 1) return u.map(() => NaN)
          return u.map((c) => (u[firstNonzero] < 0 ? -c : c))
        }
      }
    }
  }
  return jetZero(order)
}

/** f 在 a 处的 k 阶导数（解析值）。 */
export function derivativeAt(node: ExprNode, a: number, k = 1): number {
  const c = jetOf(node, a, Math.max(k, 1))
  const v = c[k]
  if (v === undefined || !Number.isFinite(v)) return NaN
  let fact = 1
  for (let i = 2; i <= k; i++) fact *= i
  return v * fact
}

/** 由泰勒系数按霍纳法则求局部多项式在偏移 h 处的值。 */
export function jetEvaluate(coeffs: number[], h: number): number {
  let acc = 0
  for (let i = coeffs.length - 1; i >= 0; i--) acc = acc * h + coeffs[i]
  return acc
}

/** 系数数组 → Σ c_k(x−a)^k 的 AST，供绘图层逐点求值。 */
export function taylorNode(coeffs: number[], a: number): ExprNode {
  const terms: ExprNode[] = []
  coeffs.forEach((c, k) => {
    if (!Number.isFinite(c) || Math.abs(c) < 1e-14) return
    const coeff: ExprNode = { k: 'num', v: c }
    if (k === 0) {
      terms.push(coeff)
      return
    }
    const shifted: ExprNode = a === 0 ? { k: 'var' } : { k: 'sub', a: { k: 'var' }, b: { k: 'num', v: a } }
    const power: ExprNode = k === 1 ? shifted : { k: 'pow', a: shifted, b: { k: 'num', v: k } }
    terms.push({ k: 'mul', a: coeff, b: power })
  })
  if (terms.length === 0) return { k: 'num', v: 0 }
  return terms.reduce((acc, t) => ({ k: 'add', a: acc, b: t }))
}
