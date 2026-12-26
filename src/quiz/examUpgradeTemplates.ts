import { exam, fraction, labels, math, primitives, values } from './examTemplateSupport'

const add = exam

export const UPGRADE_TEMPLATES = [
  add('c112-recurrence-rational', 1, '数列极限', 'exam', '有理递推取倒数化为等差数列',
    { a: [3, 4, 5, 6, 7, 8, 9, 10] }, ({ a }) =>
      values(`设 ${math(`x_1=\\frac{1}{${a}},\\ x_{n+1}=\\frac{${a}x_n}{1+x_n}`)}，求 ${math('\\lim_{n\\to\\infty}x_n')}。`,
        [a - 1, [a - 1, a], [a, a + 1], [1, a]], () => a - 1,
        [`令 ${math(`y_n=1/x_n`)}，则 ${math(`y_{n+1}=\\frac{1+y_n}{${a}}`)}，不动点为 ${math(`y_*=\\frac{1}{${a - 1}}`)}，所以 ${math(`y_{n+1}-y_*=\\frac{1}{${a}}(y_n-y_*)`)}。`,
          `误差按公比 ${math(`1/${a}`)} 衰减，故 ${math(`y_n\\to\\frac{1}{${a - 1}}`)}，原数列极限为 ${math(String(a - 1))}。`],
        ['直接令相邻项相等却未说明收敛。', '递推取倒数时漏掉分子中的一。', '把倒数的极限误当作原数列极限。']), 3),

  add('c112-riemann-sum', 1, '极限存在准则', 'exam', '黎曼和转化为定积分',
    { a: [1, 2, 3, 4, 5, 6, 7, 8] }, ({ a }) =>
      labels(`求 ${math(`\\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{k=1}^{n}\\frac{k/n}{1+${a}(k/n)^2}`)}。`,
        [`${math(`\\frac{\\ln(1+${a})}{${2 * a}}`)}`, `${math(`\\frac{1}{${2 * a}}`)}`, '1', `${math(`\\frac{\\ln ${a}}{${2 * a}}`)}`],
        [Math.log(1 + a) / (2 * a), 1 / (2 * a), 1, Math.log(a) / (2 * a)], () => Math.log(1 + a) / (2 * a),
        [`把和式写成 ${math(`\\frac{1}{n}\\sum_{k=1}^{n}f(k/n)`)}，其中 ${math(`f(t)=\\frac{t}{1+${a}t^2}`)} 在 ${math('[0,1]')} 上连续。`,
          `由黎曼和极限，原式等于 ${math(`\\int_0^1\\frac{t}{1+${a}t^2}\\,dt=\\frac{1}{${2 * a}}\\ln(1+${a})`)}。`],
        ['只数项数而忽略每个分式中的 k/n。', '把黎曼和误当作几何级数。', '漏掉换元 u=1+at² 的系数。'])),

  add('c112-limit-branch-family', 1, '函数极限', 'exam', '参数分支切换三类极限主部',
    { s: [0, 1, 2], a: [2, 3, 4] }, ({ s, a }) => {
      if (s === 0) return values(`求 ${math(`\\lim_{x\\to0}\\frac{e^{${a}x}-1-${a}x}{x^2}`)}。`,
        [[a * a, 2], [a, 2], [a * a, 1], 0], () => a * a / 2,
        [`由 ${math(`e^{${a}x}=1+${a}x+\\frac{${a}^2}{2}x^2+O(x^3)`)}，分子为 ${math(`\\frac{${a}^2}{2}x^2+O(x^3)`)}。`,
          `分子、分母同除以 ${math('x^2')}，余项趋于零，故极限为 ${math(`\\frac{${a}^2}{2}`)}。`], ['漏掉展开式中的二分之一。', '把一次项系数当作二阶系数。', '分母少了一个 x。'])
      if (s === 1) return values(`求 ${math(`\\lim_{x\\to0}\\frac{\\ln(1+${a}x)-${a}x}{x^2}`)}。`,
        [[-a * a, 2], [a * a, 2], [-a, 2], 1], () => -a * a / 2,
        ['对数展开到二阶，线性项抵消后留下负的二次项。'], ['对数二阶项符号错误。', '漏掉二分之一。', '把线性项当成了主项。'])
      return values(`当 ${math('x\\to0')} 时，${math(`1-\\cos(${a}x^2)`)} 是 ${math('x')} 的几阶无穷小？`,
        [4, 2, 3, 1], () => 4,
        ['由半角公式，主部为 a²x⁴/2，故阶数为四。'], ['只看到余弦内的平方。', '把余弦差当作一阶。', '复合幂次计算错误。'])
    }),

  add('c112-higher-sine', 2, '高阶导数', 'exam', '泰勒主部求复合正弦高阶导数',
    { a: [2, 3, 4, 5], b: [0, 1, 2] }, ({ a, b }) =>
      values(`设 ${math(`y=(x+${b})x^2\\sin(${a}x)`)}，则 ${math('y^{(4)}(0)')} 等于`,
        [24 * a, 6 * a, 24 * a * a, 0], () => 24 * a,
        [`${math(`\\sin(${a}x)=${a}x+O(x^3)`)}，故 ${math(`(x+${b})x^2\\sin(${a}x)=${a}x^4+${b*a}x^3+O(x^5)`)}。`,
          `与泰勒系数比较，${math(`y^{(4)}(0)=4!\\cdot${a}=${24 * a}`)}。`],
        ['把三阶导数与四阶导数混淆。', '正弦展开漏掉一次项系数 a。', '把 a 误平方。']), 3),

  add('c112-piecewise-exponential-param', 2, '函数连续性', 'exam', '分段可导性反求连续取值与导数',
    { a: [2, 3, 4, 5], b: [1, 2, 3] }, ({ a, b }) =>
      labels(`设 ${math(`f(x)=\\frac{e^{${a}x}-1-${b}x}{x}\\ (x\\ne0)`)}，${math('f(0)=c')}。若 ${math('f')} 在 ${math('x=0')} 处可导，则`,
        [`${math(`c=${a - b},\\ f'(0)=\\frac{${a * a}}{2}`)}`,
          `${math(`c=${a},\\ f'(0)=\\frac{${a * a + 2}}{2}`)}`,
          `${math(`c=${b},\\ f'(0)=${a * a + 1}`)}`,
          `${math(`c=${a + 1},\\ f'(0)=${a}`)}`],
        [0, 1, 2, 3], () => 0,
        [`连续要求 ${math(`c=\\lim_{x\\to0}\\frac{e^{${a}x}-1-${b}x}{x}=${a - b}`)}。`,
          `按导数定义，${math(`f'(0)=\\lim_{h\\to0}\\frac{e^{${a}h}-1-${b}h-ch}{h^2}`)}。代入 ${math(`c=${a - b}`)} 后，分子的一次项抵消，二次主项为 ${math(`\\frac{${a * a}}{2}h^2`)}，故导数为 ${math(`\\frac{${a * a}}{2}`)}。`],
        ['只满足连续而未保证差商有限。', '把 c 误取为分子的常数项。', '忽略一次项必须抵消的条件。']), 3),

  add('c112-mvt-cubic', 3, '拉格朗日中值定理', 'intermediate', '含参三次函数中值点反解',
    { a: [1, 2, 3, 4, 5, 6, 7, 8] }, ({ a }) =>
      labels(`对 ${math(`f(x)=x^3+${a}x`)} 在 ${math('[0,1]')} 上使用拉格朗日中值定理，则中值点 ${math('\\xi')} 为`,
        [math('\\frac{1}{\\sqrt3}'), math('\\frac12'), math('\\frac13'), math('\\frac23')],
        [1 / Math.sqrt(3), 1 / 2, 1 / 3, 2 / 3], () => 1 / Math.sqrt(3),
        [`割线斜率为 ${math(`\\frac{f(1)-f(0)}{1}=${1 + a}`)}，而 ${math(`f'(x)=3x^2+${a}`)}。`,
          `令 ${math(`3\\xi^2+${a}=${1 + a}`)}，得 ${math('3\\xi^2=1')}，即 ${math('\\xi=\\frac{1}{\\sqrt3}')}，它确在 ${math('(0,1)')} 内。`],
        ['把导数当作割线斜率。', '解方程时漏掉平方。', '把端点误当作中值点。']), 3),

  add('c112-oblique-asymptote', 3, '渐近线', 'intermediate', '斜渐近线与竖直渐近线分离',
    { a: [1, 2, 3], c: [1, 2, 3], b: [1, 2] }, ({ a, c, b }) => {
      const intercept = a + b * c
      const line = (value: number) => `${math(`y=${b}x${value < 0 ? '-' : '+'}${Math.abs(value)}`)}`
      return labels(`函数 ${math(`f(x)=\\frac{${b}x^2${a < 0 ? '-' : '+'}${Math.abs(a)}x}{x-${c}}`)} 的斜渐近线是`,
        [line(intercept), line(a), line(intercept + 1), line(intercept + 2)],
        [0, 1, 2, 3], () => 0,
        [`作多项式除法：${math(`f(x)=${b}x+${intercept}+\\frac{${c * intercept}}{x-${c}}`)}。`,
          `当 ${math(`x\\to\\pm\\infty`)} 时最后一项趋于零，故斜渐近线为 ${math(`y=${b}x+${intercept}`)}。`],
        ['只保留一次商而漏掉常数。', '把分子一次项系数误当作渐近线常数。', '混淆竖直渐近线与斜渐近线。'])
    }, 3),

  add('c112-variable-upper-limit', 4, '原函数与不定积分', 'exam', '积分参数与被积函数同时含参',
    { a: [1, 2, 3, 4, 5, 6, 7, 8], b: [1, 2] }, ({ a, b }) =>
      labels(`设 ${math(`F(x)=\\int_0^{${a}}(x-t)e^{-${b}t^2}\\,dt`)}，则 ${math("F'(a)")} 等于`,
        [`${math(`\\int_0^a e^{-${b}t^2}\\,dt`)}`, `${math(`a e^{-${b}a^2}`)}`,
          `${math(`\\int_0^a(a-t)e^{-${b}t^2}\\,dt`)}`, '0'].map(x => x),
        [0, 1, 2, 3], () => 0,
        [`拆分得 ${math(`F(x)=x\\int_0^{${a}} e^{-${b}t^2}dt-\\int_0^{${a}} t e^{-${b}t^2}dt`)}。`,
          `第一项使用乘积法则，因积分上限固定，导数为 ${math(`\\int_0^{${a}} e^{-${b}t^2}dt`)}；第二项与 ${math('x')} 无关，导数为零。故 ${math(`F'(a)=\\int_0^{${a}} e^{-${b}t^2}dt`)}。`],
        ['把关于 x 的积分误当作关于 a 的变限积分。', '对固定上限 a 求导而多出边界项。', '把被积函数中的 x 误当作积分变量。'])),

  add('c112-rational-root-integral', 4, '有理函数积分', 'exam', '根号三次幂原函数验证',
    { a: [2, 3, 4, 5, 6, 7, 8, 9] }, ({ a }) =>
      primitives(`求 ${math(`\\int\\frac{dx}{(x^2+${a * a})^{3/2}}`)}。`,
        [`\\frac{x}{${a * a}\\sqrt{x^2+${a * a}}}`,
          `\\frac{1}{\\sqrt{x^2+${a * a}}}`,
          `\\frac{1}{${a * a}\\sqrt{x^2+${a * a}}}`,
          `\\ln|x+\\sqrt{x^2+${a * a}}|`],
        (i, x) => [
          x / (a * a * Math.sqrt(x * x + a * a)),
          1 / Math.sqrt(x * x + a * a),
          1 / (a * a * Math.sqrt(x * x + a * a)),
          Math.log(Math.abs(x + Math.sqrt(x * x + a * a))),
        ][i], x => 1 / Math.pow(x * x + a * a, 1.5),
        [`令 ${math(`x=${a}\\tan t`)}，则 ${math(`dx=${a}\\sec^2t\\,dt`)}，分母化为 ${math(`${a ** 3}\\sec^3t`)}。`,
          `积分化为 ${math(`\\frac{1}{${a * a}}\\int\\cos t\\,dt=\\frac{\\sin t}{${a * a}}+C`)}，由 ${math(`\\sin t=\\frac{x}{\\sqrt{x^2+${a * a}}}`)} 回代。`],
        ['三角换元后漏掉 a 的幂次。', '把原函数误写成一阶根号。', '把原函数的分子 x 误换成 1。'], [0.31, 0.73, 1.19])),

  add('c112-improper-log-power', 4, '积分方法选择', 'exam', '含参对数反常积分与伽马初等值',
    { a: [1, 2, 3, 4, 5], b: [1, 2] }, ({ a, b }) => {
      let factorial = 1
      for (let index = 2; index <= b; index++) factorial *= index
      return values(`设 ${math(`a>0`)}，计算 ${math(`\\int_0^1 x^{${a - 1}}(-\\ln x)^{${b}}\\,dx`)}。`,
        [[factorial, Math.pow(a, b + 1)], [factorial + 1, Math.pow(a, b + 1)], [factorial + 2, Math.pow(a, b + 1)], [factorial + 4, Math.pow(a + 1, b + 2)]],
        () => factorial / Math.pow(a, b + 1),
        [`令 ${math(`u=-\\ln x`)}，则 ${math(`x=e^{-u}`)}、${math(`dx=-e^{-u}du`)}，积分变为 ${math(`\\int_0^\\infty u^{${b}}e^{-${a}u}du`)}。`,
          `令 ${math(`v=${a}u`)}，再对整数 ${b} 分部积分，得 ${math(`\\frac{${b}!}{${a}^{${b + 1}}}`)}。`],
        ['换元时漏掉 e^{-u}。', '缩放变量时漏掉 a 的幂次。', '把 b! 误写成 b。'])
    }),
]

/** C.1.2 历史冻结快照：仅用于恢复旧随机试卷，不再参与新组卷。 */
export const FROZEN_UPGRADE_TEMPLATES = [
  add('c112-recurrence-rational', 1, '数列极限', 'exam', '有理递推取倒数化为等差数列',
    { a: [3, 4, 5, 6, 7, 8, 9, 10] }, ({ a }) =>
      values(`设 ${math(`x_1=\\frac{1}{${a}},\\ x_{n+1}=\\frac{${a}x_n}{1+x_n}`)}，求 ${math("\\lim_{n\\to\\infty}x_n")}。`,
        [[a - 1, a], [a, a + 1], [1, a], a - 1],
        () => (a - 1) / a,
        [`令 ${math(`y_n=1/x_n`)}，则 ${math(`y_{n+1}=\\frac{1+y_n}{${a}}`)}，不动点为 ${math(`y_*=\\frac{1}{${a - 1}}`)}，所以 ${math(`y_{n+1}-y_*=\\frac{1}{${a}}(y_n-y_*)`)}。`,
          `误差按公比 ${math(`1/${a}`)} 衰减，故 ${math(`y_n\\to\\frac{1}{${a - 1}}`)}，原数列极限为 ${math(fraction([a - 1, a]))}。`],
        ['直接令相邻项相等却未说明收敛。', '递推取倒数时漏掉分子中的一。', '把倒数的极限误当作原数列极限。'])),

  add('c112-higher-sine', 2, '高阶导数', 'exam', '泰勒主部求复合正弦高阶导数',
    { a: [2, 3, 4, 5], b: [0, 1, 2] }, ({ a, b }) =>
      values(`设 ${math(`y=(x+${b})x^2\\sin(${a}x)`)}，则 ${math("y^{(4)}(0)")} 等于`,
        [24 * a, 6 * a, 24 * a * a, 0],
        () => 24 * a,
        [`${math(`\\sin(${a}x)=${a}x+O(x^3)`)}，故 ${math(`(x+${b})x^2\\sin(${a}x)=${a}x^4+${b * a}x^3+O(x^6)`)}。`,
          `与泰勒系数比较，${math(`y^{(4)}(0)=4!\\cdot${a}=${24 * a}`)}。`],
        ['把三阶导数与四阶导数混淆。', '正弦展开漏掉一次项系数 a。', '把 a 误平方。'])),

  add('c112-piecewise-exponential-param', 2, '函数连续性', 'exam', '分段可导性反求两个参数',
    { a: [2, 3, 4, 5], b: [1, 2, 3] }, ({ a, b }) =>
      labels(`设 ${math(`f(x)=\\frac{e^{${a}x}-1-${b}x}{x}\\ (x\\ne0)`)}，${math("f(0)=c")}。若 ${math("f")} 在 ${math("x=0")} 处可导，则`,
        [`${math(`b=${a},\\ c=0,\\ f'(0)=\\frac{${a * a}}{2}`)}`,
          `${math(`b=${a},\\ c=${a},\\ f'(0)=\\frac{${a * a}}{2}`)}`,
          `${math(`b=0,\\ c=${a},\\ f'(0)=${a}`)}`,
          `${math(`b=${a + 1},\\ c=${a},\\ f'(0)=\\frac{${a * a}}{2}`)}`],
        [0, 1, 2, 3], () => 0,
        [`连续要求 ${math(`c=\\lim_{x\\to0}\\frac{e^{${a}x}-1-${b}x}{x}=${a - b}`)}。`,
          `按导数定义，${math(`f'(0)=\\lim_{h\\to0}\\frac{e^{${a}h}-1-${b}h-ch}{h^2}`)}。分子一次项系数为 ${math(`${a - b}-c`)}，有限极限必须先使它为零。`,
          `联立得 ${math(`b=${a}`)}、${math("c=0")}；此时分子二次主项为 ${math(`\\frac{${a * a}}{2}h^2`)}，故导数为 ${math(`\\frac{${a * a}}{2}`)}。`],
        ['只满足连续而未保证差商有限。', '把 c 误取为分子的常数项。', '忽略一次项必须抵消的条件。'])),

  add('c112-mvt-cubic', 3, '拉格朗日中值定理', 'advanced', '含参三次函数中值点反解',
    { a: [1, 2, 3, 4, 5, 6, 7, 8] }, ({ a }) =>
      labels(`对 ${math(`f(x)=x^3+${a}x`)} 在 ${math("[0,1]")} 上使用拉格朗日中值定理，则中值点 ${math("\\xi")} 为`,
        [math(`\\frac{1}{\\sqrt{${1 + a}}}`), math(`\\frac{1}{\\sqrt{${a}}}`), math(`\\frac{1}{${a + 1}}`), math(`\\frac{1}{${a + 2}}`)],
        [0, 1, 2, 3], () => 0,
        [`割线斜率为 ${math(`\\frac{f(1)-f(0)}{1}=${1 + a}`)}，而 ${math(`f'(x)=3x^2+${a}`)}。`,
          `令 ${math(`3\\xi^2+${a}=${1 + a}`)}，得 ${math(`\\xi=\\frac{1}{\\sqrt{${1 + a}}}`)}，它确在 ${math("(0,1)")} 内。`],
        ['把导数当作割线斜率。', '解方程时漏掉平方。', '把端点误当作中值点。'])),

  add('c112-oblique-asymptote', 3, '渐近线', 'advanced', '斜渐近线与竖直渐近线分离',
    { a: [1, 2, 3], c: [1, 2, 3], b: [1, 2] }, ({ a, c, b }) =>
      labels(`函数 ${math(`f(x)=\\frac{${b}x^2${a < 0 ? "-" : "+"}${Math.abs(a)}x}{x-${c}}`)} 的斜渐近线是`,
        [`${math(`y=${b}x${a + b * c < 0 ? "-" : "+"}${Math.abs(a + b * c)}`)}`,
          `${math(`y=x${a < 0 ? "-" : "+"}${Math.abs(a)}`)}`,
          `${math(`y=${b}x+${c}`)}`,
          `${math(`y=${b}x${a + b * c < 0 ? "-" : "+"}${Math.abs(a + b * c + b)}`)}`],
        [0, 1, 2, 3], () => 0,
        [`作多项式除法：${math(`f(x)=${b}x+${a + b * c}+\\frac{${c * (a + b * c)}}{x-${c}}`)}。`,
          `当 ${math(`x\\to\\pm\\infty`)} 时最后一项趋于零，故斜渐近线为 ${math(`y=${b}x+${a + b * c}`)}。`],
        ['只保留一次商而漏掉常数。', '把分子一次项系数误当作渐近线常数。', '混淆竖直渐近线与斜渐近线。'])),
]
