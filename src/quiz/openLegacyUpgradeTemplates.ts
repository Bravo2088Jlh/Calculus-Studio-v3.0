import type { OpenSpec, OpenTemplate } from './openTemplates'
import type { QuizChapterId, QuizDifficulty } from './types'

const m = (expression: string) => '$' + expression + '$'

function v2(id: string, chapter: QuizChapterId, topic: string, difficulty: QuizDifficulty,
  structure: string, kind: 'solution' | 'proof', domain: Record<string, readonly number[]>,
  build: (parameters: Record<string, number>) => OpenSpec): OpenTemplate {
  return { id: id + '-v2', version: 2, chapter, topic, difficulty, structure, kind, domain,
    keys: Object.keys(domain), build }
}

export const OPEN_LEGACY_UPGRADE_TEMPLATES: OpenTemplate[] = [
  v2('open-c112-leibniz2', 2, '高阶导数', 'exam', '三项莱布尼茨公式与特殊值检验', 'solution',
    { n: [2, 3, 4, 5], b: [1, 2, 3], a: [-1, 0, 1, 2], c: [0, 1] }, ({ n, b, a, c }) => {
      const ax = a === 0 ? '' : a === 1 ? '+x' : a === -1 ? '-x' : `${a > 0 ? '+' : '-'}${Math.abs(a)}x`
      const constant = c === 0 ? '' : c === 1 ? '+1' : `+${c}`
      const polynomial = `x^2${ax}${constant}`
      const value = n * (n - 1) * b ** (n - 2) + a * n * b ** (n - 1) + c * b ** n
      const signedLinear = `${a * n < 0 ? '-' : '+'}${Math.abs(a * n)}`
      return {
        stem: `设 ${m(`y=(${polynomial})e^{${b}x}`)}，其中 ${m(`n=${n}\\ge2`)}。用莱布尼茨公式求 ${m(`y^{(${n})}(0)`)}，并计算 ${m("y''(0)")}。`,
        solution: [
          `写成 ${m(`y=x^2e^{${b}x}+${a === 0 ? '0' : `${a}x`}e^{${b}x}+${c}e^{${b}x}`)}。多项式次数为 2，所以莱布尼茨公式中对多项式求导超过两次的项恒为零。`,
          `在 ${m('x=0')} 处，${m(`(x^2)''(0)=2`)}、${m(`(${a}x)'(0)=${a}`)}，而 ${m(`(e^{${b}x})^{(k)}(0)=${b}^k`)}；含 ${m('x')} 或 ${m('x^2')} 的未求导因子在该点均为零。因此只有多项式求导二次、一次、零次的三个莱布尼茨项保留。`,
          `故 ${m(`y^{(${n})}(0)=\\binom{${n}}{2}\\cdot2\\cdot${b}^{${n - 2}}+\\binom{${n}}{1}\\cdot(${a})\\cdot${b}^{${n - 1}}+${c}${b}^{${n}}`)}，即 ${m(`y^{(${n})}(0)=${n}(${n - 1})${b}^{${n - 2}}${signedLinear}${b}^{${n - 1}}+${c}${b}^{${n}}=${value}`)}。`,
          `单独计算二阶导：${m(`y''(0)=2+(${a})\\cdot2\\cdot${b}+${c}\\cdot${b}^2=${2 + 2 * a * b + c * b * b}`)}。当 ${m('a=c=0')} 时，它退化为 ${m(`(x^2e^{${b}x})''(0)=2`)}，与 ${m('b')} 无关。`,
        ],
        keySteps: ['将乘积拆为二次、一次、零次多项式乘指数', '排除对多项式求导超过两次的项', '排除在 x=0 处含未求导 x 因子的项', '分别计算保留项的导数值并求和'],
        pitfalls: ['把 (x²e^{bx})′′(0) 错写成 2e^{bx}，正确值为 2', '漏掉一次多项式项或常数项对高阶导数的贡献', '忘记二项式系数', '在 n=2 时误把 b 的零次幂处理为零'],
        selfCheck: ['令 a=c=0、n=2，是否严格得到 (x²e^{bx})′′(0)=2 而不是 2e^{bx}？', '对 x² 求导三次以上是否恒为零？', '三个保留项的系数是否分别为 n(n−1)、an、c？', '把 n=2 代入通式，是否与单独求 y′′(0) 的结果一致？'],
        answerText: `${m(`y^{(${n})}(0)=${value}`)}，${m(`y''(0)=${2 + 2 * a * b + c * b * b}`)}；当 ${m('a=c=0')} 时为 ${m('2')}`,
      }
    }),

  v2('open-c112-integral-by-parts', 4, '分部积分法', 'exam', '模常数递推与零初始值唯一确定', 'proof',
    { n: [3, 4, 5] }, ({ n }) => {
      const factorial = (value: number) => {
        let result = 1
        for (let factor = 2; factor <= value; factor += 1) result *= factor
        return result
      }
      const polynomial = Array.from({ length: n + 1 }, (_, k) => {
        const coefficient = (-1) ** k * factorial(n) / factorial(n - k)
        const power = n - k
        const magnitude = Math.abs(coefficient)
        const body = power === 0 ? String(magnitude)
          : power === 1 ? `${magnitude === 1 ? '' : magnitude}x`
            : `${magnitude === 1 ? '' : magnitude}x^{${power}}`
        return `${k === 0 ? '' : coefficient > 0 ? '+' : '-'}${body}`
      }).join('')
      const polynomialAtZero = (-1) ** n * factorial(n)
      const normalized = `e^x(${polynomial})${polynomialAtZero < 0 ? '+' : '-'}${Math.abs(polynomialAtZero)}`
      const polynomialAtOne = Array.from({ length: n + 1 }, (_, k) =>
        (-1) ** k * factorial(n) / factorial(n - k)).reduce((sum, coefficient) => sum + coefficient, 0)
      return {
        stem: `设 ${m(`I_n=\\int x^ne^x\\,dx`)}（${m('n')} 为非负整数，任意积分常数统一记为 ${m('C')}）。证明不定积分递推 ${m(`I_n=x^ne^x-nI_{n-1}+C\\ (n\\ge1)`)} 在模常数 ${m('C')} 意义下成立；再取初始值 ${m('I_0=e^x+C')}，在规范条件 ${m(`J_n(x)=\\int_0^x t^ne^t\\,dt`)}、${m('J_n(0)=0')} 下唯一确定 ${m('J_n')}。最后求 ${m(`I_{${n}}`)} 与 ${m(`\\int_0^1x^{${n}}e^x\\,dx`)}。`,
        solution: [
          `当 ${m('n\\ge1')} 时取 ${m(`u=x^n`)}、${m('dv=e^xdx')}，则 ${m(`du=nx^{n-1}dx`)}、${m('v=e^x')}。由分部积分，${m(`I_n=x^ne^x-nI_{n-1}+C`)}。这里 ${m('+C')} 不可省略：若上一级原函数带有任意常数，乘以 ${m('-n')} 后仍只改变任意常数，因此等式右边表示一个原函数族，而不是指定了同一常数的函数序列。`,
          `初始原函数族为 ${m('I_0=e^x+C')}。为消除这种任意性，定义 ${m(`J_n(x)=\\int_0^x t^ne^t\\,dt`)}，则 ${m('J_0=e^x-1')}，且对每个 ${m('n\\ge0')} 都有 ${m('J_n(0)=0')}。对定积分分部积分得到唯一递推 ${m(`J_n=x^ne^x-nJ_{n-1}`)}，不再带待定常数。`,
          `令 ${m(`P_n(x)=e^x\\displaystyle\\sum_{k=0}^{n}(-1)^k\\frac{n!}{(n-k)!}x^{n-k}`)}。逐项求导并错位相消可得 ${m(`P_n'(x)=x^ne^x`)}，所以 ${m(`I_n=P_n+C`)}。又因 ${m(`P_n(0)=(-1)^nn!`)}，满足零初始值的原函数只能是 ${m(`J_n=P_n-(-1)^nn!`)}；这同时证明归一化后的解唯一。`,
          `代入 ${m(`n=${n}`)}，得 ${m(`P_{${n}}(x)=e^x(${polynomial})`)}，因此 ${m(`I_{${n}}=e^x(${polynomial})+C`)}，且 ${m(`J_{${n}}(x)=${normalized}`)}。`,
          `由牛顿—莱布尼茨公式，${m(`\\int_0^1x^{${n}}e^x\\,dx=J_{${n}}(1)-J_{${n}}(0)=e(${polynomialAtOne})${polynomialAtZero < 0 ? '+' : '-'}${Math.abs(polynomialAtZero)}`)}。`,
        ],
        keySteps: ['分部积分并在等式右侧明确任意常数 C', '说明各次积分中的任意常数不能误作同一固定常数', '用 J_n(0)=0 与 J_0=e^x−1 消除歧义', '求 P_n 并验证导数及初始值', '用 P_n(0) 归一化后计算定积分'],
        pitfalls: ['递推式漏写 +C，把不定积分误当成唯一函数', '把不同 n 的积分常数误认为彼此绑定', '只求 P_n 而忘记减去 P_n(0)', '把 J_n(1) 当成从 0 到 1 的积分前忘了 J_n(0)=0'],
        selfCheck: ['对 P_n 求导是否恰好得到 xⁿeˣ？', 'P_n(0) 是否等于 (−1)ⁿn!，归一化常数符号是否正确？', 'n=0 时是否退化为 I_0=e^x+C、J_0=e^x−1？', '递推式中的 +C 是否明确表示任意原函数族？'],
        answerText: `模 ${m('C')} 有 ${m(`I_n=x^ne^x-nI_{n-1}+C`)}；${m(`I_{${n}}=e^x(${polynomial})+C`)}；${m(`J_{${n}}(x)=${normalized}`)}；${m(`\\int_0^1x^{${n}}e^x\\,dx=e(${polynomialAtOne})${polynomialAtZero < 0 ? '+' : '-'}${Math.abs(polynomialAtZero)}`)}`,
      }
    }),

  v2('open-c112-tangent', 2, '导数几何意义', 'intermediate', '切线与法线及水平切线分支', 'solution',
    { a: [1, 2, 3], b: [1, 2, 3] }, ({ a, b }) => {
      const slope = 3 * b * b - a
      const y = b ** 3 - a * b
      const ordinate = y < 0 ? `(${y})` : String(y)
      const tangent = `y-${ordinate}=${slope}(x-${b})`
      const normal = slope === 0 ? `x=${b}` : `y-${ordinate}=-\\frac{1}{${slope}}(x-${b})`
      return {
        stem: `求曲线 ${m(`y=x^3-${a}x`)} 在 ${m(`x=${b}`)} 处的切线与法线方程；若切线斜率为零，单独说明法线的形状。`,
        solution: [
          `切点为 ${m(`(${b},${y})`)}，因为 ${m(`y_0=${b}^3-${a}\\cdot${b}=${y}`)}。求导得 ${m(`y'=3x^2-${a}`)}，故切线斜率 ${m(`k=${slope}`)}。`,
          `切线过切点且斜率为 ${m('k')}，所以 ${m(tangent)}。`,
          slope === 0
            ? `此时 ${m(`k=${a}-3${b}^2=0`)}，切线水平。与水平直线垂直的直线竖直，且仍须过切点，故法线为 ${m(normal)}；不能对零取倒数。`
            : `此时 ${m(`k=${3}${b}^2-${a}=${slope}\\ne0`)}，法线斜率为 ${m(`-\\frac{1}{k}`)}，故法线为 ${m(normal)}。两直线都过切点，且斜率乘积为 ${m('-1')}。`,
        ],
        keySteps: ['计算切点纵坐标', '求导并判断切线斜率是否为零', '写切线点斜式方程', '斜率非零时取负倒数并写法线方程', '斜率为零时改用竖直法线'],
        pitfalls: ['answerText 只写法线斜率而漏掉法线方程', '把法线斜率写成 1/k', '切线斜率为零时仍计算 −1/k', '法线没有经过同一切点'],
        selfCheck: ['切线斜率是否等于 3b²−a？', '法线是否经过 (b,y₀)？斜率非零时两斜率乘积是否为 −1？', '若斜率为零，法线是否写成 x=b 而不是含 1/0 的式子？'],
        answerText: `切线 ${m(tangent)}；法线 ${m(normal)}`,
      }
    }),

  v2('open-c112-max-app', 3, '极值与最值', 'intermediate', '可行域两端退化与全局最大值', 'solution',
    { S: [12, 24, 48] }, ({ S }) => {
      const optima: Record<number, readonly [string, string, string]> = {
        12: ['2', '1', '4'],
        24: ['2\\sqrt{2}', '\\sqrt{2}', '8\\sqrt{2}'],
        48: ['4', '2', '32'],
      }
      const [side, height, volume] = optima[S]
      return {
        stem: `用面积为 ${m(`${S}`)} 的材料制作一个无盖方盒，底面为正方形。求使容积最大的底面边长、高与最大容积，并说明为什么最大值不在可行域端点取得。`,
        solution: [
          `设底面边长为 ${m('x')}、高为 ${m('h')}，实际制作要求 ${m('x>0,h>0')}。无盖方盒只有底面和四个侧面，故面积约束为 ${m(`x^2+4xh=${S}`)}，即 ${m(`h=\\frac{${S}-x^2}{4x}`)}。由 ${m('h>0')} 得可行域 ${m(`0<x<\\sqrt{${S}}`)}。`,
          `容积为 ${m(`V(x)=x^2h=\\frac{x(${S}-x^2)}{4}`)}。把它连续延拓到闭区间 ${m(`[0,\\sqrt{${S}}]`)}，则 ${m(`V(0)=V(\\sqrt{${S}})=0`)}，且区间内部为正。`,
          `端点对应退化盒：当 ${m('x\\to0^+')} 时，${m(`h=\\frac{${S}-x^2}{4x}\\to+\\infty`)}，但 ${m(`V(x)\\to0`)}；当 ${m(`x\\to\\sqrt{${S}}^-`)} 时，${m('h\\to0^+')}，且 ${m(`V(x)\\to0`)}。因此两个端点都不可能取得正的最大容积。`,
          `求导得 ${m(`V'(x)=\\frac{${S}-3x^2}{4}`)}、${m(`V''(x)=-\\frac{3x}{2}<0`)}。在可行域内 ${m(`x_*=\\sqrt{${S}/3}`)} 是唯一驻点；且 ${m(`0<x<x_*`)} 时递增、${m(`x_*<x<\\sqrt{${S}}`)} 时递减，所以它是全局最大值点。`,
          `此时 ${m(`x_*=\\sqrt{${S}/3}`)}，${m(`h_*=\\frac{${S}-x_*^2}{4x_*}=\\frac{x_*}{2}`)}，最大容积为 ${m(`V_{\\max}=x_*^2h_*=\\frac{x_*^3}{2}=\\frac{${S}\\sqrt{${S}}}{6\\sqrt{3}}`)}。代入 ${m(`S=${S}`)}，化简得 ${m(`x_*=${side}`)}、${m(`h_*=${height}`)}、${m(`V_{\\max}=${volume}`)}。`,
        ],
        keySteps: ['由 x>0、h>0 写出可行域', '利用无盖面积约束消去 h', '将 V 连续延拓并计算两个端点极限', '用导数符号证明唯一驻点取得全局最大值', '同时求底面边长、高和容积'],
        pitfalls: ['只写 x²+4xh=S 而漏掉 x>0、h>0', '不讨论可行域端点，仅由 V″<0 断言全局最大', '把 x→0 时的高趋于无穷误当成容积趋于无穷', '最大体积公式漏掉因子 1/2 或 1/3'],
        selfCheck: ['可行域是否严格为 0<x<√S，而不是把退化端点当成实际盒子？', 'V 在两个端点的极限是否都为 0？', '最优尺寸是否满足 x*=2h* 且 x²+4x*h*=S？', 'S=12 时是否得到 x*=2、h*=1、Vmax=4？'],
        answerText: `${m(`0<x<\\sqrt{${S}}`)}；底面边长 ${m(`x_*=${side}`)}，高 ${m(`h_*=${height}`)}，最大容积 ${m(`V_{\\max}=${volume}`)}`,
      }
    }),

  v2('open-c112-inflection', 3, '凹凸性与拐点', 'intermediate', '拐点必要条件的双侧符号验证', 'solution',
    { c: [-2, -1, 1, 2, 3] }, ({ c }) => ({
      stem: `设 ${m('y=x^3-3ax^2+bx')} 在 ${m('x=1')} 处有拐点，且该点切线斜率为 ${m(String(c))}，求 ${m('a,b')}。验证所得曲线在 ${m('x=1')} 两侧的凹凸性确实改变，并写出拐点坐标与切线方程。`,
      solution: [
        `求导得 ${m("y'=3x^2-6ax+b")}、${m("y''=6x-6a")}。拐点处二阶导必为零，所以 ${m("y''(1)=6-6a=0")}，解得 ${m('a=1')}。`,
        `由切线斜率条件，${m(`y'(1)=3-6a+b=${c}`)}。代入 ${m('a=1')}，得 ${m(`b=${c + 3}`)}。注意二阶导为零只是必要条件，能否成为拐点还须验证。`,
        `代入 ${m('a=1')} 后，${m("y''(x)=6(x-1)")}。当 ${m('x<1')} 时，${m("y''<0")}，曲线凹；当 ${m('x>1')} 时，${m("y''>0")}，曲线凸。因此经过 ${m('x=1')} 时二阶导由负变正，凹凸性确实改变，故该点确为拐点。`,
        `拐点纵坐标为 ${m(`y(1)=1-3a+b=b-2=${c + 1}`)}，故拐点为 ${m(`(1,${c + 1})`)}。切线斜率为 ${m(String(c))}，切线方程为 ${m(`y-${c < 0 ? `(${c + 1})` : c + 1}=${c}(x-1)`)}。`,
      ],
      keySteps: ['由拐点必要条件 y″(1)=0 求 a', '由 y′(1)=c 求 b', '验证 y″ 在 x=1 左右分别为负和正', '计算拐点纵坐标并写切线'],
      pitfalls: ['把 y″(1)=0 直接当作拐点的充分条件', '只验证 y″ 存在而不检查两侧符号', '把拐点纵坐标误写成 b，正确值为 b−2=c+1', '切线斜率与二阶导条件混淆'],
      selfCheck: ['a=1 时 y″=6(x−1) 是否在 x<1 为负、x>1 为正？', 'b−2 是否等于 c+1？', '所得切线是否经过拐点且斜率为 c？'],
      answerText: `${m('a=1')}，${m(`b=${c + 3}`)}；${m("y''=6(x-1)")} 在 ${m('x=1')} 两侧由负变正；拐点 ${m(`(1,${c + 1})`)}；切线 ${m(`y-${c < 0 ? `(${c + 1})` : c + 1}=${c}(x-1)`)}`,
    })),
]

export const OPEN_LEGACY_SUPERSEDED_IDS: readonly string[] = [
  'open-leibniz2',
  'open-integral-by-parts',
  'open-tangent',
  'open-max-app',
  'open-inflection',
]
