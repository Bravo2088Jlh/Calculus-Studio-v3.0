import type { CrossProblem } from '../crossProblems'
import { DUT, TJ } from './sources'

export const PKU_CH2_CROSS: CrossProblem[] = [
  // ========== pk-2-1 导数 ==========
  {
    id: 'xp-pk-2-1-1', sectionId: 'pk-2-1', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '设 $f(x)=x|x|$，则 $f\'(0)=$',
    options: ['$0$', '$1$', '不存在', '$-1$'], correct: 'A',
    hint: ['用定义 $f\'(0)=\\lim\\limits_{h\\to 0}\\dfrac{f(h)-f(0)}{h}=\\lim\\limits_{h\\to 0}\\dfrac{h|h|}{h}$。', '左右极限都等于 $0$。'],
    answer: ['左极限 $\\lim\\limits_{h\\to 0^{-}}(-h)=0$，右极限 $\\lim\\limits_{h\\to 0^{+}}h=0$，故 $f\'(0)=0$。选 A。'],
  },
  {
    id: 'xp-pk-2-1-2', sectionId: 'pk-2-1', type: 'solution', source: DUT, difficulty: 'intermediate',
    stem: '求曲线 $y=\\sqrt[3]{x}$ 在点 $(1,1)$ 处的切线方程与法线方程。',
    hint: ['先求导数 $y\'=\\dfrac{1}{3}x^{-2/3}$，代入 $x=1$ 得切线斜率。', '法线斜率为切线斜率的负倒数。'],
    answer: ["$y'=\\dfrac{1}{3}x^{-2/3}$，$y'|_{x=1}=\\dfrac{1}{3}$。", '切线方程：$y-1=\\dfrac{1}{3}(x-1)$，即 $x-3y+2=0$。', '法线斜率 $-3$，法线方程：$y-1=-3(x-1)$，即 $3x+y-4=0$。'],
    answerLabel: '详解',
  },
  {
    id: 'xp-pk-2-1-3', sectionId: 'pk-2-1', type: 'judge', source: DUT, difficulty: 'basic',
    stem: '判断命题：若函数 $f(x)$ 在 $x_0$ 处连续，则 $f(x)$ 在 $x_0$ 处可导。',
    options: ['正确', '错误'],
    hint: ['回顾可导与连续的关系：可导必连续，但连续未必可导。', '经典反例是绝对值函数在原点的表现。'],
    answer: ['反例：$f(x)=|x|$ 在 $x=0$ 处连续，但左导数 $-1$、右导数 $1$，不等，故不可导。', '因此「连续⇒可导」不成立。判断为「错误」。'],
  },

  // ========== pk-2-2 复合函数与反函数的导数 ==========
  {
    id: 'xp-pk-2-2-1', sectionId: 'pk-2-2', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '设 $y=e^{x^2}$，则 $y\'=$',
    options: ['$e^{x^2}$', '$x^2e^{x^2}$', '$2xe^{x^2}$', '$2e^{x^2}$'], correct: 'C',
    hint: ['链式法则：外层 $e^u$ 对 $u$ 求导，内层 $u=x^2$ 对 $x$ 求导。', '两层导数相乘。'],
    answer: ["设 $u=x^2$，则 $y=e^u$。", "$\\dfrac{dy}{dx}=\\dfrac{dy}{du}\\cdot\\dfrac{du}{dx}=e^u\\cdot 2x=2xe^{x^2}$。选 C。"],
  },
  {
    id: 'xp-pk-2-2-2', sectionId: 'pk-2-2', type: 'choice', source: DUT, difficulty: 'advanced',
    stem: '设 $y=f(x)=x^5+2x+1$，$x=f^{-1}(y)$ 是其反函数，则 $(f^{-1})\'(4)=$',
    options: ['$7$', '$\\dfrac{1}{5}$', '$\\dfrac{1}{7}$', '$5$'], correct: 'C',
    hint: ['反函数求导公式：$(f^{-1})\'(y_0)=\\dfrac{1}{f\'(x_0)}$，其中 $y_0=f(x_0)$。', '先找 $f(x)=4$ 的点，再求 $f\'$ 在该点的值。'],
    answer: ['由 $f(1)=1+2+1=4$，知 $f^{-1}(4)=1$。', "$f'(x)=5x^4+2$，$f'(1)=7$。", "故 $(f^{-1})'(4)=\\dfrac{1}{7}$。选 C。"],
  },
  {
    id: 'xp-pk-2-2-3', sectionId: 'pk-2-2', type: 'solution', source: DUT, difficulty: 'intermediate',
    stem: '求函数 $y=x^x$（$x>0$）的导数。',
    hint: ['幂指函数改写为 $y=e^{x\\ln x}$ 再用链式法则。', '或两边取对数 $\\ln y=x\\ln x$，隐函数求导。'],
    answer: ["法一：$y=e^{x\\ln x}$，$y'=e^{x\\ln x}\\cdot(x\\ln x)'=x^x(\\ln x+1)$。", "法二：$\\ln y=x\\ln x$，两边对 $x$ 求导得 $\\dfrac{y'}{y}=\\ln x+1$，故 $y'=x^x(\\ln x+1)$。"],
    answerLabel: '详解',
  },

  // ========== pk-2-3 无穷小量与微分 ==========
  {
    id: 'xp-pk-2-3-1', sectionId: 'pk-2-3', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '当 $x\\to 0$ 时，下列与 $x$ 等价的是',
    options: ['$\\sin x$', '$\\tan x-x$', '$1-\\cos x$', '$\\ln(1+2x)$'], correct: 'A',
    hint: ['常用等价无穷小：$\\sin t\\sim t$，$\\tan t\\sim t$，$\\ln(1+t)\\sim t$，$1-\\cos t\\sim\\dfrac{t^2}{2}$（$t\\to 0$）。', '注意系数和阶数。'],
    answer: ["$\\lim\\limits_{x\\to 0}\\dfrac{\\sin x}{x}=1$，故 $\\sin x\\sim x$。选 A。", "$\\tan x-x\\sim\\dfrac{x^3}{3}$，三阶无穷小。", "$1-\\cos x\\sim\\dfrac{x^2}{2}$，二阶无穷小。", "$\\ln(1+2x)\\sim 2x$，与 $2x$ 等价而非 $x$。"],
  },
  {
    id: 'xp-pk-2-3-2', sectionId: 'pk-2-3', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '设 $y=\\sin^2 x$，则其微分 $dy=$',
    options: ['$\\sin 2x$', '$2\\sin x\\cos x\\,dx$', '$2\\sin x\\,dx$', '$\\cos 2x\\,dx$'], correct: 'B',
    hint: ['微分公式 $dy=y\'dx$。', '先求导数 $(\\sin^2 x)\'=2\\sin x\\cos x$。'],
    answer: ["$y'=2\\sin x\\cos x=\\sin 2x$。", '故 $dy=2\\sin x\\cos x\\,dx=\\sin 2x\\,dx$。选 B。'],
  },
  {
    id: 'xp-pk-2-3-3', sectionId: 'pk-2-3', type: 'judge', source: DUT, difficulty: 'basic',
    stem: '判断命题：一元函数在某点可微的充要条件是在该点可导。',
    options: ['正确', '错误'],
    hint: ['回忆微分的定义：增量能否写成线性主部加高阶无穷小。', '可微与可导在一元函数中是等价的。'],
    answer: ['定理：$y=f(x)$ 在 $x_0$ 可微 $\\iff$ 在 $x_0$ 可导，且 $dy=f\'(x_0)dx$。', '证明：必要性由 $\\dfrac{\\Delta y}{\\Delta x}=A+\\dfrac{o(\\Delta x)}{\\Delta x}\\to A$ 得 $f\'(x_0)=A$；充分性由可导写出 $\\Delta y=f\'(x_0)\\Delta x+\\alpha\\Delta x$。', '判断为「正确」。'],
  },

  // ========== pk-2-4 一阶微分的形式不变性及其应用 ==========
  {
    id: 'xp-pk-2-4-1', sectionId: 'pk-2-4', type: 'solution', source: DUT, difficulty: 'intermediate',
    stem: '设 $y=\\sin u$，$u=x^2$，利用一阶微分形式不变性求 $dy$。',
    hint: ['无论 $u$ 是自变量还是中间变量，都有 $dy=\\cos u\\,du$。', '再将 $du$ 用 $x$ 表示。'],
    answer: ["由形式不变性：$dy=\\cos u\\,du$。", "而 $du=d(x^2)=2x\\,dx$。", "故 $dy=\\cos(x^2)\\cdot 2x\\,dx=2x\\cos(x^2)\\,dx$。"],
    answerLabel: '详解',
  },
  {
    id: 'xp-pk-2-4-2', sectionId: 'pk-2-4', type: 'solution', source: DUT, difficulty: 'intermediate',
    stem: '求由方程 $e^y+xy-e=0$ 所确定的隐函数的导数 $\\dfrac{dy}{dx}$。',
    hint: ['方程两边对 $x$ 求导，把 $y$ 看作 $x$ 的函数。', '遇到 $y$ 的项用链式法则乘 $y\'$，再解出 $y\'$。'],
    answer: ["方程两边对 $x$ 求导：$e^y y'+y+xy'=0$。", "整理：$(e^y+x)y'=-y$。", "解得 $y'=-\\dfrac{y}{x+e^y}$。"],
    answerLabel: '详解',
  },
  {
    id: 'xp-pk-2-4-3', sectionId: 'pk-2-4', type: 'choice', source: DUT, difficulty: 'advanced',
    stem: '设参数方程 $\\begin{cases}x=t-\\sin t,\\\\y=1-\\cos t\\end{cases}$，则 $\\dfrac{dy}{dx}=$',
    options: ['$\\dfrac{\\sin t}{1-\\cos t}$', '$\\dfrac{1-\\cos t}{\\sin t}$', '$\\cot\\dfrac{t}{2}$', '$\\tan\\dfrac{t}{2}$'], correct: 'A',
    hint: ['参数方程求导公式：$\\dfrac{dy}{dx}=\\dfrac{dy/dt}{dx/dt}$。', '分别对 $t$ 求导再相除。'],
    answer: ["$\\dfrac{dx}{dt}=1-\\cos t$，$\\dfrac{dy}{dt}=\\sin t$。", "故 $\\dfrac{dy}{dx}=\\dfrac{\\sin t}{1-\\cos t}$。选 A。", '注：C 选项 $\\cot\\dfrac{t}{2}=\\dfrac{\\cos(t/2)}{\\sin(t/2)}=\\dfrac{2\\cos^2(t/2)}{2\\sin(t/2)\\cos(t/2)}=\\dfrac{1+\\cos t}{\\sin t}$，与 A 不同。'],
  },

  // ========== pk-2-5 微分与近似计算 ==========
  {
    id: 'xp-pk-2-5-1', sectionId: 'pk-2-5', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '利用微分近似计算 $\\sqrt{4.6}$，取 $x_0=4$，则近似值为',
    options: ['$2.15$', '$2.1$', '$2.2$', '$2.05$'], correct: 'A',
    hint: ['近似公式：$f(x_0+\\Delta x)\\approx f(x_0)+f\'(x_0)\\Delta x$。', '取 $f(x)=\\sqrt{x}$，$f\'(x)=\\dfrac{1}{2\\sqrt{x}}$。'],
    answer: ["$f(4)=2$，$f'(4)=\\dfrac{1}{2\\cdot 2}=\\dfrac{1}{4}$，$\\Delta x=0.6$。", "$\\sqrt{4.6}\\approx 2+\\dfrac{1}{4}\\times 0.6=2+0.15=2.15$。选 A。"],
  },
  {
    id: 'xp-pk-2-5-2', sectionId: 'pk-2-5', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '当 $|x|$ 很小时，下列近似公式正确的是',
    options: ['$\\ln(1+x)\\approx x^2$', '$\\sqrt{1+x}\\approx 1+2x$', '$e^x\\approx 1+x$', '$\\sin x\\approx x^2$'], correct: 'C',
    hint: ['常用近似公式都是 $f(x)\\approx f(0)+f\'(0)x$ 的特例。', '验证：$e^0=1$，$(e^x)\'|_{x=0}=1$，故 $e^x\\approx 1+x$。'],
    answer: ["$e^x\\approx 1+x$ 正确（$f(0)=1,f'(0)=1$）。", "$\\ln(1+x)\\approx x$ 而非 $x^2$。", "$\\sqrt{1+x}\\approx 1+\\dfrac{x}{2}$ 而非 $1+2x$。", "$\\sin x\\approx x$ 而非 $x^2$。", '故选 C。'],
  },
  {
    id: 'xp-pk-2-5-3', sectionId: 'pk-2-5', type: 'judge', source: DUT, difficulty: 'basic',
    stem: '判断命题：微分 $dy$ 是函数增量 $\\Delta y$ 的精确值。',
    options: ['正确', '错误'],
    hint: ['回顾微分的定义：$\\Delta y=A\\Delta x+o(\\Delta x)$，$dy=A\\Delta x$。', '$dy$ 只是线性主部，不是精确值。'],
    answer: ['由定义 $\\Delta y=dy+o(\\Delta x)$，$dy$ 是 $\\Delta y$ 的线性近似部分，误差为 $o(\\Delta x)$。', '只有当 $\\Delta x\\to 0$ 时两者才趋于相等，但一般情形下 $dy\\neq\\Delta y$。', '判断为「错误」。'],
  },

  // ========== pk-2-6 高阶导数与高阶微分 ==========
  {
    id: 'xp-pk-2-6-1', sectionId: 'pk-2-6', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '设 $y=\\sin x$，则 $y^{(4)}=$',
    options: ['$-\\sin x$', '$\\cos x$', '$-\\cos x$', '$\\sin x$'], correct: 'D',
    hint: ['正弦函数每求导一次相位增加 $\\dfrac{\\pi}{2}$。', '求导四次后回到原函数。'],
    answer: ["$y'=\\cos x$，$y''=-\\sin x$，$y'''=-\\cos x$，$y^{(4)}=\\sin x$。", '或用公式 $(\\sin x)^{(n)}=\\sin\\left(x+\\dfrac{n\\pi}{2}\\right)$，$n=4$ 时为 $\\sin(x+2\\pi)=\\sin x$。选 D。'],
  },
  {
    id: 'xp-pk-2-6-2', sectionId: 'pk-2-6', type: 'solution', source: DUT, difficulty: 'advanced',
    stem: '设 $y=x^2e^x$，求 $y^{(10)}$。',
    hint: ['用莱布尼茨公式：$(uv)^{(n)}=\\sum\\limits_{k=0}^{n}\\dbinom{n}{k}u^{(n-k)}v^{(k)}$。', '取 $u=e^x$，$v=x^2$，因 $v^{(k)}=0$（$k\\ge 3$），只剩前三项。'],
    answer: ["取 $u=e^x$，$v=x^2$，则 $u^{(k)}=e^x$，$v'=2x$，$v''=2$，$v^{(k)}=0$（$k\\ge 3$）。", "$y^{(10)}=\\dbinom{10}{0}e^x x^2+\\dbinom{10}{1}e^x\\cdot 2x+\\dbinom{10}{2}e^x\\cdot 2$。", "$=e^x(x^2+20x+90)$。"],
    answerLabel: '详解',
  },
  {
    id: 'xp-pk-2-6-3', sectionId: 'pk-2-6', type: 'judge', source: DUT, difficulty: 'basic',
    stem: '判断命题：高阶微分具有形式不变性，即无论 $u$ 是自变量还是中间变量，都有 $d^2y=f\'\'(u)du^2$。',
    options: ['正确', '错误'],
    hint: ['一阶微分有形式不变性，但高阶呢？', '当 $u$ 是中间变量时，$d^2u$ 不一定为零。'],
    answer: ['当 $u$ 为中间变量时，$d^2y=f\'\'(u)du^2+f\'(u)d^2u$，多出一项 $f\'(u)d^2u$。', '例如 $y=\\sin u$，$u=x^2$，则 $d^2y=-\\sin u\\,du^2+\\cos u\\,d^2u\\neq -\\sin u\\,du^2$。', '故高阶微分没有形式不变性。判断为「错误」。'],
  },

  // ========== pk-2-7 不定积分 ==========
  {
    id: 'xp-pk-2-7-1', sectionId: 'pk-2-7', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '$\\displaystyle\\int\\left(3x^2+\\dfrac{1}{x}-e^x\\right)dx=$',
    options: ['$x^3+\\ln x-e^x$', '$3x^3+\\ln|x|-e^x+C$', '$x^3+\\ln|x|-e^x+C$', '$x^3+\\dfrac{1}{x^2}-e^x+C$'], correct: 'C',
    hint: ['逐项积分，利用基本积分表。', '注意 $\\int\\dfrac{dx}{x}=\\ln|x|+C$ 的绝对值不可漏，且每项积分后只需一个常数 $C$。'],
    answer: ["$\\int 3x^2 dx=x^3$，$\\int\\dfrac{dx}{x}=\\ln|x|$，$\\int e^x dx=e^x$。", "合并得 $x^3+\\ln|x|-e^x+C$。选 C。"],
  },
  {
    id: 'xp-pk-2-7-2', sectionId: 'pk-2-7', type: 'judge', source: TJ, difficulty: 'basic',
    stem: '判断命题：若 $F(x)$ 是 $f(x)$ 的一个原函数，则 $f(x)$ 的不定积分为 $F(x)+C$（$C$ 为任意常数）。',
    options: ['正确', '错误'],
    hint: ['不定积分的定义就是全体原函数的集合。', '同一函数的任意两个原函数只差一个常数。'],
    answer: ['由定义，若 $F\'(x)=f(x)$，则 $f$ 的全体原函数为 $F(x)+C$（$C$ 任意常数），称为 $f$ 的不定积分，记作 $\\int f(x)dx=F(x)+C$。', '这是不定积分的基本性质。判断为「正确」。'],
  },
  {
    id: 'xp-pk-2-7-3', sectionId: 'pk-2-7', type: 'solution', source: TJ, difficulty: 'intermediate',
    stem: '求不定积分 $\\displaystyle\\int\\left(e^x+\\dfrac{3x^2}{1+x^2}\\right)dx$。',
    hint: ['对被积函数做代数变形：$\\dfrac{x^2}{1+x^2}=1-\\dfrac{1}{1+x^2}$。', '然后逐项积分。'],
    answer: ["拆分：$\\int e^x dx+3\\int\\dfrac{x^2}{1+x^2}dx$。", "对有理式变形：$\\dfrac{x^2}{1+x^2}=1-\\dfrac{1}{1+x^2}$。", "故原式 $=e^x+3\\int\\left(1-\\dfrac{1}{1+x^2}\\right)dx=e^x+3x-3\\arctan x+C$。"],
    answerLabel: '详解',
  },

  // ========== pk-2-8 定积分 ==========
  {
    id: 'xp-pk-2-8-1', sectionId: 'pk-2-8', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '利用定积分的几何意义，$\\displaystyle\\int_0^1\\sqrt{1-x^2}\\,dx=$',
    options: ['$\\dfrac{\\pi}{4}$', '$\\dfrac{\\pi}{2}$', '$1$', '$\\dfrac{1}{2}$'], correct: 'A',
    hint: ['$y=\\sqrt{1-x^2}$ 是单位圆在第一象限的部分。', '定积分等于曲边梯形面积，即四分之一圆面积。'],
    answer: ["$y=\\sqrt{1-x^2}$ 在 $[0,1]$ 上是单位圆 $x^2+y^2=1$ 的四分之一圆弧。", "面积为 $\\dfrac{1}{4}\\pi\\cdot 1^2=\\dfrac{\\pi}{4}$。选 A。"],
  },
  {
    id: 'xp-pk-2-8-2', sectionId: 'pk-2-8', type: 'judge', source: TJ, difficulty: 'basic',
    stem: '判断命题：若 $f(x)$ 在 $[a,b]$ 上连续，则 $f(x)$ 在 $[a,b]$ 上一定可积。',
    options: ['正确', '错误'],
    hint: ['回忆可积性的充分条件。', '连续函数是否有界？间断点有多少个？'],
    answer: ['定理：闭区间上的连续函数必有界且无间断点，满足黎曼可积的充分条件。', '因此连续函数在闭区间上一定可积。判断为「正确」。'],
  },
  {
    id: 'xp-pk-2-8-3', sectionId: 'pk-2-8', type: 'solution', source: TJ, difficulty: 'intermediate',
    stem: '估计 $\\displaystyle\\int_0^1 e^{-x}\\,dx$ 的取值范围，并说明积分中值定理给出的平均值。',
    hint: ['先用估值定理：若 $m\\le f\\le M$，则 $m(b-a)\\le\\int_a^b f\\le M(b-a)$。', '再应用积分中值定理。'],
    answer: ["在 $[0,1]$ 上 $e^{-1}\\le e^{-x}\\le 1$，故 $e^{-1}\\le\\int_0^1 e^{-x}dx\\le 1$。", "积分中值定理：存在 $\\xi\\in[0,1]$ 使 $\\int_0^1 e^{-x}dx=e^{-\\xi}(1-0)=e^{-\\xi}$。", "即 $e^{-x}$ 在 $[0,1]$ 上的平均值为 $\\int_0^1 e^{-x}dx=1-e^{-1}$。"],
    answerLabel: '详解',
  },

  // ========== pk-2-9 变上限的定积分 ==========
  {
    id: 'xp-pk-2-9-1', sectionId: 'pk-2-9', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '设 $F(x)=\\displaystyle\\int_0^{x^2}\\sin t\\,dt$，则 $F\'(x)=$',
    options: ['$2x\\sin(x^2)$', '$\\sin(x^2)$', '$2x\\cos(x^2)$', '$\\sin x^2$'], correct: 'A',
    hint: ['变上限积分求导：$\\dfrac{d}{dx}\\int_a^{\\varphi(x)}f(t)dt=f(\\varphi(x))\\varphi\'(x)$。', '这里 $\\varphi(x)=x^2$，$\\varphi\'(x)=2x$。'],
    answer: ["由复合上限求导法则：$F'(x)=\\sin(x^2)\\cdot(x^2)'=2x\\sin(x^2)$。选 A。"],
  },
  {
    id: 'xp-pk-2-9-2', sectionId: 'pk-2-9', type: 'solution', source: TJ, difficulty: 'advanced',
    stem: '求函数 $F(x)=\\displaystyle\\int_{x^2}^{x}\\sqrt{1+t}\\,dt$ 的导数。',
    hint: ['拆成两个变上限积分之差：$\\int_{x^2}^{x}=\\int_0^x-\\int_0^{x^2}$。', '或直接用变限求导公式：$\\dfrac{d}{dx}\\int_{u(x)}^{v(x)}f(t)dt=f(v)v\'-f(u)u\'$。'],
    answer: ["法一：$F(x)=\\int_0^x\\sqrt{1+t}\\,dt-\\int_0^{x^2}\\sqrt{1+t}\\,dt$。", "$F'(x)=\\sqrt{1+x}-\\sqrt{1+x^2}\\cdot 2x$。", "法二：直接用公式 $F'(x)=\\sqrt{1+x}\\cdot 1-\\sqrt{1+x^2}\\cdot 2x=\\sqrt{1+x}-2x\\sqrt{1+x^2}$。"],
    answerLabel: '详解',
  },
  {
    id: 'xp-pk-2-9-3', sectionId: 'pk-2-9', type: 'judge', source: TJ, difficulty: 'basic',
    stem: '判断命题：若 $f(x)$ 在 $[a,b]$ 上连续，则变上限积分函数 $\\Phi(x)=\\displaystyle\\int_a^x f(t)\\,dt$ 在 $[a,b]$ 上可导，且 $\\Phi\'(x)=f(x)$。',
    options: ['正确', '错误'],
    hint: ['这是微积分基本定理的一部分。', '变上限积分函数是原函数存在定理的核心。'],
    answer: ['定理：设 $f$ 在 $[a,b]$ 连续，则 $\\Phi(x)=\\int_a^x f(t)dt$ 在 $[a,b]$ 可导，且 $\\Phi\'(x)=f(x)$。', '这正是原函数存在定理：连续函数必有原函数，$\\Phi(x)$ 就是它的一个原函数。', '判断为「正确」。'],
  },

  // ========== pk-2-10 微积分基本定理 ==========
  {
    id: 'xp-pk-2-10-1', sectionId: 'pk-2-10', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '$\\displaystyle\\int_0^1(e^x+x)\\,dx=$',
    options: ['$e-\\dfrac{1}{2}$', '$e+\\dfrac{1}{2}$', '$e-1$', '$e$'], correct: 'A',
    hint: ['牛顿-莱布尼茨公式：$\\int_a^b f(x)dx=F(b)-F(a)$。', '先找原函数：$(e^x+\\dfrac{1}{2}x^2)\'=e^x+x$。'],
    answer: ["原函数 $F(x)=e^x+\\dfrac{1}{2}x^2$。", "$\\int_0^1(e^x+x)dx=\\left[e^x+\\dfrac{1}{2}x^2\\right]_0^1=(e+\\dfrac{1}{2})-(1+0)=e-\\dfrac{1}{2}$。选 A。"],
  },
  {
    id: 'xp-pk-2-10-2', sectionId: 'pk-2-10', type: 'solution', source: TJ, difficulty: 'advanced',
    stem: '求由曲线 $y=x^2$ 及 $y=\\sqrt{x}$ 所围成图形的面积。',
    hint: ['先求交点确定积分区间。', '在区间上判断哪条曲线在上、哪条在下，用上减下积分。'],
    answer: ["联立 $x^2=\\sqrt{x}$，得 $x=0$ 或 $x=1$，交点为 $(0,0)$ 与 $(1,1)$。", "在 $[0,1]$ 上 $\\sqrt{x}\\ge x^2$，故面积 $S=\\int_0^1(\\sqrt{x}-x^2)dx$。", "$S=\\left[\\dfrac{2}{3}x^{3/2}-\\dfrac{1}{3}x^3\\right]_0^1=\\dfrac{2}{3}-\\dfrac{1}{3}=\\dfrac{1}{3}$。"],
    answerLabel: '详解',
  },
  {
    id: 'xp-pk-2-10-3', sectionId: 'pk-2-10', type: 'judge', source: TJ, difficulty: 'basic', revision: 1,
    hidden: true, supersededBy: 'xp-pk-2-10-3-v2',
    stem: '判断命题：牛顿-莱布尼茨公式 $\\displaystyle\\int_a^b f(x)\\,dx=F(b)-F(a)$ 要求 $F(x)$ 在 $[a,b]$ 上连续且在 $(a,b)$ 内满足 $F\'(x)=f(x)$。',
    options: ['正确', '错误'],
    hint: ['回顾牛顿-莱布尼茨公式的使用条件。', '如果 $f$ 在区间内有间断点，还能直接用原函数作差吗？'],
    answer: ['定理要求：$f$ 在 $[a,b]$ 连续，$F$ 在 $[a,b]$ 连续且在 $(a,b)$ 内 $F\'(x)=f(x)$。', '若 $f$ 有间断点（如 $\\int_{-1}^1\\dfrac{1}{x^2}dx$），不能整体套用公式，需分段处理。', '因此命题所述条件是必要的。判断为「正确」。'],
  },
  {
    id: 'xp-pk-2-10-3-v2', sectionId: 'pk-2-10', type: 'judge', source: TJ, difficulty: 'basic', revision: 2,
    stem: '判断命题：若 $F$ 在 $[a,b]$ 上可微且 $F\'(x)=f(x)$，则牛顿-莱布尼茨公式 $\\displaystyle\\int_a^b f(x)\\,dx=F(b)-F(a)$ 成立的一个必要条件是 $f$ 在 $[a,b]$ 上连续。',
    options: ['正确', '错误'],
    hint: ['区分定理的充分条件与结论成立的必要条件。', '尝试构造处处可微、但导数在区间内部有间断的函数。'],
    answer: ['取 $F(x)=x^2\\sin\\dfrac{1}{x}$（$x\\ne0$），并令 $F(0)=0$。则 $F$ 在 $[-1,1]$ 上处处可微，因而连续。', '当 $x\\ne0$ 时，$F\'(x)=2x\\sin\\dfrac{1}{x}-\\cos\\dfrac{1}{x}$；由导数定义得 $F\'(0)=0$。令 $f=F\'$，则 $f$ 在 $x=0$ 不连续。', '但 $f$ 在 $[-1,1]$ 上有界且只在不连续点 $0$ 处异常，所以黎曼可积。由牛顿-莱布尼茨公式仍有 $\\displaystyle\\int_{-1}^{1}f(x)\\,dx=F(1)-F(-1)$。', '因此 $f$ 连续是所述定理的充分条件，却不是这里公式成立的必要条件。判断为「错误」。'],
  },
]
