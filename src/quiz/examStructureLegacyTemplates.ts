import { exam, fraction, labels as baseLabels, math } from './examTemplateSupport'

const add = exam
const choices = [0, 1, 2, 3] as const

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

/** C.1.2 历史冻结快照：仅用于恢复旧随机试卷，不再参与新组卷。 */
export const FROZEN_STRUCTURE_UPGRADE_TEMPLATES = [
  add('c112-structure-existence-abs', 1, '极限存在准则', 'exam',
    '分段线性函数左右极限与连续性的等价类判定', { a: [3, 4], c: [1, 2], b: [-2, -1, 1, 2], d: [-2, -1, 1, 2] },
    ({ a, c, b, d }) => {
      const equal = b === d
      const expected = equal ? 0 : 1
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
        options, choices, () => expected,
        [
          `左段是连续线性函数，故 ${math(`f(0^-)=${b}`)}；右段在分界点的取值和右极限都为 ${math(`${c}\\cdot0+${d}=${d}`)}。`,
          `双侧极限存在当且仅当 ${math(`${b}=${d}`)}。极限值还必须等于 ${math(`f(0)=${d}`)}，所以此时连续，否则为跳跃间断。`,
          `两段斜率分别为 ${math(String(a))} 与 ${math(String(c))}，但连续性只比较函数值，不要求左右斜率相等。`,
        ],
        ['把右段在一次项处的函数值漏掉了。', '只比较两段斜率，没有比较分界点函数值。', '把左右极限的次序颠倒。', '双侧极限存在并不自动保证连续。'])
    }),

  add('c112-structure-existence-piecewise', 1, '函数极限', 'exam',
    '左右极限匹配反求参数并区分可去间断与连续', { a: [2, 3], b: [1, 2], c: [-2, -1, 1, 2] },
    ({ a, b, c }) => labels(
      `设 ${math(`f(x)=\\begin{cases}${a}x+\\lambda,&x<0,\\\\${b}x^2+${c},&x\\ge0,\\end{cases}\\quad f(0)=${c + 1}.`)}。若 ${math('f(0^-)=f(0^+)')}，则 ${math('(\\lambda,\\text{间断类型})')} 为？`,
      [math(`(${c},\\text{可去间断})`), math(`(${c},\\text{连续})`),
        math(`(${-c},\\text{跳跃间断})`), math(`(0,\\text{无穷间断})`)],
      choices, () => 0,
      [
        `左侧极限为 ${math('\\lambda')}，右侧极限为 ${math(`${b}\\cdot0^2+${c}=${c}`)}，故匹配条件为 ${math(`\\lambda=${c}`)}。`,
        `此时左右极限相等且有限，但 ${math(`f(0)=${c + 1}\\ne${c}`)}，间断仅来自单点函数值与极限不符。`,
        `把该点的函数值改为 ${math(String(c))} 即连续；这与两侧极限不相等的跳跃间断不同。`,
      ],
      ['匹配参数后没有继续检查单独给定的函数值。', '左右极限相等并不意味着原函数已经连续。', '参数移项后符号写反。', '两侧极限均为有限值，不可能形成无穷间断。'])),

  add('c112-structure-sequence-recurrence', 1, '数列极限', 'exam',
    '线性递推误差按公比演化并跨越公比绝对值一分类', { p: [-4, -2, -1, 0, 1, 2, 4], q: [2, 3, 4], b: [1, 2] },
    ({ p, q, b }) => {
      let expected = 0
      if (Math.abs(p) > q) expected = 1
      else if (p === -q) expected = 2
      else if (p === q) expected = 3
      return leading(
        `设 ${math(`x_1=${b + 1},\\ x_{n+1}=\\frac{${p}}{${q}}x_n+\\left(1-\\frac{${p}}{${q}}\\right)${b}`)}。关于 ${math('\\lim_{n\\to\\infty}x_n')}，哪项正确？`,
        ['存在，且等于 ' + math(String(b)), '不存在，且数列无界', '不存在，但有界振荡', '不存在，且匀速偏离'],
        choices, () => expected,
        [
          `令 ${math(`y_n=x_n-${b}`)}，则 ${math(`y_{n+1}=\\frac{${p}}{${q}}y_n`)}，且 ${math('y_1=1')}，所以 ${math(`y_n=\\left(\\frac{${p}}{${q}}\\right)^{n-1}`)}。`,
          `比较 ${math(`|p|=${Math.abs(p)}`)} 与 ${math(`q=${q}`)}：小于时几何误差趋于零；大于时绝对值无界。`,
          `等于 ${math('1')} 时误差恒为 ${math('1')}，数列匀速偏离；等于 ${math('-1')} 时误差在 ${math('\\pm1')} 间振荡。公比为零时第二项起误差恒为零，也属于收敛分支。`,
        ],
        ['只解不动点方程，没有检查误差是否衰减。', '把公比等于一看成收敛。', '把公比等于负一看成无界。', '误把有界振荡当作收敛。'])
    }),

  add('c112-structure-parametric-first', 2, '参数方程求导', 'exam',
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
        `消去参数得 ${math(`y^2=4x^{${fraction([2 * q, p])}}`)}。由于 ${math(`${q}>${p}`)}，原点附近两支均以 ${math('y=0')} 为切线；这是尖点，但切线存在。`,
      ],
      ['横坐标为零不代表切线竖直。', '两个速度同时为零只说明需进一步分析。', '约去参数前漏除了公共参数。', '把尖点误认为没有切线。'])
    }),

  add('c112-structure-implicit-second-exam', 2, '隐函数求导', 'exam',
    '含交叉项隐曲线二阶导数通分与配方', { a: [2, 3, 4, 5], b: [1, 2, 3] },
    ({ a, b }) => {
      const p = 2 + b, q = 2 * a + b
      const n = q * q - b * p * q + a * p * p
      const answer = -2 * n / (q ** 3)
      return labels(
        `由 ${math(`x^2+${a}y^2+${b}xy=${1 + a + b}`)} 确定 ${math('y=y(x)')}，且 ${math('y(1)=1')}。求 ${math("y''(1)")}。`,
        [math(`-\\frac{${2*n}}{${q}^3}`), math(`-\\frac{${2*(q*q+a*p*p)}}{${q}^3}`),
          math(`\\frac{${2*n}}{${q}^3}`), math(`-\\frac{${2*n}}{${q}^2}`)],
        [answer, -2 * (q * q + a * p * p) / (q ** 3), 2 * n / (q ** 3), -2 * n / (q * q)], () => answer,
        [
          `令 ${math('F(x,y)=x^2+ay^2+bxy-(1+a+b)')}。在 ${math('(1,1)')} 处 ${math(`F_y=${q}>0`)}，隐函数定理适用。`,
          `一次求导并用 ${math(`F_x=${p}`)}，得 ${math(`y'=-\\frac{${p}}{${q}}`)}。`,
          `再次求导：${math(`F_{xx}+2F_{xy}y'+F_{yy}(y')^2+F_y y''=0`)}。代入 ${math(`F_{xx}=2,F_{xy}=${b},F_{yy}=${2 * a}`)}，通分得 ${math(`y''=-\\frac{2(${q}^2-${b}\\cdot${p}\\cdot${q}+${a}${p}^2)}{${q}^3}`)}，即所给结果。`,
        ],
        ['第二次求导时漏掉混合偏导产生的交叉项。', '把一阶导数平方后的负号遗漏。', '移项后二阶导数的符号写反。', `通分后漏掉分母中的一个 ${q}。`])
    }),

  add('c112-structure-monotone-root-count', 3, '函数单调性', 'exam',
    '三次方程驻点符号表同时判定根数重根与区间定位', { q: [-4, -3, -2, -1, 0, 1, 2, 3, 4] },
    ({ q }) => {
      const expected = q < -2 || q > 2 ? 3 : q === -2 ? 2 : q === 2 ? 1 : 0
      const oneRoot = q > 2 ? '(-\\infty,-1)' : '(1,+\\infty)'
      return leading(
        `方程 ${math(`x^3-3x+${q}=0`)} 的实根情况是？`,
        [math('3\\text{ 个不同单根，分别位于 }(-\\infty,-1),(-1,1),(1,+\\infty)'),
          math('2\\text{ 个不同实根：}x=1\\text{ 为二重根，}x=-2\\text{ 为单根}'),
          math('2\\text{ 个不同实根：}x=-1\\text{ 为二重根，}x=2\\text{ 为单根}'),
          math(`1\\text{ 个单根，位于 }${oneRoot}`)],
        choices, () => expected,
        [
          `导数 ${math("P'(x)=3(x^2-1)")}，故在 ${math('(-\\infty,-1)')} 与 ${math('(1,+\\infty)')} 递增，在 ${math('(-1,1)')} 递减。`,
          `局部极大值与极小值分别为 ${math(`P(-1)=${q - 2}`)}、${math(`P(1)=${q + 2}`)}。当 ${math('-2<q<2')} 时两者异号，三个单调区间各有一根。`,
          q === 2 ? '此时极大值为零，x=1 为二重根；因式分解为 (x-1)^2(x+2)，另一单根为 -2。' : q === -2 ? '此时极小值为零，x=-1 为二重根；因式分解为 (x+1)^2(x-2)，另一单根为 2。' : q > 2 ? '两个驻点函数值均为正，仅在最左侧单调区间由负到正穿过一根。' : q < -2 ? '两个驻点函数值均为负，仅在最右侧单调区间由负到正穿过一根。' : '三个驻点区间内的端点符号确保三根各居其所，且导数在三个根处均不为零。',
        ],
        ['只数导数零点，没有比较函数值符号。', '把重根算作两个不同实根。', '达到阈值的驻点处恰有重根。', '由一个根的存在性误推只有一根。'])
    }),

  add('c112-structure-int-rational-quadratic', 4, '有理函数积分', 'exam',
    '二次分母判别式负零正三类定积分公式分支', { a: [3, 4, 5], h: [-4, -1, 0, 1, 4] },
    ({ a, h }) => {
      const c = a * a + h
      const delta = a * a - c
      if (delta < 0) {
        const d = -delta, root = Math.sqrt(d)
        const denominator = 2 * a * a + a - c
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
]
