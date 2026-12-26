import { exam, fraction, labels, math, primitives } from './examTemplateSupport'

const add = (id: string, chapter: 1 | 2 | 3 | 4, topic: string, structure: string,
  domain: Record<string, readonly number[]>, build: Parameters<typeof exam>[6]) =>
  exam(id, chapter, topic, 'exam', structure, domain, build)

const eight = [2, 3, 4, 5, 6, 7, 8, 9]

export const CHALLENGE_TEMPLATES = [
  add('param-radical-limit', 1, '函数极限', '含参根式极限定系数',
    { a: eight }, ({ a }) =>
      labels(
        `若 ${math(`\\lim_{x\\to0}\\frac{\\sqrt{1+${a}x}-1-px}{x^2}=q`)}，则 $(p,q)$ 等于`,
        [`(${fraction([a, 2])},${fraction([-a * a, 8])})`, `(${fraction([-a, 2])},${fraction([-a * a, 8])})`,
          `(${fraction([a, 2])},${fraction([a * a, 8])})`, `(${a},${fraction([-a * a, 8])})`].map(math),
        [0, 1, 2, 3], () => 0,
        [`把根式在零处展开到二阶：${math(`\\sqrt{1+ax}=1+\\frac{${a}}{2}x-\\frac{${a * a}}{8}x^2+o(x^2)`)}。`,
          `分子成为 ${math(`(\\frac{${a}}{2}-p)x-\\frac{${a * a}}{8}x^2+o(x^2)`)}。分母是二阶小量，极限有限必须先让一次项系数为零，故 ${math(`p=\\frac{${a}}{2}`)}。`,
          `此时极限等于二次项系数，即 ${math(`q=-\\frac{${a * a}}{8}`)}。`],
        ['遗漏根式展开中的二阶项系数。', '把一次项系数直接当成参数本身，忘记除以二。', '二次项的符号写反。'])),

  add('cos-power-limit', 1, '两个重要极限', '1 的无穷次幂型极限',
    { a: eight }, ({ a }) =>
      labels(
        `求 ${math(`\\lim_{x\\to0}(\\cos ${a}x)^{\\frac{1}{x^2}}`)}。`,
        [`e^{-\\frac{${a * a}}{2}}`, `e^{-${a * a}}`, `e^{\\frac{${a * a}}{2}}`, '1'].map(math),
        [0, 1, 2, 3], () => 0,
        [`这是 ${math('1^{\\infty}')} 型。取对数后 ${math(`\\ln L=\\lim_{x\\to0}\\frac{\\ln\\cos(${a}x)}{x^2}`)}。`,
          `由 ${math(`\\ln\\cos t\\sim\\cos t-1\\sim-\\frac{t^2}{2}`)}，取 ${math(`t=${a}x`)} 得对数极限 ${math(`-\\frac{${a * a}}{2}`)}。`,
          `因此原极限为 ${math(`e^{-\\frac{${a * a}}{2}}`)}。`],
        ['把对数极限直接当成原极限。', '漏掉对数展开前的负号。', '底数趋于一时不能把指数忽略为常值。'])),

  add('recurrence-sqrt-limit', 1, '数列极限', '递推数列单调有界求极限',
    { a: [2, 6, 12, 20, 30, 42, 56, 72] }, ({ a }) => {
      const m = (1 + Math.sqrt(1 + 4 * a)) / 2
      return labels(
        `设 ${math(`x_1=\\sqrt{${a}}`)}，${math(`x_{n+1}=\\sqrt{${a}+x_n}`)}。证明数列收敛，并求 ${math('\\lim_{n\\to\\infty}x_n')}。`,
        [m, m - 1, m + 1, 2 * m].map(v => math(String(v))),
        [m, m - 1, m + 1, 2 * m], () => m,
        [`先用归纳法证明 ${math(`x_n<${m}`)}：初始值满足，若 ${math(`x_n<${m}`)}，则 ${math(`x_{n+1}<\\sqrt{${a}+${m}}=${m}`)}。`,
          `再证递增：${math(`x_{n+1}^2-x_n^2=${a}+x_n-x_n^2`)}，由 ${math(`x_n<${m}`)} 及 ${math(`${m}^2=${a}+${m}`)} 得该差为正。`,
          `单调递增且有上界，故收敛。对递推式取极限得 ${math(`L^2=${a}+L`)}，取正根 ${math(`L=${m}`)}。`],
        ['把首项误当作极限。', '解二次方程后错取了外侧的无效值。', '把参数二倍与不动点混淆。'])
    }),

  add('squeeze-sum-limit', 1, '极限存在准则', '夹逼准则求和式极限',
    { a: [3, 4, 5, 6, 7, 8, 9, 10] }, ({ a }) =>
      labels(
        `求 ${math(`\\lim_{n\\to\\infty}\\sum_{k=1}^{n}\\frac{1}{\\sqrt{n^2+${a}k}}`)}。`,
        ['1', '\\frac{1}{2}', '0', `\\frac{1}{${a}}`].map(math),
        [0, 1, 2, 3], () => 0,
        [`和式共有 ${math('n')} 项，每项介于 ${math(`\\frac{1}{\\sqrt{n^2+${a}n}}`)} 与 ${math(`\\frac{1}{\\sqrt{n^2+${a}}}`)} 之间。`,
          `两端同乘 ${math('n')} 后分别趋于 $1$ 与 $1$，由夹逼准则得极限为 $1$。`,
          `参数 ${a} 只影响中间的有限项修正，不影响极限值。`],
        ['把项数当成常数而漏乘。', '只估计了部分项，未使用统一的上下界。', '误以为参数会改变极限值。'])),

  add('implicit-second-exam', 2, '隐函数求导', '隐函数二阶导数',
    { a: [1, 2, 3, 4, 5, 6, 7, 8] }, ({ a }) =>
      labels(
        `由 ${math(`x^2+${a}y^2=1+${a}`)} 确定 ${math('y=y(x)')}，且 ${math('y(1)=1')}。求 ${math("y''(1)")}。`,
        [fraction([-(a + 1), a * a]), fraction([-1, a]), fraction([a + 1, a * a]), fraction([-(a - 1), a * a])].map(math),
        [0, 1, 2, 3], () => 0,
        [`两边对 $x$ 求导得 ${math(`2x+${2 * a}yy'=0`)}，在 ${math('(1,1)')} 处得 ${math(`y'=-\\frac{1}{${a}}`)}。`,
          `再对 ${math(`x+${a}yy'=0`)} 求导得 ${math(`1+${a}(y')^2+${a}yy''=0`)}。`,
          `代入 ${math('y=1')} 与 ${math(`y'=-\\frac{1}{${a}}`)}，解得 ${math(`y''=-\\frac{${a + 1}}{${a * a}}`)}。`],
        ['只求了一阶导数。', '第二次求导时漏掉 $(y\\,\\prime)^2$ 项。', '移项后符号写反。'])),

  add('piecewise-exponential-derivative', 2, '函数连续性', '分段点可导与导数值',
    { a: [3, 4, 5, 7, 8, 9, 10, 11] }, ({ a }) =>
      labels(
        `设 ${math(`f(x)=\\frac{e^{${a}x}-1}{x}\\ (x\\ne0)`)}，${math('f(0)=b')}。若 ${math('f')} 在 ${math('x=0')} 处可导，则 ${math("f'(0)")} 等于`,
        [fraction([a * a, 2]), fraction([a, 2]), fraction([3 * a, 1]), fraction([a * a + 1, 1])].map(math),
        [a * a / 2, a / 2, 3 * a, a * a + 1], () => a * a / 2,
        [`可导必连续，故 ${math(`b=\\lim_{x\\to0}\\frac{e^{${a}x}-1}{x}=${a}`)}。`,
          `按定义 ${math(`f'(0)=\\lim_{h\\to0}\\frac{e^{${a}h}-1-${a}h}{h^2}`)}。`,
          `展开 ${math(`e^{${a}h}=1+${a}h+\\frac{${a * a}h^2}{2}+o(h^2)`)}，得 ${math(`f'(0)=\\frac{${a * a}}{2}`)}。`],
        ['把连续性条件得到的 $b$ 当成了导数值。', '求导后忘记再做一次极限。', '展开指数时把二次项系数写成一次项系数。'])),

  add('sin-cubic-limit', 3, '洛必达法则', '三角函数三阶小量极限',
    { a: [2, 3, 4, 5], b: [2, 3] }, ({ a, b }) =>
      labels(
        `求 ${math(`\\lim_{x\\to0}\\frac{${a}x-\\sin(${a}x)}{${b}x^3}`)}。`,
        [fraction([a * a * a, 6 * b]), fraction([a, 6 * b]), fraction([a * a * a, b]), fraction([a * a, 6 * b])].map(math),
        [a ** 3 / (6 * b), a / (6 * b), a ** 3 / b, a * a / (6 * b)], () => a ** 3 / (6 * b),
        [`把 ${math(`\\sin(${a}x)`)} 展开到三阶：${math(`\\sin(${a}x)=${a}x-\\frac{${a ** 3}x^3}{6}+o(x^3)`)}。`,
          `分子等于 ${math(`\\frac{${a ** 3}x^3}{6}+o(x^3)`)}，除以 ${math(`${b}x^3`)} 后极限为 ${math(fraction([a ** 3, 6 * b]))}。`,
          `也可连续使用三次洛必达法则，但每次都要确认仍是 $0/0$ 型。`],
        ['忘记正弦展开的立方系数。', '三次求导时分母漏掉阶乘因子。', '把正弦展开的三次项系数当成一次项系数的平方。'])),

  add('cubic-extremum-inverse', 3, '极值与最值', '三次函数极值反求系数',
    { m: [-1, -3, -4, -5, -6, -7, -8, -9] }, ({ m }) => {
      const p = -(m + 2)
      const q = 2 * m + 1
      return labels(
        `若 ${math(`f(x)=x^3+px^2+qx`)} 在 ${math('x=1')} 处取得极小值 ${math(String(m))}，则 ${math('(p,q)')} 等于`,
        [`(${p},${q})`, `(${m + 2},${q})`, `(${p},${-q})`, `(${m + 2},${-q})`].map(math),
        [0, 1, 2, 3], () => 0,
        [`极值点处导数为零：${math('3+2p+q=0')}。`,
          `函数值为 ${math(`1+p+q=${m}`)}。两式相减得 ${math(`p=${p}`)}，再回代得 ${math(`q=${q}`)}。`,
          `此时 ${math(`f''(1)=6+2p=${6 + 2 * p}>0`)}，确为极小值。`],
        ['把函数值条件写成了导数为零条件。', '解方程组时消元符号出错。', '忽略二阶导数检验，导致极大与极小混淆。'])
    }),

  add('parts-sin-indefinite', 4, '分部积分法', '三角乘积不定积分分部求值',
    { a: [2, 3, 4, 5, 6, 7, 8, 9] }, ({ a }) => {
      const antiderivative = (x: number) => -x * Math.cos(a * x) / a + Math.sin(a * x) / (a * a)
      return primitives(
        `求 ${math(`\\int x\\sin(${a}x)\\,dx`)}。`,
        [`-\\frac{x\\cos(${a}x)}{${a}}+\\frac{\\sin(${a}x)}{${a ** 2}}`,
          `\\frac{x\\cos(${a}x)}{${a}}+\\frac{\\sin(${a}x)}{${a ** 2}}`,
          `-\\frac{x\\cos(${a}x)}{${a}}+\\frac{\\cos(${a}x)}{${a ** 2}}`,
          `-${a}x\\cos(${a}x)+\\frac{\\sin(${a}x)}{${a}}`],
        (i, x) => [
          antiderivative(x),
          x * Math.cos(a * x) / a + Math.sin(a * x) / (a * a),
          -x * Math.cos(a * x) / a + Math.cos(a * x) / (a * a),
          -a * x * Math.cos(a * x) + Math.sin(a * x) / a,
        ][i],
        x => x * Math.sin(a * x),
        [`取 ${math('u=x')}、${math(`dv=\\sin(${a}x)dx`)}，则 ${math('du=dx')}、${math(`v=-\\frac{\\cos(${a}x)}{${a}}`)}。`,
          `由分部积分公式，${math(`\\int x\\sin(${a}x)\\,dx=-\\frac{x\\cos(${a}x)}{${a}}+\\frac{1}{${a}}\\int\\cos(${a}x)\\,dx`)}。`,
          `故 ${math(`\\int x\\sin(${a}x)\\,dx=-\\frac{x\\cos(${a}x)}{${a}}+\\frac{\\sin(${a}x)}{${a ** 2}}+C`)}。`],
        ['第二个积分项前的符号写反。', '对正弦求积分时误写成余弦。', '余弦项的系数漏除一次 a。'])
    }),

  add('parts-exp-indefinite', 4, '分部积分法', '指数乘积不定积分分部求值',
    { a: [2, 3, 4, 5, 6, 7, 8, 9] }, ({ a }) => {
      const antiderivative = (x: number) => (x * Math.exp(a * x)) / a - Math.exp(a * x) / (a * a)
      return primitives(
        `求 ${math(`\\int xe^{${a}x}\\,dx`)}。`,
        [`\\frac{xe^{${a}x}}{${a}}-\\frac{e^{${a}x}}{${a ** 2}}`,
          `\\frac{xe^{${a}x}}{${a}}+\\frac{e^{${a}x}}{${a ** 2}}`,
          `\\frac{xe^{${a}x}}{${a}}-\\frac{e^{${a}x}}{${a}}`,
          `${a}xe^{${a}x}-\\frac{e^{${a}x}}{${a ** 2}}`],
        (i, x) => [
          antiderivative(x),
          (x * Math.exp(a * x)) / a + Math.exp(a * x) / (a * a),
          (x * Math.exp(a * x)) / a - Math.exp(a * x) / a,
          a * x * Math.exp(a * x) - Math.exp(a * x) / (a * a),
        ][i],
        x => x * Math.exp(a * x),
        [`取 ${math('u=x')}、${math(`dv=e^{${a}x}dx`)}，则 ${math('du=dx')}、${math(`v=\\frac{e^{${a}x}}{${a}}`)}。`,
          `由分部积分公式，${math(`\\int xe^{${a}x}\\,dx=\\frac{xe^{${a}x}}{${a}}-\\frac{1}{${a}}\\int e^{${a}x}\\,dx`)}。`,
          `故 ${math(`\\int xe^{${a}x}\\,dx=\\frac{xe^{${a}x}}{${a}}-\\frac{e^{${a}x}}{${a ** 2}}+C`)}。`],
        ['分部积分第二项的符号写反。', '第二项漏除一次 a，分母误写成 a。', '把指数函数积分后的系数写成了 a。'])
    }),
]

/** 旧版把定积分题错放进“不定积分”章节；保留注册以便恢复历史记录，但不再参与新组卷。 */
export const LEGACY_CHALLENGE_TEMPLATES = [
  exam('parts-sin-definite', 4, '分部积分法', 'exam', '三角乘积定积分分部求值',
    { a: [2, 3, 4, 5, 6, 7, 8, 9] }, ({ a }) => {
      const value = ((-1) ** (a + 1) * Math.PI) / a
      return labels(
        `求 ${math(`\\displaystyle\\int_{0}^{\\pi}x\\sin(${a}x)\\,dx`)}。`,
        [`\\frac{(-1)^{${a + 1}}\\pi}{${a}}`, `\\frac{(-1)^{${a}}\\pi}{${a}}`,
          `\\frac{(-1)^{${a + 1}}\\pi}{${a ** 2}}`, `\\frac{(-1)^{${a}}\\pi}{${a ** 2}}`].map(math),
        [value, -value, value / a, -value / a], () => value,
        [`分部积分：${math(`\\int x\\sin(${a}x)\\,dx=-\\frac{x\\cos(${a}x)}{${a}}+\\frac{\\sin(${a}x)}{${a ** 2}}`)}。`,
          `代入上下限，${math(`\\sin(${a}\\pi)=0`)}，${math(`\\cos(${a}\\pi)=(-1)^{${a}}`)}。`,
          `故积分值为 ${math(`\\frac{(-1)^{${a + 1}}\\pi}{${a}}`)}。`],
        ['上下限代入时漏掉负号。', '把正弦项的系数写成了平方。', '余弦在整数倍处的符号判断错误。'])
    }),

  exam('parts-exp-definite', 4, '分部积分法', 'exam', '指数乘积定积分分部求值',
    { a: [1, 2, 3, 4, 5, 6, 7, 8] }, ({ a }) => {
      const value = ((a - 1) * Math.E ** a + 1) / (a * a)
      const wrongFactor = ((a + 1) * Math.E ** a + 1) / (a * a)
      const wrongSign = ((a - 1) * Math.E ** a - 1) / (a * a)
      const wrongCoefficient = (a * Math.E ** a + 1) / (a * a)
      return labels(
        `求 ${math(`\\displaystyle\\int_{0}^{1}xe^{${a}x}\\,dx`)}。`,
        [`\\frac{(${a}-1)e^{${a}}+1}{${a ** 2}}`, `\\frac{(${a}+1)e^{${a}}+1}{${a ** 2}}`,
          `\\frac{(${a}-1)e^{${a}}-1}{${a ** 2}}`, `\\frac{${a}e^{${a}}+1}{${a ** 2}}`].map(math),
        [value, wrongFactor, wrongSign, wrongCoefficient], () => value,
        [`分部积分：${math(`\\int xe^{${a}x}\\,dx=\\frac{xe^{${a}x}}{${a}}-\\frac{e^{${a}x}}{${a ** 2}}`)}。`,
          `代入 $0$ 与 $1$：上限给出 ${math(`\\frac{e^{${a}}}{${a}}-\\frac{e^{${a}}}{${a ** 2}}`)}，下限给出 ${math(`-\\frac{1}{${a ** 2}}`)}。`,
          `合并得 ${math(`\\frac{(${a}-1)e^{${a}}+1}{${a ** 2}}`)}。`],
        ['分部积分第二项的符号写反。', '遗漏了下限处的常数项。', '把 $e^{ax}$ 求积分时的分母系数记错。'])
    }),
]
