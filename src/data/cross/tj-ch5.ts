// 同济大学版《高等数学》第 5 章「定积分」· 跨教材精选
// 取材：大连理工大学《高等数学》3.2 定积分的定义与初等性质（可积条件、保号性与估值、积分中值定理）、
//       3.3 微积分基本公式（原函数存在定理、变上限积分、牛顿-莱布尼茨公式）、3.4 定积分的计算（换元必换限、奇偶性与区间再现、分部积分）、
//       3.6 反常积分（两类反常积分定义、p-积分、比较审敛法）；
//       北京大学《高等数学》2.8 定积分（和式极限、按定义求积分）、2.9 变上限的定积分（求导法则）、2.10 微积分基本定理、
//       3.4 定积分的分部积分法与换元法（翻转公式）、11.1 广义积分（定义、绝对收敛与条件收敛）、11.3 含参变量的广义积分（Γ 函数）。
// 本文件小节属于同济版，题源只标 DUT / PK，共 5 小节 × 3 题 = 15 题。

import type { CrossProblem } from '../crossProblems'
import { DUT, PK } from './sources'

export const TJ_CH5_CROSS: CrossProblem[] = [
  // ===== tj-5-1 定积分的概念与性质 =====
  {
    id: 'xp-tj-5-1-1', sectionId: 'tj-5-1', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '极限 $\\displaystyle\\lim_{n\\to\\infty}\\dfrac{1}{n}\\left(e^{1/n}+e^{2/n}+\\cdots+e^{n/n}\\right)$ 的值为',
    options: [
      '$1$',
      '$e-1$',
      '$e$',
      '$e+1$',
    ], correct: 'B',
    hint: [
      '先把它认成一个和式：$\\Delta x=\\dfrac{1}{n}$，取右端点 $x_i=\\dfrac{i}{n}$，则和式为 $\\displaystyle\\sum_{i=1}^{n}f(x_i)\\Delta x$，据此确定 $f$ 与积分区间。',
      '被积函数连续时可积，和式极限等于定积分；切勿先对每一项令 $n\\to\\infty$ 再求和，那是把「$n$ 项之和」当成「一项的极限」。',
    ],
    answer: [
      '把区间 $[0,1]$ 分成 $n$ 等份，$\\Delta x=\\dfrac{1}{n}$，取每份右端点 $x_i=\\dfrac{i}{n}$，则题设和式恰为 $f(x)=e^{x}$ 的黎曼和 $\\displaystyle\\sum_{i=1}^{n}e^{i/n}\\cdot\\dfrac{1}{n}$。',
      '$e^{x}$ 在 $[0,1]$ 上连续因而可积，且 $\\displaystyle\\lim_{n\\to\\infty}\\max\\Delta x_i=0$，故和式极限等于 $\\displaystyle\\int_0^{1}e^{x}\\,dx$。',
      '$\\displaystyle\\int_0^{1}e^{x}\\,dx=e^{x}\\Big|_0^{1}=e-1$，注意下限代入的是 $e^{0}=1$，不能只写 $e$。',
      '而选项 $1$ 来自「先取极限 $e^{i/n}\\to1$ 再求和」，等于把 $n$ 项当成常数项，是错的。选 B。',
    ],
  },
  {
    id: 'xp-tj-5-1-2', sectionId: 'tj-5-1', type: 'judge', source: DUT, difficulty: 'basic',
    stem: '判断：若 $f$ 在 $[0,1]$ 上连续且 $\\displaystyle\\int_0^{1}f(x)\\,dx=0$，则必有 $f(x)\\equiv0$（$0\\le x\\le1$）。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '保号性定理要求 $f\\ge0$ 才能把「积分大于零」与「函数不恒为零」联系起来，检查本题是否给了这个条件。',
      '定积分的几何意义是正负面积的代数和，试考察一个在 $[0,1]$ 上变号的一次函数。',
    ],
    answer: [
      '定积分等于 $0$ 表示的是曲线与 $x$ 轴围成的「代数和」为零，正值部分与负值部分的面积完全可以相互抵消，因此推不出被积函数恒为零。',
      '反例：$f(x)=2x-1$ 在 $[0,1]$ 上连续，$\\displaystyle\\int_0^{1}(2x-1)\\,dx=\\left(x^{2}-x\\right)\\Big|_0^{1}=0$，但 $f$ 在 $\\left[0,\\dfrac{1}{2}\\right)$ 上取负值，不恒为零。',
      '真正成立的命题是：若 $f$ 连续、$f\\ge0$ 且 $\\displaystyle\\int_0^{1}f(x)\\,dx=0$，则 $f\\equiv0$；缺少 $f\\ge0$ 这一前提结论就不成立。判断为「错误」。',
    ],
  },
  {
    id: 'xp-tj-5-1-3', sectionId: 'tj-5-1', type: 'solution', source: PK, difficulty: 'intermediate',
    stem: '按定积分的定义（把 $[0,1]$ 分成 $n$ 等份，取每份的右端点为 $\\xi_i$）计算 $\\displaystyle\\int_0^{1}2^{x}\\,dx$。',
    answerLabel: '详解',
    hint: [
      '$\\Delta x=\\dfrac{1}{n}$、$\\xi_i=\\dfrac{i}{n}$，于是和式中出现 $\\left(2^{1/n}\\right)^{i}$，这是一个等比数列，用等比求和公式先把它合起来。',
      '求和之后再令 $n\\to\\infty$，会用到指数函数的基本极限 $\\displaystyle\\lim_{h\\to0}\\dfrac{a^{h}-1}{h}=\\ln a$。',
      '定积分存在性由 $2^{x}$ 在 $[0,1]$ 上连续保证，最后可用牛顿-莱布尼茨公式核对结果。',
    ],
    answer: [
      '$\\displaystyle S_n=\\sum_{i=1}^{n}2^{\\xi_i}\\Delta x=\\dfrac{1}{n}\\sum_{i=1}^{n}\\left(2^{1/n}\\right)^{i}$，其中公比 $q=2^{1/n}\\ne1$。',
      '等比数列求和：$\\displaystyle\\sum_{i=1}^{n}q^{i}=\\dfrac{q\\left(q^{n}-1\\right)}{q-1}$，代入 $q=2^{1/n}$，注意 $q^{n}=2$，得 $\\displaystyle\\sum_{i=1}^{n}\\left(2^{1/n}\\right)^{i}=\\dfrac{2^{1/n}(2-1)}{2^{1/n}-1}=\\dfrac{2^{1/n}}{2^{1/n}-1}$。',
      '因此 $\\displaystyle S_n=\\dfrac{2^{1/n}}{n\\left(2^{1/n}-1\\right)}=\\dfrac{2^{1/n}}{\\dfrac{2^{1/n}-1}{1/n}}$。',
      '令 $n\\to\\infty$：$\\displaystyle\\lim_{n\\to\\infty}2^{1/n}=1$，且由 $\\displaystyle\\lim_{h\\to0}\\dfrac{2^{h}-1}{h}=\\ln2$ 取 $h=\\dfrac{1}{n}$ 得分母趋于 $\\ln2$，故 $\\displaystyle\\lim_{n\\to\\infty}S_n=\\dfrac{1}{\\ln2}$。',
      '所以 $\\displaystyle\\int_0^{1}2^{x}\\,dx=\\dfrac{1}{\\ln2}$。验算：$\\displaystyle\\int_0^{1}2^{x}\\,dx=\\dfrac{2^{x}}{\\ln2}\\Big|_0^{1}=\\dfrac{2-1}{\\ln2}=\\dfrac{1}{\\ln2}\\approx1.44$，与被积函数介于 $1$ 与 $2$ 之间、区间长为 $1$ 的估值结论相容。',
    ],
  },

  // ===== tj-5-2 微积分基本公式 =====
  {
    id: 'xp-tj-5-2-1', sectionId: 'tj-5-2', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '设 $\\displaystyle F(x)=\\int_{\\sin x}^{\\cos x}e^{t^{2}}\\,dt$，则 $F^{\\prime}(x)$ 为',
    options: [
      '$-\\sin x\\,e^{\\cos^{2}x}-\\cos x\\,e^{\\sin^{2}x}$',
      '$e^{\\cos^{2}x}-e^{\\sin^{2}x}$',
      '$-\\sin x\\,e^{\\cos^{2}x}+\\cos x\\,e^{\\sin^{2}x}$',
      '$\\cos x\\,e^{\\cos^{2}x}-\\sin x\\,e^{\\sin^{2}x}$',
    ], correct: 'A',
    hint: [
      '使用法则 $\\dfrac{d}{dx}\\displaystyle\\int_{u(x)}^{v(x)}f(t)\\,dt=f\\big(v(x)\\big)v^{\\prime}(x)-f\\big(u(x)\\big)u^{\\prime}(x)$，这里上下限都是 $x$ 的函数。',
      '下限贡献一个负号；$f(t)=e^{t^{2}}$ 代入上限后要再乘上限自身的导数，漏掉这一因子是最常见的错误。',
      '可代入一个特殊点（如 $x=0$）快速排除选项。',
    ],
    answer: [
      '$f(t)=e^{t^{2}}$ 在 $\\mathbb{R}$ 上连续，$v(x)=\\cos x$、$u(x)=\\sin x$ 可导，法则条件齐备：$F^{\\prime}(x)=f(v)v^{\\prime}-f(u)u^{\\prime}$。',
      '$f(v)=e^{\\cos^{2}x}$，$v^{\\prime}(x)=-\\sin x$；$f(u)=e^{\\sin^{2}x}$，$u^{\\prime}(x)=\\cos x$。',
      '代值得 $F^{\\prime}(x)=-\\sin x\\,e^{\\cos^{2}x}-\\cos x\\,e^{\\sin^{2}x}$，两项同为负号：下限自带的负号与 $\\cos x$ 求导产生的负号都要保留。',
      '排除检验：取 $x=0$，正确值为 $F^{\\prime}(0)=0-1=-1$；选项 B 给出 $e-1$（漏乘两个导数因子），选项 C 给出 $+1$（下限的负号丢了），选项 D 给出 $e$（把导数因子与代后的 $f$ 值配错了位置），都不符，故选 A。',
    ],
  },
  {
    id: 'xp-tj-5-2-2', sectionId: 'tj-5-2', type: 'blank', source: DUT, difficulty: 'basic',
    stem: '计算定积分 $\\displaystyle\\int_0^{3}\\left|x-1\\right|\\,dx=$ ____。',
    correct: '5/2', accept: ['2.5'], answerLatex: '$\\dfrac{5}{2}$',
    hint: [
      '绝对值在 $x=1$ 处变号，先用区间可加性把积分拆成 $[0,1]$ 与 $[1,3]$ 两段，各段上写出去掉绝对值后的表达式。',
      '也可以用几何意义：每一段都是一个直角三角形，直接算面积相加。',
    ],
    answer: [
      '在 $[0,1]$ 上 $x-1\\le0$，在 $[1,3]$ 上 $x-1\\ge0$，由区间可加性 $\\displaystyle\\int_0^{3}\\left|x-1\\right|\\,dx=\\int_0^{1}(1-x)\\,dx+\\int_1^{3}(x-1)\\,dx$。',
      '$\\displaystyle\\int_0^{1}(1-x)\\,dx=\\left(x-\\dfrac{x^{2}}{2}\\right)\\Big|_0^{1}=\\dfrac{1}{2}$。',
      '$\\displaystyle\\int_1^{3}(x-1)\\,dx=\\dfrac{(x-1)^{2}}{2}\\Big|_1^{3}=\\dfrac{4}{2}-0=2$。',
      '合计 $\\dfrac{1}{2}+2=\\dfrac{5}{2}$。几何检验：两三角形面积 $\\dfrac{1}{2}\\cdot1\\cdot1=\\dfrac{1}{2}$ 与 $\\dfrac{1}{2}\\cdot2\\cdot2=2$，和为 $\\dfrac{5}{2}$，故填 5/2。',
    ],
  },
  {
    id: 'xp-tj-5-2-3', sectionId: 'tj-5-2', type: 'judge', source: DUT, difficulty: 'intermediate',
    stem: '判断：若 $f$ 在 $[a,b]$ 上可积，则变上限积分 $\\displaystyle\\Phi(x)=\\int_a^{x}f(t)\\,dt$ 在 $[a,b]$ 上连续。',
    options: ['正确', '错误'], correct: 'A',
    hint: [
      '可积能推出什么：先把「可积 $\\Rightarrow$ 有界」用上，设 $|f(t)|\\le M$。',
      '比较 $\\Phi(x+\\Delta x)-\\Phi(x)$ 是一个多短的区间上的积分，用绝对值不等式把它放大。',
      '顺便想清楚：连续之外，这里能不能保证 $\\Phi$ 处处可导？',
    ],
    answer: [
      '$f$ 在 $[a,b]$ 上可积的必要条件是 $f$ 有界，即存在 $M>0$ 使 $|f(t)|\\le M$ 对一切 $t\\in[a,b]$ 成立。',
      '对 $[a,b]$ 内满足 $x,x+\\Delta x\\in[a,b]$ 的点，$\\left|\\Phi(x+\\Delta x)-\\Phi(x)\\right|=\\left|\\displaystyle\\int_x^{x+\\Delta x}f(t)\\,dt\\right|\\le\\displaystyle\\int_x^{x+\\Delta x}\\left|f(t)\\right|\\,dt\\le M|\\Delta x|$。',
      '当 $\\Delta x\\to0$ 时上界 $M|\\Delta x|\\to0$ 且与 $x$ 无关，故 $\\Phi$ 在 $[a,b]$ 上一致连续，特别地连续，判断为「正确」。',
      '但可积不能保证 $\\Phi$ 处处可导：若 $f$ 在 $x_0$ 处有跳跃间断点，则 $\\Phi$ 在 $x_0$ 的左右导数分别为 $f(x_0^{-})$ 与 $f(x_0^{+})$，$\\Phi$ 在 $x_0$ 不可导；「$\\Phi^{\\prime}(x)=f(x)$」需要 $f$ 在该点连续。',
    ],
  },

  // ===== tj-5-3 定积分的换元法和分部积分法 =====
  {
    id: 'xp-tj-5-3-1', sectionId: 'tj-5-3', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '定积分 $\\displaystyle\\int_0^{1}x^{2}e^{x}\\,dx$ 的值为',
    options: [
      '$2e-2$',
      '$e-1$',
      '$e-2$',
      '$2-e$',
    ], correct: 'C',
    hint: [
      '每分部一次把幂次降一阶：取 $u=x^{2}$、$dv=e^{x}dx$，对产生的 $\\displaystyle\\int_0^{1}xe^{x}\\,dx$ 再分部一次。',
      '边界项 $uv$ 要同时代入 $x=1$ 与 $x=0$，漏掉下限的取值会使结果差一个常数。',
      '也可以先按不定积分的做法求出 $x^{2}$ 与 $e^{x}$ 组合的原函数，再代上下限，两条路应当互相核对。',
    ],
    answer: [
      '$\\displaystyle\\int_0^{1}x^{2}e^{x}\\,dx=\\left.x^{2}e^{x}\\right|_0^{1}-2\\displaystyle\\int_0^{1}xe^{x}\\,dx=e-2\\displaystyle\\int_0^{1}xe^{x}\\,dx$。',
      '对内层再分部：$\\displaystyle\\int_0^{1}xe^{x}\\,dx=\\left.xe^{x}\\right|_0^{1}-\\displaystyle\\int_0^{1}e^{x}\\,dx=e-(e-1)=1$。',
      '误差来源对照：若把内层积分误当作 $e-1$（即把 $\\displaystyle\\int_0^{1}xe^{x}\\,dx$ 算成 $\\displaystyle\\int_0^{1}e^{x}\\,dx$），会得到 $e-2(e-1)=2-e$，即选项 D；若把 $x=1$ 处的 $x^{2}-2x+2$ 误算成 $2$，则得 $2e-2$，即选项 A；选项 B 的 $e-1$ 相当于把因子 $x^{2}$ 直接丢掉。',
      '合理性检验：在 $[0,1]$ 上 $x^{2}e^{x}\\le e\\,x^{2}$，故积分不超过 $\\dfrac{e}{3}\\approx0.91$，而被积函数非负又不恒为零，积分必为正；$e-2\\approx0.72$ 同时满足这两点。',
      '所以 $\\displaystyle\\int_0^{1}x^{2}e^{x}\\,dx=e-2\\cdot1=e-2$，选 C。',
    ],
  },
  {
    id: 'xp-tj-5-3-2', sectionId: 'tj-5-3', type: 'blank', source: DUT, difficulty: 'intermediate',
    stem: '计算定积分 $\\displaystyle\\int_0^{1}x\\sqrt{1-x}\\,dx=$ ____。',
    correct: '4/15', accept: ['0.2666666667'], answerLatex: '$\\dfrac{4}{15}$',
    hint: [
      '作根式代换 $t=\\sqrt{1-x}$，则 $x=1-t^{2}$、$dx=-2t\\,dt$，同时把 $x=0$ 与 $x=1$ 换成 $t$ 的对应取值。',
      '换元后对被积的多项式逐项积分；定积分换元不必把变量回代成 $x$。',
    ],
    answer: [
      '令 $t=\\sqrt{1-x}$（$t\\ge0$），则 $x=1-t^{2}$，$dx=-2t\\,dt$；下限 $x=0$ 对应 $t=1$，上限 $x=1$ 对应 $t=0$。',
      '$\\displaystyle\\int_0^{1}x\\sqrt{1-x}\\,dx=\\int_1^{0}\\left(1-t^{2}\\right)t\\cdot(-2t)\\,dt=2\\displaystyle\\int_0^{1}\\left(t^{2}-t^{4}\\right)dt$，两个负号相消使上下限回到从小到大。',
      '$2\\left(\\dfrac{t^{3}}{3}-\\dfrac{t^{5}}{5}\\right)\\Big|_0^{1}=2\\left(\\dfrac{1}{3}-\\dfrac{1}{5}\\right)=2\\cdot\\dfrac{2}{15}=\\dfrac{4}{15}$。',
      '检验：$x\\sqrt{1-x}$ 在 $x=\\dfrac{2}{3}$ 处取最大值 $\\dfrac{2}{3\\sqrt{3}}\\approx0.385$，故积分应介于 $0$ 与 $0.385$ 之间，$\\dfrac{4}{15}\\approx0.267$ 符合，故填 4/15。',
    ],
  },
  {
    id: 'xp-tj-5-3-3', sectionId: 'tj-5-3', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '设 $\\displaystyle I=\\int_0^{\\pi/2}\\dfrac{\\sqrt{\\sin x}}{\\sqrt{\\sin x}+\\sqrt{\\cos x}}\\,dx$，则 $I$ 等于',
    options: [
      '$\\dfrac{\\pi}{8}$',
      '$\\dfrac{\\pi}{4}$',
      '$\\dfrac{\\pi}{2}$',
      '$1$',
    ], correct: 'B',
    hint: [
      '在区间 $\\left[0,\\dfrac{\\pi}{2}\\right]$ 上作代换 $x\\to\\dfrac{\\pi}{2}-x$，此时 $\\sin x$ 与 $\\cos x$ 互换而区间长度不变。',
      '把代换前后两个表达式相加，分子恰好与分母相同，被积函数化为常数。',
    ],
    answer: [
      '令 $x=\\dfrac{\\pi}{2}-u$，则 $\\sin x=\\cos u$、$\\cos x=\\sin u$、$dx=-du$，上下限由 $0\\to\\dfrac{\\pi}{2}$ 变为 $\\dfrac{\\pi}{2}\\to0$，两个负号相消，得 $I=\\displaystyle\\int_0^{\\pi/2}\\dfrac{\\sqrt{\\cos x}}{\\sqrt{\\sin x}+\\sqrt{\\cos x}}\\,dx$。',
      '两式相加：$2I=\\displaystyle\\int_0^{\\pi/2}\\dfrac{\\sqrt{\\sin x}+\\sqrt{\\cos x}}{\\sqrt{\\sin x}+\\sqrt{\\cos x}}\\,dx=\\displaystyle\\int_0^{\\pi/2}1\\,dx=\\dfrac{\\pi}{2}$。',
      '对照其他选项：选项 A 的 $\\dfrac{\\pi}{8}$ 是在 $\\dfrac{\\pi}{2}$ 基础上多折了一次半，选项 C 的 $\\dfrac{\\pi}{2}$ 是忘记除以 $2$；选项 D 的 $1$ 与「$2I$ 恰为区间长度 $\\dfrac{\\pi}{2}$」相矛盾。',
      '故 $I=\\dfrac{1}{2}\\cdot\\dfrac{\\pi}{2}=\\dfrac{\\pi}{4}\\approx0.79$，选 B。',
    ],
  },

  // ===== tj-5-4 反常积分 =====
  {
    id: 'xp-tj-5-4-1', sectionId: 'tj-5-4', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '下列反常积分中收敛的是',
    options: [
      '$\\displaystyle\\int_1^{+\\infty}\\dfrac{dx}{\\sqrt{x}}$',
      '$\\displaystyle\\int_0^{1}\\dfrac{dx}{x^{2}}$',
      '$\\displaystyle\\int_1^{+\\infty}\\dfrac{dx}{x}$',
      '$\\displaystyle\\int_0^{1}\\dfrac{dx}{\\sqrt{1-x}}$',
    ], correct: 'D',
    hint: [
      '先分清「无穷区间」与「无界函数（瑕点）」两类，再套用 $\\displaystyle\\int_1^{+\\infty}\\dfrac{dx}{x^{p}}$ 与 $\\displaystyle\\int_0^{1}\\dfrac{dx}{x^{p}}$ 的结论，两者对 $p$ 的要求方向相反。',
      '拿不准时就把积分上限（或下限）写成参数，先算出带参数的表达式再取极限。',
    ],
    answer: [
      '$p$-积分结论：无穷区间 $\\displaystyle\\int_1^{+\\infty}\\dfrac{dx}{x^{p}}$ 当 $p>1$ 收敛、$p\\le1$ 发散；以 $0$ 为瑕点的 $\\displaystyle\\int_0^{1}\\dfrac{dx}{x^{p}}$ 当 $p<1$ 收敛、$p\\ge1$ 发散。',
      'A 中 $p=\\dfrac{1}{2}$，$\\displaystyle\\int_1^{A}x^{-1/2}\\,dx=2\\sqrt{A}-2\\to+\\infty$，发散；C 中 $p=1$，$\\displaystyle\\int_1^{A}\\dfrac{dx}{x}=\\ln A\\to+\\infty$，发散。',
      'B 中 $x=0$ 为瑕点且 $p=2$，$\\displaystyle\\int_{\\varepsilon}^{1}x^{-2}\\,dx=-\\dfrac{1}{x}\\Big|_{\\varepsilon}^{1}=-1+\\dfrac{1}{\\varepsilon}\\to+\\infty$，发散。',
      'D 中 $x=1$ 为瑕点，令 $u=1-x$ 化为 $\\displaystyle\\int_0^{1}u^{-1/2}\\,du=2\\sqrt{u}\\Big|_0^{1}=2$（这里 $p=\\dfrac{1}{2}<1$），收敛。故选 D。',
    ],
  },
  {
    id: 'xp-tj-5-4-2', sectionId: 'tj-5-4', type: 'judge', source: PK, difficulty: 'intermediate',
    stem: '判断：因为 $\\dfrac{x}{1+x^{2}}$ 是奇函数，所以 $\\displaystyle\\int_{-\\infty}^{+\\infty}\\dfrac{x}{1+x^{2}}\\,dx=0$。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '回到定义：$\\displaystyle\\int_{-\\infty}^{+\\infty}f$ 规定为 $\\displaystyle\\int_{-\\infty}^{0}f$ 与 $\\displaystyle\\int_{0}^{+\\infty}f$ 之和，两段的极限是各自独立取的。',
      '先单独算 $\\displaystyle\\int_0^{A}\\dfrac{x\\,dx}{1+x^{2}}$ 的表达式，再看 $A\\to+\\infty$ 时的行为。',
      '区分「柯西主值」与「积分收敛」这两个概念。',
    ],
    answer: [
      '按定义 $\\displaystyle\\int_{-\\infty}^{+\\infty}f(x)\\,dx=\\int_{-\\infty}^{0}f(x)\\,dx+\\int_{0}^{+\\infty}f(x)\\,dx$，当且仅当右端两个无穷积分都收敛时左端才收敛。',
      '而 $\\displaystyle\\int_0^{A}\\dfrac{x\\,dx}{1+x^{2}}=\\dfrac{1}{2}\\ln\\left(1+x^{2}\\right)\\Big|_0^{A}=\\dfrac{1}{2}\\ln\\left(1+A^{2}\\right)\\to+\\infty$，故 $\\displaystyle\\int_0^{+\\infty}\\dfrac{x\\,dx}{1+x^{2}}$ 发散，整个反常积分发散。',
      '若把两段绑成同一个参数，$\\displaystyle\\int_{-A}^{A}\\dfrac{x\\,dx}{1+x^{2}}=0$ 对每个 $A$ 都成立，这只是柯西主值为 $0$；主值存在不等于积分收敛，对称区间上的奇偶性化简也只能用于已经收敛的反常积分。判断为「错误」。',
    ],
  },
  {
    id: 'xp-tj-5-4-3', sectionId: 'tj-5-4', type: 'solution', source: PK, difficulty: 'intermediate',
    stem: '判别瑕积分 $\\displaystyle\\int_0^{1}\\ln x\\,dx$ 的敛散性，若收敛求出它的值。',
    answerLabel: '详解',
    hint: [
      '先定出瑕点：看 $\\ln x$ 在区间哪一端无界，然后把该端写成参数 $\\varepsilon$ 取极限，不能直接把 $x=0$ 代入原函数。',
      '$\\ln x$ 的原函数用分部积分求得，过程中需要极限 $\\displaystyle\\lim_{x\\to0^{+}}x\\ln x$。',
      '求出 $\\displaystyle\\int_{\\varepsilon}^{1}\\ln x\\,dx$ 的显式表达式后再令 $\\varepsilon\\to0^{+}$ 定敛散。',
    ],
    answer: [
      '$x\\to0^{+}$ 时 $\\ln x\\to-\\infty$，故 $x=0$ 是瑕点，须按 $\\displaystyle\\int_0^{1}\\ln x\\,dx=\\lim_{\\varepsilon\\to0^{+}}\\int_{\\varepsilon}^{1}\\ln x\\,dx$ 来讨论。',
      '分部积分：$\\displaystyle\\int_{\\varepsilon}^{1}\\ln x\\,dx=\\Big.x\\ln x\\Big|_{\\varepsilon}^{1}-\\displaystyle\\int_{\\varepsilon}^{1}x\\cdot\\dfrac{1}{x}\\,dx=\\left(0-\\varepsilon\\ln\\varepsilon\\right)-(1-\\varepsilon)=-\\varepsilon\\ln\\varepsilon-1+\\varepsilon$。',
      '由洛必达法则 $\\displaystyle\\lim_{\\varepsilon\\to0^{+}}\\varepsilon\\ln\\varepsilon=\\lim_{\\varepsilon\\to0^{+}}\\dfrac{\\ln\\varepsilon}{1/\\varepsilon}=\\lim_{\\varepsilon\\to0^{+}}\\dfrac{1/\\varepsilon}{-1/\\varepsilon^{2}}=\\lim_{\\varepsilon\\to0^{+}}(-\\varepsilon)=0$。',
      '于是 $\\displaystyle\\lim_{\\varepsilon\\to0^{+}}\\left(-\\varepsilon\\ln\\varepsilon-1+\\varepsilon\\right)=-1$，该瑕积分收敛且 $\\displaystyle\\int_0^{1}\\ln x\\,dx=-1$。',
      '几何检验：在 $(0,1)$ 内 $\\ln x<0$，故积分值为负；其绝对值等于 $y=\\ln x$（即 $x=e^{y}$）与 $y$ 轴之间在 $(-\\infty,0]$ 上的面积 $\\displaystyle\\int_{-\\infty}^{0}e^{y}\\,dy=e^{y}\\Big|_{-\\infty}^{0}=1$，与所得 $-1$ 一致。',
    ],
  },

  // ===== tj-5-5 反常积分的审敛法 · Γ 函数 =====
  {
    id: 'xp-tj-5-5-1', sectionId: 'tj-5-5', type: 'choice', source: DUT, difficulty: 'advanced',
    stem: '设 $f$ 在 $[1,+\\infty)$ 上非负、连续，且 $\\displaystyle\\lim_{x\\to+\\infty}x^{2}f(x)=3$，则反常积分 $\\displaystyle\\int_1^{+\\infty}f(x)\\,dx$',
    options: [
      '收敛，且其值等于 $3$',
      '发散',
      '收敛，但其值不一定等于 $3$',
      '敛散性还与 $f$ 在有限区间上的取值有关，无法判定',
    ], correct: 'C',
    hint: [
      '把条件改写成形如 $\\displaystyle\\lim_{x\\to+\\infty}\\dfrac{f(x)}{\\varphi(x)}=\\lambda\\in(0,+\\infty)$ 的比值极限，再对照 $p$-积分 $\\displaystyle\\int_1^{+\\infty}\\dfrac{dx}{x^{p}}$ 的收敛范围。',
      '审敛法只回答敛散性；要否定「积分值等于某个数」，可以构造两个都满足条件而积分值不同的函数。',
      '有限区间上连续非负函数的积分总是有限的，讨论敛散性时可以把这一段单独拿出来。',
    ],
    answer: [
      '由 $\\displaystyle\\lim_{x\\to+\\infty}x^{2}f(x)=3$ 得 $\\displaystyle\\lim_{x\\to+\\infty}\\dfrac{f(x)}{x^{-2}}=3\\in(0,+\\infty)$，即 $f(x)$ 与 $\\dfrac{3}{x^{2}}$ 是同阶的。',
      '由此存在 $R>1$，使 $x>R$ 时 $0\\le f(x)\\le\\dfrac{6}{x^{2}}$；而 $\\displaystyle\\int_R^{+\\infty}\\dfrac{6\\,dx}{x^{2}}=\\dfrac{6}{R}$ 收敛，由比较判别法 $\\displaystyle\\int_R^{+\\infty}f(x)\\,dx$ 收敛，加上 $[1,R]$ 上 $f$ 连续给出的有限值，整个积分收敛。',
      '但积分值不能由该极限确定：取 $f_1(x)=\\dfrac{3}{x^{2}}$，$\\displaystyle\\int_1^{+\\infty}\\dfrac{3\\,dx}{x^{2}}=\\left.-\\dfrac{3}{x}\\right|_1^{+\\infty}=3$；取 $f_2(x)=\\dfrac{3}{x^{2}}+\\dfrac{1}{x^{3}}$ 仍满足 $\\displaystyle\\lim_{x\\to+\\infty}x^{2}f_2(x)=3$，而 $\\displaystyle\\int_1^{+\\infty}f_2(x)\\,dx=3+\\left[-\\dfrac{1}{2x^{2}}\\right]_1^{+\\infty}=3+\\dfrac{1}{2}=\\dfrac{7}{2}$。',
      '所以只能判定收敛、不能确定其值：选项 A 把「$x^{2}f(x)$ 的极限」误当成积分值，B 与 $p=2>1$ 的比较结论矛盾，D 忽略了有限区间段总归收敛。选 C。',
    ],
  },
  {
    id: 'xp-tj-5-5-2', sectionId: 'tj-5-5', type: 'judge', source: PK, difficulty: 'advanced',
    stem: '判断：由 $\\left|\\dfrac{\\sin x}{x}\\right|\\le\\dfrac{1}{x}$（$x\\ge1$）可知 $\\displaystyle\\int_1^{+\\infty}\\dfrac{\\sin x}{x}\\,dx$ 绝对收敛。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '比较判别法要求「被一个收敛的正项积分控制」，先确认 $\\displaystyle\\int_1^{+\\infty}\\dfrac{dx}{x}$ 本身的敛散性再下结论。',
      '研究 $\\displaystyle\\int_1^{+\\infty}\\dfrac{|\\sin x|}{x}\\,dx$ 可用 $|\\sin x|\\ge\\sin^{2}x=\\dfrac{1-\\cos2x}{2}$，把绝对值积分下界拆成两部分。',
      '「自身收敛」与「绝对值积分收敛」是两件事，需要分别论证，再判断属于哪种收敛。',
    ],
    answer: [
      '不等式 $\\left|\\dfrac{\\sin x}{x}\\right|\\le\\dfrac{1}{x}$ 成立，但 $\\displaystyle\\int_1^{+\\infty}\\dfrac{dx}{x}=\\lim_{A\\to+\\infty}\\ln A=+\\infty$ 发散；用一个发散的积分作上界推不出绝对收敛，推理无效。',
      '绝对值积分确实发散：由 $|\\sin x|\\ge\\sin^{2}x=\\dfrac{1-\\cos2x}{2}$ 得 $\\displaystyle\\int_1^{A}\\dfrac{|\\sin x|}{x}\\,dx\\ge\\displaystyle\\int_1^{A}\\dfrac{dx}{2x}-\\displaystyle\\int_1^{A}\\dfrac{\\cos2x}{2x}\\,dx=\\dfrac{1}{2}\\ln A-\\displaystyle\\int_1^{A}\\dfrac{\\cos2x}{2x}\\,dx$。',
      '$\\dfrac{1}{2x}$ 单调趋于 $0$，且 $\\displaystyle\\left|\\int_1^{A}\\cos2x\\,dx\\right|=\\left|\\dfrac{\\sin2A-\\sin2}{2}\\right|\\le1$ 有界，由狄利克雷判别法 $\\displaystyle\\int_1^{+\\infty}\\dfrac{\\cos2x}{2x}\\,dx$ 收敛，于是上面的下界随 $A\\to+\\infty$ 趋于 $+\\infty$，即 $\\displaystyle\\int_1^{+\\infty}\\left|\\dfrac{\\sin x}{x}\\right|\\,dx$ 发散。',
      '而原积分本身收敛（$\\dfrac{1}{x}$ 单调趋于 $0$，$\\displaystyle\\left|\\int_1^{A}\\sin x\\,dx\\right|=|\\cos1-\\cos A|\\le2$ 有界，狄利克雷判别法），故它是条件收敛而不是绝对收敛。判断为「错误」。',
    ],
  },
  {
    id: 'xp-tj-5-5-3', sectionId: 'tj-5-5', type: 'solution', source: PK, difficulty: 'advanced',
    stem: '利用 $\\Gamma$ 函数计算 $\\displaystyle\\int_0^{+\\infty}\\sqrt{t}\\,e^{-4t}\\,dt$，并说明该广义积分收敛。',
    answerLabel: '详解',
    hint: [
      '$\\Gamma$ 函数定义为 $\\displaystyle\\Gamma(\\alpha)=\\int_0^{+\\infty}x^{\\alpha-1}e^{-x}\\,dx$（$\\alpha>0$）；先做一次线性代换把系数 $4$ 吸收掉，化成这个标准形式。',
      '求值要用递推公式 $\\Gamma(\\alpha+1)=\\alpha\\Gamma(\\alpha)$ 以及半整数值 $\\Gamma\\left(\\dfrac{1}{2}\\right)=\\sqrt{\\pi}$。',
      '收敛性要分两端讨论：$t\\to0^{+}$ 看幂次是否大于 $-1$，$t\\to+\\infty$ 找一个已收敛的指数型函数作控制。',
    ],
    answer: [
      '令 $x=4t$，则 $t=\\dfrac{x}{4}$、$dt=\\dfrac{dx}{4}$、$\\sqrt{t}=\\dfrac{\\sqrt{x}}{2}$，$t$ 从 $0$ 到 $+\\infty$ 时 $x$ 也从 $0$ 到 $+\\infty$，故原式 $=\\dfrac{1}{2}\\cdot\\dfrac{1}{4}\\displaystyle\\int_0^{+\\infty}x^{1/2}e^{-x}\\,dx=\\dfrac{1}{8}\\displaystyle\\int_0^{+\\infty}x^{1/2}e^{-x}\\,dx$。',
      '与 $\\displaystyle\\Gamma(\\alpha)=\\int_0^{+\\infty}x^{\\alpha-1}e^{-x}\\,dx$ 比对幂次：$\\alpha-1=\\dfrac{1}{2}$ 即 $\\alpha=\\dfrac{3}{2}>0$，所以原式 $=\\dfrac{1}{8}\\Gamma\\left(\\dfrac{3}{2}\\right)$，即 $\\dfrac{\\Gamma\\left(\\frac32\\right)}{4^{3/2}}$ 的形式。',
      '递推：$\\Gamma\\left(\\dfrac{3}{2}\\right)=\\dfrac{1}{2}\\Gamma\\left(\\dfrac{1}{2}\\right)$；而 $\\Gamma\\left(\\dfrac{1}{2}\\right)=\\displaystyle\\int_0^{+\\infty}x^{-1/2}e^{-x}\\,dx$，令 $x=u^{2}$ 得 $2\\displaystyle\\int_0^{+\\infty}e^{-u^{2}}\\,du=2\\cdot\\dfrac{\\sqrt{\\pi}}{2}=\\sqrt{\\pi}$，故 $\\Gamma\\left(\\dfrac{3}{2}\\right)=\\dfrac{\\sqrt{\\pi}}{2}$。',
      '因此 $\\displaystyle\\int_0^{+\\infty}\\sqrt{t}\\,e^{-4t}\\,dt=\\dfrac{1}{8}\\cdot\\dfrac{\\sqrt{\\pi}}{2}=\\dfrac{\\sqrt{\\pi}}{16}\\approx0.111$。',
      '收敛性：$t\\to0^{+}$ 时 $e^{-4t}\\to1$，被积函数与 $t^{1/2}$ 同阶，而 $\\displaystyle\\int_0^{1}t^{1/2}\\,dt=\\dfrac{2}{3}$ 收敛（幂次 $\\dfrac{1}{2}>-1$）；$t\\ge1$ 时 $\\sqrt{t}\\le e^{2t}$，故 $\\sqrt{t}\\,e^{-4t}\\le e^{-2t}$，而 $\\displaystyle\\int_1^{+\\infty}e^{-2t}\\,dt=\\dfrac{1}{2}e^{-2}$ 收敛，由比较判别法知无穷区间部分收敛。两段合起来该广义积分收敛。',
    ],
  },
]
