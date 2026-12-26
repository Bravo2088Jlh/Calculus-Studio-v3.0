import type { Exercise } from '@/data/exercises/types'

const FULLWIDTH = /[０-９ａ-ｚＡ-Ｚ]/g

function normalizeChars(raw: string, stripSpace: boolean): string {
  let t = (raw ?? '').trim()
  t = t.replace(/\$/g, '').replace(/\\\(|\\\)|\\\[|\\\]/g, '')
  if (stripSpace) t = t.replace(/\s+/g, '')
  t = t.toLowerCase()
  t = t.replace(FULLWIDTH, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0))
  t = t.replace(/[－—–−]/g, '-').replace(/×|·/g, '*').replace(/÷/g, '/')
  t = t.replace(/π/g, 'pi').replace(/ρ/g, 'rho').replace(/√/g, 'sqrt')
  t = t.replace(/²/g, '^2').replace(/³/g, '^3')
  t = t.replace(/[。．.;；,，]+$/g, '')
  return t
}

/** 归一化：去空格，用于字符串相等比较。 */
export function normalizeAnswer(raw: string): string {
  return normalizeChars(raw, true)
}

/** 结构归一化：保留空格作词法分隔（数字内部不得断开），用于数值与代数解析。 */
function normalizeStructure(raw: string): string {
  return normalizeChars(raw, false)
}

type Tok = { t: 'num'; v: number } | { t: 'id'; v: string } | { t: 'op'; v: string }

function tokenize(s: string): Tok[] | null {
  const toks: Tok[] = []
  let i = 0
  let prev: Tok | null = null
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
      const raw = s.slice(i, j)
      if (dots > 1 || raw === '.') return null
      const v = parseFloat(raw)
      if (!Number.isFinite(v)) return null
      if (prev && prev.t === 'num') return null
      const t: Tok = { t: 'num', v }
      toks.push(t)
      prev = t
      i = j
    } else if (c >= 'a' && c <= 'z') {
      let j = i
      while (j < s.length && s[j] >= 'a' && s[j] <= 'z') j++
      const t: Tok = { t: 'id', v: s.slice(i, j) }
      toks.push(t)
      prev = t
      i = j
    } else if ('+-*/^()'.includes(c)) {
      const t: Tok = { t: 'op', v: c }
      toks.push(t)
      prev = t
      i++
    } else {
      return null
    }
  }
  return toks
}

/**
 * 安全算术求值器（词法 + 递归下降，绝不使用 eval/Function）。
 * 支持 + - * / ^、括号、一元正负、小数、常量 pi/e 与 sqrt()。
 * 解析失败、含未知符号、除零、中间或最终结果非有限数时返回 null。
 * 空白仅允许出现在词元之间：`10 / 2` 合法，`1 0/2` 视为两个数相邻而拒绝。
 */
export function evalArithmetic(s: string): number | null {
  // 补出省略的乘号：2pi、0.01sqrt(2pi)、2(3+1) 等常见写法。
  // 只在数字或右括号之后、pi/sqrt/左括号之前插入，不影响 1 0 这类相邻数字的拒绝。
  const expanded = (s ?? '').replace(/([0-9)])\s*(?=(?:pi|sqrt|\())/g, '$1*')
  const parsed = tokenize(expanded)
  if (!parsed || parsed.length === 0) return null
  const toks = parsed
  let p = 0
  const isOp = (v: string) => {
    const t = toks[p]
    return !!t && t.t === 'op' && t.v === v
  }
  const opVal = () => (toks[p] as { t: 'op'; v: string }).v
  const finite = (v: number): number | null => (Number.isFinite(v) ? v : null)

  function parseExpr(): number | null {
    let left = parseTerm()
    if (left === null) return null
    while (isOp('+') || isOp('-')) {
      const op = opVal()
      p++
      const right = parseTerm()
      if (right === null) return null
      left = finite(op === '+' ? left + right : left - right)
      if (left === null) return null
    }
    return left
  }
  function parseTerm(): number | null {
    let left = parseUnary()
    if (left === null) return null
    while (isOp('*') || isOp('/')) {
      const op = opVal()
      p++
      const right = parseUnary()
      if (right === null) return null
      if (op === '/' && right === 0) return null
      left = finite(op === '*' ? left * right : left / right)
      if (left === null) return null
    }
    return left
  }
  function parseUnary(): number | null {
    if (isOp('+')) {
      p++
      return parseUnary()
    }
    if (isOp('-')) {
      p++
      const v = parseUnary()
      return v === null ? null : -v
    }
    return parsePower()
  }
  function parsePower(): number | null {
    const base = parseAtom()
    if (base === null) return null
    if (isOp('^')) {
      p++
      const exp = parseUnary()
      if (exp === null) return null
      return finite(Math.pow(base, exp))
    }
    return base
  }
  function parseAtom(): number | null {
    const t = toks[p]
    if (!t) return null
    if (t.t === 'num') {
      p++
      return t.v
    }
    if (t.t === 'id') {
      if (t.v === 'pi') {
        p++
        return Math.PI
      }
      if (t.v === 'e') {
        p++
        return Math.E
      }
      if (t.v === 'sqrt') {
        p++
        const arg = parseAtom()
        if (arg === null || arg < 0) return null
        return Math.sqrt(arg)
      }
      return null
    }
    if (t.t === 'op' && t.v === '(') {
      p++
      const v = parseExpr()
      if (v === null || !isOp(')')) return null
      p++
      return v
    }
    return null
  }

  const result = parseExpr()
  if (result === null || p !== toks.length || !Number.isFinite(result)) return null
  return result
}

export type GradeStatus = 'correct' | 'wrong' | 'invalid'
export interface GradeResult {
  status: GradeStatus
  /** invalid 时给出的格式提示 */
  message?: string
}

/* ---------- 代数式（一元多项式）解析与比较 ---------- */

type PolyCoeffs = Map<number, number>

type PTok = { k: 'n'; v: number; int: boolean } | { k: 'x' } | { k: 'o'; v: string }

function tokenizePoly(s: string): PTok[] | null {
  const toks: PTok[] = []
  let i = 0
  let prev: PTok | null = null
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
      const raw = s.slice(i, j)
      if (dots > 1 || raw === '.') return null
      const v = parseFloat(raw)
      if (!Number.isFinite(v)) return null
      if (prev && prev.k === 'n') return null
      const t: PTok = { k: 'n', v, int: dots === 0 }
      toks.push(t)
      prev = t
      i = j
    } else if (c === 'x') {
      if (i + 1 < s.length && s[i + 1] >= 'a' && s[i + 1] <= 'z') return null
      const t: PTok = { k: 'x' }
      toks.push(t)
      prev = t
      i++
    } else if ('+-*/^'.includes(c)) {
      const t: PTok = { k: 'o', v: c }
      toks.push(t)
      prev = t
      i++
    } else {
      return null
    }
  }
  return toks
}

function outerParensWrap(s: string): boolean {
  if (!s.startsWith('(') || !s.endsWith(')')) return false
  let depth = 0
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') depth++
    else if (s[i] === ')') {
      depth--
      if (depth === 0 && i < s.length - 1) return false
      if (depth < 0) return false
    }
  }
  return depth === 0
}

/** 解析关于 x 的一元多项式（系数可为小数或 a/b 分数，指数为非负整数），失败返回 null。 */
function parsePoly(s: string): PolyCoeffs | null {
  let t = s.trim()
  if (!t) return null
  while (outerParensWrap(t)) t = t.slice(1, -1).trim()
  const toks = tokenizePoly(t)
  if (!toks || toks.length === 0) return null
  let p = 0
  const peek = (): PTok | null => (p < toks.length ? toks[p] : null)
  const isOp = (v: string): boolean => {
    const tk = peek()
    return !!tk && tk.k === 'o' && tk.v === v
  }
  const parseNum = (): { v: number; int: boolean } | null => {
    const tk = peek()
    if (!tk || tk.k !== 'n') return null
    p++
    return { v: tk.v, int: tk.int }
  }
  const parseCoeff = (): number | null => {
    const a = parseNum()
    if (a === null) return null
    if (isOp('/')) {
      p++
      const b = parseNum()
      if (b === null || b.v === 0 || b.int === false) return null
      const v = a.v / b.v
      if (!Number.isFinite(v)) return null
      return v
    }
    return a.v
  }
  const parseUInt = (): number | null => {
    const tk = peek()
    if (!tk || tk.k !== 'n' || !tk.int || !Number.isInteger(tk.v) || tk.v < 0) return null
    p++
    return tk.v
  }
  const parseTerm = (): { c: number; e: number } | null => {
    const start = p
    const tk = peek()
    if (tk && tk.k === 'n') {
      const c = parseCoeff()
      if (c === null) return null
      if (isOp('*')) {
        const save = p
        p++
        if (!(peek() && peek()!.k === 'x')) {
          p = save
        }
      }
      if (peek() && peek()!.k === 'x') {
        p++
        let e = 1
        if (isOp('^')) {
          p++
          const ex = parseUInt()
          if (ex === null) return null
          e = ex
        }
        return { c, e }
      }
      return { c, e: 0 }
    }
    if (tk && tk.k === 'x') {
      p++
      let e = 1
      if (isOp('^')) {
        p++
        const ex = parseUInt()
        if (ex === null) return null
        e = ex
      }
      return { c: 1, e }
    }
    p = start
    return null
  }

  let sign = 1
  if (isOp('+')) p++
  else if (isOp('-')) {
    sign = -1
    p++
  }
  const map: PolyCoeffs = new Map()
  for (;;) {
    const term = parseTerm()
    if (term === null) return null
    map.set(term.e, (map.get(term.e) ?? 0) + sign * term.c)
    if (p === toks.length) return map
    const o = peek()
    if (o && o.k === 'o' && (o.v === '+' || o.v === '-')) {
      sign = o.v === '+' ? 1 : -1
      p++
      continue
    }
    return null
  }
}

function polyEqual(a: PolyCoeffs, b: PolyCoeffs): boolean {
  const keys = new Set([...a.keys(), ...b.keys()])
  for (const k of keys) {
    const va = a.get(k) ?? 0
    const vb = b.get(k) ?? 0
    if (Math.abs(va - vb) > 1e-9 * Math.max(1, Math.abs(va), Math.abs(vb))) return false
  }
  return true
}

/* ---------- 参数式答案的多元多项式等价（如 a^2/2 与 a*a/2） ---------- */

type MPoly = Map<string, number>

const RESERVED_SYMBOLS = /^(?:sin|cos|tan|cot|sec|csc|arcsin|arccos|arctan|sinh|cosh|tanh|ln|log|exp|sqrt|pi|e)/

type MTok = { k: 'n'; v: number } | { k: 'id'; v: string } | { k: 'o'; v: string }

function tokenizeMultivariate(s: string): MTok[] | null {
  const raw: MTok[] = []
  let i = 0
  while (i < s.length) {
    const c = s[i]
    if (c === ' ' || c === '\t' || c === '\n' || c === '\r') {
      i++
    } else if ((c >= '0' && c <= '9') || c === '.') {
      let j = i
      let dots = 0
      while (j < s.length && ((s[j] >= '0' && s[j] <= '9') || s[j] === '.')) {
        if (s[j] === '.') dots++
        j++
      }
      const text = s.slice(i, j)
      if (dots > 1 || text === '.') return null
      const v = parseFloat(text)
      if (!Number.isFinite(v)) return null
      raw.push({ k: 'n', v })
      i = j
    } else if (c >= 'a' && c <= 'z') {
      let j = i
      while (j < s.length && s[j] >= 'a' && s[j] <= 'z') j++
      while (j < s.length && s[j] >= '0' && s[j] <= '9') j++
      raw.push({ k: 'id', v: s.slice(i, j) })
      i = j
    } else if ('+-*/^()'.includes(c)) {
      raw.push({ k: 'o', v: c })
      i++
    } else {
      return null
    }
  }
  const toks: MTok[] = []
  for (const t of raw) {
    const prev = toks[toks.length - 1]
    const prevEndsFactor = !!prev && (prev.k === 'n' || prev.k === 'id' || (prev.k === 'o' && prev.v === ')'))
    const nextStartsFactor = t.k === 'id' || (t.k === 'o' && t.v === '(')
    // 标识符后直接接括号视为函数调用（如 f(x)），不按乘法展开。
    if (prev?.k === 'id' && t.k === 'o' && t.v === '(') return null
    if (prevEndsFactor && nextStartsFactor) toks.push({ k: 'o', v: '*' })
    toks.push(t)
  }
  return toks
}

function monomialKey(powers: Map<string, number>): string {
  return [...powers.entries()]
    .filter(([, exponent]) => exponent !== 0)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, exponent]) => (exponent === 1 ? name : `${name}^${exponent}`))
    .join('*')
}

function monomialPowers(key: string): Map<string, number> {
  const powers = new Map<string, number>()
  if (!key) return powers
  for (const part of key.split('*')) {
    const [name, exponent] = part.split('^')
    powers.set(name, Number(exponent ?? 1))
  }
  return powers
}

function multiAdd(a: MPoly, b: MPoly): MPoly {
  const out: MPoly = new Map(a)
  for (const [key, value] of b) {
    const next = (out.get(key) ?? 0) + value
    if (Math.abs(next) < 1e-12) out.delete(key)
    else out.set(key, next)
  }
  return out
}

function multiScale(poly: MPoly, scale: number): MPoly {
  const out: MPoly = new Map()
  for (const [key, value] of poly) {
    const next = value * scale
    if (Math.abs(next) >= 1e-12) out.set(key, next)
  }
  return out
}

function multiMul(a: MPoly, b: MPoly): MPoly | null {
  const out: MPoly = new Map()
  for (const [ka, va] of a) {
    const pa = monomialPowers(ka)
    for (const [kb, vb] of b) {
      const powers = new Map(pa)
      for (const [name, exponent] of monomialPowers(kb)) {
        powers.set(name, (powers.get(name) ?? 0) + exponent)
      }
      const key = monomialKey(powers)
      const next = (out.get(key) ?? 0) + va * vb
      if (Math.abs(next) < 1e-12) out.delete(key)
      else out.set(key, next)
    }
    if (out.size > 400) return null
  }
  return out
}

function multiConstant(poly: MPoly): number | null {
  if (poly.size === 0) return 0
  if (poly.size > 1 || !poly.has('')) return null
  return poly.get('') ?? null
}

function parseMultivariatePoly(source: string): MPoly | null {
  const toks = tokenizeMultivariate(source.trim())
  if (!toks || toks.length === 0) return null
  let p = 0
  const peek = (): MTok | null => (p < toks.length ? toks[p] : null)
  const isOp = (v: string): boolean => {
    const tk = peek()
    return !!tk && tk.k === 'o' && tk.v === v
  }
  const opValue = (): string => (peek() as { k: 'o'; v: string }).v

  function parseExpr(): MPoly | null {
    let left = parseTerm()
    if (left === null) return null
    while (isOp('+') || isOp('-')) {
      const op = opValue()
      p++
      const right = parseTerm()
      if (right === null) return null
      left = op === '+' ? multiAdd(left, right) : multiAdd(left, multiScale(right, -1))
    }
    return left
  }
  function parseTerm(): MPoly | null {
    let left = parseUnary()
    if (left === null) return null
    while (isOp('*') || isOp('/')) {
      const op = opValue()
      p++
      const right = parseUnary()
      if (right === null) return null
      if (op === '*') {
        const product = multiMul(left, right)
        if (product === null) return null
        left = product
      } else {
        const divisor = multiConstant(right)
        if (divisor === null || divisor === 0) return null
        left = multiScale(left, 1 / divisor)
      }
    }
    return left
  }
  function parseUnary(): MPoly | null {
    if (isOp('+')) {
      p++
      return parseUnary()
    }
    if (isOp('-')) {
      p++
      const value = parseUnary()
      return value === null ? null : multiScale(value, -1)
    }
    return parsePower()
  }
  function parsePower(): MPoly | null {
    const base = parseAtom()
    if (base === null) return null
    if (!isOp('^')) return base
    p++
    const parenthesized = isOp('(')
    if (parenthesized) p++
    const tk = peek()
    if (!tk || tk.k !== 'n' || !Number.isInteger(tk.v) || tk.v < 0 || tk.v > 12) return null
    p++
    const exponent = tk.v
    if (parenthesized) {
      if (!isOp(')')) return null
      p++
    }
    let result: MPoly = new Map([['', 1]])
    for (let i = 0; i < exponent; i++) {
      const next = multiMul(result, base)
      if (next === null) return null
      result = next
    }
    return result
  }
  function parseAtom(): MPoly | null {
    const tk = peek()
    if (!tk) return null
    if (tk.k === 'n') {
      p++
      return new Map([['', tk.v]])
    }
    if (tk.k === 'id') {
      if (RESERVED_SYMBOLS.test(tk.v) || !/^(?:[a-z]\d*|rho)$/.test(tk.v)) return null
      p++
      return new Map([[tk.v, 1]])
    }
    if (tk.k === 'o' && tk.v === '(') {
      p++
      const value = parseExpr()
      if (value === null || !isOp(')')) return null
      p++
      return value
    }
    return null
  }

  const result = parseExpr()
  if (result === null || p !== toks.length) return null
  return result
}

function multiPolyEqual(a: MPoly, b: MPoly): boolean {
  const keys = new Set([...a.keys(), ...b.keys()])
  for (const key of keys) {
    const va = a.get(key) ?? 0
    const vb = b.get(key) ?? 0
    if (Math.abs(va - vb) > 1e-9 * Math.max(1, Math.abs(va), Math.abs(vb))) return false
  }
  return true
}

function isSymbolicExpression(source: string): boolean {
  if (!/[+\-*/^]/.test(source) || source.includes('\\')) return false
  return parseMultivariatePoly(source) !== null
}

/**
 * 填空题判题，三态结果：
 * - correct：归一化字符串相等，或数值题按值相等（容差），或一元多项式按系数相等。
 * - wrong：可解析但与答案不符（记入错题本）。
 * - invalid：数值/代数式无法解析（给格式提示，保留输入，不记错题）。
 */
export function gradeBlank(ex: Exercise, input: string): GradeResult {
  const n = normalizeAnswer(input)
  if (!n) return { status: 'invalid', message: '请输入答案后再提交。' }

  const rawCandidates = [ex.answer, ...(ex.accept ?? [])]
    .filter((x): x is string => !!x)
  if (rawCandidates.length === 0) {
    return { status: 'invalid', message: '该题暂未配置可判定答案。' }
  }

  const candidates = rawCandidates.map(normalizeAnswer)
  const structured = normalizeStructure(input)
  const parsedTargets = candidates.map((candidate) => ({
    numeric: evalArithmetic(candidate),
    polynomial: parsePoly(candidate),
  }))
  const numericTargets = parsedTargets
    .map((target) => target.numeric)
    .filter((value): value is number => value !== null)
  const polyTargets = parsedTargets
    .map((target) => target.polynomial)
    .filter((value): value is PolyCoeffs => value !== null)
  const textAliases = candidates.filter((_, index) =>
    parsedTargets[index].numeric === null && parsedTargets[index].polynomial === null,
  )

  // 数值题必须先做词法/语法解析，不能通过删除空白后的字符串相等来判定。
  // 这样 `1 0` 不会被误判为 `10`，而 `10 / 2` 仍可按值正确判定。
  if (numericTargets.length > 0) {
    if (textAliases.includes(n)) return { status: 'correct' }
    const val = evalArithmetic(structured)
    if (val !== null) {
      const ok = numericTargets.some((t) => Math.abs(t - val) <= 1e-9 * Math.max(1, Math.abs(t)))
      return { status: ok ? 'correct' : 'wrong' }
    }
    if (polyTargets.length === 0) {
      return {
        status: 'invalid',
        message: '无法识别该答案，请输入数值或算式，如 5、1/2、2^2+1。',
      }
    }
  }

  if (polyTargets.length > 0) {
    if (textAliases.includes(n)) return { status: 'correct' }
    const numVal = evalArithmetic(structured)
    const pIn: PolyCoeffs | null = numVal !== null ? new Map([[0, numVal]]) : parsePoly(structured)
    if (pIn === null) {
      return {
        status: 'invalid',
        message: '请用关于 x 的多项式作答，如 x^2+1、2x-3、1/2*x^2。',
      }
    }
    return { status: polyTargets.some((t) => polyEqual(t, pIn)) ? 'correct' : 'wrong' }
  }

  const symbolicTargets = candidates.filter((candidate, index) => {
    const parsed = parsedTargets[index]
    return parsed.numeric === null && parsed.polynomial === null && isSymbolicExpression(candidate)
  })
  if (symbolicTargets.length > 0) {
    const inputPoly = parseMultivariatePoly(structured)
    if (inputPoly !== null) {
      const equal = symbolicTargets.some((target) => {
        const targetPoly = parseMultivariatePoly(target)
        return targetPoly !== null && multiPolyEqual(targetPoly, inputPoly)
      })
      if (equal) return { status: 'correct' }
    }
  }

  // 纯文本题保留合理归一化；无法识别的数值/代数输入已在上方返回 invalid。
  return { status: candidates.includes(n) ? 'correct' : 'wrong' }
}

export function gradeChoice(ex: Exercise, letter: string): boolean {
  return (ex.answer ?? '').trim().toUpperCase() === letter.trim().toUpperCase()
}

export const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']
