import { Sigma } from 'lucide-react'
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
import { coeffsToLatex, nodeToLatex, type ExprNode } from '@/lab/math/ast'
import { evalNode, jetEvaluate, jetOf } from '@/lab/math/core'
import { fmt, fmtFixed, fmtSigned, relError, sampleCurve } from '@/lab/math/numeric'

/**
 * 泰勒展开实验室：用多项式在一点附近复现函数。
 * 系数由泰勒模式自动微分直接给出（c_k = f^(k)(a)/k!），不是查表，也不是数值差分，
 * 因此任意初等函数组合、任意展开中心的各阶导数都是解析精确的。
 */

const PRESETS: LabPreset[] = [
  {
    id: 'exp',
    group: '指对',
    label: '$f(x)=e^{x}$',
    expr: 'e^x',
    view: { x: [-3, 3], y: [-2, 12] },
    at: 0,
    bounds: [
      { key: 'a', min: -2, max: 2 },
      { key: 'xq', min: -3, max: 3 },
    ],
    remark: '展开中心取 0 即麦克劳林公式，收敛于整个实轴',
  },
  {
    id: 'ln1px',
    group: '指对',
    label: '$f(x)=\\ln(1+x)$',
    expr: 'ln(1+x)',
    view: { x: [-1.2, 3], y: [-2.6, 2.6] },
    at: 0,
    bounds: [
      { key: 'a', min: -0.8, max: 2 },
      { key: 'xq', min: -1.15, max: 3 },
    ],
    remark: '在 $a$ 处的展开半径为 $a+1$，由对数的定义域边界 $x=-1$ 决定',
  },
  {
    id: 'sin',
    group: '三角',
    label: '$f(x)=\\sin x$',
    expr: 'sin(x)',
    view: { x: [-7, 7], y: [-2.2, 2.2] },
    at: 0,
    bounds: [
      { key: 'a', min: -3.5, max: 3.5 },
      { key: 'xq', min: -7, max: 7 },
    ],
    remark: '奇偶阶交替为零，多项式只保留同奇偶的项',
  },
  {
    id: 'cos',
    group: '三角',
    label: '$f(x)=\\cos x$',
    expr: 'cos(x)',
    view: { x: [-7, 7], y: [-2.2, 2.2] },
    at: 0,
    bounds: [
      { key: 'a', min: -3.5, max: 3.5 },
      { key: 'xq', min: -7, max: 7 },
    ],
    remark: '与 sin 只差一个相位，误差曲线同样在中心附近最小',
  },
  {
    id: 'tan',
    group: '三角',
    label: '$f(x)=\\tan x$',
    expr: 'tan(x)',
    view: { x: [-1.45, 1.45], y: [-5, 5] },
    at: 0,
    bounds: [
      { key: 'a', min: -0.9, max: 0.9 },
      { key: 'xq', min: -1.4, max: 1.4 },
    ],
    remark: '系数由伯努利数给出，以 $0$ 为中心时，最近极点给出收敛半径 $\\dfrac{\\pi}{2}$',
  },
  {
    id: 'sec',
    group: '三角',
    label: '$f(x)=\\sec x$',
    expr: 'sec(x)',
    view: { x: [-1.5, 1.5], y: [-1, 5.5] },
    at: 0,
    bounds: [
      { key: 'a', min: -1, max: 1 },
      { key: 'xq', min: -1.45, max: 1.45 },
    ],
    remark: '$1+\\dfrac{x^2}{2}+\\dfrac{5x^4}{24}+\\cdots$：系数由欧拉数给出。在 $a=0$ 时，收敛半径为 $\\dfrac{\\pi}{2}$',
  },
  {
    id: 'atan',
    group: '反三角',
    label: '$f(x)=\\arctan x$',
    expr: 'atan(x)',
    view: { x: [-3, 3], y: [-1.5, 1.5] },
    at: 0,
    bounds: [
      { key: 'a', min: -1.1, max: 1.1 },
      { key: 'xq', min: -2.9, max: 2.9 },
    ],
    remark: '$x-\\dfrac{x^3}{3}+\\dfrac{x^5}{5}-\\cdots$，取 $x=1$ 就是莱布尼茨级数',
  },
  {
    id: 'asin',
    group: '反三角',
    label: '$f(x)=\\arcsin x$',
    expr: 'asin(x)',
    view: { x: [-1.15, 1.15], y: [-1.8, 1.8] },
    at: 0,
    bounds: [
      { key: 'a', min: -0.8, max: 0.8 },
      { key: 'xq', min: -1.1, max: 1.1 },
    ],
    remark: '$x+\\dfrac{x^3}{6}+\\dfrac{3x^5}{40}+\\cdots$：以 $0$ 为中心时只含奇次项，收敛半径为 $1$',
  },
  {
    id: 'sinh',
    group: '双曲',
    label: '$f(x)=\\sinh x$',
    expr: 'sinh(x)',
    view: { x: [-3, 3], y: [-10, 10] },
    at: 0,
    bounds: [
      { key: 'a', min: -2.2, max: 2.2 },
      { key: 'xq', min: -2.9, max: 2.9 },
    ],
    remark: '与 $\\sin x$ 的展开只差符号，全部系数为正，处处收敛',
  },
  {
    id: 'cosh',
    group: '双曲',
    label: '$f(x)=\\cosh x$',
    expr: 'cosh(x)',
    view: { x: [-3, 3], y: [-1, 10] },
    at: 0,
    bounds: [
      { key: 'a', min: -2.2, max: 2.2 },
      { key: 'xq', min: -2.9, max: 2.9 },
    ],
    remark: '只含偶次项，与 $\\cos x$ 同为偶函数展开',
  },
  {
    id: 'tanh',
    group: '双曲',
    label: '$f(x)=\\tanh x$',
    expr: 'tanh(x)',
    view: { x: [-3, 3], y: [-1.4, 1.4] },
    at: 0,
    bounds: [
      { key: 'a', min: -1.6, max: 1.6 },
      { key: 'xq', min: -2.9, max: 2.9 },
    ],
    remark: '$\\tanh x=x-\\dfrac{x^3}{3}+\\dfrac{2x^5}{15}-\\dfrac{17x^7}{315}+\\cdots$：与 $\\tan x$ 的奇次项符号交错不同',
  },
  {
    id: 'geom',
    group: '有理',
    label: '$f(x)=\\frac{1}{1-x}$',
    expr: '1/(1-x)',
    view: { x: [-2.6, 2.6], y: [-3, 6] },
    at: 0,
    set: { xq: 0.5 },
    bounds: [
      { key: 'a', min: -2, max: 0.6 },
      { key: 'xq', min: -2.5, max: 2.5 },
    ],
    remark: '在 $a$ 处可按公比 $(x-a)/(1-a)$ 展开。极点为 $x=1$，收敛半径是 $|1-a|$',
  },
  {
    id: 'recip',
    group: '有理',
    label: '$f(x)=\\frac{1}{x}$',
    expr: '1/x',
    view: { x: [-0.4, 2.8], y: [-2.5, 3] },
    at: 1.5,
    bounds: [
      { key: 'a', min: 0.6, max: 2.2 },
      { key: 'xq', min: -0.3, max: 2.7 },
    ],
    remark: '$\\dfrac{1}{x}$ 在 $a$ 处展开得 $\\dfrac1a\\left(1-\\dfrac{x-a}{a}+\\cdots\\right)$，半径恰为 $a$',
  },
  {
    id: 'witch',
    group: '有理',
    label: '$f(x)=\\frac{1}{1+x^{2}}$',
    expr: '1/(1+x^2)',
    view: { x: [-3, 3], y: [-0.3, 1.4] },
    at: 0,
    bounds: [
      { key: 'a', min: -1.1, max: 1.1 },
      { key: 'xq', min: -2.9, max: 2.9 },
    ],
    remark: '实轴上处处光滑。在实数 $a$ 处的展开半径为 $\\sqrt{a^2+1}$，即到复奇点 $\\pm i$ 的距离',
  },
  {
    id: 'sqrt1px',
    group: '幂',
    label: '$f(x)=\\sqrt{1+x}$',
    expr: 'sqrt(1+x)',
    view: { x: [-1.2, 4], y: [-0.6, 2.6] },
    at: 0,
    bounds: [
      { key: 'a', min: -0.8, max: 3 },
      { key: 'xq', min: -1.15, max: 4 },
    ],
    remark: '二项展开：系数不再是阶乘倒数，而是广义二项系数',
  },
  {
    id: 'cube',
    group: '幂',
    label: '$f(x)=(1+x)^{3}$',
    expr: '(1+x)^3',
    view: { x: [-1.3, 1.3], y: [-0.6, 12] },
    at: 0,
    bounds: [
      { key: 'a', min: -1, max: 1 },
      { key: 'xq', min: -1.25, max: 1.25 },
    ],
    remark: '多项式本身就是自己的 3 阶泰勒式：$n\\geqslant 3$ 后误差恒为 0',
  },
  {
    id: 'gauss',
    group: '复合',
    label: '$f(x)=e^{-x^{2}}$',
    expr: 'e^(-x^2)',
    view: { x: [-2.6, 2.6], y: [-0.4, 1.5] },
    at: 0,
    bounds: [
      { key: 'a', min: -1.6, max: 1.6 },
      { key: 'xq', min: -2.5, max: 2.5 },
    ],
    remark: '把 $e^x$ 展开式中的 $x$ 换成 $-x^2$ 即得，只含偶次项且处处收敛',
  },
  {
    id: 'xsinx',
    group: '复合',
    label: '$f(x)=x\\sin x$',
    expr: 'x*sin(x)',
    view: { x: [-7, 7], y: [-2, 8] },
    at: 0,
    bounds: [
      { key: 'a', min: -3.5, max: 3.5 },
      { key: 'xq', min: -6.5, max: 6.5 },
    ],
    remark: '乘上 $x$ 使奇偶性整体平移一格，展开式仍只含偶次项',
  },
]

function factorial(k: number): number {
  let v = 1
  for (let i = 2; i <= k; i++) v *= i
  return v
}

function build(ctx: LabContext): LabOutput {
  const node = mustParse(ctx.preset.expr)
  const a = ctx.num.a
  const n = Math.max(0, Math.round(ctx.num.n))
  const xq = ctx.num.xq
  const showError = ctx.flag.showError
  const showCoef = ctx.flag.showCoef

  // 多算两阶，用于给出误差主项 |c_{n+1}|·|x−a|^(n+1)
  const coeffs = jetOf(node, a, n + 2)
  const coefficientsValid = coeffs.every(Number.isFinite)
  const poly = coefficientsValid ? coeffs.slice(0, n + 1) : []
  const [xMin, xMax] = ctx.preset.view.x

  const grid = sampleCurve(node, xMin, xMax, 700)
  const taylorPoints = grid.map((p) => ({ x: p.x, y: coefficientsValid ? jetEvaluate(poly, p.x - a) : NaN }))
  const errPoints = grid.map((p) => ({ x: p.x, y: coefficientsValid ? Math.abs(p.y - jetEvaluate(poly, p.x - a)) : NaN }))
  const fAt = evalNode(node, a)
  const tq = jetEvaluate(poly, xq - a)
  const fq = evalNode(node, xq)
  const errQ = fq - tq
  const lead = coeffs[n + 1] !== undefined && Number.isFinite(coeffs[n + 1]) ? Math.abs(coeffs[n + 1]) * Math.pow(Math.abs(xq - a), n + 1) : NaN

  const mainSeries: PlotSeries[] = [
    { role: 'function', points: grid, sample: (lo, hi, count) => sampleCurve(node, lo, hi, count), label: '原函数 $f(x)$' },
    { role: 'approx', points: taylorPoints, sample: (lo, hi, count) => Array.from({ length: count }, (_, i) => {
      const x = lo + ((hi - lo) * i) / (count - 1)
      return { x, y: coefficientsValid ? jetEvaluate(poly, x - a) : NaN }
    }), label: `$T_{${n}}(x)$` },
  ]

  const mainPlot: PlotView = {
    title: `第 ${n} 阶泰勒多项式`,
    caption: '绿色多项式在展开中心处与曲线贴合最好，离开中心越远偏离越明显',
    x: [xMin, xMax],
    y: ctx.preset.view.y,
    focus: Number.isFinite(fq) ? [xq, (Number.isFinite(tq) ? (tq + fq) / 2 : fq)] : undefined,
    series: mainSeries,
    guides: [{ axis: 'x', at: a, role: 'aux' }],
    segments: Number.isFinite(tq) && Number.isFinite(fq) ? [{ x0: xq, y0: tq, x1: xq, y1: fq, role: 'tangent' }] : [],
    markers: [
      { x: a, y: fAt, role: 'function', hollow: true, label: '展开中心' },
      { x: xq, y: tq, role: 'approx', label: `$T_{${n}}(x_q)$` },
      { x: xq, y: fq, role: 'tangent', label: '$f(x_q)$' },
    ],
    handles: [
      { id: 'a', x: a, y: fAt, role: 'function', label: '展开中心 $a$', lock: 'x' },
      { id: 'xq', x: xq, y: fq, role: 'tangent', label: '考察点 $x_q$', lock: 'x' },
    ],
    onDrag: (id, x): Record<string, number> => (id === 'a' ? { a: x } : { xq: x }),
  }

  const errPlot: PlotView = {
    title: '逼近误差 $|f(x)-T_n(x)|$',
    caption: '误差在中心处为 0，向两侧增长；发散型展开（如 $\\ln(1+x)$ 越过 $x=1$）会在这里现形',
    x: [xMin, xMax],
    y: [0, errMax(errPoints)],
    series: [{ role: 'tangent', points: errPoints, label: '绝对误差' }],
    guides: [{ axis: 'x', at: xq, role: 'approx' }],
    markers: [{ x: xq, y: Math.abs(errQ), role: 'approx', label: '当前误差' }],
  }

  const centerVar = Math.abs(a) < 1e-12 ? 'x' : `x ${a > 0 ? '-' : '+'} ${fmtFixed(Math.abs(a), 3)}`

  const formulas: FormulaLine[] = [
    { label: '函数', latex: `f(x)=${nodeToLatex(node)}` },
    {
      label: `在 $x=${fmtFixed(a, 3)}$ 处的 ${n} 阶泰勒多项式`,
      latex: coefficientsValid
        ? `T_{${n}}(x)=${coeffsToLatex(poly, centerVar)}`
        : `\\text{展开中心处没有有限的泰勒系数（无定义、极点或不可展开）}`,
      tone: 'accent',
    },
    {
      label: '考察点取值',
      latex: `T_{${n}}(${fmtFixed(xq, 3)})=${fmtFixed(tq, 6)},\\quad f(${fmtFixed(xq, 3)})=${fmtFixed(fq, 6)}`,
    },
    {
      label: '误差',
      latex: `\\left|f(x_q)-T_{${n}}(x_q)\\right|=${Number.isFinite(errQ) ? fmtFixed(Math.abs(errQ), 6) : '—'}${
        Number.isFinite(lead) ? `\\quad\\text{主项估计}\\approx ${fmtFixed(lead, 6)}` : ''
      }`,
      tone: Number.isFinite(errQ) && Math.abs(errQ) < 1e-3 ? 'success' : 'warning',
    },
  ]

  const higherError = Math.abs(errAt(node, a, n + 2, xq))
  const currentError = Math.abs(errAt(node, a, n, xq))
  const notes = [
    {
      title: '局部逼近效果',
      text: !coefficientsValid
        ? `展开中心 $x=${fmtFixed(a, 3)}$ 处函数无定义、存在极点或不可展开，因此不生成形式上的泰勒多项式。把中心拖到定义域内部再观察。`
        : !Number.isFinite(fq)
          ? `考察点 $x_q=${fmtFixed(xq, 3)}$ 处原函数无定义，无法计算真实误差；泰勒多项式本身仍有定义，但它不能替代原函数在定义域外的取值。`
          : `在 $x=${fmtFixed(a, 3)}$ 处两者及其前 ${n} 阶导数全部相同，因而在中心附近误差为 $O(|x-a|^{${n + 1}})$。当前考察点距离中心 ${fmtFixed(Math.abs(xq - a), 3)}，实测误差 ${fmtFixed(Math.abs(errQ), 6)}。`,
      tone: !coefficientsValid || !Number.isFinite(errQ) ? ('warning' as const) : Math.abs(errQ) < 1e-3 ? ('success' as const) : ('default' as const),
    },
    {
      title: '阶数不是越高越好',
      text: !coefficientsValid || !Number.isFinite(currentError) || !Number.isFinite(higherError)
        ? '当前中心或考察点不在可计算范围内，无法比较加阶误差。'
        : `把阶数从 ${n} 提高到 ${n + 2}，考察点误差由 ${fmtFixed(currentError, 6)} 变为 ${fmtFixed(higherError, 6)}。${
            higherError < currentError
              ? '在本点附近加阶确实有效。'
              : '这次加阶在该考察点的误差持平或增大。'
          }`,
    },
  ]

  return {
    plots: showError ? [mainPlot, errPlot] : [mainPlot],
    formulas,
    readouts: [
      {
        title: '关键数值',
        items: [
          { label: '展开中心 $a$', value: fmtFixed(a, 4) },
          { label: '阶数 $n$', value: String(n), tone: n >= 8 ? 'success' : 'default' },
          { label: '考察点 $x_q$', value: fmtFixed(xq, 4) },
          { label: '$f(x_q)$', value: fmtFixed(fq, 6) },
          { label: `$T_{${n}}(x_q)$`, value: fmtFixed(tq, 6), tone: 'accent' },
          { label: '绝对误差', value: Number.isFinite(errQ) ? fmtFixed(Math.abs(errQ), 6) : '—', tone: Math.abs(errQ) < 1e-3 ? 'success' : 'warning' },
          {
            label: '相对误差',
            value: Number.isFinite(fq) && Math.abs(fq) > 1e-9 ? `${fmt(relError(tq, fq) * 100, 3)}%` : '—',
          },
          { label: `$f^{(${n})}(a)$`, value: fmtFixed((coeffs[n] ?? NaN) * factorial(n), 6), note: '由自动微分直接给出' },
          { label: '距中心', value: fmtFixed(Math.abs(xq - a), 4), latex: '|x_q-a|' },
        ],
      },
    ],
    notes,
    table: showCoef
      ? {
          caption: '泰勒系数 $c_k=\\dfrac{f^{(k)}(a)}{k!}$',
          columns: ['$k$', '$f^{(k)}(a)$', '$k!$', '$c_k$', '展开式中的对应项'],
          rows: poly.map((c, k) => {
            const power = k === 0 ? '1' : k === 1 ? '(x-a)' : `(x-a)^{${k}}`
            return [
              String(k),
              fmtFixed(c * factorial(k), 6),
              String(factorial(k)),
              fmtFixed(c, 6),
              Math.abs(c) < 1e-14 ? '0' : `$${fmtFixed(c, 5)}\\cdot ${power}$`,
            ]
          }),
        }
      : undefined,
  }
}

function errMax(pts: { y: number }[]): number {
  const ys = pts.map((p) => p.y).filter((v) => Number.isFinite(v)).sort((a, b) => a - b)
  if (!ys.length) return 1
  return Math.max(ys[Math.floor(ys.length * 0.9)] * 1.15, 1e-6)
}

function errAt(node: ExprNode, a: number, order: number, x: number): number {
  const c = jetOf(node, a, order)
  return evalNode(node, x) - jetEvaluate(c.slice(0, order + 1), x - a)
}

function verify(ctx: LabContext): VerifyTask {
  const node = mustParse(ctx.preset.expr)
  const a = ctx.num.a
  const n = Math.max(0, Math.round(ctx.num.n))
  const xq = ctx.num.xq
  const coefficientsValid = jetOf(node, a, n + 2).every(Number.isFinite)
  const queryValid = Number.isFinite(evalNode(node, xq))
  if (!coefficientsValid || !queryValid) {
    const centerProblem = !coefficientsValid
    const { options, answer } = choiceTask(
      [
        centerProblem ? '展开中心不可展开，先调整中心' : '考察点无定义，先调整考察点',
        '误差必然随阶数增加而减小',
        '高阶多项式可以定义到原函数定义域外',
        '把阶数设为 0 就能绕过所有问题',
      ],
      0,
      ctx.seed,
    )
    return {
      kind: 'choice',
      prompt: centerProblem
        ? `当前展开中心 $a=${fmtFixed(a, 3)}$ 处没有有限的泰勒系数。此时比较加阶误差是否有效？`
        : `当前考察点 $x_q=${fmtFixed(xq, 3)}$ 处原函数无定义。此时比较加阶误差是否有效？`,
      options,
      answer,
      explain: [
        centerProblem
          ? '函数在展开中心无定义、存在极点或不可展开时，不能生成该中心的泰勒多项式。'
          : '考察点必须位于原函数定义域内，才能计算原函数与泰勒多项式之间的真实误差。',
        '先把中心或考察点移回有效区域，再观察阶数增加对误差的影响。',
      ],
      correctText: '判断正确：先满足定义域与可展开条件，再比较误差。',
      wrongText: '检查展开中心和考察点是否避开了极点、开方与对数的定义域边界。',
    }
  }
  const jet = jetOf(node, a, n + 2)
  const nextOrder = jet.findIndex((coefficient, order) => order > n && Math.abs(coefficient) >= 1e-5)
  if (nextOrder > n && Math.abs(xq - a) > 1e-12) {
    const coefficient = jet[nextOrder]
    const magnitude = fmtFixed(Math.abs(coefficient), 5)
    const sign = coefficient >= 0 ? '+' : '-'
    const term = (c: number, order: number) => `$${c >= 0 ? '+' : '-'}${fmtFixed(Math.abs(c), 5)}(x-${fmtFixed(a, 5)})^{${order}}$`
    const { options, answer } = choiceTask([
      term(coefficient, nextOrder),
      term(coefficient * nextOrder, nextOrder),
      term(-coefficient, nextOrder),
      term(coefficient, Math.max(1, nextOrder - 1)),
    ], 0, ctx.seed)
    const atQuery = coefficient * (xq - a) ** nextOrder
    return {
      kind: 'choice',
      prompt: `在 $a=${fmtFixed(a, 3)}$ 处展开到 $T_{${n}}$ 后，$n$ 之后的首个非零泰勒项是什么？`,
      options,
      answer,
      explain: [
        `泰勒系数定义为 $c_k=\\dfrac{f^{(k)}(a)}{k!}$，不是未除阶乘的导数值。检查 $k>${n}$ 的系数，首个非零项是 $k=${nextOrder}$。`,
        `因此首个非零项为 $${sign}${magnitude}(x-${fmtFixed(a, 5)})^{${nextOrder}}$；在 $x_q=${fmtFixed(xq, 4)}$ 处，这一项的数值贡献为 ${fmtSigned(atQuery, 8)}。`,
        `若 $x_q-a<0$，奇数次幂还会改变符号；判断误差符号时必须连同幂次的符号一起计算。`,
      ],
      correctText: '判断正确：系数已除以阶乘，幂次与符号也已核对。',
      wrongText: '先找 n 之后第一个非零系数，再检查 (x_q-a) 的符号；不要漏掉 k!。',
    }
  }
  const e0 = Math.abs(errAt(node, a, n, xq))
  const e1 = Math.abs(errAt(node, a, n + 2, xq))
  if (e0 <= 1e-14 && e1 <= 1e-14) {
    const { options, answer } = choiceTask(
      ['两个多项式在考察点的误差均小于数值容差', '误差缩小到原来的十分之一', '误差反而变大', '无法判断'],
      0,
      ctx.seed,
    )
    return {
      kind: 'choice',
      prompt: `在 $x_q=${fmtFixed(xq, 3)}$ 处，$T_{${n}}$ 与 $T_{${n + 2}}$ 在该点的误差怎样变化？`,
      options,
      answer,
      explain: ['两个阶数在该考察点都在数值容差内吻合。展开中心就是一个例子。', '可移动考察点并查看误差曲线，比较整段区间的近似质量。'],
      correctText: '判断正确：两次计算在该点都已达到数值容差。',
      wrongText: '先看两个误差是否都为零，再选择“缩小倍数”这类描述。',
    }
  }
  const sameError = Math.abs(e0 - e1) <= 1e-14
  const labels = ['误差降至原误差的十分之一以内', '误差减小，但仍大于原误差的十分之一', '两次误差在数值容差内相同', '误差反而变大']
  const correct = sameError ? 2 : e1 <= e0 / 10 ? 0 : e1 < e0 ? 1 : 3
  const { options, answer } = choiceTask(labels, correct, ctx.seed)

  return {
    kind: 'choice',
    prompt: `先预测：在 $x_q=${fmtFixed(xq, 3)}$ 处，把阶数从 $n=${n}$ 提高到 $n=${n + 2}$，逼近误差会怎样变化？`,
    options,
    answer,
    explain: [
      `实际计算：$T_{${n}}$ 的误差 ${fmtFixed(e0, 6)}，$T_{${n + 2}}$ 的误差 ${fmtFixed(e1, 6)}。`,
      `收敛半径描述阶数趋于无穷时的结果。两个有限阶数的误差大小由这两次计算确定。`,
      `展开中心 $a=${fmtFixed(a, 3)}$，考察点距离中心 ${fmtFixed(Math.abs(xq - a), 3)}。把考察点拖回中心附近再答一次，对比结论变化。`,
    ],
    correctText: '预测正确：误差变化与当前计算结果一致。',
    wrongText: '把考察点拖到展开中心附近，再看一次阶数提高带来的变化。',
  }
}

export const taylorLab: LabDefinition = {
  id: 'taylor',
  featureId: 'lab.taylor',
  title: '泰勒展开实验室',
  subtitle: '用多项式复现一个函数',
  tagline: '选择初等函数，调整展开中心与阶数，实时对比原函数与泰勒多项式，并量化局部逼近误差。',
  icon: Sigma,
  tint: 'danger',
  relatedSections: [
    { universityId: 'dlut', sectionId: 'dut-2-9', label: '大工 · Taylor 公式' },
    { universityId: 'tongji', sectionId: 'tj-3-3', label: '同济 · 泰勒公式' },
    { universityId: 'pku', sectionId: 'pk-4-3', label: '北大 · 泰勒公式' },
  ],
  presets: PRESETS,
  controls: [
    { key: 'a', type: 'slider', label: '展开中心 $a$', min: -3, max: 3, step: 0.05, hint: '也可直接拖动图上的中心点' },
    { key: 'n', type: 'slider', label: '阶数 $n$', min: 0, max: 20, step: 1, demo: true, hint: '$n$ 阶多项式匹配到第 $n$ 阶导数' },
    { key: 'xq', type: 'slider', label: '考察点 $x_q$', min: -3, max: 3, step: 0.05, hint: '红色竖线就是该点处的逼近误差' },
    { key: 'showError', type: 'toggle', label: '误差曲线', hint: '显示 $|f(x)-T_n(x)|$ 随 $x$ 的变化' },
    { key: 'showCoef', type: 'toggle', label: '系数表', hint: '逐阶列出 $f^{(k)}(a)$、$k!$ 与泰勒系数' },
  ],
  defaults: { num: { a: 0, n: 3, xq: 1 }, sel: {}, flag: { showError: true, showCoef: false } },
  theory: [
    {
      heading: '泰勒多项式',
      text: '若 $f$ 在 $a$ 处有 $n$ 阶导数，则称 $T_n(x)=\\sum_{k=0}^{n}\\dfrac{f^{(k)}(a)}{k!}(x-a)^k$ 为 $f$ 在 $a$ 处的 **$n$ 阶泰勒多项式**。它与 $f$ 在 $a$ 处的前 $n$ 阶导数逐一相同，因此是"$n$ 阶最贴近"的多项式。',
      formulas: ['T_n(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(a)}{k!}(x-a)^k'],
    },
    {
      heading: '余项与误差量级',
      text: '带皮亚诺余项时 $f(x)=T_n(x)+o\\left((x-a)^n\\right)$；带拉格朗日余项时误差可写成 $\\dfrac{f^{(n+1)}(\\xi)}{(n+1)!}(x-a)^{n+1}$。误差曲线直接比较函数值和多项式值。“主项估计”只读取下一阶项，下一阶系数为零时，应进一步考察高阶项。',
      formulas: ['R_n(x)=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-a)^{n+1}'],
    },
    {
      heading: '麦克劳林展开',
      text: '取 $a=0$ 即麦克劳林公式。常见初等函数的展开式都能在这里由算法直接算出，例如 $e^x$、$\\sin x$、$\\ln(1+x)$、$\\dfrac{1}{1-x}$。',
      formulas: [
        'e^x=\\sum_{k=0}^{\\infty}\\frac{x^k}{k!}',
        '\\sin x=\\sum_{k=0}^{\\infty}\\frac{(-1)^k}{(2k+1)!}x^{2k+1}',
        '\\ln(1+x)=\\sum_{k=1}^{\\infty}\\frac{(-1)^{k-1}}{k}x^{k},\\quad -1<x\\le 1',
        '\\frac{1}{1-x}=\\sum_{k=0}^{\\infty}x^{k},\\quad |x|<1',
      ],
    },
    {
      heading: '收敛半径',
      text: '幂级数展开只在其收敛区间内逼近原函数。$\\ln(1+x)$ 与 $\\dfrac{1}{1-x}$ 的收敛半径都是 1：把考察点拖到 $|x|>1$，会看到阶数越高误差越大——这正是"局部"逼近的含义。',
    },
  ],
  observeGuide: [
    '固定 $x_q$，把阶数 $n$ 从 1 加到 12，看绿色曲线怎样逐级"咬住"黑色曲线。',
    '打开误差曲线：中心处误差为 0，向两侧呈 $|x-a|^{n+1}$ 增长。',
    '把展开中心 $a$ 拖离 0，多项式改写成 $x-a$ 的幂，贴合区间随中心移动。',
    '选 $\\ln(1+x)$ 并把考察点拖到 $x_q>1$，体会加阶反而变差。',
  ],
  demo: { key: 'n', from: 0, to: 14, durationMs: 4200 },
  build,
  verify,
}
