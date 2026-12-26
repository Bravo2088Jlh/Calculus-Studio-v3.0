import { exam, fraction, labels as baseLabels, math } from './examTemplateSupport'

const add = exam
const choices = [0, 1, 2, 3] as const

const addV3 = (id: string, chapter: 1 | 2 | 3 | 4, topic: string,
  difficulty: 'basic' | 'intermediate' | 'advanced' | 'exam', structure: string,
  domain: Parameters<typeof exam>[5], build: Parameters<typeof exam>[6]) =>
  exam(id, chapter, topic, difficulty, structure, domain, build, 3)

/** 四条易错点合并为三条反馈，以符合四选一题目的 reasons 契约。 */
function labels(...args: Parameters<typeof baseLabels>) {
  const [stem, options, semantics, expected, explanation, errors] = args
  return baseLabels(stem, options, semantics, expected, explanation,
    [errors[0], errors[1], errors[2] + errors[3]])
}

/** 分类题让正确结论固定位于 A，避免验证器和题型约定把选项位置写死。 */
function leading(...args: Parameters<typeof baseLabels>) {
  const [stem, options, semantics, expected, explanation, errors] = args
  const index = expected()
  return labels(stem, [options[index], ...options.filter((_, i) => i !== index)],
    [0, 1, 2, 3], () => 0, explanation, errors)
}

/** 14 个机械闭卷模板的结构替代；旧模板及其答案保持不动。 */
export const STRUCTURE_UPGRADE_TEMPLATES = [
  addV3('c112-structure-existence-abs', 1, '极限存在准则', 'intermediate',
    '分段线性函数左右极限与连续性的等价类判定', { a: [3, 4], c: [1, 2], b: [-2, -1, 1, 2], d: [-2, -1, 1, 2] },
    ({ a, c, b, d }) => {
      const equal = b === d
      const options = equal ? [
        math(`(${b},${b}),\\ f\\text{ 在 }0\\text{ 连续}`),
        math(`(${b},${b}),\\ f\\text{ 在 }0\\text{ 为跳跃间断}`),
        math(`(${b},${b}),\\ f\\text{ 在 }0\\text{ 为可去间断}`),
        math(`(${b},${b}),\\ f\\text{ 在 }0\\text{ 为无穷间断}`),
      ] : [
        math(`(${b},${d}),\\ f\\text{ 在 }0\\text{ 不连续}`),
        math(`(${b},${b}),\\ f\\text{ 在 }0\\text{ 连续}`),
        math(`(${d},${b}),\\ f\\text{ 在 }0\\text{ 不连续}`),
        math(`(${d},${d}),\\ f\\text{ 在 }0\\text{ 连续}`),
      ]
      return leading(
        `设 ${math(`f(x)=\\begin{cases}${a}x${b < 0 ? '-' : '+'}${Math.abs(b)},&x<0,\\\\${c}x${d < 0 ? '-' : '+'}${Math.abs(d)},&x\\ge0.\\end{cases}`)}。哪一项正确给出 ${math('f(0^-),f(0^+)')} 与连续性？`,
        options, choices, () => 0,
        [
          `左段是连续线性函数，故 ${math(`f(0^-)=${b}`)}；右段在分界点的取值和右极限都为 ${math(`${c}\\cdot0+${d}=${d}`)}。`,
          `双侧极限存在当且仅当 ${math(`${b}=${d}`)}。极限值还必须等于 ${math(`f(0)=${d}`)}，所以此时连续，否则为跳跃间断。`,
          `两段斜率分别为 ${math(String(a))} 与 ${math(String(c))}，但连续性只比较函数值，不要求左右斜率相等。`,
        ],
        ['把右段在一次项处的函数值漏掉了。', '只比较两段斜率，没有比较分界点函数值。', '把左右极限的次序颠倒。', '双侧极限存在并不自动保证连续。'])
    }),

  addV3('c112-structure-existence-piecewise', 1, '函数极限', 'intermediate',
    '左右极限匹配反求参数并区分可去间断与连续', { a: [2, 3], b: [1, 2], c: [-2, -1, 1, 2] },
    ({ a, b, c }) => labels(
      `设 ${math(`f(x)=\\begin{cases}${a}x+\\lambda,&x<0,\\\\${b}x^2${c < 0 ? '-' : '+'}${Math.abs(c)},&x>0,\\end{cases}\\quad f(0)=${c + 1}`)}。若 ${math('f(0^-)=f(0^+)')}，则 ${math('(\\lambda,\\text{间断类型})')} 为？`,
      [math(`(${c},\\text{可去间断})`), math(`(${c},\\text{连续})`),
        math(`(${-c},\\text{跳跃间断})`), math(`(0,\\text{无穷间断})`)],
      choices, () => 0,
      [
        `左侧极限为 ${math('\\lambda')}，右侧极限为 ${math(`${b}\\cdot0^2${c < 0 ? '-' : '+'}${Math.abs(c)}=${c}`)}，故匹配条件为 ${math(`\\lambda=${c}`)}。`,
        `此时左右极限相等且有限，但 ${math(`f(0)=${c + 1}\\ne${c}`)}，间断仅来自单点函数值与极限不符。`,
        `把该点的函数值改为 ${math(String(c))} 即连续；这与两侧极限不相等的跳跃间断不同。`,
      ],
      ['匹配参数后没有继续检查单独给定的函数值。', '左右极限相等并不意味着原函数已经连续。', '参数移项后符号写反。', '两侧极限均为有限值，不可能形成无穷间断。'])),

  addV3('c112-structure-sequence-recurrence', 1, '数列极限', 'exam',
    '线性递推误差按公比演化并跨越公比绝对值一分类', { p: [-4, -2, -1, 0, 1, 2, 4], q: [2, 3, 4], b: [1, 2] },
    ({ p, q, b }) => {
      let expected = 0
      if (Math.abs(p) > q) expected = 1
      else if (p === -q) expected = 2
      else if (p === q) expected = 3
      return leading(
        `设 ${math(`x_1=${b + 1},\\ x_{n+1}=\\frac{${p}}{${q}}x_n+\\left(1-\\frac{${p}}{${q}}\\right)${b}`)}。关于 ${math('\\lim_{n\\to\\infty}x_n')}，哪项正确？`,
        ['存在，且等于 ' + math(String(b)), '不存在，且数列无界', '不存在，但有界振荡', '存在，且等于 ' + math(String(b + 1))],
        choices, () => expected,
        [
          `令 ${math(`y_n=x_n-${b}`)}，则 ${math(`y_{n+1}=\\frac{${p}}{${q}}y_n`)}，且 ${math('y_1=1')}，所以 ${math(`y_n=\\left(\\frac{${p}}{${q}}\\right)^{n-1}`)}。`,
          `比较 ${math(`|p|=${Math.abs(p)}`)} 与 ${math(`q=${q}`)}：小于时几何误差趋于零，极限为 ${math(String(b))}；大于时绝对值无界。`,
          `等于 ${math('1')} 时误差恒为 ${math('1')}，从第二项起 ${math(`x_n\\equiv${b + 1}`)}，极限为 ${math(String(b + 1))}；等于 ${math('-1')} 时误差在 ${math('\\pm1')} 间振荡，极限不存在。公比为零时第二项起误差恒为零，也属于收敛分支。`,
        ],
        ['只解不动点方程，没有检查误差是否衰减。', '把公比等于一误判为发散。', '把公比等于负一看成无界。', '误把有界振荡当作收敛。'])
    }),

  add('c112-structure-limit-radical', 1, '函数极限', 'exam',
    '右单侧根式定义域与首项符号决定零或无穷极限', { a: [-4, -3, -2, -1, 0, 2, 3, 4] },
    ({ a }) => leading(
      `求 ${math(`\\lim_{x\\to0^+}\\frac{\\sqrt{1+${a}x}-1}{x\\sqrt{x}}`)}。`,
      [math('0'), math('+\\infty'), math('-\\infty'), math('\\text{不存在（函数值振荡）}')],
      [0, 1, 2, 3], () => a === 0 ? 0 : a > 0 ? 1 : 2,
      [
        `当 ${math('x\\to0^+')} 时，根式在零附近有定义。乘以共轭并约去 ${math('x')}，原式等于 ${math(`\\frac{${a}}{\\sqrt{x}(\\sqrt{1+${a}x}+1)}`)}。`,
        `共轭和趋于 ${math('2')}，故极限类型由 ${math(`\\frac{${a}}{2\\sqrt{x}}`)} 决定。`,
        a === 0 ? '此时分子在定义域内恒为零，所以极限为零。' : a > 0 ? '参数为正，右极限为正无穷。' : '参数为负，右极限为负无穷；这不是双侧不存在。',
      ],
      ['直接代入得到未定式，误判为零。', '忽略右单侧条件下根式的实数定义域。', '参数为负时把无穷符号写反。', '有理化后只剩单调的幂次项，没有振荡。'])),

  add('c112-structure-chain-trig', 2, '复合函数求导', 'exam',
    '链式法则与倍角恒等式实现全局导数抵消', { a: [2, 3, 4, 5], b: [1, 2, 3, 4] },
    ({ a, b }) => labels(
      `设 ${math(`f(x)=${a}\\sin^2(${b}x)+c\\cos(${2 * b}x)`)}。$f$ 为常函数的充要条件及该常数为？`,
      [math(`c=${fraction([a, 2])},\\ f\\equiv${fraction([a, 2])}`), math(`c=-${fraction([a, 2])},\\ f\\equiv${fraction([a, 2])}`),
        math(`c=${fraction([a, 2])},\\ f\\equiv0`), math(`c=${a},\\ f\\equiv${fraction([a, 2])}`)],
      choices, () => 0,
      [
        `链式法则得 ${math(`f'(x)=${2 * a * b}\\sin(${b}x)\\cos(${b}x)-${2 * b}c\\sin(${2 * b}x)`)}。`,
        `用 ${math(`\\sin(${2 * b}x)=2\\sin(${b}x)\\cos(${b}x)`)}，得 ${math(`f'(x)=2b(${a}-2c)\\sin(${b}x)\\cos(${b}x)`)}。`,
        `正弦与余弦的乘积不恒为零，故必须且只需 ${math(`c=\\frac{${a}}2`)}。代回并用 ${math(`\\cos(2u)=1-2\\sin^2u`)}，函数恒为 ${math(`\\frac{${a}}2`)}。`,
      ],
      ['链式求导时漏掉二倍角内层的系数。', '把抵消条件中的符号写反。', '只令导数在零点为零，误以为函数恒为常数。', '倍角公式中的因子二重复计算。'])),

  addV3('c112-structure-parametric-first', 2, '参数方程求导', 'exam',
    '双速度零奇点用约去参数后的局部支判定切线', { p: [2, 3], r: [1, 2, 3, 4] },
    ({ p, r }) => {
      const q = p + r
      return labels(
      `参数曲线 ${math(`x=2t^${p},\\ y=2t^${q}`)} 在 ${math('t=0')} 对应点处的切线是？`,
      [math('y=0'), math('x=0'), math('\\text{无切线，因为两个速度均为零}'), math(`y=${fraction([q, p])}x`)],
      choices, () => 0,
      [
        `在 ${math('t=0')} 处位置为 ${math('(0,0)')}，且 ${math("x'(0)=y'(0)=0")}，不能直接作速度向量商。`,
        `当 ${math('t\\ne0')} 时 ${math(`\\frac{dy}{dx}=\\frac{${2*q}t^{${q-1}}}{${2*p}t^{${p-1}}}=\\frac{${q}}{${p}}t^{${r}}`)}，从两侧趋近时均趋于零。`,
        `消去参数得 ${math(`y^2=2^{${fraction([-2 * r, p])}}x^{${fraction([2 * q, p])}}`)}。由于 ${math(`${q}>${p}`)}，原点附近两支均以 ${math('y=0')} 为切线；这是尖点，但切线存在。`,
      ],
      ['横坐标为零不代表切线竖直。', '两个速度同时为零只说明需进一步分析。', '约去参数前漏除了公共参数。', '把尖点误认为没有切线。'])
    }),

  add('c112-structure-continuity-match', 2, '函数连续性', 'exam',
    '分段多项式函数值一二阶导数三重匹配', { b: [2, 3], c: [3, 4], d: [5, 7] },
    ({ b, c, d }) => leading(
      `设 ${math(`f(x)=\\begin{cases}2(x-1)^2+\\lambda(x-1)+\\mu,&x<1,\\\\${b}(x-1)^3+2(x-1)^2+${c}(x-1)+${d},&x\\ge1.\\end{cases}`)}。若 ${math('f')} 在 ${math('x=1')} 处二阶连续可导，则 ${math('(\\lambda,\\mu)')} 为？`,
      [math(`(${c},${d})`), math(`(2,${d})`), math(`(${c},2)`), math('(2,2)')],
      choices, () => 0,
      [
        `记 ${math('u=x-1')}。两段在 ${math('u=0')} 的函数值分别为 ${math('\\mu')} 与 ${math(String(d))}，连续要求 ${math(`\\mu=${d}`)}。`,
        `左右一阶导数分别为 ${math('\\lambda')} 与 ${math(String(c))}，故 ${math('C^1')} 已要求 ${math(`\\lambda=${c}`)}。`,
        `左右二阶导数分别为 ${math('4')} 与 ${math('4')}，二次项已经匹配；右段三次项在分界点的一、二阶导数均为零，不增加匹配条件。`,
      ],
      ['只匹配函数值，遗漏一阶导数。', '把右侧常数项误放到一次项系数中。', '把左右二阶导数混淆。', '没有使用右段二阶导数为四这一条件。'])),

  addV3('c112-structure-implicit-second-exam', 2, '隐函数求导', 'exam',
    '含交叉项隐曲线二阶导数通分与配方', { a: [2, 3, 4, 5], b: [1, 2, 3] },
    ({ a, b }) => {
      const p = 2 + b, q = 2 * a + b
      const n = q * q - b * p * q + a * p * p
      const answer = -2 * n / (q ** 3)
      const signed = (numerator: number, denominator: string) =>
        math(`${numerator < 0 ? '-' : ''}\\frac{${Math.abs(numerator)}}{${denominator}}`)
      return labels(
        `由 ${math(`x^2+${a}y^2+${b}xy=${1 + a + b}`)} 确定 ${math('y=y(x)')}，且 ${math('y(1)=1')}。求 ${math("y''(1)")}。`,
        [signed(-2 * n, `${q}^3`), math(`-\\frac{${2*(q*q+a*p*p)}}{${q}^3}`),
          signed(2 * n, `${q}^3`), signed(-2 * n, `${q}^2`)],
        [answer, -2 * (q * q + a * p * p) / (q ** 3), 2 * n / (q ** 3), -2 * n / (q * q)], () => answer,
        [
          `令 ${math('F(x,y)=x^2+ay^2+bxy-(1+a+b)')}。在 ${math('(1,1)')} 处 ${math(`F_y=${q}>0`)}，隐函数定理适用。`,
          `一次求导并用 ${math(`F_x=${p}`)}，得 ${math(`y'=-\\frac{${p}}{${q}}`)}。`,
          `再次求导：${math(`F_{xx}+2F_{xy}y'+F_{yy}(y')^2+F_y y''=0`)}。代入 ${math(`F_{xx}=2,F_{xy}=${b},F_{yy}=${2 * a}`)}，通分得 ${math(`y''=-\\frac{2(${q}^2-${b}\\cdot${p}\\cdot${q}+${a}\\cdot${p}^2)}{${q}^3}`)}，即所给结果。`,
        ],
        ['第二次求导时漏掉混合偏导产生的交叉项。', '把一阶导数平方后的负号遗漏。', '移项后二阶导数的符号写反。', `通分后漏掉分母中的一个 ${q}。`])
    }),

  addV3('c112-structure-monotone-root-count', 3, '函数单调性', 'exam',
    '三次方程驻点符号表同时判定根数重根与区间定位', { q: [-4, -3, -2, -1, 0, 1, 2, 3, 4] },
    ({ q }) => {
      const expected = q < -2 || q > 2 ? 3 : q === -2 ? 2 : q === 2 ? 1 : 0
      const oneRoot = q > 2 ? '(-\\infty,-1)' : '(1,+\\infty)'
      return leading(
        `方程 ${math(`x^3-3x${q < 0 ? '-' : '+'}${Math.abs(q)}=0`)} 的实根情况是？`,
        [math('3\\text{ 个不同单根，分别位于 }(-\\infty,-1),(-1,1),(1,+\\infty)'),
          math('2\\text{ 个不同实根：}x=1\\text{ 为二重根，}x=-2\\text{ 为单根}'),
          math('2\\text{ 个不同实根：}x=-1\\text{ 为二重根，}x=2\\text{ 为单根}'),
          math(`1\\text{ 个单根，位于 }${oneRoot}`)],
        choices, () => expected,
        [
          `导数 ${math("P'(x)=3(x^2-1)")}，故在 ${math('(-\\infty,-1)')} 与 ${math('(1,+\\infty)')} 递增，在 ${math('(-1,1)')} 递减。`,
          `局部极大值与极小值分别为 ${math(`P(-1)=${q + 2}`)}、${math(`P(1)=${q - 2}`)}。当 ${math('-2<q<2')} 时两者异号，三个单调区间各有一根。`,
          q === 2 ? '此时极小值为零，x=1 为二重根；因式分解为 (x-1)^2(x+2)，另一单根为 -2。' : q === -2 ? '此时极大值为零，x=-1 为二重根；因式分解为 (x+1)^2(x-2)，另一单根为 2。' : q > 2 ? '两个驻点函数值均为正，仅在最左侧单调区间由负到正穿过一根。' : q < -2 ? '两个驻点函数值均为负，仅在最右侧单调区间由负到正穿过一根。' : '三个驻点区间内的端点符号确保三根各居其所，且导数在三个根处均不为零。',
        ],
        ['只数导数零点，没有比较函数值符号。', '把重根算作两个不同实根。', '达到阈值的驻点处恰有重根。', '由一个根的存在性误推只有一根。'])
    }),

  add('c112-structure-mvt-reciprocal', 3, '拉格朗日中值定理', 'exam',
    '中值方程为偶函数方程时检验全部开区间解', { a: [1, 2, 3, 4, 5, 6, 7, 8] },
    ({ a }) => labels(
      `对 ${math(`f(x)=x^3-3x`)} 在 ${math(`[-${a},${a}]`)} 上应用拉格朗日中值定理。中值点的正确集合是？`,
      [math(`2\\text{ 个：}\\xi=\\pm\\frac{${a}}{\\sqrt3}`), math(`1\\text{ 个：}\\xi=\\frac{${a}}{\\sqrt3}`),
        math(`1\\text{ 个：}\\xi=-\\frac{${a}}{\\sqrt3}`), math('\\text{无穷多个}')],
      choices, () => 0,
      [
        `多项式满足定理条件。割线斜率为 ${math(`\\frac{f(${a})-f(-${a})}{2${a}}=${a * a - 3}`)}。`,
        `令 ${math(`3\\xi^2-3=${a * a - 3}`)}，得 ${math(`\\xi^2=\\frac{${a * a}}{3}`)}，因此有两个代数解 ${math(`\\xi=\\pm\\frac{${a}}{\\sqrt3}`)}。`,
        `因为 ${math(`0<\\frac{${a}}{\\sqrt3}<${a}`)}，两个解都严格位于开区间，必须全部保留；拉格朗日中值定理不保证中值点唯一。`,
      ],
      ['解出正根后遗漏负根。', '只保留负根，没有检查对称的另一解。', '误把定理的“存在”理解成“唯一”。', '割线斜率没有代入两个端点。'])),

  add('c112-structure-extreme-closed', 3, '极值与最值', 'exam',
    '开区间单调性与端点极限区分下确界和最小值', { a: [2, 3, 4, 5, 6, 7, 8, 9] },
    ({ a }) => labels(
      `函数 ${math(`f(x)=x+\\frac{${a}}x`)} 在开区间 ${math('(0,1)')} 上的下确界与取到情况是？`,
      [math(`\\inf f=${1 + a},\\ \\text{不取到}`), math(`\\min f=${1 + a},\\ \\text{取到}`),
        math(`\\inf f=2\\sqrt{${a}},\\ \\text{不取到}`), math('\\text{无下界}')],
      choices, () => 0,
      [
        `在 ${math('(0,1)')} 上 ${math(`f'(x)=1-\\frac{${a}}{x^2}<0`)}，因为 ${math(`x^2<1<${a}`)}，所以严格递减。`,
        `对任意 ${math('0<x<1')} 都有 ${math(`f(x)>f(1)=${1 + a}`)}；当 ${math('x\\to1^-')} 时函数值趋于 ${math(String(1 + a))}。`,
        `因此 ${math(`${1 + a}`)} 是下确界，但区间不含 ${math('x=1')}，最小值不取到。全实轴正半轴上的驻点 ${math(`x=\\sqrt{${a}}`)} 位于该开区间之外，不能套用其最小值。`,
      ],
      ['把下确界直接称为最小值。', '没有检查驻点是否落在给定开区间。', '把函数在端点的极限当作区间内的函数值。', '忽略正项 a/x 在左端趋于正无穷。'])),

  add('c112-structure-int-parts-log', 4, '分部积分法', 'exam',
    '定积分分部后多项式除法与上下限双边界项', { a: [2, 3, 4, 5, 6, 7, 8, 9] },
    ({ a }) => {
      const answer = (a * a - 1) / (2 * a * a) * Math.log(1 + a) - 1 / 4 + 1 / (2 * a)
      const coefficient = fraction([a * a - 1, 2 * a * a])
      return labels(
        `计算 ${math(`\\int_0^1x\\ln(1+${a}x)\\,dx`)}。`,
        [math(`\\frac{${a*a-1}}{${2*a*a}}\\ln(1+${a})-\\frac14+\\frac1{${2*a}}`),
          math(`\\frac12\\ln(1+${a})`),
          math(`\\frac{${a*a-1}}{${2*a*a}}\\ln(1+${a})+\\frac14+\\frac1{${2*a}}`),
          math(`\\frac12\\ln(1+${a})-\\frac14`)],
        [answer, Math.log(1 + a) / 2, (a * a - 1) / (2 * a * a) * Math.log(1 + a) + 1 / 4 + 1 / (2 * a), Math.log(1 + a) / 2 - 1 / 4],
        () => answer,
        [
          `取 ${math('u=\\ln(1+ax)')}、${math('dv=x\\,dx')}，则 ${math(`v=x^2/2`)}、${math(`du=\\frac{${a}}{1+${a}x}dx`)}。上下限处 ${math('x^2u')} 分别为零与 ${math(`\\frac12\\ln(1+${a})`)}。`,
          `余积分为 ${math(`-\\frac{${a}}2\\int_0^1\\frac{x^2}{1+${a}x}dx`)}。作除法 ${math(`\\frac{x^2}{1+${a}x}=\\frac{x}{${a}}-\\frac1{${a*a}}+\\frac1{${a*a}(1+${a}x)}`)}。`,
          `逐项积分并合并对数项，系数 ${math(coefficient)} 来自边界项与余积分中的对数项相消部分，最终得到选项首式。`,
        ],
        ['只保留分部积分的边界项，漏掉余积分。', '多项式除法后的负号处理错误。', '漏掉多项式商的积分项。', '把不定积分公式直接代端点，却没有合并同项对数。'])
    }),

  add('c112-structure-int-trig-half-angle', 4, '三角函数积分', 'exam',
    '奇函数对称抵消与整数半周期积分及奇偶分支', { k: [1, 2, 3, 4], b: [2, 3, 4] },
    ({ k, b }) => {
      const parity = k % 2 === 0 ? 0 : 2
      const base = k * Math.PI / (2 * b)
      const answer = base + parity / b
      const show = (offset: number) => offset === 0
        ? math(`\\frac{${k}\\pi}{${2 * b}}`)
        : math(`\\frac{${k}\\pi}{${2 * b}}${offset < 0 ? '-' : '+'}\\frac{${Math.abs(offset)}}{${b}}`)
      const options = k % 2 === 0
        ? [show(0), show(2), math('0'), show(-2)]
        : [show(2), show(0), math(`\\frac2{${b}}`), show(-2)]
      const semantics = k % 2 === 0
        ? [answer, base + 2 / b, 0, base - 2 / b]
        : [answer, base, 2 / b, base - 2 / b]
      return labels(
        `计算 ${math(`\\int_{-${k}\\pi/${b}}^{${k}\\pi/${b}}\\sin(${b}x)\\,dx+\\int_0^{${k}\\pi/${b}}\\sin^2(${b}x)\\,dx+\\int_0^{${k}\\pi/${b}}\\sin(${b}x)\\,dx`)}。`,
        options, semantics, () => answer,
        [
          `第一项的被积函数为奇函数，积分区间关于原点对称，故等于零。`,
          `第二项用降幂公式：${math(`\\sin^2(${b}x)=\\frac{1-\\cos(${2 * b}x)}2`)}。在 ${math(`[0,${k}\\pi/${b}]`)} 上余弦完成 ${math(String(k))} 个整周期，积分为零，所以第二项为 ${math(`\\frac{${k}\\pi}{${2 * b}}`)}。`,
          `第三项为同区间正弦积分 ${math(`\\int_0^{${k}\\pi/${b}}\\sin(${b}x)dx=\\frac{1-(-1)^{${k}}}{${b}}`)}，因此结果依赖 k 的奇偶分支。按 $k$ ${k % 2 === 0 ? '为偶数' : '为奇数'}代入即得 ${math(fraction([k, 2 * b]) + '\\pi+' + fraction([parity, b]))}。`,
        ],
        ['把奇函数对称区间上的积分算成非零。', '把整数半周期误当成余弦的半周期，遗漏周期项。', '只保留三角函数项，漏掉降幂后的常数项。', '分支因子的符号写反。'])
    }),

  addV3('c112-structure-int-rational-quadratic', 4, '有理函数积分', 'exam',
    '二次分母判别式负零正三类定积分公式分支', { a: [3, 4, 5], h: [-4, -1, 0, 1, 4] },
    ({ a, h }) => {
      const c = a * a + h
      const delta = a * a - c
      if (delta < 0) {
        const d = -delta, root = Math.sqrt(d)
        const denominator = a + c
        const answer = Math.atan(root / denominator) / root
        return labels(
          `计算 ${math(`\\int_0^1\\frac{dx}{x^2+${2 * a}x+${c}}`)}。`,
          [math(`\\frac1{\\sqrt{${d}}}\\arctan\\frac{\\sqrt{${d}}}{${denominator}}`),
            math(`\\frac1{2\\sqrt{${d}}}\\arctan\\frac{\\sqrt{${d}}}{${denominator}}`),
            math(`\\frac1{\\sqrt{${d}}}\\arctan\\frac{\\sqrt{${d}}}{${c}}`),
            math(`\\frac1{${2 * a}}\\ln\\frac{${2 * a + c + 1}}{${c}}`)],
          [answer, answer / 2, Math.atan(root / c) / root, Math.log((2 * a + c + 1) / c) / (2 * a)],
          () => answer,
          [
            `配方得 ${math(`(x+${a})^2+${d}`)}，且 ${math(`\\Delta=${4 * a * a - 4 * c}=${4 * delta}<0`)}，走反正切分支。`,
            `令 ${math(`u=x+${a}`)}，原积分为 ${math(`\\frac1{\\sqrt{${d}}}\\left[\\arctan\\frac{u}{\\sqrt{${d}}}\\right]_0^1`)}。`,
            `两反正切均在第一象限，差角公式给出 ${math(`\\arctan\\frac{${a + 1}}{\\sqrt{${d}}}-\\arctan\\frac{${a}}{\\sqrt{${d}}}=\\arctan\\frac{\\sqrt{${d}}}{${denominator}}`)}，故得到首项。`,
          ],
          ['换元后漏掉反正切公式前的尺度。', '没有把两个反正切合并。', '差角公式的分母展开错误。', '判别式为负时误用对数分支。'])
      }
      if (delta === 0) {
        const answer = 1 / a - 1 / (a + 1)
        return labels(
          `计算 ${math(`\\int_0^1\\frac{dx}{x^2+${2 * a}x+${c}}`)}。`,
          [math(`\\frac1{${a}}-\\frac1{${a + 1}}`), math(`\\frac1{${a + 1}^2}`), math(`\\frac1{${a}^2}`), math(`\\ln\\frac{${a + 1}}{${a}}`)],
          [answer, 1 / ((a + 1) ** 2), 1 / (a * a), Math.log((a + 1) / a)], () => answer,
          [
            `判别式 ${math('\\Delta=0')}，且 ${math(`x^2+${2*a}x+${c}=(x+${a})^2`)}，分母为完全平方。`,
            `因此 ${math(`\\int_0^1(x+${a})^{-2}dx=\\left[-(x+${a})^{-1}\\right]_0^1`)}。`,
            `代入上下限得 ${math(`\\frac1{${a}}-\\frac1{${a + 1}}=\\frac1{${a * (a + 1)}}`)}。极点 ${math(`x=-${a}`)} 不在积分区间内。`,
          ],
          ['负一次幂原函数的符号写反。', '只代入上限，漏掉下限。', '把完全平方误用幂积分中的一次项公式。', '判别式为零时误用对数分支。'])
      }
      const d = delta, root = Math.sqrt(d)
      const ratio = ((a + 1 - root) * (a + root)) / ((a + 1 + root) * (a - root))
      const ratioText = `\\frac{(${a + 1}-${root})(${a}+${root})}{(${a + 1}+${root})(${a}-${root})}`
      const answer = Math.log(ratio) / (2 * root)
      return labels(
        `计算 ${math(`\\int_0^1\\frac{dx}{x^2+${2 * a}x+${c}}`)}。`,
        [math(`\\frac1{${2 * root}}\\ln${ratioText}`),
          math(`-\\frac1{${2 * root}}\\ln${ratioText}`),
          math(`\\ln${ratioText}`),
          math(`\\frac1{${2 * (a + c)}}\\ln${ratioText}`)],
        [answer, -answer, Math.log(ratio), Math.log(ratio) / (2 * (a + c))],
        () => answer,
        [
          `判别式 ${math(`\\Delta=${4 * delta}>0`)}，配方为 ${math(`(x+${a})^2-${d}=(${a}-${root})(${a}+${root})`)}，所以在 ${math('[0,1]')} 上分母为正。`,
          `拆为两个一次因子并用部分分式，得原函数 ${math(`\\frac1{${2 * root}}\\ln\\frac{x+${a}-${root}}{x+${a}+${root}}`)}。`,
          `上限减去下限后，对数真数之比为 ${math(ratioText)}，其中 ${math(`${a}^2-${d}=${c}`)} 保证下限两个因子都为正，故无须加绝对值。`,
        ],
        ['部分分式的系数漏掉二分之一。', '原函数中倒数项的符号写反。', '代入上下限后漏掉前系数。', '把上限的 u=a+1 误代为 u=a。'])
    }),

  add('c112-structure-recurrence-sqrt-limit', 1, '数列极限', 'exam',
    '单调有界递推收敛证明与精确二次根式', { a: [2, 3, 5, 6, 7, 10, 11, 13] },
    ({ a }) => {
      const m = (1 + Math.sqrt(1 + 4 * a)) / 2
      const root = `\\frac{1+\\sqrt{${1 + 4 * a}}}{2}`
      return labels(
        `设 ${math(`x_1=\\sqrt{${a}},\\ x_{n+1}=\\sqrt{${a}+x_n}`)}。证明数列收敛，并求其极限。`,
        [math(root), math(`\\frac{-1+\\sqrt{${1 + 4 * a}}}{2}`), math(`\\frac{3+\\sqrt{${1 + 4 * a}}}{2}`), math(`1+\\sqrt{${1 + 4 * a}}`)],
        [m, m - 1, m + 1, 2 * m], () => m,
        [
          `令 ${math(`m=\\frac{1+\\sqrt{${1 + 4*a}}}{2}`)}，则 ${math(`m>0`)} 且 ${math(`m^2=${a}+m`)}。所有选项只使用精确根式，不把浮点十进制当作精确答案。`,
          `由 ${math(`x_1=\\sqrt{${a}}<m`)} 归纳得 ${math(`x_{n+1}<\\sqrt{${a}+m}=m`)}，故数列有上界。`,
          `又 ${math(`x_{n+1}^2-x_n^2=${a}+x_n-x_n^2=(m-x_n)(m+x_n)>0`)}，所以递增。单调有界保证收敛；对递推取极限得 ${math(`L^2=${a}+L`)}，舍去负根 ${math('(1-\\sqrt{1+4a})/2')}，即 ${math(`L=${root}`)}。`,
        ],
        ['把首项直接当作极限。', '解二次方程后错取负根。', '把正根平移了一格。', '把根式整体重复一次。'])
    }),
]

/** 旧注册 ID 不含 exam() 自动添加的 -v2 后缀。 */
export const STRUCTURE_SUPERSEDED_IDS: readonly string[] = [
  'existence-abs',
  'existence-piecewise',
  'sequence-recurrence',
  'limit-radical',
  'chain-trig',
  'parametric-first',
  'continuity-match',
  'implicit-second-exam',
  'monotone-root-count',
  'mvt-reciprocal',
  'extreme-closed',
  'int-parts-log',
  'int-trig-half-angle',
  'int-rational-quadratic',
  'recurrence-sqrt-limit',
] as const
