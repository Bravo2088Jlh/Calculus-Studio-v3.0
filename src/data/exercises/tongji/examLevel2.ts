import type { Exercise } from '../types'

/**
 * 「同济版高等数学」课后练习 · 考研难度层（Phase B2，第二批）
 * 第 1–12 章每章 2 条，共 24 条，全部 difficulty: 'exam'。
 * 题型：choice 6 / blank 4 / solution 11 / proof 3；choice 答案 A、B 各 2 次，C、D 各 1 次。
 */
export const examLevel2: Exercise[] = [
  // ── 第 1 章 函数与极限 ─────────────────────────────────────────────
  {
    id: 'q-tj-1-7-y1',
    sectionId: 'tj-1-7',
    difficulty: 'exam',
    kind: 'choice',
    stem: '当 $x\\to 0$ 时，$f(x)=(1+x)^{1/x}-e$ 与 $g(x)=ax^{k}$（$a\\ne 0$）是同阶无穷小，则（　）',
    options: [
      '$a=e,\\ k=1$',
      '$a=-\\dfrac{e}{2},\\ k=1$',
      '$a=-\\dfrac{e}{2},\\ k=2$',
      '$a=-e,\\ k=1$',
    ],
    answer: 'B',
    analysis: [
      '对幂指函数取对数展开：$\\dfrac{\\ln(1+x)}{x}=1-\\dfrac{x}{2}+O(x^{2})$，故 $(1+x)^{1/x}=e\\exp\\left(-\\dfrac{x}{2}+O(x^{2})\\right)=e\\left(1-\\dfrac{x}{2}+O(x^{2})\\right)$。',
      '于是 $f(x)=-\\dfrac{e}{2}x+O(x^{2})$，即 $f(x)\\sim-\\dfrac{e}{2}x$。与 $f$ 同阶的幂函数为 $ax^{k}$，故 $a=-\\dfrac{e}{2}$，$k=1$，选 B。',
      '易错点：直接把 $\\lim\\limits_{x\\to0}\\dfrac{\\ln(1+x)}{x}=1$ 代入得 $e-e=0$，误判为高阶无穷小；必须把指数展开到 $x$ 的一次项才能得到主部系数。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-1-6-y2',
    sectionId: 'tj-1-6',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设 $x_{1}=\\sqrt{2}$，$x_{n+1}=\\sqrt{2+x_{n}}$（$n=1,2,\\cdots$）。(1) 证明数列 $\\{x_{n}\\}$ 单调递增且有上界 $2$；(2) 求 $\\lim\\limits_{n\\to\\infty}x_{n}$。',
    hint: [
      '先用数学归纳法证明 $0<x_{n}<2$ 对一切 $n$ 成立。',
      '比较 $x_{n+1}^{2}-x_{n}^{2}$ 的符号，判断单调性。',
      '单调有界准则保证极限存在后才能对递推式两边取极限，解方程时注意舍去负根。',
    ],
    solution: [
      '有界性（归纳法）：$x_{1}=\\sqrt{2}<2$。设 $x_{k}<2$，则 $x_{k+1}=\\sqrt{2+x_{k}}<\\sqrt{4}=2$，又显然 $x_{k+1}>0$，故 $0<x_{n}<2$ 对一切 $n$ 成立。',
      '单调性：由 $0<x_{n}<2$ 得 $x_{n+1}^{2}-x_{n}^{2}=(2+x_{n})-x_{n}^{2}=(2-x_{n})(1+x_{n})>0$，而 $x_{n+1},x_{n}>0$，故 $x_{n+1}>x_{n}$，数列单调递增。',
      '由单调有界准则，$\\lim\\limits_{n\\to\\infty}x_{n}=A$ 存在，且 $\\sqrt{2}\\le A\\le 2$。',
      '对 $x_{n+1}=\\sqrt{2+x_{n}}$ 两边取极限（$\\sqrt{\\ }$ 连续）：$A=\\sqrt{2+A}$，即 $A^{2}-A-2=0$，解得 $A=2$ 或 $A=-1$。因 $A\\ge\\sqrt{2}>0$，舍去 $A=-1$，故 $\\lim\\limits_{n\\to\\infty}x_{n}=2$。',
    ],
    analysis: [
      '关键是把"证明极限存在"与"求出极限值"分成两步：先用归纳法给出界、再用平方差说明单调，最后由单调有界准则保证极限存在，取极限才合法。',
      '易错点：未证明收敛就设 $A$ 并对递推式取极限（逻辑跳跃）；平方后解出两根而不按 $x_{n}>0$ 取舍，误得 $-1$。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 2 章 导数与微分 ─────────────────────────────────────────────
  {
    id: 'q-tj-2-3-y1',
    sectionId: 'tj-2-3',
    difficulty: 'exam',
    kind: 'blank',
    stem: '设 $y=x^{2}\\ln(1+x)$，则 $y^{(10)}(0)=$____',
    answer: '-453600',
    answerLatex: '-453600',
    analysis: [
      '用莱布尼茨公式：$y^{(10)}=\\sum\\limits_{k=0}^{10}\\binom{10}{k}(x^{2})^{(k)}\\left(\\ln(1+x)\\right)^{(10-k)}$，因 $(x^{2})^{(k)}=0\\ (k\\ge 3)$，只剩 $k=0,1,2$ 三项。',
      '$k=0,1$ 两项含因子 $x$ 或 $x^{2}$，在 $x=0$ 处为 $0$；只剩 $k=2$ 项：$y^{(10)}(0)=\\binom{10}{2}\\cdot 2\\cdot\\left.\\left(\\ln(1+x)\\right)^{(8)}\\right|_{x=0}$。',
      '$\\left(\\ln(1+x)\\right)^{(8)}=-\\dfrac{7!}{(1+x)^{8}}$，在 $x=0$ 处为 $-5040$，故 $y^{(10)}(0)=45\\cdot 2\\cdot(-5040)=-453600$。',
      '另法（幂级数）：$x^{2}\\ln(1+x)=\\sum\\limits_{n\\ge1}\\dfrac{(-1)^{n+1}}{n}x^{n+2}$，取 $x^{10}$ 项系数 $-\\dfrac{1}{8}$，乘 $10!$ 亦得 $-453600$。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-2-4-y2',
    sectionId: 'tj-2-4',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设 $y=y(x)$ 由方程 $e^{y}+xy=e$ 确定，且 $y(0)=1$。(1) 验证隐函数存在并求 $y\'(0)$；(2) 求 $y\'\'(0)$，并写出曲线在点 $(0,1)$ 处的切线方程。',
    hint: [
      '令 $F(x,y)=e^{y}+xy-e$，验证 $F(0,1)=0$ 且 $F_{y}(0,1)\\ne 0$。',
      '方程两边对 $x$ 求导得 $e^{y}y\'+y+xy\'=0$，先解出 $y\'$。',
      '再对 $x$ 求导一次，注意 $y$ 是 $x$ 的函数，$e^{y}y\'$ 求导时要用链式法则。',
    ],
    solution: [
      '令 $F(x,y)=e^{y}+xy-e$。$F(0,1)=e+0-e=0$，且 $F_x=y$、$F_y=e^{y}+x$ 均连续，$F_y(0,1)=e\\ne0$，由隐函数存在定理，在 $x=0$ 的某邻域内确定唯一的可导函数 $y=y(x)$，且 $y(0)=1$。',
      '两边对 $x$ 求导：$e^{y}y\'+y+xy\'=0$，得 $y\'=-\\dfrac{y}{e^{y}+x}$，代入 $x=0,y=1$ 得 $y\'(0)=-\\dfrac{1}{e}$。',
      '再对 $x$ 求导：$e^{y}(y\')^{2}+e^{y}y\'\'+y\'+y\'+xy\'\'=0$，即 $(e^{y}+x)y\'\'=-e^{y}(y\')^{2}-2y\'$。代入 $(0,1)$ 得 $e\\,y\'\'(0)=-\\dfrac{1}{e}+\\dfrac{2}{e}=\\dfrac{1}{e}$，故 $y\'\'(0)=\\dfrac{1}{e^{2}}$。',
      '切线方程：$y-1=y\'(0)(x-0)=-\\dfrac{x}{e}$，即 $y=1-\\dfrac{x}{e}$。',
    ],
    analysis: [
      '隐函数求二阶导有两条路：先解出 $y\'$ 再商法则求导，或直接对隐式方程再求导一次。本题用后者，避免对分式反复求导。',
      '定理条件不能省：$F_y(0,1)=e\\ne0$ 才保证隐函数存在且可微，这是"验证"一项的得分点。',
      '易错点：对 $e^{y}y\'$ 求导时漏掉 $e^{y}(y\')^{2}$ 这一项；把 $y$ 当常数使 $y\'$ 项消失；切线写成 $y=1+\\dfrac{x}{e}$（符号错）。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 3 章 微分中值定理与导数应用 ────────────────────────────────
  {
    id: 'q-tj-3-7-y1',
    sectionId: 'tj-3-7',
    difficulty: 'exam',
    kind: 'choice',
    stem: '曲线 $y=\\ln x$ 上曲率最大的点是（　）',
    options: [
      '$\\left(\\dfrac{\\sqrt{2}}{2},-\\dfrac{\\ln 2}{2}\\right)$',
      '$(1,0)$',
      '$(\\sqrt{2},\\ln\\sqrt{2})$',
      '$\\left(\\dfrac{1}{2},-\\ln 2\\right)$',
    ],
    answer: 'A',
    analysis: [
      '$y\'=\\dfrac{1}{x}$，$y\'\'=-\\dfrac{1}{x^{2}}$，故 $K=\\dfrac{|y\'\'|}{(1+y\'^{2})^{3/2}}=\\dfrac{x}{(x^{2}+1)^{3/2}}\\ (x>0)$。',
      '$K\'(x)=\\dfrac{(x^{2}+1)^{3/2}-x\\cdot\\dfrac{3}{2}(x^{2}+1)^{1/2}\\cdot 2x}{(x^{2}+1)^{3}}=\\dfrac{1-2x^{2}}{(x^{2}+1)^{5/2}}$，令 $K\'=0$ 得 $x=\\dfrac{\\sqrt{2}}{2}$。',
      '当 $0<x<\\dfrac{\\sqrt{2}}{2}$ 时 $K\'>0$，当 $x>\\dfrac{\\sqrt{2}}{2}$ 时 $K\'<0$，故 $x=\\dfrac{\\sqrt{2}}{2}$ 是 $K$ 的最大值点，此时 $y=\\ln\\dfrac{\\sqrt{2}}{2}=-\\dfrac{\\ln 2}{2}$，选 A。',
      '此时 $K_{\\max}=\\dfrac{2\\sqrt{3}}{9}$；易错点是漏掉曲率公式中分母的 $3/2$ 次幂，或把驻点 $x=\\sqrt{2}$（$K$ 的另一个分支）当作最大值点。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-3-1-y2',
    sectionId: 'tj-3-1',
    difficulty: 'exam',
    kind: 'proof',
    stem: '设 $f$ 在 $[0,2]$ 上连续，在 $(0,2)$ 内可导，且 $f(0)=0$，$f(2)=2$。证明：(1) 存在 $\\xi\\in(0,2)$，使 $f\'(\\xi)+f(\\xi)=1+\\xi$；(2) 存在 $\\eta\\in(0,2)$，使 $f\'(\\eta)-f(\\eta)=1-\\eta$。',
    hint: [
      '把结论整理成"某函数导数为零"：$f\'+f-1-x=0$ 提示两边乘以积分因子 $e^{x}$。',
      '令 $F(x)=e^{x}\\left(f(x)-x\\right)$，验证 $F(0)=F(2)=0$ 后用罗尔定理。',
      '(2) 同理，$f\'-f$ 型对应积分因子 $e^{-x}$，令 $G(x)=e^{-x}\\left(f(x)-x\\right)$。',
    ],
    solution: [
      '(1) 令 $F(x)=e^{x}\\left(f(x)-x\\right)$。因 $f(x)-x$ 在 $[0,2]$ 上连续、$(0,2)$ 内可导，故 $F$ 亦然。',
      '$F(0)=e^{0}\\left(f(0)-0\\right)=0$，$F(2)=e^{2}\\left(f(2)-2\\right)=0$，由罗尔定理，存在 $\\xi\\in(0,2)$ 使 $F\'(\\xi)=0$。',
      '而 $F\'(x)=e^{x}\\left(f(x)-x\\right)+e^{x}\\left(f\'(x)-1\\right)=e^{x}\\left(f\'(x)+f(x)-1-x\\right)$，因 $e^{\\xi}>0$，故 $f\'(\\xi)+f(\\xi)=1+\\xi$。',
      '(2) 令 $G(x)=e^{-x}\\left(f(x)-x\\right)$，同样在 $[0,2]$ 上连续、$(0,2)$ 内可导，且 $G(0)=G(2)=0$，由罗尔定理存在 $\\eta\\in(0,2)$ 使 $G\'(\\eta)=0$。',
      '$G\'(x)=e^{-x}\\left(f\'(x)-1\\right)-e^{-x}\\left(f(x)-x\\right)=e^{-x}\\left(f\'(x)-f(x)-1+x\\right)$，故 $f\'(\\eta)-f(\\eta)=1-\\eta$。',
    ],
    analysis: [
      '辅助函数的构造来自积分因子：待证式形如 $f\'+f=\\varphi(x)$ 时乘 $e^{x}$，形如 $f\'-f=\\varphi(x)$ 时乘 $e^{-x}$，即可化为乘积的导数。',
      '端点条件 $f(0)-0=0$ 与 $f(2)-2=0$ 恰好使两个辅助函数在两端点取值相等，这是能用罗尔定理的关键。',
      '易错点：直接对 $f$ 用拉格朗日中值定理只能得到某点 $f\'=1$，无法产生含 $f(\\xi)$ 与 $\\xi$ 的等式；积分因子乘错方向会使 $f\'\\pm f$ 反号。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 4 章 不定积分 ──────────────────────────────────────────────
  {
    id: 'q-tj-4-2-y1',
    sectionId: 'tj-4-2',
    difficulty: 'exam',
    kind: 'solution',
    stem: '求 $\\displaystyle\\int\\dfrac{x^{2}+1}{x^{4}+1}\\,dx$。',
    hint: [
      '分子分母同除以 $x^{2}$，得 $\\dfrac{1+x^{-2}}{x^{2}+x^{-2}}$。',
      '注意 $d\\left(x-\\dfrac{1}{x}\\right)=\\left(1+\\dfrac{1}{x^{2}}\\right)dx$，且 $x^{2}+x^{-2}=\\left(x-\\dfrac{1}{x}\\right)^{2}+2$。',
      '化为 $\\displaystyle\\int\\dfrac{du}{u^{2}+2}$ 型积分。',
    ],
    solution: [
      '当 $x\\ne 0$ 时，$\\dfrac{x^{2}+1}{x^{4}+1}=\\dfrac{1+x^{-2}}{x^{2}+x^{-2}}$（分子分母同除以 $x^{2}$）。',
      '令 $u=x-\\dfrac{1}{x}$，则 $du=\\left(1+\\dfrac{1}{x^{2}}\\right)dx$，且 $x^{2}+x^{-2}=u^{2}+2$。',
      '原式 $=\\displaystyle\\int\\dfrac{du}{u^{2}+2}=\\dfrac{1}{\\sqrt{2}}\\arctan\\dfrac{u}{\\sqrt{2}}+C=\\dfrac{1}{\\sqrt{2}}\\arctan\\dfrac{x^{2}-1}{\\sqrt{2}\\,x}+C$。',
      '验证：对上式求导得 $\\dfrac{1}{\\sqrt{2}}\\cdot\\dfrac{\\dfrac{1+\\frac{1}{x^{2}}}{\\sqrt{2}}}{1+\\dfrac{\\left(x-\\frac{1}{x}\\right)^{2}}{2}}=\\dfrac{x^{2}+1}{x^{4}+1}$，故在 $(0,+\\infty)$ 与 $(-\\infty,0)$ 上分别成立。',
    ],
    analysis: [
      '"倒代换"技巧：$\\int\\dfrac{x^{2}+1}{x^{4}+1}dx$ 用 $u=x-\\dfrac{1}{x}$，$\\int\\dfrac{x^{2}-1}{x^{4}+1}dx$ 用 $v=x+\\dfrac{1}{x}$，是本类题的标准方法。',
      '易错点：硬作部分分式分解会陷入冗长计算；忘记被积函数在 $x=0$ 无定义，原函数只能在两个区间上分别给出，不能写成含 $x=0$ 的单一区间。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-4-4-y2',
    sectionId: 'tj-4-4',
    difficulty: 'exam',
    kind: 'solution',
    stem: '求 $\\displaystyle\\int\\dfrac{x^{3}}{x^{2}-x+1}\\,dx$。',
    hint: [
      '被积函数是假分式，先作多项式除法。',
      '注意 $x^{3}=(x^{2}-x+1)(x+1)-1$。',
      '剩下的真分式配方：$x^{2}-x+1=\\left(x-\\dfrac{1}{2}\\right)^{2}+\\dfrac{3}{4}$。',
    ],
    solution: [
      '多项式除法：$x^{3}=(x^{2}-x+1)(x+1)-1$，故 $\\dfrac{x^{3}}{x^{2}-x+1}=x+1-\\dfrac{1}{x^{2}-x+1}$。',
      '配方：$x^{2}-x+1=\\left(x-\\dfrac{1}{2}\\right)^{2}+\\dfrac{3}{4}$，于是 $\\displaystyle\\int\\dfrac{dx}{x^{2}-x+1}=\\dfrac{2}{\\sqrt{3}}\\arctan\\dfrac{2x-1}{\\sqrt{3}}+C$。',
      '所以 $\\displaystyle\\int\\dfrac{x^{3}}{x^{2}-x+1}\\,dx=\\dfrac{x^{2}}{2}+x-\\dfrac{2}{\\sqrt{3}}\\arctan\\dfrac{2x-1}{\\sqrt{3}}+C$。',
      '求导验证：$\\left(\\dfrac{x^{2}}{2}+x\\right)\'=x+1$，而 $\\left(\\dfrac{2}{\\sqrt{3}}\\arctan\\dfrac{2x-1}{\\sqrt{3}}\\right)\'=\\dfrac{1}{x^{2}-x+1}$，相减即得被积函数。',
    ],
    analysis: [
      '有理函数积分的一般顺序：假分式先除、分母因式分解、部分分式；本题分母在实数上不可分解，配方后归入反正切型。',
      '易错点：未做除法直接硬套部分分式；配方后系数误写成 $\\dfrac{1}{\\sqrt{3}}$（应为 $\\dfrac{2}{\\sqrt{3}}$）；忘记 $+C$。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 5 章 定积分 ────────────────────────────────────────────────
  {
    id: 'q-tj-5-5-y1',
    sectionId: 'tj-5-5',
    difficulty: 'exam',
    kind: 'choice',
    stem: '使反常积分 $\\displaystyle\\int_{0}^{+\\infty}\\dfrac{x^{a}}{1+x^{2}}\\,dx$ 收敛的常数 $a$ 的取值范围是（　）',
    options: ['$a>-1$', '$a<1$', '$-1<a<1$', '$a>1$'],
    answer: 'C',
    analysis: [
      '瑕点 $x=0$ 处：被积函数 $\\sim x^{a}$，而 $\\displaystyle\\int_{0}^{1}x^{a}dx$ 收敛 $\\iff a>-1$。',
      '无穷远处：被积函数 $\\sim x^{a-2}$，而 $\\displaystyle\\int_{1}^{+\\infty}x^{a-2}dx$ 收敛 $\\iff a-2<-1$，即 $a<1$。',
      '两个端点都收敛时原积分才收敛，故 $-1<a<1$，选 C。',
      '易错点：只讨论无穷远处（误得 $a<1$）；把无穷远判据写成 $a<2$（漏减一次幂）；忽略 $x=0$ 处也是瑕点。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-5-3-y2',
    sectionId: 'tj-5-3',
    difficulty: 'exam',
    kind: 'solution',
    stem: '计算 $\\displaystyle I=\\int_{0}^{\\pi}\\dfrac{x\\sin x}{1+\\cos^{2}x}\\,dx$。',
    hint: [
      '作"区间再现"代换 $x=\\pi-t$，再把积分号下的字母改写回 $x$。',
      '两式相加，$x$ 与 $\\pi-x$ 恰好凑成常数 $\\pi$。',
      '剩下的 $\\displaystyle\\int_{0}^{\\pi}\\dfrac{\\sin x}{1+\\cos^{2}x}dx$ 令 $u=\\cos x$ 化为反正切积分。',
    ],
    solution: [
      '令 $x=\\pi-t$，则 $dx=-dt$，$\\sin x=\\sin t$，$\\cos x=-\\cos t$，积分限由 $0\\to\\pi$ 变为 $\\pi\\to0$，故 $I=\\displaystyle\\int_{0}^{\\pi}\\dfrac{(\\pi-t)\\sin t}{1+\\cos^{2}t}\\,dt=\\pi\\displaystyle\\int_{0}^{\\pi}\\dfrac{\\sin x}{1+\\cos^{2}x}\\,dx-I$。',
      '移项得 $2I=\\pi\\displaystyle\\int_{0}^{\\pi}\\dfrac{\\sin x}{1+\\cos^{2}x}\\,dx$。',
      '令 $u=\\cos x$，$du=-\\sin x\\,dx$：$\\displaystyle\\int_{0}^{\\pi}\\dfrac{\\sin x}{1+\\cos^{2}x}\\,dx=\\int_{-1}^{1}\\dfrac{du}{1+u^{2}}=\\arctan u\\Big|_{-1}^{1}=\\dfrac{\\pi}{4}+\\dfrac{\\pi}{4}=\\dfrac{\\pi}{2}$。',
      '所以 $I=\\dfrac{1}{2}\\cdot\\pi\\cdot\\dfrac{\\pi}{2}=\\dfrac{\\pi^{2}}{4}$。',
    ],
    analysis: [
      '区间再现公式 $\\displaystyle\\int_{0}^{a}f(x)dx=\\int_{0}^{a}f(a-x)dx$ 是"$x$ 乘三角函数"型定积分的首选；两式相加可把 $x$ 消成常数。',
      '易错点：代换后忘记同步更换积分限与 $dx$；把 $\\displaystyle\\int_{-1}^{1}\\dfrac{du}{1+u^{2}}$ 算成 $\\dfrac{\\pi}{4}$（漏掉一半区间）。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 6 章 定积分的应用 ──────────────────────────────────────────
  {
    id: 'q-tj-6-2-y1',
    sectionId: 'tj-6-2',
    difficulty: 'exam',
    kind: 'blank',
    stem: '曲线 $\\rho=1+\\cos\\theta$ 的全长为____',
    answer: '8',
    answerLatex: '8',
    analysis: [
      '极坐标弧长公式：$s=\\displaystyle\\int_{0}^{2\\pi}\\sqrt{\\rho^{2}+\\rho\'^{2}}\\,d\\theta$，其中 $\\rho\'=-\\sin\\theta$。',
      '$\\rho^{2}+\\rho\'^{2}=(1+\\cos\\theta)^{2}+\\sin^{2}\\theta=2+2\\cos\\theta=4\\cos^{2}\\dfrac{\\theta}{2}$，故 $\\sqrt{\\rho^{2}+\\rho\'^{2}}=2\\left|\\cos\\dfrac{\\theta}{2}\\right|$。',
      '$s=\\displaystyle\\int_{0}^{2\\pi}2\\left|\\cos\\dfrac{\\theta}{2}\\right|d\\theta=4\\int_{0}^{\\pi}\\cos\\dfrac{\\theta}{2}\\,d\\theta=8\\sin\\dfrac{\\theta}{2}\\Big|_{0}^{\\pi}=8$。',
      '易错点：把 $\\sqrt{4\\cos^{2}\\frac{\\theta}{2}}$ 写成 $2\\cos\\frac{\\theta}{2}$ 而不加绝对值，在 $\\theta\\in(\\pi,2\\pi)$ 上出现负值，结果错算成 $0$。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-6-2-y2',
    sectionId: 'tj-6-2',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设平面图形 $D$ 由曲线 $y=\\ln x$、直线 $x=e$ 与 $x$ 轴围成。(1) 求 $D$ 的面积 $A$；(2) 求 $D$ 绕 $y$ 轴旋转所得旋转体的体积 $V$。',
    hint: [
      '面积是 $x$ 型区域：$A=\\displaystyle\\int_{1}^{e}\\ln x\\,dx$，用分部积分。',
      '绕 $y$ 轴旋转时改用 $y$ 作积分变量：由 $y=\\ln x$ 得 $x=e^{y}$，$0\\le y\\le 1$。',
      '垂直于 $y$ 轴的截面是圆环，外半径 $e$、内半径 $e^{y}$。',
    ],
    solution: [
      '面积：$A=\\displaystyle\\int_{1}^{e}\\ln x\\,dx=\\bigl[x\\ln x-x\\bigr]_{1}^{e}=(e-e)-(0-1)=1$。',
      '确定 $y$ 的范围：曲线 $y=\\ln x$ 与 $x=e$ 交于 $(e,1)$，故 $D$ 在 $y$ 轴上投影为 $0\\le y\\le 1$，且对每个 $y$ 有 $e^{y}\\le x\\le e$。',
      '绕 $y$ 轴旋转，用水平截面（圆环）法：$V=\\pi\\displaystyle\\int_{0}^{1}\\left(e^{2}-e^{2y}\\right)dy=\\pi\\left[e^{2}y-\\dfrac{e^{2y}}{2}\\right]_{0}^{1}=\\pi\\left(e^{2}-\\dfrac{e^{2}}{2}+\\dfrac{1}{2}\\right)=\\dfrac{\\pi\\left(e^{2}+1\\right)}{2}$。',
      '合理性检查：$V$ 小于外圆柱体积 $\\pi e^{2}\\cdot1$，大于 $\\dfrac{\\pi e^{2}}{2}$，与结果 $\\dfrac{\\pi\\left(e^{2}+1\\right)}{2}$ 相符。',
    ],
    analysis: [
      '面积用 $x$ 型区域，体积改换 $y$ 为积分变量——选对积分变量是本题关键；若强行用柱壳法需用到 $\\ln x$ 的反函数。',
      '易错点：绕 $y$ 轴时误用 $\\pi\\displaystyle\\int y^{2}dx$；内半径写成 $\\ln y$ 或 $y$；$y$ 的上限误取 $e$。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 7 章 微分方程 ──────────────────────────────────────────────
  {
    id: 'q-tj-7-8-y1',
    sectionId: 'tj-7-8',
    difficulty: 'exam',
    kind: 'solution',
    stem: '求初值问题 $y\'\'-3y\'+2y=2xe^{x}$，$y(0)=1$，$y\'(0)=1$ 的解。',
    hint: [
      '特征方程 $r^{2}-3r+2=0$ 的根为 $1,2$；非齐次项中 $\\lambda=1$ 是单特征根。',
      '设特解 $y^{*}=x(ax+b)e^{x}$，代入比较 $x e^{x}$ 与 $e^{x}$ 的系数。',
      '写出通解后代入两个初值条件解出 $C_{1},C_{2}$。',
    ],
    solution: [
      '特征方程 $r^{2}-3r+2=0$，得 $r_{1}=1$，$r_{2}=2$，齐次方程通解 $Y=C_{1}e^{x}+C_{2}e^{2x}$。',
      '右端为 $2xe^{x}$，$\\lambda=1$ 是单特征根，故设 $y^{*}=x(ax+b)e^{x}=(ax^{2}+bx)e^{x}$。代入左端得 $e^{x}\\left[-2ax+(2a-b)\\right]=2xe^{x}$。',
      '比较系数：$-2a=2$，$2a-b=0$，解得 $a=-1$，$b=-2$，故 $y^{*}=-\\left(x^{2}+2x\\right)e^{x}$。',
      '通解 $y=C_{1}e^{x}+C_{2}e^{2x}-\\left(x^{2}+2x\\right)e^{x}$。求导得 $y\'=C_{1}e^{x}+2C_{2}e^{2x}-\\left(x^{2}+4x+2\\right)e^{x}$。',
      '由 $y(0)=C_{1}+C_{2}=1$ 与 $y\'(0)=C_{1}+2C_{2}-2=1$ 解得 $C_{2}=2$，$C_{1}=-1$，故 $y=-e^{x}+2e^{2x}-\\left(x^{2}+2x\\right)e^{x}$。',
    ],
    analysis: [
      '非齐次项 $e^{\\lambda x}P_{n}(x)$ 的特解形式由"$\\lambda$ 是否为特征根、是几重根"决定乘 $x^{k}$，本题 $\\lambda=1$ 为单根，故 $k=1$。',
      '易错点：漏乘 $x$ 使特解代入后无解；比较系数时把 $y^{*}$ 的二阶导数算错；求 $C_{1},C_{2}$ 时把初值代入通解而未先求导。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-7-9-y2',
    sectionId: 'tj-7-9',
    difficulty: 'exam',
    kind: 'solution',
    stem: '求欧拉方程 $x^{2}y\'\'-3xy\'+4y=x$（$x>0$）的通解。',
    hint: [
      '作自变量替换 $x=e^{t}$，即 $t=\\ln x$。',
      '$xy\'=\\dfrac{dy}{dt}$，$x^{2}y\'\'=\\dfrac{d^{2}y}{dt^{2}}-\\dfrac{dy}{dt}$。',
      '特征方程出现二重根，齐次通解形如 $(C_{1}+C_{2}t)e^{2t}$，再对 $e^{t}$ 型右端求特解。',
    ],
    solution: [
      '令 $x=e^{t}$（$t=\\ln x$），则 $xy\'=\\dfrac{dy}{dt}$，$x^{2}y\'\'=\\dfrac{d^{2}y}{dt^{2}}-\\dfrac{dy}{dt}$，原方程化为 $\\dfrac{d^{2}y}{dt^{2}}-4\\dfrac{dy}{dt}+4y=e^{t}$。',
      '特征方程 $r^{2}-4r+4=0$，$r=2$ 为二重根，齐次通解 $Y=(C_{1}+C_{2}t)e^{2t}$。',
      '右端 $e^{t}$ 中 $\\lambda=1$ 不是特征根，设 $y^{*}=Ae^{t}$，代入得 $A-4A+4A=A=1$，故 $y^{*}=e^{t}=x$。',
      '回代 $t=\\ln x$ 得通解 $y=(C_{1}+C_{2}\\ln x)x^{2}+x$，$x>0$。',
    ],
    analysis: [
      '欧拉方程的标准解法是 $x=e^{t}$ 化为常系数线性方程，变换后代数结构正是 $r(r-1)-3r+4=(r-2)^{2}$。',
      '验证：代入 $y=x$ 得 $0-3x+4x=x$；代入 $y=x^{2}\\ln x$ 亦满足齐次方程，二者构成基础解系。',
      '易错点：把 $x^{2}y\'\'$ 直接写成 $\\dfrac{d^{2}y}{dt^{2}}$（漏减 $\\dfrac{dy}{dt}$）；二重根时漏掉 $t$ 因子只写 $C_{2}e^{2t}$。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 8 章 向量代数与空间解析几何 ────────────────────────────────
  {
    id: 'q-tj-8-4-y1',
    sectionId: 'tj-8-4',
    difficulty: 'exam',
    kind: 'choice',
    stem: '直线 $L_{1}:\\dfrac{x-1}{1}=\\dfrac{y-1}{2}=\\dfrac{z-1}{1}$ 与 $L_{2}:\\dfrac{x+1}{2}=\\dfrac{y-1}{1}=\\dfrac{z+1}{-1}$ 的位置关系是（　）',
    options: ['平行', '相交', '重合', '异面'],
    answer: 'D',
    analysis: [
      '$L_{1}$ 过点 $P_{1}(1,1,1)$，方向 $\\vec s_{1}=(1,2,1)$；$L_{2}$ 过点 $P_{2}(-1,1,-1)$，方向 $\\vec s_{2}=(2,1,-1)$。$\\vec s_{1}$ 与 $\\vec s_{2}$ 对应分量不成比例，故不平行（也不重合）。',
      '$\\vec s_{1}\\times\\vec s_{2}=(2\\cdot(-1)-1\\cdot1,\\ 1\\cdot2-1\\cdot(-1),\\ 1\\cdot1-2\\cdot2)=(-3,3,-3)$，$\\overrightarrow{P_{1}P_{2}}=(-2,0,-2)$。',
      '混合积 $\\overrightarrow{P_{1}P_{2}}\\cdot\\left(\\vec s_{1}\\times\\vec s_{2}\\right)=(-2)\\cdot(-3)+0\\cdot3+(-2)\\cdot(-3)=12\\ne 0$，说明 $\\overrightarrow{P_{1}P_{2}}$ 与 $\\vec s_{1},\\vec s_{2}$ 不共面，两直线异面，选 D。',
      '判断顺序：先看方向向量是否平行（平行或重合），再用混合积判别是否共面；混合积为 $0$ 且不平行才是相交。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-8-3-y2',
    sectionId: 'tj-8-3',
    difficulty: 'exam',
    kind: 'solution',
    stem: '求过直线 $L:\\dfrac{x-1}{1}=\\dfrac{y+1}{1}=\\dfrac{z-1}{-1}$ 且与平面 $\\pi:x+y+z=0$ 垂直的平面方程。',
    hint: [
      '所求平面过 $L$ 上的点，且法向量与 $L$ 的方向向量垂直。',
      '所求平面与 $\\pi$ 垂直，故其法向量又垂直于 $\\pi$ 的法向量 $(1,1,1)$。',
      '取 $\\vec N=\\vec s\\times\\vec n$，用点法式写出方程。',
    ],
    solution: [
      '$L$ 过点 $P(1,-1,1)$，方向向量 $\\vec s=(1,1,-1)$；$\\pi$ 的法向量 $\\vec n=(1,1,1)$。',
      '所求平面法向量同时垂直于 $\\vec s$ 与 $\\vec n$，取 $\\vec N=\\vec s\\times\\vec n=(1\\cdot1-(-1)\\cdot1,\\ (-1)\\cdot1-1\\cdot1,\\ 1\\cdot1-1\\cdot1)=(2,-2,0)$，可约化为 $(1,-1,0)$。',
      '由点法式：$(x-1)-(y+1)+0\\cdot(z-1)=0$，即 $x-y-2=0$。',
      '检验：$P(1,-1,1)$ 满足 $1+1-2=0$；$\\vec s\\cdot(1,-1,0)=1-1=0$，故 $L$ 在平面上；$(1,-1,0)\\cdot(1,1,1)=0$，故与 $\\pi$ 垂直。',
    ],
    analysis: [
      '"过已知直线且垂直于已知平面"的平面，其法向量同时垂直于直线方向向量与已知平面法向量，故取叉积，这是本题的方法选择。',
      '易错点：把"平面与平面垂直"误当作法向量平行而取 $\\vec n$；用叉积后不化简导致方程系数过大；只验证点在平面上而漏验方向与垂直条件。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 9 章 多元函数微分法及其应用 ────────────────────────────────
  {
    id: 'q-tj-9-2-y1',
    sectionId: 'tj-9-2',
    difficulty: 'exam',
    kind: 'blank',
    stem: '设 $z=\\arctan\\dfrac{y}{x}$，则 $\\left.\\dfrac{\\partial^{2}z}{\\partial x\\partial y}\\right|_{(2,1)}=$____',
    answer: '-3/25',
    accept: ['-0.12'],
    answerLatex: '-\\dfrac{3}{25}',
    analysis: [
      '$\\dfrac{\\partial z}{\\partial x}=\\dfrac{1}{1+\\dfrac{y^{2}}{x^{2}}}\\cdot\\left(-\\dfrac{y}{x^{2}}\\right)=-\\dfrac{y}{x^{2}+y^{2}}$。',
      '再对 $y$ 求偏导：$\\dfrac{\\partial^{2}z}{\\partial x\\partial y}=-\\dfrac{(x^{2}+y^{2})-y\\cdot2y}{(x^{2}+y^{2})^{2}}=\\dfrac{y^{2}-x^{2}}{(x^{2}+y^{2})^{2}}$。',
      '代入 $(2,1)$：$\\dfrac{1-4}{(4+1)^{2}}=-\\dfrac{3}{25}$。',
      '校验：$\\dfrac{\\partial z}{\\partial y}=\\dfrac{x}{x^{2}+y^{2}}$，再对 $x$ 求偏导同样得 $\\dfrac{y^{2}-x^{2}}{(x^{2}+y^{2})^{2}}$，混合偏导相等。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-9-3-y2',
    sectionId: 'tj-9-3',
    difficulty: 'exam',
    kind: 'proof',
    stem: '设 $f(x,y)=\\begin{cases}\\dfrac{x^{2}y}{x^{2}+y^{2}},&(x,y)\\ne(0,0),\\\\ 0,&(x,y)=(0,0).\\end{cases}$ 证明：(1) $f$ 在 $(0,0)$ 处连续；(2) $f_{x}(0,0)=f_{y}(0,0)=0$；(3) $f$ 在 $(0,0)$ 处不可微。',
    hint: [
      '(1) 利用 $\\dfrac{x^{2}}{x^{2}+y^{2}}\\le1$ 作放缩，得 $|f|\\le|y|$。',
      '(2) 按偏导数定义，沿坐标轴作差商。',
      '(3) 可微要求 $\\Delta f-f_{x}\\Delta x-f_{y}\\Delta y=o(\\rho)$；沿 $y=x$ 计算 $\\dfrac{f(x,x)}{\\sqrt{2}|x|}$。',
    ],
    solution: [
      '(1) 当 $(x,y)\\ne(0,0)$ 时 $\\left|f(x,y)\\right|=\\dfrac{x^{2}}{x^{2}+y^{2}}\\left|y\\right|\\le\\left|y\\right|$，故 $(x,y)\\to(0,0)$ 时 $f(x,y)\\to0=f(0,0)$，$f$ 在原点连续。',
      '(2) 按定义：$f_{x}(0,0)=\\lim\\limits_{h\\to0}\\dfrac{f(h,0)-f(0,0)}{h}=\\lim\\limits_{h\\to0}\\dfrac{0}{h}=0$；同法 $f_{y}(0,0)=\\lim\\limits_{k\\to0}\\dfrac{f(0,k)}{k}=\\lim\\limits_{k\\to0}\\dfrac{0}{k}=0$。',
      '(3) 若 $f$ 在原点可微，则须有 $f(x,y)-f(0,0)=f_{x}(0,0)x+f_{y}(0,0)y+o(\\rho)=o(\\rho)$，其中 $\\rho=\\sqrt{x^{2}+y^{2}}$。',
      '取路径 $y=x$：$f(x,x)=\\dfrac{x^{3}}{2x^{2}}=\\dfrac{x}{2}$，于是 $\\dfrac{f(x,x)-f(0,0)}{\\rho}=\\dfrac{x/2}{\\sqrt{2}\\left|x\\right|}=\\pm\\dfrac{1}{2\\sqrt{2}}$，当 $x\\to0^{\\pm}$ 时不趋于 $0$。',
      '故 $\\dfrac{f(x,y)-f(0,0)}{\\rho}$ 不趋于 $0$，$f$ 在 $(0,0)$ 处不可微。',
    ],
    analysis: [
      '本题说明"连续 + 两个偏导数存在"仍不能保证可微；可微的定义式要求 $\\Delta f-f_{x}\\Delta x-f_{y}\\Delta y$ 是 $\\rho$ 的高阶无穷小。',
      '另一视角：$f_{x}(x,y)=\\dfrac{2xy^{3}}{(x^{2}+y^{2})^{2}}$ 沿 $y=x$ 趋于 $\\dfrac{1}{2}\\ne0=f_{x}(0,0)$，即 $f_{x}$ 在原点不连续，故不能用 $f_{x},f_{y}$ 的极限代替偏导数值。',
      '易错点：只在一条路径上算出极限为 $0$ 就断言可微；用 $f_{x}(x,y)$ 在 $(0,0)$ 附近的表达式取极限（该式在原点不连续，不能这样做）。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 10 章 重积分 ──────────────────────────────────────────────
  {
    id: 'q-tj-10-2-y1',
    sectionId: 'tj-10-2',
    difficulty: 'exam',
    kind: 'solution',
    stem: '计算 $\\displaystyle\\int_{0}^{1}dx\\int_{x}^{1}e^{-y^{2}}dy$。',
    hint: [
      '$e^{-y^{2}}$ 没有初等原函数，必须交换积分次序。',
      '积分区域 $D:\\ 0\\le x\\le1,\\ x\\le y\\le1$，顶点为 $(0,0),(1,1),(0,1)$。',
      '写成 $y$ 型区域后内层对 $x$ 积分，产生因子 $y$，从而可积。',
    ],
    solution: [
      '原积分的积分区域 $D=\\{(x,y)\\mid 0\\le x\\le1,\\ x\\le y\\le1\\}$，即由 $y=x$、$y=1$ 与 $y$ 轴围成的三角形。',
      '改换次序：$D=\\{(x,y)\\mid 0\\le y\\le1,\\ 0\\le x\\le y\\}$，故原式 $=\\displaystyle\\int_{0}^{1}e^{-y^{2}}dy\\int_{0}^{y}dx=\\int_{0}^{1}ye^{-y^{2}}dy$。',
      '$=\\left[-\\dfrac{1}{2}e^{-y^{2}}\\right]_{0}^{1}=\\dfrac{1}{2}\\left(1-e^{-1}\\right)$。',
      '结果约为 $0.316$，小于区域面积 $\\dfrac{1}{2}$ 且大于 $\\dfrac{1}{2}e^{-1}$，符合被积函数在 $[0,1]$ 上介于 $e^{-1}$ 与 $1$ 之间。',
    ],
    analysis: [
      '"先对 $y$ 积不出"是交换积分次序的典型信号；画区域图并改写成 $y$ 型区域是唯一可靠的做法。',
      '易错点：换序后内层积分限仍写成 $x$ 到 $1$；漏掉内层积分产生的因子 $y$，把结果写成 $e^{-1}-1$ 之类。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-10-3-y2',
    sectionId: 'tj-10-3',
    difficulty: 'exam',
    kind: 'blank',
    stem: '设 $\\Omega$ 是由平面 $x=0$、$y=0$、$z=0$ 与 $x+y+z=1$ 围成的四面体，则 $\\displaystyle\\iiint_{\\Omega}(x+y+z)\\,dV=$____',
    answer: '1/8',
    accept: ['0.125'],
    answerLatex: '\\dfrac{1}{8}',
    analysis: [
      '由对称性（$\\Omega$ 关于三个坐标平面互换对称），$\\displaystyle\\iiint_{\\Omega}x\\,dV=\\iiint_{\\Omega}y\\,dV=\\iiint_{\\Omega}z\\,dV$，故原式 $=3\\displaystyle\\iiint_{\\Omega}z\\,dV$。',
      '用"先二后一"：截面 $D_{z}:\\ x\\ge0,\\ y\\ge0,\\ x+y\\le1-z$ 的面积为 $\\dfrac{(1-z)^{2}}{2}$，故 $\\displaystyle\\iiint_{\\Omega}z\\,dV=\\int_{0}^{1}z\\cdot\\dfrac{(1-z)^{2}}{2}dz$。',
      '$=\\dfrac{1}{2}\\int_{0}^{1}\\left(z-2z^{2}+z^{3}\\right)dz=\\dfrac{1}{2}\\left(\\dfrac{1}{2}-\\dfrac{2}{3}+\\dfrac{1}{4}\\right)=\\dfrac{1}{24}$。',
      '故原式 $=3\\cdot\\dfrac{1}{24}=\\dfrac{1}{8}$。易错点：把体积 $\\dfrac{1}{6}$ 当成答案（忽略了被积函数）；用形心公式时把形心坐标记成 $\\dfrac{1}{3}$（应为 $\\dfrac{1}{4}$）。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 11 章 曲线积分与曲面积分 ───────────────────────────────────
  {
    id: 'q-tj-11-3-y1',
    sectionId: 'tj-11-3',
    difficulty: 'exam',
    kind: 'choice',
    stem: '设 $L$ 为椭圆 $\\dfrac{x^{2}}{4}+y^{2}=1$ 的正向边界，则 $\\displaystyle\\oint_{L}\\left(2y+e^{x^{2}}\\right)dx+\\left(4x-\\sin y^{2}\\right)dy=$（　）',
    options: ['$2\\pi$', '$4\\pi$', '$6\\pi$', '$8\\pi$'],
    answer: 'B',
    analysis: [
      '$P=2y+e^{x^{2}}$，$Q=4x-\\sin y^{2}$ 在平面内具有连续偏导，$L$ 为闭曲线取正向，可用格林公式：$\\oint_{L}P\\,dx+Q\\,dy=\\displaystyle\\iint_{D}\\left(\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}\\right)d\\sigma$。',
      '$\\dfrac{\\partial Q}{\\partial x}=4$，$\\dfrac{\\partial P}{\\partial y}=2$，故被积函数为常数 $2$。',
      '椭圆 $D$ 的半轴为 $2$ 与 $1$，面积 $=\\pi\\cdot2\\cdot1=2\\pi$，于是原积分 $=2\\cdot2\\pi=4\\pi$，选 B。',
      '易错点：被 $e^{x^{2}}$、$\\sin y^{2}$ 的"不可积"外形吓住而放弃；把 $Q_x-P_y$ 写成 $P_y-Q_x$ 得 $-4\\pi$；椭圆面积误用 $\\pi$。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-11-6-y2',
    sectionId: 'tj-11-6',
    difficulty: 'exam',
    kind: 'proof',
    stem: '设 $\\vec F=(P,Q,R)$ 具有二阶连续偏导数，$\\Sigma$ 是分片光滑的闭曲面，取外侧，$\\vec n$ 为其单位外法向量。证明：$\\displaystyle\\iint_{\\Sigma}\\left(\\nabla\\times\\vec F\\right)\\cdot\\vec n\\,dS=0$。',
    hint: [
      '记 $\\vec G=\\nabla\\times\\vec F$，其分量为 $R_{y}-Q_{z}$、$P_{z}-R_{x}$、$Q_{x}-P_{y}$。',
      '由高斯公式，闭曲面上的通量等于 $\\vec G$ 的散度在围成区域上的三重积分。',
      '计算 $\\nabla\\cdot\\vec G$，利用二阶混合偏导连续故相等，得散度为 $0$。',
    ],
    solution: [
      '记 $\\vec G=\\nabla\\times\\vec F=(R_{y}-Q_{z},\\ P_{z}-R_{x},\\ Q_{x}-P_{y})$。因 $\\vec F$ 二阶连续可偏导，$\\vec G$ 的分量具有连续的一阶偏导数，满足高斯公式条件。',
      '$\\nabla\\cdot\\vec G=\\dfrac{\\partial}{\\partial x}\\left(R_{y}-Q_{z}\\right)+\\dfrac{\\partial}{\\partial y}\\left(P_{z}-R_{x}\\right)+\\dfrac{\\partial}{\\partial z}\\left(Q_{x}-P_{y}\\right)=R_{yx}-Q_{zx}+P_{zy}-R_{xy}+Q_{xz}-P_{yz}$。',
      '由二阶混合偏导连续故相等：$R_{yx}=R_{xy}$，$Q_{zx}=Q_{xz}$，$P_{zy}=P_{yz}$，三项两两抵消，得 $\\nabla\\cdot\\vec G=0$。',
      '设 $\\Sigma$ 围成区域 $\\Omega$，由高斯公式：$\\displaystyle\\iint_{\\Sigma}\\left(\\nabla\\times\\vec F\\right)\\cdot\\vec n\\,dS=\\iint_{\\Sigma}\\vec G\\cdot\\vec n\\,dS=\\iiint_{\\Omega}\\nabla\\cdot\\vec G\\,dV=0$，命题得证。',
    ],
    analysis: [
      '思路：闭曲面上的通量用高斯公式化为三重积分，再用恒等式"旋度的散度为零"，是"公式 + 恒等式"型证明的标准套路。',
      '定理条件：$\\vec F$ 二阶连续偏导（保证混合偏导相等）、$\\Sigma$ 分片光滑闭曲面且取外侧（保证高斯公式可用）。',
      '易错点：把 $\\nabla\\times\\vec F$ 的分量顺序写错；只对某个具体场验证而不作一般证明；忽略"闭曲面"这一条件（非闭曲面上的通量一般不为零）。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 12 章 无穷级数 ────────────────────────────────────────────
  {
    id: 'q-tj-12-3-y1',
    sectionId: 'tj-12-3',
    difficulty: 'exam',
    kind: 'choice',
    stem: '幂级数 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{(x-2)^{n}}{n\\cdot3^{n}}$ 的收敛域为（　）',
    options: ['$[-1,5)$', '$(-1,5)$', '$(-1,5]$', '$[-1,5]$'],
    answer: 'A',
    analysis: [
      '记 $u_{n}=\\dfrac{(x-2)^{n}}{n\\cdot3^{n}}$，则 $\\lim\\limits_{n\\to\\infty}\\left|\\dfrac{u_{n+1}}{u_{n}}\\right|=\\dfrac{\\left|x-2\\right|}{3}$，故当 $\\left|x-2\\right|<3$ 即 $-1<x<5$ 时绝对收敛，收敛半径 $R=3$。',
      '端点 $x=5$：$\\displaystyle\\sum\\dfrac{3^{n}}{n\\cdot3^{n}}=\\sum\\dfrac{1}{n}$ 发散（调和级数）。',
      '端点 $x=-1$：$\\displaystyle\\sum\\dfrac{(-3)^{n}}{n\\cdot3^{n}}=\\sum\\dfrac{(-1)^{n}}{n}$ 条件收敛。',
      '故收敛域为 $[-1,5)$，选 A。易错点：把收敛区间中心误作 $0$；端点不代回检验而误选 $(-1,5]$。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-12-5-y2',
    sectionId: 'tj-12-5',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设 $f(x)=x^{2}$（$-\\pi\\le x\\le\\pi$）。(1) 求 $f$ 的以 $2\\pi$ 为周期的傅里叶级数；(2) 利用该级数求 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{1}{n^{2}}$。',
    hint: [
      '$f$ 是偶函数，正弦系数全为 $0$，只需算 $a_{0}$ 与 $a_{n}$。',
      '$a_{n}=\\dfrac{1}{\\pi}\\displaystyle\\int_{-\\pi}^{\\pi}x^{2}\\cos nx\\,dx$，用两次分部积分。',
      '在 $x=\\pi$ 处用收敛定理，把 $\\cos n\\pi$ 化为 $(-1)^{n}$，得到数项级数。',
    ],
    solution: [
      '$f$ 为偶函数，故 $b_{n}=0$；$a_{0}=\\dfrac{1}{\\pi}\\displaystyle\\int_{-\\pi}^{\\pi}x^{2}dx=\\dfrac{1}{\\pi}\\cdot\\dfrac{2\\pi^{3}}{3}=\\dfrac{2\\pi^{2}}{3}$。',
      '$a_{n}=\\dfrac{1}{\\pi}\\displaystyle\\int_{-\\pi}^{\\pi}x^{2}\\cos nx\\,dx=\\dfrac{2}{\\pi}\\left[\\dfrac{x^{2}\\sin nx}{n}+\\dfrac{2x\\cos nx}{n^{2}}-\\dfrac{2\\sin nx}{n^{3}}\\right]_{0}^{\\pi}=\\dfrac{4(-1)^{n}}{n^{2}}$。',
      '由收敛定理（$f$ 在 $[-\\pi,\\pi]$ 上分段光滑，周期延拓后连续），$x^{2}=\\dfrac{\\pi^{2}}{3}+4\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n}}{n^{2}}\\cos nx$，$x\\in[-\\pi,\\pi]$。',
      '令 $x=\\pi$：$\\pi^{2}=\\dfrac{\\pi^{2}}{3}+4\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n}\\cos n\\pi}{n^{2}}=\\dfrac{\\pi^{2}}{3}+4\\sum_{n=1}^{\\infty}\\dfrac{1}{n^{2}}$。',
      '解得 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{1}{n^{2}}=\\dfrac{1}{4}\\left(\\pi^{2}-\\dfrac{\\pi^{2}}{3}\\right)=\\dfrac{\\pi^{2}}{6}$。',
    ],
    analysis: [
      '两步走：先算傅里叶系数得展开式，再在合适点代值得数项级数；取 $x=\\pi$ 使 $\\cos n\\pi$ 与 $(-1)^{n}$ 相乘化为 $1$。',
      '易错点：$a_{0}$ 的定义（$\\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi}$ 或 $\\dfrac{1}{2\\pi}\\int$）混淆，导致常数项 $\\dfrac{a_{0}}{2}$ 少乘一次；在 $x=0$ 处代入只能得到交错级数 $\\sum\\dfrac{(-1)^{n}}{n^{2}}$。',
    ],
    source: '考研真题结构变式 · 原创',
  },
]
