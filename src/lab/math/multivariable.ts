export type Mat2 = [[number, number], [number, number]]

export type CriticalKind = 'min' | 'max' | 'saddle' | 'degenerate'

export interface CriticalPoint {
  x: number
  y: number
  kind: CriticalKind
}

export interface ScalarField2D {
  id: string
  f: (x: number, y: number) => number
  gradient: (x: number, y: number) => [number, number]
  hessian: (x: number, y: number) => Mat2
  criticalPoints: CriticalPoint[]
}

export interface Segment2D {
  x0: number
  y0: number
  x1: number
  y1: number
}

const finite = (v: number): boolean => Number.isFinite(v)

export function classifyCriticalPoint(hessian: Mat2): CriticalKind {
  const [[a, b], [c, d]] = hessian
  const det = a * d - b * c
  if (Math.abs(det) < 1e-9) return 'degenerate'
  if (det < 0) return 'saddle'
  return a > 0 ? 'min' : 'max'
}

export function directionalDerivative(field: ScalarField2D, x: number, y: number, theta: number): number {
  const [fx, fy] = field.gradient(x, y)
  return fx * Math.cos(theta) + fy * Math.sin(theta)
}

export function finiteDifferenceDirectional(field: ScalarField2D, x: number, y: number, theta: number, h = 1e-4): number {
  const ux = Math.cos(theta)
  const uy = Math.sin(theta)
  return (field.f(x + h * ux, y + h * uy) - field.f(x - h * ux, y - h * uy)) / (2 * h)
}

export function gradientFieldSegments(field: ScalarField2D, xRange: [number, number], yRange: [number, number], count = 11): Segment2D[] {
  const segments: Segment2D[] = []
  const dx = (xRange[1] - xRange[0]) / (count - 1)
  const dy = (yRange[1] - yRange[0]) / (count - 1)
  const length = Math.min(dx, dy) * 0.3
  for (let i = 0; i < count; i++) {
    for (let j = 0; j < count; j++) {
      const x = xRange[0] + i * dx
      const y = yRange[0] + j * dy
      const [gx, gy] = field.gradient(x, y)
      const norm = Math.hypot(gx, gy)
      if (!finite(norm) || norm < 1e-9) continue
      const ux = (gx / norm) * length
      const uy = (gy / norm) * length
      segments.push({ x0: x - ux, y0: y - uy, x1: x + ux, y1: y + uy })
    }
  }
  return segments
}

/** Marching squares：把标量场的水平集切成短线段，渲染层无需感知等值线算法。 */
export function contourSegments(
  field: ScalarField2D,
  xRange: [number, number],
  yRange: [number, number],
  levels?: number[],
  grid = 52,
): Segment2D[] {
  const values: number[][] = []
  const flat: number[] = []
  for (let j = 0; j <= grid; j++) {
    const row: number[] = []
    const y = yRange[0] + ((yRange[1] - yRange[0]) * j) / grid
    for (let i = 0; i <= grid; i++) {
      const x = xRange[0] + ((xRange[1] - xRange[0]) * i) / grid
      const value = field.f(x, y)
      row.push(value)
      if (finite(value)) flat.push(value)
    }
    values.push(row)
  }
  if (flat.length < 4) return []
  flat.sort((a, b) => a - b)
  let contourLevels = levels
  if (!contourLevels?.length) {
    const lo = flat[Math.floor(flat.length * 0.06)]
    const hi = flat[Math.floor(flat.length * 0.94)]
    if (!finite(lo) || !finite(hi) || hi - lo < 1e-10) return []
    contourLevels = Array.from({ length: 9 }, (_, i) => lo + ((hi - lo) * (i + 1)) / 10)
  }

  const segments: Segment2D[] = []
  const dx = (xRange[1] - xRange[0]) / grid
  const dy = (yRange[1] - yRange[0]) / grid
  for (const level of contourLevels) {
    for (let j = 0; j < grid; j++) {
      for (let i = 0; i < grid; i++) {
        const x0 = xRange[0] + i * dx
        const x1 = x0 + dx
        const y0 = yRange[0] + j * dy
        const y1 = y0 + dy
        const v0 = values[j][i]
        const v1 = values[j][i + 1]
        const v2 = values[j + 1][i + 1]
        const v3 = values[j + 1][i]
        if (![v0, v1, v2, v3].every(finite)) continue
        const edgePoints: { x: number; y: number }[] = []
        const cross = (a: number, b: number) => (a < level && b >= level) || (a >= level && b < level)
        if (cross(v0, v1)) {
          const t = (level - v0) / (v1 - v0)
          edgePoints.push({ x: x0 + t * dx, y: y0 })
        }
        if (cross(v1, v2)) {
          const t = (level - v1) / (v2 - v1)
          edgePoints.push({ x: x1, y: y0 + t * dy })
        }
        if (cross(v2, v3)) {
          const t = (level - v2) / (v3 - v2)
          edgePoints.push({ x: x1 - t * dx, y: y1 })
        }
        if (cross(v3, v0)) {
          const t = (level - v3) / (v0 - v3)
          edgePoints.push({ x: x0, y: y1 - t * dy })
        }
        if (edgePoints.length === 2) {
          segments.push({ x0: edgePoints[0].x, y0: edgePoints[0].y, x1: edgePoints[1].x, y1: edgePoints[1].y })
        } else if (edgePoints.length === 4) {
          segments.push({ x0: edgePoints[0].x, y0: edgePoints[0].y, x1: edgePoints[1].x, y1: edgePoints[1].y })
          segments.push({ x0: edgePoints[2].x, y0: edgePoints[2].y, x1: edgePoints[3].x, y1: edgePoints[3].y })
        }
      }
    }
  }
  return segments
}
