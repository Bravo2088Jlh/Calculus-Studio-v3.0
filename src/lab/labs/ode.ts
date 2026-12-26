import { Waves } from 'lucide-react'
import type {
  FormulaLine,
  LabContext,
  LabDefinition,
  LabOutput,
  LabPreset,
  PlotMarker,
  PlotRole,
  PlotSegment,
  PlotSeries,
  PlotView,
  VerifyTask,
} from '@/lab/engine/types'
import { findEquilibria, integrateOde, type EquilibriumKind, type IntegrationDirection, type IntegrationResult, type OdeSystem, type Vec2 } from '@/lab/math/ode'
import { choiceTask } from '@/lab/engine/quiz'
import { fmtFixed } from '@/lab/math/numeric'

interface OdePreset extends LabPreset {
  system: OdeSystem
  equation: string
  initialCondition: string
  exactFormula?: string
}

const PRESETS: OdePreset[] = [
  {
    id: 'growth',
    group: '一阶方程',
    label: "$y'=y$",
    expr: 'y',
    latex: "y'=y",
    equation: "y'=y",
    initialCondition: 'y(x_0)=y_0',
    exactFormula: 'y=y_0e^{x-x_0}',
    view: { x: [-2, 2], y: [-1, 8] },
    at: 0,
    set: { x0: -1, y0: 0.5 },
    bounds: [
      { key: 'x0', min: -1.8, max: 1.8 },
      { key: 'y0', min: -0.8, max: 3 },
    ],
    remark: '指数增长：$y=0$ 是不稳定平衡，任意小的正初值都会随时间放大',
    system: {
      dimension: 1,
      f: (_x, y) => y,
      autonomous: true,
      exact: (initial, elapsed) => ({ x: initial.x + elapsed, y: initial.y * Math.exp(elapsed) }),
    },
  },
  {
    id: 'decay',
    group: '一阶方程',
    label: "$y'=-y$",
    expr: 'y',
    latex: "y'=-y",
    equation: "y'=-y",
    initialCondition: 'y(x_0)=y_0',
    exactFormula: 'y=y_0e^{-(x-x_0)}',
    view: { x: [-2, 2], y: [-0.5, 4] },
    at: 0,
    set: { x0: -1.5, y0: 2 },
    bounds: [
      { key: 'x0', min: -1.8, max: 1.8 },
      { key: 'y0', min: -0.4, max: 3.5 },
    ],
    remark: '指数衰减：$y=0$ 是稳定平衡，扰动会被逐渐压缩',
    system: {
      dimension: 1,
      f: (_x, y) => -y,
      autonomous: true,
      exact: (initial, elapsed) => ({ x: initial.x + elapsed, y: initial.y * Math.exp(-elapsed) }),
    },
  },
  {
    id: 'logistic',
    group: '一阶方程',
    label: "$y'=y(1-y)$",
    expr: 'y',
    latex: "y'=y(1-y)",
    equation: "y'=y(1-y)",
    initialCondition: 'y(x_0)=y_0',
    exactFormula: 'y=\\dfrac{y_0e^{x-x_0}}{1-y_0+y_0e^{x-x_0}}',
    view: { x: [-2, 4], y: [-0.4, 1.4] },
    at: 0,
    set: { x0: -1.5, y0: 0.2 },
    bounds: [
      { key: 'x0', min: -1.8, max: 3.8 },
      { key: 'y0', min: -0.3, max: 1.3 },
    ],
    remark: '逻辑斯蒂方程：$y=0$ 不稳定，$y=1$ 稳定，解曲线被两条水平线夹住',
    system: {
      dimension: 1,
      f: (_x, y) => y * (1 - y),
      autonomous: true,
      exact: (initial, elapsed) => {
        if (Math.abs(initial.y) < 1e-14) return { x: initial.x + elapsed, y: 0 }
        const e = Math.exp(elapsed)
        return { x: initial.x + elapsed, y: (initial.y * e) / (1 - initial.y + initial.y * e) }
      },
    },
  },
  {
    id: 'xy',
    group: '一阶方程',
    label: "$y'=xy$",
    expr: 'y',
    latex: "y'=xy",
    equation: "y'=xy",
    initialCondition: 'y(x_0)=y_0',
    exactFormula: 'y=y_0\\exp\\left(\\dfrac{x^2-x_0^2}{2}\\right)',
    view: { x: [-2, 2], y: [-1, 8] },
    at: 0,
    set: { x0: -1, y0: 1 },
    bounds: [
      { key: 'x0', min: -1.8, max: 1.8 },
      { key: 'y0', min: -0.8, max: 3 },
    ],
    remark: '非自治方程：右侧显含 $x$，斜率场随时间区域变化，没有水平平衡线',
    system: {
      dimension: 1,
      f: (x, y) => x * y,
      exact: (initial, elapsed) => {
        const x = initial.x + elapsed
        return { x, y: initial.y * Math.exp((x * x - initial.x * initial.x) / 2) }
      },
    },
  },
  {
    id: 'oscillator',
    group: '相平面',
    label: "$x'=y,\\ y'=-x$",
    expr: 'y',
    latex: "x'=y,\\quad y'=-x",
    equation: "x'=y,\\quad y'=-x",
    initialCondition: 'x(0)=x_0,\\quad y(0)=y_0',
    exactFormula: 'x=x_0\\cos t+y_0\\sin t,\\quad y=y_0\\cos t-x_0\\sin t',
    view: { x: [-2, 2], y: [-2, 2] },
    at: 0,
    set: { x0: 1, y0: 0 },
    bounds: [
      { key: 'x0', min: -1.8, max: 1.8 },
      { key: 'y0', min: -1.8, max: 1.8 },
    ],
    remark: '谐振子的相平面：解曲线是闭合圆周，原点是中心型平衡点',
    system: {
      dimension: 2,
      f: (_x, y) => y,
      g: (x) => -x,
      exact: (initial, t) => ({
        x: initial.x * Math.cos(t) + initial.y * Math.sin(t),
        y: initial.y * Math.cos(t) - initial.x * Math.sin(t),
      }),
    },
  },
  {
    id: 'spiral',
    group: '相平面',
    label: "$x'=-\\frac14x-y,\\ y'=x-\\frac14y$",
    expr: 'y',
    latex: "x'=-\\frac14x-y,\\quad y'=x-\\frac14y",
    equation: "x'=-\\frac14x-y,\\quad y'=x-\\frac14y",
    initialCondition: 'x(0)=x_0,\\quad y(0)=y_0',
    exactFormula: 'x=e^{-t/4}(x_0\\cos t-y_0\\sin t),\\quad y=e^{-t/4}(y_0\\cos t+x_0\\sin t)',
    view: { x: [-2, 2], y: [-2, 2] },
    at: 0,
    set: { x0: 1.4, y0: 0 },
    bounds: [
      { key: 'x0', min: -1.8, max: 1.8 },
      { key: 'y0', min: -1.8, max: 1.8 },
    ],
    remark: '稳定焦点：相轨迹一边旋转一边收缩，最终趋于原点',
    system: {
      dimension: 2,
      f: (x, y) => -0.25 * x - y,
      g: (x, y) => x - 0.25 * y,
      exact: (initial, t) => {
        const decay = Math.exp(-t / 4)
        return {
          x: decay * (initial.x * Math.cos(t) - initial.y * Math.sin(t)),
          y: decay * (initial.y * Math.cos(t) + initial.x * Math.sin(t)),
        }
      },
    },
  },
  {
    id: 'saddle',
    group: '相平面',
    label: "$x'=x,\\ y'=-y$",
    expr: 'y',
    latex: "x'=x,\\quad y'=-y",
    equation: "x'=x,\\quad y'=-y",
    initialCondition: 'x(0)=x_0,\\quad y(0)=y_0',
    exactFormula: 'x=x_0e^{t},\\quad y=y_0e^{-t}',
    view: { x: [-2, 2], y: [-2, 2] },
    at: 0,
    set: { x0: 0.8, y0: 0.8 },
    bounds: [
      { key: 'x0', min: -1.8, max: 1.8 },
      { key: 'y0', min: -1.8, max: 1.8 },
    ],
    remark: '鞍点：一个方向放大、另一个方向压缩，一般轨迹最终离开原点',
    system: {
      dimension: 2,
      f: (x) => x,
      g: (_x, y) => -y,
      exact: (initial, t) => ({ x: initial.x * Math.exp(t), y: initial.y * Math.exp(-t) }),
    },
  },
]

const EQUILIBRIUM_LABEL: Record<EquilibriumKind, string> = {
  stable: '稳定平衡',
  unstable: '不稳定平衡',
  saddle: '鞍点',
  center: '中心型平衡',
  'stable-spiral': '稳定焦点',
  'unstable-spiral': '不稳定焦点',
  degenerate: '退化平衡',
}

const EQUILIBRIUM_ROLE: Record<EquilibriumKind, PlotRole> = {
  stable: 'approx',
  unstable: 'tangent',
  saddle: 'secant',
  center: 'derivative',
  'stable-spiral': 'gradient',
  'unstable-spiral': 'secant',
  degenerate: 'aux',
}

function slopeSegments(system: OdeSystem, xRange: [number, number], yRange: [number, number]): PlotSegment[] {
  const segments: PlotSegment[] = []
  const nx = system.dimension === 1 ? 19 : 15
  const ny = system.dimension === 1 ? 13 : 15
  const dx = (xRange[1] - xRange[0]) / (nx - 1)
  const dy = (yRange[1] - yRange[0]) / (ny - 1)
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < ny; j++) {
      const x = xRange[0] + i * dx
      const y = yRange[0] + j * dy
      const vx = system.dimension === 1 ? 1 : system.f(x, y)
      const vy = system.f(x, y)
      if (!Number.isFinite(vx) || !Number.isFinite(vy)) continue
      if (system.dimension === 1) {
        const slope = vy / vx
        const halfX = Math.min(0.055, dx * 0.24)
        const halfY = Math.max(-dy * 0.3, Math.min(dy * 0.3, slope * halfX))
        segments.push({ x0: x - halfX, y0: y - halfY, x1: x + halfX, y1: y + halfY, role: 'field', width: 1, faded: true })
      } else {
        const norm = Math.hypot(vx, vy)
        if (norm < 1e-9) continue
        const length = Math.min(0.11, Math.min(dx, dy) * 0.34)
        const ux = (vx / norm) * length
        const uy = (vy / norm) * length
        segments.push({ x0: x - ux, y0: y - uy, x1: x + ux, y1: y + uy, role: 'field', width: 1, faded: true, arrow: true })
      }
    }
  }
  return segments
}

function referenceSeries(preset: OdePreset, initial: Vec2, span: number, direction: IntegrationDirection, result: IntegrationResult): PlotSeries | null {
  if (!preset.system.exact) return null
  const start = direction === 'forward' ? 0 : result.backwardReachedEnd ? -span : result.backward[result.backward.length - 1]?.elapsed ?? 0
  const end = direction === 'backward' ? 0 : result.forwardReachedEnd ? span : result.forward[result.forward.length - 1]?.elapsed ?? 0
  if (!(end > start)) return null
  const points = Array.from({ length: 241 }, (_, i) => {
    const elapsed = start + ((end - start) * i) / 240
    return preset.system.exact!(initial, elapsed)
  })
  return { role: 'reference', points, dashed: true, label: '精确解', faded: true }
}

function build(ctx: LabContext): LabOutput {
  const preset = ctx.preset as OdePreset
  const system = preset.system
  const x0 = ctx.num.x0
  const y0 = ctx.num.y0
  const span = ctx.num.span
  const steps = Math.max(20, Math.round(ctx.num.steps))
  const direction = (ctx.sel.direction ?? 'both') as IntegrationDirection
  const initial = { x: x0, y: y0 }
  const result = integrateOde(system, initial, span, steps, direction)
  const equilibria = findEquilibria(system, preset.view.x, preset.view.y)
  const markers: PlotMarker[] = [{ x: x0, y: y0, role: 'tangent', hollow: true, label: '初始点' }]
  for (const point of equilibria) markers.push({ x: point.x, y: point.y, role: EQUILIBRIUM_ROLE[point.kind], hollow: true })

  const series: PlotSeries[] = [{ role: 'function', points: result.points, label: system.dimension === 1 ? '数值解' : '相轨迹' }]
  if (ctx.flag.showReference) {
    const reference = referenceSeries(preset, initial, span, direction, result)
    if (reference) series.push(reference)
  }

  const mainPlot: PlotView = {
    title: system.dimension === 1 ? '斜率场与解曲线' : '相平面与积分轨迹',
    caption:
      system.dimension === 1
        ? '每个小线段表示该点的切线方向；解曲线在每一点都与局部斜率场相切'
        : '箭头表示状态变化方向；轨迹从初始点出发，向前与向后积分',
    x: preset.view.x,
    y: preset.view.y,
    focus: [x0, y0],
    series,
    segments: ctx.flag.showField ? slopeSegments(system, preset.view.x, preset.view.y) : [],
    markers,
    handles: [{ id: 'initial', x: x0, y: y0, role: 'tangent', label: '初始点', lock: 'both' }],
    onDrag: (_id, x, y) => ({ x0: x, y0: y }),
  }

  const selectedPoints = direction === 'backward' ? result.backward : result.forward
  const terminal = selectedPoints[selectedPoints.length - 1] ?? result.final
  const terminalReachedEnd = direction === 'backward' ? result.backwardReachedEnd : result.forwardReachedEnd
  const signedSpan = direction === 'backward' ? -span : span
  const exactFinal = terminalReachedEnd ? system.exact?.(initial, signedSpan) : undefined
  const finalError = exactFinal
    ? system.dimension === 1
      ? Math.abs(terminal.y - exactFinal.y)
      : Math.max(Math.abs(terminal.x - exactFinal.x), Math.abs(terminal.y - exactFinal.y))
    : NaN
  const formulas: FormulaLine[] = [
    { label: '微分方程', latex: preset.equation, tone: 'accent' },
    { label: '初始条件', latex: preset.initialCondition },
    { label: '数值方法', latex: 'y_{n+1}=y_n+\\dfrac{h}{6}(k_1+2k_2+2k_3+k_4)' },
  ]
  if (preset.exactFormula) formulas.push({ label: '精确解', latex: preset.exactFormula, tone: 'success' })

  const equilibriumText = equilibria.length
    ? equilibria.map((point) => `(${fmtFixed(point.x, 3)},${fmtFixed(point.y, 3)})：${EQUILIBRIUM_LABEL[point.kind]}`).join('；')
    : system.dimension === 1 && !system.autonomous
      ? '非自治方程没有与时间无关的平衡点'
      : '当前视野内未找到平衡点'

  const rows = Array.from({ length: 7 }, (_, i) => {
    const point = selectedPoints[Math.round(((selectedPoints.length - 1) * i) / 6)] ?? terminal
    const exact = system.exact?.(initial, point.elapsed)
    const error = exact ? Math.abs(point.y - exact.y) : NaN
    return [
      system.dimension === 1 ? fmtFixed(point.x, 4) : fmtFixed(point.elapsed, 4),
      fmtFixed(point.x, 6),
      fmtFixed(point.y, 6),
      exact ? fmtFixed(exact.y, 6) : '—',
      Number.isFinite(error) ? fmtFixed(error, 8) : '—',
    ]
  })

  return {
    plots: [mainPlot],
    formulas,
    readouts: [
      {
        title: '积分状态',
        items: [
          { label: system.dimension === 1 ? '初始 $x_0$' : '初始 $x(0)$', value: fmtFixed(x0, 4) },
          { label: system.dimension === 1 ? '初始 $y_0$' : '初始 $y(0)$', value: fmtFixed(y0, 4) },
          { label: '积分跨度', value: fmtFixed(span, 3) },
          { label: 'RK4 步数', value: String(steps) },
          {
            label: '积分状态',
            value: terminalReachedEnd ? '已到达目标时刻' : '解提前爆破或超出数值范围',
            tone: terminalReachedEnd ? 'success' : 'danger',
          },
          { label: system.dimension === 1 ? (direction === 'backward' ? '$x=x_0-$ 跨度' : '$x=x_0+$ 跨度') : '$t=$ 跨度', value: fmtFixed(terminal.x, 5) },
          { label: system.dimension === 1 ? (direction === 'backward' ? '$y(x_0-$ 跨度$)$' : '$y(x_0+$ 跨度$)$') : (direction === 'backward' ? '$y(-$ 跨度$)$' : '$y(t)$'), value: fmtFixed(terminal.y, 6), tone: 'accent' },
          {
            label: '末点绝对误差',
            value: Number.isFinite(finalError) ? fmtFixed(finalError, 8) : '—',
            tone: Number.isFinite(finalError) && finalError < 1e-5 ? 'success' : 'default',
          },
          { label: '全程最大误差', value: result.maxError > 0 ? fmtFixed(result.maxError, 8) : '0', tone: result.maxError < 1e-5 ? 'success' : 'default' },
        ],
      },
    ],
    notes: [
      { title: '平衡点', text: equilibriumText },
      {
        title: '误差来源',
        text: !terminalReachedEnd
          ? `数值解在 $t=${fmtFixed(terminal.elapsed, 6)}$ 附近已爆破或超出可计算范围，未到达目标时刻；精确解虚线也只画到实际积分末点，避免跨过极点伪造后续曲线。请减小积分跨度或调整初值。`
          : exactFinal
            ? `当前用 ${steps} 步 RK4 积分跨度 ${fmtFixed(span, 3)}，末点与精确解相差 ${fmtFixed(finalError, 8)}。把步数提高四倍，全局误差通常缩小到约 $\\dfrac1{16}$。`
            : '该预设未提供解析参考解，可用加倍步数后的结果做收敛性对照。',
        tone: !terminalReachedEnd ? ('danger' as const) : Number.isFinite(finalError) && finalError < 1e-5 ? ('success' as const) : ('default' as const),
      },
    ],
    table: ctx.flag.showTable
      ? {
          caption: system.dimension === 1 ? `${direction === 'backward' ? '向后' : '向前'}积分：数值解与精确解对照` : '相轨迹：随时间推进的数值解',
          columns: [system.dimension === 1 ? '$x$' : '$t$', system.dimension === 1 ? '$x$ 状态' : '$x(t)$', '$y$ 状态', '精确 $y$', '绝对误差'],
          rows,
        }
      : undefined,
  }
}

function verify(ctx: LabContext): VerifyTask {
  const preset = ctx.preset as OdePreset
  const initial = { x: ctx.num.x0, y: ctx.num.y0 }
  const span = ctx.num.span
  const result = integrateOde(preset.system, initial, span, Math.max(240, Math.round(ctx.num.steps)), 'forward')
  if (!result.forwardReachedEnd) {
    const { options, answer } = choiceTask(
      ['解在目标时刻前爆破，不能给出有限的末值', '末值等于 0', '末值等于 1', '无论初值如何都能积分到目标时刻'],
      0,
      ctx.seed,
    )
    return {
      kind: 'choice',
      prompt: `从初始点 (${fmtFixed(initial.x, 3)}, ${fmtFixed(initial.y, 3)}) 向前积分 ${fmtFixed(span, 3)}，数值解在目标时刻前已超出可计算范围。此时应如何判断末值？`,
      options,
      answer,
      explain: [
        `RK4 在 $t=${fmtFixed(result.final.x - initial.x, 6)}$ 附近失去有限解，未到达目标时刻。`,
        '解曲线在有限时刻爆破时，目标时刻不在该解的存在区间内，不能把极点之后的解析公式值当作同一初值问题的解。',
      ],
      correctText: '判断正确：先检查解的存在区间，再计算末值。',
      wrongText: '减小积分跨度或调整初值，观察解在爆破前的实际趋势。',
    }
  }
  const exact = preset.system.exact?.(initial, span)
  const value = result.final.y
  if (exact && Number.isFinite(exact.y)) {
    const { options, answer } = choiceTask([
      '全局误差通常约缩小到原来的 1/16',
      '全局误差通常约缩小到原来的 1/4',
      '全局误差通常约缩小到原来的 1/2',
      '只要 RK4 达到目标时刻，全局误差就必然不变',
    ], 0, ctx.seed)
    return {
      kind: 'choice',
      prompt: `在解足够光滑且始终处于同一存在区间的前提下，把 RK4 的步数由 $N$ 提高到 $4N$，固定积分跨度上的全局误差通常如何变化？`,
      options,
      answer,
      explain: [
        '经典 RK4 的单步局部截断误差是 $O(h^5)$；固定区间上累积约 $1/h$ 步，因此全局误差是 $O(h^4)$。',
        `步长变为 $h/4$ 后，$O(h^4)$ 项变为 $O((h/4)^4)=O(h^4)/16$。本次末值 ${fmtFixed(value, 8)} 与精确值 ${fmtFixed(exact.y, 8)} 的绝对误差为 ${fmtFixed(Math.abs(value - exact.y), 10)}。`,
        '这是光滑解上的渐近结论，不保证任意粗网格或接近爆破点时都恰好出现十六倍改善。',
      ],
      correctText: '判断正确：单步五阶、全局四阶，步长缩小四倍对应全局误差约除以十六。',
      wrongText: '区分单步局部误差阶数与固定区间的全局累积阶数，再做步长换算。',
    }
  }
  const tolerance = Math.max(0.002, Math.abs(value) * 0.005)
  return {
    kind: 'numeric',
    prompt: `先预测：从初始点 (${
      preset.system.dimension === 1 ? `x_0=${fmtFixed(initial.x, 3)}` : `x(0)=${fmtFixed(initial.x, 3)}`
    }, ${fmtFixed(initial.y, 3)}) 出发，向前积分 ${fmtFixed(span, 3)} 后，$y$ 约等于多少？`,
    value,
    tolerance,
    explain: [
      `RK4 计算得到 $y=${fmtFixed(value, 8)}$。`,
      exact ? `解析参考值为 $y=${fmtFixed(exact.y, 8)}$，绝对误差 ${fmtFixed(Math.abs(value - exact.y), 10)}。` : '加倍步数后结果应收敛到同一数值。',
      preset.system.dimension === 1
        ? `解曲线在每一点的斜率都等于 ${preset.equation} 的右端，因此它必须与斜率场相切。`
        : '相轨迹不是 $y$ 关于 $x$ 的函数图像，而是状态 $(x,y)$ 随参数 $t$ 演化的轨迹。',
    ],
    correctText: '预测正确：数值积分与解析参考值在容差范围内一致。',
    wrongText: '回到观察层拖动初始点或减小积分跨度，再根据斜率场方向重新估计。',
  }
}

export const odeLab: LabDefinition = {
  id: 'ode',
  featureId: 'lab.ode',
  title: '微分方程实验室',
  subtitle: '从斜率场到解曲线',
  tagline: '观察一阶方程的斜率场、用四阶龙格—库塔方法积分解曲线，并在相平面中探索平衡点与稳定性。',
  icon: Waves,
  tint: 'warning',
  relatedSections: [
    { universityId: 'dlut', sectionId: 'dut-4-1', label: '大工 · 微分方程的基本概念' },
    { universityId: 'dlut', sectionId: 'dut-4-2', label: '大工 · 微分方程的初等积分法' },
    { universityId: 'tongji', sectionId: 'tj-7-1', label: '同济 · 微分方程的基本概念' },
    { universityId: 'tongji', sectionId: 'tj-7-2', label: '同济 · 可分离变量的微分方程' },
    { universityId: 'tongji', sectionId: 'tj-7-4', label: '同济 · 一阶线性微分方程' },
    { universityId: 'tongji', sectionId: 'tj-7-7', label: '同济 · 常系数齐次线性微分方程' },
  ],
  presets: PRESETS,
  controls: [
    { key: 'x0', type: 'slider', label: '初始 $x_0$', min: -2, max: 2, step: 0.05, hint: '也可直接拖动图上的初始点' },
    { key: 'y0', type: 'slider', label: '初始 $y_0$', min: -2, max: 4, step: 0.05, hint: '一阶方程是初始函数值；相平面是初始纵坐标' },
    { key: 'span', type: 'slider', label: '积分跨度', min: 0.5, max: 4, step: 0.1, demo: true, hint: '从初始点向前或向后积分多长时间' },
    { key: 'steps', type: 'slider', label: 'RK4 步数', min: 40, max: 400, step: 20, hint: '步数越多，截断误差通常越小' },
    { key: 'direction', type: 'segmented', label: '积分方向', options: [
      { value: 'both', label: '双向' },
      { value: 'forward', label: '向前' },
      { value: 'backward', label: '向后' },
    ] },
    { key: 'showField', type: 'toggle', label: '斜率场 / 向量场', hint: '显示每个局部区域的切线方向或状态变化方向' },
    { key: 'showReference', type: 'toggle', label: '精确解对照', hint: '用虚线显示解析解，便于检查数值误差' },
    { key: 'showTable', type: 'toggle', label: '数值对照表', hint: '列出若干时刻的数值解、精确解与误差' },
  ],
  defaults: {
    num: { x0: -1, y0: 0.5, span: 2, steps: 160 },
    sel: { direction: 'both' },
    flag: { showField: true, showReference: true, showTable: false },
  },
  theory: [
    {
      heading: '斜率场',
      text: '对一阶方程 $y\'=f(x,y)$，在平面每个点画出斜率为 $f(x,y)$ 的小线段，就得到斜率场。解曲线在每一点的切线斜率必须等于该点的场值，因此解曲线处处与斜率场相切。',
      formulas: ["y'=f(x,y)\\quad\\Longrightarrow\\quad\\text{点 }(x,y)\\text{ 处的切线斜率为 }f(x,y)"],
    },
    {
      heading: '初值问题与唯一性',
      text: '初始条件把通解缩小为一条特定解曲线。当 $f$ 与 $f_y$ 在矩形区域连续时，皮卡—林德勒夫定理保证初值问题在该区域附近存在唯一解。实验室从指定初始点同时向前、向后积分。',
      formulas: ["y'=f(x,y),\\qquad y(x_0)=y_0"],
    },
    {
      heading: '四阶龙格—库塔方法',
      text: 'RK4 在每个步长内采样四个斜率，再取加权平均推进状态。它的局部截断误差为 $O(h^5)$，全局误差为 $O(h^4)$，因此步数变为四倍时，误差通常约缩小到原来的 $\\dfrac1{16}$。',
      formulas: ['k_1=f(x_n,y_n),\\quad k_2=f\\left(x_n+\\dfrac h2,y_n+\\dfrac h2k_1\\right)', 'y_{n+1}=y_n+\\dfrac h6(k_1+2k_2+2k_3+k_4)'],
    },
    {
      heading: '相平面与稳定性',
      text: '对二维系统 $x\'=f(x,y),\\ y\'=g(x,y)$，用 $(x,y)$ 作为坐标可得到相平面。平衡点满足 $f=g=0$；雅可比矩阵的特征值决定线性化系统的稳定性，可区分稳定/不稳定结点、焦点、鞍点与中心。',
      formulas: ['J=\\begin{pmatrix}f_x&f_y\\\\g_x&g_y\\end{pmatrix},\\qquad \\det(J-\\lambda I)=0'],
    },
  ],
  observeGuide: [
    '拖动初始点，观察新的解曲线如何始终贴着斜率场前进。',
    '固定初始点，把 RK4 步数从 40 提高到 400，对照末点误差是否约缩小到 $\\dfrac1{16}$。',
    '在逻辑斯蒂方程中比较 $y_0<1$ 与 $y_0>1$：两条解曲线都趋于稳定平衡 $y=1$。',
    '切换相平面预设，观察中心、焦点与鞍点附近轨迹的不同几何形态。',
  ],
  demo: { key: 'span', from: 0.5, to: 4, durationMs: 4200 },
  build,
  verify,
}
