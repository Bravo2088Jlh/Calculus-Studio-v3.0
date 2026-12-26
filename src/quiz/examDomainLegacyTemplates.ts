import { exam, fraction, labels, math, shift, term, values } from './examTemplateSupport'
import type { ExamTemplate, Pair } from './examTemplateSupport'
import { LIMIT_TEMPLATES } from './examLimits'
import { DERIVATIVE_TEMPLATES } from './examDerivatives'
import { APPLICATION_TEMPLATES } from './examApplications'
import { INTEGRAL_TEMPLATES } from './examIntegrals'

const legacyStructures = new Map([...LIMIT_TEMPLATES, ...DERIVATIVE_TEMPLATES, ...APPLICATION_TEMPLATES, ...INTEGRAL_TEMPLATES]
  .map(template => [template.id.replace(/-v2$/, ''), template.structure]))
const add = (oldId: string, chapter: 1 | 2 | 3 | 4, topic: string,
  difficulty: 'basic' | 'intermediate' | 'advanced', domain: Record<string, readonly number[]>,
  build: Parameters<typeof exam>[6]): ExamTemplate =>
  exam(`c112-domain-${oldId}`, chapter, topic, difficulty, `${legacyStructures.get(oldId)} · 参数域净化版`, domain, build)

/** C.1.2 历史冻结快照：仅用于恢复旧随机试卷，不再参与新组卷。 */
export const FROZEN_DOMAIN_UPGRADE_TEMPLATES: ExamTemplate[] = [
  add('limit-double-radical', 1, '函数极限', 'advanced',
    { a: [2, 3, 4], b: [5, 6, 7], c: [-3, -2, -1, 1, 2, 3] }, ({ a, b, c }) => {
      const options: Pair[] = [[b * (b - 1), a * c], [b * b, a * c], [-b * (b - 1), a * c], [b - 1, c]]
      const answer = options[0][0] / options[0][1]
      return labels(
        `求 ${math(`\\lim_{x\\to0}\\frac{\\sqrt{${a * a}+${b}x}-\\sqrt{${a * a}+x}}{\\sqrt{${b * b}+${term(c, 'x')}}-${b}}`)}。`,
        options.map(v => math(fraction(v))), options.map(([n, d]) => n / d), () => answer,
        ['分子、分母分别乘共轭并约去 $x$。分子对应的共轭和趋于 $2a$，分母对应的共轭和趋于 $2b$。',
          `因此极限为 ${math(`\\frac{${b}(${b}-1)}{${2 * a}}\\cdot\\frac{${2 * b}}{${c}}=\\frac{${b}(${b}-1)}{${a * c}}`)}。`],
        ['只对一侧有理化，遗漏另一侧共轭和的极限。', '把分母的一次项系数误当成分子对应的系数。', '两个正根值在共轭和中不能约去。'])
    }),

  add('existence-piecewise', 1, '极限存在准则', 'intermediate',
    { a: [-2, -1, 1, 2, 3], b: [7, 8, 9], c: [1, 2, 3] }, ({ a, b, c }) => {
      const answer = a * a + b - c * a
      return values(
        `设 ${math(`f(x)=\\begin{cases}\\lambda+${term(c, 'x')},&x<${a},\\\\x^2+${b},&x\\ge ${a}.\\end{cases}`)}。若 $f$ 在分界点的极限存在，求 $\\lambda$。`,
        [answer, a * a + b, -answer, -answer - 1], () => answer,
        ['左极限为 $\\lambda+ca$，右极限为 $a^2+b$。双侧极限存在要求二者相等。',
          `所以 ${math(`\\lambda=${a*a}+${b}-${c*a}=${answer}`)}。参数域保证该值非零，四个数值结论互异。`],
        ['漏加左段在分界点的一次项贡献。', '把右段函数值直接当作待求参数。', '移项时把 $ca$ 的符号写反。'])
    }),

  add('existence-removable', 1, '极限存在准则', 'advanced',
    { a: [2, 3, 4], b: [2, 3, 5] }, ({ a, b }) => {
      const options: Pair[] = [[-a * a - b, a], [a * a + b, a], [b, a], [a * (a * a + b), a]]
      const answer = options[0][0] / options[0][1]
      return labels(
        `若 ${math(`\\lim_{x\\to ${a}}\\frac{x^2+\\lambda x+${b}}{${shift('x', -a)}}`)} 为有限值，求 $\\lambda$。`,
        options.map(v => math(fraction(v))), options.map(([n, d]) => n / d), () => answer,
        ['分母趋于零而商有有限极限，分子必须在分界点为零。',
          `代入得 ${math(`\\lambda=-(${a*a}+${b})=-${a}-\\frac{${b}}{${a}}`)}。此时分子含因子 ${math(shift('x', -a))}，约去后极限确实有限。`],
        ['有限极限要求参数取相反数。', '漏掉分子二次项在分界点的贡献。', '只满足分子为零还不够说明参数符号。'])
    }),

  add('chain-exp', 2, '复合函数求导', 'intermediate',
    { a: [2, 3, 4, 5], b: [2, 3, 4] }, ({ a, b }) =>
      values(`设 ${math(`f(x)=e^{${a}x^2+${b}x}`)}，求 $f'(0)$。`,
        [b, b + 1, -b, 2 * b], () => b,
        ['指数函数求导后保留原指数，再乘内层导数。',
          `零点处指数为零，内层导数为 ${math(`2${a}x+${b}`)}，所以 ${math(`f'(0)=1\\cdot${b}=${b}`)}。`],
        ['把函数在零点的值当成导数。', '内层一次项斜率为正，不应加一。', '链式法则不改变内层斜率的符号。'])),

  add('chain-quotient', 2, '复合函数求导', 'advanced',
    { a: [3, 4, 5, 6], b: [1, 2] }, ({ a, b }) =>
      values(`设 ${math(`f(x)=\\frac{e^{${a}x}}{1+\\sin(${b}x)}`)}，求 $f'(0)$。`,
        [a - b, a + b, b - a, a], () => a - b,
        ['分子、分母在零点都等于 $1$，导数分别为 $a$ 与 $b$。使用商法则。',
          `因此 ${math(`f'(0)=\\frac{a(1)-1\\cdot b}{1^2}=${a - b}`)}。`],
        ['商法则中分母导数项应被减去。', '交换了分子导数与分母值的乘积次序。', '分母的三角函数也产生非零导数。'])),

  add('higher-leibniz', 2, '高阶导数', 'advanced',
    { a: [2, 3, 4], n: [4, 5, 6] }, ({ a, n }) =>
      values(`设 ${math(`f(x)=${a}x^2e^x`)}，求 ${math(`f^{(${n})}(0)`)}。`,
        [a * n * (n - 1), a * n * (n + 1), a * (n - 1) * (n - 2), 0], () => a * n * (n - 1),
        ['莱布尼茨公式中，只有 $x^2$ 的二阶导数项在零点可能非零。',
          `组合数为 ${math(`\\binom{${n}}2`)}，多项式二阶导数为 ${math(`2${a}`)}，指数各阶导数在零点均为一，故结果为 ${math(`${a}${n}(${n}-1)=${a * n * (n - 1)}`)}。`],
        ['误用一阶导数的组合数。', '漏乘多项式二阶导数中的二。', '多项式在零点取零不代表其高阶导数组合为零。'])),

  add('rolle-quadratic', 3, '罗尔定理', 'basic',
    { a: [2, 3, 4, 5, 6, 7], b: [-3, -2, -1, 1, 2, 3] }, ({ a, b }) =>
      values(`令 ${math(`f(x)=${a}(${shift('x', -b)})(${shift('x', -b - 2)})`)}，在 $[${b},${b + 2}]$ 上使用罗尔定理，所得中值点是多少？`,
        [b + 1, b - 1, b + 2, b - 2], () => b + 1,
        ['多项式在闭区间连续、开区间可导，且两个端点都为零，满足罗尔定理条件。',
          `导数 ${math(`f'(x)=${a}(2x-${2 * b + 2})`)} 的唯一零点为 ${math(`x=${b}+1`)}，它位于开区间内。`],
        ['中值点严格位于给定端点之间。', '误把右端点当作中值点。', '两根的中点应为两端点之和的一半。'])),

  add('shape-inflection', 3, '凹凸性与拐点', 'basic',
    { a: [2, 3, 4, 5, 6, 7], b: [-3, -2, -1, 1, 2, 3] }, ({ a, b }) =>
      values(`曲线 ${math(`y=${a}(${shift('x', -b)})^3+x`)} 的拐点横坐标是多少？`,
        [b, b + 2, b + 3, b - 2], () => b,
        ['二阶导数为 $6a(x-b)$。由于 $a>0$，它在 $x=b$ 左侧为负、右侧为正。',
          '凹凸性在此改变，且函数连续，故拐点横坐标为 $b$。'],
        ['把平移中心误移到 $b+2$。', '把一次项的系数误并入拐点横坐标。', '令二阶导数为零后不应再平移三单位。'])),

  add('int-primitive-difference', 4, '原函数与不定积分', 'basic',
    { a: [2, 3, 4], b: [5, 6, 7] }, ({ a, b }) =>
      labels('在同一个区间上，$F\'(x)=G\'(x)$，且 $F(0)=' + a + '$、$G(0)=' + -b + '$。在该区间内 $F(x)-G(x)$ 是多少？',
        [a + b, a + 2 * b, 2 * a + b, a - b].map(v => math(String(v))),
        [a + b, a + 2 * b, 2 * a + b, a - b], () => a + b,
        ['差函数的导数处处为零，由中值定理知它在该区间上为常数。',
          `代入共同自变量 ${math('x=0')}，差值为 ${math(`F(0)-G(0)=${a}-(${-b})=${a + b}`)}。`],
        ['减去负数应变为加法。', '额外改变了 $G(0)$ 的系数。', '颠倒了两个函数值的系数。'])),
]
