import { TEMPLATE_BASELINES } from './templateBaselines'

const encoder = new TextEncoder()

export function stableStringify(value: unknown): string {
  if (typeof value === 'number' && !Number.isFinite(value)) return JSON.stringify({ $number: String(value) })
  if (value === null || typeof value !== 'object') return JSON.stringify(value) ?? 'null'
  if (Array.isArray(value)) return `[${value.map(item => stableStringify(item)).join(',')}]`
  const record = value as Record<string, unknown>
  return `{${Object.keys(record).sort().filter(key => record[key] !== undefined)
    .map(key => `${JSON.stringify(key)}:${stableStringify(record[key])}`).join(',')}}`
}

export function sha256Hex(text: string): string {
  const bytes = encoder.encode(text)
  const bitLength = bytes.length * 8
  const paddedLength = Math.ceil((bytes.length + 9) / 64) * 64
  const data = new Uint8Array(paddedLength)
  data.set(bytes)
  data[bytes.length] = 0x80
  const view = new DataView(data.buffer)
  view.setUint32(paddedLength - 4, bitLength >>> 0)
  view.setUint32(paddedLength - 8, Math.floor(bitLength / 0x100000000))
  const constants = [
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2,
  ]
  const hash = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]
  const rotate = (value: number, count: number) => (value >>> count) | (value << (32 - count))
  for (let offset = 0; offset < paddedLength; offset += 64) {
    const words = Array.from({ length: 64 }, (_, index) =>
      index < 16 ? view.getUint32(offset + index * 4) : 0)
    for (let index = 16; index < 64; index++) {
      const s0 = rotate(words[index - 15], 7) ^ rotate(words[index - 15], 18) ^ (words[index - 15] >>> 3)
      const s1 = rotate(words[index - 2], 17) ^ rotate(words[index - 2], 19) ^ (words[index - 2] >>> 10)
      words[index] = (words[index - 16] + s0 + words[index - 7] + s1) >>> 0
    }
    let [a,b,c,d,e,f,g,h] = hash
    for (let index = 0; index < 64; index++) {
      const s1 = rotate(e, 6) ^ rotate(e, 11) ^ rotate(e, 25)
      const choice = (e & f) ^ (~e & g)
      const temp1 = (h + s1 + choice + constants[index] + words[index]) >>> 0
      const s0 = rotate(a, 2) ^ rotate(a, 13) ^ rotate(a, 22)
      const majority = (a & b) ^ (a & c) ^ (b & c)
      const temp2 = (s0 + majority) >>> 0
      h = g; g = f; f = e; e = (d + temp1) >>> 0
      d = c; c = b; b = a; a = (temp1 + temp2) >>> 0
    }
    hash[0] = (hash[0] + a) >>> 0; hash[1] = (hash[1] + b) >>> 0
    hash[2] = (hash[2] + c) >>> 0; hash[3] = (hash[3] + d) >>> 0
    hash[4] = (hash[4] + e) >>> 0; hash[5] = (hash[5] + f) >>> 0
    hash[6] = (hash[6] + g) >>> 0; hash[7] = (hash[7] + h) >>> 0
  }
  return hash.map(word => word.toString(16).padStart(8, '0')).join('')
}

export function createTemplateRegistry<T extends { id: string; version: number }>(templates: readonly T[]): Map<string, T> {
  const registry = new Map<string, T>()
  for (const template of templates) {
    if (!template.id || registry.has(template.id)) throw new Error(`模板 ID 冲突：${template.id || '(空)'}`)
    if (!Number.isSafeInteger(template.version) || template.version < 1) throw new Error(`模板版本无效：${template.id}`)
    registry.set(template.id, template)
  }
  return registry
}

interface BaselineTemplate {
  id: string
  version: number
  chapter: number
  topic: string
  difficulty?: string
  structure?: string
  kind?: string
  keys: readonly string[]
  domain?: Record<string, readonly number[]>
  build: (parameters: Record<string, number>) => unknown
}

function parameterGrid(template: BaselineTemplate): Record<string, number>[] {
  if (template.domain) {
    return template.keys.reduce<Record<string, number>[]>((rows, key) =>
      rows.flatMap(parameters => template.domain![key].map(value => ({ ...parameters, [key]: value }))), [{}])
  }
  const values = (key: string) => key === 'n' ? [2, 3, 4, 6] : [2, 3, 5, 7]
  return template.keys.reduce<Record<string, number>[]>((rows, key) =>
    rows.flatMap(parameters => values(key).map(value => ({ ...parameters, [key]: value }))), [{}])
}

function specContent(spec: unknown): unknown {
  if (!spec || typeof spec !== 'object') return spec
  const value = spec as Record<string, unknown>
  if (typeof value.evaluate !== 'function' || typeof value.target !== 'function') return value
  const points = Array.isArray(value.points) ? value.points : [0.17, 0.43, 0.71]
  return {
    stem: value.stem,
    options: value.options,
    explanation: value.explanation,
    reasons: value.reasons,
    constantSemantics: value.constantSemantics,
    points,
    tolerance: value.tolerance,
    samples: points.map((point) => [
      Array.from({ length: Array.isArray(value.options) ? value.options.length : 0 }, (_, index) =>
        (value.evaluate as (index: number, x: number) => number)(index, Number(point))),
      (value.target as (x: number) => number)(Number(point)),
    ]),
  }
}

export function templateBaselineHash(template: BaselineTemplate): string {
  const contents = parameterGrid(template).map(parameters => ({
    parameters,
    spec: specContent(template.build(parameters)),
  }))
  return sha256Hex(stableStringify({
    id: template.id,
    version: template.version,
    chapter: template.chapter,
    topic: template.topic,
    difficulty: template.difficulty,
    structure: template.structure,
    kind: template.kind,
    keys: template.keys,
    domain: template.domain,
    contents,
  }))
}

export function assertTemplateBaselineCoverage(templates: readonly BaselineTemplate[]): void {
  const ids = new Set(templates.map(template => template.id))
  for (const template of templates) {
    if (!TEMPLATE_BASELINES[template.id]) throw new Error(`模板缺少内容基线：${template.id}`)
  }
  for (const id of Object.keys(TEMPLATE_BASELINES)) {
    if (!ids.has(id)) throw new Error(`模板内容基线指向未注册模板：${id}`)
  }
}

export function assertTemplateBaselines(templates: readonly BaselineTemplate[]): void {
  assertTemplateBaselineCoverage(templates)
  for (const template of templates) {
    const expected = TEMPLATE_BASELINES[template.id]
    const actual = templateBaselineHash(template)
    if (actual !== expected) throw new Error(`模板内容基线不一致：${template.id}`)
  }
}
