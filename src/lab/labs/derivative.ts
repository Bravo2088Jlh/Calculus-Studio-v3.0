import { TrendingUp } from 'lucide-react'
import type {
  LabContext,
  LabDefinition,
  LabOutput,
  LabPreset,
  PlotSeries,
  PlotSegment,
  PlotView,
  VerifyTask,
} from '@/lab/engine/types'
import type { ExprNode } from '@/lab/math/ast'
import { choiceTask } from '@/lab/engine/quiz'
import { mustParse } from '@/lab/math/parser'
import { nodeToLatex } from '@/lab/math/ast'
import { derivativeAt, evalNode } from '@/lab/math/core'
import { fmt, fmtFixed, fmtSigned, relError, sampleCurve, sampleDerivative } from '@/lab/math/numeric'

/**
 * 导数实验室：割线 → 切线的动态演变。
 * 切线斜率由泰勒模式自动微分给出解析值 f'(a)，割线斜率由差商 \dfrac{\Delta y}{\Delta x} 给出，
 * 两者之差即为差商对导数的逼近误差；导函数曲线同样逐点解析求得。
 */

const PRESETS: LabPreset[] = [
  {
    id: 'square',
    group: '多项式',
    label: '$f(x)=x^{2}$',
    expr: 'x^2',
    view: { x: [-2.5, 3.5], y: [-1, 9] },
    at: 1,
    bounds: [
      { key: 'a', min: -2, max: 3 },
      { key: 'h', min: -2.5, max: 2.5 },
    ],
    remark: '最经典的抛物线，导数为 2x',
  },
  {
    id: 'cubic',
    group: '多项式',
    label: '$f(x)=x^{3}-3x$',
    expr: 'x^3-3x',
    view: { x: [-3, 3], y: [-5, 5] },
    at: 1,
    bounds: [
      { key: 'a', min: -2.4, max: 2.4 },
      { key: 'h', min: -2, max: 2 },
    ],
    remark: '三次曲线，切线斜率在 $|x|>1$ 时为正，在 $|x|<1$ 时为负',
  },
  {
    id: 'quartic',
    group: '多项式',
    label: '$f(x)=x^{4}-4x^{2}$',
    expr: 'x^4-4x^2',
    view: { x: [-2.8, 2.8], y: [-5, 6] },
    at: 1.5,
    bounds: [
      { key: 'a', min: -2.5, max: 2.5 },
      { key: 'h', min: -2, max: 2 },
    ],
    remark: '导数 $4x^3-8x$ 有三个零点，对应两个极小值与一个极大值',
  },
  {
    id: 'sqrt',
    group: '幂函数',
    label: '$f(x)=\\sqrt{x}$',
    expr: 'sqrt(x)',
    view: { x: [0, 6.5], y: [0, 3.4] },
    at: 1.5,
    bounds: [
      { key: 'a', min: 0.15, max: 5.5 },
      { key: 'h', min: -1.2, max: 2.4 },
    ],
    remark: '定义域受限，越靠右切线越平',
  },
  {
    id: 'pow32',
    group: '幂函数',
    label: '$f(x)=x^{\\frac{3}{2}}$',
    expr: 'x^(3/2)',
    view: { x: [0, 5], y: [0, 8] },
    at: 2,
    bounds: [
      { key: 'a', min: 0.1, max: 4.5 },
      { key: 'h', min: -1.5, max: 2.5 },
    ],
    remark: '幂函数一般情形：$f\'=\\dfrac{3}{2}\\sqrt{x}$，斜率持续增大但增速变慢',
  },
  {
    id: 'recip',
    group: '有理',
    label: '$f(x)=\\frac{1}{x}$',
    expr: '1/x',
    view: { x: [-3, 3], y: [-3, 3] },
    at: 1,
    bounds: [
      { key: 'a', min: 0.3, max: 2.8 },
      { key: 'h', min: -1.2, max: 1.2 },
    ],
    remark: '反比例曲线，导数恒为负',
  },
  {
    id: 'rational',
    group: '有理',
    label: '$f(x)=\\frac{x^{2}+1}{x-1}$',
    expr: '(x^2+1)/(x-1)',
    view: { x: [-1.5, 5], y: [-6, 9] },
    at: 2.5,
    bounds: [
      { key: 'a', min: 1.35, max: 4.6 },
      { key: 'h', min: -1, max: 1 },
    ],
    remark: '有铅直渐近线 $x=1$；右支在 $x=1+\\sqrt{2}$ 处切线水平',
  },
  {
    id: 'agv',
    group: '有理',
    label: '$f(x)=x+\\frac{1}{x}$',
    expr: 'x+1/x',
    view: { x: [-4, 4], y: [-5, 5] },
    at: 1.5,
    bounds: [
      { key: 'a', min: 0.4, max: 3.6 },
      { key: 'h', min: -1.5, max: 1.5 },
    ],
    remark: '对勾函数：$x=1$ 处导数为 0，是正半轴上的最小值点',
  },
  {
    id: 'exp',
    group: '指对',
    label: '$f(x)=e^{x}$',
    expr: 'e^x',
    view: { x: [-2.5, 2.5], y: [0, 8] },
    at: 0.5,
    bounds: [
      { key: 'a', min: -2, max: 2 },
      { key: 'h', min: -1.6, max: 1.6 },
    ],
    remark: '指数函数：切线斜率等于自身高度',
  },
  {
    id: 'ln',
    group: '指对',
    label: '$f(x)=\\ln x$',
    expr: 'ln(x)',
    view: { x: [0, 6.5], y: [-2.6, 2.4] },
    at: 1.5,
    bounds: [
      { key: 'a', min: 0.15, max: 5.5 },
      { key: 'h', min: -1.2, max: 2 },
    ],
    remark: '导数 $\\dfrac{1}{x}$：越靠右切线越平，但始终为正',
  },
  {
    id: 'lg',
    group: '指对',
    label: '$f(x)=\\lg x$',
    expr: 'lg(x)',
    view: { x: [0, 6.5], y: [-1.6, 1.4] },
    at: 1.5,
    bounds: [
      { key: 'a', min: 0.15, max: 5.5 },
      { key: 'h', min: -1.2, max: 2 },
    ],
    remark: '等于 $\\ln x$ 乘常数 $\\dfrac{1}{\\ln 10}$，导数为 $\\dfrac{1}{x\\ln 10}$',
  },
  {
    id: 'sin',
    group: '三角',
    label: '$f(x)=\\sin x$',
    expr: 'sin(x)',
    view: { x: [-1, 5.5], y: [-1.8, 1.8] },
    at: Math.PI / 3,
    bounds: [
      { key: 'a', min: -0.5, max: 4.8 },
      { key: 'h', min: -2, max: 2 },
    ],
    remark: '导函数为 cos x，形状不变只是平移',
  },
  {
    id: 'cos',
    group: '三角',
    label: '$f(x)=\\cos x$',
    expr: 'cos(x)',
    view: { x: [-1, 5.5], y: [-1.8, 1.8] },
    at: 1,
    bounds: [
      { key: 'a', min: -0.5, max: 4.8 },
      { key: 'h', min: -2, max: 2 },
    ],
    remark: '导函数是 $-\\sin x$：图像平移之外还要变号',
  },
  {
    id: 'tan',
    group: '三角',
    label: '$f(x)=\\tan x$',
    expr: 'tan(x)',
    view: { x: [-1.45, 1.45], y: [-5, 5] },
    at: 0.6,
    bounds: [
      { key: 'a', min: -1.25, max: 1.25 },
      { key: 'h', min: -0.8, max: 0.8 },
    ],
    remark: '导数 $\\sec^2 x\\geqslant 1$，靠近 $\\pm\\dfrac{\\pi}{2}$ 时切线趋于竖直',
  },
  {
    id: 'atan',
    group: '反三角',
    label: '$f(x)=\\arctan x$',
    expr: 'atan(x)',
    view: { x: [-4, 4], y: [-1.6, 1.6] },
    at: 0.8,
    bounds: [
      { key: 'a', min: -3.4, max: 3.4 },
      { key: 'h', min: -2, max: 2 },
    ],
    remark: '导数 $\\dfrac{1}{1+x^2}$：中间陡、两端平，水平渐近线 $\\pm\\dfrac{\\pi}{2}$',
  },
  {
    id: 'asin',
    group: '反三角',
    label: '$f(x)=\\arcsin x$',
    expr: 'asin(x)',
    view: { x: [-1.25, 1.25], y: [-1.9, 1.9] },
    at: 0.4,
    bounds: [
      { key: 'a', min: -0.95, max: 0.95 },
      { key: 'h', min: -0.5, max: 0.5 },
    ],
    remark: '定义域只有 $[-1,1]$，越靠近端点切线越陡（导数趋于 $\\infty$）',
  },
  {
    id: 'acos',
    group: '反三角',
    label: '$f(x)=\\arccos x$',
    expr: 'acos(x)',
    view: { x: [-1.2, 1.2], y: [-0.4, 3.7] },
    at: 0.3,
    bounds: [
      { key: 'a', min: -0.9, max: 0.9 },
      { key: 'h', min: -0.45, max: 0.45 },
    ],
    remark: '$f\'(x)=-\\dfrac{1}{\\sqrt{1-x^2}}$，与 $\\arcsin x$ 的导数互为相反数；端点处导数发散',
  },
  {
    id: 'sinh',
    group: '双曲',
    label: '$f(x)=\\sinh x$',
    expr: 'sinh(x)',
    view: { x: [-2.2, 2.2], y: [-5, 5] },
    at: 0.8,
    bounds: [
      { key: 'a', min: -2, max: 2 },
      { key: 'h', min: -1.5, max: 1.5 },
    ],
    remark: '双曲正弦：导数是 $\\cosh x$，恒为正且关于 $y$ 轴对称',
  },
  {
    id: 'cot',
    group: '三角',
    label: '$f(x)=\\cot x$',
    expr: 'cot(x)',
    view: { x: [0.2, 2.85], y: [-2.6, 3.6] },
    at: 1,
    bounds: [
      { key: 'a', min: 0.5, max: 2.6 },
      { key: 'h', min: -0.4, max: 0.4 },
    ],
    remark: '$f\'(x)=-\\csc^2 x<0$：曲线在每个定义区间内都单调下降',
  },
  {
    id: 'sec',
    group: '三角',
    label: '$f(x)=\\sec x$',
    expr: 'sec(x)',
    view: { x: [-1.4, 1.4], y: [-1, 5] },
    at: 0.6,
    bounds: [
      { key: 'a', min: -1.2, max: 1.2 },
      { key: 'h', min: -0.7, max: 0.7 },
    ],
    remark: '$f\'(x)=\\sec x\\tan x$：$x=0$ 处水平，越往两侧越陡，$x=\\pm\\dfrac{\\pi}{2}$ 是渐近线',
  },
  {
    id: 'tanh',
    group: '双曲',
    label: '$f(x)=\\tanh x$',
    expr: 'tanh(x)',
    view: { x: [-3, 3], y: [-1.4, 1.4] },
    at: 0.6,
    bounds: [
      { key: 'a', min: -2.6, max: 2.6 },
      { key: 'h', min: -2, max: 2 },
    ],
    remark: 'S 形曲线：导数 $1-\\tanh^2 x$ 在 $x=0$ 处最大，向两侧衰减到 0',
  },
  {
    id: 'gauss',
    group: '复合',
    label: '$f(x)=e^{-x^{2}}$',
    expr: 'e^(-x^2)',
    view: { x: [-2.6, 2.6], y: [-0.3, 1.4] },
    at: 0.7,
    bounds: [
      { key: 'a', min: -2.2, max: 2.2 },
      { key: 'h', min: -1.5, max: 1.5 },
    ],
    remark: '钟形曲线：$f\'=-2x e^{-x^2}$，拐点在 $x=\\pm\\dfrac{1}{\\sqrt{2}}$',
  },
  {
    id: 'bump',
    group: '复合',
    label: '$f(x)=x\\cdot e^{-x}$',
    expr: 'x*e^(-x)',
    view: { x: [-1.2, 5], y: [-1.2, 2.2] },
    at: 1,
    bounds: [
      { key: 'a', min: -0.8, max: 4.5 },
      { key: 'h', min: -1.5, max: 1.5 },
    ],
    remark: '乘积法则：$f\'=(1-x)e^{-x}$，$x=1$ 处切线水平',
  },
  {
    id: 'abs',
    group: '复合',
    label: '$f(x)=|x|$',
    expr: 'abs(x)',
    view: { x: [-3, 3], y: [-0.6, 3.2] },
    at: 1.5,
    bounds: [
      { key: 'a', min: -2.5, max: 2.5 },
      { key: 'h', min: -1.5, max: 1.5 },
    ],
    remark: '把切点拖到 $x=0$：左右两侧斜率分别为 $-1$ 与 $+1$，导数不存在',
  },
]

const H_STEPS = [0.8, 0.4, 0.2, 0.1, 0.05, 0.01]

function build(ctx: LabContext): LabOutput {
  const node = mustParse(ctx.preset.expr)
  const a = ctx.num.a
  const h = ctx.num.h
  const showDeriv = ctx.flag.showDerivative
  const showTable = ctx.flag.showConverge

  const fa = evalNode(node, a)
  const fb = evalNode(node, a + h)
  const dy = fb - fa
  const secantSlope = Math.abs(h) < 1e-12 ? NaN : dy / h
  const tangentSlope = derivativeAt(node, a, 1)
  const diff = secantSlope - tangentSlope

  // 割线/切线都延伸到绘图边界，保持直线形状；Δx=0 时割线退化为切线
  const [xMin, xMax] = ctx.preset.view.x
  const secantPoints =
    Math.abs(h) < 1e-12
      ? []
      : [
          { x: xMin, y: fa + secantSlope * (xMin - a) },
          { x: xMax, y: fa + secantSlope * (xMax - a) },
        ]
  const tangentPoints = Number.isFinite(tangentSlope)
    ? [
        { x: xMin, y: fa + tangentSlope * (xMin - a) },
        { x: xMax, y: fa + tangentSlope * (xMax - a) },
      ]
    : []

  const series: PlotSeries[] = [
    { role: 'function', points: sampleCurve(node, xMin, xMax, 700), sample: (lo, hi, count) => sampleCurve(node, lo, hi, count), label: '原函数 $f(x)$' },
  ]
  if (showDeriv) {
    series.push({ role: 'derivative', points: sampleDerivative(node, xMin, xMax, 700), sample: (lo, hi, count) => sampleDerivative(node, lo, hi, count), label: '导函数 $f^{\\prime}(x)$' })
  }

  const segments: PlotSegment[] = []
  if (secantPoints.length) {
    segments.push({
      x0: secantPoints[0].x,
      y0: secantPoints[0].y,
      x1: secantPoints[1].x,
      y1: secantPoints[1].y,
      role: 'secant',
      dashed: true,
    })
  }
  if (tangentPoints.length) {
    segments.push({
      x0: tangentPoints[0].x,
      y0: tangentPoints[0].y,
      x1: tangentPoints[1].x,
      y1: tangentPoints[1].y,
      role: 'tangent',
    })
  }

  const mainPlot: PlotView = {
    title: '割线逼近切线',
    caption: '拖动切点或动点，观察割线转成切线的过程',
    x: ctx.preset.view.x,
    y: ctx.preset.view.y,
    focus: Number.isFinite(fa) ? [a, fa] : undefined,
    series,
    segments,
    markers: [
      { x: a, y: fa, role: 'tangent', hollow: true, label: '切点' },
      { x: a + h, y: fb, role: 'secant', label: '动点' },
    ],
    handles: [
      { id: 'a', x: a, y: fa, role: 'tangent', label: '切点 $x_0$', lock: 'x' },
      { id: 'b', x: a + h, y: fb, role: 'secant', label: '动点', lock: 'x' },
    ],
    onDrag: (id, x): Record<string, number> => (id === 'a' ? { a: x } : { h: x - a }),
  }

  const derivPlot: PlotView = {
    title: '导函数曲线',
    caption: '每一点的高度就是原函数该处切线的斜率，故 $f^{\\prime}$ 本身也是函数',
    x: ctx.preset.view.x,
    y: yRangeOfDerivative(node, ctx.preset.view.x),
    series: [{ role: 'derivative', points: sampleDerivative(node, xMin, xMax, 600), sample: (lo, hi, count) => sampleDerivative(node, lo, hi, count), label: '$f^{\\prime}(x)$' }],
    guides: [
      { axis: 'x', at: a, role: 'aux' },
      { axis: 'y', at: tangentSlope, role: 'tangent', label: '$f^{\\prime}(x_0)$' },
    ],
    markers: [{ x: a, y: tangentSlope, role: 'tangent', label: '$(x_0,\\ f^{\\prime}(x_0))$' }],
  }

  return {
    plots: showDeriv ? [mainPlot, derivPlot] : [mainPlot],
    formulas: [
      { label: '函数', latex: `f(x)=${nodeToLatex(node)}` },
      {
        label: '差商（割线斜率）',
        latex: `\\frac{\\Delta y}{\\Delta x}=\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}=\\frac{${fmtFixed(fb, 4)}-(${fmtFixed(fa, 4)})}{${fmtFixed(h, 4)}}=${fmtFixed(secantSlope, 4)}`,
        tone: 'warning',
      },
      {
        label: '导数（切线斜率）',
        latex: `f^{\\prime}(x_0)=\\lim_{\\Delta x\\to 0}\\frac{\\Delta y}{\\Delta x}=${fmtFixed(tangentSlope, 4)}`,
        tone: 'accent',
      },
      {
        label: '切线方程',
        latex: Number.isFinite(tangentSlope)
          ? `y=${fmtFixed(tangentSlope, 3)}\\left(x-(${fmtFixed(a, 3)})\\right)+${fmtFixed(fa, 3)}`
          : '\\text{该点不可导，不存在切线}',
      },
    ],
    readouts: [
      {
        title: '关键数值',
        items: [
          { label: '切点横坐标 $x_0$', value: fmtFixed(a, 3), latex: 'x_0' },
          { label: '增量 $\\Delta x$', value: fmtFixed(h, 4), tone: Math.abs(h) < 0.05 ? 'success' : 'default' },
          { label: '函数增量 $\\Delta y$', value: fmtFixed(dy, 5), note: `$f(x_0+\\Delta x)-f(x_0)$`, latex: '\\Delta y' },
          { label: '割线斜率', value: Number.isFinite(secantSlope) ? fmtFixed(secantSlope, 5) : '—', tone: 'warning' },
          { label: '切线斜率 $f^{\\prime}(x_0)$', value: fmtFixed(tangentSlope, 5), tone: 'accent' },
          { label: '差商与导数之差', value: fmtSigned(diff, 5), tone: Math.abs(diff) < 0.01 ? 'success' : 'default' },
          { label: '相对误差', value: Number.isFinite(tangentSlope) && Math.abs(tangentSlope) > 1e-6 ? `${fmt(relError(secantSlope, tangentSlope) * 100, 3)}%` : '—' },
        ],
      },
    ],
    notes: [
      {
        title: '看这里',
        text:
          !Number.isFinite(tangentSlope)
            ? '该点切线斜率不存在，因此没有唯一切线。继续缩小 $\\Delta x$ 也不会改变左右导数不一致的事实。'
            : Math.abs(h) < 1e-9
              ? '当 $\\Delta x=0$ 时割线失去意义，此时应直接读取切线斜率——这正是导数定义的极限情形。'
              : `目前 $\\Delta x=${fmtFixed(h, 3)}$，割线斜率与切线斜率之差为 ${fmtSigned(diff, 4)}。$\\Delta x$ 趋于零时，差商趋近导数。`,
        tone: !Number.isFinite(tangentSlope) ? ('danger' as const) : Math.abs(h) < 0.05 ? ('success' as const) : ('default' as const),
      },
      {
        title: '左右侧对比',
        text:
          !Number.isFinite(tangentSlope)
            ? '可对比左右差商的走势。在绝对值尖点，两侧分别趋于不同的值。'
            : Math.abs(h) < 1e-9
            ? '令 $\\Delta x$ 取正负两侧充分接近 0 的值，两侧差商都趋于同一个数，说明 $f$ 在该点可导。'
            : `从${h > 0 ? '右' : '左'}侧逼近时差商为 ${fmtFixed(secantSlope, 4)}；把 $\\Delta x$ 改为相反数可比较另一侧的逼近速度。`,
      },
    ],
    table: showTable
      ? {
          caption: '差商随 $\\Delta x\\to 0$ 的收敛过程',
          columns: ['$\\Delta x$', '左右割线斜率', '$f^{\\prime}(x_0)-$ 差商'],
          rows: H_STEPS.map((s) => {
            const left = (evalNode(node, a - s) - fa) / -s
            const right = (evalNode(node, a + s) - fa) / s
            return [
              `±${fmtFixed(s, 3)}`,
              `左 ${fmtFixed(left, 5)}｜右 ${fmtFixed(right, 5)}`,
              `${fmtSigned(tangentSlope - right, 5)}`,
            ]
          }),
        }
      : undefined,
  }
}

/** 导函数可视窗口：自动收缩到导数值的合理范围，避免曲线跑出画面 */
function yRangeOfDerivative(node: ExprNode, [xMin, xMax]: [number, number]): [number, number] {
  const pts = sampleDerivative(node, xMin, xMax, 200).filter((p) => Number.isFinite(p.y))
  if (pts.length === 0) return [-2, 2]
  const ys = pts.map((p) => p.y).sort((m, n) => m - n)
  const lo = ys[Math.floor(ys.length * 0.03)]
  const hi = ys[Math.floor(ys.length * 0.97)]
  const pad = Math.max((hi - lo) * 0.18, 0.5)
  return [lo - pad, hi + pad]
}

/** 选项池：正确值在前，干扰项按量级自适应取 3 个互不相同的标签 */
function slopePool(exact: number): string[] {
  if (!Number.isFinite(exact)) return ['该点导数不存在', '约 1.00', '约 −1.00', '约 0.00']
  const want = (v: number) => `约 ${fmtFixed(v, 2)}`
  const correct = want(exact)
  const step = Math.max(0.6, Math.abs(exact) * 0.6)
  const out: string[] = []
  for (const v of [exact + step, exact - step, -exact, exact + 2 * step, exact * 2 + step, exact - 2 * step, 0, 1, -1]) {
    const s = want(v)
    if (s !== correct && !out.includes(s)) out.push(s)
    if (out.length === 3) break
  }
  return [correct, ...out]
}

function verify(ctx: LabContext): VerifyTask {
  const node = mustParse(ctx.preset.expr)
  const a = ctx.num.a
  const exact = derivativeAt(node, a, 1)
  const small = (evalNode(node, a + 1e-4) - evalNode(node, a)) / 1e-4
  const leftQ = (evalNode(node, a - 1e-4) - evalNode(node, a)) / -1e-4
  const fa = evalNode(node, a)
  const h = ctx.num.h
  const finite = Number.isFinite(exact) && Number.isFinite(fa)
  const useLine = finite && Math.abs(exact) >= 1e-5
  const offsetPoint = Math.abs(h) >= 1e-6 ? a + h : a + 1
  const pool = useLine
    ? [
        `$y=${fmtFixed(fa, 5)}+${fmtFixed(exact, 5)}(x-${fmtFixed(a, 5)})$`,
        `$y=${fmtFixed(fa + 1, 5)}+${fmtFixed(exact, 5)}(x-${fmtFixed(a, 5)})$`,
        `$y=${fmtFixed(fa, 5)}+${fmtFixed(-exact, 5)}(x-${fmtFixed(a, 5)})$`,
        `$y=${fmtFixed(fa, 5)}+${fmtFixed(exact, 5)}(x-${fmtFixed(offsetPoint, 5)})$`,
      ]
    : slopePool(exact)
  const { options, answer } = choiceTask(pool, 0, ctx.seed)
  return {
    kind: 'choice',
    prompt: useLine
      ? `求 $f(x)=${nodeToLatex(node)}$ 在切点 $(${fmtFixed(a, 4)},${fmtFixed(fa, 4)})$ 处的切线方程。`
      : `先估计 $f(x)=${nodeToLatex(node)}$ 在 $x_0=${fmtFixed(a, 2)}$ 处的切线斜率 $f^{\\prime}(x_0)$，再拖动滑杆把 $\\Delta x$ 调到 $0.01$ 验证。`,
    options,
    answer,
    explain: finite
      ? [
          useLine
            ? `由差商极限得斜率 $f^{\\prime}(${fmtFixed(a, 4)})${fmtFixed(exact, 6)}$；切线还必须经过切点 $(${fmtFixed(a, 4)},${fmtFixed(fa, 6)})$，点斜式给出 $y=${fmtFixed(fa, 5)}+${fmtFixed(exact, 5)}(x-${fmtFixed(a, 5)})$。`
            : `把 $\\Delta x$ 取 ${fmtFixed(1e-4, 6)} 得差商 ${fmtFixed(small, 5)}，与解析值 $f^{\\prime}(x_0)=${fmtFixed(exact, 5)}$ 相差仅 ${fmtSigned(small - exact, 6)}。`,
          `这说明割线斜率的极限就是导数：$f^{\\prime}(x_0)=\\lim_{\\Delta x\\to 0}\\dfrac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$。`,
        ]
      : [
          `$x_0=${fmtFixed(a, 2)}$ 左侧差商 ${fmtFixed(leftQ, 5)}、右侧差商 ${fmtFixed(small, 5)}，两侧不趋于同一个数，故 $f^{\\prime}(x_0)$ 不存在。`,
          '尖点处左右导数不相等：把 $\\Delta x$ 调到多小都救不回来，这正是不可导的判据。',
        ],
    correctText: useLine ? '切线方程正确：斜率和切点两个条件都已满足。' : finite ? '预测正确：差商的极限与自动微分给出的解析值一致。' : '判断正确：左右差商不同，该点不可导。',
    wrongText: useLine ? '分别检查候选直线在切点处的斜率与函数值，不能只匹配其中一个条件。' : '再看一次割线的走向——把 $\\Delta x$ 缩小到 0.01 以下，读数会逼近真实斜率。',
  }
}

export const derivativeLab: LabDefinition = {
  id: 'derivative',
  featureId: 'lab.derivative',
  title: '导数实验室',
  subtitle: '割线如何演变为切线',
  tagline: '调整切点与增量，实时对比割线斜率与切线斜率，并联动观察导函数。',
  icon: TrendingUp,
  tint: 'success',
  relatedSections: [
    { universityId: 'dlut', sectionId: 'dut-2-1', label: '大工 · 导数概念' },
    { universityId: 'tongji', sectionId: 'tj-2-1', label: '同济 · 导数概念' },
    { universityId: 'pku', sectionId: 'pk-2-1', label: '北大 · 导数定义' },
  ],
  presets: PRESETS,
  controls: [
    { key: 'a', type: 'slider', label: '切点 $x_0$', min: -2, max: 3, step: 0.05, hint: '也可直接拖动图上的切点' },
    { key: 'h', type: 'slider', label: '增量 $\\Delta x$', min: -2, max: 2, step: 0.01, demo: true, hint: '跨越 0 时割线从右侧翻到左侧' },
    { key: 'showDerivative', type: 'toggle', label: '联动导函数', hint: '在下方同步显示 $f^{\\prime}(x)$ 曲线' },
    { key: 'showConverge', type: 'toggle', label: '收敛表格', hint: '列出 $\\Delta x\\to 0$ 时差商的逼近过程' },
  ],
  defaults: { num: { a: 1, h: 0.8 }, sel: {}, flag: { showDerivative: true, showConverge: false } },
  theory: [
    {
      heading: '从平均变化率到瞬时变化率',
      text: '函数 $f$ 在 $x_0$ 附近的平均变化率就是连接 $(x_0,f(x_0))$ 与 $(x_0+\\Delta x,f(x_0+\\Delta x))$ 这条**割线**的斜率。让动点沿曲线滑向切点，割线斜率的极限若存在，即为 $f$ 在 $x_0$ 的导数。',
      formulas: ["f^{\\prime}(x_0)=\\lim_{\\Delta x\\to 0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}"],
    },
    {
      heading: '几何意义',
      text: '导数 $f^{\\prime}(x_0)$ 是曲线在该点切线的斜率，切线方程为 $y-f(x_0)=f^{\\prime}(x_0)(x-x_0)$。导函数 $f^{\\prime}(x)$ 把每一点的切线斜率收集成一个新函数，因此原函数与导函数可以联动观察。',
      formulas: ['y=f^{\\prime}(x_0)(x-x_0)+f(x_0)'],
    },
    {
      heading: '误差的量级',
      text: '对光滑函数，差商对导数的误差与 $\\Delta x$ 同阶：$\\dfrac{\\Delta y}{\\Delta x}=f^{\\prime}(x_0)+O(\\Delta x)$。实验室右侧的相对误差就是这一项的实测值。',
    },
  ],
  observeGuide: [
    '把 $\\Delta x$ 从 1 逐步调到 0.05，看橙色割线怎样转成红色切线。',
    '切点处导数为 0 时（如 $x^3-3x$ 在 $x_0=1$ 附近），割线会趋于水平。',
    '打开「联动导函数」：原函数递减的区间里，导函数图像位于 $x$ 轴下方。',
  ],
  demo: { key: 'h', from: 1.2, to: 0.02, durationMs: 3200 },
  build,
  verify,
}
