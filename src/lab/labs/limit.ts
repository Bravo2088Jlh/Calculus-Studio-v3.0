import { Waves } from 'lucide-react'
import type {
  FormulaLine,
  LabContext,
  LabDefinition,
  LabOutput,
  LabPreset,
  PlotSeries,
  PlotView,
  VerifyTask,
} from '@/lab/engine/types'
import { choiceTask } from '@/lab/engine/quiz'
import { mustParse } from '@/lab/math/parser'
import { nodeToLatex } from '@/lab/math/ast'
import { evalNode } from '@/lab/math/core'
import { estimateLimit, estimateOneSidedLimit, fmt, fmtFixed, fmtSigned, sampleCurve } from '@/lab/math/numeric'

/**
 * 极限实验室：让 x 从左右两侧靠近 a，观察 f(x) 是否收敛到同一个数。
 * 极限值由多尺度双侧估计给出（算法判定，不查表），因此 \dfrac{\\sin x}{x}、\\dfrac{1-\\cos x}{x^2}
 * 这类"函数在该点无定义"的情形也能直接读出结果。
 */

const PRESETS: LabPreset[] = [
  {
    id: 'sinc',
    group: '三角',
    label: '$f(x)=\\frac{\\sin x}{x}$',
    expr: 'sin(x)/x',
    view: { x: [-6, 6], y: [-0.3, 1.2] },
    at: 0,
    bounds: [
      { key: 'a', min: -4.5, max: 4.5 },
      { key: 'd', min: 0.001, max: 2 },
    ],
    remark: 'x=0 处无定义，但极限存在且等于 1（第一个重要极限）',
  },
  {
    id: 'tanRatio',
    group: '三角',
    label: '$f(x)=\\frac{\\tan x}{x}$',
    expr: 'tan(x)/x',
    view: { x: [-1.25, 1.25], y: [-0.5, 2.6] },
    at: 0,
    bounds: [
      { key: 'a', min: -1.05, max: 1.05 },
      { key: 'd', min: 0.001, max: 0.8 },
    ],
    remark: '同样趋于 1，但图像很快撞上 $x=\\pm\\dfrac{\\pi}{2}$ 的渐近线',
  },
  {
    id: 'osc',
    group: '三角',
    label: '$f(x)=\\sin\\left(\\frac{1}{x}\\right)$',
    expr: 'sin(1/x)',
    view: { x: [-0.6, 0.6], y: [-1.6, 1.6] },
    at: 0,
    bounds: [
      { key: 'a', min: -0.5, max: 0.5 },
      { key: 'd', min: 0.001, max: 0.3 },
    ],
    remark: '任意小的邻域内无限振荡，两侧都不收敛——极限不存在的第二类典型',
  },
  {
    id: 'cotBase',
    group: '三角',
    label: '$f(x)=x\\cot x$',
    expr: 'x*cot(x)',
    view: { x: [-1.5, 1.5], y: [-0.8, 1.4] },
    at: 0,
    bounds: [
      { key: 'a', min: -1.4, max: 1.4 },
      { key: 'd', min: 0.001, max: 1 },
    ],
    remark: '$x\\cot x=\\dfrac{x\\cos x}{\\sin x}$ 是 $\\dfrac{\\sin x}{x}$ 的倒数乘以 $\\cos x$，极限为 $1$',
  },
  {
    id: 'secMinus1',
    group: '三角',
    label: '$f(x)=\\frac{\\sec x-1}{x^{2}}$',
    expr: '(sec(x)-1)/x^2',
    view: { x: [-1.2, 1.2], y: [-0.2, 2.6] },
    at: 0,
    bounds: [
      { key: 'a', min: -1.05, max: 1.05 },
      { key: 'd', min: 0.001, max: 0.8 },
    ],
    remark: '化成 $\\dfrac{1-\\cos x}{x^2\\cos x}$，极限 $\\dfrac12$：正割型也要先通分',
  },
  {
    id: 'cscDiff',
    group: '三角',
    label: '$f(x)=\\csc x-\\frac{1}{x}$',
    expr: 'csc(x)-1/x',
    view: { x: [-1.5, 1.5], y: [-0.5, 0.5] },
    at: 0,
    bounds: [
      { key: 'a', min: -1.4, max: 1.4 },
      { key: 'd', min: 0.001, max: 1 },
    ],
    remark: '$\\infty-\\infty$ 型：通分为 $\\dfrac{x-\\sin x}{x\\sin x}$ 后极限是 $0$',
  },
  {
    id: 'sinhRatio',
    group: '双曲',
    label: '$f(x)=\\frac{\\sinh x}{x}$',
    expr: 'sinh(x)/x',
    view: { x: [-2.2, 2.2], y: [-0.4, 2.4] },
    at: 0,
    bounds: [
      { key: 'a', min: -1.8, max: 1.8 },
      { key: 'd', min: 0.001, max: 1 },
    ],
    remark: '形式与 $\\dfrac{\\sin x}{x}$ 相同，但双曲情形只会向上偏离 1',
  },
  {
    id: 'coshHalf',
    group: '双曲',
    label: '$f(x)=\\frac{\\cosh x-1}{x^{2}}$',
    expr: '(cosh(x)-1)/x^2',
    view: { x: [-2.5, 2.5], y: [-0.1, 1.2] },
    at: 0,
    bounds: [
      { key: 'a', min: -2, max: 2 },
      { key: 'd', min: 0.001, max: 1.2 },
    ],
    remark: '双曲版的 $\\dfrac{1-\\cos x}{x^2}$：极限同为 $\\dfrac12$，零点两侧均为正',
  },
  {
    id: 'atanRatio',
    group: '反三角',
    label: '$f(x)=\\frac{\\arctan x}{x}$',
    expr: 'atan(x)/x',
    view: { x: [-4, 4], y: [-0.3, 1.3] },
    at: 0,
    bounds: [
      { key: 'a', min: -3, max: 3 },
      { key: 'd', min: 0.001, max: 1.5 },
    ],
    remark: '这就是 $\\arctan\'(0)$ 的定义式，极限 1',
  },
  {
    id: 'atanInv',
    group: '反三角',
    label: '$f(x)=\\arctan\\left(\\frac{1}{x}\\right)$',
    expr: 'atan(1/x)',
    view: { x: [-2, 2], y: [-2.2, 2.2] },
    at: 0,
    bounds: [
      { key: 'a', min: -1.5, max: 1.5 },
      { key: 'd', min: 0.005, max: 1 },
    ],
    remark: '左极限 $-\\dfrac{\\pi}{2}$、右极限 $+\\dfrac{\\pi}{2}$：跳跃有限，不同于 $\\dfrac1x$ 的无穷跳跃',
  },
  {
    id: 'expRatio',
    group: '指对',
    label: '$f(x)=\\frac{e^{x}-1}{x}$',
    expr: '(e^x-1)/x',
    view: { x: [-2, 2], y: [-0.6, 3.6] },
    at: 0,
    bounds: [
      { key: 'a', min: -1.5, max: 1.5 },
      { key: 'd', min: 0.001, max: 1 },
    ],
    remark: '等价无穷小 $e^x-1\\sim x$，极限 1',
  },
  {
    id: 'lnRatio',
    group: '指对',
    label: '$f(x)=\\frac{\\ln(1+x)}{x}$',
    expr: 'ln(1+x)/x',
    view: { x: [-0.85, 3], y: [-2.2, 1.6] },
    at: 0,
    bounds: [
      { key: 'a', min: -0.7, max: 2 },
      { key: 'd', min: 0.001, max: 0.8 },
    ],
    remark: '$\\ln(1+x)\\sim x$；定义域要求 $x>-1$，左侧只能从 $-1$ 以内逼近',
  },
  {
    id: 'lgRatio',
    group: '指对',
    label: '$f(x)=\\frac{\\lg x}{\\ln x}$',
    expr: 'lg(x)/ln(x)',
    view: { x: [0.1, 3], y: [0, 0.9] },
    at: 1,
    bounds: [
      { key: 'a', min: 0.2, max: 2.5 },
      { key: 'd', min: 0.001, max: 0.5 },
    ],
    remark: '化简后恒等于 $\\dfrac{1}{\\ln 10}\\approx 0.43429$，唯独在 $x=1$ 处写成 $\\dfrac00$',
  },
  {
    id: 'euler',
    group: '指对',
    label: '$f(x)=(1+x)^{\\frac{1}{x}}$',
    expr: '(1+x)^(1/x)',
    view: { x: [-0.4, 2], y: [1.4, 4.2] },
    at: 0,
    bounds: [
      { key: 'a', min: -0.35, max: 1.5 },
      { key: 'd', min: 0.001, max: 0.4 },
    ],
    remark: '第二个重要极限：$\\lim\\limits_{x\\to0}(1+x)^{\\frac{1}{x}}=e$',
  },
  {
    id: 'cancel',
    group: '幂与有理',
    label: '$f(x)=\\frac{x^{2}-1}{x-1}$',
    expr: '(x^2-1)/(x-1)',
    view: { x: [-1.5, 3.5], y: [-1, 5] },
    at: 1,
    bounds: [
      { key: 'a', min: -1, max: 3 },
      { key: 'd', min: 0.001, max: 1.2 },
    ],
    remark: '在 $x\\ne1$ 时约分得到 $x+1$，在 $x=1$ 处留有空点',
  },
  {
    id: 'oneMinusCos',
    group: '幂与有理',
    label: '$f(x)=\\frac{1-\\cos x}{x^{2}}$',
    expr: '(1-cos(x))/x^2',
    view: { x: [-4, 4], y: [-0.1, 1.1] },
    at: 0,
    bounds: [
      { key: 'a', min: -3, max: 3 },
      { key: 'd', min: 0.001, max: 1.5 },
    ],
    remark: '分子分母同时趋于 0，极限为 $\\dfrac{1}{2}$',
  },
  {
    id: 'recip',
    group: '幂与有理',
    label: '$f(x)=\\frac{1}{x}$',
    expr: '1/x',
    view: { x: [-2, 2], y: [-6, 6] },
    at: 0,
    bounds: [
      { key: 'a', min: -1.5, max: 1.5 },
      { key: 'd', min: 0.005, max: 1 },
    ],
    remark: '左、右极限分别是 −∞ 与 +∞，极限不存在',
  },
  {
    id: 'powXX',
    group: '幂与有理',
    label: '$f(x)=x^{x}$',
    expr: 'x^x',
    view: { x: [0, 1.9], y: [0.4, 3.4] },
    at: 0.6,
    bounds: [
      { key: 'a', min: 0, max: 1.5 },
      { key: 'd', min: 0.001, max: 0.5 },
    ],
    remark: '把 $a$ 拖到 0：$\\lim\\limits_{x\\to0^+}x^x=1$，而左侧根本无定义',
  },
  {
    id: 'sqrt0',
    group: '幂与有理',
    label: '$f(x)=\\sqrt{x}$',
    expr: 'sqrt(x)',
    view: { x: [0, 4], y: [0, 2.2] },
    at: 1.5,
    bounds: [
      { key: 'a', min: 0, max: 3.5 },
      { key: 'd', min: 0.001, max: 1 },
    ],
    remark: '定义域端点型：$x\\to0$ 只有右极限可言，图像在 $x<0$ 一侧是空白',
  },
  {
    id: 'sign',
    group: '复合',
    label: '$f(x)=\\frac{|x|}{x}$',
    expr: 'abs(x)/x',
    view: { x: [-2.5, 2.5], y: [-1.8, 1.8] },
    at: 0,
    bounds: [
      { key: 'a', min: -2, max: 2 },
      { key: 'd', min: 0.001, max: 1.2 },
    ],
    remark: '跳跃间断：两侧各自收敛，但极限值不同',
  },
  {
    id: 'expInv',
    group: '复合',
    label: '$f(x)=e^{\\frac{1}{x}}$',
    expr: 'e^(1/x)',
    view: { x: [-2, 2], y: [-1, 8] },
    at: 0,
    bounds: [
      { key: 'a', min: -1.5, max: 1.5 },
      { key: 'd', min: 0.01, max: 1 },
    ],
    remark: '左侧趋于 0，右侧趋于 +∞，是单侧极限差异的典型例子',
  },
]

const TABLE_STEPS = [0.5, 0.1, 0.01, 0.001, 1e-4, 1e-5, 1e-6]

/** Every supported preset is continuous at finite points of its domain. */
function knownLimit(preset: LabPreset, a: number, value: number) {
  if (a === 0 && ['sqrt0', 'powXX'].includes(preset.id)) {
    return { kind: 'endpoint' as const, value: preset.id === 'sqrt0' ? 0 : 1 }
  }
  if (Number.isFinite(value)) return { kind: 'continuous' as const, value }
  if (a === 0) {
    switch (preset.id) {
      case 'sinc': case 'tanRatio': case 'cotBase': case 'sinhRatio':
      case 'atanRatio': case 'expRatio': case 'lnRatio': return { kind: 'removable' as const, value: 1 }
      case 'secMinus1': case 'coshHalf': case 'oneMinusCos': return { kind: 'removable' as const, value: 0.5 }
      case 'cscDiff': return { kind: 'removable' as const, value: 0 }
      case 'euler': return { kind: 'removable' as const, value: Math.E }
      case 'osc': return { kind: 'nonexistent' as const, reason: '正弦的自变量为 $1/x$，在零点附近无限振荡。' }
      case 'atanInv': return { kind: 'nonexistent' as const, reason: '左、右极限分别为 $-\\pi/2$ 与 $\\pi/2$。' }
      case 'sign': return { kind: 'nonexistent' as const, reason: '左、右极限分别为 $-1$ 与 $1$。' }
      case 'recip': return { kind: 'nonexistent' as const, reason: '左侧趋于负无穷，右侧趋于正无穷。' }
      case 'expInv': return { kind: 'nonexistent' as const, reason: '左极限为零，右侧有定义并趋于正无穷。' }
    }
  }
  if (a === 1 && preset.id === 'cancel') return { kind: 'removable' as const, value: 2 }
  if (a === 1 && preset.id === 'lgRatio') return { kind: 'removable' as const, value: 1 / Math.LN10 }
  return null
}

function build(ctx: LabContext): LabOutput {
  const node = mustParse(ctx.preset.expr)
  const a = ctx.num.a
  const d = Math.max(ctx.num.d, 1e-9)
  const showTable = ctx.flag.showTable

  const xl = a - d
  const xr = a + d
  const yl = evalNode(node, xl)
  const yr = evalNode(node, xr)
  const fa = evalNode(node, a)
  const known = knownLimit(ctx.preset, a, fa)
  const est = known ? (known.kind === "continuous" || known.kind === "removable" ? known.value : null) : estimateLimit(node, a)
  const leftEstimate = estimateOneSidedLimit(node, a, 'left')
  const rightEstimate = estimateOneSidedLimit(node, a, 'right')
  const oneSided = known?.kind === 'endpoint'
  const sideEstimate = known?.kind === 'endpoint' ? known.value : null
  const gap = yl - yr
  const bothFinite = Number.isFinite(yl) && Number.isFinite(yr)
  const converged = bothFinite && Math.abs(gap) <= 1e-3 * Math.max(1, Math.abs(yl))

  const [xMin, xMax] = ctx.preset.view.x
  const mainSeries: PlotSeries[] = [
    { role: 'function', points: sampleCurve(node, xMin, xMax, 700), sample: (lo, hi, count) => sampleCurve(node, lo, hi, count), label: '原函数 $f(x)$' },
  ]
  // 初始视野对准 $x_0$ 与两侧逼近点的中间，放大后仍能看到两侧的走向
  const focusY = bothFinite ? (yl + yr) / 2 : Number.isFinite(fa) ? fa : NaN

  const mainPlot: PlotView = {
    title: '双侧逼近',
    caption: '橙色点从左侧、绿色点从右侧靠近 $x_0$；两点的高度差随步长改变，可观察左右趋近的过程',
    x: [xMin, xMax],
    y: ctx.preset.view.y,
    focus: Number.isFinite(focusY) ? [a, focusY] : undefined,
    series: mainSeries,
    guides: [
      { axis: 'x', at: a, role: 'aux' },
      { axis: 'y', at: yl, role: 'secant' },
      { axis: 'y', at: yr, role: 'approx' },
    ],
    markers: [
      { x: xl, y: yl, role: 'secant', label: '左侧 $f(x_0-\\delta)$' },
      { x: xr, y: yr, role: 'approx', label: '右侧 $f(x_0+\\delta)$' },
      ...(Number.isFinite(fa) ? [{ x: a, y: fa, role: 'tangent' as const, hollow: true, label: '$f(x_0)$' }] : []),
    ],
    handles: [
      { id: 'a', x: a, y: Number.isFinite(fa) ? fa : 0, role: 'tangent', label: '趋近点 $x_0$', lock: 'x' },
      { id: 'l', x: xl, y: yl, role: 'secant', label: '左逼近点', lock: 'x' },
      { id: 'r', x: xr, y: yr, role: 'approx', label: '右逼近点', lock: 'x' },
    ],
    onDrag: (id, x): Record<string, number> => {
      if (id === 'a') return { a: x }
      if (id === 'l') return { d: Math.max(a - x, 0.001) }
      return { d: Math.max(x - a, 0.001) }
    },
  }

  // 局部放大：以 x₀ 为中心、δ 为尺度重新取样，体现"极限只关心邻域内的行为"
  const zx: [number, number] = [a - 2.6 * d, a + 2.6 * d]
  const zpts = sampleCurve(node, zx[0], zx[1], 500).filter((p) => Number.isFinite(p.y))
  const ys = zpts.map((p) => p.y).sort((m, n) => m - n)
  const lo = ys.length ? ys[Math.floor(ys.length * 0.05)] : -1
  const hi = ys.length ? ys[Math.floor(ys.length * 0.95)] : 1
  const pad = Math.max((hi - lo) * 0.25, 1e-6)
  const zoomPlot: PlotView = {
    title: '邻域放大',
    caption: '把窗口收窄到 $x_0$ 的 $\\delta$ 邻域：分别观察左右两侧的函数值是否出现稳定趋势',
    x: zx,
    y: [lo - pad, hi + pad],
    series: [{ role: 'function', points: sampleCurve(node, zx[0], zx[1], 500), sample: (lo, hi, count) => sampleCurve(node, lo, hi, count), label: '$f(x)$' }],
    guides: [
      { axis: 'x', at: a, role: 'aux' },
      { axis: 'x', at: xl, role: 'secant' },
      { axis: 'x', at: xr, role: 'approx' },
    ],
    markers: [
      { x: xl, y: yl, role: 'secant' },
      { x: xr, y: yr, role: 'approx' },
    ],
  }

  const limitLine =
    est !== null
      ? `\\lim_{x\\to ${fmt(a, 3)}}f(x)\\approx ${fmt(est, 6)}`
      : oneSided
        ? `\\lim_{x\\to ${fmt(a, 3)}^+}f(x)=${fmt(sideEstimate ?? NaN, 6)}\\text{，双侧极限不存在}`
        : known?.kind === 'nonexistent' ? '\\text{双侧极限不存在}' : leftEstimate !== null && rightEstimate !== null
          ? `\\text{左右极限分别为 }${fmt(leftEstimate, 5)}\\text{ 与 }${fmt(rightEstimate, 5)}\\text{，双侧极限不存在}`
          : `\\lim_{x\\to ${fmt(a, 3)}}f(x)\\text{ 为无穷大、振荡或无定义，不存在}`

  const formulas: FormulaLine[] = [
    { label: '函数', latex: `f(x)=${nodeToLatex(node)}` },
    {
      label: '左侧逼近',
      latex: `f(x_0-\\delta)=f(${fmtFixed(xl, 6)})=${fmtFixed(yl, 6)}`,
      tone: 'warning' as const,
    },
    {
      label: '右侧逼近',
      latex: `f(x_0+\\delta)=f(${fmtFixed(xr, 6)})=${fmtFixed(yr, 6)}`,
      tone: 'accent' as const,
    },
    { label: '两侧之差', latex: `\\left|f(x_0-\\delta)-f(x_0+\\delta)\\right|=${bothFinite ? fmt(Math.abs(gap), 4) : '—'}`, tone: converged ? 'success' : 'default' },
    { label: '极限判断', latex: limitLine, tone: est === null ? 'danger' : 'success' },
  ]

  const notes = [
    {
      title: '看这里',
      text: est !== null
        ? `该点的双侧极限为 ${fmt(est, 6)}。当前 $\\delta=${fmtFixed(d, 4)}$ 的左右读数之差为 ${bothFinite ? fmtSigned(gap, 6) : '—'}，可调节步长比较两侧读数。`
        : oneSided
          ? `函数只在 $x\\to ${fmt(a, 3)}$ 的右侧有定义并收敛到 ${fmt(sideEstimate ?? NaN, 6)}。另一侧是定义域边界，因此只有单侧极限，双侧极限不存在。`
          : known?.kind === 'nonexistent' ? known.reason : leftEstimate !== null && rightEstimate !== null
            ? `左极限 ${fmt(leftEstimate, 6)} 与右极限 ${fmt(rightEstimate, 6)} 不相等，属于跳跃型差异，双侧极限不存在。`
            : `至少一侧不能收敛到有限数：可能发散、振荡，或趋近点附近的该侧定义域为空。当前 $\\delta$ 下左右读数为 ${fmtFixed(yl, 5)} 与 ${fmtFixed(yr, 5)}。`,
      tone: est === null ? ('danger' as const) : ('success' as const),
    },
    {
      title: '极限与函数值无关',
      text: Number.isFinite(fa)
        ? oneSided
          ? '该点是定义域端点，可用右极限与函数值比较连续性。'
          : est === null
          ? `这里 $f(x_0)=${fmtFixed(fa, 5)}$ 有定义，但${leftEstimate !== null && rightEstimate !== null ? '左右极限不相等' : '至少一侧不收敛到有限数'}，所以该点是间断点。`
          : `这里 $f(x_0)=${fmtFixed(fa, 5)}$，极限为 ${fmtFixed(est, 5)}${Math.abs(est - fa) < 1e-9 ? '，两者相等——函数在该点连续' : '，两者不同——该点是可去间断点'}。`
        : `函数在 $x_0=${fmt(a, 3)}$ 处没有定义，但这完全不影响极限的存在性：极限只描述 $0<|x-x_0|<\\delta$ 内的趋势。`,
    },
  ]

  return {
    plots: [mainPlot, zoomPlot],
    formulas,
    readouts: [
      {
        title: '关键数值',
        items: [
          { label: '趋近点 $x_0$', value: fmtFixed(a, 4), latex: 'x_0' },
          { label: '逼近步长 $\\delta$', value: fmtFixed(d, 6), tone: d < 0.02 ? 'success' : 'default' },
          { label: '左侧 $f(x_0-\\delta)$', value: fmtFixed(yl, 6), tone: 'warning' },
          { label: '右侧 $f(x_0+\\delta)$', value: fmtFixed(yr, 6), tone: 'accent' },
          { label: '左右之差', value: bothFinite ? fmtSigned(gap, 6) : '—', tone: converged ? 'success' : 'default' },
          { label: '函数值 $f(x_0)$', value: Number.isFinite(fa) ? fmtFixed(fa, 6) : '无定义' },
          { label: '算法极限估计', value: est === null ? oneSided ? '见右极限' : known?.kind === 'nonexistent' ? '双侧极限不存在' : '未得到稳定估计' : fmtFixed(est, 6), tone: est === null ? 'danger' : 'success' },
          {
            label: '左右读数均值与极限之差',
            value: est === null || !bothFinite ? '—' : fmtSigned((yl + yr) / 2 - est, 6),
            note: '左右偏差可能相互抵消',
            latex: '(f(x_0-\\delta)+f(x_0+\\delta))/2-L',
          },
        ],
      },
    ],
    notes,
    table: showTable
      ? {
          caption: '缩小 $\\delta$ 时两侧函数值的变化',
          columns: ['$\\delta$', '左 $f(x_0-\\delta)$', '右 $f(x_0+\\delta)$', '差'],
          rows: TABLE_STEPS.map((s) => {
            const l = evalNode(node, a - s)
            const r = evalNode(node, a + s)
            const g = l - r
            return [fmtFixed(s, 6), fmtFixed(l, 6), fmtFixed(r, 6), Number.isFinite(g) ? fmtSigned(g, 6) : '—']
          }),
          highlight: [TABLE_STEPS.length - 1],
        }
      : undefined,
  }
}

/** 四个互不相同的选项：正确项永远排第一，重复项由备用干扰项补齐 */
function fourOptions(cands: string[]): string[] {
  const spare = ['约 1.000', '约 -1.000', '约 0.000', '约 2.000']
  const out: string[] = []
  for (const s of [...cands, ...spare]) {
    if (out.length === 4) break
    if (!out.includes(s)) out.push(s)
  }
  return out
}

function verify(ctx: LabContext): VerifyTask {
  const node = mustParse(ctx.preset.expr)
  const a = ctx.num.a
  const d = Math.max(ctx.num.d, 1e-9)
  const yl = evalNode(node, a - d)
  const yr = evalNode(node, a + d)
  const fa = evalNode(node, a)
  const known = knownLimit(ctx.preset, a, fa)
  const est = known ? (known.kind === 'continuous' || known.kind === 'removable' ? known.value : null) : estimateLimit(node, a)
  const classify = known?.kind === 'continuous'
    || ((ctx.preset.id === 'cancel' || ctx.preset.id === 'lgRatio') && known?.kind === 'removable')
  if (classify && est !== null) {
    const continuous = known.kind === 'continuous'
    const { options, answer } = choiceTask([
      '该点连续',
      '该点是可去间断点',
      '该点是跳跃间断点',
      '该点至少一侧为无穷间断',
    ], continuous ? 0 : 1, ctx.seed)
    return {
      kind: 'choice',
      prompt: `综合考察 $x\\to ${fmt(a, 3)}$ 的极限与 $f(${fmt(a, 3)})$，应如何判断 $f(x)=${nodeToLatex(node)}$ 在该点的状态？`,
      options,
      answer,
      explain: [
        `两侧极限存在且相等，公共极限为 $L=${fmtFixed(est, 6)}；函数在该点的取值为 ${Number.isFinite(fa) ? fmtFixed(fa, 6) : '无定义'}。`,
        continuous
          ? '极限存在、等于该点函数值且该点有定义，三个连续条件同时满足。'
          : '极限存在但该点无定义，补上或改写该点函数值为 L 即可连续，因此属于可去间断。',
        '间断分类必须先分别核实左右极限，不能仅凭该点无定义就断言极限不存在。',
      ],
      correctText: '判断正确：极限存在性、函数值定义与二者相等性已同时检查。',
      wrongText: '先求左右极限，再单独读取 f(x₀)；把三种信息合起来才能分类。',
    }
  }

  const fine = [1e-3, 1e-4, 1e-5, 1e-6].map((s) => ({ l: evalNode(node, a - s), r: evalNode(node, a + s) }))
  const last = fine[fine.length - 1]
  const leftEstimate = estimateOneSidedLimit(node, a, 'left')
  const rightEstimate = estimateOneSidedLimit(node, a, 'right')
  // 定义域端点（√x 之于 0、xˣ 之于 0）只有一侧有定义，改问单侧极限才有唯一正确答案
  const oneSided = known?.kind === 'endpoint'
  const sideName = '右'
  const sideVal = known?.kind === 'endpoint' ? known.value : NaN

  const near = (v: number) => (Number.isFinite(v) ? `约 ${fmtFixed(v, 3)}` : '该样本无有限数值')
  const estimateOptions = (value: number) => {
    const offset = Math.max(1, Math.abs(value) / 4)
    return [value, value + offset, value - offset].map(v => `约 ${fmtFixed(v, 4)}`)
  }
  const pool =
    est !== null
      ? [...estimateOptions(est), '极限不存在']
      : oneSided
        ? [...estimateOptions(sideVal), '右极限不存在']
        : fourOptions(['极限不存在', near(yl), near(yr), near((yl + yr) / 2)])
  const { options, answer } = choiceTask(pool, 0, ctx.seed)

  return {
    kind: 'choice',
    prompt: oneSided
      ? `先别看读数：$f(x)=${nodeToLatex(node)}$ 的定义域只在 $x\\to ${fmt(a, 3)}$ 的${sideName}侧，该侧极限是多少？`
      : `先别看读数：$f(x)=${nodeToLatex(node)}$ 在 $x\\to ${fmt(a, 3)}$ 时有没有极限？如果有，是多少？`,
    options,
    answer,
    explain: [
      `取 $\\delta=10^{-3}$ 与 $\\delta=10^{-6}$ 分别算双侧差值：$\\delta=10^{-3}$ 时左 ${fmtFixed(fine[0].l, 5)}、右 ${fmtFixed(fine[0].r, 5)}；$\\delta=10^{-6}$ 时左 ${fmtFixed(last.l, 5)}、右 ${fmtFixed(last.r, 5)}。`,
      est !== null
        ? `两侧同步逼近同一个数 $${fmtFixed(est, 6)}$，即 $\\lim_{x\\to ${fmt(a, 3)}}f(x)=${fmtFixed(est, 6)}$。`
        : oneSided
          ? `图像在另一侧是空白：只有${sideName}侧有定义并收敛到 ${fmtFixed(sideVal, 6)}，即 $\\lim_{x\\to ${fmt(a, 3)}^+}f(x)=${fmtFixed(sideVal, 6)}$。按教材定义，双侧极限要求左右都存在且相等，所以这里的**双侧**极限不存在，可比较的是单侧极限。`
          : known?.kind === 'nonexistent' ? known.reason : leftEstimate !== null && rightEstimate !== null
            ? `左右两侧各自收敛到 ${fmtFixed(leftEstimate, 6)} 与 ${fmtFixed(rightEstimate, 6)}，两者不相等，所以 $\\lim_{x\\to ${fmt(a, 3)}}f(x)$ 不存在。`
            : `至少一侧不能收敛到有限数：可能发散、振荡，或该侧定义域为空。因此 $\\lim_{x\\to ${fmt(a, 3)}}f(x)$ 不存在。`,
      Number.isFinite(fa)
        ? oneSided
          ? '该点是定义域端点，可用右极限与函数值比较连续性。'
          : est === null
          ? `注意 $f(${fmt(a, 3)})=${fmtFixed(fa, 5)}$ 是有定义的，但${leftEstimate !== null && rightEstimate !== null ? '左右极限不相等' : '至少一侧不收敛到有限数'}，所以这是间断点。`
          : `注意 $f(${fmt(a, 3)})=${fmtFixed(fa, 5)}$ 与极限${Math.abs(est - fa) < 1e-6 ? '相等（连续）' : '不相等（可去间断）'}——极限由邻域趋势决定，与这一点的取值无关。`
        : `而 $f$ 在 $x_0$ 处根本没有定义，这正说明"极限不关心那一点本身"。`,
    ],
    correctText:
      est === null
        ? oneSided
          ? `判断正确：定义域端点处按${sideName}侧趋势取值。`
          : '判断正确：两侧趋势不一致，极限不存在。'
        : '判断正确：双侧逼近值与算法估计一致。',
    wrongText: oneSided
      ? '定义域缺失的一侧不参与讨论——把 $x_0$ 往定义域内部拖，两侧读数才有意义。'
      : '把 δ 调到 0.001 以下再看左右两个标记的高度——只有两侧同时趋于同一个数，极限才存在。',
  }
}

export const limitLab: LabDefinition = {
  id: 'limit',
  featureId: 'lab.limit',
  title: '极限实验室',
  subtitle: 'x 趋近时，f(x) 趋向谁',
  tagline: '从左右两侧逼近同一点，实时对比两侧函数值、函数值与极限值，并自动判断极限是否存在。',
  icon: Waves,
  tint: 'accent',
  relatedSections: [
    { universityId: 'dlut', sectionId: 'dut-1-4', label: '大工 · 函数极限' },
    { universityId: 'tongji', sectionId: 'tj-1-3', label: '同济 · 函数的极限' },
    { universityId: 'pku', sectionId: 'pk-1-4', label: '北大 · 函数的极限' },
  ],
  presets: PRESETS,
  controls: [
    { key: 'a', type: 'slider', label: '趋近点 $x_0$', min: -4, max: 4, step: 0.05, hint: '也可直接拖动图上的趋近点' },
    { key: 'd', type: 'slider', label: '逼近步长 $\\delta$', min: 0.001, max: 1.5, step: 0.001, demo: true, hint: '越小越接近极限过程；左右逼近点随它一起移动' },
    { key: 'showTable', type: 'toggle', label: '收敛数据表', hint: '列出 $\\delta$ 从 $0.5$ 缩到 $10^{-6}$ 时两侧的值' },
  ],
  defaults: { num: { a: 0, d: 0.25 }, sel: {}, flag: { showTable: false } },
  theory: [
    {
      heading: '极限的描述性定义',
      text: '设 $f$ 在 $x_0$ 的某个**去心邻域**内有定义。若当 $x$ 无限趋近 $x_0$（但 $x\\neq x_0$）时，$f(x)$ 无限趋近于确定的数 $A$，则称 $A$ 为 $f$ 当 $x\\to x_0$ 时的极限。',
      formulas: ['\\lim_{x \\to x_0} f(x)=A'],
    },
    {
      heading: 'ε–δ 语言',
      text: '严格地说：对任意给定的 $\\varepsilon>0$，存在 $\\delta>0$，使得当 $0<|x-x_0|<\\delta$ 时有 $|f(x)-A|<\\varepsilon$。滑杆控制两个样本与 $x_0$ 的距离。定义中的不等式须对整个去心邻域成立。',
      formulas: ['\\forall \\varepsilon>0,\\ \\exists \\delta>0,\\ 0<|x-x_0|<\\delta \\Rightarrow |f(x)-A|<\\varepsilon'],
    },
    {
      heading: '左右极限定理',
      text: '**极限存在的充要条件**是左极限与右极限都存在且相等。实验中的左右样本用于观察趋势；跳跃间断、$\\dfrac{1}{x}$ 型发散、$e^{\\frac{1}{x}}$ 型单侧发散都会在这里现出原形。',
      formulas: ['\\lim_{x\\to x_0}f(x)=A\\iff f(x_0^-)=f(x_0^+)=A'],
    },
  ],
  observeGuide: [
    '把 $\\delta$ 从 0.5 一路调到 0.001，看两个逼近点是否越靠越近、最终重合。',
    '「邻域放大」图会跟着 $\\delta$ 一起缩放：极限是局部现象，放大后行为不变。',
    '选择 $\\dfrac{\\sin x}{x}$ 这类在 $x_0$ 无定义的函数，体会"极限与函数值无关"。',
    '打开「收敛数据表」，$\\delta$ 缩小 10 倍时两侧数值的变化一目了然。',
  ],
  demo: { key: 'd', from: 1.2, to: 0.01, durationMs: 3600 },
  build,
  verify,
}
