import { Map as MapIcon } from 'lucide-react'
import type {
  FormulaLine,
  LabContext,
  LabDefinition,
  LabOutput,
  LabPreset,
  PlotMarker,
  PlotSegment,
  PlotSeries,
  PlotView,
  VerifyTask,
} from '@/lab/engine/types'
import {
  contourSegments,
  directionalDerivative,
  finiteDifferenceDirectional,
  gradientFieldSegments,
  type CriticalKind,
  type ScalarField2D,
  type Segment2D,
} from '@/lab/math/multivariable'
import { fmtFixed } from '@/lab/math/numeric'

interface FieldPreset extends LabPreset {
  field: ScalarField2D
  equation: string
  gradientFormula: string
}

const PRESETS: FieldPreset[] = [
  {
    id: 'paraboloid',
    group: '二次型',
    label: '$z=x^{2}+y^{2}$',
    expr: '0',
    latex: 'z=x^{2}+y^{2}',
    equation: 'z=x^{2}+y^{2}',
    gradientFormula: '\\nabla f=(2x,\\ 2y)',
    view: { x: [-2.4, 2.4], y: [-2.4, 2.4] },
    at: 0,
    set: { x0: 0.8, y0: 0.6 },
    bounds: [
      { key: 'x0', min: -2.2, max: 2.2 },
      { key: 'y0', min: -2.2, max: 2.2 },
    ],
    remark: '旋转抛物面：等值线是同心圆，梯度沿半径向外，原点为极小值点',
    field: {
      id: 'paraboloid',
      f: (x, y) => x * x + y * y,
      gradient: (x, y) => [2 * x, 2 * y],
      hessian: () => [[2, 0], [0, 2]],
      criticalPoints: [{ x: 0, y: 0, kind: 'min' }],
    },
  },
  {
    id: 'saddle',
    group: '二次型',
    label: '$z=x^{2}-y^{2}$',
    expr: '0',
    latex: 'z=x^{2}-y^{2}',
    equation: 'z=x^{2}-y^{2}',
    gradientFormula: '\\nabla f=(2x,\\ -2y)',
    view: { x: [-2.4, 2.4], y: [-2.4, 2.4] },
    at: 0,
    set: { x0: 0.8, y0: 0.6 },
    bounds: [
      { key: 'x0', min: -2.2, max: 2.2 },
      { key: 'y0', min: -2.2, max: 2.2 },
    ],
    remark: '双曲抛物面：等值线是双曲线，原点沿一个方向上升、沿另一个方向下降',
    field: {
      id: 'saddle',
      f: (x, y) => x * x - y * y,
      gradient: (x, y) => [2 * x, -2 * y],
      hessian: () => [[2, 0], [0, -2]],
      criticalPoints: [{ x: 0, y: 0, kind: 'saddle' }],
    },
  },
  {
    id: 'gaussian',
    group: '非线性',
    label: '$z=e^{-(x^{2}+y^{2})}$',
    expr: '0',
    latex: 'z=e^{-(x^{2}+y^{2})}',
    equation: 'z=e^{-(x^{2}+y^{2})}',
    gradientFormula: '\\nabla f=(-2xe^{-(x^{2}+y^{2})},\\ -2ye^{-(x^{2}+y^{2})})',
    view: { x: [-2, 2], y: [-2, 2] },
    at: 0,
    set: { x0: 0.8, y0: 0.6 },
    bounds: [
      { key: 'x0', min: -1.8, max: 1.8 },
      { key: 'y0', min: -1.8, max: 1.8 },
    ],
    remark: '高斯钟形曲面：梯度指向中心，离中心越远梯度越小，原点为全局最大值点',
    field: {
      id: 'gaussian',
      f: (x, y) => Math.exp(-(x * x + y * y)),
      gradient: (x, y) => {
        const value = Math.exp(-(x * x + y * y))
        return [-2 * x * value, -2 * y * value]
      },
      hessian: (x, y) => {
        const value = Math.exp(-(x * x + y * y))
        return [[(4 * x * x - 2) * value, 4 * x * y * value], [4 * x * y * value, (4 * y * y - 2) * value]]
      },
      criticalPoints: [{ x: 0, y: 0, kind: 'max' }],
    },
  },
  {
    id: 'tilted',
    group: '二次型',
    label: '$z=x^{2}+xy+y^{2}$',
    expr: '0',
    latex: 'z=x^{2}+xy+y^{2}',
    equation: 'z=x^{2}+xy+y^{2}',
    gradientFormula: '\\nabla f=(2x+y,\\ x+2y)',
    view: { x: [-2.5, 2.5], y: [-2.5, 2.5] },
    at: 0,
    set: { x0: 0.9, y0: 0.5 },
    bounds: [
      { key: 'x0', min: -2.3, max: 2.3 },
      { key: 'y0', min: -2.3, max: 2.3 },
    ],
    remark: '正定二次型：等值线是倾斜的椭圆，梯度始终与椭圆正交',
    field: {
      id: 'tilted',
      f: (x, y) => x * x + x * y + y * y,
      gradient: (x, y) => [2 * x + y, x + 2 * y],
      hessian: () => [[2, 1], [1, 2]],
      criticalPoints: [{ x: 0, y: 0, kind: 'min' }],
    },
  },
  {
    id: 'monkey',
    group: '非线性',
    label: '$z=x^{3}-3xy$',
    expr: '0',
    latex: 'z=x^{3}-3xy',
    equation: 'z=x^{3}-3xy',
    gradientFormula: '\\nabla f=(3x^{2}-3y,\\ -3x)',
    view: { x: [-2, 2], y: [-2, 2] },
    at: 0,
    set: { x0: 0.8, y0: 0.6 },
    bounds: [
      { key: 'x0', min: -1.8, max: 1.8 },
      { key: 'y0', min: -1.8, max: 1.8 },
    ],
    remark: '猴鞍面：原点梯度为 0，但二阶判别失效，需用定义判断退化极值',
    field: {
      id: 'monkey',
      f: (x, y) => x * x * x - 3 * x * y,
      gradient: (x, y) => [3 * x * x - 3 * y, -3 * x],
      hessian: (x, y) => [[6 * x, -3], [-3, 0]],
      criticalPoints: [{ x: 0, y: 0, kind: 'saddle' }],
    },
  },
  {
    id: 'sincos',
    group: '非线性',
    label: '$z=\\sin x+\\cos y$',
    expr: '0',
    latex: 'z=\\sin x+\\cos y',
    equation: 'z=\\sin x+\\cos y',
    gradientFormula: '\\nabla f=(\\cos x,\\ -\\sin y)',
    view: { x: [-3.2, 3.2], y: [-3.2, 3.2] },
    at: 0,
    set: { x0: 0.8, y0: 0.6 },
    bounds: [
      { key: 'x0', min: -3, max: 3 },
      { key: 'y0', min: -3, max: 3 },
    ],
    remark: '周期曲面：极大值、极小值与鞍点交替排列，可观察梯度方向如何随位置翻转',
    field: {
      id: 'sincos',
      f: (x, y) => Math.sin(x) + Math.cos(y),
      gradient: (x, y) => [Math.cos(x), -Math.sin(y)],
      hessian: (x, y) => [[-Math.sin(x), 0], [0, -Math.cos(y)]],
      criticalPoints: [
        { x: Math.PI / 2, y: 0, kind: 'max' },
        { x: Math.PI / 2, y: Math.PI, kind: 'saddle' },
        { x: Math.PI / 2, y: -Math.PI, kind: 'saddle' },
        { x: -Math.PI / 2, y: 0, kind: 'saddle' },
        { x: -Math.PI / 2, y: Math.PI, kind: 'min' },
        { x: -Math.PI / 2, y: -Math.PI, kind: 'min' },
      ],
    },
  },
  {
    id: 'reciprocal',
    group: '非线性',
    label: '$z=\\dfrac{1}{1+x^{2}+y^{2}}$',
    expr: '0',
    latex: 'z=\\dfrac{1}{1+x^{2}+y^{2}}',
    equation: 'z=\\dfrac{1}{1+x^{2}+y^{2}}',
    gradientFormula: '\\nabla f=\\left(-\\dfrac{2x}{(1+x^{2}+y^{2})^{2}},\\ -\\dfrac{2y}{(1+x^{2}+y^{2})^{2}}\\right)',
    view: { x: [-2, 2], y: [-2, 2] },
    at: 0,
    set: { x0: 0.8, y0: 0.6 },
    bounds: [
      { key: 'x0', min: -1.8, max: 1.8 },
      { key: 'y0', min: -1.8, max: 1.8 },
    ],
    remark: '径向有理函数：等值线仍是圆，但梯度衰减比高斯函数更快',
    field: {
      id: 'reciprocal',
      f: (x, y) => 1 / (1 + x * x + y * y),
      gradient: (x, y) => {
        const denominator = 1 + x * x + y * y
        return [(-2 * x) / (denominator * denominator), (-2 * y) / (denominator * denominator)]
      },
      hessian: (x, y) => {
        const q = 1 + x * x + y * y
        return [
          [-2 / (q * q) + (8 * x * x) / (q * q * q), (8 * x * y) / (q * q * q)],
          [(8 * x * y) / (q * q * q), -2 / (q * q) + (8 * y * y) / (q * q * q)],
        ]
      },
      criticalPoints: [{ x: 0, y: 0, kind: 'max' }],
    },
  },
  {
    id: 'logradial',
    group: '非线性',
    label: '$z=\\ln(1+x^{2}+y^{2})$',
    expr: '0',
    latex: 'z=\\ln(1+x^{2}+y^{2})',
    equation: 'z=\\ln(1+x^{2}+y^{2})',
    gradientFormula: '\\nabla f=\\left(\\dfrac{2x}{1+x^{2}+y^{2}},\\ \\dfrac{2y}{1+x^{2}+y^{2}}\\right)',
    view: { x: [-2, 2], y: [-2, 2] },
    at: 0,
    set: { x0: 0.8, y0: 0.6 },
    bounds: [
      { key: 'x0', min: -1.8, max: 1.8 },
      { key: 'y0', min: -1.8, max: 1.8 },
    ],
    remark: '对数径向函数：原点为极小值，远处梯度按 $\\dfrac1r$ 衰减',
    field: {
      id: 'logradial',
      f: (x, y) => Math.log(1 + x * x + y * y),
      gradient: (x, y) => {
        const q = 1 + x * x + y * y
        return [(2 * x) / q, (2 * y) / q]
      },
      hessian: (x, y) => {
        const q = 1 + x * x + y * y
        return [[2 / q - (4 * x * x) / (q * q), (-4 * x * y) / (q * q)], [(-4 * x * y) / (q * q), 2 / q - (4 * y * y) / (q * q)]]
      },
      criticalPoints: [{ x: 0, y: 0, kind: 'min' }],
    },
  },
]

const CRITICAL_LABEL: Record<CriticalKind, string> = {
  min: '极小值点',
  max: '极大值点',
  saddle: '鞍点',
  degenerate: '退化驻点',
}

const contourCache = new Map<string, Segment2D[]>()
const gradientCache = new Map<string, Segment2D[]>()

function visibleCriticalPoints(preset: FieldPreset): FieldPreset['field']['criticalPoints'] {
  if (preset.field.id !== 'sincos') return preset.field.criticalPoints
  const points: FieldPreset['field']['criticalPoints'] = []
  const [x0, x1] = preset.view.x
  const [y0, y1] = preset.view.y
  for (let k = Math.ceil((x0 - Math.PI / 2) / Math.PI); Math.PI / 2 + k * Math.PI <= x1; k++) {
    const x = Math.PI / 2 + k * Math.PI
    const xx = -Math.sin(x)
    for (let m = Math.ceil(y0 / Math.PI); m * Math.PI <= y1; m++) {
      const y = m * Math.PI
      const yy = -Math.cos(y)
      points.push({ x, y, kind: xx * yy < 0 ? 'saddle' : xx > 0 ? 'min' : 'max' })
    }
  }
  return points
}

function cachedContours(preset: FieldPreset): Segment2D[] {
  const key = `${preset.field.id}|${preset.view.x.join(',')}|${preset.view.y.join(',')}`
  const cached = contourCache.get(key)
  if (cached) return cached
  const resolution = Math.ceil(Math.max(preset.view.x[1] - preset.view.x[0], preset.view.y[1] - preset.view.y[0]) * 9)
  const segments = contourSegments(preset.field, preset.view.x, preset.view.y, undefined, resolution)
  contourCache.set(key, segments)
  return segments
}

function cachedGradient(preset: FieldPreset): Segment2D[] {
  const key = `${preset.field.id}|${preset.view.x.join(',')}|${preset.view.y.join(',')}`
  const cached = gradientCache.get(key)
  if (cached) return cached
  const resolution = Math.ceil(Math.max(preset.view.x[1] - preset.view.x[0], preset.view.y[1] - preset.view.y[0]) * 2.3)
  const segments = gradientFieldSegments(preset.field, preset.view.x, preset.view.y, resolution)
  gradientCache.set(key, segments)
  return segments
}

function rangeOf(values: number[]): [number, number] {
  const sorted = values.filter(Number.isFinite).sort((a, b) => a - b)
  if (!sorted.length) return [-1, 1]
  const lo = sorted[Math.floor(sorted.length * 0.04)]
  const hi = sorted[Math.floor(sorted.length * 0.96)]
  const pad = Math.max((hi - lo) * 0.18, 0.15)
  return [lo - pad, hi + pad]
}

function criticalNote(preset: FieldPreset, x: number, y: number, gradientNorm: number): string {
  const nearest = visibleCriticalPoints(preset).reduce<{ distance: number; point: (typeof preset.field.criticalPoints)[number] } | null>((best, point) => {
    const distance = Math.hypot(point.x - x, point.y - y)
    return !best || distance < best.distance ? { distance, point } : best
  }, null)
  if (nearest && nearest.distance < 0.22) {
    return `当前点接近驻点 (${fmtFixed(nearest.point.x, 3)},${fmtFixed(nearest.point.y, 3)})，其类型为${CRITICAL_LABEL[nearest.point.kind]}。把点拖到该驻点，可看到梯度缩短为 0。`
  }
  if (gradientNorm < 1e-8) return '当前点梯度为 0，是驻点；是否极值还需检查二阶导数或更高阶项。'
  return `当前点梯度模为 ${fmtFixed(gradientNorm, 5)}，因此不是驻点。沿梯度方向函数增长最快，最大方向导数等于梯度模。`
}

function build(ctx: LabContext): LabOutput {
  const preset = ctx.preset as FieldPreset
  const field = preset.field
  const x0 = ctx.num.x0
  const y0 = ctx.num.y0
  const theta = (ctx.num.theta * Math.PI) / 180
  const ux = Math.cos(theta)
  const uy = Math.sin(theta)
  const f0 = field.f(x0, y0)
  const [fx, fy] = field.gradient(x0, y0)
  const gradientNorm = Math.hypot(fx, fy)
  const du = directionalDerivative(field, x0, y0, theta)
  const fd = finiteDifferenceDirectional(field, x0, y0, theta)

  const segments: PlotSegment[] = []
  if (ctx.flag.showContours) {
    for (const segment of cachedContours(preset)) {
      segments.push({ ...segment, role: 'contour', width: 1.1, faded: true })
    }
  }
  if (ctx.flag.showGradient) {
    for (const segment of cachedGradient(preset)) {
      segments.push({ ...segment, role: 'gradient', width: 1, faded: true, arrow: true })
    }
  }
  if (gradientNorm > 1e-9) {
    const length = Math.min(1.05, 0.28 + gradientNorm * 0.16)
    segments.push({ x0: x0, y0: y0, x1: x0 + (fx / gradientNorm) * length, y1: y0 + (fy / gradientNorm) * length, role: 'gradient', width: 2.6, arrow: true })
    segments.push({ x0: x0 - (fy / gradientNorm) * 0.55, y0: y0 + (fx / gradientNorm) * 0.55, x1: x0 + (fy / gradientNorm) * 0.55, y1: y0 - (fx / gradientNorm) * 0.55, role: 'approx', width: 1.6, dashed: true })
  }
  segments.push({ x0: x0, y0: y0, x1: x0 + ux * 0.9, y1: y0 + uy * 0.9, role: 'tangent', width: 2.2, arrow: true })

  const markers: PlotMarker[] = [{ x: x0, y: y0, role: 'tangent', hollow: true, label: '$P(x_0,y_0)$' }]
  for (const point of visibleCriticalPoints(preset)) {
    if (point.x >= preset.view.x[0] && point.x <= preset.view.x[1] && point.y >= preset.view.y[0] && point.y <= preset.view.y[1]) {
      markers.push({ x: point.x, y: point.y, role: point.kind === 'max' ? 'secant' : point.kind === 'min' ? 'approx' : 'aux', hollow: true })
    }
  }

  const mainPlot: PlotView = {
    title: '等值线与梯度场',
    caption: '细线是等值线，绿色箭头是梯度方向；红色箭头是当前考察方向，绿色虚线是该点的等值线切线',
    x: preset.view.x,
    y: preset.view.y,
    focus: [x0, y0],
    series: [],
    segments,
    markers,
    handles: [{ id: 'point', x: x0, y: y0, role: 'tangent', label: '考察点 $P$', lock: 'both' }],
    onDrag: (_id, x, y) => ({ x0: x, y0: y }),
  }

  const profilePoints = Array.from({ length: 241 }, (_, i) => {
    const t = -1.2 + (2.4 * i) / 240
    return { x: t, y: field.f(x0 + t * ux, y0 + t * uy) }
  })
  const tangentPoints = [
    { x: -1.2, y: f0 - 1.2 * du },
    { x: 1.2, y: f0 + 1.2 * du },
  ]
  const profileSeries: PlotSeries[] = [
    { role: 'function', points: profilePoints, label: '$f(P+t\\mathbf u)$' },
    { role: 'tangent', points: tangentPoints, label: '切平面截线' },
  ]
  const profilePlot: PlotView = {
    title: '沿当前方向的一维截面',
    caption: '把曲面沿单位方向 $\\mathbf u$ 切开，截面在 $t=0$ 处的切线斜率就是方向导数',
    x: [-1.2, 1.2],
    y: rangeOf([...profilePoints.map((point) => point.y), ...tangentPoints.map((point) => point.y)]),
    series: profileSeries,
    guides: [{ axis: 'x', at: 0, role: 'aux' }],
    markers: [{ x: 0, y: f0, role: 'function', hollow: true, label: '$t=0$' }],
  }

  const formulas: FormulaLine[] = [
    { label: '二元函数', latex: preset.equation, tone: 'accent' },
    { label: '梯度', latex: `${preset.gradientFormula}\\quad\\Rightarrow\\quad \\nabla f(P)=(${fmtFixed(fx, 5)},${fmtFixed(fy, 5)})` },
    { label: '单位方向', latex: `\\mathbf u=(\\cos${fmtFixed(ctx.num.theta, 1)}^\\circ,\\ \\sin${fmtFixed(ctx.num.theta, 1)}^\\circ)=(${fmtFixed(ux, 5)},${fmtFixed(uy, 5)})` },
    { label: '方向导数', latex: `D_{\\mathbf u}f(P)=\\nabla f(P)\\cdot\\mathbf u=${fmtFixed(du, 6)}`, tone: 'success' },
    { label: '截面切线', latex: `L(t)=f(P)+tD_{\\mathbf u}f(P)=${fmtFixed(f0, 5)}+(${fmtFixed(du, 5)})t` },
  ]

  return {
    plots: ctx.flag.showProfile ? [mainPlot, profilePlot] : [mainPlot],
    formulas,
    readouts: [
      {
        title: '方向导数计算',
        items: [
          { label: '$f(P)$', value: fmtFixed(f0, 6) },
          { label: '$f_x(P)$', value: fmtFixed(fx, 6) },
          { label: '$f_y(P)$', value: fmtFixed(fy, 6) },
          { label: '$|\\nabla f(P)|$', value: fmtFixed(gradientNorm, 6), tone: 'accent' },
          { label: '方向角 $\\theta$', value: `${fmtFixed(ctx.num.theta, 1)}°` },
          { label: '$u_x$', value: fmtFixed(ux, 6) },
          { label: '$u_y$', value: fmtFixed(uy, 6) },
          { label: '$D_{\\mathbf u}f(P)$', value: fmtFixed(du, 6), tone: 'success' },
          { label: '中心差分数值', value: fmtFixed(fd, 6), note: '用于独立校验解析方向导数' },
          { label: '解析与数值之差', value: fmtFixed(Math.abs(du - fd), 10), tone: Math.abs(du - fd) < 1e-6 ? 'success' : 'warning' },
        ],
      },
    ],
    notes: [
      { title: '驻点与极值', text: criticalNote(preset, x0, y0, gradientNorm) },
      {
        title: '为什么梯度垂直于等值线',
        text: '沿等值线移动时函数值不变，方向导数为 0。由于 $D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u$，等值线的切向量必须与梯度正交。',
      },
    ],
  }
}

function verify(ctx: LabContext): VerifyTask {
  const preset = ctx.preset as FieldPreset
  const angle = (ctx.num.theta * Math.PI) / 180
  const current = directionalDerivative(preset.field, ctx.num.x0, ctx.num.y0, angle)
  const gradient = preset.field.gradient(ctx.num.x0, ctx.num.y0)
  const value = Math.hypot(gradient[0], gradient[1])
  const gradientAngle = Math.atan2(gradient[1], gradient[0])
  const numerical = finiteDifferenceDirectional(preset.field, ctx.num.x0, ctx.num.y0, gradientAngle)
  return {
    kind: 'numeric',
    prompt: `$f(x,y)=${preset.equation.slice(2)}$ 在 $P=(${fmtFixed(ctx.num.x0, 3)},${fmtFixed(ctx.num.y0, 3)})$ 处所有单位方向的方向导数中，最大值是多少？`,
    value,
    tolerance: Math.max(0.002, Math.abs(value) * 0.005),
    explain: [
      `由柯西不等式 $D_{\\mathbf u}f(P)=\\nabla f(P)\\cdot\\mathbf u\\leq |\\nabla f(P)|$，等号在 $\\mathbf u$ 与梯度同向时成立。`,
      `当前梯度为 $(${fmtFixed(gradient[0], 6)},${fmtFixed(gradient[1], 6)})$，故最大方向导数为 $|\\nabla f(P)|=${fmtFixed(value, 8)}$；沿梯度方向的中心差分为 ${fmtFixed(numerical, 8)}。`,
      `当前方向角的方向导数只有 ${fmtFixed(current, 8)}；即使它等于最大值，也必须先检查该方向是否与梯度同向，而不是仅比较数值。`,
    ],
    correctText: '计算正确：最大值由梯度长度给出，并已用梯度方向独立校验。',
    wrongText: '先把所有方向单位化，再用柯西不等式找最大值；不要直接把当前方向导数当作最大值。',
  }
}

export const multivariableLab: LabDefinition = {
  id: 'multivariable',
  featureId: 'lab.multivariable',
  title: '多元函数微积分实验室',
  subtitle: '等值线、梯度与方向导数',
  tagline: '在二维等值线图上观察梯度场，拖动考察点与方向角，并用一维截面验证方向导数。',
  icon: MapIcon,
  tint: 'accent',
  relatedSections: [
    { universityId: 'dlut', sectionId: 'dut-8-2', label: '大工 · 偏导数的定义' },
    { universityId: 'dlut', sectionId: 'dut-8-6', label: '大工 · 方向导数' },
    { universityId: 'dlut', sectionId: 'dut-8-7', label: '大工 · 二元函数的极值' },
    { universityId: 'tongji', sectionId: 'tj-9-2', label: '同济 · 偏导数' },
    { universityId: 'tongji', sectionId: 'tj-9-7', label: '同济 · 方向导数与梯度' },
    { universityId: 'tongji', sectionId: 'tj-9-8', label: '同济 · 多元函数的极值' },
    { universityId: 'pku', sectionId: 'pk-6-4', label: '北大 · 偏导数与全微分' },
    { universityId: 'pku', sectionId: 'pk-6-6', label: '北大 · 方向导数与梯度' },
    { universityId: 'pku', sectionId: 'pk-6-9', label: '北大 · 极值问题' },
  ],
  presets: PRESETS,
  controls: [
    { key: 'x0', type: 'slider', label: '考察点 $x_0$', min: -2.5, max: 2.5, step: 0.05, hint: '也可直接拖动等值线图上的考察点' },
    { key: 'y0', type: 'slider', label: '考察点 $y_0$', min: -2.5, max: 2.5, step: 0.05, hint: '固定点 $P=(x_0,y_0)$' },
    { key: 'theta', type: 'slider', label: '方向角 $\\theta$', min: 0, max: 360, step: 1, demo: true, hint: '从正 $x$ 轴逆时针计量，单位方向为 $(\\cos\\theta,\\sin\\theta)$' },
    { key: 'showContours', type: 'toggle', label: '等值线', hint: '显示 $f(x,y)=C$ 的一组水平集' },
    { key: 'showGradient', type: 'toggle', label: '梯度场', hint: '显示各点梯度方向，并突出当前点的梯度与等值线切线' },
    { key: 'showProfile', type: 'toggle', label: '一维截面', hint: '显示沿当前方向的函数截面及其切线' },
  ],
  defaults: {
    num: { x0: 0.8, y0: 0.6, theta: 35 },
    sel: {},
    flag: { showContours: true, showGradient: true, showProfile: true },
  },
  theory: [
    {
      heading: '偏导数与梯度',
      text: '偏导数固定其他变量，只观察沿坐标方向的变化率。把两个偏导数合成向量 $\\nabla f=(f_x,f_y)$，就得到梯度；它指向函数值增长最快的方向，其模是最大方向导数。',
      formulas: ['\\nabla f(x,y)=\\left(\\frac{\\partial f}{\\partial x},\\frac{\\partial f}{\\partial y}\\right)'],
    },
    {
      heading: '方向导数',
      text: '设 $\\mathbf u=(\\cos\\theta,\\sin\\theta)$ 是单位方向，则函数在该方向的变化率为 $D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u$。如果给定向量未单位化，必须先除以它的模。',
      formulas: ['D_{\\mathbf u}f=f_x\\cos\\theta+f_y\\sin\\theta=\\nabla f\\cdot\\mathbf u'],
    },
    {
      heading: '等值线与正交性',
      text: '等值线 $f(x,y)=C$ 上函数值不变，因此沿等值线切方向的方向导数为 0。由点积公式可知，等值线的切向量与梯度正交，梯度在每一点都穿过等值线。',
      formulas: ['D_{\\mathbf v}f=0\\quad\\Longleftrightarrow\\quad\\nabla f\\cdot\\mathbf v=0'],
    },
    {
      heading: '驻点与极值',
      text: '梯度为 0 的点称为驻点。对二元函数，在驻点处令 $A=f_{xx},B=f_{xy},C=f_{yy}$，可用 $\\Delta=AC-B^2$ 判别：$\\Delta>0$ 且 $A>0$ 为极小值，$\\Delta>0$ 且 $A<0$ 为极大值，$\\Delta<0$ 为鞍点；$\\Delta=0$ 时判别失效。',
      formulas: ['\\Delta=AC-B^{2},\\qquad \\begin{cases}\\Delta>0,\\ A>0 & \\text{极小值}\\\\ \\Delta>0,\\ A<0 & \\text{极大值}\\\\ \\Delta<0 & \\text{鞍点}\\end{cases}'],
    },
  ],
  observeGuide: [
    '拖动考察点，观察绿色梯度箭头始终与细等值线垂直。',
    '固定考察点，把方向角从 $0^\\circ$ 转到 $360^\\circ$，方向导数何时最大、何时最小？',
    '切换抛物线、椭圆二次型与双曲抛物面，比较梯度场和驻点类型。',
    '打开一维截面：红色切线的斜率就是当前方向导数，改变 $\\theta$ 后切线同步转动。',
  ],
  demo: { key: 'theta', from: 0, to: 360, durationMs: 5200 },
  build,
  verify,
}
