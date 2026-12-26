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

const addV3 = (oldId: string, chapter: 1 | 2 | 3 | 4, topic: string,
  difficulty: 'basic' | 'intermediate' | 'advanced', domain: Record<string, readonly number[]>,
  build: Parameters<typeof exam>[6]): ExamTemplate =>
  exam(`c112-domain-${oldId}`, chapter, topic, difficulty, `${legacyStructures.get(oldId)} · 参数域净化版`, domain, build, 3)

/** C.1.2 独立版本；不注册、不改写旧构建器，历史试卷仍由旧 ID 恢复。 */
export const DOMAIN_UPGRADE_TEMPLATES: ExamTemplate[] = [
  addV3('limit-double-radical', 1, '函数极限', 'advanced',
    { a: [2, 3, 4], b: [5, 6, 7], c: [-3, -2, -1, 1, 2, 3] }, ({ a, b, c }) => {
      const options: Pair[] = [[b * (b - 1), a * c], [b * b, a * c], [-b * (b - 1), a * c], [b - 1, c]]
      const answer = options[0][0] / options[0][1]
      return labels(
        `求 ${math(`\\lim_{x\\to0}\\frac{\\sqrt{${a * a}+${b}x}-\\sqrt{${a * a}+x}}{\\sqrt{${b * b}+${term(c, 'x')}}-${b}}`)}。`,
        options.map(v => math(fraction(v))), options.map(([n, d]) => n / d), () => answer,
        ['分子、分母分别乘共轭并约去 $x$。分子对应的共轭和趋于 $2a$，分母对应的共轭和趋于 $2b$。',
          `因此极限为 ${math(`\\frac{${b}-1}{${2 * a}}\\cdot\\frac{${2 * b}}{${c}}=\\frac{${b}(${b}-1)}{${a * c}}`)}。`],
        ['只对一侧有理化，遗漏另一侧共轭和的极限。', '把分母的一次项系数误当成分子对应的系数。', '两个正根值在共轭和中不能约去。'])
    }),

  add('important-exp-power', 1, '两个重要极限', 'intermediate',
    { a: [2, 3, 4, 5], b: [1, 2, 3, 4] }, ({ a, b }) =>
      labels(`求 ${math(`\\lim_{n\\to\\infty}\\left(1+\\frac{${a}}n\\right)^{${b}n}`)}。`,
        [math(`e^{${a * b}}`), math(`e^{${2 * a * b}}`), math(`e^{${fraction([a + b, b])}}`), math(`e^{${-a * b}}`)],
        [a * b, 2 * a * b, a / b + 1, -a * b], () => a * b,
        ['取对数后，利用 $\\ln(1+u)\\sim u$，指数中的 $n$ 与对数中的 $1/n$ 抵消。',
          `对数极限为 ${math(`${a*b}`)}，故原极限为 ${math(`e^{${a*b}}`)}。`],
        ['把指数系数与底数系数相加。', '底数系数除指数系数后还须完成取指数。', '底数在 $1$ 的上方且指数为正，结果大于一。'])),

  add('important-sine-ratio', 1, '两个重要极限', 'intermediate',
    { a: [2, 3, 4], b: [5, 6, 7] }, ({ a, b }) =>
      values(`求 ${math(`\\lim_{x\\to0}\\frac{\\sin(${a}x)}{\\sin(${b}x)}`)}。`,
        [[a, b], [b, a], 1, a * b], () => a / b,
        ['分子、分母分别提出各自的系数，再用 $\\sin u/u\\to1$。',
          `原式等于 ${math(`\\frac{a}{b}\\cdot\\frac{\\sin(${a}x)}{${a}x}\\cdot\\frac{${b}x}{\\sin(${b}x)}`)}，故极限为 ${math(`\\frac{a}{b}`)}。`],
        ['分子分母的系数次序颠倒。', '两系数不同，不能直接得到常数一。', '重要极限中的系数应相除而非相乘。'])),

  add('sequence-squeeze', 1, '数列极限', 'basic',
    { a: [2, 3, 4], b: [5, 6, 7] }, ({ a, b }) =>
      values(`求 ${math(`\\lim_{n\\to\\infty}\\frac{${a}n+${b}\\sin n}{n+${b}}`)}。`,
        [a, b, a + b, 0], () => a,
        ['分子、分母同除以 $n$。由 $|\\sin n|\\le1$，振荡项乘以 $b/n$ 后趋于零。',
          `于是极限为 ${math(`\\frac{${a}n}{n}=${a}`)}。`],
        ['常数项除以 $n$ 后消失。', '有界振荡项不贡献非零常数。', '分子线性项除以 $n$ 后留下系数 $a$。'])),

  addV3('existence-piecewise', 1, '极限存在准则', 'intermediate',
    { a: [-2, -1, 1, 2, 3], b: [7, 8, 9], c: [1, 2, 3] }, ({ a, b, c }) => {
      const answer = a * a + b - c * a
      return values(
        `设 ${math(`f(x)=\\begin{cases}\\lambda+${term(c, 'x')},&x<${a},\\\\x^2+${b},&x\\ge ${a}.\\end{cases}`)}。若 $f$ 在分界点的极限存在，求 $\\lambda$。`,
        [answer, a * a + b, -answer, -answer - 1], () => answer,
        ['左极限为 $\\lambda+ca$，右极限为 $a^2+b$。双侧极限存在要求二者相等。',
          `所以 ${math(`\\lambda=${a*a}+${b}-(${c*a})=${answer}`)}。参数域保证该值非零，四个数值结论互异。`],
        ['漏加左段在分界点的一次项贡献。', '把右段函数值直接当作待求参数。', '移项时把 $ca$ 的符号写反。'])
    }),

  add('inverse-mobius', 1, '复合函数与反函数', 'advanced',
    { a: [2, 3, 4], b: [5, 6, 7] }, ({ a, b }) =>
      labels(`设 ${math(`f(x)=${a}+\\frac{${b}}{x-1},\\quad x\\ne1`)}，求 $f^{-1}$ 的表达式和定义域。`,
        [`1+\\frac{${b}}{x-${a}},\\ x\\ne${a}`,
          `1+\\frac{${b}}{x-${a}},\\ x\\ne1`,
          `1-\\frac{${b}}{x-${a}},\\ x\\ne${a}`,
          `1+\\frac{${b}}{x-${a + 1}},\\ x\\ne${a + 1}`].map(math),
        [0, 1, 2, 3], () => 0,
        ['原函数值域为 $(-\\infty,a)\\cup(a,+\\infty)$，因为倒数项不可能等于零。反函数的定义域必须排除 $a$。',
          `由 ${math(`y-${a}=\\frac{${b}}{x-1}`)} 得 ${math(`x=1+\\frac{${b}}{y-${a}}`)}，交换变量即可。`],
        ['反函数定义域是原函数值域，不是原函数定义域。', '取倒数后负号不改变。', '水平平移中心应为 $a$，不能擅自加一。'])),

  add('equiv-log-composition', 1, '无穷小等价替换', 'intermediate',
    { a: [2, 3, 4], b: [5, 6, 7] }, ({ a, b }) =>
      values(`求 ${math(`\\lim_{x\\to0}\\frac{\\ln(1+${a}x^2)}{(\\arctan(${b}x))^2}`)}。`,
        [[a, b * b], [a, b], [a * a, b * b], [-a * a, b * b]], () => a / (b * b),
        ['使用 $\\ln(1+u)\\sim u$ 与 $\\arctan v\\sim v$。',
          `分子主项为 ${math(`${a}x^2`)}，分母主项为 ${math(`${b * b}x^2`)}，故极限为 ${math(`\\frac{a}{${b * b}}`)}。`],
        ['反正切的平方使内层系数也必须平方。', '对数真数中的系数不随等价替换平方。', '两项二阶主系数都为正。'])),

  addV3('existence-removable', 1, '极限存在准则', 'intermediate',
    { a: [2, 3, 4], b: [2, 3, 5] }, ({ a, b }) => {
      const options: Pair[] = [[-a * a - b, a], [a * a + b, a], [b, a], [a * (a * a + b), a]]
      const answer = options[0][0] / options[0][1]
      return labels(
        `若 ${math(`\\lim_{x\\to ${a}}\\frac{x^2+\\lambda x+${b}}{${shift('x', -a)}}`)} 为有限值，求 $\\lambda$。`,
        options.map(v => math(fraction(v))), options.map(([n, d]) => n / d), () => answer,
        ['分母趋于零而商有有限极限，分子必须在分界点为零。',
          `代入得 ${math(`\\lambda=-\\frac{${a*a + b}}{${a}}=-${a}-\\frac{${b}}{${a}}`)}。此时分子含因子 ${math(shift('x', -a))}，约去后极限确实有限。`],
        ['有限极限要求参数取相反数。', '漏掉分子二次项在分界点的贡献。', '只满足分子为零还不够说明参数符号。'])
    }),

  add('composition-order', 1, '复合函数与反函数', 'basic',
    { a: [2, 3, 4, 5], b: [3, 4, 5, 6] }, ({ a, b }) =>
      values(`设 ${math(`f(x)=x^2+${a},\\quad g(x)=${b}x+1`)}，求 $(g\\circ f)(0)$。`,
        [a * b + 1, a + b, a * b, b], () => a * b + 1,
        [`先算内层 ${math(`f(0)=${a}`)}，再算外层 ${math(`g(${a})=${b*a}+1`)}。`],
        ['颠倒复合次序，先算 $g(0)$。', '把乘法项误写成加法。', '漏掉外层函数的常数项。'])),

  addV3('chain-exp', 2, '复合函数求导', 'intermediate',
    { a: [2, 3, 4, 5], b: [2, 3, 4] }, ({ a, b }) =>
      values(`设 ${math(`f(x)=e^{${a}x^2+${b}x}`)}，求 $f'(0)$。`,
        [b, b + 1, -b, 2 * b], () => b,
        ['指数函数求导后保留原指数，再乘内层导数。',
          `零点处指数为零，内层导数为 ${math(`2\\cdot${a}x+${b}`)}，所以 ${math(`f'(0)=1\\cdot${b}=${b}`)}。`],
        ['把函数在零点的值当成导数。', '内层一次项斜率为正，不应加一。', '链式法则不改变内层斜率的符号。'])),

  addV3('chain-quotient', 2, '复合函数求导', 'intermediate',
    { a: [3, 4, 5, 6], b: [1, 2] }, ({ a, b }) =>
      values(`设 ${math(`f(x)=\\frac{e^{${a}x}}{1+\\sin(${b}x)}`)}，求 $f'(0)$。`,
        [a - b, a + b, b - a, a], () => a - b,
        [`分子、分母在零点都等于 $1$，导数分别为 ${math(String(a))} 与 ${math(String(b))}。使用商法则。`,
          `因此 ${math(`f'(0)=\\frac{${a}\\cdot1-1\\cdot${b}}{1^2}=${a - b}`)}。`],
        ['商法则中分母导数项应被减去。', '交换了分子导数与分母值的乘积次序。', '分母的三角函数也产生非零导数。'])),

  add('implicit-tangent', 2, '隐函数求导', 'basic',
    { a: [3, 4, 5, 6], b: [1, 2, 3, 4] }, ({ a, b }) =>
      values(`求椭圆 ${math(`x^2+${a}y^2=${b * b + a}`)} 在 ${math(`(${b},1)`)} 处的切线斜率。`,
        [[-b, a], [b, a], -b, [-2 * b, a]], () => -b / a,
        ['两边对 $x$ 求导得 $2x+2ayy\'=0$，所以 $y\'=-x/(ay)$。',
          `代入切点 ${math(`(${b},1)`)}，斜率为 ${math(`-\\frac{${b}}{${a}}`)}；因 $ay\\ne0$，隐式解合法。`],
        ['移项后负号遗漏。', '遗漏 $y^2$ 的系数 $a$。', '把 $x/(ay)$ 的分子重复计算一次。'])),

  add('diff-composite', 2, '微分及其应用', 'advanced',
    { a: [2, 3, 4, 5], b: [1, 2] }, ({ a, b }) =>
      values(`设 ${math(`r=${a}+${b}t`)}，圆面积 $A=\\pi r^2$。在 $t=0$ 处，$dA$ 是 $\\pi\\,dt$ 的多少倍？`,
        [2 * a * b, a * b, 2 * a + b, 2 * a - b], () => 2 * a * b,
        ['先求 $dA=2\\pi r\\,dr$，再代入 $r(0)=a$ 与 $dr=b\\,dt$。',
          `所以 ${math(`dA=2\\pi\\cdot${a}\\cdot${b}\\,dt=${2 * a * b}\\pi\\,dt`)}。`],
        ['平方求导遗漏因子二。', '漏乘半径关于时间的变化率。', '微分是线性主部，不需再加半径斜率。'])),

  add('derivative-reciprocal', 2, '求导基本公式', 'basic',
    { a: [2, 3, 4], b: [5, 6, 7] }, ({ a, b }) =>
      values(`在 $x>0$ 上设 ${math(`f(x)=\\frac{${a}}x-${b}\\ln x`)}。求 $f'(1)$。`,
        [-a - b, a + b, b - a, a - b], () => -a - b,
        ['倒数项导数为 $-a/x^2$，对数项导数为 $-b/x$。',
          `代入 ${math('x=1')} 得 ${math(`f'(1)=-${a}-${b}=${-a - b}`)}。`],
        ['负幂求导遗漏负号。', '两项在该点的符号都为负。', '把对数项的负系数改成正系数。'])),

  add('derivative-special', 2, '求导基本公式', 'basic',
    { a: [2, 3, 4], b: [5, 6, 7] }, ({ a, b }) =>
      values(`设 ${math(`f(x)=${a}\\sin x+${b}\\cos x`)}。求 $f'(\\pi/2)$。`,
        [-b, b, a, -a - b], () => -b,
        ['求导得 $f\'(x)=a\\cos x-b\\sin x$。在 $\\pi/2$ 处余弦为零、正弦为一。',
          `故 ${math(`f'(\\pi/2)=-${b}`)}。`],
        ['余弦求导后遗漏负号。', '误把正弦项在特殊角的非零值留下。', '两项在该角的贡献不应相加。'])),

  add('chain-parameter', 2, '复合函数求导', 'intermediate',
    { a: [2, 3, 4, 5], b: [1, 2, 3, 4] }, ({ a, b }) =>
      labels(`设 ${math(`f(x)=${a}e^{\\lambda x}+${b}x`)}，且 ${math(`f'(0)=${a + b}`)}，求 $\\lambda$。`,
        [1, fraction([a + b, a]), fraction([2 * a + b, a]), -1].map(v => math(String(v))),
        [1, 1 + b / a, 2 + b / a, -1], () => 1,
        ['链式法则给出 $f\'(0)=a\\lambda+b$。与题设斜率相等，得到 $a\\lambda=a$。',
          `因为 ${math(`a=${a}\\ne0`)}，所以 ${math('\\lambda=1')}。`],
        ['没有先扣除一次项的斜率。', '把一次项系数与指数系数的比值误留在参数中。', '移项并除以 $a$ 后误多加一，或把参数符号写反。'])),

  add('definition-two-sided', 2, '导数定义', 'intermediate',
    { a: [3, 4, 5], b: [2, 3, 4, 5, 6, 7] }, ({ a, b }) =>
      values(`已知 ${math(`f'(0)=${b}`)}，求 ${math(`\\lim_{h\\to0}\\frac{f(${a}h)-f(-h)}h`)}。`,
        [(a + 1) * b, (a - 1) * b, a * b, 0], () => (a + 1) * b,
        ['在分子中加减 $f(0)$，拆成 $f(ah)-f(0)$ 与 $f(0)-f(-h)$ 两个差商。',
          `第二段令 ${math('u=-h')}，负号与分母变号抵消。两段分别趋于 ${math(`${a}b`)} 与 ${math(`${b}`)}。`],
        ['漏掉负向增量带来的符号抵消。', '只保留一个差商。', '第一段差商还要乘实际增量系数 $a$。'])),

  add('continuity-value', 2, '函数连续性', 'basic',
    { a: [-3, -2, 1, 2, 3], b: [2, 3, 4, 5, 6, 7] }, ({ a, b }) =>
      values(`当 $x\\ne0$ 时 ${math(`f(x)=\\frac{e^{${a}x}-1}{x}+${b}`)}。要使 $f$ 在 $0$ 连续，应取何值作为 $f(0)$？`,
        [a + b, -a + b, a + b + 1, b], () => a + b,
        ['指数差的一阶主项为 $ax$，故差商趋于 $a$；常数项 $b$ 不随 $x$ 改变。',
          `因此 ${math(`\\lim_{x\\to0}f(x)=${a}+${b}=${a + b}`)}，补定义应取此值。`],
        ['把线性系数的符号写反。', '常数平移不能省略。', '不能把指数函数在零点的值当作差商极限。'])),

  add('implicit-calibrate', 2, '隐函数求导', 'intermediate',
    { a: [2, 3, 4, 5], b: [2, 3, 4] }, ({ a, b }) =>
      values(`曲线 ${math(`\\lambda x+y^2=${b * b}`)} 在 ${math(`(0,${b})`)} 处斜率为 $${-a}$，求 $\\lambda$。`,
        [2 * a * b, a * b, -2 * a * b, a + 1], () => 2 * a * b,
        ['隐式求导得 $\\lambda+2yy\'=0$。代入 $y=b$、$y\'=-a$。',
          `于是 ${math(`\\lambda-2${a*b}=0`)}，即 ${math(`\\lambda=${2 * a * b}`)}。`],
        ['求导 $y^2$ 时遗漏因子二。', '不应把给定斜率的负号保留下来。', '还需乘切点的纵坐标 $b$。'])),

  addV3('higher-leibniz', 2, '高阶导数', 'intermediate',
    { a: [2, 3, 4], n: [4, 5, 6] }, ({ a, n }) =>
      values(`设 ${math(`f(x)=${a}x^2e^x`)}，求 ${math(`f^{(${n})}(0)`)}。`,
        [a * n * (n - 1), a * n * (n + 1), a * (n - 1) * (n - 2), 0], () => a * n * (n - 1),
        ['莱布尼茨公式中，只有 $x^2$ 的二阶导数项在零点可能非零。',
          `组合数为 ${math(`\\binom{${n}}2`)}，多项式二阶导数为 ${math(`2\\cdot${a}`)}，指数各阶导数在零点均为一，故结果为 ${math(`${a}\\cdot${n}(${n}-1)=${a * n * (n - 1)}`)}。`],
        ['误用一阶导数的组合数。', '漏乘多项式二阶导数中的二。', '多项式在零点取零不代表其高阶导数组合为零。'])),

  add('diff-affine', 2, '微分及其应用', 'basic',
    { a: [3, 4, 5, 6], b: [1, 2, 3, 4] }, ({ a, b }) =>
      labels(`设 ${math(`y=${a}x^2+${b}x`)}，求 $x=1$ 时的 $dy$。`,
        [2 * a + b, 2 * a, 2 * a + 2 * b, 2 * a - b].map(v => math(`${v}\\,dx`)),
        [2 * a + b, 2 * a, 2 * a + 2 * b, 2 * a - b], () => 2 * a + b,
        ['按 $dy=f\'(x)dx$ 求导，得 $f\'(x)=2ax+b$。代入 $x=1$。',
          `所以 ${math(`dy=(${2 * a}+${b})dx`)}。`],
        ['漏掉一次项的斜率。', '把一次项斜率重复计算。', '把一次项斜率的符号写反。'])),

  add('diff-relative', 2, '微分及其应用', 'intermediate',
    { a: [2, 3, 4, 5, 6, 7], n: [2, 3, 4] }, ({ a, n }) =>
      labels(`设 ${math(`y=${a}x^{${n}},\\ x>0`)}。相对微分 $dy/y$ 是 $dx/x$ 的多少倍？`,
        [n, n - 1, n + 1, 0].map(v => math(String(v))), [n, n - 1, n + 1, 0], () => n,
        ['幂函数求导得 $dy=anx^{n-1}dx$。因为 $x>0$ 且 $a\\ne0$，可以除以 $y=ax^n$。',
          `于是 ${math(`\\frac{dy}{y}=${n}\\frac{dx}{x}`)}，常系数相约。`],
        ['相除时幂次减去一，误把留下的系数也减一。', '误把降幂后的新指数再相加。', '相约时把指数系数 $n$ 也一并约去。'])),

  addV3('rolle-quadratic', 3, '罗尔定理', 'basic',
    { a: [2, 3, 4, 5, 6, 7], b: [-3, -2, -1, 1, 2, 3] }, ({ a, b }) =>
      values(`令 ${math(`f(x)=${a}(${shift('x', -b)})(${shift('x', -b - 2)})`)}，在 $[${b},${b + 2}]$ 上使用罗尔定理，所得中值点是多少？`,
        [b + 1, b - 1, b + 2, b - 2], () => b + 1,
        ['多项式在闭区间连续、开区间可导，且两个端点都为零，满足罗尔定理条件。',
          `导数 ${math(`f'(x)=${2 * a}\\left(${shift('x', -(b + 1))}\\right)`)} 的唯一零点为 ${math(`x=${b + 1}`)}，它位于开区间内。`],
        ['中值点严格位于给定端点之间。', '误把右端点当作中值点。', '两根的中点应为两端点之和的一半。'])),

  add('asymptote-horizontal', 3, '渐近线', 'basic',
    { a: [2, 3, 4], b: [5, 6, 7] }, ({ a, b }) =>
      labels(`求 ${math(`y=\\frac{${a}x+1}{${b}x-1}`)} 的水平渐近线。`,
        [[a, b], [-a, b], 1, 0].map(v => math('y=' + (Array.isArray(v) ? `\\frac{${v[0]}}{${v[1]}}` : String(v)))),
        [a / b, -a / b, 1, 0], () => a / b,
        ['分子、分母同除以 $x$。一次项给出系数比，两个常数项除以 $x$ 后都趋于零。',
          `故水平渐近线为 ${math(`y=\\frac{${a}}{${b}}`)}。`],
        ['常数项的符号不改变最高次项系数比。', '分子分母系数不同，不能把极限写成一。', '分子分母同次，极限一般非零。'])),

  add('lhopital-log-power', 3, '洛必达法则', 'intermediate',
    { a: [2, 3, 4, 5], b: [2, 3, 4, 5, 6] }, ({ a, b }) =>
      labels(`求 ${math(`\\lim_{x\\to+\\infty}\\frac{${a}\\ln x}{x^{${b}}}`)}。`,
        [0, a, fraction([1, b]), -1].map(v => math(String(v))), [0, a, 1 / b, -1], () => 0,
        ['原式为 $\\infty/\\infty$ 型。求导后分子为 $a/x$，分母为 $bx^{b-1}$。',
          `导数比为 ${math(`\\frac{${a}}{${b}x^{${b}}}\\to0`)}，故原极限为零。`],
        ['对数增长慢于任何正幂，不能留下系数 $a$。', '约去系数后仍须保留趋于零的幂因子。', '在正无穷端分子分母都为正，结果不可能为负。'])),

  add('extreme-closed', 3, '极值与最值', 'basic',
    { a: [2, 3, 4, 5], b: [-3, -2, -1, 1, 2, 3] }, ({ a, b }) =>
      values(`求 ${math(`f(x)=(${shift('x', -a)})^2${b > 0 ? '+' : ''}${b}`)} 在 $[0,${a + 1}]$ 上的最大值。`,
        [a * a + b, b, b + 1, a * (a + 1) + b], () => a * a + b,
        ['抛物线开口向上，在 $x=a$ 处取得最小值。比较区间两个端点。',
          `左端点距对称轴 ${math(`${a}`)}，右端点只距一单位，故最大值在左端点取得，为 ${math(`${a*a}+${b}`)}。`],
        ['顶点给出的是最小值。', '右端点只贡献距离一的平方。', '计算左端点距离时误用了 $a(a+1)$。'])),

  add('extreme-box', 3, '极值与最值', 'advanced',
    { a: [2, 3, 4, 5], b: [1, 6, 7, 8] }, ({ a, b }) =>
      values(`用总长 $${4 * a + 2 * b}$ 米的围栏围一个矩形，其中一边借用现有墙面，其对边须留出 $${2 * b}$ 米门口不设围栏。与墙垂直的边多长时，面积最大？`,
        [a + b, 2 * a + b, a + 2 * b, 2 * a + 2 * b], () => a + b,
        [`设垂直边长为 $x$，加回门宽后平行边长为 ${math(`${4 * a + 4 * b}-2x`)}。`,
          `面积 ${math(`S(x)=${4 * a + 4 * b}x-2x^2`)} 是开口向下的二次式，顶点横坐标为 ${math(`x=${a}+${b}`)}。`],
        ['求顶点时把横坐标多加了一个 $a$。', '把与门宽相关的系数 $b$ 误加倍。', '面积二次项求导后遗漏因子二。'])),

  addV3('shape-inflection', 3, '凹凸性与拐点', 'basic',
    { a: [2, 3, 4, 5, 6, 7], b: [-3, -2, -1, 1, 2, 3] }, ({ a, b }) =>
      values(`曲线 ${math(`y=${a}(${shift('x', -b)})^3+x`)} 的拐点横坐标是多少？`,
        [b, b + 2, b + 3, b - 2], () => b,
        [`二阶导数为 ${math(`y''=${6 * a}\\left(${shift('x', -b)}\\right)`)}。由于 ${math(`${a}>0`)}，它在 ${math(`x=${b}`)} 左侧为负、右侧为正。`,
          `凹凸性在 ${math(`x=${b}`)} 处改变，且函数连续，故拐点横坐标为 ${math(`x=${b}`)}。`],
        ['把平移中心误移到 $b+2$。', '把一次项的系数误并入拐点横坐标。', '令二阶导数为零后不应再平移三单位。'])),

  add('int-primitive-initial', 4, '原函数与不定积分', 'basic',
    { a: [2, 3, 4], b: [5, 6, 7] }, ({ a, b }) =>
      labels(`已知 $F'(x)=${2 * a}x$ 且 $F(1)=${b}$，求 $F(0)$。`,
        [b - a, b, a - b, b + 1].map(v => math(String(v))),
        [b - a, b, a - b, b + 1], () => b - a,
        ['积分得 $F(x)=ax^2+C$。代入 $F(1)=b$，得到 $C=b-a$。',
          `因此 ${math(`F(0)=C=${b}-${a}=${b - a}`)}。`],
        ['初值在 $x=1$，不能直接当作 $F(0)$。', '移项方向写反。', '代入 $x=1$ 时还要保留平方项。'])),

  addV3('int-primitive-difference', 4, '原函数与不定积分', 'basic',
    { a: [2, 3, 4], b: [5, 6, 7] }, ({ a, b }) =>
      labels('在同一个区间上，$F\'(x)=G\'(x)$，且 $F(0)=' + a + '$、$G(0)=' + -b + '$。在该区间内 $F(x)-G(x)$ 是多少？',
        [a + b, a + 2 * b, 2 * a + b, a - b].map(v => math(String(v))),
        [a + b, a + 2 * b, 2 * a + b, a - b], () => a + b,
        ['差函数的导数处处为零，由中值定理知它在该区间上为常数。',
          `代入共同自变量 ${math('x=0')}，差值为 ${math(`F(0)-G(0)=${a}-(${-b})=${a + b}`)}。`],
        ['把 $G(0)$ 的系数额外加倍。', '把 $F(0)$ 的系数误加倍。', '减去负数应变为加法。'])),

  add('int-irrational-cube', 4, '简单无理函数积分', 'intermediate',
    { a: [2, 3, 4], b: [2, 3, 4] }, ({ a, b }) => {
      const options: Pair[] = [[18 * a + 45 * b, 4], [3 * (a + 10 * b), 1], [18 * a - 45 * b, 4], [6 * a + 15 * b, 4]]
      const answer = options[0][0] / options[0][1]
      return labels(
        `计算 ${math(`\\int_1^8\\left(\\frac{${a}}{\\sqrt[3]{x}}+${b}\\sqrt[3]{x}\\right)dx`)}。`,
        options.map(v => math(fraction(v))), options.map(([n, d]) => n / d), () => answer,
        ['令 $u=\\sqrt[3]{x}$，则 $x=u^3$、$dx=3u^2du$，上下限相应地变为 $1$ 与 $2$。',
          `积分化为 ${math(`\\int_1^2(3${a}u+3${b}u^3)du=\\left[\\frac{3${a}}2u^2+\\frac{3${b}}4u^4\\right]_1^2`)}。`,
          `代入得 ${math(`\\frac{9${a}}2+\\frac{45${b}}4=${answer}`)}。`],
        ['换元后遗漏 $dx=3u^2du$ 的系数。', '两项积分系数都应为正。', '混淆了幂函数积分的升幂系数。'])
    }),
]

export const DOMAIN_SUPERSEDED_IDS: readonly string[] = [
  'limit-double-radical',
  'important-exp-power',
  'important-sine-ratio',
  'sequence-squeeze',
  'existence-piecewise',
  'inverse-mobius',
  'equiv-log-composition',
  'existence-removable',
  'composition-order',
  'chain-exp',
  'chain-quotient',
  'implicit-tangent',
  'diff-composite',
  'derivative-reciprocal',
  'derivative-special',
  'chain-parameter',
  'definition-two-sided',
  'continuity-value',
  'implicit-calibrate',
  'higher-leibniz',
  'diff-affine',
  'diff-relative',
  'rolle-quadratic',
  'asymptote-horizontal',
  'lhopital-log-power',
  'extreme-closed',
  'extreme-box',
  'shape-inflection',
  'int-primitive-initial',
  'int-primitive-difference',
  'int-irrational-cube',
] as const
