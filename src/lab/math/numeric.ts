import type { ExprNode } from './ast'
import { evalNode, jetOf } from './core'

export interface Pt {
  x: number
  y: number
}

const isNum = (v: number): boolean => Number.isFinite(v)

/** 曲线采样：非有限值保留为 NaN，由绘图层断开折线（渐近线处自然断开）。 */
export function sampleCurve(node: ExprNode, xMin: number, xMax: number, count: number): Pt[] {
  const pts: Pt[] = []
  const dx = (xMax - xMin) / (count - 1)
  for (let i = 0; i < count; i++) {
    const x = xMin + dx * i
    const y = evalNode(node, x)
    pts.push({ x, y: isNum(y) ? y : NaN })
  }
  return pts
}

/** 导函数曲线：逐点用一阶泰勒系数 c[1]=f'(x) 解析求解，非差商近似。 */
export function sampleDerivative(node: ExprNode, xMin: number, xMax: number, count: number): Pt[] {
  const pts: Pt[] = []
  const dx = (xMax - xMin) / (count - 1)
  for (let i = 0; i < count; i++) {
    const x = xMin + dx * i
    const c = jetOf(node, x, 1)
    pts.push({ x, y: isNum(c[1]) ? c[1] : NaN })
  }
  return pts
}

export type SumMethod = 'left' | 'right' | 'mid' | 'trap'

export const SUM_METHOD_LABEL: Record<SumMethod, string> = {
  left: '左端点和',
  right: '右端点和',
  mid: '中点和',
  trap: '梯形和',
}

export interface Rect {
  x0: number
  x1: number
  /** 矩形高（取样点函数值，可为负） */
  height: number
  sampleX: number
}

export interface RiemannResult {
  n: number
  dx: number
  rects: Rect[]
  /** 代数和（正负相消） */
  sum: number
  /** 正面积与负面积的绝对值 */
  posArea: number
  negArea: number
  /** 几何总面积 */
  totalArea: number
}

/** 黎曼和：等分 [a,b] 为 n 段，按方法取样本高度。 */
export function riemannSum(node: ExprNode, a: number, b: number, n: number, method: SumMethod): RiemannResult {
  const dx = (b - a) / n
  const rects: Rect[] = []
  let sum = 0
  let pos = 0
  let neg = 0
  for (let i = 0; i < n; i++) {
    const x0 = a + i * dx
    const x1 = x0 + dx
    let height: number
    if (method === 'left') height = evalNode(node, x0)
    else if (method === 'right') height = evalNode(node, x1)
    else if (method === 'mid') height = evalNode(node, (x0 + x1) / 2)
    else height = (evalNode(node, x0) + evalNode(node, x1)) / 2
    if (!isNum(height)) {
      sum = NaN
      pos = NaN
      neg = NaN
    } else {
      sum += height * dx
      if (height >= 0) pos += height * dx
      else neg += -height * dx
    }
    rects.push({ x0, x1, height, sampleX: method === 'left' ? x0 : method === 'right' ? x1 : (x0 + x1) / 2 })
  }
  return { n, dx, rects, sum, posArea: pos, negArea: neg, totalArea: pos + neg }
}

/** 复合辛普森积分，作为"参考积分值"的高精度算法来源（非查表、非近似表）。 */
export function referenceIntegral(node: ExprNode, a: number, b: number, panels = 1000): number {
  // 区间退化（上下限重合）时积分定义为 0，否则黎曼和与参考值之差会变成 NaN，误差图整条消失
  if (b === a) return isNum(evalNode(node, a)) ? 0 : NaN
  if (!(b > a)) return NaN
  const n = panels % 2 === 0 ? panels : panels + 1
  const h = (b - a) / n
  let acc = evalNode(node, a) + evalNode(node, b)
  if (!isNum(acc)) return NaN
  for (let i = 1; i < n; i++) {
    const v = evalNode(node, a + i * h)
    if (!isNum(v)) return NaN
    acc += v * (i % 2 === 1 ? 4 : 2)
  }
  return (acc * h) / 3
}

export interface ApproachPoint {
  x: number
  y: number
  /** 与趋近目标的距离 */
  gap: number
  side: 'left' | 'right'
}

/**
 * 双侧逼近取样：以几何级数从左右两侧靠近 a，用于观察 f(x) 是否收敛到同一值。
 * offsets 为相对步长序列，如 [0.5,0.25,0.1,0.05,0.01]。
 */
export function approachFromBothSides(node: ExprNode, a: number, offsets: number[]): ApproachPoint[] {
  const rows: ApproachPoint[] = []
  for (const d of offsets) {
    const xl = a - d
    const xr = a + d
    rows.push({ x: xl, y: evalNode(node, xl), gap: d, side: 'left' })
    rows.push({ x: xr, y: evalNode(node, xr), gap: d, side: 'right' })
  }
  return rows
}

const LIMIT_DELTAS = [1e-2, 1e-3, 1e-4, 1e-5, 1e-6, 1e-7, 1e-8]

/** 从一侧有效样本的尾部判断收敛；几何趋慢时用 Aitken 外推避免把 √x 误判为不收敛。 */
export function estimateOneSidedLimit(node: ExprNode, a: number, side: 'left' | 'right'): number | null {
  const values = LIMIT_DELTAS.map((d) => evalNode(node, side === 'left' ? a - d : a + d)).filter(isNum)
  if (values.length < 5) return null
  const tail = values.slice(-5)
  const differences = tail.slice(1).map((value, i) => Math.abs(value - tail[i]))
  const last = tail[tail.length - 1]
  const previous = tail[tail.length - 2]
  const scale = Math.max(Math.abs(last), Math.abs(previous), 1e-12)
  if (differences.slice(-3).some((value, i, all) => i > 0 && value > all[i - 1] * 1.5)) return null
  if (Math.abs(last - previous) <= 1e-5 * Math.max(1, Math.abs(last), Math.abs(previous))) return last

  const [v0, v1, v2] = tail.slice(-3)
  const denominator = v2 - 2 * v1 + v0
  if (Math.abs(denominator) <= 1e-14 * scale) return null
  const extrapolated = v2 - ((v2 - v1) * (v2 - v1)) / denominator
  if (!isNum(extrapolated)) return null
  const geometric = differences.slice(-3).every((value, i, all) => i === 0 || value < all[i - 1] * 0.75)
  return geometric && Math.abs(extrapolated - last) <= scale ? extrapolated : null
}

/** 双侧极限：两侧都须收敛到同一个有限值；定义域端点只返回单侧估计。 */
export function estimateLimit(node: ExprNode, a: number): number | null {
  const left = estimateOneSidedLimit(node, a, 'left')
  const right = estimateOneSidedLimit(node, a, 'right')
  if (left === null || right === null) return null
  const scale = Math.max(1, Math.abs(left), Math.abs(right))
  return Math.abs(left - right) <= 1e-3 * scale ? (left + right) / 2 : null
}

/** 单侧极限（左/右），用于判断跳跃间断。 */
export function oneSidedLimit(node: ExprNode, a: number, side: 'left' | 'right', delta = 1e-6): number {
  return evalNode(node, side === 'left' ? a - delta : a + delta)
}

/** 生成"好看"的刻度位置。 */
export function niceTicks(min: number, max: number, target = 8): number[] {
  const span = max - min
  if (!(span > 0) || !isNum(span)) return []
  const rough = span / target
  const mag = Math.pow(10, Math.floor(Math.log10(rough)))
  const norm = rough / mag
  const step = (norm >= 5 ? 5 : norm >= 2 ? 2 : 1) * mag
  const start = Math.ceil(min / step) * step
  const out: number[] = []
  for (let v = start; v <= max + step * 1e-6; v += step) out.push(Math.abs(v) < step * 1e-6 ? 0 : v)
  return out
}

/** 保留有效数字并去掉尾随零。 */
export function fmt(v: number, sig = 4): string {
  if (!isNum(v)) return '—'
  if (v === 0) return '0'
  const av = Math.abs(v)
  if (Number.isInteger(v) && av < 1e12) return String(v)
  if (av < 1e-4 || av >= 1e6) return v.toExponential(Math.max(2, sig - 2))
  const s = v.toPrecision(sig)
  return s.includes('e') ? s : s.replace(/\.?0+$/, '')
}

/** 固定小数位，用于表格对齐。 */
export function fmtFixed(v: number, digits = 4): string {
  if (!isNum(v)) return '—'
  const fixed = v.toFixed(digits)
  return /^-0(?:\.0*)?$/.test(fixed) ? fixed.slice(1) : fixed
}

/** 带符号格式化，用于差值展示。 */
export function fmtSigned(v: number, digits = 4): string {
  if (!isNum(v)) return '—'
  return (v >= 0 ? '+' : '') + v.toFixed(digits)
}

/** 相对误差（分母取参考值绝对值，最小 1e-12）。 */
export function relError(approx: number, exact: number): number {
  if (!isNum(approx) || !isNum(exact)) return NaN
  return Math.abs(approx - exact) / Math.max(Math.abs(exact), 1e-12)
}
