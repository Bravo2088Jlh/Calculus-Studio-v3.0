import type { OpenSpec, OpenTemplate } from './openTemplates'
import type { QuizChapterId, QuizDifficulty } from './types'

const m = (expression: string) => '$' + expression + '$'

function v2(id: string, chapter: QuizChapterId, topic: string, difficulty: QuizDifficulty,
  structure: string, kind: 'solution' | 'proof', domain: Record<string, readonly number[]>,
  build: (parameters: Record<string, number>) => OpenSpec, version = 2): OpenTemplate {
  return { id: id + '-v' + version, version, chapter, topic, difficulty, structure, kind, domain,
    keys: Object.keys(domain), build }
}

export const OPEN_UPGRADE_TEMPLATES: OpenTemplate[] = [
  v2('open-c112-recurrence-rational', 1, '数列极限', 'exam', '倒数为线性递推并证明误差衰减', 'proof',
    { a: [3, 4, 5, 6, 7, 8, 9, 10] }, ({ a }) => ({
      stem: `设 ${m(`x_1=\\frac{1}{${a}},\\ x_{n+1}=\\frac{${a}x_n}{1+x_n}`)}。证明 ${m('\\{x_n\\}')} 收敛，并求极限。`,
      solution: [
        `先由 ${m('x_1>0')} 归纳得 ${m('x_n>0')}，故递推始终有定义。令 ${m(`y_n=1/x_n`)}，则 ${m(`y_{n+1}=\\frac{y_n+1}{${a}}`)}。`,
        `其不动点为 ${m(`y_*=\\frac{1}{${a - 1}}`)}，且 ${m(`y_{n+1}-y_*=\\frac{1}{${a}}(y_n-y_*)`)}。因此 ${m(`|y_n-y_*|=|y_1-y_*|\\cdot${a}^{-(n-1)}\\to0`)}。`,
        `所以 ${m(`y_n\\to y_*`)}，再由倒数连续性得 ${m(`x_n\\to\\frac{1}{y_*}=${a - 1}`)}。`,
      ],
      keySteps: ['证明各项为正使递推有定义', '取倒数化为一阶线性递推', '求不动点并估计误差', '利用倒数连续性回代'],
      pitfalls: ['只解不动点方程而没有证明收敛', '取倒数后遗漏分子中的常数一', '把 y 的极限当成 x 的极限'],
      selfCheck: ['误差是否确实以 1/a 为公比衰减？', '最终是否对倒数结果再取倒数？'],
      answerText: m(`\\lim_{n\\to\\infty}x_n=${a - 1}`),
    }), 3),

  v2('open-c112-riemann-sum', 1, '极限存在准则', 'exam', '黎曼和识别与含参定积分', 'solution',
    { a: [1, 2, 3, 4, 5, 6, 7, 8] }, ({ a }) => ({
      stem: `求 ${m(`\\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{k=1}^{n}\\frac{k/n}{1+${a}(k/n)^2}`)}。`,
      solution: [
        `令 ${m(`f(t)=\\frac{t}{1+${a}t^2}`)}，它在 ${m('[0,1]')} 上连续，故黎曼和收敛到 ${m('\\int_0^1 f(t)dt')}。`,
        `计算 ${m(`\\int_0^1\\frac{t}{1+${a}t^2}dt=\\frac{1}{${2 * a}}\\int_1^{1 + a}\\frac{du}{u}=\\frac{\\ln(1+${a})}{${2 * a}}`)}，其中 ${m(`u=1+${a}t^2`)}。`,
      ],
      keySteps: ['识别右端点黎曼和', '验证被积函数连续', '换元计算含参定积分'],
      pitfalls: ['把 1/n 误当作公比', '换元时漏掉 2a', '把积分结果误写成 1/(2a)'],
      selfCheck: ['k/n 是否覆盖 [0,1] 的右端点分割？', 'u 的上下限是否分别为 1 与 1+a？'],
      answerText: m(`\\frac{\\ln(1+${a})}{${2 * a}}`),
    })),

  v2('open-c112-higher-sine', 2, '高阶导数', 'advanced', '泰勒主部法求四阶导数', 'solution',
    { a: [2, 3, 4, 5], b: [0, 1, 2] }, ({ a, b }) => {
      const fifth = b * a ** 3
      const expansion = `${a}x^4${b === 0 ? '' : `+${b * a}x^3-\\frac{${fifth}}{6}x^5`}+O(x^6)`
      return {
        stem: `设 ${m(`y=(x+${b})x^2\\sin(${a}x)`)}，求 ${m('y^{(4)}(0)')}。`,
        solution: [
          `在 ${m('x=0')} 附近，${mathSafe(`\\sin(${a}x)=${a}x-\\frac{${a ** 3}x^3}{6}+O(x^5)`)}。`,
          `乘以 ${m(`(x+${b})x^2`)} 得 ${mathSafe(`y=${expansion}`)}，因此四次项系数为 ${mathSafe(String(a))}。`,
          `泰勒公式给出 ${mathSafe(`y^{(4)}(0)=4!\\cdot${a}=${24 * a}`)}。`,
        ],
        keySteps: ['展开正弦到足以产生四次项的阶数', '相乘后读取 x⁴ 系数', '用阶乘还原导数值'],
        pitfalls: ['直接对 x³ 求四次导而忽略正弦项', '把 x⁴ 系数当成导数值', '漏掉正弦一次项系数 a'],
        selfCheck: ['结果是否含因子 4!？', 'a 是一次幂而非平方吗？'],
        answerText: m(String(24 * a)),
      }
    }, 3),

  v2('open-c112-mvt-cubic', 3, '拉格朗日中值定理', 'intermediate', '中值定理方程与开区间检验', 'solution',
    { a: [1, 2, 3, 4, 5, 6, 7, 8] }, ({ a }) => ({
      stem: `对 ${m(`f(x)=x^3+${a}x`)} 在 ${m('[0,1]')} 上使用拉格朗日中值定理，求所有可能的中值点 ${m('\\xi')}。`,
      solution: [
        `${m('f')} 在 ${m('[0,1]')} 上连续且在 ${m('(0,1)')} 内可导，满足定理条件。`,
        `割线斜率为 ${m(`\\frac{f(1)-f(0)}{1-0}=${1 + a}`)}，而 ${m(`f'(x)=3x^2+${a}`)}。`,
        `中值方程为 ${mathSafe(`3\\xi^2+${a}=${1 + a}`)}，即 ${mathSafe('3\\xi^2=1')}，解得 ${mathSafe('\\xi=\\pm\\frac{1}{\\sqrt3}')}。由于 ${m('\\xi\\in(0,1)')}，只能取正根。`,
      ],
      keySteps: ['验证定理条件', '分别计算割线斜率与导数', '解中值方程并筛选开区间内的根'],
      pitfalls: ['只写导数等于零', '把负根也当作中值点', '遗漏端点不在开区间这一限制'],
      selfCheck: ['所得正根是否严格介于 0 与 1？', '方程另一个根为何被排除？'],
      answerText: m('\\xi=\\frac{1}{\\sqrt3}'),
    }), 3),

  v2('open-c112-oblique-asymptote', 3, '函数图像分析', 'advanced', '多项式除法分离两类渐近线', 'solution',
    { a: [-2, -1, 1, 2], c: [1, 2, 3], b: [1, 2] }, ({ a, c, b }) => ({
      stem: `讨论 ${m(`f(x)=\\frac{${b === 1 ? '' : b}x^2${a < 0 ? '-' : '+'}${Math.abs(a)}x}{x-${c}}`)} 的渐近线。`,
      solution: (() => {
        const d = a + b * c
        const bx = `${b === 1 ? '' : b}x`
        const signed = (value: number) => value < 0 ? `-${Math.abs(value)}` : `+${value}`
        const line = `y=${bx}${d === 0 ? '' : signed(d)}`
        if (d === 0) return [
          `分子分解为 ${mathSafe(`${b === 1 ? '' : b}x(x-${c})`)}，故 ${mathSafe(`f(x)=${bx}\\quad(x\\ne${c})`)}。`,
          `当 ${m('x\\to\\pm\\infty')} 时 ${m(`f(x)\\to ${bx}`)}，但函数在 ${m(`x\\ne${c}`)} 上本身就在直线 ${m(`y=${bx}`)} 上，只是挖去一点，因此没有通常意义下的斜渐近线。`,
          `由于 ${m(`x\\to${c}`)} 时 ${m(`f(x)\\to${b * c}`)} 有限，${m(`x=${c}`)} 是可去间断点，不是竖直渐近线。`,
        ]
        return [
          `作多项式除法：${mathSafe(`f(x)=${bx}${signed(d)}${d < 0 ? '-' : '+'}\\frac{${Math.abs(c * d)}}{x-${c}}`)}。`,
          `当 ${m('x\\to\\pm\\infty')} 时末项趋于零，所以斜渐近线为 ${mathSafe(line)}。`,
          `当 ${m(`x\\to${c}`)} 时，分母趋于零而分子趋于 ${mathSafe(String(c * d))}，其值非零，故 ${m(`x=${c}`)} 是竖直渐近线。`,
        ]
      })(),
      keySteps: ['作多项式除法', '由无穷远极限确定斜渐近线', '检查分子在极点处是否为零'],
      pitfalls: ['把 x=c 无条件当作竖直渐近线', '除法后漏掉常数项', '混淆水平渐近线与斜渐近线'],
      selfCheck: ['除法结果通分能否还原原函数？', '极点处分子是否可能为零？'],
      answerText: (() => {
        const d = a + b * c
        const bx = `${b === 1 ? '' : b}x`
        if (d === 0) {
          return `${m(`f(x)=${bx}\\ (x\\ne${c})`)}，图像为直线 ${m(`y=${bx}`)} 挖去一点；无斜渐近线，${m(`x=${c}`)} 不是竖直渐近线`
        }
        const line = `y=${bx}${d < 0 ? '-' : '+'}${Math.abs(d)}`
        return `斜渐近线 ${mathSafe(line)}；竖直渐近线 ${m(`x=${c}`)}`
      })(),
    }), 3),

  v2('open-c112-variable-upper-limit', 4, '变限积分', 'advanced', '固定积分参数与乘积法则', 'solution',
    { a: [1, 2, 3, 4, 5, 6, 7, 8], b: [1, 2] }, ({ a, b }) => ({
      stem: `设 ${m(`F(x)=\\int_0^{${a}}(x-t)e^{-${b}t^2}\\,dt`)}，求 ${m("F'(x)")}。`,
      solution: [
        `被积函数中关于 ${m('x')} 的因子可以提出积分号：${mathSafe(`F(x)=x\\int_0^{${a}} e^{-${b}t^2}dt-\\int_0^{${a}} t e^{-${b}t^2}dt`)}。`,
        `对第一项使用乘积法则：${mathSafe(`\\frac{d}{dx}\\left[x\\int_0^{${a}} e^{-${b}t^2}dt\\right]=\\int_0^{${a}} e^{-${b}t^2}dt`)}。`,
        `第二项与 x 无关，导数为零，故 ${mathSafe(`F'(x)=\\int_0^{${a}} e^{-${b}t^2}dt`)}。`,
      ],
      keySteps: ['先把被积函数中关于 x 的线性因子提出积分号', '分别求导', '观察第二项与 x 无关'],
      pitfalls: ['把 F(x) 当成关于 x 的普通定积分', '误对固定上限求导', '把被积函数中的 x 误当作积分变量'],
      selfCheck: ['积分上限是否为固定常数？', '结果是否与 x 无关？'],
      answerText: m(`\\int_0^{${a}} e^{-${b}t^2}\\,dt`),
    }), 3),

  v2('open-c112-rational-root-integral', 4, '有理函数积分', 'advanced', '三角换元与回代', 'solution',
    { a: [1, 2, 3, 4, 5, 6, 7, 8] }, ({ a }) => ({
      stem: `求 ${mathSafe(`\\int\\frac{dx}{(x^2+${a * a})^{3/2}}`)}。`,
      solution: [
        `令 ${mathSafe(`x=${a}\\tan t`)}，取 ${mathSafe(`-\\frac{\\pi}{2}<t<\\frac{\\pi}{2}`)}，则 ${mathSafe(`dx=${a}\\sec^2t\\,dt`)}，且 ${mathSafe(`\\sqrt{x^2+${a * a}}=${a}\\sec t`)}。`,
        `原式化为 ${mathSafe(`\\int\\frac{${a}\\sec^2t}{${a ** 3}\\sec^3t}dt=\\frac{1}{${a * a}}\\int\\cos t\\,dt=\\frac{\\sin t}{${a * a}}+C`)}。`,
        `由 ${mathSafe(`\\sin t=\\frac{x}{\\sqrt{x^2+${a * a}}}`)} 回代，得 ${mathSafe(`\\frac{x}{${a * a}\\sqrt{x^2+${a * a}}}+C`)}。`,
      ],
      keySteps: ['选择正切换元消去根号', '约去正割幂次', '回代并保留积分常数'],
      pitfalls: ['dx 漏掉 a sec²t', '分母的 a³ 约分错误', '回代时把 sin t 与 tan t 混淆'],
      selfCheck: ['对结果求导是否得到原被积函数？', 'a 的幂次是否符合量纲？'],
      answerText: mathSafe(`\\frac{x}{${a * a}\\sqrt{x^2+${a * a}}}+C`),
    })),

  v2('open-c112-improper-log-power', 4, '反常积分', 'exam', '对数换元与整数阶分部积分', 'solution',
    { a: [1, 2, 3, 4, 5, 6, 7, 8], b: [1, 2, 3] }, ({ a, b }) => ({
      stem: `计算 ${mathSafe(`\\int_0^1 x^{${a - 1}}(-\\ln x)^{${b}}dx`)}，并说明收敛性。`,
      solution: [
        `令 ${mathSafe(`u=-\\ln x`)}，则 ${mathSafe(`x=e^{-u}`)}、${mathSafe(`dx=-e^{-u}du`)}；当 ${m('x\\to0^+')} 时 ${m('u\\to+\\infty')}，当 ${m('x=1')} 时 ${m('u=0')}。`,
        `原积分等于 ${mathSafe(`\\int_0^\\infty u^{${b}}e^{-${a}u}du`)}。由于 ${mathSafe(`a=${a}>0`)}，指数衰减保证无穷远处收敛；${m('u=0')} 附近被积函数连续，故原积分收敛。`,
        `令 ${mathSafe(`v=${a}u`)}，得 ${mathSafe(`\\frac{1}{${a}^{${b + 1}}}\\int_0^\\infty v^{${b}}e^{-v}dv`)}。对整数 ${m(`b=${b}`)} 连续分部积分，得到 ${mathSafe(`\\int_0^\\infty v^{${b}}e^{-v}dv=${b}!`)}。`,
        `所以原积分为 ${mathSafe(`\\frac{${b}!}{${a}^{${b + 1}}}`)}。`,
      ],
      keySteps: ['对数换元同时处理两个端点', '检查指数衰减', '缩放变量', '分部积分求整数阶伽马值'],
      pitfalls: ['换元后漏掉 dx 中的指数因子', '未检查 x=0 端的收敛性', '缩放时漏掉 a 的 b+1 次幂'],
      selfCheck: ['a>0 是否保证无穷端收敛？', 'b=1 时结果是否退化为 1/a²？'],
      answerText: mathSafe(`\\frac{${b}!}{${a}^{${b + 1}}}`),
    })),
]

/** C.1.2 历史冻结快照：仅用于恢复旧随机试卷，不再参与新组卷。 */
export const FROZEN_OPEN_UPGRADE_TEMPLATES: OpenTemplate[] = [
  v2('open-c112-recurrence-rational', 1, '数列极限', 'exam', '倒数为线性递推并证明误差衰减', 'proof',
    { a: [3, 4, 5, 6, 7, 8, 9, 10] }, ({ a }) => ({
      stem: `设 ${m(`x_1=\\frac{1}{${a}},\\ x_{n+1}=\\frac{${a}x_n}{1+x_n}`)}。证明 ${m('\\{x_n\\}')} 收敛，并求极限。`,
      solution: [
        `先由 ${m('x_1>0')} 归纳得 ${m('x_n>0')}，故递推始终有定义。令 ${m(`y_n=1/x_n`)}，则 ${m(`y_{n+1}=\\frac{y_n+1}{${a}}`)}。`,
        `其不动点为 ${m(`y_*=\\frac{1}{${a - 1}}`)}，且 ${m(`y_{n+1}-y_*=\\frac{1}{${a}}(y_n-y_*)`)}。因此 ${m(`|y_n-y_*|=|y_1-y_*|\\cdot${a}^{-(n-1)}\\to0`)}。`,
        `所以 ${m(`y_n\\to y_*`)}，再由倒数连续性得 ${m(`x_n\\to\\frac{1}{y_*}=\\frac{${a - 1}}{${a}}`)}。`,
      ],
      keySteps: ['证明各项为正使递推有定义', '取倒数化为一阶线性递推', '求不动点并估计误差', '利用倒数连续性回代'],
      pitfalls: ['只解不动点方程而没有证明收敛', '取倒数后遗漏分子中的常数一', '把 y 的极限当成 x 的极限'],
      selfCheck: ['误差是否确实以 1/a 为公比衰减？', '最终是否对倒数结果再取倒数？'],
      answerText: m(`\\lim_{n\\to\\infty}x_n=\\frac{${a - 1}}{${a}}`),
    })),

  v2('open-c112-higher-sine', 2, '高阶导数', 'advanced', '泰勒主部法求四阶导数', 'solution',
    { a: [2, 3, 4, 5], b: [0, 1, 2] }, ({ a, b }) => ({
      stem: `设 ${m(`y=(x+${b})x^2\\sin(${a}x)`)}，求 ${m('y^{(4)}(0)')}。`,
      solution: [
        `在 ${m('x=0')} 附近，${mathSafe(`\\sin(${a}x)=${a}x-\\frac{${a ** 3}x^3}{6}+O(x^5)`)}。`,
        `乘以 ${m(`(x+${b})x^2`)} 得 ${mathSafe(`y=${a}x^4+${b * a}x^3+O(x^6)`)}，因此只需读取四次项系数。`,
        `泰勒公式给出 ${mathSafe(`y^{(4)}(0)=4!\\cdot${a}=${24 * a}`)}。`,
      ],
      keySteps: ['展开正弦到足以产生四次项的阶数', '相乘后读取 x⁴ 系数', '用阶乘还原导数值'],
      pitfalls: ['直接对 x³ 求四次导而忽略正弦项', '把 x⁴ 系数当成导数值', '漏掉正弦一次项系数 a'],
      selfCheck: ['结果是否含因子 4!？', 'a 是一次幂而非平方吗？'],
      answerText: m(String(24 * a)),
    })),

  v2('open-c112-mvt-cubic', 3, '拉格朗日中值定理', 'intermediate', '中值定理方程与开区间检验', 'solution',
    { a: [1, 2, 3, 4, 5, 6, 7, 8] }, ({ a }) => ({
      stem: `对 ${m(`f(x)=x^3+${a}x`)} 在 ${m('[0,1]')} 上使用拉格朗日中值定理，求所有可能的中值点 ${m('\\xi')}。`,
      solution: [
        `${m('f')} 在 ${m('[0,1]')} 上连续且在 ${m('(0,1)')} 内可导，满足定理条件。`,
        `割线斜率为 ${m(`\\frac{f(1)-f(0)}{1-0}=${1 + a}`)}，而 ${m(`f'(x)=3x^2+${a}`)}。`,
        `中值方程为 ${mathSafe(`3\\xi^2+${a}=${1 + a}`)}，解得 ${mathSafe(`\\xi=\\pm\\frac{1}{\\sqrt{${1 + a}}}`)}。由于 ${m('\\xi\\in(0,1)')}，只能取正根。`,
      ],
      keySteps: ['验证定理条件', '分别计算割线斜率与导数', '解中值方程并筛选开区间内的根'],
      pitfalls: ['只写导数等于零', '把负根也当作中值点', '遗漏端点不在开区间这一限制'],
      selfCheck: ['所得正根是否严格介于 0 与 1？', '方程另一个根为何被排除？'],
      answerText: m(`\\xi=\\frac{1}{\\sqrt{${1 + a}}}`),
    })),

  v2('open-c112-oblique-asymptote', 3, '函数图像分析', 'advanced', '多项式除法分离两类渐近线', 'solution',
    { a: [-2, -1, 1, 2], c: [1, 2, 3], b: [1, 2] }, ({ a, c, b }) => ({
      stem: `讨论 ${m(`f(x)=\\frac{${b}x^2${a < 0 ? '-' : '+'}${Math.abs(a)}x}{x-${c}}`)} 的渐近线。`,
      solution: [
        `多项式除法得 ${mathSafe(`f(x)=${b}x+${a + b * c}+\\frac{${c * (a + b * c)}}{x-${c}}`)}。`,
        `当 ${m('x\\to\\pm\\infty')} 时末项趋于零，所以斜渐近线为 ${mathSafe(`y=${b}x+${a + b * c}`)}。`,
        `当 ${m(`x\\to${c}`)} 时，分子趋于 ${mathSafe(`${b * c * c + a * c}=${c * (a + b * c)}`)}。若该值非零，则函数趋于无穷；若该值为零，则须进一步约分。因此竖直渐近线需按 ${mathSafe(`c(${a}+${b * c})=0`)} 分类，而本题 ${m(`c=${c}`)}、${m(`a=${a}`)}、${m(`b=${b}`)}，代入即可判断。`,
      ],
      keySteps: ['作多项式除法', '由无穷远极限确定斜渐近线', '检查分子在极点处是否为零'],
      pitfalls: ['把 x=c 无条件当作竖直渐近线', '除法后漏掉常数项', '混淆水平渐近线与斜渐近线'],
      selfCheck: ['除法结果通分能否还原原函数？', '极点处分子是否可能为零？'],
      answerText: `斜渐近线 ${mathSafe(`y=${b}x+${a + b * c}`)}；${c * (a + b * c) === 0 ? `${m(`x=${c}`)} 不是竖直渐近线` : `竖直渐近线 ${m(`x=${c}`)}`}`,
    })),

  v2('open-c112-variable-upper-limit', 4, '变限积分', 'advanced', '固定积分参数与乘积法则', 'solution',
    { a: [1, 2, 3, 4, 5, 6, 7, 8], b: [1, 2] }, ({ a, b }) => ({
      stem: `设 ${m(`F(x)=\\int_0^{${a}}(x-t)e^{-${b}t^2}\\,dt`)}，求 ${m("F'(a)")}。`,
      solution: [
        `将含于上线的因子提出：${mathSafe(`F(x)=x\\int_0^{${a}} e^{-${b}t^2}dt-\\int_0^{${a}} t e^{-${b}t^2}dt`)}。`,
        `对第一项使用乘积法则：${mathSafe(`\\frac{d}{dx}\\left[x\\int_0^{${a}} e^{-${b}t^2}dt\\right]=\\int_0^{${a}} e^{-${b}t^2}dt`)}。`,
        `第二项与 x 无关，导数为零，故 ${mathSafe(`F'(a)=\\int_0^{${a}} e^{-${b}t^2}dt`)}。`,
      ],
      keySteps: ['先把关于 a 的线性因子提出积分号', '分别求导', '观察边界项抵消'],
      pitfalls: ['把 F(x) 当成关于 x 的普通定积分', '误对固定上限 a 求导', '把被积函数中的 x 误当作积分变量'],
      selfCheck: ['积分上限是否为固定常数？', '结果是否与 x 无关？'],
      answerText: m(`\\int_0^a e^{-${b}t^2}\\,dt`),
    })),
]

function mathSafe(expression: string) {
  return m(expression)
}
