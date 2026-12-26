import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { clampNum, type PlotRole, type PlotView } from '@/lab/engine/types'
import { niceTicks } from '@/lab/math/numeric'

/**
 * 通用实验绘图层：只消费 LabOutput 里的纯数据（坐标 + 角色 + 文本），
 * 不感知任何具体实验，因此全部实验共用同一份实现。
 * SVG 内不能直接嵌 KaTeX，标签统一降级为 Unicode 数学文本。
 * 视野在预置窗口内缩放平移：倍率夹在 [1, 12]，初始主图保留更大的观察范围，窗口始终落在预置框里。
 */

const ROLE_COLOR: Record<PlotRole, string> = {
  function: 'rgb(var(--c-brand))',
  derivative: 'rgb(var(--c-accent))',
  secant: 'rgb(var(--c-warning))',
  tangent: 'rgb(var(--c-danger))',
  approx: 'rgb(var(--c-success))',
  reference: 'rgb(var(--c-ink-mute))',
  aux: 'rgb(var(--c-ink-faint))',
  field: 'rgb(var(--c-line-strong))',
  contour: 'rgb(var(--c-accent))',
  gradient: 'rgb(var(--c-success))',
}

const PAD = { l: 42, r: 14, t: 12, b: 26 }
const ZOOM_INIT = 2.0
const ZOOM_MIN = 1
const ZOOM_MAX = 12
const FONT = 12.5

const SUPER: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', 'n': 'ⁿ', '′': '′' }
// q / y / z 没有 Unicode 下标，退回原字母，避免出现空字形方块
const SUB: Record<string, string> = {
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
  a: 'ₐ', e: 'ₑ', h: 'ₕ', i: 'ᵢ', j: 'ⱼ', k: 'ₖ', l: 'ₗ', m: 'ₘ', n: 'ₙ', o: 'ₒ', p: 'ₚ', q: 'q', r: 'ᵣ',
  s: 'ₛ', t: 'ₜ', u: 'ᵤ', v: 'ᵥ', x: 'ₓ', y: 'y', z: 'z',
}

/** 先换符号、再折叠上下标，否则 f^{\prime} 里的 \prime 会被当成上标字母丢掉。 */
const SYMS: [RegExp, string][] = [
  [/\\prime/g, '′'],
  [/\\Delta/g, 'Δ'],
  [/\\delta/g, 'δ'],
  [/\\pi/g, 'π'],
  [/\\infty/g, '∞'],
  [/\\cdot/g, '·'],
  [/\\times/g, '×'],
  [/\\approx/g, '≈'],
  [/\\to/g, '→'],
  [/\\pm/g, '±'],
  [/\\left|\\right|\\,|\\;|\\!|\\ /g, ''],
]

/** 行内 LaTeX → Unicode 纯文本，仅用于图内标注。 */
export function plainMath(src: string): string {
  let t = src.replace(/\$/g, '')
  for (const [re, to] of SYMS) t = t.replace(re, to)
  const fold = (map: Record<string, string>) => (g: string) => [...g].map((c) => map[c] ?? c).join('')
  t = t.replace(/\^\{([^{}]*)\}/g, (_, g) => fold(SUPER)(g))
  t = t.replace(/\^([0-9n′-]+)/g, (_, g) => fold(SUPER)(g))
  t = t.replace(/_\{([^{}]*)\}/g, (_, g) => fold(SUB)(g))
  t = t.replace(/_([a-z0-9]+)/gi, (_, g) => fold(SUB)(g.toLowerCase()))
  return t.replace(/[{}]/g, '')
}

function tickLabel(v: number): string {
  if (v === 0) return '0'
  return String(Number(v.toPrecision(6)))
}

interface Px {
  px: number
  py: number
}

interface Box {
  x: number
  y: number
  w: number
  h: number
}

interface Range {
  x: [number, number]
  y: [number, number]
}

interface Win extends Range {
  k: number
}

/** 折线按缺失点断开；相邻点纵向跳变远高于一屏（渐近线）时也断开。 */
function pathOf(pts: (Px | null)[], jump: number): string {
  let d = ''
  let prev: Px | null = null
  for (const p of pts) {
    if (!p) {
      prev = null
      continue
    }
    d += !prev || Math.abs(p.py - prev.py) > jump ? `M${p.px.toFixed(1)} ${p.py.toFixed(1)}` : `L${p.px.toFixed(1)} ${p.py.toFixed(1)}`
    prev = p
  }
  return d
}

/** 以 (cx, cy) 为中心、按倍率取窗口，并整体收进预置框内 */
function slide(cx: number, cy: number, k: number, fit: Range): Range {
  const edge = (c: number, span: number, [lo, hi]: [number, number]): [number, number] => {
    if (span >= hi - lo) return [lo, hi]
    let a = c - span / 2
    let b = c + span / 2
    if (a < lo) {
      a = lo
      b = lo + span
    }
    if (b > hi) {
      b = hi
      a = hi - span
    }
    return [a, b]
  }
  return { x: edge(cx, (fit.x[1] - fit.x[0]) / k, fit.x), y: edge(cy, (fit.y[1] - fit.y[0]) / k, fit.y) }
}

function initialWin(view: PlotView): Win {
  const fit: Range = { x: view.x, y: view.y }
  const k = view.focus ? ZOOM_INIT : ZOOM_MIN
  const cx = view.focus ? view.focus[0] : (fit.x[0] + fit.x[1]) / 2
  const cy = view.focus ? view.focus[1] : (fit.y[0] + fit.y[1]) / 2
  return { k, ...slide(cx, cy, k, fit) }
}

/** 以数据点 (ax, ay) 为锚缩放：该点在屏上位置保持不变 */
function zoomAt(win: Win, fit: Range, ax: number, ay: number, factor: number): Win {
  const k = clampNum(win.k * factor, ZOOM_MIN, ZOOM_MAX)
  const ux = (ax - win.x[0]) / (win.x[1] - win.x[0])
  const uy = (win.y[1] - ay) / (win.y[1] - win.y[0])
  const cx = ax + (0.5 - ux) * ((fit.x[1] - fit.x[0]) / k)
  const cy = ay + (0.5 - uy) * ((fit.y[1] - fit.y[0]) / k)
  return { k, ...slide(cx, cy, k, fit) }
}

/** 中日韩与全角符号排满一格，其余按半角估宽，否则避让盒比实际文字窄，标注仍会互压 */
function textWidth(t: string): number {
  let w = 0
  for (const ch of t) w += (ch.codePointAt(0) ?? 0) >= 0x2e80 ? FONT : 6.9
  return w + 2
}

interface Props {
  view: PlotView
  /** 场景标识（实验室+预设+图序），换场景才回到初始倍率；同场景内拖滑杆保留用户视野 */
  scene?: string
  /** 手柄拖拽回传的参数补丁 */
  onParams?: (patch: Record<string, number>) => void
  /** 绘图区高度（CSS 像素） */
  height?: number
}

export function PlotCanvas({ view, scene, onParams, height = 300 }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const [width, setWidth] = useState(640)
  const [dragId, setDragId] = useState<string | null>(null)
  const fitKey = `${scene ?? ''}|${view.x[0]}|${view.x[1]}|${view.y[0]}|${view.y[1]}`
  const [win, setWin] = useState<{ key: string } & Win>(() => ({ key: fitKey, ...initialWin(view) }))
  const ptrs = useRef(new Map<number, Px>())
  const panBase = useRef<{ p: Px; win: Win } | null>(null)
  const pinchBase = useRef<{ dist: number; win: Win } | null>(null)

  // 换函数或换预置窗口时视野回到初始倍率（渲染期纠正，避免闪一下旧视野）
  if (win.key !== fitKey) setWin({ key: fitKey, ...initialWin(view) })

  const fit: Range = { x: view.x, y: view.y }
  const [xMin, xMax] = win.x
  const [yMin, yMax] = win.y
  const plotW = Math.max(width - PAD.l - PAD.r, 40)
  const plotH = Math.max(height - PAD.t - PAD.b, 40)

  const toPx = useCallback(
    (x: number, y: number): Px => ({
      px: PAD.l + ((x - xMin) / (xMax - xMin)) * plotW,
      py: PAD.t + ((yMax - y) / (yMax - yMin)) * plotH,
    }),
    [xMin, xMax, yMin, yMax, plotW, plotH],
  )
  const toData = useCallback(
    (px: number, py: number) => ({
      x: xMin + ((px - PAD.l) / plotW) * (xMax - xMin),
      y: yMax - ((py - PAD.t) / plotH) * (yMax - yMin),
    }),
    [xMin, xMax, yMin, yMax, plotW, plotH],
  )
  /** 屏幕坐标换算到某个给定窗口的数据坐标（双指缩放要用缩放前的窗口） */
  const toDataIn = (w: Win, px: number, py: number) => ({
    x: w.x[0] + ((px - PAD.l) / plotW) * (w.x[1] - w.x[0]),
    y: w.y[1] - ((py - PAD.t) / plotH) * (w.y[1] - w.y[0]),
  })

  const local = (e: { clientX: number; clientY: number }): Px => {
    const box = svgRef.current?.getBoundingClientRect()
    return { px: e.clientX - (box?.left ?? 0), py: e.clientY - (box?.top ?? 0) }
  }

  const xTicks = useMemo(() => niceTicks(xMin, xMax, width < 420 ? 5 : 8), [xMin, xMax, width])
  const yTicks = useMemo(() => niceTicks(yMin, yMax, 5), [yMin, yMax])
  // 邻域放大后窗口可以只有千分之几宽，刻度数值随之变成四位小数；隔得太密的标签只保留放得下的那些，网格线照旧
  const xLabeled = useMemo(() => {
    const keep = new Set<number>()
    let lastPx = -Infinity
    for (const t of xTicks) {
      const { px } = toPx(t, 0)
      if (px - lastPx >= textWidth(tickLabel(t)) + 10) {
        keep.add(t)
        lastPx = px
      }
    }
    return keep
  }, [xTicks, toPx])
  const clipId = useMemo(() => `csplot-${Math.random().toString(36).slice(2, 8)}`, [])

  const curves = useMemo(
    () =>
      view.series.map((s) => {
        const points = s.sample ? s.sample(xMin, xMax, Math.max(400, Math.round(plotW * 4))) : s.points
        const pts = points.map((p) => {
          if (!Number.isFinite(p.x) || !Number.isFinite(p.y)) return null
          const point = toPx(p.x, p.y)
          // 极端离屏点会变成科学计数法坐标，导致整条 SVG 路径失效；它们本就在裁剪区外。
          return Number.isFinite(point.px) && Number.isFinite(point.py) && Math.abs(point.px) < 1e6 && Math.abs(point.py) < 1e6 ? point : null
        })
        const inRange = points.filter((p) => Number.isFinite(p.y) && p.x >= xMin && p.x <= xMax)
        const tail = inRange[Math.floor(inRange.length * 0.8)]
        return { ...s, d: pathOf(pts, plotH * 3), legendAt: tail && s.label ? toPx(tail.x, tail.y) : null }
      }),
    [view.series, toPx, xMin, xMax, plotH, plotW],
  )

  /**
   * 标注避让：按 右上 → 右下 → 左上 → 左下 → 右 → 左 → 远上 → 远下 → 正上 → 正下 依次试位，
   * 取（出框惩罚 + 与已放标签的重叠面积）最小者，全部冲突时仍保留最不挡的一处。
   */
  const labels = useMemo(() => {
    const frame: Box = { x: PAD.l + 2, y: PAD.t + 2, w: plotW - 4, h: plotH - 4 }
    const taken: Box[] = []
    const out: { key: string; text: string; color: string; box: Box }[] = []
    const overlap = (a: Box, b: Box) =>
      Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y))
    const candidates = (ax: number, ay: number, w: number, h: number): Box[] => {
      const v = h + 4
      const hz = w + 8
      return [
        { x: ax + 7, y: ay - h - 6, w, h },
        { x: ax + 7, y: ay + 8, w, h },
        { x: ax - w - 5, y: ay - h - 6, w, h },
        { x: ax - w - 5, y: ay + 8, w, h },
        { x: ax + 9, y: ay - h / 2, w, h },
        { x: ax - w - 7, y: ay - h / 2, w, h },
        { x: ax + 7, y: ay - h * 2 - 13, w, h },
        { x: ax + 7, y: ay + h + 15, w, h },
        { x: ax - w / 2 + 4, y: ay - h - 13, w, h },
        { x: ax - w / 2 + 4, y: ay + h + 11, w, h },
        // 近旁被占满时再向外推一二格：贴边图例（曲线末端的 Tₙ）最常和中心点标注挤在同一带
        { x: ax + 7, y: ay - h - 6 - v, w, h },
        { x: ax + 7, y: ay + 8 + v, w, h },
        { x: ax - w - 5, y: ay - h - 6 - v, w, h },
        { x: ax - w - 5, y: ay + 8 + v, w, h },
        { x: ax + 9 + hz, y: ay - h / 2, w, h },
        { x: ax - w - 7 - hz, y: ay - h / 2, w, h },
        { x: ax + 7, y: ay - h - 6 - 2 * v, w, h },
        { x: ax + 7, y: ay + 8 + 2 * v, w, h },
      ]
    }
    const place = (key: string, raw: string, color: string, ax: number, ay: number) => {
      const text = plainMath(raw)
      if (!text) return
      const w = textWidth(text)
      const h = FONT + 2
      taken.push({ x: ax - 5, y: ay - 5, w: 10, h: 10 })
      let best: Box | null = null
      let bestCost = Infinity
      for (const c of candidates(ax, ay, w, h)) {
        let cost = Math.max(0, frame.x - c.x) + Math.max(0, c.x + c.w - (frame.x + frame.w))
        cost += Math.max(0, frame.y - c.y) + Math.max(0, c.y + c.h - (frame.y + frame.h))
        for (const o of taken) cost += overlap(c, o) * 3
        if (cost < bestCost) {
          best = c
          bestCost = cost
        }
        if (cost === 0) break
      }
      if (!best) return
      out.push({ key, text, color, box: best })
      taken.push(best)
    }
    for (const m of view.markers ?? []) {
      if (!m.label) continue
      const { px, py } = toPx(m.x, m.y)
      if (!Number.isFinite(px) || !Number.isFinite(py)) continue
      if (px < frame.x - 8 || px > frame.x + frame.w + 8 || py < frame.y - 8 || py > frame.y + frame.h + 8) continue
      place(`mk${m.x}-${m.label}`, m.label, ROLE_COLOR[m.role], px, py)
    }
    for (const s of curves) {
      if (!s.legendAt || !s.label) continue
      const { px, py } = s.legendAt
      // 曲线跑出视野时不再摆放图例，否则标签会落在裁剪区外白白占用避让名额
      if (py < frame.y - 10 || py > frame.y + frame.h + 10) continue
      place(`lg${s.label}`, s.label, ROLE_COLOR[s.role], clampNum(px, frame.x + 6, frame.x + frame.w - 10), py)
    }
    return out
  }, [view.markers, curves, toPx, plotW, plotH])

  const setWindow = (next: Win) => setWin({ key: fitKey, ...next })

  const startDrag = (id: string) => (e: ReactPointerEvent) => {
    if (!view.onDrag || !onParams) return
    e.preventDefault()
    e.stopPropagation()
    try {
      svgRef.current?.setPointerCapture(e.pointerId)
    } catch {
      /* 合成事件或部分浏览器不支持捕获：不影响后续 move 监听 */
    }
    ptrs.current.clear()
    panBase.current = null
    pinchBase.current = null
    setDragId(id)
  }

  const startPan = (e: ReactPointerEvent) => {
    if (dragId) return
    const p = local(e)
    ptrs.current.set(e.pointerId, p)
    try {
      svgRef.current?.setPointerCapture(e.pointerId)
    } catch {
      /* 同上 */
    }
    const all = [...ptrs.current.values()]
    if (all.length >= 2) {
      pinchBase.current = { dist: Math.hypot(all[0].px - all[1].px, all[0].py - all[1].py) || 1, win }
      panBase.current = null
    } else {
      panBase.current = { p, win }
    }
  }

  const moveDrag = (e: ReactPointerEvent) => {
    if (dragId) {
      const handle = view.handles?.find((h) => h.id === dragId)
      if (!handle || !view.onDrag || !onParams || !svgRef.current) return
      const p = local(e)
      const at = toData(p.px, p.py)
      // 夹在当前视野内：拖到视野外手柄就看不见了，缩得越细可拖范围越小
      const x = handle.lock === 'y' ? handle.x : clampNum(at.x, win.x[0], win.x[1])
      const y = handle.lock === 'x' ? handle.y : clampNum(at.y, win.y[0], win.y[1])
      onParams(view.onDrag(handle.id, x, y))
      return
    }
    if (!ptrs.current.has(e.pointerId)) return
    const p = local(e)
    ptrs.current.set(e.pointerId, p)
    const all = [...ptrs.current.values()]
    const pinch = pinchBase.current
    if (all.length >= 2 && pinch) {
      const dist = Math.hypot(all[0].px - all[1].px, all[0].py - all[1].py) || 1
      const base = pinch.win
      const mid = toDataIn(base, (all[0].px + all[1].px) / 2, (all[0].py + all[1].py) / 2)
      setWindow(zoomAt(base, fit, mid.x, mid.y, dist / pinch.dist))
      return
    }
    const anchor = panBase.current
    if (!anchor) return
    const spanX = anchor.win.x[1] - anchor.win.x[0]
    const spanY = anchor.win.y[1] - anchor.win.y[0]
    const cx = (anchor.win.x[0] + anchor.win.x[1]) / 2 - ((p.px - anchor.p.px) / plotW) * spanX
    const cy = (anchor.win.y[0] + anchor.win.y[1]) / 2 + ((p.py - anchor.p.py) / plotH) * spanY
    setWindow({ k: anchor.win.k, ...slide(cx, cy, anchor.win.k, fit) })
  }

  const endDrag = (e: ReactPointerEvent) => {
    ptrs.current.delete(e.pointerId)
    if (ptrs.current.size < 2) pinchBase.current = null
    if (ptrs.current.size === 0) panBase.current = null
    if (!dragId) return
    try {
      svgRef.current?.releasePointerCapture?.(e.pointerId)
    } catch {
      /* 未捕获成功时忽略 */
    }
    setDragId(null)
  }

  // React 的 onWheel 是被动监听，无法阻止页面滚动，这里挂原生非被动监听
  const wheelRef = useRef<(e: WheelEvent) => void>(() => {})
  wheelRef.current = (e: WheelEvent) => {
    const box = svgRef.current?.getBoundingClientRect()
    const px = e.clientX - (box?.left ?? 0)
    const py = e.clientY - (box?.top ?? 0)
    if (px < PAD.l || px > PAD.l + plotW || py < PAD.t || py > PAD.t + plotH) return
    e.preventDefault()
    const at = toData(px, py)
    setWindow(zoomAt(win, fit, at.x, at.y, Math.exp(-e.deltaY * 0.0016)))
  }
  useEffect(() => {
    const el = svgRef.current
    if (!el) return
    const handler = (e: WheelEvent) => wheelRef.current(e)
    el.addEventListener('wheel', handler, { passive: false })
    return () => el.removeEventListener('wheel', handler)
  }, [])

  // 绘图宽度跟随容器：几何全部按像素计算，不测量就只能固定 640，宽屏下图像会明显偏小
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const measure = () => setWidth(Math.max(160, Math.round(el.clientWidth)))
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // 连点时 React 会合并更新，必须基于 prev 累加，否则倍率会卡在一步
  const zoomStep = (factor: number) =>
    setWin((prev) => ({ key: fitKey, ...zoomAt(prev, fit, (prev.x[0] + prev.x[1]) / 2, (prev.y[0] + prev.y[1]) / 2, factor) }))

  const axisYpx = yMin <= 0 && yMax >= 0 ? toPx(0, 0).py : null
  const axisXpx = xMin <= 0 && xMax >= 0 ? toPx(0, 0).px : null
  const zoomed = win.k > ZOOM_MIN + 1e-9

  return (
    <div ref={wrapRef} className="relative w-full overflow-hidden">
      <svg
        ref={svgRef}
        width={width}
        height={height}
        role="img"
        aria-label={plainMath(view.title ?? '') || '函数图像'}
        onPointerDown={startPan}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        style={{ touchAction: 'pan-y' }}
        className="block select-none"
      >
        <defs>
          <clipPath id={clipId}>
            <rect x={PAD.l} y={PAD.t} width={plotW} height={plotH} />
          </clipPath>
        </defs>

        <rect x={PAD.l} y={PAD.t} width={plotW} height={plotH} fill="rgb(var(--c-paper-raised))" stroke="rgb(var(--c-line))" />

        {xTicks.map((t) => {
          const { px } = toPx(t, 0)
          return (
            <g key={`xt${t}`}>
              <line x1={px} y1={PAD.t} x2={px} y2={PAD.t + plotH} stroke="rgb(var(--c-paper-sunken))" />
              {xLabeled.has(t) && (
                <text x={px} y={PAD.t + plotH + 16} textAnchor="middle" fontSize={12} fill="rgb(var(--c-ink-mute))">
                  {tickLabel(t)}
                </text>
              )}
            </g>
          )
        })}
        {yTicks.map((t) => {
          const { py } = toPx(0, t)
          // 网格线与底边重合时（如误差图以 0 为下限）刻度文字会掉进横轴标签那一行，向上收进图内
          const ly = Math.min(py + 4, PAD.t + plotH - 4)
          return (
            <g key={`yt${t}`}>
              <line x1={PAD.l} y1={py} x2={PAD.l + plotW} y2={py} stroke="rgb(var(--c-paper-sunken))" />
              <text x={PAD.l - 6} y={ly} textAnchor="end" fontSize={12} fill="rgb(var(--c-ink-mute))">
                {tickLabel(t)}
              </text>
            </g>
          )
        })}
        {axisYpx !== null && <line x1={PAD.l} y1={axisYpx} x2={PAD.l + plotW} y2={axisYpx} stroke="rgb(var(--c-line-strong))" />}
        {axisXpx !== null && <line x1={axisXpx} y1={PAD.t} x2={axisXpx} y2={PAD.t + plotH} stroke="rgb(var(--c-line-strong))" />}

        <g clipPath={`url(#${clipId})`}>
          {view.rects?.map((r, i) => {
            const a = toPx(r.x0, r.y0)
            const b = toPx(r.x1, r.y1)
            if (!Number.isFinite(a.px + a.py + b.px + b.py)) return null
            const color = r.tone === 'positive' ? 'rgb(var(--c-success))' : 'rgb(var(--c-danger))'
            return (
              <rect
                key={`rc${i}`}
                x={Math.min(a.px, b.px)}
                y={Math.min(a.py, b.py)}
                width={Math.max(Math.abs(b.px - a.px) - 0.6, 0.5)}
                height={Math.max(Math.abs(b.py - a.py), 0.5)}
                fill={color}
                fillOpacity={0.22}
                stroke={color}
                strokeOpacity={0.55}
              />
            )
          })}
          {view.guides?.map((g, i) => {
            const color = ROLE_COLOR[g.role]
            if (g.axis === 'x') {
              const { px } = toPx(g.at, 0)
              if (!Number.isFinite(px)) return null
              return <line key={`gd${i}`} x1={px} y1={PAD.t} x2={px} y2={PAD.t + plotH} stroke={color} strokeWidth={1.2} strokeDasharray="4 3" />
            }
            const { py } = toPx(0, g.at)
            if (!Number.isFinite(py)) return null
            return <line key={`gd${i}`} x1={PAD.l} y1={py} x2={PAD.l + plotW} y2={py} stroke={color} strokeWidth={1.2} strokeDasharray="4 3" />
          })}
          {view.segments?.map((s, i) => {
            const a = toPx(s.x0, s.y0)
            const b = toPx(s.x1, s.y1)
            if (!Number.isFinite(a.px + a.py + b.px + b.py)) return null
            const color = ROLE_COLOR[s.role]
            const angle = Math.atan2(b.py - a.py, b.px - a.px)
            const size = 5.5
            const wing = 0.48
            const arrow = s.arrow
              ? `M${b.px} ${b.py} L${b.px - size * Math.cos(angle - wing)} ${b.py - size * Math.sin(angle - wing)} L${b.px - size * Math.cos(angle + wing)} ${b.py - size * Math.sin(angle + wing)} Z`
              : ''
            return (
              <g key={`sg${i}`} opacity={s.faded ? 0.55 : 1}>
                <line
                  x1={a.px}
                  y1={a.py}
                  x2={b.px}
                  y2={b.py}
                  stroke={color}
                  strokeWidth={s.width ?? 2}
                  strokeDasharray={s.dashed ? '6 4' : undefined}
                />
                {s.arrow && <path d={arrow} fill={color} />}
              </g>
            )
          })}
          {curves.map((s, i) => (
            <path
              key={`cv${i}`}
              d={s.d}
              fill="none"
              stroke={ROLE_COLOR[s.role]}
              strokeWidth={s.role === 'function' ? 2.4 : 2}
              strokeDasharray={s.dashed ? '6 4' : undefined}
              opacity={s.faded ? 0.55 : 1}
              strokeLinejoin="round"
            />
          ))}
          {view.markers?.map((m, i) => {
            const { px, py } = toPx(m.x, m.y)
            if (!Number.isFinite(px) || !Number.isFinite(py)) return null
            const color = ROLE_COLOR[m.role]
            return <circle key={`mk${i}`} cx={px} cy={py} r={4.5} fill={m.hollow ? 'rgb(var(--c-paper-raised))' : color} stroke={color} strokeWidth={2} />
          })}
          {labels.map((l) => (
            <text
              key={l.key}
              x={l.box.x + 1}
              y={l.box.y + 10.5}
              fontSize={FONT}
              fill={l.color}
              fontWeight={600}
              stroke="rgb(var(--c-paper-raised))"
              strokeWidth={3}
              paintOrder="stroke"
            >
              {l.text}
            </text>
          ))}
        </g>

        {view.handles?.map((h) => {
          const { px, py } = toPx(h.x, h.y)
          if (!Number.isFinite(px)) return null
          // 函数在该点发散/无定义时，把手贴到上下边框，仍可横向拖动
          const cy = Number.isFinite(py) ? py : h.y > 0 ? PAD.t + 10 : PAD.t + plotH - 10
          const color = ROLE_COLOR[h.role]
          const active = dragId === h.id
          return (
            <g key={h.id} onPointerDown={startDrag(h.id)} style={{ cursor: active ? 'grabbing' : 'grab' }}>
              <circle cx={px} cy={cy} r={16} fill="transparent" />
              <circle cx={px} cy={cy} r={active ? 9 : 7} fill={color} fillOpacity={0.18} stroke={color} strokeWidth={2} />
              <circle cx={px} cy={cy} r={2.6} fill={color} />
            </g>
          )
        })}
      </svg>

      <div className="absolute right-1.5 top-1.5 flex items-center gap-1">
        <span className="rounded border border-line bg-paper-raised px-1.5 py-0.5 text-[11px] tabular-nums text-ink-mute">{win.k.toFixed(1)}×</span>
        <ToolButton label="缩小" onClick={() => zoomStep(1 / 1.5)}>
          −
        </ToolButton>
        <ToolButton label="放大" onClick={() => zoomStep(1.5)}>
          +
        </ToolButton>
        {zoomed && (
          <ToolButton label="回到整图" onClick={() => setWindow(initialWin({ ...view, focus: undefined }))}>
            ⟳
          </ToolButton>
        )}
      </div>

      {view.handles?.some((h) => h.label) && (
        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 px-1 text-[13px] text-ink-mute">
          {view.handles.filter((h) => h.label).map((h) => (
            <span key={h.id} className="inline-flex items-center gap-1.5">
              <i className="inline-block h-2.5 w-2.5 rounded-full border-2" style={{ borderColor: ROLE_COLOR[h.role] }} />
              {plainMath(h.label!)}
              <span className="text-ink-faint">可拖动</span>
            </span>
          ))}
        </div>
      )}
      <div className="mt-1 px-1 text-[12px] leading-relaxed text-ink-faint">图区滚轮/双指缩放、空白处拖动平移，倍率限 {ZOOM_MIN}–{ZOOM_MAX}×，⟳ 回到整图</div>
    </div>
  )
}

function ToolButton({ label, onClick, children }: { label: string; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={onClick}
      className="cs-focus h-6 w-6 rounded border border-line bg-paper-raised text-[13px] leading-none text-ink-soft hover:border-line-strong hover:text-ink"
    >
      {children}
    </button>
  )
}
