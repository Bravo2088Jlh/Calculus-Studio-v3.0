/**
 * 泰勒系数（jet）算术：一个 Jet 是长度 order+1 的数组 c，表示
 *   f(a+h) = c[0] + c[1]h + c[2]h² + … + c[n]hⁿ
 * 即 c[k] = f^(k)(a)/k!。四则与初等函数都用幂级数递推精确计算，
 * 因此任意复合初等函数在任意中心的各阶导数都是解析值，不含差商误差。
 * 纯数值模块，不依赖 React/DOM/浏览器 API，可整体移植到小程序。
 */

export type Jet = number[]

const nan = (len: number): Jet => new Array(len).fill(NaN)

export function jetZero(order: number): Jet {
  return new Array(order + 1).fill(0)
}

export function jetConst(v: number, order: number): Jet {
  const c = jetZero(order)
  c[0] = v
  return c
}

/** 变量 x 本身在中心 a 处的展开：a + h */
export function jetX(a: number, order: number): Jet {
  const c = jetZero(order)
  c[0] = a
  if (order >= 1) c[1] = 1
  return c
}

export function jAdd(x: Jet, y: Jet): Jet {
  const n = Math.max(x.length, y.length)
  const c = new Array<number>(n)
  for (let k = 0; k < n; k++) c[k] = (x[k] ?? 0) + (y[k] ?? 0)
  return c
}

export function jSub(x: Jet, y: Jet): Jet {
  const n = Math.max(x.length, y.length)
  const c = new Array<number>(n)
  for (let k = 0; k < n; k++) c[k] = (x[k] ?? 0) - (y[k] ?? 0)
  return c
}

export function jNeg(x: Jet): Jet {
  return x.map((v) => -v)
}

export function jScale(x: Jet, s: number): Jet {
  return x.map((v) => v * s)
}

/** 柯西乘积（截断到原长度） */
export function jMul(x: Jet, y: Jet, order?: number): Jet {
  const n = order !== undefined ? order : Math.max(x.length, y.length) - 1
  const c = new Array<number>(n + 1).fill(0)
  for (let k = 0; k <= n; k++) {
    let acc = 0
    for (let i = 0; i <= k; i++) {
      const a = x[i] ?? 0
      const b = y[k - i] ?? 0
      acc += a * b
    }
    c[k] = acc
  }
  return c
}

/** 倒数级数：由 x·y = 1 递推 y，要求 x[0] ≠ 0（否则为中心处的极点，无幂级数）。 */
export function jRecip(x: Jet): Jet {
  if (!Number.isFinite(x[0]) || x[0] === 0) return nan(x.length)
  const c = new Array<number>(x.length)
  c[0] = 1 / x[0]
  for (let k = 1; k < x.length; k++) {
    let acc = 0
    for (let i = 1; i <= k; i++) acc += x[i] * c[k - i]
    c[k] = -acc / x[0]
  }
  return c
}

export function jDiv(x: Jet, y: Jet): Jet {
  return jMul(x, jRecip(y), x.length - 1)
}

/** y = exp(x)：由 y' = y·x' 递推 */
export function jExp(x: Jet, order?: number): Jet {
  const n = order !== undefined ? order : x.length - 1
  const c = new Array<number>(n + 1).fill(NaN)
  c[0] = Math.exp(x[0])
  for (let m = 0; m < n; m++) {
    let acc = 0
    for (let j = 0; j <= m; j++) acc += c[j] * (m - j + 1) * (x[m - j + 1] ?? 0)
    c[m + 1] = acc / (m + 1)
  }
  return c
}

/** y = ln(x)：由 y' = x'/x 递推，要求 x[0] > 0 */
export function jLn(x: Jet): Jet {
  const n = x.length - 1
  if (!(x[0] > 0)) return nan(x.length)
  const r = jRecip(x)
  const c = new Array<number>(n + 1)
  c[0] = Math.log(x[0])
  for (let m = 0; m < n; m++) {
    let acc = 0
    for (let j = 0; j <= m; j++) acc += (j + 1) * (x[j + 1] ?? 0) * r[m - j]
    c[m + 1] = acc / (m + 1)
  }
  return c
}

/** y = sin(x), z = cos(x) 联立递推：y' = z·x'，z' = −y·x' */
export function jSinCos(x: Jet): [Jet, Jet] {
  const n = x.length - 1
  const s = new Array<number>(n + 1)
  const c = new Array<number>(n + 1)
  s[0] = Math.sin(x[0])
  c[0] = Math.cos(x[0])
  for (let m = 0; m < n; m++) {
    let as = 0
    let ac = 0
    for (let j = 0; j <= m; j++) {
      const du = (j + 1) * (x[j + 1] ?? 0)
      as += c[m - j] * du
      ac -= s[m - j] * du
    }
    s[m + 1] = as / (m + 1)
    c[m + 1] = ac / (m + 1)
  }
  return [s, c]
}

export function jSin(x: Jet): Jet {
  return jSinCos(x)[0]
}

export function jCos(x: Jet): Jet {
  return jSinCos(x)[1]
}

/** y = tan(x) = sin/cos */
export function jTan(x: Jet): Jet {
  const [s, c] = jSinCos(x)
  return jDiv(s, c)
}

/** y = sqrt(x)：由 y² = x 递推，要求 x[0] > 0 */
export function jSqrt(x: Jet): Jet {
  if (!(x[0] > 0)) return nan(x.length)
  const c = new Array<number>(x.length)
  c[0] = Math.sqrt(x[0])
  for (let k = 1; k < x.length; k++) {
    let acc = x[k] ?? 0
    for (let i = 1; i < k; i++) acc -= c[i] * c[k - i]
    c[k] = acc / (2 * c[0])
  }
  return c
}

/** 整数幂：二元开方乘法，可处理底数为 0（如 x² 在 a=0 处） */
export function jPowInt(x: Jet, p: number): Jet {
  if (p === 0) return jetConst(1, x.length - 1)
  if (p < 0) return jDiv(jetConst(1, x.length - 1), jPowInt(x, -p))
  let result: Jet | null = null
  let base = x.slice()
  let e = p
  while (e > 0) {
    if (e & 1) result = result ? jMul(result, base) : base.slice()
    base = jMul(base, base)
    e >>= 1
  }
  return result ?? jetConst(1, x.length - 1)
}

/** 实数幂：x[0]>0 时走 exp(p·ln x)，整数指数走精确多项式幂 */
export function jPow(x: Jet, p: number): Jet {
  if (Number.isInteger(p)) return jPowInt(x, p)
  if (x[0] > 0) return jExp(jScale(jLn(x), p), x.length - 1)
  return nan(x.length)
}

/** 逐项求导：d(c)[k] = (k+1)·c[k+1]，长度不变（末位补 0） */
export function jDiff(x: Jet): Jet {
  const c = new Array<number>(x.length)
  for (let k = 0; k < x.length - 1; k++) c[k] = (k + 1) * x[k + 1]
  c[x.length - 1] = 0
  return c
}

/** 由 y'=dy 与 y(0)=y0 积分出 y（幂级数逐次积分，用于反三角这类隐式递推） */
export function jIntegrate(dy: Jet, y0: number): Jet {
  const c = new Array<number>(dy.length)
  c[0] = y0
  for (let k = 1; k < dy.length; k++) c[k] = dy[k - 1] / k
  return c
}

const oneJet = (x: Jet): Jet => jetConst(1, x.length - 1)

/** y = atan(x)：由 (1+u²)·y' = u' 递推 */
export function jAtan(x: Jet): Jet {
  if (!Number.isFinite(x[0])) return nan(x.length)
  const dy = jDiv(jDiff(x), jAdd(oneJet(x), jMul(x, x)))
  return jIntegrate(dy, Math.atan(x[0]))
}

/** y = asin(x) / acos(x)：由 (1−u²)·y'² = u'² 的线性形式 y' = ±u'/√(1−u²) 递推 */
export function jAsin(x: Jet): Jet {
  if (!(Math.abs(x[0]) < 1)) return nan(x.length)
  const root = jSqrt(jSub(oneJet(x), jMul(x, x)))
  return jIntegrate(jDiv(jDiff(x), root), Math.asin(x[0]))
}

export function jAcos(x: Jet): Jet {
  if (!(Math.abs(x[0]) < 1)) return nan(x.length)
  const root = jSqrt(jSub(oneJet(x), jMul(x, x)))
  return jIntegrate(jNeg(jDiv(jDiff(x), root)), Math.acos(x[0]))
}

/** 双曲：直接用 e^u 与其倒数组合，e^u 永不为 0，故递推总成立 */
export function jSinh(x: Jet): Jet {
  const e = jExp(x, x.length - 1)
  return jScale(jSub(e, jRecip(e)), 0.5)
}

export function jCosh(x: Jet): Jet {
  const e = jExp(x, x.length - 1)
  return jScale(jAdd(e, jRecip(e)), 0.5)
}

export function jTanh(x: Jet): Jet {
  const c = jetConst(Math.tanh(x[0]), x.length - 1)
  const dy = jMul(jSub(oneJet(x), jMul(c, c)), jDiff(x))
  return jIntegrate(dy, Math.tanh(x[0]))
}
