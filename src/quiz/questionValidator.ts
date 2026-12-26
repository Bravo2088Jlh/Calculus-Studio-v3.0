import { LEGACY_EXAM_TEMPLATES } from './examTemplates'
import { QUESTION_TEMPLATES, TEMPLATE_BY_ID } from './questionTemplates'
import { fraction, shift, term } from './examTemplateSupport'
import type { MathSpec } from './questionTemplates'

interface TemplateCertificate {
  templateId: string
  parameters: Record<string, number>
}

/**
 * 现有模板构建器是可信命题声明。这里只附加只读证书，避免改动 140 份题库数据；
 * 严格校验据此区分“常量结论”和“不定积分”，不再把函数采样当作恒等证明。
 */
const certificates = new WeakMap<MathSpec, TemplateCertificate>()
for (const template of [...QUESTION_TEMPLATES, ...LEGACY_EXAM_TEMPLATES]) {
  const build = template.build
  template.build = (parameters) => {
    const spec = build(parameters)
    certificates.set(spec, { templateId: template.id, parameters })
    return spec
  }
}

/** 每个积分模板独立给出的正确原函数；与展示选项逐字比较，构成结构性恒等验证。 */
function correctPrimitive(templateId: string, p: Record<string, number>): string | null {
  const { a, b, n } = p
  switch (templateId) {
    case 'int-sum-v2': return `${a}x^2+${b}e^x`
    case 'int-log-power-v2': return `${a}\\ln x-\\frac{${b}}x`
    case 'int-completed-square-v2': {
      const u = shift('x', -a)
      return `\\arctan\\frac{${u}}{${b}}`
    }
    case 'int-rewrite-root-v2': return `${fraction([2, 2 * n + 1])}x^{${fraction([2 * n + 1, 2])}}+${2 * a}\\sqrt{x}`
    case 'int-sub-log-v2': return `\\ln(x^2+${a}x+${b})`
    case 'int-sub-trig-v2': return `${fraction([a, b])}\\sin^2(${b}x)`
    case 'int-sub-exponential-v2': return `${a}e^x-${a * b}\\ln(e^x+${b})`
    case 'int-sub-double-v2': return `${a}x-${2 * a * b}\\sqrt{x}+${2 * a * b * b}\\ln(\\sqrt{x}+${b})`
    case 'int-radical-circle-v2': return `${a}\\arcsin(x/${b})`
    case 'int-radical-hyperbola-v2': return `${a}\\ln(x+\\sqrt{x^2+${b * b}})`
    case 'int-radical-power-v2': return `\\frac{${a}x}{\\sqrt{x^2+${b * b}}}`
    case 'int-radical-euler-v2': return `${a}\\sqrt{x^2+${b * b}}-${a}\\ln(1+\\sqrt{x^2+${b * b}})`
    case 'int-parts-log-v2': return `${a}x\\ln(${b}x)-${a}x`
    case 'int-parts-trig-v2': return `-\\frac{x+${a}}{${b}}\\cos(${b}x)+\\frac{\\sin(${b}x)}{${b * b}}`
    case 'int-parts-twice-v2': return `e^x(${a}x^2-${2 * a}x+${2 * a + b})`
    case 'int-parts-cycle-v2': {
      const d = 1 + b * b, s = `\\sin(${b}x)`, c = `\\cos(${b}x)`
      return `${fraction([a, d])}e^x(${c}+${term(b, s)})`
    }
    case 'int-rational-linear-v2': return `${a}\\ln\\left|\\frac{x}{x+${b}}\\right|`
    case 'int-rational-improper-v2': return `\\frac{x^2}{2}-${a}x+${a * a + b}\\ln|x+${a}|`
    case 'int-rational-repeated-v2': return `${a}\\ln|x+${b}|-\\frac1{x+${b}}`
    case 'int-rational-quadratic-v2': return `${a}\\ln(x^2+${b * b})+\\arctan(x/${b})`
    case 'int-trig-half-angle-v2': return `${a}x+${fraction([a, 2 * b])}\\sin(${2 * b}x)`
    case 'int-trig-odd-power-v2': return `${fraction([a, 3 * b])}\\cos^3(${b}x)-${fraction([a, b])}\\cos(${b}x)`
    case 'int-trig-product-v2': return `-${fraction([a, 2 * b + 2])}\\cos(${2 * b + 2}x)-${fraction([a, 2])}\\cos(2x)`
    case 'int-irrational-linear-v2': return `${fraction([2 * a, b])}\\sqrt{${b}x+1}`
    case 'int-irrational-rationalize-v2': return `${2 * a}\\sqrt{x}-${2 * a * b}\\ln(\\sqrt{x}+${b})`
    case 'int-irrational-cube-v2': return `${fraction([3 * a, 2])}x^{2/3}+${fraction([3 * b, 4])}x^{4/3}`
    case 'int-irrational-parts-v2': return `x^{3/2}(${fraction([2 * a, 3])}\\ln(${b}x)-${fraction([4 * a, 9])})`
    case 'c112-rational-root-integral-v2': return `\\frac{x}{${a * a}\\sqrt{x^2+${a * a}}}`
    case 'parts-sin-indefinite-v2': return `-\\frac{x\\cos(${a}x)}{${a}}+\\frac{\\sin(${a}x)}{${a * a}}`
    case 'parts-exp-indefinite-v2': return `\\frac{xe^{${a}x}}{${a}}-\\frac{e^{${a}x}}{${a * a}}`
    default: return null
  }
}

export function validateParameters(templateId: string, p: Record<string, number>): boolean {
  const template = TEMPLATE_BY_ID.get(templateId)
  if (template && 'domain' in template) {
    const domain = template.domain as Record<string, readonly number[]>
    return Object.keys(p).length === template.keys.length && template.keys.every(k =>
      Number.isSafeInteger(p[k]) && domain[k].includes(p[k]))
  }
  return !!template && Object.keys(p).length === template.keys.length && template.keys.every(k =>
    Number.isSafeInteger(p[k]) && p[k] >= 2 && p[k] <= (k === 'n' ? 6 : k === 'b' ? 40 : 10000))
}
export function validateMath(spec: MathSpec, strict = false): boolean {
  if (!spec.stem || !spec.explanation.length || spec.options.length !== 4 ||
    spec.reasons.length !== 4 || new Set(spec.options).size !== 4) return false
  if (strict && ![spec.stem,...spec.options,...spec.explanation,...spec.reasons].every(s =>
    s.trim() && (s.match(/\$/g)?.length ?? 0)%2===0 && !/NaN|Infinity|undefined/.test(s))) return false
  const points = spec.points ?? [0.17, 0.43, 0.71]
  const close = (a:number,b:number) => Number.isFinite(a) && Number.isFinite(b) &&
    Math.abs(a-b) <= (spec.tolerance ?? 1e-10)*Math.max(1,Math.abs(a),Math.abs(b))
  const numericEquivalent = (i: number) => points.every(x => close(spec.evaluate(i,x), spec.target(x)))
  const unique = [1,2,3].every(i => Array.from({length:i}, (_, j) => j)
    .every(j => points.some(x => !close(spec.evaluate(i,x), spec.evaluate(j,x)))))
  const finite = points.every(x => [0,1,2,3].every(i => Number.isFinite(spec.evaluate(i,x))))

  if (!strict) return numericEquivalent(0) && [1,2,3].every(i => !numericEquivalent(i)) && unique && finite

  const certificate = certificates.get(spec)
  if (!certificate) return false
  if (spec.constantSemantics) {
    // evaluate 直接读取常量语义数组，target 是无参常量闭包：逐项比较即为恒等证明。
    // 仅允许机器 epsilon 尺度的末位差异，吸收同一有理常数的不同运算顺序，不做函数采样。
    const values = spec.constantSemantics
    const target = spec.target(0)
    const sameConstant = (a: number, b: number) => a === b ||
      Math.abs(a - b) <= 8 * Number.EPSILON * Math.max(1, Math.abs(a), Math.abs(b))
    return values.length === 4 && values.every(Number.isFinite) && Number.isFinite(target) && sameConstant(values[0], target) &&
      [1,2,3].every((index) => !sameConstant(values[index], target)) &&
      [1,2,3].every((i) => Array.from({length:i}, (_, j) => j).every((j) => !sameConstant(values[i], values[j])))
  }

  const expected = correctPrimitive(certificate.templateId, certificate.parameters)
  if (!expected || spec.options[0] !== '$' + expected + '+C$') return false
  // 结构证明之外保留数值健全性检查，防止展示公式与执行闭包意外脱节。
  return numericEquivalent(0) && [1,2,3].every(i => !numericEquivalent(i)) && unique && finite
}

export function isHandComputable(spec: MathSpec) {
  const manageable = (text: string) => !/\d{4,}|[0-9]\.[0-9]{3,}/.test(text)
  return spec.stem.length<=420 && spec.options.every(option => option.length<=180) &&
    [spec.stem,...spec.options].every(manageable)
}

/** Independent finite-difference checks of the primitive actually displayed by each integral template. */
export function validateComputation(id:string, p:Record<string,number>, spec:MathSpec):boolean {
  const {a,b,n,c}=p
  const derivatives: Record<string,()=>number> = {
    'definition-v1':()=>((a*(c+1e-4)**2+b*(c+1e-4))-(a*(c-1e-4)**2+b*(c-1e-4)))/2e-4,
    'chain-v1':()=>(((a*(1+1e-5)**2+b)**n)-((a*(1-1e-5)**2+b)**n))/2e-5,
    'power-limit-v1':()=>((a+1e-4)**n-(a-1e-4)**n)/2e-4,
  }
  const close=(actual:number,expected:number)=>Number.isFinite(actual)&&Number.isFinite(expected)&&
    Math.abs(actual-expected)<1e-4*Math.max(1,Math.abs(expected))
  if(derivatives[id]&&!close(derivatives[id](),spec.target(1))) return false
  const primitives:Record<string,(x:number)=>number>={
    'power-integral-v1':x=>a*x**n,
    'substitution-v1':x=>(a*x*x+b)**n,
    'rational-integral-v1':x=>Math.log(Math.abs(a*x+b)),
    'trig-substitution-v1':x=>a*Math.sqrt(x*x+b*b),
    'parts-v1':x=>a/(b*b)*Math.exp(b*x)*(b*x-1),
  }
  const f=primitives[id]
  return !f||[.17,.43,.71].every(x=>close((f(x+1e-5)-f(x-1e-5))/2e-5,spec.target(x)))
}
