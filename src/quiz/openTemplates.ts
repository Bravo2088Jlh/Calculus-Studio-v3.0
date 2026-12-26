import type { QuizChapterId, QuizDifficulty } from './types'
import { createTemplateRegistry } from './templateIntegrity'
import { FROZEN_OPEN_UPGRADE_TEMPLATES, OPEN_UPGRADE_TEMPLATES } from './openUpgradeTemplates'
import { OPEN_LEGACY_SUPERSEDED_IDS, OPEN_LEGACY_UPGRADE_TEMPLATES } from './openLegacyUpgradeTemplates'

export interface OpenSpec {
  stem: string
  solution: string[]
  keySteps: string[]
  pitfalls: string[]
  selfCheck: string[]
  answerText?: string
}

export interface OpenTemplate {
  id: string
  version: number
  chapter: QuizChapterId
  topic: string
  difficulty: QuizDifficulty
  structure: string
  keys: readonly string[]
  domain: Record<string, readonly number[]>
  kind: 'solution' | 'proof'
  build: (parameters: Record<string, number>) => OpenSpec
}

const m = (expression: string) => '$' + expression + '$'
const signedTerm = (coefficient: number, variable: string) =>
  coefficient === 0 ? '' : coefficient > 0 ? `+${coefficient}${variable}` : `-${-coefficient}${variable}`

function template(id: string, chapter: QuizChapterId, topic: string, difficulty: QuizDifficulty,
  structure: string, kind: 'solution' | 'proof', domain: Record<string, readonly number[]>,
  build: OpenTemplate['build']): OpenTemplate {
  return { id: id + '-v1', version: 1, chapter, topic, difficulty, structure, kind, domain,
    keys: Object.keys(domain), build }
}

const OPEN_TEMPLATE_CANDIDATES: OpenTemplate[] = [
  template('open-limit-param', 1, '极限四则运算', 'advanced', '含参分式极限反求系数', 'solution',
    { a: [1, 2, 3], b: [2, 3, 4, 5] }, ({ a, b }) => ({
      stem: `已知 ${m(`\\lim_{x\\to ${a}}\\frac{x^2+px+q}{x-${a}}=${b}`)}，求常数 ${m('p,q')} 及极限值。`,
      solution: [
        `分母趋于 0，而极限存在，故分子在 ${m(`x=${a}`)} 处必须为 0：${m(`${a}^2+${a}p+q=0`)}。`,
        `由洛必达法则，${m(`\\lim_{x\\to ${a}}\\frac{2x+p}{1}=2\\cdot${a}+p=${b}`)}，解得 ${m(`p=${b - 2 * a}`)}。`,
        `回代分子为零的条件：${m(`q=-${a}^2-${a}p=${a * (a - b)}`)}。`,
        `此时极限值为 ${m(String(b))}。`,
      ],
      keySteps: ['分母为零但极限存在，先令分子为零', '洛必达法则求极限', '联立解出 p、q'],
      pitfalls: ['忘记先令分子为零', '洛必达求导时漏掉系数 2', '回代时符号出错'],
      selfCheck: ['p、q 是否同时满足分子为零与极限值两个条件？', '把 p、q 代回后能否因式分解并约去 x−a？'],
      answerText: `${m(`p=${b - 2 * a}`)}，${m(`q=${a * (a - b)}`)}，极限为 ${m(String(b))}`,
    })),
  template('open-infinitesimal', 1, '无穷小等价替换', 'intermediate', '无穷小阶数与极限', 'solution',
    { a: [2, 3, 4] }, ({ a }) => ({
      stem: `当 ${m('x\\to0')} 时，确定 ${m(`\\alpha=1-\\cos(${a}x)`)} 关于 ${m('x')} 的阶数，并求 ${m(`\\lim_{x\\to0}\\frac{1-\\cos(${a}x)}{x^2}`)}。`,
      solution: [
        `利用 ${m('1-\\cos u\\sim\\frac{u^2}{2}\\ (u\\to0)')}，取 ${m(`u=${a}x`)}。`,
        `于是 ${m(`1-\\cos(${a}x)\\sim\\frac{${a * a}x^2}{2}`)}，故 ${m('\\alpha')} 是 ${m('x')} 的二阶无穷小。`,
        `因此 ${m(`\\lim_{x\\to0}\\frac{1-\\cos(${a}x)}{x^2}=\\frac{${a * a}}{2}`)}。`,
      ],
      keySteps: ['用 1−cos u ~ u²/2 作等价替换', '比较 x 的最高次幂确定阶数'],
      pitfalls: ['把 1−cos(ax) 误当作一阶无穷小', '漏掉系数 a²'],
      selfCheck: ['等价替换后 x² 的系数是否为 a²/2？', '极限结果是否与泰勒展开 −(ax)²/2 一致？'],
      answerText: `${m(`${a * a}/2`)}，二阶`,
    })),
  template('open-sequence', 1, '数列极限', 'exam', '单调有界原理证明数列收敛', 'proof',
    { s: [0, 1, 2] }, ({ s }) => {
      const starts = ['\\sqrt{2}', '\\sqrt{3}', '1']
      const start = starts[s] ?? starts[0]
      return {
        stem: `设 ${m(`a_1=${start}`)}，${m('a_{n+1}=\\sqrt{2+a_n}')}（${m('n\\ge1')}）。证明数列 ${m('\\{a_n\\}')} 收敛，并求其极限。`,
        solution: [
          `先用归纳法证明 ${m('0<a_n<2')}。当 ${m('n=1')} 时成立；若 ${m('0<a_n<2')}，则 ${m('0<a_{n+1}=\\sqrt{2+a_n}<2')}。`,
          `再证单调递增：${m('a_{n+1}^2-a_n^2=2+a_n-a_n^2=(2-a_n)(1+a_n)>0')}，故 ${m('a_{n+1}>a_n')}。`,
          `由单调有界原理，${m('\\{a_n\\}')} 收敛，设极限为 ${m('L')}。`,
          `对递推式两边取极限：${m('L=\\sqrt{2+L}')}，即 ${m('L^2-L-2=0')}，得 ${m('L=2')} 或 ${m('L=-1')}。由 ${m('a_n>0')} 舍去负值，故 ${m('\\lim_{n\\to\\infty}a_n=2')}。`,
        ],
        keySteps: ['归纳证明有界', '作差证明单调递增', '单调有界推出收敛', '对递推式取极限求解'],
        pitfalls: ['只猜极限不证明存在性', '解二次方程后不排除负根', '作差时符号判断错误'],
        selfCheck: ['有界性与单调性是否都给出了归纳证明？', '极限方程的两个根是否都检查了合理性？'],
        answerText: m('\\lim\\limits_{n\\to\\infty}a_n=2'),
      }
    }),
  template('open-exp-limit', 1, '函数极限', 'advanced', '幂指函数极限的高阶展开', 'solution',
    { a: [1, 2, 3] }, ({ a }) => ({
      stem: `求 ${m(`\\lim_{x\\to0}\\frac{(1+${a}x)^{1/x}-e^{${a}}}{x}`)}。`,
      solution: [
        `取对数：${m(`\\ln(1+${a}x)^{1/x}=\\frac{\\ln(1+${a}x)}{x}`)}。利用 ${m(`\\ln(1+${a}x)=${a}x-\\frac{${a * a}x^2}{2}+o(x^2)`)}，得 ${m(`\\ln(1+${a}x)^{1/x}=${a}-\\frac{${a * a}x}{2}+o(x)`)}。`,
        `于是 ${m(`(1+${a}x)^{1/x}=e^{${a}}\\exp\\left(-\\frac{${a * a}x}{2}+o(x)\\right)=e^{${a}}\\left(1-\\frac{${a * a}x}{2}+o(x)\\right)`)}。`,
        `代回原式：${m(`\\frac{e^{${a}}\\left(-\\frac{${a * a}x}{2}+o(x)\\right)}{x}\\to-\\frac{${a * a}e^{${a}}}{2}`)}。`,
      ],
      keySteps: ['写成指数形式并取对数', '对数展开到 x 的一次项', '指数函数展开后减去 e^a'],
      pitfalls: ['直接把 (1+ax)^{1/x} 当作 e^a', '展开阶数不足导致主项抵消后无信息', '漏掉负号'],
      selfCheck: ['对数展开是否保留到 x 项？', '结果是否与 a=1 时的经典极限 −e/2 一致？'],
      answerText: m(`-\\frac{${a * a}e^{${a}}}{2}`),
    })),
  template('open-implicit2', 2, '隐函数求导', 'advanced', '隐函数二阶导数', 'solution',
    { a: [2, 3, 4] }, ({ a }) => ({
      stem: `曲线 ${m(`x^2+${a}y^2=${a + 1}`)} 过点 ${m('(1,1)')}。求该点处的 ${m("y'")} 与 ${m("y''")}。`,
      solution: [
        `两边对 ${m('x')} 求导：${m(`2x+${2 * a}yy'=0`)}，故 ${m("y'=-\\frac{x}{" + a + "y}")}。在 ${m('(1,1)')} 处 ${m(`y'=-\\frac{1}{${a}}`)}。`,
        `对 ${m(`2x+${2 * a}yy'=0`)} 再求导：${m(`2+${2 * a}(y')^2+${2 * a}yy''=0`)}。`,
        `代入 ${m('x=1,y=1')} 与 ${m(`y'=-1/${a}`)}：${m(`2+${2 * a}\\cdot\\frac{1}{${a * a}}+${2 * a}y''=0`)}，解得 ${m(`y''=-\\frac{${a + 1}}{${a * a}}`)}。`,
      ],
      keySteps: ['一阶隐式求导', '再对 x 求导并保留 y′', '代入点坐标与一阶导数'],
      pitfalls: ['二阶求导时漏掉 y′ 的平方项', '代入时混淆 x 与 y'],
      selfCheck: ['一阶导数在 (1,1) 处是否为 −1/a？', '二阶导数结果是否与直接对 −x/(ay) 求导一致？'],
      answerText: `${m(`y'=-\\frac{1}{${a}}`)}，${m(`y''=-\\frac{${a + 1}}{${a * a}}`)}`,
    })),
  template('open-parametric2', 2, '参数方程求导', 'advanced', '参数曲线二阶导数', 'solution',
    { a: [-2, -1, 1, 2], b: [1, 2, 3] }, ({ a, b }) => ({
      stem: `设曲线由 ${m('x=t^2')}，${m(`y=t^3${signedTerm(a, 't')}`)} 给出。求 ${m(`t=${b}`)} 处的 ${m('\\dfrac{d^2y}{dx^2}')}。`,
      solution: [
        `${m(`\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}=\\frac{3t^2${a >= 0 ? '+' : '-'}${Math.abs(a)}}{2t}`)}。`,
        `${m(`\\frac{d^2y}{dx^2}=\\frac{1}{2t}\\cdot\\frac{d}{dt}\\left(\\frac{3t^2${a >= 0 ? '+' : '-'}${Math.abs(a)}}{2t}\\right)=\\frac{3t^2${a >= 0 ? '-' : '+'}${Math.abs(a)}}{4t^3}`)}。`,
        `代入 ${m(`t=${b}`)}：${m(`\\frac{3\\cdot${b * b}${a >= 0 ? '-' : '+'}${Math.abs(a)}}{4\\cdot${b * b * b}}`)}。`,
        `化简得 ${m(`\\frac{${3 * b * b - a}}{${4 * b * b * b}}`)}。`,
      ],
      keySteps: ['先求 dy/dt 与 dx/dt', '二阶导等于 (d/dt)(dy/dx) 除以 dx/dt', '代入参数值'],
      pitfalls: ['直接把 y 对 t 求二阶导当作 d²y/dx²', '漏除 dx/dt'],
      selfCheck: ['是否先算出一阶导再对 t 求导？', '结果分母是否含 t³ 因子？'],
      answerText: m(`\\frac{${3 * b * b - a}}{${4 * b * b * b}}`),
    })),
  template('open-leibniz2', 2, '高阶导数', 'exam', '莱布尼茨公式求高阶导数值', 'solution',
    { n: [3, 4, 5], b: [1, 2, 3] }, ({ n, b }) => ({
      stem: `设 ${m(`y=x^2e^{${b}x}`)}，求 ${m(`y^{(${n})}(0)`)}。`,
      solution: [
        `由莱布尼茨公式，只有对 ${m('e^{' + b + 'x}')} 求导 ${m(`${n}`)} 次、对 ${m('x^2')} 不求导或求导两次的项在 ${m('x=0')} 处可能非零。`,
        `${m(`y^{(${n})}=x^2\\cdot${b}^{${n}}e^{${b}x}+${n}\\cdot2x\\cdot${b}^{${n - 1}}e^{${b}x}+\\frac{${n}(${n}-1)}{2}\\cdot2\\cdot${b}^{${n - 2}}e^{${b}x}`)}。`,
        `令 ${m('x=0')}，前两项为 0，得 ${m(`y^{(${n})}(0)=${n}(${n - 1})${b}^{${n - 2}}`)}。`,
      ],
      keySteps: ['莱布尼茨公式展开', '只保留 x=0 处非零项', '计算组合系数'],
      pitfalls: ['忘记组合数', '多保留含 x 的项', '指数系数 b 的幂次错误'],
      selfCheck: ['n=2 时公式是否退化为 2e^{bx} 的二阶导？', 'x=0 处含 x 项是否确实为零？'],
      answerText: m(`${n}(${n - 1})${b}^{${n - 2}}`),
    })),
  template('open-diff-osc', 2, '导数定义', 'exam', '振荡因子的连续与可导性讨论', 'proof',
    { a: [1, 2, 3, 4] }, ({ a }) => ({
      stem: `设 ${m(`f(x)=\\begin{cases}x^{${a}}\\sin\\dfrac{1}{x},&x\\ne0\\\\0,&x=0\\end{cases}`)}。讨论 ${m('f')} 在 ${m('x=0')} 处的连续性与可导性。`,
      solution: [
        `连续性：${m(`|x^{${a}}\\sin(1/x)|\\le|x|^{${a}}\\to0`)}，故 ${m('f')} 在 ${m('x=0')} 连续。`,
        `可导性：考察 ${m(`\\frac{f(h)-f(0)}{h}=h^{${a - 1}}\\sin\\frac{1}{h}`)}。`,
        a === 1
          ? `当 ${m('a=1')} 时，${m('\\sin(1/h)')} 在 ${m('h\\to0')} 时振荡无极限，故不可导。`
          : `当 ${m(`a=${a}>1`)} 时，${m(`|h^{${a - 1}}\\sin(1/h)|\\le|h|^{${a - 1}}\\to0`)}，故 ${m("f'(0)=0")}，可导。`,
        `因此该函数在 ${m('x=0')} 处连续；${m(`a=${a}`)} 时${a === 1 ? '不可导' : "可导且 f'(0)=0"}。`,
      ],
      keySteps: ['用有界性估计证明连续', '写出差商表达式', '按指数大小讨论差商极限'],
      pitfalls: ['由连续性直接推出可导', '忽略 sin(1/h) 的振荡'],
      selfCheck: ['差商中 h 的幂次是否为 a−1？', 'a=1 与 a>1 的结论是否区分？'],
      answerText: m(a === 1 ? '连续但不可导' : `连续且 f'(0)=0`),
    })),
  template('open-tangent', 2, '导数几何意义', 'intermediate', '三次曲线切线与法线', 'solution',
    { a: [1, 2], b: [1, 2, 3] }, ({ a, b }) => {
      const slope = 3 * b * b - a
      const y = b * b * b - a * b
      return {
        stem: `求曲线 ${m(`y=x^3-${a}x`)} 在 ${m(`x=${b}`)} 处的切线方程与法线方程。`,
        solution: [
          `切点纵坐标 ${m(`y_0=${b}^3-${a}\\cdot${b}=${y}`)}，即切点 ${m(`(${b},${y})`)}。`,
          `${m(`y'=3x^2-${a}`)}，故切线斜率 ${m(`k=${slope}`)}。`,
          `切线：${m(`y-${y < 0 ? `(${y})` : y}=${slope}(x-${b})`)}；法线斜率 ${m(`-\\frac{1}{${slope}}`)}，法线：${m(`y-${y < 0 ? `(${y})` : y}=-\\frac{1}{${slope}}(x-${b})`)}。`,
        ],
        keySteps: ['求切点坐标', '求导得切线斜率', '法线斜率取负倒数'],
        pitfalls: ['切点纵坐标代入错误', '法线斜率忘记取负倒数'],
        selfCheck: ['切线斜率是否等于 3b²−a？', '法线斜率乘积是否为 −1？'],
        answerText: `切线 ${m(`y=${slope}(x-${b})${y >= 0 ? '+' : '-'}${Math.abs(y)}`)}，法线斜率 ${m(`-1/${slope}`)}`,
      }
    }),
  template('open-related', 2, '微分及其应用', 'intermediate', '球体体积与表面积变化率', 'solution',
    { r: [1, 2, 3], R: [2, 3, 4] }, ({ r, R }) => ({
      stem: `一个球体半径以 ${m(`${r}\\ \\text{cm/s}`)} 的速率增大。当半径为 ${m(`${R}\\ \\text{cm}`)} 时，求体积与表面积的增长率。`,
      solution: [
        `体积 ${m('V=\\frac{4}{3}\\pi R^3')}，故 ${m('\\frac{dV}{dt}=4\\pi R^2\\frac{dR}{dt}')}。`,
        `表面积 ${m('S=4\\pi R^2')}，故 ${m('\\frac{dS}{dt}=8\\pi R\\frac{dR}{dt}')}。`,
        `代入 ${m(`R=${R}`)}、${m(`\\frac{dR}{dt}=${r}`)}：${m(`\\frac{dV}{dt}=4\\pi\\cdot${R * R}\\cdot${r}=${4 * r * R * R}\\pi`)}，${m(`\\frac{dS}{dt}=8\\pi\\cdot${R}\\cdot${r}=${8 * r * R}\\pi`)}。`,
      ],
      keySteps: ['写出 V、S 关于 R 的公式', '链式法则乘 dR/dt', '代入数值'],
      pitfalls: ['体积公式漏掉 4/3', '表面积变化率漏乘 2'],
      selfCheck: ['dV/dt 是否为 4πR²·r？', 'dS/dt 是否为 8πR·r？'],
      answerText: `${m(`${4 * r * R * R}\\pi`)} cm³/s，${m(`${8 * r * R}\\pi`)} cm²/s`,
    })),
  template('open-piecewise-diff', 2, '函数连续性', 'intermediate', '分段点连续与可导', 'solution',
    { a: [1, 2, 3] }, ({ a }) => ({
      stem: `设 ${m(`f(x)=\\begin{cases}\\dfrac{e^{${a}x}-1}{x},&x\\ne0\\\\ b,&x=0\\end{cases}`)}。若 ${m('f')} 在 ${m('x=0')} 处连续，求 ${m('b')}；进一步求 ${m("f'(0)")}。`,
      solution: [
        `连续性要求 ${m(`b=\\lim_{x\\to0}\\frac{e^{${a}x}-1}{x}=${a}`)}（等价无穷小 ${m(`e^{${a}x}-1\\sim${a}x`)}）。`,
        `计算 ${m("f'(0)=\\lim_{h\\to0}\\frac{f(h)-f(0)}{h}")}，其中 ${m('f(0)=b=' + a)}。`,
        `${m(`f'(0)=\\lim_{h\\to0}\\frac{e^{${a}h}-1-${a}h}{h^2}`)}。把 ${m(`e^{${a}h}=1+${a}h+\\frac{${a * a}h^2}{2}+o(h^2)`)} 代入，得 ${m(`f'(0)=\\frac{${a * a}}{2}`)}。`,
      ],
      keySteps: ['用等价无穷小求连续条件 b=a', '用导数定义把差商化为二阶小量比', '泰勒展开到 h² 项'],
      pitfalls: ['直接把 f(0) 当作 0', '求导时对分式直接套商法则而忽略 x=0 未定义'],
      selfCheck: ['b 是否等于 x→0 时的函数极限？', 'f′(0) 是否等于 a²/2 而不是 a？'],
      answerText: `${m(`b=${a}`)}，${m(`f'(0)=\\frac{${a * a}}{2}`)}`,
    })),
  template('open-discontinuity-classify', 2, '间断点分类', 'intermediate', '约去公因式后判别间断类型', 'solution',
    { a: [1, 2], b: [3, 4, 5] }, ({ a, b }) => ({
      stem: `求 ${m(`f(x)=\\frac{x-${a}}{x^2-${a + b}x+${a * b}}`)} 的间断点，并指出类型。`,
      solution: [
        `分母因式分解：${m(`x^2-${a + b}x+${a * b}=(x-${a})(x-${b})`)}，故间断点为 ${m(`x=${a}`)} 与 ${m(`x=${b}`)}。`,
        `在 ${m(`x=${a}`)} 处，约去公因式得 ${m(`f(x)=\\frac{1}{x-${b}}\\ (x\\ne${a})`)}，极限为 ${m(`\\frac{1}{${a - b}}`)}，故 ${m(`x=${a}`)} 是可去间断点。`,
        `在 ${m(`x=${b}`)} 处，${m(`\\lim_{x\\to${b}}|f(x)|=+\\infty`)}，故 ${m(`x=${b}`)} 是无穷间断点（第二类）。`,
      ],
      keySteps: ['分母因式分解找间断点', '约去公因式判断可去间断', '考察单侧极限判断无穷间断'],
      pitfalls: ['把可去间断点误判为无穷间断', '约分后忘记排除原间断点'],
      selfCheck: ['两个间断点是否分别求了极限？', '可去间断点的极限值是否为 1/(a−b)？'],
      answerText: `${m(`x=${a}`)} 可去，${m(`x=${b}`)} 无穷`,
    })),
  template('open-rolle-aux', 3, '罗尔定理', 'exam', '构造指数辅助函数证明存在性', 'proof',
    { k: [-1, 1, 2, 3] }, ({ k }) => {
      const coef = `${k > 0 ? '+' : '-'}${Math.abs(k) === 1 ? '' : Math.abs(k)}`
      const expo = Math.abs(k) === 1 ? (k > 0 ? '' : '-') : String(k)
      return {
        stem: `设 ${m('f')} 在 ${m('[0,1]')} 上连续、在 ${m('(0,1)')} 内可导，且 ${m('f(0)=f(1)=0')}。证明：存在 ${m('\\xi\\in(0,1)')}，使 ${m(`f'(\\xi)${coef}f(\\xi)=0`)}。`,
        solution: [
          `构造辅助函数 ${m(`F(x)=e^{${expo}x}f(x)`)}。`,
          `${m('F')} 在 ${m('[0,1]')} 上连续、在 ${m('(0,1)')} 内可导，且 ${m('F(0)=F(1)=0')}。`,
          `由罗尔定理，存在 ${m('\\xi\\in(0,1)')} 使 ${m(`F'(\\xi)=e^{${expo}\\xi}\\left(f'(\\xi)${coef}f(\\xi)\\right)=0`)}。`,
          `因 ${m(`e^{${expo}\\xi}\\ne0`)}，故 ${m(`f'(\\xi)${coef}f(\\xi)=0`)}。`,
        ],
        keySteps: ['构造 e^{kx}f(x)', '验证罗尔定理三个条件', '由 F′ 的因子分解得结论'],
        pitfalls: ['辅助函数构造错误', '不验证闭区间连续与开区间可导'],
        selfCheck: ['F(0) 与 F(1) 是否都为零？', 'F′ 中是否恰好出现目标表达式？'],
        answerText: `取 ${m(`F(x)=e^{${expo}x}f(x)`)}，由罗尔定理得证`,
      }
    }),
  template('open-ineq', 3, '拉格朗日中值定理', 'advanced', '对数不等式的双边界证明', 'proof',
    { v: [1] }, () => ({
      stem: `证明：当 ${m('x>0')} 时，${m('\\dfrac{x}{1+x}<\\ln(1+x)<x')}。`,
      solution: [
        `对 ${m('f(t)=\\ln(1+t)')} 在 ${m('[0,x]')} 上使用拉格朗日中值定理：存在 ${m('\\xi\\in(0,x)')} 使 ${m('\\ln(1+x)-\\ln1=\\frac{x}{1+\\xi}')}。`,
        `由 ${m('0<\\xi<x')} 得 ${m('\\frac{1}{1+x}<\\frac{1}{1+\\xi}<1')}。`,
        `各边乘以 ${m('x>0')}，得 ${m('\\frac{x}{1+x}<\\ln(1+x)<x')}。`,
      ],
      keySteps: ['对 ln(1+t) 在 [0,x] 上用拉格朗日中值定理', '估计 1/(1+ξ) 的范围', '乘以 x'],
      pitfalls: ['忽略 ξ 的取值范围', '不等式方向乘负数时出错'],
      selfCheck: ['中值定理的区间与端点是否正确？', '两边界的严格性是否由 ξ∈(0,x) 保证？'],
      answerText: '由拉格朗日中值定理，两边同乘 x>0',
    })),
  template('open-monotone-param', 3, '函数单调性', 'advanced', '含参三次函数的单调性与零点个数', 'solution',
    { a: [1, 2, 3] }, ({ a }) => ({
      stem: `设 ${m(`f(x)=x^3-${3 * a}x+1`)}。讨论 ${m('f')} 的单调区间、极值，并判断方程 ${m('f(x)=0')} 的实根个数。`,
      solution: [
        `${m(`f'(x)=3x^2-${3 * a}=3(x^2-${a})`)}，驻点为 ${m(`x=\\pm\\sqrt{${a}}`)}。`,
        `当 ${m(`x<-\\sqrt{${a}}`)} 或 ${m(`x>\\sqrt{${a}}`)} 时 ${m("f'>0")}，函数递增；在 ${m(`(-\\sqrt{${a}},\\sqrt{${a}})`)} 内 ${m("f'<0")}，函数递减。`,
        `极大值 ${m(`f(-\\sqrt{${a}})=${2 * a}\\sqrt{${a}}+1>0`)}，极小值 ${m(`f(\\sqrt{${a}})=1-${2 * a}\\sqrt{${a}}<0`)}。`,
        `由极值异号且两端趋于 ${m('\\pm\\infty')}，曲线与 ${m('x')} 轴有三个交点，故方程有三个不同实根。`,
      ],
      keySteps: ['求导并解驻点', '列表判断单调区间', '计算极值并利用介值定理数根'],
      pitfalls: ['驻点处二阶导符号判断错误', '极值符号计算错误导致根的个数错误'],
      selfCheck: ['极大值是否为正、极小值是否为负？', '三次函数两端趋势是否支持三个根？'],
      answerText: `三个不同实根；极大值 ${m(`${2 * a}\\sqrt{${a}}+1`)}，极小值 ${m(`1-${2 * a}\\sqrt{${a}}`)}`,
    })),
  template('open-max-app', 3, '极值与最值', 'intermediate', '无盖方盒容积最优化', 'solution',
    { S: [12, 24, 48] }, ({ S }) => ({
      stem: `用面积为 ${m(`${S}`)} 的材料制作一个无盖方盒，底面为正方形。求使容积最大的底面边长与最大容积。`,
      solution: [
        `设底面边长 ${m('x')}、高 ${m('h')}，则 ${m(`x^2+4xh=${S}`)}，故 ${m(`h=\\frac{${S}-x^2}{4x}`)}。`,
        `容积 ${m(`V=x^2h=\\frac{x(${S}-x^2)}{4}`)}，${m(`V'(x)=\\frac{${S}-3x^2}{4}`)}。`,
        `令 ${m("V'=0")} 得 ${m(`x=\\sqrt{${S}/3}`)}；${m("V''<0")}，故为最大值点。`,
        `最大容积 ${m(`V=\\frac{1}{4}\\cdot\\sqrt{\\frac{${S}}{3}}\\left(${S}-\\frac{${S}}{3}\\right)=\\frac{${S}\\sqrt{${S}}}{6\\sqrt{3}}`)}。`,
      ],
      keySteps: ['设边长与高并利用面积约束消元', '写出容积函数', '求导求驻点并验证最大'],
      pitfalls: ['忘记无盖所以只有一个底面', '不验证驻点为最大值'],
      selfCheck: ['面积约束是否为 x²+4xh=S？', '最大容积是否为正？'],
      answerText: `${m(`x=\\sqrt{${S}/3}`)}，最大容积 ${m(`\\frac{${S}\\sqrt{${S}}}{6\\sqrt{3}}`)}`,
    })),
  template('open-inflection', 3, '凹凸性与拐点', 'intermediate', '由拐点与切线斜率反求系数', 'solution',
    { c: [-2, -1, 1, 2, 3] }, ({ c }) => ({
      stem: `设 ${m('y=x^3-3ax^2+bx')} 在 ${m('x=1')} 处有拐点，且该点切线斜率为 ${m(String(c))}，求 ${m('a,b')}。`,
      solution: [
        `${m("y'=3x^2-6ax+b")}，${m("y''=6x-6a")}。`,
        `拐点处二阶导为零：${m('y\'\'(1)=6-6a=0')}，故 ${m('a=1')}。`,
        `切线斜率 ${m(`y'(1)=3-6a+b=${c}`)}，代入 ${m('a=1')} 得 ${m(`b=${c + 3}`)}。`,
      ],
      keySteps: ['二阶导为零给拐点条件', '一阶导给斜率条件', '联立解 a、b'],
      pitfalls: ['把拐点条件误写成一阶导为零', '斜率条件代入错误'],
      selfCheck: ['a=1 时 y″ 在 x=1 两侧是否变号？', 'b 是否使 y′(1)=c？'],
      answerText: `${m('a=1')}，${m(`b=${c + 3}`)}`,
    })),
  template('open-root-count', 3, '函数图像分析', 'exam', '含参三次方程根的个数讨论', 'solution',
    { a: [-2, -1, 0, 1, 2] }, ({ a }) => {
      const relation = Math.abs(a) > 2 ? '一个实根' : Math.abs(a) === 2 ? '两个不同实根' : '三个不同实根'
      return {
        stem: `讨论方程 ${m(`x^3-3x${signedTerm(a, '')}=0`)} 的实根个数。`,
        solution: [
          `设 ${m(`f(x)=x^3-3x${signedTerm(a, '')}`)}，${m("f'(x)=3x^2-3=3(x-1)(x+1)")}。`,
          `极大值 ${m(`f(-1)=${a + 2}`)}，极小值 ${m(`f(1)=${a - 2}`)}。`,
          `当极大值大于 0 且极小值小于 0 时（即 ${m('|a|<2')}），曲线与 x 轴有三个交点；当极值之一为零时（${m('|a|=2')}），有两个不同实根；当两个极值同号时（${m('|a|>2')}），只有一个实根。`,
          `本题 ${m(`a=${a}`)}，故有${relation}。`,
        ],
        keySteps: ['求导找极值点', '计算极大值与极小值', '按极值符号分类讨论'],
        pitfalls: ['极值符号判断错误', '忽略重根情形'],
        selfCheck: ['极大值是否为 a+2、极小值是否为 a−2？', '本题 a 的值落在哪个区间？'],
        answerText: relation,
      }
    }),
  template('open-parts', 4, '分部积分法', 'advanced', '多项式乘指数函数的分部积分', 'solution',
    { a: [1, 2, 3] }, ({ a }) => ({
      stem: `求 ${m(`\\int x^2e^{${a}x}\\,dx`)}。`,
      solution: [
        `第一次分部：取 ${m('u=x^2')}，${m(`dv=e^{${a}x}dx`)}，得 ${m(`\\frac{x^2e^{${a}x}}{${a}}-\\frac{2}{${a}}\\int xe^{${a}x}dx`)}。`,
        `第二次分部：${m(`\\int xe^{${a}x}dx=\\frac{xe^{${a}x}}{${a}}-\\frac{e^{${a}x}}{${a * a}}`)}。`,
        `合并得 ${m(`\\int x^2e^{${a}x}dx=e^{${a}x}\\left(\\frac{x^2}{${a}}-\\frac{2x}{${a * a}}+\\frac{2}{${a * a * a}}\\right)+C`)}。`,
      ],
      keySteps: ['两次分部积分', '每次取多项式为 u', '合并同类项并加常数'],
      pitfalls: ['分部次数不足', '系数 1/a 漏乘', '忘记积分常数'],
      selfCheck: ['对结果求导是否还原 x²e^{ax}？', '各项系数是否为 a 的相应幂次？'],
      answerText: m(`e^{${a}x}\\left(\\frac{x^2}{${a}}-\\frac{2x}{${a * a}}+\\frac{2}{${a * a * a}}\\right)+C`),
    })),
  template('open-rational-arctan', 4, '有理函数积分', 'advanced', '配方后化为反正切积分', 'solution',
    { a: [-1, 1, 2], b: [1, 2, 3] }, ({ a, b }) => ({
      stem: `求 ${m(`\\int\\frac{dx}{x^2${signedTerm(2 * a, 'x')}+${a * a + b * b}}`)}。`,
      solution: [
        `配方：${m(`x^2${signedTerm(2 * a, 'x')}+${a * a + b * b}=(x${signedTerm(a, '')})^2+${b * b}`)}。`,
        `令 ${m(`u=x${signedTerm(a, '')}`)}，则 ${m(`\\int\\frac{du}{u^2+${b * b}}=\\frac{1}{${b}}\\arctan\\frac{u}{${b}}+C`)}。`,
        `回代得 ${m(`\\frac{1}{${b}}\\arctan\\frac{x${signedTerm(a, '')}}{${b}}+C`)}。`,
      ],
      keySteps: ['分母配方', '换元 u=x+a', '套用反正切积分公式'],
      pitfalls: ['配方符号错误', '漏掉系数 1/b'],
      selfCheck: ['配方后常数项是否为 b²？', '对结果求导是否还原被积函数？'],
      answerText: m(`\\frac{1}{${b}}\\arctan\\frac{x${signedTerm(a, '')}}{${b}}+C`),
    })),
  template('open-trig-product', 4, '三角函数积分', 'intermediate', '倍角公式化简三角积分', 'solution',
    { a: [1, 2, 3] }, ({ a }) => ({
      stem: `求 ${m(`\\int\\sin(${a}x)\\cos(${a}x)\\,dx`)}。`,
      solution: [
        `利用 ${m(`\\sin(${a}x)\\cos(${a}x)=\\frac{1}{2}\\sin(${2 * a}x)`)}。`,
        `于是 ${m(`\\int\\sin(${a}x)\\cos(${a}x)dx=\\frac{1}{2}\\int\\sin(${2 * a}x)dx`)}。`,
        `计算得 ${m(`-\\frac{1}{${4 * a}}\\cos(${2 * a}x)+C`)}。`,
      ],
      keySteps: ['用倍角公式合并', '对 sin(kx) 积分', '除以频率系数'],
      pitfalls: ['倍角因子 2 丢失', '积分后频率系数除错'],
      selfCheck: ['结果求导是否为 sin(ax)cos(ax)？', '分母是否为 4a？'],
      answerText: m(`-\\frac{1}{${4 * a}}\\cos(${2 * a}x)+C`),
    })),
  template('open-radical', 4, '第二类换元积分法', 'exam', '三角换元处理根式积分', 'solution',
    { a: [1, 2, 3] }, ({ a }) => ({
      stem: `求 ${m(`\\int\\frac{\\sqrt{${a * a}-x^2}}{x^2}\\,dx`)}（${m('0<|x|<' + a)}）。`,
      solution: [
        `令 ${m(`x=${a}\\sin t`)}，${m(`t\\in(-\\frac{\\pi}{2},0)\\cup(0,\\frac{\\pi}{2})`)}，则 ${m(`dx=${a}\\cos t\\,dt`)}，${m(`\\sqrt{${a * a}-x^2}=${a}\\cos t`)}。`,
        `原式 ${m(`=\\int\\frac{${a}\\cos t}{${a * a}\\sin^2t}\\cdot${a}\\cos t\\,dt=\\int\\cot^2t\\,dt`)}。`,
        `${m('\\int(\\csc^2t-1)dt=-\\cot t-t+C')}。`,
        `回代 ${m(`\\cot t=\\frac{\\sqrt{${a * a}-x^2}}{x}`)}，${m(`t=\\arcsin\\frac{x}{${a}}`)}，得 ${m(`-\\frac{\\sqrt{${a * a}-x^2}}{x}-\\arcsin\\frac{x}{${a}}+C`)}。`,
      ],
      keySteps: ['令 x=a sin t', '化为 cot²t 积分', '用 csc²t−1 分解', '回代三角量'],
      pitfalls: ['dx 中漏乘 a cos t', '回代时 cot t 与 x 的关系写错'],
      selfCheck: ['换元后根式是否化为 a cos t？', '回代结果求导是否还原被积函数？'],
      answerText: m(`-\\frac{\\sqrt{${a * a}-x^2}}{x}-\\arcsin\\frac{x}{${a}}+C`),
    })),
  template('open-partial-fraction', 4, '有理函数积分', 'exam', '部分分式分解与积分', 'solution',
    { v: [1] }, () => ({
      stem: `求 ${m('\\int\\frac{x^2+1}{x(x-1)^2}\\,dx')}。`,
      solution: [
        `设 ${m('\\frac{x^2+1}{x(x-1)^2}=\\frac{A}{x}+\\frac{B}{x-1}+\\frac{C}{(x-1)^2}')}。`,
        `通分比较系数：${m('x^2+1=A(x-1)^2+Bx(x-1)+Cx')}。令 ${m('x=0')} 得 ${m('A=1')}；令 ${m('x=1')} 得 ${m('C=2')}；比较 ${m('x^2')} 系数得 ${m('A+B=1')}，故 ${m('B=0')}。`,
        `于是 ${m('\\int\\left(\\frac{1}{x}+\\frac{2}{(x-1)^2}\\right)dx=\\ln|x|-\\frac{2}{x-1}+C')}。`,
      ],
      keySteps: ['设部分分式', '赋值法与比较系数求 A、B、C', '逐项积分'],
      pitfalls: ['重因式项漏写 (x−1)²', '积分 2/(x−1)² 时符号错误'],
      selfCheck: ['分解式通分后是否等于原分式？', '积分结果求导是否还原？'],
      answerText: m('\\ln|x|-\\frac{2}{x-1}+C'),
    })),
  ...OPEN_UPGRADE_TEMPLATES,
  template('open-integral-by-parts', 4, '分部积分法', 'exam', '分部积分递推与高阶计算', 'proof',
    { v: [1] }, () => ({
      stem: `设 ${m('I_n=\\int x^n e^x\\,dx')}（${m('n')} 为非负整数）。证明递推公式 ${m('I_n=x^n e^x-nI_{n-1}')}（${m('n\\ge1')}），并求 ${m('\\int x^3e^x\\,dx')}。`,
      solution: [
        `当 ${m('n\\ge1')} 时取 ${m('u=x^n')}、${m('dv=e^xdx')}，则 ${m('du=nx^{n-1}dx')}、${m('v=e^x')}。`,
        `由分部积分公式，${m('I_n=x^ne^x-\\int e^x\\cdot nx^{n-1}dx=x^ne^x-nI_{n-1}')}。`,
        `初始值 ${m('I_0=\\int e^xdx=e^x+C_0')}。`,
        `依次递推：${m('I_1=e^x(x-1)+C_1')}，${m('I_2=e^x(x^2-2x+2)+C_2')}。`,
        `故 ${m('I_3=e^x\\left[x^3-3(x^2-2x+2)\\right]+C=e^x(x^3-3x^2+6x-6)+C')}。`,
        `对结果求导可验证：${m("(e^x(x^3-3x^2+6x-6))'=x^3e^x")}。`,
      ],
      keySteps: ['取 u=x^n、dv=e^x dx 建立递推', '写出初始值 I₀', '连续递推至 I₃', '求导验算'],
      pitfalls: ['递推时漏掉系数 n', '把 nI_{n−1} 的符号写成正号', '最后忘记任意常数 C'],
      selfCheck: ['每次分部积分是否把多项式次数降低 1？', 'I₃ 求导是否恰好还原 x³eˣ？'],
      answerText: m('I_3=e^x(x^3-3x^2+6x-6)+C'),
    })),
]

/** 旧版模板：定积分题错放在“不定积分”章节，连续与间断题错放在“函数与极限”章节。保留注册以便恢复历史记录，但不再参与新组卷。 */
const openTemplateBaseId = (template: OpenTemplate) => template.id.replace(/-v1$/, '')

export const LEGACY_OPEN_TEMPLATES: OpenTemplate[] = [
  ...OPEN_TEMPLATE_CANDIDATES.filter(template => OPEN_LEGACY_SUPERSEDED_IDS.includes(openTemplateBaseId(template))),
  ...FROZEN_OPEN_UPGRADE_TEMPLATES,
  template('open-integral-symmetry', 4, '定积分性质', 'exam', '对称换元与定积分恒等式', 'proof',
    { v: [1] }, () => ({
      stem: `证明：${m('\\int_0^a f(x)\\,dx=\\int_0^a f(a-x)\\,dx')}（${m('f')} 连续），并利用该式计算 ${m('\\int_0^{\\pi/2}\\frac{\\sin^n x}{\\sin^n x+\\cos^n x}\\,dx')}（${m('n>0')}）。`,
      solution: [
        `令 ${m('t=a-x')}，则 ${m('dx=-dt')}，当 ${m('x=0')} 时 ${m('t=a')}，当 ${m('x=a')} 时 ${m('t=0')}。`,
        `故 ${m('\\int_0^a f(a-x)dx=\\int_a^0 f(t)(-dt)=\\int_0^a f(t)dt')}，恒等式成立。`,
        `记 ${m('I=\\int_0^{\\pi/2}\\frac{\\sin^n x}{\\sin^n x+\\cos^n x}dx')}。由恒等式，${m('I=\\int_0^{\\pi/2}\\frac{\\cos^n x}{\\cos^n x+\\sin^n x}dx')}。`,
        `两式相加：${m('2I=\\int_0^{\\pi/2}1\\,dx=\\frac{\\pi}{2}')}，故 ${m('I=\\frac{\\pi}{4}')}。`,
      ],
      keySteps: ['换元 t=a−x 证明对称恒等式', '对目标积分应用恒等式', '两式相加消去被积函数'],
      pitfalls: ['换元后积分上下限方向写错', '相加时忘记除以 2'],
      selfCheck: ['换元后上下限是否互换并产生负号？', '2I 是否等于 π/2？'],
      answerText: m('I=\\frac{\\pi}{4}'),
    })),
  template('open-piecewise', 1, '函数连续性', 'intermediate', '分段点连续与可导', 'solution',
    { a: [1, 2, 3] }, ({ a }) => ({
      stem: `设 ${m(`f(x)=\\begin{cases}\\dfrac{e^{${a}x}-1}{x},&x\\ne0\\\\ b,&x=0\\end{cases}`)}。若 ${m('f')} 在 ${m('x=0')} 处连续，求 ${m('b')}；进一步求 ${m("f'(0)")}。`,
      solution: [
        `连续性要求 ${m(`b=\\lim_{x\\to0}\\frac{e^{${a}x}-1}{x}=${a}`)}（等价无穷小 ${m(`e^{${a}x}-1\\sim${a}x`)}）。`,
        `计算 ${m("f'(0)=\\lim_{h\\to0}\\frac{f(h)-f(0)}{h}")}，其中 ${m('f(0)=b=' + a)}。`,
        `${m(`f'(0)=\\lim_{h\\to0}\\frac{e^{${a}h}-1-${a}h}{h^2}`)}。把 ${m(`e^{${a}h}=1+${a}h+\\frac{${a * a}h^2}{2}+o(h^2)`)} 代入，得 ${m(`f'(0)=\\frac{${a * a}}{2}`)}。`,
      ],
      keySteps: ['用等价无穷小求连续条件 b=a', '用导数定义把差商化为二阶小量比', '泰勒展开到 h² 项'],
      pitfalls: ['直接把 f(0) 当作 0', '求导时对分式直接套商法则而忽略 x=0 未定义'],
      selfCheck: ['b 是否等于 x→0 时的函数极限？', 'f′(0) 是否等于 a²/2 而不是 a？'],
      answerText: `${m(`b=${a}`)}，${m(`f'(0)=\\frac{${a * a}}{2}`)}`,
    })),
  template('open-discontinuity', 1, '间断点分类', 'intermediate', '约去公因式后判别间断类型', 'solution',
    { a: [1, 2], b: [3, 4, 5] }, ({ a, b }) => ({
      stem: `求 ${m(`f(x)=\\frac{x-${a}}{x^2-${a + b}x+${a * b}}`)} 的间断点，并指出类型。`,
      solution: [
        `分母因式分解：${m(`x^2-${a + b}x+${a * b}=(x-${a})(x-${b})`)}，故间断点为 ${m(`x=${a}`)} 与 ${m(`x=${b}`)}。`,
        `在 ${m(`x=${a}`)} 处，约去公因式得 ${m(`f(x)=\\frac{1}{x-${b}}\\ (x\\ne${a})`)}，极限为 ${m(`\\frac{1}{${a - b}}`)}，故 ${m(`x=${a}`)} 是可去间断点。`,
        `在 ${m(`x=${b}`)} 处，${m(`\\lim_{x\\to${b}}|f(x)|=+\\infty`)}，故 ${m(`x=${b}`)} 是无穷间断点（第二类）。`,
      ],
      keySteps: ['分母因式分解找间断点', '约去公因式判断可去间断', '考察单侧极限判断无穷间断'],
      pitfalls: ['把可去间断点误判为无穷间断', '约分后忘记排除原间断点'],
      selfCheck: ['两个间断点是否分别求了极限？', '可去间断点的极限值是否为 1/(a−b)？'],
      answerText: `${m(`x=${a}`)} 可去，${m(`x=${b}`)} 无穷`,
    })),
]

export const OPEN_TEMPLATES: OpenTemplate[] = [
  ...OPEN_TEMPLATE_CANDIDATES.filter(template => !OPEN_LEGACY_SUPERSEDED_IDS.includes(openTemplateBaseId(template))),
  ...OPEN_LEGACY_UPGRADE_TEMPLATES,
]

export const OPEN_TEMPLATE_BY_ID = createTemplateRegistry<OpenTemplate>([
  ...OPEN_TEMPLATES,
  ...LEGACY_OPEN_TEMPLATES,
])
