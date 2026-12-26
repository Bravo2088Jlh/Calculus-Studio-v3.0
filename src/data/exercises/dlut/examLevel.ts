import type { Exercise } from '../types'

/**
 * 「大连理工大学版高等数学」考研难度（Phase B2）练习。
 * 第 1、2、3、4、7、8、9、10 章每章 2 题，共 16 题；
 * 题型分布：choice 4、blank 4、solution 6、proof 2。
 * 全部为 2019–2026 考研数学一/二/三高数真题结构的原创变式。
 */
export const examLevel: Exercise[] = [
  // ── 第 1 章 极限与连续 ─────────────────────────────────────────────
  {
    id: 'q-dut-1-6-x1',
    sectionId: 'dut-1-6',
    difficulty: 'exam',
    kind: 'choice',
    stem: '设 $f(x)=\\dfrac{x}{1-e^{x/(x-1)}}$，则 $f$ 的间断点为',
    options: [
      '$x=0$ 为可去间断点，$x=1$ 为跳跃间断点',
      '$x=0$ 为跳跃间断点，$x=1$ 为可去间断点',
      '$x=0$ 与 $x=1$ 均为可去间断点',
      '$x=0$ 为无穷间断点，$x=1$ 为振荡间断点',
    ],
    answer: 'A',
    analysis: [
      '先确定定义域：需 $x\\ne1$ 且 $e^{x/(x-1)}\\ne1$，即 $\\dfrac{x}{x-1}\\ne0$，故 $x\\ne0$。间断点只可能是 $x=0$ 与 $x=1$。',
      '$x\\to0$ 时 $\\dfrac{x}{x-1}\\to0$，由 $e^{u}-1\\sim u$ 得 $1-e^{x/(x-1)}\\sim-\\dfrac{x}{x-1}\\sim x$，故 $f(x)\\to1$：极限存在但 $f(0)$ 无定义，$x=0$ 是可去间断点。',
      '$x\\to1^{-}$ 时 $\\dfrac{x}{x-1}\\to-\\infty$，$e^{x/(x-1)}\\to0$，$f(x)\\to1$；$x\\to1^{+}$ 时 $e^{x/(x-1)}\\to+\\infty$，$f(x)\\to0$。左右极限都存在但不相等，$x=1$ 是跳跃间断点。故选 A。',
      '易错点：只看到分母为零就判为无穷间断点；必须分别算左右极限再定类型。$x\\to1^{+}$ 时分子 $x\\to1$ 而分母 $\\to-\\infty$，故右极限是 $0$ 而不是无穷大。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-dut-1-4-x2',
    sectionId: 'dut-1-4',
    difficulty: 'exam',
    kind: 'blank',
    stem: '已知 $\\lim_{x\\to\\infty}\\left(\\dfrac{x+a}{x-a}\\right)^{x}=e^{4}$，则常数 $a=$ ____。',
    answer: '2',
    answerLatex: '2',
    analysis: [
      '这是 $1^{\\infty}$ 型极限：$\\dfrac{x+a}{x-a}=1+\\dfrac{2a}{x-a}$。',
      '化为重要极限：$\\left(1+\\dfrac{2a}{x-a}\\right)^{x}=\\left[\\left(1+\\dfrac{2a}{x-a}\\right)^{\\frac{x-a}{2a}}\\right]^{\\frac{2ax}{x-a}}\\to e^{2a}$，因为 $x\\to\\infty$ 时 $\\dfrac{x}{x-a}\\to1$。',
      '由 $e^{2a}=e^{4}$ 得 $a=2$。',
      '$a=0$ 时原极限为 $1=e^{0}$，与通式 $e^{2a}$ 一致，说明上式对 $a=0$ 也成立，无增根或漏根。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 2 章 微分中值定理与导数应用 ───────────────────────────────
  {
    id: 'q-dut-2-7-x1',
    sectionId: 'dut-2-7',
    difficulty: 'exam',
    kind: 'proof',
    stem: '设 $f(x)$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，且 $f(0)=0$，$f(1)=1$。证明：存在 $\\xi,\\eta\\in(0,1)$，$\\xi\\ne\\eta$，使得 $f^{\\prime}(\\xi)f^{\\prime}(\\eta)=1$。',
    hint: [
      '构造辅助函数 $g(x)=f(x)+x-1$，用零点定理找出中间点 $c$，使 $f(c)=1-c$。',
      '在 $[0,c]$ 与 $[c,1]$ 上分别对 $f$ 用拉格朗日中值定理，写出两个导数与割线斜率的关系。',
      '注意 $c\\in(0,1)$，两段区间上的中值点满足 $\\xi<\\eta$，自然互异。',
    ],
    solution: [
      '令 $g(x)=f(x)+x-1$。因 $f$ 在 $[0,1]$ 上连续，$g$ 也连续，且 $g(0)=-1<0$，$g(1)=1>0$。',
      '由零点定理，存在 $c\\in(0,1)$ 使 $g(c)=0$，即 $f(c)=1-c$；由于 $g(0),g(1)$ 均不为零，$c$ 必在开区间内。',
      '在 $[0,c]$ 上，$f$ 连续、在 $(0,c)$ 内可导，由拉格朗日中值定理，存在 $\\xi\\in(0,c)$ 使 $f^{\\prime}(\\xi)=\\dfrac{f(c)-f(0)}{c-0}=\\dfrac{1-c}{c}$。',
      '在 $[c,1]$ 上同理，存在 $\\eta\\in(c,1)$ 使 $f^{\\prime}(\\eta)=\\dfrac{f(1)-f(c)}{1-c}=\\dfrac{c}{1-c}$。',
      '因 $0<c<1$，故 $\\xi<\\eta$，且 $f^{\\prime}(\\xi)f^{\\prime}(\\eta)=\\dfrac{1-c}{c}\\cdot\\dfrac{c}{1-c}=1$，证毕。',
    ],
    analysis: [
      '关键转化：把「两点导数之积为 $1$」拆成两段割线斜率之积，用辅助函数 $f(x)+x-1$ 的零点提供中间点 $c$。',
      '易错点：若 $c$ 取在端点，中值定理所在区间可能退化、两中值点可能重合；正因 $g(0)\\ne0$、$g(1)\\ne0$，$c$ 严格在 $(0,1)$ 内，才有 $\\xi<\\eta$。',
      '两个闭区间上的中值定理条件（端点连续、内部可导）由题设直接满足，答题时须逐一说明，这是存在性证明的规范得分点。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-dut-2-10-x2',
    sectionId: 'dut-2-10',
    difficulty: 'exam',
    kind: 'solution',
    stem: '讨论方程 $\\dfrac{\\ln x}{x}=a$（$x>0$，$a$ 为实参数）的实根个数。',
    hint: [
      '分离参数：令 $\\varphi(x)=\\dfrac{\\ln x}{x}$，研究它的单调性与最大值。',
      '求出 $x\\to0^{+}$ 与 $x\\to+\\infty$ 时 $\\varphi$ 的极限，勾勒图像走势。',
      '按 $a>\\dfrac1e$、$a=\\dfrac1e$、$0<a<\\dfrac1e$、$a\\le0$ 分类计数。',
    ],
    solution: [
      '令 $\\varphi(x)=\\dfrac{\\ln x}{x}\\ (x>0)$，则 $\\varphi^{\\prime}(x)=\\dfrac{1-\\ln x}{x^2}$：当 $0<x<e$ 时 $\\varphi^{\\prime}>0$，$\\varphi$ 严格递增；当 $x>e$ 时 $\\varphi^{\\prime}<0$，$\\varphi$ 严格递减；最大值 $\\varphi(e)=\\dfrac1e$。',
      '极限与端点值：$\\lim_{x\\to0^{+}}\\varphi(x)=-\\infty$，$\\lim_{x\\to+\\infty}\\varphi(x)=0^{+}$，$\\varphi(1)=0$。故 $(0,e]$ 上 $\\varphi$ 从 $-\\infty$ 增到 $\\dfrac1e$，$[e,+\\infty)$ 上从 $\\dfrac1e$ 递减趋于 $0$。',
      '当 $a>\\dfrac1e$：$\\varphi(x)=a$ 无解，实根 $0$ 个。',
      '当 $a=\\dfrac1e$：只在 $x=e$ 处取到，实根 $1$ 个。',
      '当 $0<a<\\dfrac1e$：递增段 $(1,e)$ 内恰一根，递减段 $(e,+\\infty)$ 内恰一根，实根 $2$ 个。',
      '当 $a\\le0$：递减段上 $\\varphi>0$，无根；递增段 $(0,e]$ 上恰有一根（$a<0$ 时在 $(0,1)$ 内，$a=0$ 时即 $x=1$），实根 $1$ 个。',
    ],
    analysis: [
      '参数讨论的标准路径：分离参数 $a=\\varphi(x)$，用导数刻画值域与单调性，再数水平线 $y=a$ 与图像的交点。',
      '易错点：$a\\le0$ 时不要漏掉 $x\\in(0,1]$ 上的根；$a=0$ 的根是 $x=1$，不能重复计数。',
      '结论：$a>\\dfrac1e$ 时 $0$ 个根；$a=\\dfrac1e$ 或 $a\\le0$ 时 $1$ 个根；$0<a<\\dfrac1e$ 时 $2$ 个根。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 3 章 定积分与反常积分 ─────────────────────────────────────
  {
    id: 'q-dut-3-4-x1',
    sectionId: 'dut-3-4',
    difficulty: 'exam',
    kind: 'solution',
    stem: '计算定积分 $I=\\int_0^{\\pi/2}\\dfrac{x}{1+\\sin x+\\cos x}\\,dx$。',
    hint: [
      '作区间再现：令 $x=\\dfrac{\\pi}{2}-t$，把 $x$ 换成 $\\dfrac{\\pi}{2}-x$ 后与原式相加。',
      '分母关于 $\\sin x,\\cos x$ 对称，相加后分子变为 $\\dfrac{\\pi}{2}$，只剩 $\\int_0^{\\pi/2}\\dfrac{dx}{1+\\sin x+\\cos x}$。',
      '用万能代换 $t=\\tan\\dfrac{x}{2}$ 算出该积分。',
    ],
    solution: [
      '令 $x=\\dfrac{\\pi}{2}-t$，则 $\\sin x=\\cos t$，$\\cos x=\\sin t$，$dx=-dt$，故 $I=\\int_0^{\\pi/2}\\dfrac{\\frac{\\pi}{2}-t}{1+\\sin t+\\cos t}\\,dt$。',
      '将两式相加：分母相同，分子相加为 $\\dfrac{\\pi}{2}$，得 $2I=\\dfrac{\\pi}{2}\\int_0^{\\pi/2}\\dfrac{dx}{1+\\sin x+\\cos x}$。',
      '令 $t=\\tan\\dfrac{x}{2}$，则 $\\sin x=\\dfrac{2t}{1+t^2}$，$\\cos x=\\dfrac{1-t^2}{1+t^2}$，$dx=\\dfrac{2\\,dt}{1+t^2}$，且 $1+\\sin x+\\cos x=\\dfrac{2(1+t)}{1+t^2}$。',
      '$x:0\\to\\dfrac{\\pi}{2}$ 对应 $t:0\\to1$，于是 $\\int_0^{\\pi/2}\\dfrac{dx}{1+\\sin x+\\cos x}=\\int_0^1\\dfrac{dt}{1+t}=\\ln2$。',
      '所以 $2I=\\dfrac{\\pi}{2}\\ln2$，即 $I=\\dfrac{\\pi\\ln2}{4}$。',
    ],
    analysis: [
      '方法选择：被积函数含因子 $x$ 且分母关于 $\\sin x,\\cos x$ 对称，区间再现后 $x$ 的权重被「平均掉」，是这类题的首选；直接分部积分会陷入循环。',
      '易错点：万能代换时上下限必须同步换成 $t=0\\to1$；化简 $1+\\sin x+\\cos x=\\dfrac{2(1+t)}{1+t^2}$ 时注意通分。',
      '估值校验：由 $1\\le1+\\sin x+\\cos x\\le1+\\sqrt2$ 得 $\\dfrac{\\pi^2}{8(1+\\sqrt2)}<I<\\dfrac{\\pi^2}{8}$，而 $\\dfrac{\\pi\\ln2}{4}\\approx0.544$ 正落在其中。',
    ],
    answerLatex: '\\dfrac{\\pi\\ln2}{4}',
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-dut-3-6-x2',
    sectionId: 'dut-3-6',
    difficulty: 'exam',
    kind: 'blank',
    stem: '$\\int_2^{+\\infty}\\dfrac{dx}{x\\ln^2x}=$ ____。',
    answer: '1/ln2',
    accept: ['1/ln(2)'],
    answerLatex: '\\dfrac{1}{\\ln2}',
    analysis: [
      '令 $u=\\ln x$，则 $du=\\dfrac{dx}{x}$；下限 $x=2$ 对应 $u=\\ln2$，上限 $x\\to+\\infty$ 对应 $u\\to+\\infty$。',
      '原式 $=\\int_{\\ln2}^{+\\infty}\\dfrac{du}{u^2}=\\left[-\\dfrac1u\\right]_{\\ln2}^{+\\infty}=0+\\dfrac{1}{\\ln2}=\\dfrac{1}{\\ln2}$。',
      '按 $p$ 积分判别法，$\\int_2^{+\\infty}\\dfrac{du}{u^p}$ 在 $p=2>1$ 时收敛，与计算结果一致。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 4 章 微分方程 ─────────────────────────────────────────────
  {
    id: 'q-dut-4-4-x1',
    sectionId: 'dut-4-4',
    difficulty: 'exam',
    kind: 'choice',
    stem: '微分方程 $y^{\\prime\\prime}-2y^{\\prime}+2y=e^{x}\\cos x$ 的一个特解应设为',
    options: [
      '$y^{*}=e^{x}(A\\cos x+B\\sin x)$',
      '$y^{*}=xe^{x}(A\\cos x+B\\sin x)$',
      '$y^{*}=x(A\\cos x+B\\sin x)$',
      '$y^{*}=x^{2}e^{x}(A\\cos x+B\\sin x)$',
    ],
    answer: 'B',
    analysis: [
      '特征方程 $r^2-2r+2=0$ 的根为 $r=1\\pm i$。右端 $e^{x}\\cos x$ 对应 $\\alpha\\pm i\\beta=1\\pm i$，恰为特征根（单根），发生共振。',
      '待定系数法：应设 $y^{*}=x^{k}e^{x}(A\\cos x+B\\sin x)$，其中 $k$ 为 $1\\pm i$ 作为特征根的重数，此处 $k=1$，故选 B。',
      '干扰项：A 未乘 $x$（漏判共振）；C 少了指数因子 $e^{x}$；D 把单根误当二重根。',
      '校验：$y=e^{x}\\cos x$ 满足齐次方程 $y^{\\prime\\prime}-2y^{\\prime}+2y=0$，所以 A 型函数不可能成为非齐次方程的特解，必须再乘 $x$。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-dut-4-2-x2',
    sectionId: 'dut-4-2',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设 $f(x)=\\begin{cases}1,&0\\le x<1,\\\\ 0,&x\\ge1.\\end{cases}$ 求初值问题 $y^{\\prime}+y=f(x)$，$y(0)=0$ 在 $[0,+\\infty)$ 上连续、在 $x\\ne1$ 处满足方程的解 $y(x)$。',
    hint: [
      '$f$ 在 $x=1$ 两侧取值不同，分 $0\\le x<1$ 与 $x\\ge1$ 两段分别解一阶线性方程。',
      '第一段用初值 $y(0)=0$ 定常数，第二段用拼接点 $x=1$ 处 $y$ 的连续性定常数。',
      '最后写出分段表达式，并回代检验。',
    ],
    solution: [
      '当 $0\\le x<1$ 时方程为 $y^{\\prime}+y=1$，通解 $y=1+Ce^{-x}$；由 $y(0)=0$ 得 $C=-1$，故 $y=1-e^{-x}$。',
      '当 $x\\ge1$ 时方程为 $y^{\\prime}+y=0$，通解 $y=De^{-x}$。',
      '解在 $x=1$ 处连续：$De^{-1}=1-e^{-1}$，得 $D=e-1$。',
      '故 $y(x)=\\begin{cases}1-e^{-x},&0\\le x<1,\\\\ (e-1)e^{-x},&x\\ge1.\\end{cases}$',
      '检验：$y(1^{-})=y(1^{+})=1-\\dfrac1e$；两段分别满足 $y^{\\prime}+y=1$ 与 $y^{\\prime}+y=0$，且 $y(0)=0$。',
    ],
    analysis: [
      '分段右端项的一阶方程，常数要分段确定：第一段靠初值，第二段靠衔接点连续性，两个条件对应两个常数。',
      '易错点：第二段若继续用 $y(0)=0$ 定常数就错了；$f$ 在 $x=1$ 跳跃，$y^{\\prime}$ 允许跳跃，但 $y$ 必须连续。',
      '补充：$y^{\\prime}_{-}(1)=e^{-1}$，而 $y^{\\prime}_{+}(1)=-(e-1)e^{-1}$，二者不等，故解在 $x=1$ 不可导，这是跳跃型右端项的典型现象。',
    ],
    answerLatex: 'y(x)=\\begin{cases}1-e^{-x},&0\\le x<1\\\\ (e-1)e^{-x},&x\\ge1\\end{cases}',
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 7 章 空间解析几何 ────────────────────────────────────────
  {
    id: 'q-dut-7-3-x1',
    sectionId: 'dut-7-3',
    difficulty: 'exam',
    kind: 'solution',
    stem: '求过直线 $L:\\dfrac{x-1}{1}=\\dfrac{y}{-1}=\\dfrac{z-1}{2}$ 且与平面 $\\pi:x+2y-z+3=0$ 垂直的平面方程。',
    hint: [
      '写出 $L$ 的方向向量 $\\vec s$ 与 $\\pi$ 的法向量 $\\vec n$。',
      '所求平面包含 $L$ 且与 $\\pi$ 垂直，故 $\\vec s$ 与 $\\vec n$ 都平行于所求平面，法向量可取 $\\vec s\\times\\vec n$。',
      '用点法式写出方程，再逐条验证两个几何条件。',
    ],
    solution: [
      '$L$ 过点 $M_0(1,0,1)$，方向向量 $\\vec s=(1,-1,2)$；$\\pi$ 的法向量 $\\vec n=(1,2,-1)$。',
      '所求平面包含 $L$，故 $\\vec s$ 平行于该平面；又与 $\\pi$ 垂直，故 $\\vec n$ 也平行于该平面。取 $\\vec N=\\vec s\\times\\vec n=(1,-1,2)\\times(1,2,-1)=(-3,3,3)$，可化简为 $(1,-1,-1)$。',
      '由点法式：$(x-1)-(y-0)-(z-1)=0$，即 $x-y-z=0$。',
      '验证：$M_0(1,0,1)$ 满足 $1-0-1=0$，且 $\\vec s\\cdot(1,-1,-1)=1+1-2=0$，故整条直线在平面内；又 $\\vec n\\cdot(1,-1,-1)=1-2+1=0$，故两平面垂直。',
    ],
    analysis: [
      '核心是「两个条件各给一个平面内方向」：含直线给 $\\vec s$，与已知平面垂直给 $\\vec n$，法向量取叉积。',
      '易错点：把「与 $\\pi$ 垂直」误读为「与 $\\pi$ 平行」，从而取 $\\vec N=\\vec n$，得到的是与 $\\pi$ 平行的平面。',
      '写方程前把 $\\vec N$ 约简为 $(1,-1,-1)$ 可减少计算量；最后务必回代点、方向、法向量三个条件。',
    ],
    answerLatex: 'x-y-z=0',
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-dut-7-4-x2',
    sectionId: 'dut-7-4',
    difficulty: 'exam',
    kind: 'choice',
    stem: '直线 $L:\\dfrac{x-1}{2}=\\dfrac{y+1}{-1}=\\dfrac{z}{1}$ 与平面 $\\pi:x+y+2z=3$ 的夹角为',
    options: ['$\\dfrac{\\pi}{3}$', '$\\dfrac{\\pi}{4}$', '$\\dfrac{\\pi}{6}$', '$\\arcsin\\dfrac{\\sqrt3}{3}$'],
    answer: 'C',
    analysis: [
      '直线方向 $\\vec s=(2,-1,1)$，平面法向量 $\\vec n=(1,1,2)$。设线面夹角为 $\\theta$，则 $\\sin\\theta=\\dfrac{|\\vec s\\cdot\\vec n|}{|\\vec s||\\vec n|}$。',
      '$\\vec s\\cdot\\vec n=2-1+2=3$，$|\\vec s|=|\\vec n|=\\sqrt6$，故 $\\sin\\theta=\\dfrac{3}{6}=\\dfrac12$。',
      '又 $\\theta\\in\\left[0,\\dfrac{\\pi}{2}\\right]$，所以 $\\theta=\\dfrac{\\pi}{6}$，选 C。',
      '干扰项：误用余弦得 $\\dfrac{\\sqrt3}{2}$ 会选 $\\dfrac{\\pi}{3}$（A）；把 $\\sin\\theta$ 算成 $\\dfrac{\\sqrt3}{3}$ 会选 D。线面角的正弦才是方向向量与法向量夹角的余弦的绝对值。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 8 章 多元函数微分学 ──────────────────────────────────────
  {
    id: 'q-dut-8-5-x1',
    sectionId: 'dut-8-5',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设 $z=z(x,y)$ 由方程 $x^2+y^2+z^2=6$ 在点 $P(1,1,2)$ 的某邻域内确定（取 $z>0$ 的一支）。求 $\\left.\\dfrac{\\partial^2z}{\\partial x^2}\\right|_P$ 与 $\\left.\\dfrac{\\partial^2z}{\\partial x\\partial y}\\right|_P$。',
    hint: [
      '令 $F=x^2+y^2+z^2-6$，先验证 $F_z(P)=2z=4\\ne0$，保证隐函数存在且可微。',
      '由隐函数求导公式得 $z_x=-\\dfrac{x}{z}$，$z_y=-\\dfrac{y}{z}$，先算出 $P$ 点的一阶偏导值。',
      '对 $z_x=-\\dfrac{x}{z}$ 再分别关于 $x$、$y$ 求导，注意 $z$ 仍是 $x,y$ 的函数。',
    ],
    solution: [
      '$F=x^2+y^2+z^2-6$，$F_z=2z$，在 $P(1,1,2)$ 处 $F_z=4\\ne0$，故存在可微的隐函数 $z(x,y)$。',
      '一阶偏导：$z_x=-\\dfrac{F_x}{F_z}=-\\dfrac{x}{z}$，$z_y=-\\dfrac{F_y}{F_z}=-\\dfrac{y}{z}$；在 $P$ 点 $z_x=z_y=-\\dfrac12$。',
      '对 $z_x=-\\dfrac{x}{z}$ 关于 $x$ 求导：$z_{xx}=-\\dfrac{z-xz_x}{z^2}$，代入 $P$ 点得 $z_{xx}=-\\dfrac{2-1\\cdot\\left(-\\frac12\\right)}{4}=-\\dfrac58$。',
      '对 $z_x=-\\dfrac{x}{z}$ 关于 $y$ 求导：$z_{xy}=-x\\cdot\\left(-\\dfrac{z_y}{z^2}\\right)=\\dfrac{xz_y}{z^2}$，代入 $P$ 点得 $z_{xy}=\\dfrac{1\\cdot\\left(-\\frac12\\right)}{4}=-\\dfrac18$。',
      '所以 $\\left.\\dfrac{\\partial^2z}{\\partial x^2}\\right|_P=-\\dfrac58$，$\\left.\\dfrac{\\partial^2z}{\\partial x\\partial y}\\right|_P=-\\dfrac18$。',
    ],
    analysis: [
      '隐函数二阶偏导的基本功：先由 $z_x=-F_x/F_z$ 求一阶，再对 $z_x$ 求导，切勿把 $z$ 当常数。',
      '易错点：求 $z_{xy}$ 时把 $x$ 视为常数，但分母的 $z$ 依赖 $y$；代值前先算出一阶导数值，可显著减少代数错误。',
      '对称性校验：$P$ 点 $x=y$，故 $z_{xx}=z_{yy}=-\\dfrac58$、$z_{xy}=z_{yx}=-\\dfrac18$，与球面方程关于 $x,y$ 的对称性一致。',
    ],
    answerLatex: '\\left.\\dfrac{\\partial^2z}{\\partial x^2}\\right|_P=-\\dfrac58,\\quad \\left.\\dfrac{\\partial^2z}{\\partial x\\partial y}\\right|_P=-\\dfrac18',
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-dut-8-7-x2',
    sectionId: 'dut-8-7',
    difficulty: 'exam',
    kind: 'proof',
    stem: '证明：对任意 $x>0$，$y>0$，有 $x\\ln x+y\\ln y\\ge(x+y)\\ln\\dfrac{x+y}{2}$，并指出等号成立的条件。',
    hint: [
      '固定 $s=x+y$，构造一元辅助函数 $\\varphi(t)=t\\ln t+(s-t)\\ln(s-t)$，$0<t<s$。',
      '求 $\\varphi^{\\prime}(t)=\\ln\\dfrac{t}{s-t}$，判断 $\\varphi$ 在 $\\left(0,\\dfrac s2\\right)$ 与 $\\left(\\dfrac s2,s\\right)$ 上的单调性。',
      '最小值点 $t=\\dfrac s2$ 即 $x=y$，此时取等号。',
    ],
    solution: [
      '记 $s=x+y>0$。对固定的 $s$，令 $\\varphi(t)=t\\ln t+(s-t)\\ln(s-t)$，$0<t<s$，则 $\\varphi^{\\prime}(t)=\\ln t+1-\\left[\\ln(s-t)+1\\right]=\\ln\\dfrac{t}{s-t}$。',
      '当 $0<t<\\dfrac s2$ 时 $\\dfrac{t}{s-t}<1$，$\\varphi^{\\prime}(t)<0$，$\\varphi$ 严格递减；当 $\\dfrac s2<t<s$ 时 $\\varphi^{\\prime}(t)>0$，$\\varphi$ 严格递增。',
      '故 $\\varphi$ 在 $t=\\dfrac s2$ 处取得唯一极小值，也是最小值：$\\varphi\\left(\\dfrac s2\\right)=\\dfrac s2\\ln\\dfrac s2+\\dfrac s2\\ln\\dfrac s2=s\\ln\\dfrac s2=(x+y)\\ln\\dfrac{x+y}{2}$。',
      '取 $t=x$（此时 $s-t=y$），由 $\\varphi(x)\\ge\\varphi\\left(\\dfrac s2\\right)$ 即得所证不等式；等号成立当且仅当 $x=\\dfrac s2=y$。',
    ],
    analysis: [
      '方法选择：二元对称不等式沿直线 $x+y=s$ 化为一元函数 $\\varphi$ 的最值问题，用导数单调性判定最小值，这是处理对称不等式的通用辅助函数法。',
      '易错点：$\\varphi$ 定义在开区间 $(0,s)$ 上，端点不能直接代值；但由 $\\varphi^{\\prime}$ 的符号变化知最小值在内部 $t=\\dfrac s2$ 取到，论证完整严谨。',
      '等号条件 $x=y$ 表明不等式本质是 $u\\ln u$ 的凸性（Jensen 不等式）在两点情形的特例。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 9 章 重积分与曲线积分 ────────────────────────────────────
  {
    id: 'q-dut-9-6-x1',
    sectionId: 'dut-9-6',
    difficulty: 'exam',
    kind: 'choice',
    stem: '设 $L$ 为正向圆周 $(x-2)^2+y^2=1$，则 $\\oint_L\\dfrac{x\\,dy-y\\,dx}{x^2+y^2}=$',
    options: ['$2\\pi$', '$\\pi$', '$-2\\pi$', '$0$'],
    answer: 'D',
    analysis: [
      '记 $P=\\dfrac{-y}{x^2+y^2}$，$Q=\\dfrac{x}{x^2+y^2}$。$L$ 所围圆盘 $D$ 满足 $1\\le x\\le3$，不包含原点，故 $P,Q$ 在 $D$ 上有连续偏导数。',
      '计算 $\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}=\\dfrac{y^2-x^2}{(x^2+y^2)^2}-\\dfrac{y^2-x^2}{(x^2+y^2)^2}=0$。',
      '由格林公式，$\\oint_L=\\iint_D0\\,d\\sigma=0$，选 D。',
      '易错点：若曲线是包围原点的圆（如 $x^2+y^2=1$），原点是奇点，格林公式失效，此时积分为 $2\\pi$；本题圆盘不含原点，结果才是 $0$。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-dut-9-2-x2',
    sectionId: 'dut-9-2',
    difficulty: 'exam',
    kind: 'blank',
    stem: '设 $D=\\{(x,y)\\mid x^2+y^2\\le2x\\}$，则 $\\iint_D\\sqrt{x^2+y^2}\\,d\\sigma=$ ____。',
    answer: '32/9',
    answerLatex: '\\dfrac{32}{9}',
    analysis: [
      '$D$ 是圆心为 $(1,0)$、半径为 $1$ 的圆盘，边界 $x^2+y^2=2x$ 的极坐标方程为 $r=2\\cos\\theta$，$\\theta\\in\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]$。',
      '被积函数为 $r$，面积元 $d\\sigma=r\\,dr\\,d\\theta$，故原式 $=\\int_{-\\pi/2}^{\\pi/2}d\\theta\\int_0^{2\\cos\\theta}r^2\\,dr=\\dfrac83\\int_{-\\pi/2}^{\\pi/2}\\cos^3\\theta\\,d\\theta$。',
      '$\\int_{-\\pi/2}^{\\pi/2}\\cos^3\\theta\\,d\\theta=2\\int_0^{\\pi/2}\\cos^3\\theta\\,d\\theta=2\\cdot\\dfrac23=\\dfrac43$，所以原式 $=\\dfrac83\\cdot\\dfrac43=\\dfrac{32}{9}$。',
      '易错点：极坐标下漏掉雅可比因子 $r$ 会得到 $\\pi$；另外 $r$ 的上限是 $2\\cos\\theta$ 而非常数 $2$。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ── 第 10 章 级数 ───────────────────────────────────────────────
  {
    id: 'q-dut-10-5-x1',
    sectionId: 'dut-10-5',
    difficulty: 'exam',
    kind: 'solution',
    stem: '将 $f(x)=\\ln(1+x+x^2)$ 展开为 $x$ 的幂级数，并求其收敛域。',
    hint: [
      '先分解：$1+x+x^2=\\dfrac{1-x^3}{1-x}$，把 $f$ 拆成 $\\ln(1-x^3)-\\ln(1-x)$。',
      '分别用 $\\ln(1-u)=-\\sum_{n=1}^{\\infty}\\dfrac{u^n}{n}$（$|u|<1$）展开，再合并同类项。',
      '收敛半径由 $|x|<1$ 给出；端点 $x=\\pm1$ 需单独用部分和判断。',
    ],
    solution: [
      '因 $1+x+x^2=\\dfrac{1-x^3}{1-x}\\ (x\\ne1)$，故 $f(x)=\\ln(1-x^3)-\\ln(1-x)$。',
      '由 $\\ln(1-u)=-\\sum_{n=1}^{\\infty}\\dfrac{u^n}{n}\\ (|u|<1)$，得 $\\ln(1-x)=-\\sum_{n=1}^{\\infty}\\dfrac{x^n}{n}$，$\\ln(1-x^3)=-\\sum_{n=1}^{\\infty}\\dfrac{x^{3n}}{n}$，两式均在 $|x|<1$ 时绝对收敛。',
      '相减并合并同类项：$f(x)=\\sum_{n=1}^{\\infty}a_nx^n$，其中 $a_n=\\begin{cases}\\dfrac1n,&3\\nmid n,\\\\ -\\dfrac2n,&3\\mid n,\\end{cases}$ 收敛半径 $R=1$。',
      '端点 $x=1$：部分和 $S_N=\\sum_{n\\le N}a_n=H_N-H_{\\lfloor N/3\\rfloor}\\to\\ln3=f(1)$，故收敛。',
      '端点 $x=-1$：$\\sum\\dfrac{(-1)^n}{n}=-\\ln2$ 与 $\\sum\\dfrac{(-1)^{3n}}{n}=-\\ln2$ 都收敛，故级数收敛于 $0=f(-1)$。',
      '所以 $f(x)=x+\\dfrac{x^2}{2}-\\dfrac{2x^3}{3}+\\dfrac{x^4}{4}+\\dfrac{x^5}{5}-\\dfrac{2x^6}{6}+\\cdots$，收敛域为 $[-1,1]$。',
    ],
    analysis: [
      '思路：三项式先因式分解为 $\\dfrac{1-x^3}{1-x}$，把对数拆成两个标准展开之差，避免逐阶求导的冗长计算。',
      '易错点：端点 $x=1$ 处两个对数级数各自发散，不能分别判断，必须合并同类项后用部分和 $H_N-H_{\\lfloor N/3\\rfloor}\\to\\ln3$ 说明收敛；$x=-1$ 处可由两个交错级数分别收敛得到。',
      '校验：$x=0$ 时级数为 $0=\\ln1$；$x=\\dfrac12$ 时部分和与 $\\ln\\dfrac74$ 吻合；$x=1$ 时与 $\\ln3$ 吻合。',
    ],
    answerLatex: 'f(x)=\\sum_{n=1}^{\\infty}a_nx^n,\\quad a_n=\\begin{cases}\\dfrac1n,&3\\nmid n,\\\\ -\\dfrac2n,&3\\mid n,\\end{cases}\\quad x\\in[-1,1]',
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-dut-10-4-x2',
    sectionId: 'dut-10-4',
    difficulty: 'exam',
    kind: 'blank',
    stem: '幂级数 $\\sum_{n=1}^{\\infty}\\dfrac{(x-1)^n}{n\\cdot3^n}$ 的收敛域为 ____。',
    answer: '[-2,4)',
    accept: ['-2<=x<4'],
    answerLatex: '[-2,4)',
    analysis: [
      '记 $u_n=\\dfrac{(x-1)^n}{n3^n}$，则 $\\lim_{n\\to\\infty}\\left|\\dfrac{u_{n+1}}{u_n}\\right|=\\lim_{n\\to\\infty}\\dfrac{n}{n+1}\\cdot\\dfrac{|x-1|}{3}=\\dfrac{|x-1|}{3}$，故 $|x-1|<3$ 即 $-2<x<4$ 时绝对收敛。',
      '端点 $x=4$：级数为 $\\sum\\dfrac1n$，调和级数发散；端点 $x=-2$：级数为 $\\sum\\dfrac{(-1)^n}{n}$，由莱布尼茨判别法收敛（条件收敛）。',
      '故收敛域为 $[-2,4)$。',
    ],
    source: '考研真题结构变式 · 原创',
  },
]
