import type { ExprNode, FnName } from './ast'
import { FN_NAMES } from './funcs'

/**
 * 表达式解析器：词法 + 递归下降，绝不使用 eval/Function。
 * 支持 + - * / ^（右结合）、括号、一元正负、隐式乘法（2x、3sin(x)、(x+1)(x-1)）、
 * 常量 pi/e、函数见 funcs.ts 的 FN_NAMES（三角/反三角/双曲/指数对数/幂开方/绝对值）、变量 x。
 */

type Tok = { t: 'num'; v: number } | { t: 'id'; v: string } | { t: 'op'; v: string }

const FN_SET = new Set<string>(FN_NAMES)

function tokenize(src: string): Tok[] | null {
  const s = src
    .replace(/[−–—]/g, '-')
    .replace(/[×∙]/g, '*')
    .replace(/÷/g, '/')
    .replace(/\*\*/g, '^')
    .replace(/π/g, 'pi')
    .replace(/√/g, 'sqrt')
    .replace(/[，,]/g, ' ')
    .toLowerCase()
  const toks: Tok[] = []
  let i = 0
  while (i < s.length) {
    const c = s[i]
    if (c === ' ' || c === '\t' || c === '\n' || c === '\r') {
      i++
      continue
    }
    if ((c >= '0' && c <= '9') || c === '.') {
      let j = i
      let dots = 0
      while (j < s.length && ((s[j] >= '0' && s[j] <= '9') || s[j] === '.')) {
        if (s[j] === '.') dots++
        j++
      }
      if (dots > 1 || s.slice(i, j) === '.') return null
      if (s[j] === 'e') {
        let k = j + 1
        if (s[k] === '+' || s[k] === '-') k++
        const exponentStart = k
        while (k < s.length && s[k] >= '0' && s[k] <= '9') k++
        if (k > exponentStart) j = k
      }
      const raw = s.slice(i, j)
      const v = Number.parseFloat(raw)
      if (!Number.isFinite(v)) return null
      toks.push({ t: 'num', v })
      i = j
      continue
    }
    if (c >= 'a' && c <= 'z') {
      let j = i
      while (j < s.length && s[j] >= 'a' && s[j] <= 'z') j++
      toks.push({ t: 'id', v: s.slice(i, j) })
      i = j
      continue
    }
    if ('+-*/^()'.includes(c)) {
      toks.push({ t: 'op', v: c })
      i++
      continue
    }
    return null
  }
  return toks
}

class Parser {
  private p = 0
  private readonly toks: Tok[]
  constructor(toks: Tok[]) {
    this.toks = toks
  }

  private peek(): Tok | undefined {
    return this.toks[this.p]
  }
  private eat(op: string): boolean {
    const t = this.peek()
    if (t && t.t === 'op' && t.v === op) {
      this.p++
      return true
    }
    return false
  }
  /** 下一个 token 是否可能作为一个原子表达式的开头（用于隐式乘法判定） */
  private startsAtom(): boolean {
    const t = this.peek()
    return !!t && (t.t === 'num' || t.t === 'id' || (t.t === 'op' && t.v === '('))
  }

  parse(): ExprNode | null {
    const node = this.expr()
    if (node === null || this.p !== this.toks.length) return null
    return node
  }

  private expr(): ExprNode | null {
    let left = this.term()
    if (left === null) return null
    for (;;) {
      if (this.eat('+')) {
        const r = this.term()
        if (r === null) return null
        left = { k: 'add', a: left, b: r }
      } else if (this.eat('-')) {
        const r = this.term()
        if (r === null) return null
        left = { k: 'sub', a: left, b: r }
      } else return left
    }
  }

  private term(): ExprNode | null {
    let left = this.unary()
    if (left === null) return null
    for (;;) {
      if (this.eat('*')) {
        const r = this.unary()
        if (r === null) return null
        left = { k: 'mul', a: left, b: r }
      } else if (this.eat('/')) {
        const r = this.unary()
        if (r === null) return null
        left = { k: 'div', a: left, b: r }
      } else if (this.startsAtom()) {
        // 隐式乘法：2x、x e、2(x+1)、(x+1)(x-1)
        const r = this.unary()
        if (r === null) return null
        left = { k: 'mul', a: left, b: r }
      } else return left
    }
  }

  private unary(): ExprNode | null {
    if (this.eat('-')) {
      const a = this.unary()
      return a === null ? null : { k: 'neg', a }
    }
    if (this.eat('+')) return this.unary()
    return this.power()
  }

  private power(): ExprNode | null {
    const base = this.atom()
    if (base === null) return null
    if (this.eat('^')) {
      const exp = this.unary()
      if (exp === null) return null
      return { k: 'pow', a: base, b: exp }
    }
    return base
  }

  private atom(): ExprNode | null {
    const t = this.peek()
    if (!t) return null
    if (t.t === 'num') {
      this.p++
      return { k: 'num', v: t.v }
    }
    if (t.t === 'op' && t.v === '(') {
      this.p++
      const inner = this.expr()
      if (inner === null || !this.eat(')')) return null
      return inner
    }
    if (t.t === 'id') {
      if (FN_SET.has(t.v)) {
        const name = t.v as FnName
        this.p++
        if (!this.eat('(')) return null
        const arg = this.expr()
        if (arg === null || !this.eat(')')) return null
        return { k: 'fn', name, a: arg }
      }
      if (t.v === 'x') {
        this.p++
        return { k: 'var' }
      }
      if (t.v === 'pi') {
        this.p++
        return { k: 'const', v: Math.PI, name: 'pi' }
      }
      if (t.v === 'e') {
        this.p++
        return { k: 'const', v: Math.E, name: 'e' }
      }
      return null
    }
    return null
  }
}

/** 解析表达式；非法输入返回 null（不抛异常，便于接用户手工输入）。 */
export function parseExpr(source: string): ExprNode | null {
  if (!source || !source.trim()) return null
  const toks = tokenize(source)
  if (!toks || toks.length === 0) return null
  return new Parser(toks).parse()
}

/** 解析并保证成功，用于代码内书写的静态表达式（失败即开发期错误）。 */
export function mustParse(source: string): ExprNode {
  const node = parseExpr(source)
  if (!node) throw new Error(`[lab] 表达式解析失败：${source}`)
  return node
}
