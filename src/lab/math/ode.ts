export interface Vec2 {
  x: number
  y: number
}

export type OdeDimension = 1 | 2
export type IntegrationDirection = 'both' | 'forward' | 'backward'

export interface OdeSystem {
  dimension: OdeDimension
  f: (x: number, y: number) => number
  g?: (x: number, y: number) => number
  exact?: (initial: Vec2, elapsed: number) => Vec2
  autonomous?: boolean
}

export interface IntegrationPoint extends Vec2 {
  elapsed: number
}

export interface IntegrationResult {
  points: IntegrationPoint[]
  forward: IntegrationPoint[]
  backward: IntegrationPoint[]
  final: Vec2
  maxError: number
  forwardReachedEnd: boolean
  backwardReachedEnd: boolean
}

export type EquilibriumKind =
  | 'stable'
  | 'unstable'
  | 'saddle'
  | 'center'
  | 'stable-spiral'
  | 'unstable-spiral'
  | 'degenerate'

export interface Equilibrium extends Vec2 {
  kind: EquilibriumKind
}

const finite = (v: number): boolean => Number.isFinite(v)

function derivative(system: OdeSystem, x: number, y: number): Vec2 {
  return system.dimension === 1 ? { x: 1, y: system.f(x, y) } : { x: system.f(x, y), y: system.g?.(x, y) ?? NaN }
}

function rk4Step(system: OdeSystem, state: Vec2, dt: number): Vec2 {
  const k1 = derivative(system, state.x, state.y)
  const k2 = derivative(system, state.x + (dt * k1.x) / 2, state.y + (dt * k1.y) / 2)
  const k3 = derivative(system, state.x + (dt * k2.x) / 2, state.y + (dt * k2.y) / 2)
  const k4 = derivative(system, state.x + dt * k3.x, state.y + dt * k3.y)
  return {
    x: state.x + (dt / 6) * (k1.x + 2 * k2.x + 2 * k3.x + k4.x),
    y: state.y + (dt / 6) * (k1.y + 2 * k2.y + 2 * k3.y + k4.y),
  }
}

function pointError(system: OdeSystem, initial: Vec2, point: IntegrationPoint): number {
  if (!system.exact) return NaN
  const exact = system.exact(initial, point.elapsed)
  if (!finite(exact.x) || !finite(exact.y)) return NaN
  return system.dimension === 1 ? Math.abs(point.y - exact.y) : Math.max(Math.abs(point.x - exact.x), Math.abs(point.y - exact.y))
}

export function integrateOde(
  system: OdeSystem,
  initial: Vec2,
  span: number,
  steps: number,
  direction: IntegrationDirection,
): IntegrationResult {
  const count = Math.max(1, Math.round(steps))
  const run = (sign: number): { points: IntegrationPoint[]; reachedEnd: boolean } => {
    const dt = (sign * Math.max(0, span)) / count
    let state = { ...initial }
    const points: IntegrationPoint[] = [{ ...state, elapsed: 0 }]
    for (let i = 0; i < count; i++) {
      const next = rk4Step(system, state, dt)
      if (!finite(next.x) || !finite(next.y) || Math.abs(next.x) > 1e8 || Math.abs(next.y) > 1e8) {
        return { points, reachedEnd: false }
      }
      state = next
      const elapsed = (i + 1) * dt
      if (system.exact) {
        const exact = system.exact(initial, elapsed)
        if (!finite(exact.x) || !finite(exact.y)) return { points, reachedEnd: false }
      }
      points.push({ ...state, elapsed })
    }
    return { points, reachedEnd: true }
  }

  const forwardRun = direction === 'backward' ? { points: [{ ...initial, elapsed: 0 }], reachedEnd: true } : run(1)
  const backwardRun = direction === 'forward' ? { points: [{ ...initial, elapsed: 0 }], reachedEnd: true } : run(-1)
  const forward = forwardRun.points
  const backward = backwardRun.points
  const points = [...backward.slice().reverse(), ...forward.slice(1)]
  const all = [...forward, ...backward]
  const maxError = all.reduce((max, point) => {
    const error = pointError(system, initial, point)
    return finite(error) ? Math.max(max, error) : max
  }, 0)
  return {
    points,
    forward,
    backward,
    final: forward[forward.length - 1] ?? initial,
    maxError,
    forwardReachedEnd: forwardRun.reachedEnd,
    backwardReachedEnd: backwardRun.reachedEnd,
  }
}

function bisectRoot(fn: (v: number) => number, lo: number, hi: number): number {
  let a = lo
  let b = hi
  let fa = fn(a)
  for (let i = 0; i < 70; i++) {
    const mid = (a + b) / 2
    const fm = fn(mid)
    if (Math.abs(fm) < 1e-13) return mid
    if (fa * fm <= 0) b = mid
    else {
      a = mid
      fa = fm
    }
  }
  return (a + b) / 2
}

function minimizeAbs(fn: (v: number) => number, lo: number, hi: number): number {
  let a = lo
  let b = hi
  const ratio = (Math.sqrt(5) - 1) / 2
  let c = b - ratio * (b - a)
  let d = a + ratio * (b - a)
  let fc = Math.abs(fn(c))
  let fd = Math.abs(fn(d))
  for (let i = 0; i < 80; i++) {
    if (fc < fd) {
      b = d
      d = c
      fd = fc
      c = b - ratio * (b - a)
      fc = Math.abs(fn(c))
    } else {
      a = c
      c = d
      fc = fd
      d = a + ratio * (b - a)
      fd = Math.abs(fn(d))
    }
  }
  return (a + b) / 2
}

function scalarEquilibria(system: OdeSystem, yRange: [number, number]): Equilibrium[] {
  if (!system.autonomous) return []
  const roots: number[] = []
  const samples = 800
  const step = (yRange[1] - yRange[0]) / samples
  const fn = (y: number) => system.f(0, y)
  const values = Array.from({ length: samples + 1 }, (_, i) => fn(yRange[0] + i * step))
  const addRoot = (root: number, localScale: number) => {
    if (!finite(root) || !finite(fn(root))) return
    if (Math.abs(fn(root)) > 1e-9 * Math.max(localScale, 1e-12)) return
    if (!roots.some((item) => Math.abs(item - root) < 1e-6)) roots.push(root)
  }

  if (finite(values[0])) addRoot(yRange[0], Math.max(Math.abs(values[0]), Math.abs(values[1]) || 0))
  for (let i = 1; i < samples; i++) {
    const previous = values[i - 1]
    const value = values[i]
    const next = values[i + 1]
    if (finite(previous) && finite(value) && previous * value < 0) {
      addRoot(bisectRoot(fn, yRange[0] + (i - 1) * step, yRange[0] + i * step), Math.max(Math.abs(previous), Math.abs(value)))
    }
    if (finite(previous) && finite(value) && finite(next) && Math.abs(value) <= Math.abs(previous) && Math.abs(value) <= Math.abs(next)) {
      const root = minimizeAbs(fn, yRange[0] + (i - 1) * step, yRange[0] + (i + 1) * step)
      addRoot(root, Math.max(Math.abs(previous), Math.abs(value), Math.abs(next)))
    }
  }
  if (finite(values[samples])) addRoot(yRange[1], Math.max(Math.abs(values[samples - 1]), Math.abs(values[samples])))

  return roots
    .sort((a, b) => a - b)
    .map((y) => {
      const h = 1e-5
      const slope = (fn(y + h) - fn(y - h)) / (2 * h)
      const kind: EquilibriumKind = Math.abs(slope) < 1e-7 ? 'degenerate' : slope < 0 ? 'stable' : 'unstable'
      return { x: 0, y, kind }
    })
}

function jacobian(system: OdeSystem, x: number, y: number): [number, number, number, number] {
  const h = 1e-5
  const f = system.f
  const g = system.g ?? (() => NaN)
  return [
    (f(x + h, y) - f(x - h, y)) / (2 * h),
    (f(x, y + h) - f(x, y - h)) / (2 * h),
    (g(x + h, y) - g(x - h, y)) / (2 * h),
    (g(x, y + h) - g(x, y - h)) / (2 * h),
  ]
}

function classifyEquilibrium(system: OdeSystem, x: number, y: number): EquilibriumKind {
  const [a, b, c, d] = jacobian(system, x, y)
  const trace = a + d
  const det = a * d - b * c
  if (Math.abs(det) < 1e-8) return 'degenerate'
  if (det < 0) return 'saddle'
  const disc = trace * trace - 4 * det
  if (disc < -1e-8) return trace < 0 ? 'stable-spiral' : trace > 0 ? 'unstable-spiral' : 'center'
  if (Math.abs(trace) < 1e-8) return 'center'
  return trace < 0 ? 'stable' : 'unstable'
}

function systemEquilibria(system: OdeSystem, xRange: [number, number], yRange: [number, number]): Equilibrium[] {
  const roots: Vec2[] = []
  const seedsX = 9
  const seedsY = 9
  for (let i = 0; i < seedsX; i++) {
    for (let j = 0; j < seedsY; j++) {
      let x = xRange[0] + ((i + 0.5) / seedsX) * (xRange[1] - xRange[0])
      let y = yRange[0] + ((j + 0.5) / seedsY) * (yRange[1] - yRange[0])
      for (let iteration = 0; iteration < 40; iteration++) {
        const fx = system.f(x, y)
        const fy = system.g?.(x, y) ?? NaN
        if (!finite(fx) || !finite(fy)) break
        if (Math.hypot(fx, fy) < 1e-10) {
          if (!roots.some((root) => Math.hypot(root.x - x, root.y - y) < 1e-5)) roots.push({ x, y })
          break
        }
        const [a, b, c, d] = jacobian(system, x, y)
        const det = a * d - b * c
        if (!finite(det) || Math.abs(det) < 1e-10) break
        const dx = (-d * fx + b * fy) / det
        const dy = (c * fx - a * fy) / det
        if (!finite(dx) || !finite(dy)) break
        x += dx
        y += dy
        if (Math.abs(dx) + Math.abs(dy) < 1e-11) break
      }
    }
  }
  return roots
    .filter((root) => root.x >= xRange[0] - 1e-6 && root.x <= xRange[1] + 1e-6 && root.y >= yRange[0] - 1e-6 && root.y <= yRange[1] + 1e-6)
    .map((root) => ({ ...root, kind: classifyEquilibrium(system, root.x, root.y) }))
}

export function findEquilibria(system: OdeSystem, xRange: [number, number], yRange: [number, number]): Equilibrium[] {
  return system.dimension === 1 ? scalarEquilibria(system, yRange) : systemEquilibria(system, xRange, yRange)
}
