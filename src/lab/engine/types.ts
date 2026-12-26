import type { LucideIcon } from 'lucide-react'
import type { Pt } from '@/lab/math/numeric'

/**
 * 数学实验引擎的通用契约。
 * 约定：实验 = 配置（函数库 / 参数 / 理论文案 / 演示脚本）+ 纯数学 build()，
 * 页面外壳、绘图、读数、验证交互全部由引擎统一实现，新增实验不重复开发页面。
 * LabOutput 为纯数据（坐标点数组 + 文本），渲染层与数学层因此彻底解耦，
 * 同一份数据既可驱动 Web 的 SVG，也可直接驱动小程序 canvas。
 */

export type LabId = 'limit' | 'derivative' | 'integral' | 'taylor' | 'ode' | 'multivariable'

/** 曲线语义角色，由渲染层映射为具体配色 */
export type PlotRole = 'function' | 'derivative' | 'secant' | 'tangent' | 'approx' | 'reference' | 'aux' | 'field' | 'contour' | 'gradient'

export interface PlotSeries {
  role: PlotRole
  points: Pt[]
  /** 按当前可视窗口重新取样；高倍缩放时避免固定密度曲线出现折线 */
  sample?: (xMin: number, xMax: number, count: number) => Pt[]
  dashed?: boolean
  /** 显示在曲线右上方的图例文字（行内公式） */
  label?: string
  faded?: boolean
}

export interface PlotMarker {
  x: number
  y: number
  role: PlotRole
  label?: string
  hollow?: boolean
}

export interface PlotSegment {
  x0: number
  y0: number
  x1: number
  y1: number
  role: PlotRole
  dashed?: boolean
  /** 在线段末端绘制箭头，用于向量场与方向向量 */
  arrow?: boolean
  /** 线段粗细，默认 2 */
  width?: number
  faded?: boolean
}

export interface PlotRect {
  x0: number
  x1: number
  y0: number
  y1: number
  tone: 'positive' | 'negative'
}

export interface PlotGuide {
  axis: 'x' | 'y'
  at: number
  role: PlotRole
  label?: string
}

/** 可拖拽手柄：引擎给出初始位置，交互层回写参数 */
export interface PlotHandle {
  id: string
  x: number
  y: number
  role: PlotRole
  label?: string
  /** 拖拽时锁定的自由度 */
  lock?: 'x' | 'y' | 'both'
}

export interface PlotView {
  title?: string
  caption?: string
  x: [number, number]
  y: [number, number]
  /** 初始放大聚焦的点；给出则该图以 2 倍比例进入，省略则整框显示 */
  focus?: [number, number]
  series: PlotSeries[]
  markers?: PlotMarker[]
  segments?: PlotSegment[]
  rects?: PlotRect[]
  guides?: PlotGuide[]
  handles?: PlotHandle[]
  /** 拖拽某个手柄后回传的 { 参数键: 数值 } */
  onDrag?: (id: string, x: number, y: number) => Record<string, number>
}

export type ReadoutTone = 'default' | 'accent' | 'success' | 'warning' | 'danger'

export interface ReadoutItem {
  label: string
  /** 已格式化的展示值（纯文本） */
  value: string
  /** 可选的行内公式补充，如 $\dfrac{\Delta y}{\Delta x}$ */
  latex?: string
  tone?: ReadoutTone
  note?: string
}

export interface ReadoutGroup {
  title: string
  items: ReadoutItem[]
}

export interface FormulaLine {
  label?: string
  /** 行内公式源（不含 $ 定界符） */
  latex: string
  tone?: ReadoutTone
}

export interface DataTable {
  caption?: string
  columns: string[]
  rows: string[][]
  /** 高亮行下标 */
  highlight?: number[]
}

export interface LabNote {
  title?: string
  text: string
  tone?: ReadoutTone
}

export interface LabOutput {
  plots: PlotView[]
  formulas: FormulaLine[]
  readouts: ReadoutGroup[]
  notes: LabNote[]
  table?: DataTable
}

export interface VerifyOption {
  key: string
  label: string
}

/**
 * 验证层任务：由当前数学状态算法生成（预测 → 交互 → 即时反馈）。
 * choice 用 answer 比对；numeric 用 value + 容差比对。
 */
export interface VerifyTask {
  prompt: string
  kind: 'choice' | 'numeric'
  options?: VerifyOption[]
  answer?: string
  value?: number
  tolerance?: number
  unit?: string
  /** 提交后展示的解析，含真实计算值 */
  explain: string[]
  /** 反馈文案 */
  correctText: string
  wrongText: string
}

export interface TheoryBlock {
  heading?: string
  /** 正文，支持行内公式 $...$ */
  text: string
  /** 展示公式（KaTeX block） */
  formulas?: string[]
}

export type ControlSpec =
  | {
      key: string
      type: 'slider'
      label: string
      latex?: string
      min: number
      max: number
      step: number
      /** 参数含义说明 */
      hint?: string
      /** 该控件控制的参数是否参与演示动画 */
      demo?: boolean
    }
  | { key: string; type: 'segmented'; label: string; options: { value: string; label: string }[] }
  | { key: string; type: 'toggle'; label: string; hint?: string }

export interface LabPreset {
  id: string
  label: string
  /** 函数族分组名，同组预设排在同一行；省略则不分组 */
  group?: string
  /** f(x) 的表达式源，交给 parser 编译 */
  expr: string
  /** 展示用 LaTeX（省略则由表达式自动排版） */
  latex?: string
  /** 建议绘图窗口 */
  view: { x: [number, number]; y: [number, number] }
  /** 该函数下的典型趋近中心 / 切点 */
  at: number
  /** 切换该预设时一并写入的滑杆初值（用于下限/考察点等次要参数） */
  set?: Record<string, number>
  /** 参数合法区间，超出时夹取 */
  bounds?: { key: string; min: number; max: number }[]
  remark?: string
}

export interface LabContext {
  preset: LabPreset
  /** 数值参数（滑杆） */
  num: Record<string, number>
  /** 离散参数（分段选择） */
  sel: Record<string, string>
  /** 布尔参数 */
  flag: Record<string, boolean>
  /** 验证题换题种子 */
  seed: number
}

export interface LabDefinition {
  id: LabId
  /** 独立功能 ID，供权限与埋点使用 */
  featureId: string
  title: string
  subtitle: string
  tagline: string
  icon: LucideIcon
  /** 卡片配色（语义色名） */
  tint: 'accent' | 'success' | 'warning' | 'danger'
  /** 关联课程小节，用于跳转复习 */
  relatedSections: { universityId: string; sectionId: string; label: string }[]
  presets: LabPreset[]
  controls: ControlSpec[]
  /** 依预置函数给出滑杆区间（切点需落在定义域内等），返回 null 表示用控件默认区间 */
  controlRange?: (preset: LabPreset, key: string) => { min: number; max: number } | null
  defaults: { num: Record<string, number>; sel: Record<string, string>; flag: Record<string, boolean> }
  theory: TheoryBlock[]
  /** 观察层的固定引导（配合 build 返回的动态 notes） */
  observeGuide: string[]
  /** 演示动画脚本：对某个滑杆参数做 from → to 的连续变化 */
  demo: { key: string; from: number; to: number; durationMs: number }
  /** 数学内核：把参数状态换算为纯数据输出 */
  build: (ctx: LabContext) => LabOutput
  /** 验证层任务生成 */
  verify: (ctx: LabContext) => VerifyTask
}

/** 归一化后的实验参数快照，用于本地进度记录与恢复 */
export interface LabParamState {
  presetId: string
  num: Record<string, number>
  sel: Record<string, string>
  flag: Record<string, boolean>
}

export function clampNum(v: number, min: number, max: number): number {
  if (!Number.isFinite(v)) return min
  return Math.min(max, Math.max(min, v))
}
