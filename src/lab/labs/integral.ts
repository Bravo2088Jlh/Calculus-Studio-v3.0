import { Layers } from 'lucide-react'
import type {
  FormulaLine,
  LabContext,
  LabDefinition,
  LabOutput,
  LabPreset,
  PlotRect,
  PlotSeries,
  PlotView,
  VerifyTask,
} from '@/lab/engine/types'
import { choiceTask } from '@/lab/engine/quiz'
import { mustParse } from '@/lab/math/parser'
import { nodeToLatex, type ExprNode } from '@/lab/math/ast'
import { evalNode } from '@/lab/math/core'
import {
  SUM_METHOD_LABEL,
  fmt,
  fmtFixed,
  fmtSigned,
  referenceIntegral,
  relError,
  riemannSum,
  sampleCurve,
  type SumMethod,
} from '@/lab/math/numeric'

/**
 * 积分实验室：黎曼和 → 定积分。
 * 近似值由等分求和得到，参考值由复合 Simpson（1000 等分）算法给出，
 * 两者的差可用来估计当前分割的误差。
 */

const PRESETS: LabPreset[] = [
  {
    id: 'square',
    group: '多项式',
    label: '$f(x)=x^{2}$',
    expr: 'x^2',
    view: { x: [-0.5, 2.2], y: [-0.4, 4.6] },
    at: 0,
    set: { b: 1 },
    bounds: [
      { key: 'a', min: -2, max: 2 },
      { key: 'b', min: -2, max: 2.2 },
    ],
    remark: '精确值 $\\int_0^1 x^2\\,dx=\\dfrac{1}{3}$，可拿去对照近似结果',
  },
  {
    id: 'linear',
    group: '多项式',
    label: '$f(x)=2x+1$',
    expr: '2x+1',
    view: { x: [-0.5, 3], y: [-1.5, 7.5] },
    at: 0,
    set: { b: 2 },
    bounds: [
      { key: 'a', min: -0.5, max: 2 },
      { key: 'b', min: 0.2, max: 3 },
    ],
    remark: '线性函数：梯形法与中点法都完全精确，误差恒为 0',
  },
  {
    id: 'cubic',
    group: '多项式',
    label: '$f(x)=x^{3}-3x$',
    expr: 'x^3-3x',
    view: { x: [-2.6, 2.6], y: [-4, 4] },
    at: -2,
    set: { b: 2 },
    bounds: [
      { key: 'a', min: -2.4, max: 2 },
      { key: 'b', min: -2, max: 2.4 },
    ],
    remark: '奇函数在 $[-2,2]$ 上正负面积恰好相消，代数和为 0',
  },
  {
    id: 'sqrt',
    group: '幂函数',
    label: '$f(x)=\\sqrt{x}$',
    expr: 'sqrt(x)',
    view: { x: [0, 4.2], y: [0, 2.3] },
    at: 0,
    set: { b: 4 },
    bounds: [
      { key: 'a', min: 0, max: 3.5 },
      { key: 'b', min: 0.4, max: 4.2 },
    ],
    remark: '左端点切线竖直：$\\int_0^4\\sqrt{x}\\,dx=\\dfrac{16}{3}$',
  },
  {
    id: 'recip',
    group: '有理',
    label: '$f(x)=\\frac{1}{x}$',
    expr: '1/x',
    view: { x: [0, 3.2], y: [0, 3.2] },
    at: 1,
    set: { b: 2 },
    bounds: [
      { key: 'a', min: 0.2, max: 2.6 },
      { key: 'b', min: 0.6, max: 3.2 },
    ],
    remark: '$\\int_1^2\\dfrac{dx}{x}=\\ln 2\\approx 0.69315$，黎曼和正是在算对数',
  },
  {
    id: 'arctan',
    group: '有理',
    label: '$f(x)=\\frac{1}{1+x^{2}}$',
    expr: '1/(1+x^2)',
    view: { x: [-0.4, 2.4], y: [-0.2, 1.2] },
    at: 0,
    set: { b: 1 },
    bounds: [
      { key: 'a', min: -0.3, max: 2 },
      { key: 'b', min: 0.2, max: 2.4 },
    ],
    remark: '$\\int_0^1\\dfrac{dx}{1+x^2}=\\dfrac{\\pi}{4}$，用黎曼和可以反推出莱布尼茨级数',
  },
  {
    id: 'exp',
    group: '指对',
    label: '$f(x)=e^{x}$',
    expr: 'e^x',
    view: { x: [-0.5, 2.5], y: [-0.5, 8] },
    at: 0,
    set: { b: 1 },
    bounds: [
      { key: 'a', min: -1, max: 2 },
      { key: 'b', min: 0, max: 2.4 },
    ],
    remark: '精确值 $\\int_0^1 e^x\\,dx=e-1\\approx 1.71828$',
  },
  {
    id: 'decay',
    group: '指对',
    label: '$f(x)=e^{-x}$',
    expr: 'e^(-x)',
    view: { x: [-0.5, 4], y: [-0.4, 2.2] },
    at: 0,
    set: { b: 2 },
    bounds: [
      { key: 'a', min: -0.5, max: 3 },
      { key: 'b', min: 0.3, max: 4 },
    ],
    remark: '$\\int_0^2 e^{-x}\\,dx=1-e^{-2}$，曲线下方面积随上限饱和',
  },
  {
    id: 'ln',
    group: '指对',
    label: '$f(x)=\\ln x$',
    expr: 'ln(x)',
    view: { x: [0, 3.4], y: [-2.6, 1.3] },
    at: 1,
    set: { b: 3 },
    bounds: [
      { key: 'a', min: 0.15, max: 2.6 },
      { key: 'b', min: 0.8, max: 3.4 },
    ],
    remark: '$\\int_1^3\\ln x\\,dx=3\\ln 3-2\\approx 1.29583$，在 $0<x<1$ 的部分，函数值为负，贡献负的代数面积',
  },
  {
    id: 'sine',
    group: '三角',
    label: '$f(x)=\\sin x$',
    expr: 'sin(x)',
    view: { x: [-0.6, 6.4], y: [-1.5, 1.5] },
    at: 0,
    set: { b: 1 },
    bounds: [
      { key: 'a', min: -1, max: 5 },
      { key: 'b', min: 0, max: 6.3 },
    ],
    remark: '上限超过 $\\pi$ 后出现负面积，代数和与几何面积开始分道扬镳',
  },
  {
    id: 'cosine',
    group: '三角',
    label: '$f(x)=\\cos x$',
    expr: 'cos(x)',
    view: { x: [-0.6, 3.8], y: [-1.5, 1.5] },
    at: 0,
    set: { b: Math.PI / 2 },
    bounds: [
      { key: 'a', min: -0.6, max: 3 },
      { key: 'b', min: 0.2, max: 3.8 },
    ],
    remark: '$\\int_0^{\\frac{\\pi}{2}}\\cos x\\,dx=1$：越过 $\\dfrac{\\pi}{2}$ 后面积开始抵消',
  },
  {
    id: 'sinSq',
    group: '三角',
    label: '$f(x)=\\sin^{2}x$',
    expr: 'sin(x)^2',
    view: { x: [-0.5, 3.7], y: [-0.2, 1.3] },
    at: 0,
    set: { b: Math.PI },
    bounds: [
      { key: 'a', min: -0.5, max: 3 },
      { key: 'b', min: 0.3, max: 3.7 },
    ],
    remark: '$\\int_0^{\\pi}\\sin^2 x\\,dx=\\dfrac{\\pi}{2}$，恰好是外接矩形面积的一半',
  },
  {
    id: 'secSq',
    group: '三角',
    label: '$f(x)=\\sec^{2}x$',
    expr: 'sec(x)^2',
    view: { x: [-0.15, 1.4], y: [-0.5, 13] },
    at: 0,
    set: { b: 1 },
    bounds: [
      { key: 'a', min: 0, max: 1 },
      { key: 'b', min: 0.4, max: 1.3 },
    ],
    remark: '$\\int_0^1\\sec^2 x\\,dx=\\tan 1\\approx 1.55741$：被积函数正好是 $\\tan x$ 的导数',
  },
  {
    id: 'atan',
    group: '反三角',
    label: '$f(x)=\\arctan x$',
    expr: 'atan(x)',
    view: { x: [-0.4, 2.6], y: [-0.3, 1.4] },
    at: 0,
    set: { b: 2 },
    bounds: [
      { key: 'a', min: -0.4, max: 2 },
      { key: 'b', min: 0.3, max: 2.6 },
    ],
    remark: '$\\int_0^2\\arctan x\\,dx=2\\arctan 2-\\dfrac{\\ln 5}{2}\\approx 1.40958$',
  },
  {
    id: 'invsqrt',
    group: '反三角',
    label: '$f(x)=\\frac{1}{\\sqrt{1-x^{2}}}$',
    expr: '1/sqrt(1-x^2)',
    view: { x: [-1.05, 1.05], y: [-0.4, 3.6] },
    at: 0,
    set: { b: 0.7 },
    bounds: [
      { key: 'a', min: -0.95, max: 0.6 },
      { key: 'b', min: 0.1, max: 0.95 },
    ],
    remark: '$\\int_0^{0.7}\\dfrac{dx}{\\sqrt{1-x^2}}=\\arcsin 0.7\\approx 0.77540$；被积函数在 $x=\\pm1$ 处发散，当前区间避开了端点',
  },
  {
    id: 'sinh',
    group: '双曲',
    label: '$f(x)=\\sinh x$',
    expr: 'sinh(x)',
    view: { x: [-0.5, 2.2], y: [-1.5, 5] },
    at: 0,
    set: { b: 1 },
    bounds: [
      { key: 'a', min: -0.5, max: 1.6 },
      { key: 'b', min: 0.2, max: 2.2 },
    ],
    remark: '$\\int_0^1\\sinh x\\,dx=\\cosh 1-1\\approx 0.54308$',
  },
  {
    id: 'tanh',
    group: '双曲',
    label: '$f(x)=\\tanh x$',
    expr: 'tanh(x)',
    view: { x: [-0.6, 3.2], y: [-0.8, 1.3] },
    at: 0,
    set: { b: 2 },
    bounds: [
      { key: 'a', min: -0.6, max: 2.4 },
      { key: 'b', min: 0.3, max: 3.2 },
    ],
    remark: '$\\int_0^2\\tanh x\\,dx=\\ln\\cosh 2\\approx 1.32500$，饱和曲线下的面积仍在增长',
  },
  {
    id: 'gauss',
    group: '复合',
    label: '$f(x)=e^{-x^{2}}$',
    expr: 'e^(-x^2)',
    view: { x: [-2.6, 2.6], y: [-0.2, 1.3] },
    at: -1,
    set: { b: 1 },
    bounds: [
      { key: 'a', min: -2.4, max: 1 },
      { key: 'b', min: -1, max: 2.4 },
    ],
    remark: '原函数不是初等函数，通常用数值积分求近似值；参考值由复合 Simpson 算法给出',
  },
  {
    id: 'sinc',
    group: '复合',
    label: '$f(x)=\\frac{\\sin x}{x}$',
    expr: 'sin(x)/x',
    view: { x: [-1, 6.4], y: [-0.3, 1.2] },
    at: 0.1,
    set: { b: 3 },
    bounds: [
      { key: 'a', min: 0.05, max: 2.5 },
      { key: 'b', min: 0.6, max: 6.2 },
    ],
    remark: '$\\dfrac{\\sin x}{x}$ 的原函数同样非初等，$\\int_0^3\\dfrac{\\sin x}{x}\\,dx\\approx 1.84865$',
  },
  {
    id: 'abs',
    group: '复合',
    label: '$f(x)=|x|$',
    expr: 'abs(x)',
    view: { x: [-2.6, 2.6], y: [-0.5, 2.8] },
    at: -1,
    set: { b: 2 },
    bounds: [
      { key: 'a', min: -2.5, max: 1 },
      { key: 'b', min: -1, max: 2.6 },
    ],
    remark: '尖点处不可导：$\\int_{-1}^{2}|x|\\,dx=\\dfrac{5}{2}$，中点法比梯形法更稳',
  },
]

const N_STEPS = [4, 8, 16, 32, 64, 128, 256]

function build(ctx: LabContext): LabOutput {
  const node = mustParse(ctx.preset.expr)
  const a = ctx.num.a
  const b = ctx.num.b
  const n = Math.max(1, Math.round(ctx.num.n))
  const method = (ctx.sel.method as SumMethod) || 'mid'
  const showTable = ctx.flag.showTable

  const lo = Math.min(a, b)
  const hi = Math.max(a, b)
  const swapped = b < a
  const orientation = swapped ? -1 : 1
  const R = riemannSum(node, lo, hi, n, method)
  const ref = referenceIntegral(node, lo, hi)
  const signedSum = R.sum * orientation
  const signedRef = ref * orientation
  const err = signedSum - signedRef
  const [xMin, xMax] = ctx.preset.view.x

  const rects: PlotRect[] = R.rects.map((r) => ({
    x0: r.x0,
    x1: r.x1,
    y0: 0,
    y1: Number.isFinite(r.height) ? r.height : 0,
    tone: Number.isFinite(r.height) && r.height < 0 ? 'negative' : 'positive',
  }))

  const mainSeries: PlotSeries[] = [
    { role: 'function', points: sampleCurve(node, xMin, xMax, 700), sample: (lo, hi, count) => sampleCurve(node, lo, hi, count), label: '原函数 $f(x)$' },
  ]

  // 初始放大聚焦在积分区间的中点，纵向对准"等面积矩形"的高度，让矩形与曲线的差异占满画面
  const meanY = hi > lo && Number.isFinite(ref) ? ref / (hi - lo) : NaN
  const focusY = Number.isFinite(meanY) ? meanY : evalNode(node, (lo + hi) / 2)

  const mainPlot: PlotView = {
    title: '黎曼和与曲线下方面积',
    caption: '绿色矩形计正面积、红色矩形计负面积；它们的代数和就是 $\\int_a^b f$ 的近似值',
    x: [xMin, xMax],
    y: ctx.preset.view.y,
    focus: Number.isFinite(focusY) ? [(lo + hi) / 2, focusY] : undefined,
    series: mainSeries,
    rects,
    guides: [
      { axis: 'x', at: lo, role: 'aux' },
      { axis: 'x', at: hi, role: 'aux' },
    ],
    handles: [
      { id: 'a', x: lo, y: evalNode(node, lo), role: 'secant', label: '下限', lock: 'x' },
      { id: 'b', x: hi, y: evalNode(node, hi), role: 'tangent', label: '上限', lock: 'x' },
    ],
    onDrag: (id, x): Record<string, number> => (id === 'a' ? { a: x } : { b: x }),
  }

  // 误差随分割数变化：直接量化"细分越多越准"（取样点稀疏，避免拖拽时高频重算）
  const nMax = Math.max(24, Math.min(200, n * 2))
  const ks: number[] = []
  for (let k = 1; k <= Math.min(nMax, 60); k++) ks.push(k)
  for (let k = 70; k <= nMax; k += 10) ks.push(k)
  const errPoints = ks
    .map((k) => ({ x: k, y: Math.abs(riemannSum(node, lo, hi, k, method).sum - ref) }))
    .filter((p) => Number.isFinite(p.y))
  const errMax = errPoints.reduce((m, p) => Math.max(m, p.y), 0)
  const convPlot: PlotView = {
    title: '误差随分割数 n 的衰减',
    caption: '纵轴是当前分割数下黎曼和与参考值的绝对误差；左侧端点就是现在的 $n$',
    x: [1, nMax],
    y: [-0.02 * errMax, errMax * 1.1 + 1e-12],
    series: [{ role: 'approx', points: errPoints, label: '绝对误差' }],
    guides: [{ axis: 'x', at: n, role: 'tangent' }],
    markers: [{ x: n, y: Math.abs(err), role: 'tangent', label: '当前 $n$' }],
  }

  const formulas: FormulaLine[] = [
    { label: '函数', latex: `f(x)=${nodeToLatex(node)}` },
    {
      label: `黎曼和（${SUM_METHOD_LABEL[method]}）`,
      latex: `S_{${n}}=\\sum_{i=1}^{${n}} f(\\xi_i)\\,\\Delta x=\\sum_{i=1}^{${n}} f(\\xi_i)\\cdot ${fmtFixed((b - a) / n, 5)}=${fmtFixed(signedSum, 6)}`,
      tone: 'accent' as const,
    },
    {
      label: '参考积分值（复合 Simpson）',
      latex: `\\int_{${fmtFixed(a, 3)}}^{${fmtFixed(b, 3)}} ${nodeToLatex(node)}\\,dx\\approx ${fmtFixed(signedRef, 6)}`,
      tone: 'success' as const,
    },
    {
      label: '误差',
      latex: `S_{${n}}-\\int_a^b f\\,dx=${fmtSigned(err, 6)}${Number.isFinite(signedRef) && Math.abs(signedRef) > 1e-9 ? `\\quad(${fmt(relError(signedSum, signedRef) * 100, 3)}\\%)` : ''}`,
      tone: Math.abs(err) < 1e-3 ? 'success' : 'warning',
    },
  ]

  const notes = [
    {
      title: '看这里',
      text: `当前 $n=${n}$、$\\Delta x=${fmtFixed((b - a) / n, 5)}$，${SUM_METHOD_LABEL[method]} $= ${fmtFixed(signedSum, 6)}$，与参考值相差 ${fmtSigned(err, 6)}。把 $n$ 加倍，误差大约${expectRatioText(node, n, lo, hi, ref, method)}。`,
      tone: Math.abs(err) < 1e-3 ? ('success' as const) : ('default' as const),
    },
    {
      title: '正负面积',
      text: `正面积 ${fmtFixed(R.posArea, 5)}，负面积 ${fmtFixed(-R.negArea, 5)}，几何区间上的代数和 ${fmtFixed(R.sum, 5)}，几何总面积 ${fmtFixed(R.totalArea, 5)}。${
        Math.abs(R.sum - R.totalArea) < 1e-9
          ? '本区间上 $f$ 不变号，两者相同。'
          : '定积分是**代数和**，曲线在 $x$ 轴下方的部分要计负号。'
      }`,
    },
    ...(swapped
      ? [
          {
            title: '上下限顺序',
            text: `你设置的 $a=${fmtFixed(a, 3)}$ 大于 $b=${fmtFixed(b, 3)}$，图像按 $[${fmtFixed(lo, 3)},\\ ${fmtFixed(hi, 3)}]$ 作图；读数已按 $\\int_a^b=-\\int_b^a$ 恢复负号，所以结果与上下限顺序一致。`,
            tone: 'warning' as const,
          },
        ]
      : []),
  ]

  return {
    plots: [mainPlot, convPlot],
    formulas,
    readouts: [
      {
        title: '关键数值',
        items: [
          { label: '积分区间', value: `[${fmtFixed(a, 3)}, ${fmtFixed(b, 3)}]` },
          { label: '分割数 $n$', value: String(n), tone: n >= 64 ? 'success' : 'default' },
          { label: '$\\Delta x$', value: fmtFixed((b - a) / n, 6), latex: '\\Delta x' },
          { label: SUM_METHOD_LABEL[method], value: fmtFixed(signedSum, 6), tone: 'accent' },
          { label: '参考值', value: Number.isFinite(signedRef) ? fmtFixed(signedRef, 6) : '—', tone: 'success' },
          { label: '误差（近似 $-$ 参考）', value: fmtSigned(err, 6), tone: Math.abs(err) < 1e-3 ? 'success' : 'default' },
          {
            label: '相对误差',
            value: Number.isFinite(signedRef) && Math.abs(signedRef) > 1e-9 ? `${fmt(relError(signedSum, signedRef) * 100, 3)}%` : '—',
          },
          { label: '正面积', value: fmtFixed(R.posArea, 5) },
          { label: '负面积', value: fmtFixed(-R.negArea, 5), tone: 'warning' },
          { label: '总面积', value: fmtFixed(R.totalArea, 5) },
        ],
      },
    ],
    notes,
    table: showTable
      ? {
          caption: '四种求和方法与逐步加密的收敛情况',
          columns: ['$n$', '左和', '右和', '中和', '梯和', '与参考值之差（本方法）'],
          rows: N_STEPS.map((k) => {
            const l = riemannSum(node, lo, hi, k, 'left').sum * orientation
            const r = riemannSum(node, lo, hi, k, 'right').sum * orientation
            const m = riemannSum(node, lo, hi, k, 'mid').sum * orientation
            const t = riemannSum(node, lo, hi, k, 'trap').sum * orientation
            const own = riemannSum(node, lo, hi, k, method).sum * orientation
            return [
              String(k),
              fmtFixed(l, 6),
              fmtFixed(r, 6),
              fmtFixed(m, 6),
              fmtFixed(t, 6),
              fmtSigned(own - signedRef, 6),
            ]
          }),
          highlight: [N_STEPS.length - 1],
        }
      : undefined,
  }
}

/** 用真实计算结果回答"n 加倍误差变成几分之一"，避免凭空断言 */
function expectRatioText(node: ExprNode, n: number, lo: number, hi: number, ref: number, method: SumMethod): string {
  const here = Math.abs(riemannSum(node, lo, hi, n, method).sum - ref)
  const next = Math.abs(riemannSum(node, lo, hi, n * 2, method).sum - ref)
  if (!Number.isFinite(here) || !Number.isFinite(next)) return '无法计算（区间内出现无定义样本）'
  if (!(here > 1e-12)) return '已经几乎为零'
  const ratio = here / next
  if (ratio > 1.4) return `缩小到约 1/${fmt(ratio, 2)}`
  return '变化不大'
}

function verify(ctx: LabContext): VerifyTask {
  const node = mustParse(ctx.preset.expr)
  const lo = Math.min(ctx.num.a, ctx.num.b)
  const hi = Math.max(ctx.num.a, ctx.num.b)
  const n = Math.max(1, Math.round(ctx.num.n))
  const method = (ctx.sel.method as SumMethod) || 'mid'
  const ref = referenceIntegral(node, lo, hi)
  if (!Number.isFinite(ref) || !Number.isFinite(riemannSum(node, lo, hi, n, method).sum) || !Number.isFinite(riemannSum(node, lo, hi, n * 2, method).sum)) {
    const { options, answer } = choiceTask(
      ['区间内出现无定义样本，不能给出该定积分的有限数值', '积分值等于 0', '分割越细必然消除奇点', '只需改换求和起点就能绕过奇点'],
      0,
      ctx.seed,
    )
    return {
      kind: 'choice',
      prompt: `当前区间 $[${fmtFixed(ctx.num.a, 3)},${fmtFixed(ctx.num.b, 3)}]$ 上的函数或黎曼样本出现无定义值。此时比较误差衰减是否有意义？`,
      options,
      answer,
      explain: ['定积分要求被积函数在区间上可积；当前数值算法遇到了无定义样本，因此返回 NaN 而不是跳过。', '应先缩小到函数有定义的区间，或单独处理瑕积分，再比较黎曼和的收敛误差。'],
      correctText: '判断正确：无定义样本不能被静默忽略。',
      wrongText: '先检查区间是否跨过零点、对数定义域边界或三角函数的极点。',
    }
  }

  const here = Math.abs(riemannSum(node, lo, hi, n, method).sum - ref)
  const next = Math.abs(riemannSum(node, lo, hi, n * 2, method).sum - ref)
  const tolerance = Math.max(1, Math.abs(ref)) * 1e-12
  if ((method === 'mid' || method === 'trap') && here > 1e-10 && next > 1e-10) {
    const ratio = here / next
    const labels = [
      '二阶收敛，本次误差约缩小到四分之一',
      '二阶收敛，但本次比值明显偏离四',
      '二阶收敛，但本次加密效果弱于理论预期',
      '本次加密后误差没有减小',
    ]
    const correct = ratio >= 2.5 && ratio <= 6 ? 0 : ratio > 6 ? 1 : ratio >= 1 ? 2 : 3
    const { options, answer } = choiceTask(labels, correct, ctx.seed)
    return {
      kind: 'choice',
      prompt: `「${SUM_METHOD_LABEL[method]}」在光滑区间上的理论误差阶数是多少？本次把 $n$ 加倍后，误差比 $E_n/E_{2n}$ 又与理论比值是否相符？`,
      options,
      answer,
      explain: [
        `复合中点公式与复合梯形公式均有 $O(h^2)$ 误差，因此 $n$ 加倍时理论上有 $E_{2n}\\approx E_n/4$。`,
        `本次 $E_n=${fmtFixed(here, 8)}$、$E_{2n}=${fmtFixed(next, 8)}$，实测比值 $E_n/E_{2n}=${fmt(ratio, 4)}$。`,
        '理论阶数描述 $h\\to 0$ 的渐近行为；有限步长、函数弯曲程度和参考值精度都会使单次比值偏离四，不能把一次波动当作推翻收敛阶。',
      ],
      correctText: '判断正确：理论二阶与本次实测比值已同时核对。',
      wrongText: '先由取样方式确定误差阶，再计算 E_n/E_{2n}；不要只比较两次近似值的大小。',
    }
  }
  const labels = [
    '两次差距在数值容差内相同，且未同时达到参考值',
    '与参考值的差距减小',
    '两次结果在数值容差内都与参考值相符',
    '黎曼和反而偏离更远',
  ]
  const correct = Math.max(here, next) <= tolerance ? 2
    : Math.abs(here - next) <= tolerance ? 0
    : next < here ? 1 : 3
  const { options, answer } = choiceTask(labels, correct, ctx.seed)

  return {
    kind: 'choice',
    prompt: `先预测：把分割数从 $n=${n}$ 加密到 $n=${n * 2}$（方法保持「${SUM_METHOD_LABEL[method]}」不变），误差会怎样变化？`,
    options,
    answer,
    explain: [
      `相对于 Simpson 参考值，$n=${n}$ 时的绝对差为 ${fmtFixed(here, 6)}，$n=${n * 2}$ 时为 ${fmtFixed(next, 6)}。`,
      method === 'mid' || method === 'trap'
        ? '在适当光滑条件下，中点与梯形公式有二阶误差界。两次计算的差距由实际读数比较。'
        : '在适当光滑条件下，左、右端点公式有一阶误差界。两次计算的差距由实际读数比较。',
    ],
    correctText: '预测正确：选项与两次计算的差距一致。',
    wrongText: '打开「收敛数据表」，对比 $n$ 与 $2n$ 两行的误差列，再看一次比值。',
  }
}

export const integralLab: LabDefinition = {
  id: 'integral',
  featureId: 'lab.integral',
  title: '积分实验室',
  subtitle: '黎曼和如何逼近定积分',
  tagline: '调整上下限与分割数，观察矩形面积如何收敛到曲线下方的定积分，并区分正负面积。',
  icon: Layers,
  tint: 'warning',
  relatedSections: [
    { universityId: 'dlut', sectionId: 'dut-3-2', label: '大工 · 定积分的定义与初等性质' },
    { universityId: 'tongji', sectionId: 'tj-5-1', label: '同济 · 定积分的概念与性质' },
    { universityId: 'pku', sectionId: 'pk-2-8', label: '北大 · 定积分' },
  ],
  presets: PRESETS,
  controls: [
    { key: 'a', type: 'slider', label: '下限 $a$', min: -3, max: 3, step: 0.05, hint: '也可直接拖动图上的下限手柄' },
    { key: 'b', type: 'slider', label: '上限 $b$', min: -3, max: 3, step: 0.05 },
    { key: 'n', type: 'slider', label: '分割数 $n$', min: 1, max: 200, step: 1, demo: true, hint: '$\\Delta x=\\dfrac{b-a}{n}$，越大矩形越密' },
    {
      key: 'method',
      type: 'segmented',
      label: '取样方式',
      options: [
        { value: 'left', label: '左端点' },
        { value: 'right', label: '右端点' },
        { value: 'mid', label: '中点' },
        { value: 'trap', label: '梯形' },
      ],
    },
    { key: 'showTable', type: 'toggle', label: '收敛数据表', hint: '四种方法在若干 $n$ 下的和与误差' },
  ],
  defaults: { num: { a: 0, b: 1, n: 8 }, sel: { method: 'mid' }, flag: { showTable: false } },
  theory: [
    {
      heading: '从分割到求和',
      text: '把 $[a,b]$ 分成 $n$ 等分，每段长 $\\Delta x=\\dfrac{b-a}{n}$，在每段内任取一点 $\\xi_i$，作和 $\\sum f(\\xi_i)\\Delta x$。这就是**黎曼和**——它近似曲边梯形的面积。',
      formulas: ['S_n=\\sum_{i=1}^{n} f(\\xi_i)\\,\\Delta x'],
    },
    {
      heading: '定积分是黎曼和的极限',
      text: '当 $\\lambda=\\max\\Delta x\\to 0$ 时，若黎曼和趋于与取法无关的确定极限，就称 $f$ 在 $[a,b]$ 上可积，该极限即定积分。实验室用「分割数 $n$」模拟这个过程，用复合 Simpson 公式给出参考值。',
      formulas: ['\\int_a^b f(x)\\,dx=\\lim_{\\lambda\\to 0}\\sum_{i=1}^{n} f(\\xi_i)\\,\\Delta x'],
    },
    {
      heading: '代数和而非面积',
      text: '定积分对符号敏感：$f<0$ 的部分计负。因此 $\\int_a^b f\\,dx$ 是**正负相消后的代数和**，几何总面积要写成 $\\int_a^b |f|\\,dx$。左右两侧读数把两者并列，便于比较。',
      formulas: ['\\int_a^b f\\,dx = A_{+}-A_{-},\\qquad \\int_a^b |f|\\,dx = A_{+}+A_{-}'],
    },
    {
      heading: '收敛速度',
      text: '对光滑函数，左和与右和的误差为 $O(\\Delta x)$，中点和梯形为 $O(\\Delta x^2)$：当相应的首项非零且步长足够小时，段数加倍约产生相应的半倍或四分之一倍误差。「误差随 $n$ 衰减」图可以直接验证这一点。',
    },
  ],
  observeGuide: [
    '把 $n$ 从 4 调到 100，看矩形顶部怎样贴住曲线。',
    '切换「左端点 / 右端点」：单调递增时左和偏小、右和偏大，真值夹在中间。',
    '切换「中点 / 梯形」：同样 $n$ 下误差明显更小，看误差图的纵轴量级。',
    '选 x³ − 3x 并把区间设为 $[-2,2]$，绿色与红色矩形面积相等，代数和归零。',
  ],
  demo: { key: 'n', from: 3, to: 120, durationMs: 3600 },
  build,
  verify,
}
