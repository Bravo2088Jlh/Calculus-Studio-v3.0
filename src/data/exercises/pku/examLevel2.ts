import type { Exercise } from '../types'

/**
 * 北大版「考研」难度课后练习 · 第二批（Phase B2）。
 * 每章 2 题，共 24 题；一律 difficulty: 'exam'。
 * 题型分布：选择 7、填空 3、解答 11、证明 3。
 * 结构与 2019–2026 考研数学一/二/三真题同构，题面与数据均为原创变式。
 */
export const examLevel2: Exercise[] = [
  // ---------- 第 1 章 实数、函数、极限与连续 ----------
  {
    id: 'q-pk-1-3-y1',
    sectionId: 'pk-1-3',
    difficulty: 'exam',
    kind: 'choice',
    stem: '设 $f(x)=\\lim\\limits_{n\\to\\infty}\\dfrac{x^{2n}-1}{x^{2n}+1}$，则 $f$ 的间断点个数为',
    options: ['$0$', '$1$', '$2$', '$3$'],
    answer: 'C',
    answerLatex: '2',
    analysis: [
      '$|x|<1$ 时 $x^{2n}\\to0$，$f(x)=-1$；$|x|>1$ 时 $x^{2n}\\to+\\infty$，$f(x)=1$。故在 $|x|\\ne1$ 的每一点附近 $f$ 为常数，连续。',
      '$|x|=1$ 时 $x^{2n}=1$，$f(\\pm1)=0$。而 $\\lim\\limits_{x\\to1^-}f(x)=-1$，$\\lim\\limits_{x\\to1^+}f(x)=1$，均不等于 $f(1)=0$，故 $x=1$ 为跳跃间断点；同理 $x=-1$ 也是间断点。',
      '因此间断点恰为 $x=\\pm1$，共 $2$ 个。注意 $f(\\pm1)$ 有定义但极限不存在，不能误判为可去间断点。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-1-6-y2',
    sectionId: 'pk-1-6',
    difficulty: 'exam',
    kind: 'proof',
    stem: '设 $f(x)$ 在 $[0,1]$ 上连续，且 $f(0)=f(1)$。证明：存在 $\\xi\\in\\left[0,\\dfrac12\\right]$，使 $f(\\xi)=f\\left(\\xi+\\dfrac12\\right)$。',
    hint: [
      '作辅助函数 $g(x)=f(x)-f\\left(x+\\dfrac12\\right)$，$x\\in\\left[0,\\dfrac12\\right]$，它连续。',
      '计算 $g(0)$ 与 $g\\left(\\dfrac12\\right)$，注意 $g(0)=f(0)-f\\left(\\dfrac12\\right)$，$g\\left(\\dfrac12\\right)=f\\left(\\dfrac12\\right)-f(1)$。',
      '两式相加为零，故或某端点为零，或两端点异号，再用零点定理。',
    ],
    solution: [
      '令 $g(x)=f(x)-f\\left(x+\\dfrac12\\right)$，$x\\in\\left[0,\\dfrac12\\right]$。因 $f$ 在 $[0,1]$ 上连续，$g$ 在 $\\left[0,\\dfrac12\\right]$ 上连续。',
      '$g(0)=f(0)-f\\left(\\dfrac12\\right)$，$g\\left(\\dfrac12\\right)=f\\left(\\dfrac12\\right)-f(1)=f\\left(\\dfrac12\\right)-f(0)$（用到 $f(0)=f(1)$），故 $g(0)+g\\left(\\dfrac12\\right)=0$。',
      '若 $g(0)=0$，取 $\\xi=0$ 即可；若 $g\\left(\\dfrac12\\right)=0$，取 $\\xi=\\dfrac12$。',
      '否则 $g(0)$ 与 $g\\left(\\dfrac12\\right)$ 互为相反数且都不为零，异号，由零点定理存在 $\\xi\\in\\left(0,\\dfrac12\\right)$ 使 $g(\\xi)=0$，即 $f(\\xi)=f\\left(\\xi+\\dfrac12\\right)$。',
      '注：条件 $f(0)=f(1)$ 不能去掉。如 $f(x)=x$，则 $f(x)-f\\left(x+\\dfrac12\\right)=-\\dfrac12\\ne0$，结论不成立。',
    ],
    analysis: [
      '这类“相隔固定距离两点函数值相等”的问题，标准做法是把 $f(0)=f(1)$ 转化为辅助函数两端点值之和为零：$g(0)+g\\left(\\dfrac12\\right)=0$，从而必有一端为零或两端异号，再用零点定理。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 2 章 导数、微分与微积分基本定理 ----------
  {
    id: 'q-pk-2-6-y1',
    sectionId: 'pk-2-6',
    difficulty: 'exam',
    kind: 'blank',
    stem: '设 $y=x^{2}\\ln(1+2x)$，则 $y^{\\prime\\prime\\prime}(0)=$____',
    answer: '12',
    answerLatex: '12',
    analysis: [
      '用莱布尼茨公式（$x^{2}$ 的三阶以上导数全为零）：$y^{\\prime\\prime\\prime}=x^{2}\\left(\\ln(1+2x)\\right)^{\\prime\\prime\\prime}+3\\cdot2x\\left(\\ln(1+2x)\\right)^{\\prime\\prime}+3\\cdot2\\left(\\ln(1+2x)\\right)^{\\prime}$。',
      '令 $x=0$：前两项含因子 $x$ 或 $x^{2}$ 而为零，故 $y^{\\prime\\prime\\prime}(0)=6\\left(\\ln(1+2x)\\right)^{\\prime}\\big|_{x=0}=6\\cdot2=12$。',
      '直接展开检验：$\\ln(1+2x)=2x-2x^{2}+\\dfrac83x^{3}-\\cdots$，乘 $x^{2}$ 得 $y=2x^{3}-2x^{4}+\\cdots$，故 $y^{\\prime\\prime\\prime}(0)=3!\\cdot2=12$。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-2-9-y2',
    sectionId: 'pk-2-9',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设 $F(x)=\\displaystyle\\int_{x}^{x^{2}}\\sin(t^{2})\\,dt$。(1) 求 $F^{\\prime}(x)$；(2) 求 $\\lim\\limits_{x\\to0}\\dfrac{F(x)}{x^{3}}$。',
    hint: [
      '被积函数连续，变限积分可导；上限是 $x^{2}$、下限是 $x$，两端都要用链式法则。',
      '先写出 $F^{\\prime}(x)=\\sin(x^{4})\\cdot2x-\\sin(x^{2})\\cdot1$。',
      '求极限时把 $\\sin(t^{2})$ 写成 $t^{2}+o(t^{2})$，逐项积分后再除以 $x^{3}$。',
    ],
    solution: [
      '由微积分基本定理与链式法则：$F^{\\prime}(x)=\\sin\\left((x^{2})^{2}\\right)\\cdot(x^{2})^{\\prime}-\\sin(x^{2})\\cdot(x)^{\\prime}=2x\\sin(x^{4})-\\sin(x^{2})$。',
      '（2）当 $t\\to0$ 时 $\\sin(t^{2})=t^{2}+O(t^{6})$。以 $x>0$ 为例（此时 $x^{2}<x$）：$\\displaystyle\\int_{x^{2}}^{x}\\sin(t^{2})\\,dt=\\int_{x^{2}}^{x}\\left(t^{2}+O(t^{6})\\right)dt=\\dfrac{x^{3}-x^{6}}{3}+O(x^{7})$，故 $F(x)=-\\dfrac{x^{3}}{3}+\\dfrac{x^{6}}{3}+O(x^{7})$。',
      '$x<0$ 时 $x^{2}>x$，同样得 $F(x)=\\dfrac{x^{6}-x^{3}}{3}+O(|x|^{7})$，与上式一致（奇次幂项主导）。',
      '于是 $\\lim\\limits_{x\\to0}\\dfrac{F(x)}{x^{3}}=\\lim\\limits_{x\\to0}\\left(-\\dfrac13+\\dfrac{x^{3}}{3}+O(x^{4})\\right)=-\\dfrac13$。',
      '另法（洛必达）：$\\dfrac00$ 型，$\\lim\\limits_{x\\to0}\\dfrac{2x\\sin(x^{4})-\\sin(x^{2})}{3x^{2}}=\\lim\\limits_{x\\to0}\\dfrac{2x^{5}-x^{2}+o(x^{2})}{3x^{2}}=-\\dfrac13$，两种方法一致。',
    ],
    analysis: [
      '变限积分求导时上限 $x^{2}$ 必须乘 $2x$（链式法则），这是最易漏的地方；求 $\\dfrac00$ 型极限时先把 $\\sin(t^{2})$ 用等价无穷小 $t^{2}$ 代替再积分，比硬套洛必达更稳，也避免了 $x<0$ 时上下限反转的符号问题。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 3 章 不定积分与定积分的方法、应用 ----------
  {
    id: 'q-pk-3-2-y1',
    sectionId: 'pk-3-2',
    difficulty: 'exam',
    kind: 'solution',
    stem: '计算定积分 $\\displaystyle\\int_0^1 x^{2}\\ln(1+x)\\,dx$。',
    hint: [
      '分部积分，取 $u=\\ln(1+x)$，$dv=x^{2}\\,dx$。',
      '余下的是有理函数积分：$\\dfrac{x^{3}}{1+x}=x^{2}-x+1-\\dfrac{1}{1+x}$。',
      '也可先换元 $t=1+x$ 把区间化为 $[1,2]$，再展开计算。',
    ],
    solution: [
      '取 $u=\\ln(1+x)$，$dv=x^{2}dx$，则 $du=\\dfrac{dx}{1+x}$，$v=\\dfrac{x^{3}}{3}$，故 $\\displaystyle\\int_0^1x^{2}\\ln(1+x)\\,dx=\\left[\\dfrac{x^{3}}{3}\\ln(1+x)\\right]_0^1-\\dfrac13\\int_0^1\\dfrac{x^{3}}{1+x}\\,dx$。',
      '第一项 $=\\dfrac{\\ln2}{3}$。对第二项作多项式除法：$\\dfrac{x^{3}}{1+x}=x^{2}-x+1-\\dfrac{1}{1+x}$。',
      '$\\displaystyle\\int_0^1\\left(x^{2}-x+1-\\dfrac{1}{1+x}\\right)dx=\\dfrac13-\\dfrac12+1-\\ln2=\\dfrac56-\\ln2$。',
      '故原式 $=\\dfrac{\\ln2}{3}-\\dfrac13\\left(\\dfrac56-\\ln2\\right)=\\dfrac{2\\ln2}{3}-\\dfrac{5}{18}$。',
      '数值检验：$\\dfrac{2\\ln2}{3}-\\dfrac{5}{18}\\approx0.1843$，与数值积分结果一致。',
    ],
    analysis: [
      '分部积分把对数“消去”后得到有理函数，多项式除法是 $\\dfrac{P(x)}{1+x}$ 型积分的通法；若直接令 $t=1+x$，则化为 $\\int_1^2(t-1)^{2}\\ln t\\,dt$，计算量相同。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-3-5-y2',
    sectionId: 'pk-3-5',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设平面区域 $D$ 由曲线 $y=x^{2}$ 与 $y=2-x^{2}$ 围成。(1) 求 $D$ 绕 $x$ 轴旋转所得旋转体的体积 $V_x$；(2) 求 $D$ 绕 $y$ 轴旋转所得旋转体的体积 $V_y$。',
    hint: [
      '先求交点：由 $x^{2}=2-x^{2}$ 得 $x=\\pm1$，区域关于 $y$ 轴对称。',
      '绕 $x$ 轴用垫片法，外半径 $2-x^{2}$、内半径 $x^{2}$：$V_x=\\pi\\int_{-1}^{1}\\left[(2-x^{2})^{2}-x^{4}\\right]dx$。',
      '绕 $y$ 轴用柱壳法（只积右半区域，避免重复计数）：$V_y=2\\pi\\int_0^1x\\left[(2-x^{2})-x^{2}\\right]dx$。',
    ],
    solution: [
      '由 $x^{2}=2-x^{2}$ 得 $x=\\pm1$，$D=\\{(x,y)\\mid -1\\le x\\le1,\\ x^{2}\\le y\\le2-x^{2}\\}$，关于 $y$ 轴对称。',
      '（1）垫片法：$V_x=\\pi\\displaystyle\\int_{-1}^{1}\\left[(2-x^{2})^{2}-x^{4}\\right]dx=\\pi\\int_{-1}^{1}(4-4x^{2})\\,dx=\\pi\\left[4x-\\dfrac{4x^{3}}{3}\\right]_{-1}^{1}=\\dfrac{16\\pi}{3}$。',
      '（2）柱壳法：$V_y=2\\pi\\displaystyle\\int_0^1x(2-2x^{2})\\,dx=2\\pi\\left[x^{2}-\\dfrac{x^{4}}{2}\\right]_0^1=\\pi$。',
      '检验（2）：改用对 $y$ 的切片法。$0\\le y\\le1$ 时截面是半径 $\\sqrt y$ 的圆盘，$1\\le y\\le2$ 时截面是半径 $\\sqrt{2-y}$ 的圆盘，故 $V_y=\\pi\\int_0^1y\\,dy+\\pi\\int_1^2(2-y)\\,dy=\\dfrac{\\pi}{2}+\\dfrac{\\pi}{2}=\\pi$，与柱壳法一致。',
      '若把柱壳法写成 $2\\pi\\int_{-1}^{1}|x|(2-2x^{2})dx$，会把左右两半重复计算为 $2\\pi$，这是本题最常见的错误。',
    ],
    analysis: [
      '求旋转体体积要先选方法：绕 $x$ 轴且区域可写成 $\\varphi(x)\\le y\\le\\psi(x)$ 时垫片法最直接；绕 $y$ 轴且以 $x$ 为积分变量时柱壳法最直接。对称区域用柱壳法只积 $x\\ge0$ 的一半，否则体积会翻倍。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 4 章 微分中值定理与导数应用 ----------
  {
    id: 'q-pk-4-5-y1',
    sectionId: 'pk-4-5',
    difficulty: 'exam',
    kind: 'choice',
    stem: '设函数 $f(x)=x^{3}+ax^{2}+bx$ 在 $x=1$ 处取得极小值 $-2$，则 $(a,b)=$',
    options: ['$(0,-3)$', '$(-3,0)$', '$(1,-3)$', '$(0,3)$'],
    answer: 'A',
    answerLatex: '(a,b)=(0,-3)',
    analysis: [
      '必要条件：$f^{\\prime}(1)=3+2a+b=0$，又 $f(1)=1+a+b=-2$，即 $a+b=-3$。两式相减得 $a=0$，$b=-3$。',
      '验证充分性：此时 $f(x)=x^{3}-3x$，$f^{\\prime}(x)=3x^{2}-3=3(x-1)(x+1)$。在 $x=1$ 左侧附近 $f^{\\prime}<0$，右侧附近 $f^{\\prime}>0$，确为极小值点，且 $f(1)=-2$。',
      '其余三个选项都不能同时满足 $a+b=-3$（即 $f(1)=-2$）与 $2a+b=-3$（即 $f^{\\prime}(1)=0$）这两个必要条件，可直接排除。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-4-1-y2',
    sectionId: 'pk-4-1',
    difficulty: 'exam',
    kind: 'proof',
    stem: '设 $f(x)$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，且 $f(0)=0$，$f(1)=1$。证明：对任意实数 $\\lambda$，存在 $\\xi\\in(0,1)$，使 $f^{\\prime}(\\xi)-1=\\lambda\\left(\\xi-f(\\xi)\\right)$。',
    hint: [
      '把结论改写为 $\\left(f^{\\prime}(\\xi)-1\\right)+\\lambda\\left(f(\\xi)-\\xi\\right)=0$，它恰是某个乘积的导数在 $\\xi$ 处为零。',
      '构造 $g(x)=\\left(f(x)-x\\right)e^{\\lambda x}$，并验证 $g(0)=g(1)=0$。',
      '对 $g$ 用罗尔定理，注意 $e^{\\lambda x}>0$ 恒成立。',
    ],
    solution: [
      '令 $g(x)=\\left(f(x)-x\\right)e^{\\lambda x}$，$x\\in[0,1]$。由 $f$ 连续、在 $(0,1)$ 内可导知 $g$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导。',
      '$g(0)=\\left(f(0)-0\\right)e^{0}=0$，$g(1)=\\left(f(1)-1\\right)e^{\\lambda}=0$，故 $g(0)=g(1)$。',
      '由罗尔定理，存在 $\\xi\\in(0,1)$ 使 $g^{\\prime}(\\xi)=0$。而 $g^{\\prime}(x)=e^{\\lambda x}\\left[f^{\\prime}(x)-1+\\lambda\\left(f(x)-x\\right)\\right]$。',
      '因 $e^{\\lambda\\xi}>0$，故 $f^{\\prime}(\\xi)-1+\\lambda\\left(f(\\xi)-\\xi\\right)=0$，即 $f^{\\prime}(\\xi)-1=\\lambda\\left(\\xi-f(\\xi)\\right)$。',
      '检验：取 $f(x)=x^{2}$、$\\lambda=2$，方程化为 $2\\xi-1=2\\left(\\xi-\\xi^{2}\\right)$，即 $\\xi^{2}=\\dfrac12$，$\\xi=\\dfrac{\\sqrt2}{2}\\in(0,1)$，与结论相符。',
    ],
    analysis: [
      '把待证等式看成“某个函数乘以 $e^{\\lambda x}$ 后导数为零”是核心：凡是 $f^{\\prime}=\\lambda f+\\cdots$ 型结论，辅助函数都要配指数因子 $e^{\\lambda x}$；$f(0)=0$、$f(1)=1$ 保证 $g$ 两端点值为零，从而使罗尔定理可用。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 5 章 向量代数与空间解析几何 ----------
  {
    id: 'q-pk-5-3-y1',
    sectionId: 'pk-5-3',
    difficulty: 'exam',
    kind: 'choice',
    stem: '直线 $L_1:\\dfrac{x-1}{1}=\\dfrac{y}{2}=\\dfrac{z-1}{-1}$ 与 $L_2:\\dfrac{x}{2}=\\dfrac{y-1}{-1}=\\dfrac{z-2}{3}$ 的位置关系是',
    options: ['平行', '异面', '相交', '重合'],
    answer: 'B',
    answerLatex: '\\text{异面}',
    analysis: [
      '$L_1$ 过 $A(1,0,1)$、方向 $\\vec u=(1,2,-1)$；$L_2$ 过 $B(0,1,2)$、方向 $\\vec v=(2,-1,3)$。$\\vec u$ 与 $\\vec v$ 对应分量不成比例，两直线不平行，排除平行与重合。',
      '混合积 $\\left(\\overrightarrow{AB},\\vec u,\\vec v\\right)=\\begin{vmatrix}-1&1&1\\\\1&2&-1\\\\2&-1&3\\end{vmatrix}=-15\\ne0$，三向量不共面，故两直线不共面。',
      '共面且不平行才相交，此处混合积非零，故 $L_1$ 与 $L_2$ 异面。',
      '距离核对：$\\vec u\\times\\vec v=(5,-5,-5)$，$|\\vec u\\times\\vec v|=5\\sqrt3$，两直线距离 $d=\\dfrac{15}{5\\sqrt3}=\\sqrt3>0$，确实不相交。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-5-5-y2',
    sectionId: 'pk-5-5',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设空间曲线 $\\Gamma:\\ y=x^{2},\\ z=\\dfrac23x^{3}$（$x\\ge0$），$P\\left(1,1,\\dfrac23\\right)$ 为 $\\Gamma$ 上一点。(1) 求 $\\Gamma$ 在 $P$ 处的切线方程；(2) 求 $\\Gamma$ 从原点 $O$ 到 $P$ 的弧长 $s$；(3) 求 $\\Gamma$ 在 $P$ 处的曲率 $\\kappa$。',
    hint: [
      '把 $x$ 看作参数：$\\vec r(x)=\\left(x,\\ x^{2},\\ \\dfrac23x^{3}\\right)$，切向量 $\\vec r^{\\prime}(x)=(1,2x,2x^{2})$。',
      '弧长 $s=\\int_0^1\\left|\\vec r^{\\prime}(x)\\right|dx$，注意 $1+4x^{2}+4x^{4}=(1+2x^{2})^{2}$ 是完全平方。',
      '曲率 $\\kappa=\\dfrac{\\left|\\vec r^{\\prime}\\times\\vec r^{\\prime\\prime}\\right|}{\\left|\\vec r^{\\prime}\\right|^{3}}$，在 $x=1$ 处计算。',
    ],
    solution: [
      '取参数 $x$：$\\vec r(x)=\\left(x,x^{2},\\dfrac23x^{3}\\right)$，$\\vec r^{\\prime}(x)=(1,2x,2x^{2})$，在 $P$ 处 $\\vec r^{\\prime}(1)=(1,2,2)$。',
      '（1）切线过 $P\\left(1,1,\\dfrac23\\right)$、方向为 $(1,2,2)$，故切线方程为 $\\dfrac{x-1}{1}=\\dfrac{y-1}{2}=\\dfrac{z-\\frac23}{2}$。',
      '（2）$\\left|\\vec r^{\\prime}(x)\\right|=\\sqrt{1+4x^{2}+4x^{4}}=1+2x^{2}$，故 $s=\\displaystyle\\int_0^1(1+2x^{2})\\,dx=1+\\dfrac23=\\dfrac53$。',
      '（3）$\\vec r^{\\prime\\prime}(x)=(0,2,4x)$，在 $x=1$ 处 $\\vec r^{\\prime}\\times\\vec r^{\\prime\\prime}=(1,2,2)\\times(0,2,4)=(4,-4,2)$，模为 $\\sqrt{16+16+4}=6$。',
      '故 $\\kappa=\\dfrac{6}{3^{3}}=\\dfrac{6}{27}=\\dfrac29$。',
    ],
    analysis: [
      '空间曲线的切线、弧长、曲率都归结为对参数求导：弧长要先化简 $\\left|\\vec r^{\\prime}\\right|$（本题被开方式恰为完全平方），曲率则用叉积公式 $\\kappa=\\dfrac{\\left|\\vec r^{\\prime}\\times\\vec r^{\\prime\\prime}\\right|}{\\left|\\vec r^{\\prime}\\right|^{3}}$。若把曲线方程直接代入曲率公式而不重设参数，极易在 $z$ 分量上漏掉因子。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 6 章 多元函数微分学 ----------
  {
    id: 'q-pk-6-8-y1',
    sectionId: 'pk-6-8',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设 $z=z(x,y)$ 由方程 $F(x+z,\\ y+z)=0$ 确定，其中 $F(u,v)$ 具有二阶连续偏导数，且 $F_u+F_v\\ne0$。(1) 求 $\\dfrac{\\partial z}{\\partial x}$、$\\dfrac{\\partial z}{\\partial y}$，并证明 $\\dfrac{\\partial z}{\\partial x}+\\dfrac{\\partial z}{\\partial y}=-1$；(2) 取 $F(u,v)=u^{2}+v^{2}-1$ 验证 (1) 的结论。',
    hint: [
      '令 $u=x+z$，$v=y+z$，对 $x$ 求偏导时 $y$ 固定，$z$ 是 $x,y$ 的函数。',
      '方程两边对 $x$ 求偏导得 $F_u\\left(1+z_x\\right)+F_vz_x=0$，解出 $z_x$；同理解出 $z_y$。',
      '验证时可直接对 $(x+z)^{2}+(y+z)^{2}=1$ 两边求偏导，再看两式之和。',
    ],
    solution: [
      '令 $u=x+z$，$v=y+z$。方程两边对 $x$ 求偏导（$y$ 固定）：$F_u\\left(1+\\dfrac{\\partial z}{\\partial x}\\right)+F_v\\dfrac{\\partial z}{\\partial x}=0$，故 $\\dfrac{\\partial z}{\\partial x}=-\\dfrac{F_u}{F_u+F_v}$。',
      '同理，两边对 $y$ 求偏导：$F_u\\dfrac{\\partial z}{\\partial y}+F_v\\left(1+\\dfrac{\\partial z}{\\partial y}\\right)=0$，得 $\\dfrac{\\partial z}{\\partial y}=-\\dfrac{F_v}{F_u+F_v}$。',
      '于是 $\\dfrac{\\partial z}{\\partial x}+\\dfrac{\\partial z}{\\partial y}=-\\dfrac{F_u+F_v}{F_u+F_v}=-1$，结论与 $F$ 的具体形式无关。',
      '（2）$F(u,v)=u^{2}+v^{2}-1$ 时 $F_u=2u$，$F_v=2v$，故 $\\dfrac{\\partial z}{\\partial x}=-\\dfrac{x+z}{x+y+2z}$，$\\dfrac{\\partial z}{\\partial y}=-\\dfrac{y+z}{x+y+2z}$，两者之和为 $-\\dfrac{x+y+2z}{x+y+2z}=-1$。',
      '直接求导核对：由 $(x+z)^{2}+(y+z)^{2}=1$ 得 $2(x+z)\\left(1+z_x\\right)+2(y+z)z_x=0$，即 $z_x=-\\dfrac{x+z}{x+y+2z}$，与公式一致（在 $x+y+2z\\ne0$ 的点处）。',
    ],
    analysis: [
      '隐函数求偏导的关键是始终把 $z$ 看成 $x,y$ 的函数：$1+z_x$ 中的 $1$ 来自 $u=x+z$ 对 $x$ 的偏导，漏掉它就会得到 $z_x=-F_u/F_v$ 的错误结果。结论 $z_x+z_y=-1$ 说明只要 $F$ 的形式使 $u,v$ 关于 $x,y$ 的偏导“对称”，该恒等式就成立。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-6-7-y2',
    sectionId: 'pk-6-7',
    difficulty: 'exam',
    kind: 'proof',
    stem: '设 $f(x,y)$ 在 $\\mathbb{R}^{2}$ 上可微，且对一切 $(x,y)$ 有 $\\dfrac{\\partial f}{\\partial x}=\\dfrac{\\partial f}{\\partial y}$。证明：存在一元可微函数 $g$，使 $f(x,y)=g(x+y)$。',
    hint: [
      '作变量代换 $u=x+y$，$v=x-y$，令 $F(u,v)=f\\left(\\dfrac{u+v}{2},\\dfrac{u-v}{2}\\right)$，只需证 $\\dfrac{\\partial F}{\\partial v}\\equiv0$。',
      '用链式法则计算 $F_v$，再代入条件 $f_x=f_y$。',
      '$F_v\\equiv0$ 表示固定 $u$ 时 $F$ 关于 $v$ 为常数，用一元函数的拉格朗日中值定理严格说明。',
    ],
    solution: [
      '令 $u=x+y$，$v=x-y$，则 $x=\\dfrac{u+v}{2}$，$y=\\dfrac{u-v}{2}$。定义 $F(u,v)=f\\left(\\dfrac{u+v}{2},\\dfrac{u-v}{2}\\right)$，则 $F$ 在 $\\mathbb{R}^{2}$ 上可微，且 $f(x,y)=F(x+y,\\ x-y)$。',
      '由链式法则：$\\dfrac{\\partial F}{\\partial v}=f_x\\cdot\\dfrac12+f_y\\cdot\\left(-\\dfrac12\\right)=\\dfrac12\\left(f_x-f_y\\right)=0$。',
      '固定 $u$，令 $\\varphi(v)=F(u,v)$，则 $\\varphi$ 可微且 $\\varphi^{\\prime}(v)=0$。对任意 $v_1<v_2$，由拉格朗日中值定理，$\\varphi(v_2)-\\varphi(v_1)=\\varphi^{\\prime}(\\eta)(v_2-v_1)=0$，故 $\\varphi$ 为常数。',
      '这说明 $F(u,v)$ 与 $v$ 无关。记 $g(u)=F(u,0)$，则 $g$ 可微，且 $f(x,y)=F(x+y,\\ x-y)=g(x+y)$。',
      '检验：取 $f(x,y)=e^{x+y}$，则 $f_x=f_y=e^{x+y}$ 满足条件，此时 $g(u)=e^{u}$，确有 $f(x,y)=g(x+y)$。',
    ],
    analysis: [
      '本题把“两个偏导相等”转化为“沿方向 $(1,-1)$ 的方向导数为零”，即函数在每条平行于 $(1,-1)$ 的直线上为常数，从而只依赖 $x+y$。这一“沿直线积分”的思路可推广：若 $f_x=f_y=f_z$，则 $f$ 只依赖 $x+y+z$。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 7 章 重积分 ----------
  {
    id: 'q-pk-7-2-y1',
    sectionId: 'pk-7-2',
    difficulty: 'exam',
    kind: 'choice',
    stem: '设 $D=\\{(x,y)\\mid x^{2}+y^{2}\\le2x\\}$，则 $\\displaystyle\\iint_D\\sqrt{x^{2}+y^{2}}\\,d\\sigma=$',
    options: ['$\\pi$', '$\\dfrac{16}{9}$', '$\\dfrac43$', '$\\dfrac{32}{9}$'],
    answer: 'D',
    answerLatex: '\\dfrac{32}{9}',
    analysis: [
      '$D$ 是圆 $(x-1)^{2}+y^{2}\\le1$，极坐标下 $r\\le2\\cos\\theta$，$-\\dfrac{\\pi}{2}\\le\\theta\\le\\dfrac{\\pi}{2}$。',
      '$\\displaystyle\\iint_D\\sqrt{x^{2}+y^{2}}\\,d\\sigma=\\int_{-\\pi/2}^{\\pi/2}\\!d\\theta\\int_0^{2\\cos\\theta}r\\cdot r\\,dr=\\dfrac83\\int_{-\\pi/2}^{\\pi/2}\\cos^{3}\\theta\\,d\\theta$。',
      '由 $\\displaystyle\\int_{-\\pi/2}^{\\pi/2}\\cos^{3}\\theta\\,d\\theta=\\dfrac43$，得原式 $=\\dfrac83\\cdot\\dfrac43=\\dfrac{32}{9}$。',
      '辨析：体积元中的 $r$（雅可比因子）与被积函数中的 $r$ 各出现一次。若漏掉被积函数的因子 $r$，只得到区域面积 $\\pi$；若把 $\\cos^{3}\\theta$ 在 $\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]$ 上的积分误算为 $\\dfrac23$，会得到 $\\dfrac{16}{9}$。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-7-4-y2',
    sectionId: 'pk-7-4',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设 $\\Omega$ 是由旋转抛物面 $z=x^{2}+y^{2}$ 与平面 $z=4$ 所围成的立体（密度均匀）。(1) 求 $\\Omega$ 的体积 $V$；(2) 求 $\\Omega$ 的质心坐标；(3) 求 $\\Omega$ 绕 $z$ 轴的转动惯量 $I_z$。',
    hint: [
      '用柱坐标：$0\\le\\theta\\le2\\pi$，$0\\le r\\le2$，$r^{2}\\le z\\le4$，$dV=r\\,dz\\,dr\\,d\\theta$。',
      '由对称性，质心的 $x,y$ 坐标为零，只需算 $\\overline z=\\dfrac1V\\iiint_{\\Omega}z\\,dV$。',
      '$I_z=\\iiint_{\\Omega}(x^{2}+y^{2})\\,dV$，柱坐标下 $x^{2}+y^{2}=r^{2}$。',
    ],
    solution: [
      '$\\Omega:\\ 0\\le\\theta\\le2\\pi,\\ 0\\le r\\le2,\\ r^{2}\\le z\\le4$。',
      '（1）$V=\\displaystyle\\int_0^{2\\pi}\\!d\\theta\\int_0^2r(4-r^{2})\\,dr=2\\pi\\left[2r^{2}-\\dfrac{r^{4}}{4}\\right]_0^2=2\\pi(8-4)=8\\pi$。',
      '（2）$\\displaystyle\\iiint_{\\Omega}z\\,dV=\\int_0^{2\\pi}\\!d\\theta\\int_0^2r\\cdot\\dfrac{16-r^{4}}{2}\\,dr=\\pi\\int_0^2(16r-r^{5})\\,dr=\\pi\\left(32-\\dfrac{32}{3}\\right)=\\dfrac{64\\pi}{3}$，故 $\\overline z=\\dfrac{64\\pi/3}{8\\pi}=\\dfrac83$。',
      '$\\Omega$ 关于 $xz$ 平面、$yz$ 平面均对称，故 $\\overline x=\\overline y=0$，质心为 $\\left(0,0,\\dfrac83\\right)$。',
      '（3）$I_z=\\displaystyle\\int_0^{2\\pi}\\!d\\theta\\int_0^2r^{2}\\cdot r(4-r^{2})\\,dr=2\\pi\\int_0^2(4r^{3}-r^{5})\\,dr=2\\pi\\left(16-\\dfrac{32}{3}\\right)=\\dfrac{32\\pi}{3}$。',
      '检验：$\\overline z=\\dfrac83>2$，质心偏向上方，符合抛物面体上粗下细的形状；$I_z/V=\\dfrac43$ 小于同半径圆柱的 $\\dfrac{R^{2}}{2}=2$，也符合“质量向轴集中”的直观。',
    ],
    analysis: [
      '柱坐标下先对 $z$ 积分可把三重积分降为关于 $r$ 的一元积分；对称性直接给出 $\\overline x=\\overline y=0$，避免三次积分。转动惯量的被积函数 $x^{2}+y^{2}=r^{2}$ 还要再乘体积元中的 $r$，切勿漏乘。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 8 章 曲线积分、曲面积分与场论 ----------
  {
    id: 'q-pk-8-6-y1',
    sectionId: 'pk-8-6',
    difficulty: 'exam',
    kind: 'choice',
    stem: '设 $\\Sigma$ 为单位球面 $x^{2}+y^{2}+z^{2}=1$ 的外侧，则 $\\displaystyle\\oiint_{\\Sigma}x^{3}\\,dy\\,dz+y^{3}\\,dz\\,dx+z^{3}\\,dx\\,dy$ 等于',
    options: ['$\\dfrac{4\\pi}{5}$', '$\\dfrac{12\\pi}{5}$', '$4\\pi$', '$\\dfrac{8\\pi}{5}$'],
    answer: 'B',
    answerLatex: '\\dfrac{12\\pi}{5}',
    analysis: [
      '这是第二型曲面积分（通量），$P=x^{3}$，$Q=y^{3}$，$R=z^{3}$；$\\Sigma$ 是封闭曲面且取外侧，可用高斯公式化为三重积分。',
      '$\\operatorname{div}(P,Q,R)=3x^{2}+3y^{2}+3z^{2}=3r^{2}$，故原式 $=\\displaystyle\\iiint_{\\Omega}3\\left(x^{2}+y^{2}+z^{2}\\right)dV$，其中 $\\Omega$ 为单位球。',
      '用球坐标（或“球壳”分解）：$\\displaystyle\\iiint_{\\Omega}3r^{2}\\,dV=3\\int_0^1r^{2}\\cdot4\\pi r^{2}\\,dr=12\\pi\\cdot\\dfrac15=\\dfrac{12\\pi}{5}$。',
      '辨析：若把 $x^{3}$ 误当作 $x$，散度为 $3$，会得到 $\\iiint_{\\Omega}3\\,dV=4\\pi$；高斯公式要求曲面封闭且取外侧，本题满足。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-8-1-y2',
    sectionId: 'pk-8-1',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设 $a>0$，$\\Gamma$ 为球面 $x^{2}+y^{2}+z^{2}=a^{2}$ 与平面 $x+y+z=0$ 的交线。(1) 求 $\\displaystyle\\oint_{\\Gamma}\\left(x^{2}+2y^{2}+3z^{2}\\right)ds$；(2) 求 $\\displaystyle\\oint_{\\Gamma}(x+y+z)^{2}\\,ds$。',
    hint: [
      '$\\Gamma$ 是过球心、半径为 $a$ 的大圆，其周长为 $2\\pi a$。',
      '由 $\\Gamma$ 关于 $x,y,z$ 的轮换对称性，$\\oint_{\\Gamma}x^{2}ds=\\oint_{\\Gamma}y^{2}ds=\\oint_{\\Gamma}z^{2}ds$，而三者之和为 $\\oint_{\\Gamma}a^{2}ds$。',
      '(2) 在 $\\Gamma$ 上 $x+y+z=0$ 恒成立，被积函数恒为零。',
    ],
    solution: [
      '$\\Gamma$ 是平面 $x+y+z=0$ 过球心截出的圆，圆心为原点、半径为 $a$，故 $\\oint_{\\Gamma}ds=2\\pi a$。',
      '由轮换对称性，$\\displaystyle\\oint_{\\Gamma}x^{2}\\,ds=\\oint_{\\Gamma}y^{2}\\,ds=\\oint_{\\Gamma}z^{2}\\,ds$；又 $x^{2}+y^{2}+z^{2}=a^{2}$ 在 $\\Gamma$ 上成立，故 $3\\oint_{\\Gamma}x^{2}\\,ds=\\oint_{\\Gamma}a^{2}\\,ds=2\\pi a^{3}$，即 $\\oint_{\\Gamma}x^{2}\\,ds=\\dfrac{2\\pi a^{3}}{3}$。',
      '（1）$\\displaystyle\\oint_{\\Gamma}\\left(x^{2}+2y^{2}+3z^{2}\\right)ds=(1+2+3)\\cdot\\dfrac{2\\pi a^{3}}{3}=4\\pi a^{3}$。',
      '（2）在 $\\Gamma$ 上恒有 $x+y+z=0$，故 $(x+y+z)^{2}=0$，积分等于 $0$。',
      '辨析：若把 (2) 展开成 $\\oint\\left(x^{2}+y^{2}+z^{2}\\right)ds+2\\oint(xy+yz+zx)\\,ds$，第一项为 $2\\pi a^{3}$，故三项交叉积分之和必为 $-\\pi a^{3}$（轮换对称下每项都是 $-\\dfrac{\\pi a^{3}}{3}$，并不为零）；先把曲线方程代入被积函数才最简洁。',
    ],
    analysis: [
      '第一型曲线积分与方向无关，可直接用对称性整体赋值；“在曲线上先化简被积函数”是核心原则。$\\Gamma$ 的周长 $2\\pi a$ 来自大圆半径 $a$，不要误除以 $\\sqrt3$。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 9 章 常微分方程 ----------
  {
    id: 'q-pk-9-2-y1',
    sectionId: 'pk-9-2',
    difficulty: 'exam',
    kind: 'blank',
    stem: '微分方程 $xy^{\\prime}+2y=x^{2}$ 满足 $y(1)=1$ 的特解记为 $y=y(x)$，则 $y(2)=$____',
    answer: '19/16',
    answerLatex: '\\dfrac{19}{16}',
    analysis: [
      '化为标准形 $y^{\\prime}+\\dfrac2xy=x$，积分因子 $\\mu(x)=e^{\\int\\frac2xdx}=x^{2}$。',
      '于是 $\\left(x^{2}y\\right)^{\\prime}=x^{3}$，积分得 $x^{2}y=\\dfrac{x^{4}}{4}+C$；由 $y(1)=1$ 得 $C=\\dfrac34$。',
      '故 $y=\\dfrac{x^{2}}{4}+\\dfrac{3}{4x^{2}}$，$y(2)=1+\\dfrac{3}{16}=\\dfrac{19}{16}$。',
      '检验：$xy^{\\prime}+2y=\\left(\\dfrac{x^{2}}{2}-\\dfrac{3}{2x^{2}}\\right)+\\left(\\dfrac{x^{2}}{2}+\\dfrac{3}{2x^{2}}\\right)=x^{2}$，且 $y(1)=1$，正确。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-9-6-y2',
    sectionId: 'pk-9-6',
    difficulty: 'exam',
    kind: 'solution',
    stem: '求欧拉方程 $x^{2}y^{\\prime\\prime}-xy^{\\prime}+y=x$（$x>0$）满足 $y(1)=0$，$y^{\\prime}(1)=1$ 的特解。',
    hint: [
      '令 $x=e^{t}$（即 $t=\\ln x$），则 $xy^{\\prime}=\\dfrac{dy}{dt}$，$x^{2}y^{\\prime\\prime}=\\dfrac{d^{2}y}{dt^{2}}-\\dfrac{dy}{dt}$。',
      '方程化为 $\\dfrac{d^{2}y}{dt^{2}}-2\\dfrac{dy}{dt}+y=e^{t}$，特征方程有重根 $r=1$。',
      '右端 $e^{t}$ 与二重特征根共振，特解应设为 $y_p=\\dfrac{t^{2}}{2}e^{t}$。',
    ],
    solution: [
      '令 $x=e^{t}$，$t=\\ln x$，则 $x^{2}y^{\\prime\\prime}-xy^{\\prime}+y=\\dfrac{d^{2}y}{dt^{2}}-2\\dfrac{dy}{dt}+y$，方程化为 $y_{tt}-2y_t+y=e^{t}$。',
      '齐次方程特征方程 $r^{2}-2r+1=(r-1)^{2}=0$，$r=1$ 为二重根，故 $y_h=(C_1+C_2t)e^{t}$。',
      '因 $r=1$ 是二重特征根，设 $y_p=At^{2}e^{t}$，代入得 $(D-1)^{2}\\left(At^{2}e^{t}\\right)=2Ae^{t}=e^{t}$，故 $A=\\dfrac12$，通解为 $y=\\left(C_1+C_2t+\\dfrac{t^{2}}{2}\\right)e^{t}$。',
      '回代 $t=\\ln x$：$y=x\\left(C_1+C_2\\ln x+\\dfrac{\\ln^{2}x}{2}\\right)$。',
      '由 $y(1)=C_1=0$；又 $y^{\\prime}=C_2\\ln x+\\dfrac{\\ln^{2}x}{2}+C_2+\\ln x$，故 $y^{\\prime}(1)=C_2=1$。所求特解为 $y=x\\left(\\ln x+\\dfrac{\\ln^{2}x}{2}\\right)$，$x>0$。',
      '检验：此时 $y^{\\prime}=\\dfrac{\\ln^{2}x}{2}+2\\ln x+1$，$y^{\\prime\\prime}=\\dfrac{\\ln x+2}{x}$，代入得 $x^{2}y^{\\prime\\prime}-xy^{\\prime}+y=x\\left(\\ln x+2-\\dfrac{\\ln^{2}x}{2}-2\\ln x-1+\\ln x+\\dfrac{\\ln^{2}x}{2}\\right)=x$，且 $y(1)=0$、$y^{\\prime}(1)=1$。',
    ],
    analysis: [
      '欧拉方程通过 $x=e^{t}$ 化为常系数线性方程，本质是“变系数化为常系数”的换元；右端 $e^{t}$ 与二重根 $r=1$ 共振，特解要乘 $t^{2}$，这是本题最易错处。用 $x=1$ 处的初值定常数，比先定 $C_1,C_2$ 再回代替换更稳妥。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 10 章 级数 ----------
  {
    id: 'q-pk-10-2-y1',
    sectionId: 'pk-10-2',
    difficulty: 'exam',
    kind: 'choice',
    stem: '设 $\\sum\\limits_{n=1}^{\\infty}a_n$ 为正项级数，则下列命题中正确的是',
    options: [
      '若 $\\sum\\limits_{n=1}^{\\infty}a_n$ 收敛，则 $\\sum\\limits_{n=1}^{\\infty}a_n^{2}$ 收敛',
      '若 $\\sum\\limits_{n=1}^{\\infty}a_n$ 收敛，则 $\\sum\\limits_{n=1}^{\\infty}(-1)^{n}a_n$ 条件收敛',
      '若 $\\sum\\limits_{n=1}^{\\infty}a_n$ 发散，则 $\\sum\\limits_{n=1}^{\\infty}a_n^{2}$ 发散',
      '若 $\\sum\\limits_{n=1}^{\\infty}a_n$ 收敛，则 $\\sum\\limits_{n=1}^{\\infty}\\sqrt{a_n}$ 收敛',
    ],
    answer: 'A',
    answerLatex: '\\text{A}',
    analysis: [
      'A 正确：$\\sum a_n$ 收敛推出 $a_n\\to0$，故 $n$ 充分大时 $0\\le a_n<1$，从而 $a_n^{2}<a_n$，由比较判别法知 $\\sum a_n^{2}$ 收敛。',
      'B 错：取 $a_n=\\dfrac{1}{n^{2}}$，则 $\\sum(-1)^{n}a_n$ 绝对收敛，不是条件收敛。',
      'C 错：取 $a_n=\\dfrac1n$，$\\sum\\dfrac1n$ 发散，而 $\\sum\\dfrac1{n^{2}}$ 收敛。',
      'D 错：取 $a_n=\\dfrac{1}{n^{2}}$，则 $\\sum\\sqrt{a_n}=\\sum\\dfrac1n$ 发散。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-10-6-y2',
    sectionId: 'pk-10-6',
    difficulty: 'exam',
    kind: 'solution',
    stem: '已知 $\\arctan x=\\displaystyle\\int_0^x\\dfrac{dt}{1+t^{2}}$。(1) 将 $\\arctan x$ 展开为 $x$ 的幂级数，并指出展开式成立的区间；(2) 求 $f(x)=\\arctan x$ 在 $x=0$ 处的 $2025$ 阶导数 $f^{(2025)}(0)$；(3) 利用展开式求 $\\displaystyle\\sum_{n=0}^{\\infty}\\dfrac{(-1)^{n}}{2n+1}$。',
    hint: [
      '$\\dfrac{1}{1+t^{2}}=\\sum\\limits_{n=0}^{\\infty}(-1)^{n}t^{2n}$（$|t|<1$），在 $[0,x]$ 上逐项积分。',
      '展开式中 $x^{2025}$ 的系数等于 $\\dfrac{f^{(2025)}(0)}{2025!}$。',
      '在 $x=1$ 处用莱布尼茨判别法说明级数收敛，再由和函数连续性取极限。',
    ],
    solution: [
      '当 $|t|<1$ 时 $\\dfrac{1}{1+t^{2}}=\\sum\\limits_{n=0}^{\\infty}(-1)^{n}t^{2n}$，逐项积分得 $\\arctan x=\\sum\\limits_{n=0}^{\\infty}\\dfrac{(-1)^{n}}{2n+1}x^{2n+1}$（$|x|<1$）。',
      '端点：$x=\\pm1$ 时级数为 $\\pm\\sum\\limits_{n=0}^{\\infty}\\dfrac{(-1)^{n}}{2n+1}$，通项单调递减趋于零，由莱布尼茨判别法收敛；又 $\\arctan x$ 在 $\\pm1$ 处连续，故展开式成立的区间为 $[-1,1]$。',
      '（2）$x^{2025}$ 对应 $2n+1=2025$，即 $n=1012$，其系数为 $\\dfrac{(-1)^{1012}}{2025}=\\dfrac{1}{2025}$。',
      '由 $\\dfrac{f^{(2025)}(0)}{2025!}=\\dfrac{1}{2025}$ 得 $f^{(2025)}(0)=\\dfrac{2025!}{2025}=2024!$。',
      '（3）令 $x=1$：$\\dfrac{\\pi}{4}=\\sum\\limits_{n=0}^{\\infty}\\dfrac{(-1)^{n}}{2n+1}=1-\\dfrac13+\\dfrac15-\\cdots$，这正是莱布尼茨公式。',
    ],
    analysis: [
      '先展成幂级数再读系数，是求一点处高阶导数之值的标准手段——直接求 $2025$ 阶导数不现实。端点处的收敛性必须单独讨论：几何级数在 $t=\\pm1$ 处发散，但积分后的级数在 $x=\\pm1$ 收敛，靠的是和函数连续性（阿贝尔定理）。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 11 章 广义积分与含参变量积分 ----------
  {
    id: 'q-pk-11-1-y1',
    sectionId: 'pk-11-1',
    difficulty: 'exam',
    kind: 'blank',
    stem: '广义积分 $\\displaystyle\\int_1^{+\\infty}\\dfrac{\\ln x}{x^{2}}\\,dx=$____',
    answer: '1',
    answerLatex: '1',
    analysis: [
      '分部积分：取 $u=\\ln x$，$dv=x^{-2}dx$，$v=-\\dfrac1x$，则 $\\displaystyle\\int_1^A\\dfrac{\\ln x}{x^{2}}dx=\\left[-\\dfrac{\\ln x}{x}\\right]_1^A+\\int_1^A\\dfrac{dx}{x^{2}}$。',
      '$\\left[-\\dfrac{\\ln x}{x}\\right]_1^A=-\\dfrac{\\ln A}{A}\\to0$（$A\\to+\\infty$），而 $\\displaystyle\\int_1^A\\dfrac{dx}{x^{2}}=1-\\dfrac1A\\to1$。',
      '故原积分收敛且等于 $1$。量级判断：$\\dfrac{\\ln x}{x^{2}}=o\\left(x^{-3/2}\\right)$（$x\\to+\\infty$），与收敛的 $\\displaystyle\\int_1^{+\\infty}x^{-3/2}dx$ 比较也可知收敛。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-11-3-y2',
    sectionId: 'pk-11-3',
    difficulty: 'exam',
    kind: 'solution',
    stem: '已知 $\\displaystyle\\int_0^{+\\infty}e^{-x^{2}}dx=\\dfrac{\\sqrt\\pi}{2}$。设 $F(t)=\\displaystyle\\int_0^{+\\infty}e^{-x^{2}}\\cos(2tx)\\,dx$。(1) 证明 $F$ 在 $\\mathbb{R}$ 上可导，并求 $F^{\\prime}(t)$；(2) 求 $F(t)$ 的表达式，并计算 $\\displaystyle\\int_0^{+\\infty}e^{-x^{2}}\\cos x\\,dx$。',
    hint: [
      '对任意 $t$，$\\left|e^{-x^{2}}\\cos(2tx)\\right|\\le e^{-x^{2}}$，且 $\\left|\\dfrac{\\partial}{\\partial t}\\left[e^{-x^{2}}\\cos(2tx)\\right]\\right|\\le2xe^{-x^{2}}$，后者在 $(0,+\\infty)$ 上可积。',
      '得 $F^{\\prime}(t)=-2\\displaystyle\\int_0^{+\\infty}xe^{-x^{2}}\\sin(2tx)\\,dx$，再分部积分一次，把它与 $F(t)$ 联系起来。',
      '解微分方程 $F^{\\prime}=-2tF$，用 $F(0)=\\dfrac{\\sqrt\\pi}{2}$ 定常数。',
    ],
    solution: [
      '对每个 $t$，$\\left|e^{-x^{2}}\\cos(2tx)\\right|\\le e^{-x^{2}}$ 保证 $F(t)$ 收敛；又 $\\left|\\dfrac{\\partial}{\\partial t}\\left(e^{-x^{2}}\\cos2tx\\right)\\right|=2xe^{-x^{2}}\\left|\\sin2tx\\right|\\le2xe^{-x^{2}}$，而 $\\displaystyle\\int_0^{+\\infty}2xe^{-x^{2}}dx=1$ 收敛，故可在积分号下求导：$F^{\\prime}(t)=-2\\displaystyle\\int_0^{+\\infty}xe^{-x^{2}}\\sin(2tx)\\,dx$。',
      '分部积分：$\\displaystyle\\int_0^{+\\infty}xe^{-x^{2}}\\sin(2tx)\\,dx=\\left[-\\dfrac12e^{-x^{2}}\\sin(2tx)\\right]_0^{+\\infty}+t\\int_0^{+\\infty}e^{-x^{2}}\\cos(2tx)\\,dx=tF(t)$。',
      '故 $F^{\\prime}(t)=-2tF(t)$，即 $\\left(e^{t^{2}}F(t)\\right)^{\\prime}=0$，故 $e^{t^{2}}F(t)\\equiv C$，即 $F(t)=Ce^{-t^{2}}$。',
      '由 $F(0)=\\dfrac{\\sqrt\\pi}{2}$ 得 $C=\\dfrac{\\sqrt\\pi}{2}$，故 $F(t)=\\dfrac{\\sqrt\\pi}{2}e^{-t^{2}}$，$t\\in\\mathbb{R}$。',
      '（2）取 $2t=1$，即 $t=\\dfrac12$：$\\displaystyle\\int_0^{+\\infty}e^{-x^{2}}\\cos x\\,dx=F\\left(\\dfrac12\\right)=\\dfrac{\\sqrt\\pi}{2}e^{-1/4}\\approx0.6902$，与直接数值积分一致。',
    ],
    analysis: [
      '在积分号下求导的关键是找到与 $t$ 无关的控制函数 $2xe^{-x^{2}}$；一次分部积分把因子 $x$ 消去并产生 $F(t)$ 自身，从而得到可分离变量的微分方程。$F(0)$ 是高斯积分，本题作为已知条件给出，避免循环论证。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 12 章 傅里叶级数 ----------
  {
    id: 'q-pk-12-2-y1',
    sectionId: 'pk-12-2',
    difficulty: 'exam',
    kind: 'choice',
    stem: '设 $f(x)$ 是以 $2\\pi$ 为周期的函数，在 $[-\\pi,\\pi)$ 上 $f(x)=x$。若 $f$ 的傅里叶级数为 $\\dfrac{a_0}{2}+\\sum\\limits_{n=1}^{\\infty}\\left(a_n\\cos nx+b_n\\sin nx\\right)$，则该级数在 $x=\\pi$ 处收敛于',
    options: ['$\\pi$', '$0$', '$\\dfrac{\\pi}{2}$', '$-\\pi$'],
    answer: 'B',
    answerLatex: '0',
    analysis: [
      '$x=\\pi$ 是周期延拓的跳跃间断点：$f(\\pi^-)=\\pi$，$f(\\pi^+)=f(-\\pi)=-\\pi$。',
      '由狄利克雷收敛定理，级数在 $x=\\pi$ 处收敛于 $\\dfrac{f(\\pi^-)+f(\\pi^+)}{2}=\\dfrac{\\pi-\\pi}{2}=0$。',
      '不能把 $f(\\pi)=\\pi$ 直接代入：周期延拓在端点处不连续，级数和是左右极限的平均值。',
      '验证：$f$ 为奇函数，$a_n=0$，$b_n=\\dfrac{2(-1)^{n+1}}{n}$，级数在 $x=\\pi$ 处的部分和为 $\\sum\\dfrac{2(-1)^{n+1}}{n}\\sin n\\pi=0$，与定理结论一致。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-12-3-y2',
    sectionId: 'pk-12-3',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设 $f(x)=x^{2}$（$-\\pi\\le x\\le\\pi$），$f$ 以 $2\\pi$ 为周期延拓。(1) 求 $f$ 的傅里叶系数 $a_0$、$a_n$、$b_n$；(2) 写出 $f$ 的傅里叶级数；(3) 利用帕塞瓦尔等式求 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{1}{n^{4}}$。',
    hint: [
      '$f$ 是偶函数，$b_n=0$，只算 $a_n$。',
      '$a_n=\\dfrac2\\pi\\int_0^{\\pi}x^{2}\\cos nx\\,dx$，分部积分两次，并利用 $\\cos n\\pi=(-1)^{n}$。',
      '帕塞瓦尔等式：$\\dfrac1\\pi\\int_{-\\pi}^{\\pi}f^{2}(x)\\,dx=\\dfrac{a_0^{2}}{2}+\\sum\\limits_{n=1}^{\\infty}\\left(a_n^{2}+b_n^{2}\\right)$。',
    ],
    solution: [
      '$f$ 为偶函数，$b_n=0$；$a_0=\\dfrac2\\pi\\displaystyle\\int_0^{\\pi}x^{2}dx=\\dfrac{2\\pi^{2}}{3}$。',
      '$a_n=\\dfrac2\\pi\\displaystyle\\int_0^{\\pi}x^{2}\\cos nx\\,dx=\\dfrac2\\pi\\left[\\dfrac{x^{2}\\sin nx}{n}+\\dfrac{2x\\cos nx}{n^{2}}-\\dfrac{2\\sin nx}{n^{3}}\\right]_0^{\\pi}=\\dfrac{4(-1)^{n}}{n^{2}}$（$n\\ge1$）。',
      '（2）由狄利克雷定理，$x^{2}=\\dfrac{\\pi^{2}}{3}+4\\sum\\limits_{n=1}^{\\infty}\\dfrac{(-1)^{n}}{n^{2}}\\cos nx$，$-\\pi\\le x\\le\\pi$（周期延拓连续，端点处等式也成立）。',
      '（3）帕塞瓦尔等式：$\\dfrac1\\pi\\displaystyle\\int_{-\\pi}^{\\pi}x^{4}dx=\\dfrac{a_0^{2}}{2}+\\sum\\limits_{n=1}^{\\infty}a_n^{2}$，即 $\\dfrac{2\\pi^{4}}{5}=\\dfrac12\\cdot\\dfrac{4\\pi^{4}}{9}+16\\sum\\limits_{n=1}^{\\infty}\\dfrac{1}{n^{4}}$。',
      '故 $16\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{1}{n^{4}}=\\dfrac{2\\pi^{4}}{5}-\\dfrac{2\\pi^{4}}{9}=\\dfrac{8\\pi^{4}}{45}$，即 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{1}{n^{4}}=\\dfrac{\\pi^{4}}{90}\\approx1.0823$。',
    ],
    analysis: [
      '帕塞瓦尔等式是“函数平方的积分等于系数平方和”的能量恒等式，用它求数项级数和时只需代入已知系数并解出目标级数。注意 $a_0$ 与 $a_n$ 的定义相差因子 $2$：$\\dfrac{a_0^{2}}{2}$ 的分母 $2$ 不可漏；$a_n$ 中的因子 $4$ 平方后是 $16$，这两处一步算错，结果都会面目全非。',
    ],
    source: '考研真题结构变式 · 原创',
  },
]
