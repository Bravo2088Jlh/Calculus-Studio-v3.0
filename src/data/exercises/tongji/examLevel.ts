import type { Exercise } from '../types'

/**
 * 「同济版高等数学」课后练习 · 考研难度层（Phase B2）
 * 第 1–12 章每章 2 条，共 24 条，全部 difficulty: 'exam'。
 * 题型：choice 8 / blank 5 / solution 8 / proof 3；choice 答案 A–D 各 2 次。
 */
export const examLevel: Exercise[] = [
  // ── 第 1 章 函数与极限 ─────────────────────────────────────────────
  {
    id: 'q-tj-1-7-x1',
    sectionId: 'tj-1-7',
    difficulty: 'exam',
    kind: 'choice',
    stem: '当 $x\\to 0$ 时，$\\alpha=\\sqrt{1+x^{2}}-\\sqrt{1-x^{2}}$，$\\beta=1-\\cos x$，则（　）',
    options: [
      '$\\alpha$ 与 $\\beta$ 同阶但不等价',
      '$\\alpha\\sim\\beta$',
      '$\\alpha$ 是 $\\beta$ 的高阶无穷小',
      '$\\alpha$ 是 $\\beta$ 的低阶无穷小',
    ],
    answer: 'A',
    analysis: [
      '对 $\\alpha$ 有理化：$\\alpha=\\dfrac{(1+x^{2})-(1-x^{2})}{\\sqrt{1+x^{2}}+\\sqrt{1-x^{2}}}=\\dfrac{2x^{2}}{\\sqrt{1+x^{2}}+\\sqrt{1-x^{2}}}$，分母趋于 $2$，故 $\\alpha\\sim x^{2}$。',
      '对 $\\beta$ 用半角公式：$\\beta=2\\sin^{2}\\dfrac{x}{2}\\sim\\dfrac{x^{2}}{2}$。',
      '于是 $\\dfrac{\\alpha}{\\beta}\\to 2\\ne 1$，两者同阶但不等价，选 A。',
      '易错点：若对根式直接用 $\\sqrt{1\\pm x^{2}}\\approx 1$ 作低阶近似，会得到 $\\alpha\\approx 0$ 而误判为高阶无穷小；等价无穷小替换必须整体到主项，差值型要先用有理化或 Taylor 展开。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-1-10-x2',
    sectionId: 'tj-1-10',
    difficulty: 'exam',
    kind: 'proof',
    stem: '设 $f$ 在 $[0,1]$ 上连续，且 $f(0)=f(1)$。证明：存在 $\\xi\\in\\left[0,\\dfrac{1}{2}\\right]$，使得 $f(\\xi)=f\\!\\left(\\xi+\\dfrac{1}{2}\\right)$。',
    hint: [
      '令 $F(x)=f(x)-f\\!\\left(x+\\dfrac{1}{2}\\right)$，$x\\in\\left[0,\\dfrac{1}{2}\\right]$，把"两点函数值相等"转化为"$F$ 有零点"。',
      '注意 $F$ 在 $\\left[0,\\dfrac{1}{2}\\right]$ 上连续（由 $f$ 在 $[0,1]$ 上连续及复合保持连续性）。',
      '计算两个端点的值，观察 $F(0)+F\\!\\left(\\dfrac{1}{2}\\right)=0$。',
    ],
    solution: [
      '令 $F(x)=f(x)-f\\!\\left(x+\\dfrac{1}{2}\\right)$，$x\\in\\left[0,\\dfrac{1}{2}\\right]$。因 $f$ 在 $[0,1]$ 上连续，而 $x\\mapsto x+\\dfrac{1}{2}$ 连续且取值于 $\\left[\\dfrac{1}{2},1\\right]\\subset[0,1]$，故 $F$ 在 $\\left[0,\\dfrac{1}{2}\\right]$ 上连续。',
      '计算端点值：$F(0)=f(0)-f\\!\\left(\\dfrac{1}{2}\\right)$，$F\\!\\left(\\dfrac{1}{2}\\right)=f\\!\\left(\\dfrac{1}{2}\\right)-f(1)$。由条件 $f(0)=f(1)$ 得 $F(0)+F\\!\\left(\\dfrac{1}{2}\\right)=f(0)-f(1)=0$，即 $F\\!\\left(\\dfrac{1}{2}\\right)=-F(0)$。',
      '若 $F(0)=0$，则取 $\\xi=0$ 即有 $f(0)=f\\!\\left(\\dfrac{1}{2}\\right)$，结论成立；若 $F\\!\\left(\\dfrac{1}{2}\\right)=0$，则取 $\\xi=\\dfrac{1}{2}$ 亦成立。',
      '否则 $F(0)$ 与 $F\\!\\left(\\dfrac{1}{2}\\right)$ 异号，由闭区间上连续函数的零点定理，存在 $\\xi\\in\\left(0,\\dfrac{1}{2}\\right)$ 使 $F(\\xi)=0$，即 $f(\\xi)=f\\!\\left(\\xi+\\dfrac{1}{2}\\right)$。综上，命题得证。',
    ],
    analysis: [
      '关键方法：作差构造辅助函数，把"函数值相等"化为"辅助函数有零点"，再用零点定理。',
      '定理条件必须交代：$f$ 在闭区间 $[0,1]$ 上连续（保证 $F$ 在 $\\left[0,\\frac{1}{2}\\right]$ 上连续、零点定理可用）；$f(0)=f(1)$ 是使两端值互为相反数的核心条件。',
      '易错点：只写 $F(0)$ 一个端点无法判断符号；忽略 $F\\!\\left(\\frac{1}{2}\\right)=-F(0)$ 的配对关系，导致符号讨论落空；以及未处理端点处零点即 $\\xi=0$ 或 $\\xi=\\frac{1}{2}$ 的情形。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 2 章 导数与微分 ─────────────────────────────────────────────
  {
    id: 'q-tj-2-2-x1',
    sectionId: 'tj-2-2',
    difficulty: 'exam',
    kind: 'choice',
    stem: '设 $f(x)=\\begin{cases}x^{2}\\sin\\dfrac{1}{x},&x\\ne 0,\\\\ 0,&x=0,\\end{cases}$ 则（　）',
    options: [
      '$f\'(0)$ 不存在',
      '$f\'(0)=0$，但 $f\'$ 在 $x=0$ 处不连续',
      '$f\'(0)=0$，且 $f\'$ 在 $x=0$ 处连续',
      '$f\'(0)=1$，且 $f\'$ 在 $x=0$ 处连续',
    ],
    answer: 'B',
    analysis: [
      '在 $x=0$ 处按定义求导：$f\'(0)=\\lim\\limits_{x\\to 0}\\dfrac{x^{2}\\sin\\frac{1}{x}-0}{x}=\\lim\\limits_{x\\to 0}x\\sin\\dfrac{1}{x}=0$（无穷小乘有界量），故可导且导数为 $0$。',
      '当 $x\\ne 0$ 时用乘积法则：$f\'(x)=2x\\sin\\dfrac{1}{x}-\\cos\\dfrac{1}{x}$。',
      '当 $x\\to 0$ 时 $2x\\sin\\dfrac{1}{x}\\to 0$，而 $\\cos\\dfrac{1}{x}$ 在 $-1$ 与 $1$ 之间振荡无极限，故 $\\lim\\limits_{x\\to 0}f\'(x)$ 不存在，$f\'$ 在 $0$ 处不连续。选 B。',
      '本题揭示"函数可导"不能推出"导函数连续"；易错点是误用连续性判别或把振荡项当作趋于 $0$。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-2-4-x2',
    sectionId: 'tj-2-4',
    difficulty: 'exam',
    kind: 'blank',
    stem: '设曲线由参数方程 $x=t-\\sin t,\\ y=1-\\cos t$ 给出，则 $\\left.\\dfrac{d^{2}y}{dx^{2}}\\right|_{t=\\frac{\\pi}{2}}=$____',
    answer: '-1',
    answerLatex: '-1',
    analysis: [
      '一阶导：$\\dfrac{dy}{dx}=\\dfrac{dy/dt}{dx/dt}=\\dfrac{\\sin t}{1-\\cos t}=\\cot\\dfrac{t}{2}$。',
      '二阶导：$\\dfrac{d^{2}y}{dx^{2}}=\\dfrac{\\frac{d}{dt}\\left(\\cot\\frac{t}{2}\\right)}{dx/dt}=\\dfrac{-\\frac{1}{2}\\csc^{2}\\frac{t}{2}}{1-\\cos t}=\\dfrac{-1}{4\\sin^{4}\\frac{t}{2}}$。',
      '代入 $t=\\dfrac{\\pi}{2}$：$\\sin^{2}\\dfrac{\\pi}{4}=\\dfrac{1}{2}$，得 $\\dfrac{d^{2}y}{dx^{2}}=-\\dfrac{1}{4\\cdot\\frac{1}{4}}=-1$。',
      '易错点：求二阶导时只对 $t$ 求导而漏除 $\\dfrac{dx}{dt}$；或把 $\\dfrac{dy}{dx}$ 再对 $x$ 求导时错写成对 $t$ 求导。答案为 $-1$。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 3 章 微分中值定理与导数应用 ────────────────────────────────
  {
    id: 'q-tj-3-1-x1',
    sectionId: 'tj-3-1',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设 $f$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，且 $f(0)=0$，$f(1)=1$。(1) 证明：存在 $c\\in(0,1)$，使 $f(c)=1-c$；(2) 证明：存在互不相同的 $\\xi,\\eta\\in(0,1)$，使 $f\'(\\xi)\\,f\'(\\eta)=1$。',
    hint: [
      '(1) 令 $g(x)=f(x)+x$，则 $f(c)=1-c\\iff g(c)=1$，在 $[0,1]$ 上对 $g$ 用介值定理。',
      '(2) 在 $[0,c]$ 与 $[c,1]$ 上分别对 $f$ 用拉格朗日中值定理。',
      '相乘后利用 $f(c)=1-c$ 化简，注意两个中值点分别落在两个开区间内，故互不相同。',
    ],
    solution: [
      '(1) 令 $g(x)=f(x)+x$。$f$ 与 $x$ 均在 $[0,1]$ 上连续，故 $g$ 在 $[0,1]$ 上连续。又 $g(0)=f(0)+0=0$，$g(1)=f(1)+1=2$，且 $0<1<2$，由介值定理，存在 $c\\in(0,1)$ 使 $g(c)=1$，即 $f(c)=1-c$。',
      '(2) 由 (1) 得 $f(c)=1-c$，其中 $0<c<1$。在 $[0,c]$ 上 $f$ 连续、$(0,c)$ 内可导，由拉格朗日中值定理，存在 $\\xi\\in(0,c)$ 使 $f\'(\\xi)=\\dfrac{f(c)-f(0)}{c-0}=\\dfrac{1-c}{c}$。',
      '同理在 $[c,1]$ 上，存在 $\\eta\\in(c,1)$ 使 $f\'(\\eta)=\\dfrac{f(1)-f(c)}{1-c}=\\dfrac{1-(1-c)}{1-c}=\\dfrac{c}{1-c}$。',
      '两式相乘得 $f\'(\\xi)f\'(\\eta)=\\dfrac{1-c}{c}\\cdot\\dfrac{c}{1-c}=1$。因 $\\xi<c<\\eta$，故 $\\xi\\ne\\eta$，结论成立。',
    ],
    analysis: [
      '关键方法：先用介值定理"定位"分割点 $c$，再用两次拉格朗日中值定理产生两个中值点，这是处理"双中值"问题的标准套路。',
      '定理条件：$f$ 在闭区间连续、开区间可导；介值定理只要求连续，两个中值定理各需在子区间上验证条件。',
      '易错点：企图在单个区间上用一个中值定理得到乘积为 $1$（只能得到单点导数值）；忽略 $\\xi,\\eta$ 分处 $c$ 两侧因而互异；以及把 $f(c)=1-c$ 只当作数值代入而不用于化简分式。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-3-3-x2',
    sectionId: 'tj-3-3',
    difficulty: 'exam',
    kind: 'proof',
    stem: '设 $f$ 在 $[0,1]$ 上二阶可导，$f(0)=f(1)=0$，且 $\\min\\limits_{x\\in[0,1]}f(x)=-1$。证明：存在 $\\xi\\in(0,1)$，使 $f\'\'(\\xi)\\ge 8$。',
    hint: [
      '最小值 $-1$ 必在内部某点 $c$ 取得（因为端点值为 $0$），由费马定理 $f\'(c)=0$。',
      '在 $x=c$ 处写带拉格朗日余项的二阶 Taylor 公式，分别令 $x=0$ 与 $x=1$。',
      '把两个余项相除后利用 $\\max\\{c,1-c\\}\\ge\\dfrac{1}{2}$ 估计下界。',
    ],
    solution: [
      '因 $f(0)=f(1)=0$ 而最小值是 $-1$，故最小值不能在端点取得，存在 $c\\in(0,1)$ 使 $f(c)=-1$，且 $c$ 为极小值点。由费马定理 $f\'(c)=0$。',
      '在 $c$ 处展开：对 $x\\in[0,1]$ 存在介于 $x$ 与 $c$ 之间的 $\\theta_x$，使 $f(x)=f(c)+f\'(c)(x-c)+\\dfrac{f\'\'(\\theta_x)}{2}(x-c)^{2}$。',
      '取 $x=0$：$0=-1+\\dfrac{f\'\'(\\theta_0)}{2}c^{2}$，即 $f\'\'(\\theta_0)=\\dfrac{2}{c^{2}}$；取 $x=1$：$0=-1+\\dfrac{f\'\'(\\theta_1)}{2}(1-c)^{2}$，即 $f\'\'(\\theta_1)=\\dfrac{2}{(1-c)^{2}}$。',
      '由于 $c+(1-c)=1$，必有 $\\max\\{c,1-c\\}\\ge\\dfrac{1}{2}$。若 $c\\ge\\dfrac{1}{2}$，则 $f\'\'(\\theta_0)=\\dfrac{2}{c^{2}}\\ge 8$，取 $\\xi=\\theta_0$；若 $c<\\dfrac{1}{2}$，则 $1-c>\\dfrac{1}{2}$，$f\'\'(\\theta_1)=\\dfrac{2}{(1-c)^{2}}\\ge 8$，取 $\\xi=\\theta_1$。两种情形均有 $\\xi\\in(0,1)$ 使 $f\'\'(\\xi)\\ge 8$。',
    ],
    analysis: [
      '关键方法：极值点导数归零 + 二阶 Taylor 公式在两端点"反向定位"二阶导数值，最后按 $c$ 与 $\\dfrac{1}{2}$ 的大小分类。',
      '定理条件：$f$ 二阶可导（保证 Taylor 公式与费马定理可用）；$f(0)=f(1)=0$ 保证极小值点在内部；最小值 $-1$ 给出具体的常数 $2$。',
      '易错点：误以为 $f\'\'(c)\\ge 8$（$c$ 处只是驻点，二阶导未必达到该界）；未分类讨论而直接断言；忽略 $f\'\'(\\theta_x)$ 的中间点依赖 $x$。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 4 章 不定积分 ─────────────────────────────────────────────
  {
    id: 'q-tj-4-3-x1',
    sectionId: 'tj-4-3',
    difficulty: 'exam',
    kind: 'choice',
    stem: '$\\displaystyle\\int e^{x}\\cos x\\,dx=$（　）',
    options: [
      '$\\dfrac{e^{x}}{2}(\\cos x-\\sin x)+C$',
      '$e^{x}\\sin x+C$',
      '$\\dfrac{e^{x}}{2}(\\cos x+\\sin x)+C$',
      '$\\dfrac{e^{x}}{2}(\\sin x-\\cos x)+C$',
    ],
    answer: 'C',
    analysis: [
      '记 $I=\\int e^{x}\\cos x\\,dx$。取 $u=\\cos x,\\ dv=e^{x}dx$，得 $I=e^{x}\\cos x+\\int e^{x}\\sin x\\,dx$。',
      '再对 $\\int e^{x}\\sin x\\,dx$ 分部：$=e^{x}\\sin x-\\int e^{x}\\cos x\\,dx=e^{x}\\sin x-I$。',
      '代回得 $I=e^{x}\\cos x+e^{x}\\sin x-I$，即 $2I=e^{x}(\\cos x+\\sin x)$，故 $I=\\dfrac{e^{x}}{2}(\\cos x+\\sin x)+C$，选 C。',
      '也可对各选项求导验证：$\\left[\\dfrac{e^{x}}{2}(\\cos x+\\sin x)\\right]\'=\\dfrac{e^{x}}{2}(\\cos x+\\sin x)+\\dfrac{e^{x}}{2}(-\\sin x+\\cos x)=e^{x}\\cos x$。易错点是循环分部后移项时符号写反，或忘记除以 $2$。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-4-4-x2',
    sectionId: 'tj-4-4',
    difficulty: 'exam',
    kind: 'solution',
    stem: '求 $\\displaystyle\\int\\dfrac{2x^{2}+x+2}{(x-1)(x^{2}+1)}\\,dx$。',
    hint: [
      '分母已分解为一次因式与不可约二次因式，设 $\\dfrac{2x^{2}+x+2}{(x-1)(x^{2}+1)}=\\dfrac{A}{x-1}+\\dfrac{Bx+C}{x^{2}+1}$。',
      '去分母后比较 $x^{2},x$ 与常数项系数，解出 $A,B,C$。',
      '把 $\\dfrac{Bx+C}{x^{2}+1}$ 拆为 $\\dfrac{Bx}{x^{2}+1}+\\dfrac{C}{x^{2}+1}$，分别凑微分与用反正切。',
    ],
    solution: [
      '设 $\\dfrac{2x^{2}+x+2}{(x-1)(x^{2}+1)}=\\dfrac{A}{x-1}+\\dfrac{Bx+C}{x^{2}+1}$，去分母得 $2x^{2}+x+2=A(x^{2}+1)+(Bx+C)(x-1)$。',
      '比较系数：$x^{2}$ 项 $A+B=2$；$x$ 项 $-B+C=1$；常数项 $A-C=2$。解得 $B=-\\dfrac{1}{2}$，$A=\\dfrac{5}{2}$，$C=\\dfrac{1}{2}$。',
      '于是原式 $=\\dfrac{5}{2}\\displaystyle\\int\\dfrac{dx}{x-1}-\\dfrac{1}{2}\\int\\dfrac{x}{x^{2}+1}\\,dx+\\dfrac{1}{2}\\int\\dfrac{dx}{x^{2}+1}$。',
      '逐项积分：前两项分别为 $\\dfrac{5}{2}\\ln|x-1|$ 与 $-\\dfrac{1}{4}\\ln(x^{2}+1)$，第三项为 $\\dfrac{1}{2}\\arctan x$。故原式 $=\\dfrac{5}{2}\\ln|x-1|-\\dfrac{1}{4}\\ln(x^{2}+1)+\\dfrac{1}{2}\\arctan x+C$。',
    ],
    analysis: [
      '关键方法：部分分式分解（一次因式配常数分子、不可约二次因式配一次分子）+ 拆项凑微分。',
      '验证：对结果求导，$\\dfrac{5}{2(x-1)}-\\dfrac{x}{2(x^{2}+1)}+\\dfrac{1}{2(x^{2}+1)}$ 通分后正是 $\\dfrac{2x^{2}+x+2}{(x-1)(x^{2}+1)}$（已用数值微分在 $x=-2,-0.5,0.3,2,3.5$ 处复核，误差 $<10^{-9}$）。',
      '易错点：二次因式只设 $\\dfrac{B}{x^{2}+1}$ 而漏掉一次分子；分解后忘记 $\\dfrac{1}{x^{2}+1}$ 的系数 $\\dfrac{1}{2}$；以及对 $\\ln(x^{2}+1)$ 的系数误写成 $-\\dfrac{1}{2}$。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 5 章 定积分 ───────────────────────────────────────────────
  {
    id: 'q-tj-5-2-x1',
    sectionId: 'tj-5-2',
    difficulty: 'exam',
    kind: 'choice',
    stem: '设 $f$ 具有连续导数，$F(x)=\\displaystyle\\int_{0}^{x}(2t-x)f(t)\\,dt$，则 $F\'\'(x)=$（　）',
    options: ['$f(x)$', '$xf(x)$', '$f(x)+xf\'(x)$', '$xf\'(x)$'],
    answer: 'D',
    analysis: [
      '先拆开被积函数中与 $t$ 无关的 $x$：$F(x)=2\\displaystyle\\int_{0}^{x}t f(t)\\,dt-x\\int_{0}^{x}f(t)\\,dt$。',
      '求导得 $F\'(x)=2xf(x)-\\left[\\displaystyle\\int_{0}^{x}f(t)\\,dt+xf(x)\\right]=xf(x)-\\int_{0}^{x}f(t)\\,dt$。',
      '再求导：$F\'\'(x)=f(x)+xf\'(x)-f(x)=xf\'(x)$，选 D。',
      '易错点：把 $x$ 当作常数直接对上限求导，漏掉 $\\left(x\\int_0^{x}f\\right)\'$ 中的 $\\int_0^{x}f$ 项；或对 $xf(x)$ 只求 $f$ 的导而得 $f(x)$。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-5-4-x2',
    sectionId: 'tj-5-4',
    difficulty: 'exam',
    kind: 'blank',
    stem: '反常积分 $\\displaystyle\\int_{0}^{+\\infty}\\dfrac{dx}{1+e^{x}}$ 的值为____',
    answer: 'ln2',
    accept: ['ln(2)'],
    answerLatex: '\\ln 2',
    analysis: [
      '令 $u=e^{x}$，则 $dx=\\dfrac{du}{u}$，$x:0\\to+\\infty$ 对应 $u:1\\to+\\infty$，积分化为 $\\displaystyle\\int_{1}^{+\\infty}\\dfrac{du}{u(1+u)}$。',
      '部分分式 $\\dfrac{1}{u(1+u)}=\\dfrac{1}{u}-\\dfrac{1}{1+u}$，故原函数为 $\\ln\\dfrac{u}{1+u}=\\ln\\dfrac{e^{x}}{1+e^{x}}$（等价写法 $x-\\ln(1+e^{x})$）。',
      '按定义取极限：$\\left[\\ln\\dfrac{e^{x}}{1+e^{x}}\\right]_{0}^{+\\infty}=0-\\ln\\dfrac{1}{2}=\\ln 2\\approx 0.693$。',
      '易错点：若把原函数写成 $\\ln(1+e^{x})$，代入上限时误以为发散；正确做法是先化成有界形式 $\\ln\\frac{e^{x}}{1+e^{x}}$ 再取极限。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 6 章 定积分的应用 ──────────────────────────────────────────
  {
    id: 'q-tj-6-2-x1',
    sectionId: 'tj-6-2',
    difficulty: 'exam',
    kind: 'choice',
    stem: '摆线 $\\begin{cases}x=a(t-\\sin t),\\\\ y=a(1-\\cos t)\\end{cases}(a>0)$ 的一拱（$0\\le t\\le 2\\pi$）与 $x$ 轴围成的区域绕 $x$ 轴旋转，所得旋转体的体积为（　）',
    options: ['$5\\pi^{2}a^{3}$', '$6\\pi^{2}a^{3}$', '$5\\pi a^{3}$', '$3\\pi^{2}a^{3}$'],
    answer: 'A',
    analysis: [
      '旋转体体积用参数方程公式：$V=\\pi\\displaystyle\\int_{0}^{2\\pi}y^{2}\\,\\dfrac{dx}{dt}\\,dt=\\pi\\int_{0}^{2\\pi}a^{2}(1-\\cos t)^{2}\\cdot a(1-\\cos t)\\,dt=\\pi a^{3}\\int_{0}^{2\\pi}(1-\\cos t)^{3}dt$。',
      '展开 $(1-\\cos t)^{3}=1-3\\cos t+3\\cos^{2}t-\\cos^{3}t$，在 $[0,2\\pi]$ 上逐项积分：$\\int 1=2\\pi$，$\\int\\cos t=0$，$\\int\\cos^{2}t=\\pi$，$\\int\\cos^{3}t=0$，故积分值 $=2\\pi+3\\pi=5\\pi$。',
      '于是 $V=5\\pi^{2}a^{3}$，选 A。',
      '易错点：漏乘 $\\dfrac{dx}{dt}=a(1-\\cos t)$（直接对 $y^{2}$ 关于 $t$ 积分）；把 $\\int_0^{2\\pi}\\cos^{2}t\\,dt$ 误算为 $0$；以及把 $5\\pi$ 当成最终体积而漏掉外层 $\\pi a^{3}$。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-6-3-x2',
    sectionId: 'tj-6-3',
    difficulty: 'exam',
    kind: 'solution',
    stem: '一半圆形闸门竖直置于水中，其直径与水面齐平，半径 $R=2\\,$m。求闸门一侧所受的水压力（水的密度 $\\rho=10^{3}\\,$kg/m$^{3}$，重力加速度 $g=9.8\\,$m/s$^{2}$）。',
    hint: [
      '取圆心为原点、$y$ 轴竖直向下，则闸门区域为 $x^{2}+y^{2}\\le 4,\\ y\\ge 0$，深度即 $y$。',
      '在深度 $y$ 处取水平窄条，条带长 $2\\sqrt{4-y^{2}}$，面积元素 $dS=2\\sqrt{4-y^{2}}\\,dy$。',
      '压力元素 $dP=\\rho g\\,y\\,dS$，在 $[0,2]$ 上积分，用代换 $u=4-y^{2}$。',
    ],
    solution: [
      '建立坐标系：圆心在原点，$y$ 轴竖直向下。闸门为半圆域 $x^{2}+y^{2}\\le 4,\\ y\\ge 0$，深度为 $y$，宽度为 $2\\sqrt{4-y^{2}}$。',
      '压强为 $\\rho g y$，故压力元素 $dP=\\rho g\\,y\\cdot 2\\sqrt{4-y^{2}}\\,dy$，积分区间 $y\\in[0,2]$（$y=2$ 为闸门最低点）。',
      '计算：$P=2\\rho g\\displaystyle\\int_{0}^{2}y\\sqrt{4-y^{2}}\\,dy$。令 $u=4-y^{2}$，$du=-2y\\,dy$，得 $\\displaystyle\\int_{0}^{2}y\\sqrt{4-y^{2}}\\,dy=\\dfrac{1}{2}\\int_{0}^{4}u^{1/2}du=\\dfrac{1}{2}\\cdot\\dfrac{2}{3}\\cdot 8=\\dfrac{8}{3}$。',
      '故 $P=2\\rho g\\cdot\\dfrac{8}{3}=\\dfrac{16}{3}\\rho g=\\dfrac{16}{3}\\times 10^{3}\\times 9.8\\approx 5.23\\times 10^{4}\\,$N，方向垂直于闸门。',
    ],
    analysis: [
      '关键方法：微元法（分割—近似—求和—取极限）+ 换元积分；深度取 $y$ 是因为直径与水面齐平。',
      '结果核查：半圆面积 $2\\pi\\approx 6.28\\,$m$^{2}$，形心深度 $\\dfrac{4R}{3\\pi}\\approx 0.849\\,$m，用形心公式 $P=\\rho g\\bar y\\cdot A$ 得 $10^{3}\\times 9.8\\times 0.849\\times 6.283\\approx 5.23\\times10^{4}\\,$N，与积分结果一致。',
      '易错点：把深度写成 $(2-y)$（那是把水面放在 $y=2$ 的错误坐标）；漏掉窄条长度中的因子 $2$；以及把 $g$ 与 $\\rho$ 的数值单位混算。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 7 章 微分方程 ─────────────────────────────────────────────
  {
    id: 'q-tj-7-4-x1',
    sectionId: 'tj-7-4',
    difficulty: 'exam',
    kind: 'solution',
    stem: '一容器内盛有 $100\\,$L 盐水，其中含盐 $10\\,$kg。现以 $3\\,$L/min 的速率注入浓度为 $c\\,$kg/L 的盐水，同时以 $3\\,$L/min 的速率放出搅拌均匀的盐水，液面保持不变。(1) 求 $t$ 时刻容器内的含盐量 $m(t)$；(2) 就参数 $c$ 讨论长期含盐量。',
    hint: [
      '含盐量的变化率 = 注入速率 − 流出速率，注意流出浓度等于当时容器内浓度 $\\dfrac{m}{100}$。',
      '得到一阶线性方程 $m\'+0.03m=3c$，用通解公式或先求齐次解再求特解。',
      '代入 $m(0)=10$ 定常数，再令 $t\\to+\\infty$ 讨论极限与 $c$ 的关系。',
    ],
    solution: [
      '建模：注入带入盐 $3c\\,$kg/min，流出带走盐 $3\\cdot\\dfrac{m(t)}{100}=\\dfrac{3m}{100}\\,$kg/min，故 $\\dfrac{dm}{dt}=3c-\\dfrac{3}{100}m$，即 $m\'+0.03m=3c$，初值 $m(0)=10$。',
      '这是一阶线性方程，$P(t)=0.03$，$Q(t)=3c$。由通解公式 $m=e^{-0.03t}\\left[\\displaystyle\\int 3c\\,e^{0.03t}dt+C\\right]=100c+Ce^{-0.03t}$。',
      '代入 $m(0)=100c+C=10$ 得 $C=10-100c$，故 $m(t)=100c+(10-100c)e^{-0.03t}$。',
      '(2) 因 $e^{-0.03t}\\to 0$，故 $\\lim\\limits_{t\\to+\\infty}m(t)=100c$：长期含盐量只由注入液浓度决定，与初始含盐量 $10\\,$kg 无关。当 $c>0.1$ 时含盐量单调增，$c<0.1$ 时单调减，$c=0.1$ 时保持 $10\\,$kg 不变；例如 $c=0.5$ 时 $m=50-40e^{-0.03t}\\to 50\\,$kg。',
    ],
    analysis: [
      '关键方法：一阶线性微分方程建模（"输入−输出"平衡）+ 通解公式 + 参数讨论。',
      '独立验证：把 $m=100c+(10-100c)e^{-0.03t}$ 代回方程，在 $t=0,10,50$ 处残差 $<10^{-9}$；且 $m(0)=10$、$m(\\infty)=50$（$c=0.5$）均与物理直觉一致。',
      '易错点：把流出速率写成 $3c$（流出浓度应为 $\\dfrac{m}{100}$）；忽略"液面不变"从而体积恒为 $100\\,$L；讨论时只说"趋于 $100c$"而不指出与初值无关、以及单调性随 $c$ 的变化。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-7-7-x2',
    sectionId: 'tj-7-7',
    difficulty: 'exam',
    kind: 'blank',
    stem: '设 $y=y(x)$ 是初值问题 $y\'\'-3y\'+2y=0,\\ y(0)=0,\\ y\'(0)=1$ 的解，则 $y(\\ln 2)=$____',
    answer: '2',
    answerLatex: '2',
    analysis: [
      '特征方程 $r^{2}-3r+2=(r-1)(r-2)=0$，特征根 $r_1=1,r_2=2$ 为相异实根，通解 $y=C_1e^{x}+C_2e^{2x}$。',
      '由 $y(0)=C_1+C_2=0$，$y\'(0)=C_1+2C_2=1$，解得 $C_2=1,\\ C_1=-1$，故 $y=e^{2x}-e^{x}$。',
      '代入 $x=\\ln 2$：$e^{2\\ln 2}=4$，$e^{\\ln 2}=2$，故 $y(\\ln 2)=4-2=2$。',
      '易错点：把 $e^{2\\ln 2}$ 算成 $2e^{2}$ 或 $4\\ln 2$；初值条件代入时把 $y\'$ 的常数项算错（$C_1+2C_2$ 而非 $C_1+C_2$）。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 8 章 向量代数与空间解析几何 ────────────────────────────────
  {
    id: 'q-tj-8-4-x1',
    sectionId: 'tj-8-4',
    difficulty: 'exam',
    kind: 'choice',
    stem: '设直线 $L:\\dfrac{x-1}{1}=\\dfrac{y}{a}=\\dfrac{z+1}{-1}$ 与平面 $\\pi:x+2y-z=3$ 平行且不相交，则 $a=$（　）',
    options: ['$0$', '$-1$', '$1$', '$2$'],
    answer: 'B',
    analysis: [
      '$L$ 的方向向量 $\\vec s=(1,a,-1)$，$\\pi$ 的法向量 $\\vec n=(1,2,-1)$。$L$ 与 $\\pi$ 平行（或在其内）$\\iff \\vec s\\cdot\\vec n=0$，即 $1+2a+1=0$，得 $a=-1$。',
      '再排除 $L\\subset\\pi$：当 $a=-1$ 时，$L$ 上取点 $M_0(1,0,-1)$，代入平面方程左端 $1+2\\cdot 0-(-1)=2\\ne 3$，故 $M_0\\notin\\pi$，$L$ 与 $\\pi$ 平行且不相交。',
      '因此 $a=-1$，选 B。',
      '易错点：只解 $\\vec s\\cdot\\vec n=0$ 而不检验点是否在平面上（否则无法区分"平行"与"直线在平面内"）；把方向向量与法向量的点积条件与"垂直"条件混淆（垂直应要求 $\\vec s\\parallel\\vec n$）。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-8-2-x2',
    sectionId: 'tj-8-2',
    difficulty: 'exam',
    kind: 'blank',
    stem: '以向量 $\\vec a=(1,2,3)$，$\\vec b=(2,-1,1)$，$\\vec c=(1,1,4)$ 为共点棱的四面体的体积为____',
    answer: '5/3',
    answerLatex: '\\dfrac{5}{3}',
    analysis: [
      '四面体体积 $V=\\dfrac{1}{6}\\left|(\\vec a\\times\\vec b)\\cdot\\vec c\\right|$，即混合积绝对值的六分之一。',
      '先算 $\\vec b\\times\\vec c=\\begin{vmatrix}\\vec i&\\vec j&\\vec k\\\\ 2&-1&1\\\\ 1&1&4\\end{vmatrix}=(-5,-7,3)$。',
      '混合积 $(\\vec a,\\vec b,\\vec c)=\\vec a\\cdot(\\vec b\\times\\vec c)=1\\cdot(-5)+2\\cdot(-7)+3\\cdot3=-10$。',
      '故 $V=\\dfrac{1}{6}|-10|=\\dfrac{5}{3}$。易错点：忘记除以 $6$（那是平行六面体体积 $10$）；不取绝对值导致负体积；或把混合积的行列式行序写错。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 9 章 多元函数微分法及其应用 ────────────────────────────────
  {
    id: 'q-tj-9-7-x1',
    sectionId: 'tj-9-7',
    difficulty: 'exam',
    kind: 'choice',
    stem: '函数 $f(x,y)=x^{2}+y^{2}-4x+2y$ 在点 $(1,1)$ 处方向导数的最大值以及取得该最大值的方向依次为（　）',
    options: [
      '$2\\sqrt{5}$，方向 $(1,-2)$',
      '$\\sqrt{5}$，方向 $(-1,2)$',
      '$2\\sqrt{5}$，方向 $(-1,2)$',
      '$4$，方向 $(-1,2)$',
    ],
    answer: 'C',
    analysis: [
      '梯度：$\\nabla f=(2x-4,\\ 2y+2)$，在 $(1,1)$ 处 $\\nabla f(1,1)=(-2,4)$。',
      '方向导数沿梯度方向取最大值，最大值为 $|\\nabla f|=2\\sqrt{5}$；取得最大值的方向为 $\\nabla f$ 的方向，即 $(-2,4)$ 的方向，等价地写为 $(-1,2)$。',
      '故最大值 $2\\sqrt{5}$、方向 $(-1,2)$，选 C。',
      '易错点：把最大值误算为 $|\\nabla f|^{2}=20$ 或漏开方得 $\\sqrt{5}$；把方向写成 $(1,-2)$（梯度反向，此时取最小值 $-2\\sqrt{5}$）；选项 D 的 $4$ 来自把方向向量当单位向量直接作内积。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-9-8-x2',
    sectionId: 'tj-9-8',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设 $a>0$，求 $f(x,y)=xy$ 在椭圆 $x^{2}+4y^{2}=a^{2}$ 上的最大值与最小值；并由此证明：对任意实数 $x,y$，有 $|xy|\\le\\dfrac{x^{2}+4y^{2}}{4}$。',
    hint: [
      '椭圆 $x^{2}+4y^{2}=a^{2}$ 是有界闭集，$f$ 连续，故最值存在，用拉格朗日乘数法求驻点。',
      '令 $L=xy+\\lambda(x^{2}+4y^{2}-a^{2})$，解 $L_x=L_y=0$ 与约束，注意 $x,y$ 均不为零，从而 $\\lambda=\\pm\\dfrac{1}{4}$。',
      '比较各驻点的函数值；证明不等式时，把任意 $(x,y)\\ne(0,0)$ 按比例"缩放到"该椭圆上。',
    ],
    solution: [
      '令 $L(x,y,\\lambda)=xy+\\lambda(x^{2}+4y^{2}-a^{2})$，则 $L_x=y+2\\lambda x=0$，$L_y=x+8\\lambda y=0$，连同约束 $x^{2}+4y^{2}=a^{2}$。',
      '由 $a>0$ 知 $x,y$ 不能为零（否则另一点也为零，不满足约束）。两式相除得 $\\dfrac{y}{x}=\\dfrac{2\\lambda x}{8\\lambda y}=\\dfrac{x}{4y}$，即 $4y^{2}=x^{2}$，也就是 $y=\\pm\\dfrac{x}{2}$。代回约束得 $x^{2}+x^{2}=a^{2}$，$x=\\pm\\dfrac{a}{\\sqrt 2}$。',
      '四个驻点：当 $y=\\dfrac{x}{2}$ 时 $(x,y)=\\left(\\pm\\dfrac{a}{\\sqrt2},\\pm\\dfrac{a}{2\\sqrt2}\\right)$（同号），$f=\\dfrac{a^{2}}{4}$；当 $y=-\\dfrac{x}{2}$ 时 $f=-\\dfrac{a^{2}}{4}$。由最值存在性，最大值为 $\\dfrac{a^{2}}{4}$，最小值为 $-\\dfrac{a^{2}}{4}$。',
      '证明不等式：任取 $(x,y)\\ne(0,0)$，令 $r=\\sqrt{x^{2}+4y^{2}}>0$。则点 $\\left(\\dfrac{ax}{r},\\dfrac{ay}{r}\\right)$ 满足 $\\left(\\dfrac{ax}{r}\\right)^{2}+4\\left(\\dfrac{ay}{r}\\right)^{2}=\\dfrac{a^{2}(x^{2}+4y^{2})}{r^{2}}=a^{2}$，在椭圆上，故 $\\left|\\dfrac{ax}{r}\\cdot\\dfrac{ay}{r}\\right|\\le\\dfrac{a^{2}}{4}$，即 $\\dfrac{a^{2}|xy|}{r^{2}}\\le\\dfrac{a^{2}}{4}$，从而 $|xy|\\le\\dfrac{r^{2}}{4}=\\dfrac{x^{2}+4y^{2}}{4}$；$(x,y)=(0,0)$ 时显然成立。',
    ],
    analysis: [
      '关键方法：约束最值的拉格朗日乘数法（先解比例关系再代约束）+ 用最值结论证明二元不等式（缩放技巧）。',
      '独立验证：取 $a=2$，驻点 $(\\sqrt2,\\pm\\sqrt2/2)$ 满足约束 $2+4\\cdot\\frac{1}{2}=4=a^{2}$，$f=\\pm1=\\pm\\frac{a^{2}}{4}$；对 $x^{2}+4y^{2}=1$ 上取 $2\\times10^{5}$ 个点扫描，$xy$ 的数值最大值 $0.250000$，与 $\\dfrac{a^{2}}{4}$ 一致。也可用均值不等式 $x^{2}+4y^{2}\\ge 4|xy|$ 直接校核。',
      '易错点：漏掉 $\\lambda$ 的两个符号对应两组驻点；未经最值存在性论证就断言最大值；证明不等式时直接令 $a=1$（失去一般性）或把缩放方向搞反（把椭圆上的点放大到 $(x,y)$）。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 10 章 重积分 ─────────────────────────────────────────────
  {
    id: 'q-tj-10-2-x2',
    sectionId: 'tj-10-2',
    difficulty: 'exam',
    kind: 'blank',
    stem: '设 $D=\\{(x,y)\\mid |x|+|y|\\le 1\\}$，则 $\\displaystyle\\iint_{D}(x+y)^{2}\\,d\\sigma=$____',
    answer: '2/3',
    answerLatex: '\\dfrac{2}{3}',
    analysis: [
      '展开：$\\displaystyle\\iint_D(x+y)^{2}d\\sigma=\\iint_D x^{2}d\\sigma+2\\iint_D xy\\,d\\sigma+\\iint_D y^{2}d\\sigma$。',
      '$D$ 关于 $y$ 轴对称而 $xy$ 关于 $x$ 为奇函数，故 $\\iint_D xy\\,d\\sigma=0$；又 $D$ 关于直线 $y=x$ 对称，故 $\\iint_D x^{2}d\\sigma=\\iint_D y^{2}d\\sigma$。',
      '计算 $\\iint_D x^{2}d\\sigma=\\displaystyle\\int_{-1}^{1}x^{2}\\cdot 2(1-|x|)\\,dx=4\\int_{0}^{1}x^{2}(1-x)\\,dx=4\\left(\\dfrac{1}{3}-\\dfrac{1}{4}\\right)=\\dfrac{1}{3}$。',
      '故原式 $=\\dfrac{1}{3}+0+\\dfrac{1}{3}=\\dfrac{2}{3}$。易错点：用极坐标（区域边界 $|x|+|y|=1$ 不是圆弧，$r$ 的上限随 $\\theta$ 变化，容易写错）；或漏掉交叉项为零的对称性论证。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-10-3-x1',
    sectionId: 'tj-10-3',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设 $\\Omega$ 是由旋转抛物面 $z=\\dfrac{1}{2}(x^{2}+y^{2})$ 与平面 $z=2$ 所围成的闭区域，密度均匀。求 $\\Omega$ 的体积 $V$ 及质心的竖坐标 $\\bar z$。',
    hint: [
      '用柱坐标：抛物面为 $z=\\dfrac{r^{2}}{2}$，交线 $\\dfrac{r^{2}}{2}=2$ 给出 $r=2$，故 $0\\le r\\le 2$，$\\dfrac{r^{2}}{2}\\le z\\le 2$。',
      '$V=\\iiint_\\Omega dV$，$\\bar z=\\dfrac{1}{V}\\iiint_\\Omega z\\,dV$；由对称性 $\\bar x=\\bar y=0$。',
      '注意 $z$ 的积分上下限顺序（下曲面是抛物面，上曲面是平面），且体积元为 $r\\,dz\\,dr\\,d\\theta$。',
    ],
    solution: [
      '抛物面与平面交于 $\\dfrac{r^{2}}{2}=2$，即 $r=2$。投影区域为 $x^{2}+y^{2}\\le 4$，$\\Omega$ 在柱坐标下为 $0\\le\\theta\\le 2\\pi$，$0\\le r\\le 2$，$\\dfrac{r^{2}}{2}\\le z\\le 2$。',
      '$V=\\displaystyle\\int_{0}^{2\\pi}d\\theta\\int_{0}^{2}r\\,dr\\int_{r^{2}/2}^{2}dz=2\\pi\\int_{0}^{2}r\\left(2-\\dfrac{r^{2}}{2}\\right)dr=2\\pi\\left[r^{2}-\\dfrac{r^{4}}{8}\\right]_{0}^{2}=2\\pi(4-2)=4\\pi$。',
      '计算 $\\iiint_\\Omega z\\,dV=\\displaystyle\\int_{0}^{2\\pi}d\\theta\\int_{0}^{2}r\\,dr\\int_{r^{2}/2}^{2}z\\,dz=2\\pi\\int_{0}^{2}r\\cdot\\dfrac{1}{2}\\left(4-\\dfrac{r^{4}}{4}\\right)dr$，即 $\\pi\\displaystyle\\int_{0}^{2}\\left(2r-\\dfrac{r^{5}}{8}\\right)dr=\\pi\\left(4-\\dfrac{4}{3}\\right)=\\dfrac{16\\pi}{3}$（其中 $\\int_0^2\\frac{r^{5}}{8}dr=\\frac{64}{48}=\\frac{4}{3}$）。',
      '故 $\\bar z=\\dfrac{1}{V}\\iiint_\\Omega z\\,dV=\\dfrac{16\\pi/3}{4\\pi}=\\dfrac{4}{3}$。又由区域关于 $z$ 轴的旋转对称性 $\\bar x=\\bar y=0$，质心为 $\\left(0,0,\\dfrac{4}{3}\\right)$，位于 $\\Omega$ 内部（$\\dfrac{4}{3}<2$）。',
    ],
    analysis: [
      '关键方法：柱坐标下"先 $z$ 后 $r$"的积分次序 + 质心公式；对称性用于判定水平坐标为零。',
      '独立验证：$V=4\\pi\\approx12.566$ 与数值积分一致（$2\\pi\\int_0^2 r(2-\\frac{r^2}{2})dr=12.56637$）；$\\bar z=4/3\\approx1.333$ 与"下窄上宽、质心偏上但低于中点 $1.4$ 附近"的几何直觉相符。另可用薄片法复核：截面圆盘 $A(z)=\\pi r^{2}=2\\pi z$，则 $V=\\int_0^2 2\\pi z\\,dz=4\\pi$ ✓。',
      '易错点：把上下限写成 $0\\le z\\le\\dfrac{r^{2}}{2}$（曲面与平面颠倒）；遗漏体积元中的 $r$；对 $\\int z\\,dz$ 计算时把 $\\left.\\dfrac{z^{2}}{2}\\right|$ 的系数 $\\dfrac{1}{2}$ 丢掉。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 11 章 曲线积分与曲面积分 ──────────────────────────────────
  {
    id: 'q-tj-11-3-x2',
    sectionId: 'tj-11-3',
    difficulty: 'exam',
    kind: 'proof',
    stem: '设 $P(x,y),Q(x,y)$ 在单连通区域 $D$ 内具有连续的一阶偏导数。证明：曲线积分 $\\displaystyle\\int_{L}P\\,dx+Q\\,dy$ 在 $D$ 内与路径无关的充要条件是 $\\dfrac{\\partial P}{\\partial y}=\\dfrac{\\partial Q}{\\partial x}$ 在 $D$ 内恒成立。',
    hint: [
      '必要性：与路径无关 $\\Rightarrow$ 沿 $D$ 内任一闭曲线积分为零；取边平行于坐标轴的小矩形回路 $\\Gamma$，用格林公式。',
      '由 $\\oint_\\Gamma Pdx+Qdy=\\iint_{R}\\left(\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}\\right)d\\sigma=0$ 对任意小矩形成立，配合偏导数连续，推出被积函数恒为零。',
      '充分性：$\\dfrac{\\partial Q}{\\partial x}=\\dfrac{\\partial P}{\\partial y}$ 时任一闭曲线所围区域（单连通保证在 $D$ 内）上的二重积分为零，故闭路积分为零，任取两点两条路径即构成闭曲线。',
    ],
    solution: [
      '必要性：设积分与路径无关，则对 $D$ 内任一闭曲线 $C$ 有 $\\oint_C Pdx+Qdy=0$。任取 $D$ 内一点 $(x_0,y_0)$ 及充分小的 $h,k$，取以 $(x_0,y_0)$ 为左下顶点、边长为 $h,k$ 的坐标矩形 $R$，其边界 $\\Gamma\\subset D$（$D$ 为开区域）。由格林公式 $0=\\oint_\\Gamma Pdx+Qdy=\\iint_R\\left(\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}\\right)d\\sigma$。',
      '由积分中值定理，存在 $(\\xi,\\eta)\\in R$ 使 $\\left(\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}\\right)\\Big|_{(\\xi,\\eta)}\\cdot hk=0$。令 $h,k\\to 0^{+}$，由偏导数连续知 $\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}$ 在 $(x_0,y_0)$ 处为零；由 $(x_0,y_0)$ 的任意性，该等式在 $D$ 内恒成立。',
      '充分性：设 $\\dfrac{\\partial Q}{\\partial x}=\\dfrac{\\partial P}{\\partial y}$ 在 $D$ 内恒成立。对 $D$ 内任一有向闭曲线 $C$（用有限条辅助线把它分成若干条简单闭曲线之并，每条所围区域含于 $D$，这正用到单连通性），对每一块用格林公式，被积函数为零，故 $\\oint_C Pdx+Qdy=0$。',
      '于是任取 $A,B\\in D$ 及两条以 $A$ 为起点、$B$ 为终点的路径 $L_1,L_2$，则 $L_1\\cup L_2^{-}$ 为闭曲线，$\\int_{L_1}-\\int_{L_2}=\\oint_{L_1\\cup L_2^{-}}Pdx+Qdy=0$，即 $\\int_{L_1}=\\int_{L_2}$，积分与路径无关。',
    ],
    analysis: [
      '关键方法：格林公式 + 积分中值定理 + 偏导数连续（用于取极限）；充分性依赖单连通，把一般闭曲线分割为所围区域含于 $D$ 的简单闭曲线。',
      '条件不可减弱：取 $D=\\{(x,y)\\mid (x,y)\\ne(0,0)\\}$（非单连通），$P=\\dfrac{-y}{x^{2}+y^{2}}$，$Q=\\dfrac{x}{x^{2}+y^{2}}$，可验证 $\\dfrac{\\partial P}{\\partial y}=\\dfrac{\\partial Q}{\\partial x}$ 在 $D$ 内处处成立，但绕原点的单位圆上 $\\oint Pdx+Qdy=2\\pi\\ne0$，说明"单连通"不能省略。',
      '易错点：只在"两条路径围成的区域"上用一个格林公式而不讨论一般闭曲线；必要性中直接对任意闭曲线（未必光滑或未必围成含于 $D$ 的区域）套用格林公式；忽略"偏导数连续"这一取极限的前提。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-11-6-x1',
    sectionId: 'tj-11-6',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设 $\\Sigma$ 为抛物面 $z=1-x^{2}-y^{2}\\ (z\\ge 0)$ 的上侧，$\\vec F=(x,\\ y,\\ z^{2})$。计算曲面积分 $I=\\displaystyle\\iint_{\\Sigma}\\vec F\\cdot d\\vec S$。',
    hint: [
      '补充平面 $\\Sigma_1:\\ z=0,\\ x^{2}+y^{2}\\le 1$，取下侧，使 $\\Sigma+\\Sigma_1$ 成为闭曲面，围成 $\\Omega$。',
      '对闭曲面用高斯公式：$I+I_1=\\iiint_{\\Omega}\\operatorname{div}\\vec F\\,dV$，其中 $\\operatorname{div}\\vec F=2+2z$。',
      '在 $\\Sigma_1$ 上 $z=0$、外法向为 $(0,0,-1)$，被积函数 $\\vec F\\cdot\\vec n=-z^{2}=0$，故 $I_1=0$。',
    ],
    solution: [
      '取 $\\Sigma_1$ 为平面 $z=0$ 上圆盘 $x^{2}+y^{2}\\le 1$，取**下**侧；则 $\\Sigma+\\Sigma_1$ 为闭曲面的外侧（$\\Omega$ 的外法向），$\\Omega$ 为 $0\\le z\\le 1-r^{2}$，$r\\le 1$。',
      '$\\operatorname{div}\\vec F=\\dfrac{\\partial x}{\\partial x}+\\dfrac{\\partial y}{\\partial y}+\\dfrac{\\partial z^{2}}{\\partial z}=2+2z$。由高斯公式 $I+I_1=\\iiint_\\Omega(2+2z)\\,dV$。',
      '柱坐标计算：$V_\\Omega=\\displaystyle\\int_0^{2\\pi}d\\theta\\int_0^1 r(1-r^{2})dr=2\\pi\\left(\\dfrac{1}{2}-\\dfrac{1}{4}\\right)=\\dfrac{\\pi}{2}$；$\\iiint_\\Omega z\\,dV=\\int_0^{2\\pi}d\\theta\\int_0^1 r\\cdot\\dfrac{(1-r^{2})^{2}}{2}dr=\\pi\\int_0^1 r(1-r^{2})^{2}dr=\\pi\\cdot\\dfrac{1}{6}=\\dfrac{\\pi}{6}$。',
      '故 $\\iiint_\\Omega(2+2z)dV=2\\cdot\\dfrac{\\pi}{2}+2\\cdot\\dfrac{\\pi}{6}=\\pi+\\dfrac{\\pi}{3}=\\dfrac{4\\pi}{3}$。在 $\\Sigma_1$ 上 $z=0$，$\\vec n=(0,0,-1)$，$\\vec F\\cdot\\vec n=-z^{2}=0$，故 $I_1=0$，于是 $I=\\dfrac{4\\pi}{3}$。',
    ],
    analysis: [
      '关键方法：补面 + 高斯公式；补面的方向必须与"围成区域的外法向"配套（此处取下侧），否则符号相反。',
      '独立验证：改用直接投影，$I=\\displaystyle\\iint_{D}\\left[2x^{2}+2y^{2}+(1-r^{2})^{2}\\right]dxdy$，其中 $\\iint_D 2(x^{2}+y^{2})d\\sigma=2\\cdot\\dfrac{\\pi}{2}=\\pi$，$\\iint_D(1-r^{2})^{2}d\\sigma=2\\pi\\int_{0}^{1}(1-r^{2})^{2}r\\,dr=\\dfrac{\\pi}{3}$，合计 $\\dfrac{4\\pi}{3}$，与高斯公式结果一致；参数网格数值求和（$3000\\times 3000$ 点）得 $4.18879$ ✓。',
      '易错点：补面取下侧却按上侧计算导致 $I_1\\ne0$ 的符号错误；把散度算成 $1+1+2z^{2}$；漏掉 $z^{2}$ 项在 $\\Sigma_1$ 上为零的论证；体积分限写成 $0\\le z\\le 1$ 而忽略抛物面上下界。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 12 章 无穷级数 ────────────────────────────────────────────
  {
    id: 'q-tj-12-2-x1',
    sectionId: 'tj-12-2',
    difficulty: 'exam',
    kind: 'choice',
    stem: '下列级数中收敛的是（　）',
    options: [
      '$\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{n}{n^{2}+1}$',
      '$\\displaystyle\\sum_{n=2}^{\\infty}\\dfrac{1}{n\\ln n}$',
      '$\\displaystyle\\sum_{n=1}^{\\infty}(-1)^{n}\\dfrac{n}{n+1}$',
      '$\\displaystyle\\sum_{n=1}^{\\infty}\\left(\\dfrac{n}{2n+1}\\right)^{n}$',
    ],
    answer: 'D',
    analysis: [
      'A：$\\dfrac{n}{n^{2}+1}\\sim\\dfrac{1}{n}$，与调和级数同发散（极限比较判别法），发散。',
      'B：$\\displaystyle\\int_{2}^{+\\infty}\\dfrac{dx}{x\\ln x}=\\lim\\limits_{b\\to+\\infty}\\ln\\ln b-\\ln\\ln 2=+\\infty$，由积分判别法发散（注意它不是 $p$ 级数，$p=1$ 的"对数版"仍发散）。',
      'C：通项 $(-1)^{n}\\dfrac{n}{n+1}$ 的绝对值趋于 $1\\ne 0$，通项不趋于零，由收敛的必要条件知发散（交错级数判别法要求通项单调趋于零，此处不满足）。',
      'D：根值判别法，$\\sqrt[n]{\\left(\\dfrac{n}{2n+1}\\right)^{n}}=\\dfrac{n}{2n+1}\\to\\dfrac{1}{2}<1$，故绝对收敛。选 D。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-tj-12-3-x2',
    sectionId: 'tj-12-3',
    difficulty: 'exam',
    kind: 'solution',
    stem: '求幂级数 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{x^{n}}{n\\cdot 2^{n}}$ 的收敛域与和函数 $S(x)$，并求 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{n}{2^{n}}$。',
    hint: [
      '先由系数比值求收敛半径 $R$，再对端点 $x=\\pm 2$ 分别判别（一端发散、一端条件收敛）。',
      '令 $y=\\dfrac{x}{2}$，利用已知展开 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{y^{n}}{n}=-\\ln(1-y)$，$|y|<1$。',
      '在收敛区间内逐项求导得 $S\'(x)$，注意 $\\displaystyle\\sum\\dfrac{n}{2^{n}}=2S\'(1)$，而不是 $S\'(1)$。',
    ],
    solution: [
      '记 $a_n=\\dfrac{1}{n\\cdot 2^{n}}$，$\\left|\\dfrac{a_{n+1}}{a_{n}}\\right|=\\dfrac{n}{2(n+1)}\\to\\dfrac{1}{2}$，故收敛半径 $R=2$，收敛区间为 $(-2,2)$。',
      '端点 $x=2$：级数为 $\\displaystyle\\sum\\dfrac{1}{n}$，调和级数发散；端点 $x=-2$：级数为 $\\displaystyle\\sum\\dfrac{(-1)^{n}}{n}$，由莱布尼茨判别法条件收敛。故收敛域为 $[-2,2)$。',
      '当 $|x|<2$ 时，令 $y=\\dfrac{x}{2}$，$S(x)=\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{y^{n}}{n}=-\\ln(1-y)=-\\ln\\left(1-\\dfrac{x}{2}\\right)$。由于 $x=-2$ 处级数收敛且 $S$ 在 $x=-2$ 左连续（幂级数在收敛域端点处和函数连续，阿贝尔定理），该式在 $x=-2$ 也成立，即 $S(-2)=-\\ln 2$。',
      '求数项级数：在 $|x|<2$ 内逐项求导，$S\'(x)=\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{n x^{n-1}}{n\\cdot 2^{n}}=\\sum_{n=1}^{\\infty}\\dfrac{x^{n-1}}{2^{n}}=\\dfrac{1}{2}\\cdot\\dfrac{1}{1-x/2}=\\dfrac{1}{2-x}$。于是 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{n}{2^{n}}=2\\sum_{n=1}^{\\infty}\\dfrac{1}{2^{n}}=2S\'(1)=2\\cdot\\dfrac{1}{2-1}=2$。',
    ],
    analysis: [
      '关键方法：比值法求 $R$ + 端点单独判别 + 逐项求导求数项级数之和；核心是"先求导化成几何级数"。',
      '独立验证：$\\sum\\frac{n}{2^{n}}$ 的部分和 $n=200$ 时为 $1.9999999999999998$，与 $2$ 一致；另用 $\\sum n y^{n}=\\frac{y}{(1-y)^{2}}$ 在 $y=\\frac{1}{2}$ 处得 $\\frac{1/2}{1/4}=2$ ✓。和函数在 $x=0.7$ 处 $S(0.7)=0.43078292$，与 $-\\ln 0.65=0.43078292$ 完全吻合。',
      '易错点：把收敛域写成 $(-2,2)$ 而不判别端点（$x=-2$ 属于收敛域）；逐项求导后把 $S\'(1)$ 当答案（差因子 $2$，因为 $S\'(x)$ 的项是 $x^{n-1}/2^{n}$）；积分/求导时忘记 $\\dfrac{1}{2}$ 的系数来源。',
    ],
    source: '考研真题结构变式 · 原创',
  },
]
