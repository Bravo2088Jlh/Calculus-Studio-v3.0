import type { Exercise } from '../types'

/**
 * 北大版「考研」难度课后练习（Phase B2）。
 * 每章 2 题，共 24 题；一律 difficulty: 'exam'。
 * 结构对标考研真题：多知识点联动、含参数讨论、需要选择方法。
 */
export const examLevel: Exercise[] = [
  // ---------- 第 1 章 实数、函数、极限与连续 ----------
  {
    id: 'q-pk-1-4-x1',
    sectionId: 'pk-1-4',
    difficulty: 'exam',
    kind: 'choice',
    stem: '极限 $\\lim\\limits_{x\\to0}\\dfrac{(1+x)^{1/x}-e}{x}$ 的值为',
    options: ['$-\\dfrac{e}{2}$', '$-e$', '$\\dfrac{e}{2}$', '$0$'],
    answer: 'A',
    answerLatex: '-\\dfrac{e}{2}',
    analysis: [
      '这是 $\\dfrac00$ 型（分子趋于 $e-e=0$）。记 $u(x)=\\dfrac{\\ln(1+x)}{x}-1=-\\dfrac{x}{2}+\\dfrac{x^{2}}{3}-\\cdots$，则 $(1+x)^{1/x}=e\\,e^{u}$，且 $u\\to0$。',
      '由 $e^{u}=1+u+o(u)$ 得 $(1+x)^{1/x}=e\\left(1-\\dfrac{x}{2}+o(x)\\right)$，故分子 $=-\\dfrac{e}{2}x+o(x)$，除以 $x$ 后极限为 $-\\dfrac{e}{2}$。',
      '也可补定义 $F(0)=e$、$F(x)=(1+x)^{1/x}$（$x\\ne0$），则所给极限就是 $F^{\\prime}(0)$：$F^{\\prime}(x)=F(x)\\left(\\dfrac{\\ln(1+x)}{x}\\right)^{\\prime}$，而 $\\left(\\dfrac{\\ln(1+x)}{x}\\right)^{\\prime}\\to-\\dfrac12$（$x\\to0$），故极限为 $-\\dfrac{e}{2}$。',
      '典型错误：把 $(1+x)^{1/x}\\to e$ 直接代入，误认为分子是 $0$ 而选 $0$；或展开时符号弄反误选 $\\dfrac{e}{2}$。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-1-6-x2',
    sectionId: 'pk-1-6',
    difficulty: 'exam',
    kind: 'proof',
    stem: '设 $0<a<1$，$b>0$。证明：方程 $x=a\\sin x+b$ 在 $(-\\infty,+\\infty)$ 内有且仅有一个实根。',
    hint: [
      '令 $f(x)=x-a\\sin x-b$，它是 $\\mathbb{R}$ 上的连续函数。',
      '存在性：计算 $f(0)$ 与 $f(a+b+1)$ 的符号，用零点定理。',
      '唯一性：反设有两个根 $x_1<x_2$，相减后利用 $|\\sin x_2-\\sin x_1|\\le|x_2-x_1|$ 与 $0<a<1$ 推出矛盾。',
    ],
    solution: [
      '令 $f(x)=x-a\\sin x-b$，则 $f$ 在 $\\mathbb{R}$ 上连续。',
      '存在性：$f(0)=-b<0$；而 $f(a+b+1)=(a+b+1)-a\\sin(a+b+1)-b=a+1-a\\sin(a+b+1)\\ge a+1-a=1>0$。由零点定理，存在 $\\xi\\in(0,a+b+1)$ 使 $f(\\xi)=0$。',
      '唯一性：设 $x_1<x_2$ 都是 $f$ 的零点，则 $x_1-a\\sin x_1-b=0$，$x_2-a\\sin x_2-b=0$。两式相减得 $x_2-x_1=a(\\sin x_2-\\sin x_1)$。',
      '取绝对值并用和差化积：$|x_2-x_1|=a\\cdot2\\left|\\cos\\dfrac{x_1+x_2}{2}\\sin\\dfrac{x_2-x_1}{2}\\right|\\le a|x_2-x_1|<|x_2-x_1|$，而 $x_2-x_1>0$，矛盾。',
      '故方程至多有一个根；结合存在性，方程在 $\\mathbb{R}$ 上有且仅有一个实根。',
    ],
    analysis: [
      '存在性靠零点定理（端点异号），唯一性靠压缩型估计 $|a(\\sin x_2-\\sin x_1)|<|x_2-x_1|$。条件 $0<a<1$ 正是压缩比小于 $1$ 的关键，$b>0$ 保证 $f(0)<0$；若 $a>1$，唯一性可能失效（如 $a=2$、$b=0.1$ 时方程有三个根）。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 2 章 导数、微分与微积分基本定理 ----------
  {
    id: 'q-pk-2-6-x1',
    sectionId: 'pk-2-6',
    difficulty: 'exam',
    kind: 'blank',
    stem: '设 $y=x^{2}e^{ax}$，且 $y^{\\prime\\prime\\prime}(0)=12$，则常数 $a=$____',
    answer: '2',
    answerLatex: '2',
    analysis: [
      '由莱布尼茨公式，$y^{\\prime\\prime\\prime}=\\sum\\limits_{k=0}^{3}\\binom{3}{k}(x^{2})^{(k)}(e^{ax})^{(3-k)}$，其中 $(x^{2})^{\\prime\\prime}=2$，$(x^{2})^{\\prime}=2x$，$(x^{2})^{\\prime\\prime\\prime}=0$，$(e^{ax})^{(m)}=a^{m}e^{ax}$。',
      '故 $y^{\\prime\\prime\\prime}=3\\cdot2\\cdot ae^{ax}+3\\cdot2x\\cdot a^{2}e^{ax}+x^{2}a^{3}e^{ax}=6ae^{ax}+6a^{2}xe^{ax}+a^{3}x^{2}e^{ax}$。',
      '令 $x=0$ 得 $y^{\\prime\\prime\\prime}(0)=6a=12$，故 $a=2$。验证：$y=x^{2}e^{2x}$ 时 $y^{\\prime\\prime\\prime}=12e^{2x}+24xe^{2x}+8x^{2}e^{2x}$，在 $0$ 处确为 $12$。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-2-10-x2',
    sectionId: 'pk-2-10',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设 $f(x)$ 在 $\\mathbb{R}$ 上连续，且对一切实数 $x$ 满足 $\\displaystyle\\int_0^x f(t)\\,dt=xf(x)-x^{2}$。求 $f(x)$。',
    hint: [
      '先说明可导性：左端由微积分基本定理可导，故 $xf(x)-x^{2}$ 可导，从而 $x\\ne0$ 时 $f$ 可导。',
      '对恒等式两边求导，得到含 $f^{\\prime}(x)$ 的方程。',
      '在 $(-\\infty,0)$ 与 $(0,+\\infty)$ 上分别解出 $f$，再用连续性把两段常数统一。',
    ],
    solution: [
      '记 $F(x)=\\int_0^x f(t)\\,dt$。由微积分基本定理 $F^{\\prime}(x)=f(x)$，于是 $F(x)=xf(x)-x^{2}$ 可导，即 $xf(x)$ 可导；在 $x\\ne0$ 处 $f(x)=\\dfrac{xf(x)}{x}$ 也可导。',
      '对恒等式求导得 $f(x)=f(x)+xf^{\\prime}(x)-2x$，即 $xf^{\\prime}(x)=2x$。当 $x\\ne0$ 时 $f^{\\prime}(x)=2$。',
      '于是在 $(0,+\\infty)$ 上 $f(x)=2x+C_1$，在 $(-\\infty,0)$ 上 $f(x)=2x+C_2$。',
      '由 $f$ 在 $x=0$ 连续：$C_1=\\lim\\limits_{x\\to0^+}(2x+C_1)=f(0)=\\lim\\limits_{x\\to0^-}(2x+C_2)=C_2$，故 $C_1=C_2=C$，即 $f(x)=2x+C$（$C$ 为任意常数）。',
      '代回检验：$\\int_0^x(2t+C)\\,dt=x^{2}+Cx$，而 $xf(x)-x^{2}=2x^{2}+Cx-x^{2}=x^{2}+Cx$，对一切 $x$ 成立，故 $f(x)=2x+C$。',
    ],
    analysis: [
      '关键是不能默认 $f$ 可导：必须先由恒等式推出 $x\\ne0$ 处可导。两段解中的常数要靠 $x=0$ 处的连续性合并，最后代回检验确认没有增漏解。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 3 章 不定积分与定积分的方法、应用 ----------
  {
    id: 'q-pk-3-4-x1',
    sectionId: 'pk-3-4',
    difficulty: 'exam',
    kind: 'choice',
    stem: '设 $I=\\displaystyle\\int_0^{\\pi}\\dfrac{x\\sin x}{1+\\cos^{2}x}\\,dx$，则 $I=$',
    options: ['$\\dfrac{\\pi^{2}}{2}$', '$\\dfrac{\\pi^{2}}{4}$', '$\\dfrac{\\pi^{2}}{8}$', '$\\dfrac{\\pi}{2}$'],
    answer: 'B',
    answerLatex: '\\dfrac{\\pi^{2}}{4}',
    analysis: [
      '令 $x=\\pi-t$，则 $I=\\displaystyle\\int_0^{\\pi}\\dfrac{(\\pi-t)\\sin t}{1+\\cos^{2}t}\\,dt=\\pi\\int_0^{\\pi}\\dfrac{\\sin t}{1+\\cos^{2}t}\\,dt-I$，故 $2I=\\pi\\int_0^{\\pi}\\dfrac{\\sin x}{1+\\cos^{2}x}\\,dx$。',
      '计算内层积分：$\\displaystyle\\int_0^{\\pi}\\dfrac{\\sin x}{1+\\cos^{2}x}\\,dx=\\left[-\\arctan(\\cos x)\\right]_0^{\\pi}=\\dfrac{\\pi}{4}+\\dfrac{\\pi}{4}=\\dfrac{\\pi}{2}$。',
      '故 $2I=\\dfrac{\\pi^{2}}{2}$，$I=\\dfrac{\\pi^{2}}{4}$。数值验证 $I\\approx2.4674$，与 $\\dfrac{\\pi^{2}}{4}$ 一致。',
      '典型错误：忘记对称化后出现的因子 $2$ 而误选 $\\dfrac{\\pi^{2}}{2}$；把内层积分误算为 $\\dfrac{\\pi}{4}$ 会得到 $\\dfrac{\\pi^{2}}{8}$；只算内层积分则误选 $\\dfrac{\\pi}{2}$。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-3-1-x2',
    sectionId: 'pk-3-1',
    difficulty: 'exam',
    kind: 'solution',
    stem: '求不定积分 $\\displaystyle\\int\\dfrac{x^{2}+1}{x^{4}+1}\\,dx$。',
    hint: [
      '分子分母同除以 $x^{2}$，把被积式写成 $\\dfrac{1+\\frac{1}{x^{2}}}{x^{2}+\\frac{1}{x^{2}}}$。',
      '令 $u=x-\\dfrac1x$，则 $du=\\left(1+\\dfrac{1}{x^{2}}\\right)dx$，且 $x^{2}+\\dfrac{1}{x^{2}}=u^{2}+2$。',
      '化为 $\\int\\dfrac{du}{u^{2}+2}$，套用反正切公式后回代，再求导检验。',
    ],
    solution: [
      '当 $x\\ne0$ 时，分子分母同除以 $x^{2}$：$\\dfrac{x^{2}+1}{x^{4}+1}=\\dfrac{1+\\frac{1}{x^{2}}}{x^{2}+\\frac{1}{x^{2}}}$。',
      '令 $u=x-\\dfrac1x$，则 $du=\\left(1+\\dfrac1{x^{2}}\\right)dx$，且 $x^{2}+\\dfrac1{x^{2}}=u^{2}+2$。',
      '原积分 $=\\displaystyle\\int\\dfrac{du}{u^{2}+2}=\\dfrac{1}{\\sqrt2}\\arctan\\dfrac{u}{\\sqrt2}+C=\\dfrac{1}{\\sqrt2}\\arctan\\dfrac{x^{2}-1}{\\sqrt2\\,x}+C$。',
      '求导回代检验：$\\left[\\dfrac1{\\sqrt2}\\arctan\\dfrac{x-1/x}{\\sqrt2}\\right]^{\\prime}=\\dfrac{1+\\frac1{x^{2}}}{2}\\cdot\\dfrac{1}{1+\\frac{(x-1/x)^{2}}{2}}=\\dfrac{1+\\frac1{x^{2}}}{x^{2}+\\frac1{x^{2}}}=\\dfrac{x^{2}+1}{x^{4}+1}$，故结果正确（在 $(-\\infty,0)$ 与 $(0,+\\infty)$ 上分别成立）。',
    ],
    analysis: [
      '若用部分分式，需把 $x^{4}+1$ 分解为 $(x^{2}+\\sqrt2x+1)(x^{2}-\\sqrt2x+1)$ 再解四元方程组，计算量大且易错；倒代换 $u=x-\\dfrac1x$ 是这类“对称型”有理式的首选方法，体现了方法选择。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 4 章 微分中值定理与导数应用 ----------
  {
    id: 'q-pk-4-5-x1',
    sectionId: 'pk-4-5',
    difficulty: 'exam',
    kind: 'choice',
    stem: '设 $a$ 为实常数。方程 $x^{3}-3x+a=0$ 有三个相异实根，则 $a$ 的取值范围是',
    options: ['$|a|>2$', '$a<2$', '$|a|<2$', '$|a|\\le2$'],
    answer: 'C',
    answerLatex: '|a|<2',
    analysis: [
      '记 $g(x)=x^{3}-3x$，方程即 $g(x)=-a$。$g^{\\prime}(x)=3(x^{2}-1)$，驻点为 $x=\\pm1$。',
      '$g$ 在 $(-\\infty,-1)$ 与 $(1,+\\infty)$ 上递增，在 $(-1,1)$ 上递减；极大值 $g(-1)=2$，极小值 $g(1)=-2$，且 $x\\to\\pm\\infty$ 时 $g(x)\\to\\pm\\infty$。',
      '水平线 $y=-a$ 与 $y=g(x)$ 的图象有三个相异交点，当且仅当 $-2<-a<2$，即 $|a|<2$。',
      '边界情形：$|a|=2$ 时直线与曲线相切，出现二重根，只有两个相异实根；$|a|>2$ 时只有一个实根。故 $|a|\\le2$ 与 $a<2$ 都不对。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-4-1-x2',
    sectionId: 'pk-4-1',
    difficulty: 'exam',
    kind: 'proof',
    stem: '设 $f(x)$ 在 $[0,2]$ 上二阶可导，且 $f(0)=0$，$f(1)=1$，$f(2)=0$。证明：存在 $\\xi\\in(0,2)$，使 $f^{\\prime\\prime}(\\xi)=-2$。',
    hint: [
      '构造辅助函数 $g(x)=f(x)-x(2-x)$，它满足 $g(0)=g(1)=g(2)=0$。',
      '在 $[0,1]$、$[1,2]$ 上分别用罗尔定理，得到 $g^{\\prime}$ 的两个零点。',
      '再对 $g^{\\prime}$ 用一次罗尔定理，并注意 $g^{\\prime\\prime}(x)=f^{\\prime\\prime}(x)+2$。',
    ],
    solution: [
      '令 $g(x)=f(x)-x(2-x)=f(x)-2x+x^{2}$，则 $g$ 在 $[0,2]$ 上二阶可导，且 $g(0)=0$，$g(1)=1-1=0$，$g(2)=0$。',
      '在 $[0,1]$ 与 $[1,2]$ 上分别对 $g$ 使用罗尔定理：存在 $\\xi_1\\in(0,1)$，$\\xi_2\\in(1,2)$，使 $g^{\\prime}(\\xi_1)=g^{\\prime}(\\xi_2)=0$。',
      '$g^{\\prime}$ 在 $[\\xi_1,\\xi_2]$ 上连续、在 $(\\xi_1,\\xi_2)$ 内可导（因 $f$ 二阶可导），且两端点值相等，再用罗尔定理：存在 $\\xi\\in(\\xi_1,\\xi_2)\\subset(0,2)$，使 $g^{\\prime\\prime}(\\xi)=0$。',
      '而 $g^{\\prime\\prime}(x)=f^{\\prime\\prime}(x)+2$，故 $f^{\\prime\\prime}(\\xi)=-2$。',
    ],
    analysis: [
      '辅助函数取“过三点的二次插值多项式”$x(2-x)$，使 $g$ 有三个零点；两次罗尔定理即得二阶导数的零点。这种“构造辅助函数 $+$ 反复罗尔”是证明二阶导数值存在性的通法。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 5 章 向量代数与空间解析几何 ----------
  {
    id: 'q-pk-5-2-x1',
    sectionId: 'pk-5-2',
    difficulty: 'exam',
    kind: 'blank',
    stem: '设 $\\vec a=(1,2,2)$，$\\vec b=(2,1,-2)$，则 $|\\vec a\\times\\vec b|=$____',
    answer: '9',
    answerLatex: '9',
    analysis: [
      '$\\vec a\\times\\vec b=\\begin{vmatrix}\\boldsymbol i&\\boldsymbol j&\\boldsymbol k\\\\1&2&2\\\\2&1&-2\\end{vmatrix}=(-6,6,-3)$。',
      '故 $|\\vec a\\times\\vec b|=\\sqrt{36+36+9}=\\sqrt{81}=9$。',
      '另法检验：$\\vec a\\cdot\\vec b=2+2-4=0$，两向量垂直，且 $|\\vec a|=|\\vec b|=3$，故 $|\\vec a\\times\\vec b|=|\\vec a||\\vec b|=9$，与坐标计算一致。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-5-3-x2',
    sectionId: 'pk-5-3',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设 $L_1:\\dfrac{x-1}{1}=\\dfrac{y-2}{2}=\\dfrac{z-3}{\\lambda}$，$L_2:\\dfrac{x}{2}=\\dfrac{y-1}{1}=\\dfrac{z-1}{2}$。(1) 求使 $L_1$ 与 $L_2$ 共面的 $\\lambda$ 值；(2) 当它们共面时，证明 $L_1$ 与 $L_2$ 相交，并求它们所在平面的方程。',
    hint: [
      '$L_1$ 过 $A(1,2,3)$、方向 $\\vec u=(1,2,\\lambda)$；$L_2$ 过 $B(0,1,1)$、方向 $\\vec v=(2,1,2)$。',
      '两直线共面 $\\iff$ 混合积 $(\\overrightarrow{AB},\\vec u,\\vec v)=0$。',
      '共面后再看 $\\vec u,\\vec v$ 是否平行：不平行则必相交；平面法向量取 $\\vec u\\times\\vec v$，过 $A$ 即得平面方程。',
    ],
    solution: [
      '由方程读出 $A(1,2,3)$，$B(0,1,1)$，故 $\\overrightarrow{AB}=(-1,-1,-2)$。混合积 $\\begin{vmatrix}-1&-1&-2\\\\1&2&\\lambda\\\\2&1&2\\end{vmatrix}=-1(4-\\lambda)+1(2-2\\lambda)+(-2)(1-4)=4-\\lambda$。',
      '共面条件为混合积为零，故 $\\lambda=4$。',
      '此时 $\\vec u=(1,2,4)$ 与 $\\vec v=(2,1,2)$ 对应分量不成比例，两直线方向不平行；共面且不平行，故 $L_1$ 与 $L_2$ 相交。',
      '求交点：令 $x=1+t=2s$，$y=2+2t=1+s$，$z=3+4t=1+2s$，解得 $t=-\\dfrac13$，$s=\\dfrac13$，交点 $P\\left(\\dfrac23,\\dfrac43,\\dfrac53\\right)$，确实同时满足两直线方程。',
      '所在平面法向量 $\\vec n=\\vec u\\times\\vec v=(2\\cdot2-4\\cdot1,\\ 4\\cdot2-1\\cdot2,\\ 1\\cdot1-2\\cdot2)=(0,6,-3)$，取 $(0,2,-1)$。过 $A(1,2,3)$ 的平面为 $2(y-2)-(z-3)=0$，即 $2y-z-1=0$。',
      '检验：$B(0,1,1)$ 满足 $2-1-1=0$；$\\vec u\\cdot\\vec n=4-4=0$，$\\vec v\\cdot\\vec n=2-2=0$，故两直线都在平面 $2y-z-1=0$ 上，所求平面正确。',
    ],
    analysis: [
      '共面用混合积（三向量张成的平行六面体体积为零），排除平行后再断言相交；求平面时以两方向向量的叉积为法向量，并用两直线上的点与方向代回检验。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 6 章 多元函数微分学 ----------
  {
    id: 'q-pk-6-4-x1',
    sectionId: 'pk-6-4',
    difficulty: 'exam',
    kind: 'choice',
    stem: '设 $f(x,y)=\\begin{cases}\\dfrac{xy}{\\sqrt{x^{2}+y^{2}}},&(x,y)\\ne(0,0),\\\\0,&(x,y)=(0,0).\\end{cases}$ 则在原点处 $f$',
    options: ['不连续', '连续，但偏导数不存在', '偏导数存在，但不可微', '可微'],
    answer: 'C',
    answerLatex: '\\text{偏导数存在，但不可微}',
    analysis: [
      '$|f(x,y)|=\\dfrac{|xy|}{\\sqrt{x^{2}+y^{2}}}\\le\\dfrac12\\sqrt{x^{2}+y^{2}}\\to0$，故 $f$ 在原点连续。',
      '$f_x(0,0)=\\lim\\limits_{h\\to0}\\dfrac{f(h,0)-f(0,0)}{h}=0$，同理 $f_y(0,0)=0$，偏导数存在。',
      '考察可微性：$\\dfrac{f(h,k)-f(0,0)-0\\cdot h-0\\cdot k}{\\sqrt{h^{2}+k^{2}}}=\\dfrac{hk}{h^{2}+k^{2}}$。沿 $k=h$ 该比值为 $\\dfrac12\\ne0$，不趋于 $0$，故 $f$ 在原点不可微。',
      '所以“连续且偏导数存在”推不出“可微”，应选“偏导数存在，但不可微”。沿 $y=x$ 与 $y=-x$ 两个方向的增量比不同，是判断不可微的常用手段。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-6-5-x2',
    sectionId: 'pk-6-5',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设 $z=f(x+y,xy)$，其中 $f(u,v)$ 具有二阶连续偏导数。求 $\\dfrac{\\partial^{2}z}{\\partial x\\partial y}$，并用 $f(u,v)=u^{2}v$ 验证所得公式。',
    hint: [
      '记 $u=x+y$，$v=xy$，先用链式法则求 $\\dfrac{\\partial z}{\\partial x}=f_u+yf_v$。',
      '再对 $y$ 求偏导，注意 $f_u,f_v$ 仍是 $u,v$ 的函数，需第二次用链式法则，且 $yf_v$ 是乘积。',
      '验证时先由公式算出 $z_{xy}$，再与直接对 $z=xy(x+y)^2$ 求导的结果比较。',
    ],
    solution: [
      '令 $u=x+y$，$v=xy$。$\\dfrac{\\partial z}{\\partial x}=f_u\\dfrac{\\partial u}{\\partial x}+f_v\\dfrac{\\partial v}{\\partial x}=f_u+yf_v$。',
      '$\\dfrac{\\partial^{2}z}{\\partial x\\partial y}=\\dfrac{\\partial}{\\partial y}(f_u+yf_v)=(f_{uu}+xf_{uv})+f_v+y(f_{uv}+xf_{vv})$。',
      '故 $\\dfrac{\\partial^{2}z}{\\partial x\\partial y}=f_{uu}+(x+y)f_{uv}+xyf_{vv}+f_v$（$f$ 二阶连续偏导，故 $f_{uv}=f_{vu}$）。',
      '验证：取 $f(u,v)=u^{2}v$，则 $z=(x+y)^{2}xy=x^{3}y+2x^{2}y^{2}+xy^{3}$，直接求导得 $z_{xy}=3x^{2}+8xy+3y^{2}$。',
      '另一方向：$f_u=2uv$，$f_{uu}=2v$，$f_{uv}=2u$，$f_v=u^{2}$，$f_{vv}=0$，公式给出 $2xy+(x+y)\\cdot2(x+y)+0+(x+y)^{2}=2xy+3(x+y)^{2}=3x^{2}+8xy+3y^{2}$，与直接计算一致。',
    ],
    analysis: [
      '两次链式法则时要把 $f_u,f_v$ 当作 $u,v$ 的复合函数再次求导，尤其 $yf_v$ 的乘积项容易漏掉 $f_v$；用具体函数验证可有效发现漏项。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 7 章 重积分 ----------
  {
    id: 'q-pk-7-2-x1',
    sectionId: 'pk-7-2',
    difficulty: 'exam',
    kind: 'choice',
    stem: '交换积分次序：$\\displaystyle\\int_0^1\\!dx\\int_{x^{2}}^{x}f(x,y)\\,dy=$',
    options: [
      '$\\displaystyle\\int_0^1\\!dy\\int_{\\sqrt y}^{y}f(x,y)\\,dx$',
      '$\\displaystyle\\int_0^1\\!dy\\int_{y}^{\\sqrt y}f(x,y)\\,dx$',
      '$\\displaystyle\\int_0^1\\!dy\\int_{y}^{y^{2}}f(x,y)\\,dx$',
      '$\\displaystyle\\int_0^1\\!dy\\int_{0}^{\\sqrt y}f(x,y)\\,dx$',
    ],
    answer: 'B',
    answerLatex: '\\int_0^1\\!dy\\int_y^{\\sqrt y}f(x,y)\\,dx',
    analysis: [
      '积分区域 $D=\\{(x,y)\\mid 0\\le x\\le1,\\ x^{2}\\le y\\le x\\}$，是由 $y=x^{2}$ 与 $y=x$ 围成的曲边三角形，两曲线交于 $(0,0)$ 与 $(1,1)$。',
      '改为先对 $x$ 积分：$0\\le y\\le1$，且 $x^{2}\\le y$ 给出 $x\\le\\sqrt y$，$y\\le x$ 给出 $x\\ge y$，故 $y\\le x\\le\\sqrt y$。',
      '所以原式 $=\\displaystyle\\int_0^1\\!dy\\int_y^{\\sqrt y}f(x,y)\\,dx$。以 $f=1$ 检验：$\\int_0^1(x-x^{2})dx=\\dfrac16$，$\\int_0^1(\\sqrt y-y)dy=\\dfrac16$，两式面积相等。',
      '选项 A 把上下限写反；C 把抛物线误当 $x=y^{2}$；D 丢失了下限 $x=y$。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-7-3-x2',
    sectionId: 'pk-7-3',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设 $a>0$，$\\Omega:\\ x^{2}+y^{2}+z^{2}\\le a^{2}$。计算 $I=\\displaystyle\\iiint_{\\Omega}(x^{2}+2y^{2}+3z^{2})\\,dV$。',
    hint: [
      '利用球域关于三个坐标平面的对称性：$\\iiint x^{2}=\\iiint y^{2}=\\iiint z^{2}$。',
      '于是 $I=(1+2+3)\\iiint_{\\Omega}x^{2}\\,dV$，把三个平方项合并为一项。',
      '用球坐标计算 $\\iiint x^{2}\\,dV$，或先算 $\\iiint r^{2}\\,dV$ 再由对称性除以 $3$。',
    ],
    solution: [
      '由对称性，$\\iiint_{\\Omega}x^{2}\\,dV=\\iiint_{\\Omega}y^{2}\\,dV=\\iiint_{\\Omega}z^{2}\\,dV$，故 $I=(1+2+3)\\iiint_{\\Omega}x^{2}\\,dV=6\\iiint_{\\Omega}x^{2}\\,dV$。',
      '用球坐标：$\\iiint_{\\Omega}x^{2}\\,dV=\\int_0^{a}r^{4}dr\\int_0^{\\pi}\\sin^{3}\\theta\\,d\\theta\\int_0^{2\\pi}\\cos^{2}\\varphi\\,d\\varphi=\\dfrac{a^{5}}{5}\\cdot\\dfrac43\\cdot\\pi=\\dfrac{4\\pi a^{5}}{15}$。',
      '所以 $I=6\\cdot\\dfrac{4\\pi a^{5}}{15}=\\dfrac{8\\pi a^{5}}{5}$。',
      '另法检验：$\\iiint_{\\Omega}r^{2}\\,dV=4\\pi\\int_0^{a}r^{4}dr=\\dfrac{4\\pi a^{5}}{5}$，由 $x^{2}+y^{2}+z^{2}=r^{2}$ 与对称性，$\\iiint x^{2}\\,dV=\\dfrac13\\cdot\\dfrac{4\\pi a^{5}}{5}=\\dfrac{4\\pi a^{5}}{15}$，与上面一致。',
    ],
    analysis: [
      '先把系数和化为对单一变量的积分是本题关键；球坐标下 $x^{2}=r^{2}\\sin^{2}\\theta\\cos^{2}\\varphi$，三重积分分离为三个一元积分。若忘记对称性而逐项硬算，计算量倍增且易错。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 8 章 曲线积分、曲面积分与场论 ----------
  {
    id: 'q-pk-8-2-x1',
    sectionId: 'pk-8-2',
    difficulty: 'exam',
    kind: 'choice',
    stem: '设 $L$ 为正向（逆时针）圆周 $x^{2}+y^{2}=1$，则 $\\displaystyle\\oint_L\\dfrac{y\\,dx-x\\,dy}{x^{2}+y^{2}}=$',
    options: ['$-2\\pi$', '$-\\pi$', '$0$', '$2\\pi$'],
    answer: 'A',
    answerLatex: '-2\\pi',
    analysis: [
      '在 $L$ 上 $x^{2}+y^{2}=1$，故原积分化为 $\\oint_L(y\\,dx-x\\,dy)$。',
      '取 $P=y$，$Q=-x$，在 $L$ 围成的单位圆 $D$ 上用格林公式：$\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}=-1-1=-2$。',
      '故原式 $=\\iint_D(-2)\\,dA=-2\\pi$。',
      '参数检验：$x=\\cos t$，$y=\\sin t$，$y\\,dx-x\\,dy=-\\sin^{2}t\\,dt-\\cos^{2}t\\,dt=-dt$，积分得 $-2\\pi$。曲线反向或漏掉负号会误得 $2\\pi$；用对称性断言积分为 $0$ 忽略了 $dx,dy$ 与 $x,y$ 的耦合。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-8-3-x2',
    sectionId: 'pk-8-3',
    difficulty: 'exam',
    kind: 'proof',
    stem: '设 $D$ 是由分段光滑简单闭曲线 $L$ 围成的平面区域，$L$ 取正向。证明：$D$ 的面积 $A=\\dfrac12\\displaystyle\\oint_L(x\\,dy-y\\,dx)$。',
    hint: [
      '在格林公式中取 $P=-\\dfrac y2$，$Q=\\dfrac x2$。',
      '计算 $\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}$。',
      '格林公式右端化为 $\\iint_D1\\,dA=A$，注意 $L$ 的正向规定。',
    ],
    solution: [
      '格林公式：对 $D$ 上具有连续偏导数的 $P,Q$，$\\oint_L P\\,dx+Q\\,dy=\\iint_D\\left(\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}\\right)dA$，其中 $L$ 为 $D$ 的正向边界。',
      '取 $P(x,y)=-\\dfrac y2$，$Q(x,y)=\\dfrac x2$，则 $\\dfrac{\\partial Q}{\\partial x}=\\dfrac12$，$\\dfrac{\\partial P}{\\partial y}=-\\dfrac12$。',
      '代入格林公式：$\\oint_L\\left(-\\dfrac y2\\,dx+\\dfrac x2\\,dy\\right)=\\iint_D\\left(\\dfrac12+\\dfrac12\\right)dA=\\iint_D dA=A$。',
      '两边乘以 $2$ 即得 $A=\\dfrac12\\oint_L(x\\,dy-y\\,dx)$。',
      '检验：$L$ 取单位圆 $x=\\cos t$，$y=\\sin t$（$0\\le t\\le2\\pi$），$x\\,dy-y\\,dx=\\cos^{2}t\\,dt+\\sin^{2}t\\,dt=dt$，故 $\\dfrac12\\oint_L=\\dfrac12\\int_0^{2\\pi}dt=\\pi$，恰为单位圆面积。',
    ],
    analysis: [
      '格林公式把“面积”转化为边界积分，$P,Q$ 的选取不唯一（如 $P=0,Q=x$ 或 $P=-y,Q=0$ 也行），对称取 $P=-y/2,Q=x/2$ 形式最整齐；分段光滑曲线可分段应用再相加。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 9 章 常微分方程 ----------
  {
    id: 'q-pk-9-5-x1',
    sectionId: 'pk-9-5',
    difficulty: 'exam',
    kind: 'blank',
    stem: '设 $y=y(x)$ 是初值问题 $y^{\\prime\\prime}+4y^{\\prime}+4y=0$，$y(0)=1$，$y^{\\prime}(0)=0$ 的解，则 $y(x)$ 的最大值为____',
    answer: '1',
    answerLatex: '1',
    analysis: [
      '特征方程 $r^{2}+4r+4=(r+2)^{2}=0$，$r=-2$ 为二重根，通解 $y=(C_1+C_2x)e^{-2x}$。',
      '$y(0)=C_1=1$；$y^{\\prime}=(C_2-2-2C_2x)e^{-2x}$，由 $y^{\\prime}(0)=C_2-2=0$ 得 $C_2=2$，故 $y=(1+2x)e^{-2x}$。',
      '$y^{\\prime}=-4xe^{-2x}$：$x<0$ 时 $y^{\\prime}>0$，$x>0$ 时 $y^{\\prime}<0$，故 $y$ 在 $x=0$ 取得最大值 $y(0)=1$。',
      '又 $x\\to-\\infty$ 时 $y\\to-\\infty$，$x\\to+\\infty$ 时 $y\\to0^+$，故最大值确为 $1$。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-9-2-x2',
    sectionId: 'pk-9-2',
    difficulty: 'exam',
    kind: 'solution',
    stem: '求微分方程 $y^{\\prime}+y=y^{2}e^{x}$ 满足 $y(0)=1$ 的特解。',
    hint: [
      '这是 $\\alpha=2$ 的伯努利方程，令 $z=y^{-1}$。',
      '方程两边除以 $y^{2}$，把 $y^{-2}y^{\\prime}$ 写成 $-z^{\\prime}$，化为关于 $z$ 的一阶线性方程。',
      '用积分因子解出 $z$，再由 $y(0)=1$ 定常数，最后代回检验。',
    ],
    solution: [
      '当 $y\\ne0$ 时，两边除以 $y^{2}$：$y^{-2}y^{\\prime}+y^{-1}=e^{x}$。令 $z=y^{-1}$，则 $z^{\\prime}=-y^{-2}y^{\\prime}$，方程化为 $-z^{\\prime}+z=e^{x}$，即 $z^{\\prime}-z=-e^{x}$。',
      '积分因子 $\\mu(x)=e^{-x}$，得 $(ze^{-x})^{\\prime}=-1$，故 $ze^{-x}=-x+C$，$z=(C-x)e^{x}$。',
      '于是 $y=\\dfrac{1}{(C-x)e^{x}}=\\dfrac{e^{-x}}{C-x}$。由 $y(0)=1$ 得 $\\dfrac1C=1$，$C=1$，故 $y=\\dfrac{e^{-x}}{1-x}$。',
      '检验：$y^{\\prime}=\\dfrac{xe^{-x}}{(1-x)^{2}}$，而 $y^{2}e^{x}-y=\\dfrac{e^{-x}}{(1-x)^{2}}-\\dfrac{e^{-x}}{1-x}=\\dfrac{xe^{-x}}{(1-x)^{2}}$，两边相等。',
    ],
    analysis: [
      '伯努利方程的关键是代换 $z=y^{1-\\alpha}=y^{-1}$，把非线性方程线性化；$y\\equiv0$ 也是原方程的解，但不满足 $y(0)=1$。解在 $x=1$ 处无定义，存在区间为 $(-\\infty,1)$。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 10 章 级数 ----------
  {
    id: 'q-pk-10-3-x1',
    sectionId: 'pk-10-3',
    difficulty: 'exam',
    kind: 'choice',
    stem: '设 $p$ 为实常数，级数 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n-1}}{n^{p}}$ 条件收敛的充要条件是',
    options: ['$0<p<1$', '$p>1$', '$p\\le0$', '$0<p\\le1$'],
    answer: 'D',
    answerLatex: '0<p\\le1',
    analysis: [
      '绝对收敛性：$\\sum\\dfrac{1}{n^{p}}$ 是 $p$ 级数，当且仅当 $p>1$ 时收敛。',
      '收敛性：$p>0$ 时 $\\dfrac{1}{n^{p}}$ 单调递减趋于 $0$，由莱布尼茨判别法交错级数收敛；$p\\le0$ 时通项不趋于 $0$，级数发散。',
      '条件收敛即“收敛但非绝对收敛”，故 $p>0$ 且 $p\\le1$，即 $0<p\\le1$。$p=1$ 时 $\\sum\\dfrac{(-1)^{n-1}}{n}=\\ln2$ 收敛而调和级数发散，边界必须保留。',
      '典型错误：漏掉 $p=1$（误选 $0<p<1$），或把绝对收敛的条件 $p>1$ 当成答案。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-10-5-x2',
    sectionId: 'pk-10-5',
    difficulty: 'exam',
    kind: 'solution',
    stem: '求幂级数 $\\displaystyle\\sum_{n=1}^{\\infty}n(n+1)x^{n}$ 的收敛域与和函数。',
    hint: [
      '用比值法求收敛半径，或注意 $n(n+1)$ 是 $x^{n+1}$ 求导两次后产生的系数。',
      '端点 $x=\\pm1$ 单独考察通项是否趋于 $0$。',
      '在 $|x|<1$ 内逐项求导：$\\sum\\limits_{n\\ge1}n(n+1)x^{n-1}=\\left(\\dfrac{x^{2}}{1-x}\\right)^{\\prime\\prime}$，再乘 $x$。',
    ],
    solution: [
      '$a_n=n(n+1)$，$\\dfrac{a_{n+1}}{a_n}=\\dfrac{(n+1)(n+2)}{n(n+1)}\\to1$，故收敛半径 $R=1$。',
      '端点：$x=\\pm1$ 时通项 $n(n+1)(\\pm1)^{n}$ 不趋于 $0$，级数发散。故收敛域为 $(-1,1)$。',
      '当 $|x|<1$ 时，$\\sum\\limits_{n=1}^{\\infty}x^{n+1}=\\dfrac{x^{2}}{1-x}$，在收敛区间内可逐项求导两次：$\\sum\\limits_{n=1}^{\\infty}n(n+1)x^{n-1}=\\left(\\dfrac{x^{2}}{1-x}\\right)^{\\prime\\prime}=\\dfrac{2}{(1-x)^{3}}$。',
      '两边乘 $x$ 得 $S(x)=\\sum\\limits_{n=1}^{\\infty}n(n+1)x^{n}=\\dfrac{2x}{(1-x)^{3}}$，$x\\in(-1,1)$。',
      '检验：$x=\\dfrac12$ 时右端 $=\\dfrac{1}{(1/2)^{3}}=8$，部分和 $2\\cdot\\dfrac12+6\\cdot\\dfrac14+12\\cdot\\dfrac18+\\cdots$ 单调递增趋向 $8$；又 $S(0)=0$ 与级数在 $x=0$ 的值一致。',
    ],
    analysis: [
      '求和函数的标准路径：识别系数为幂次的多项式因子后，用逐项求导（或积分）把系数化简为几何级数；端点必须代回通项检验，不能只凭半径下结论。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 11 章 广义积分与含参变量积分 ----------
  {
    id: 'q-pk-11-1-x1',
    sectionId: 'pk-11-1',
    difficulty: 'exam',
    kind: 'choice',
    stem: '使广义积分 $\\displaystyle\\int_0^{+\\infty}\\dfrac{x^{p}}{1+x^{4}}\\,dx$ 收敛的 $p$ 的取值范围是',
    options: ['$p<3$', '$-1\\le p\\le3$', '$-1<p\\le3$', '$-1<p<3$'],
    answer: 'D',
    answerLatex: '-1<p<3',
    analysis: [
      '在 $x=0$ 附近，$\\dfrac{x^{p}}{1+x^{4}}\\sim x^{p}$，而 $\\int_0^1x^{p}dx$ 收敛当且仅当 $p>-1$。',
      '在 $x\\to+\\infty$ 时，$\\dfrac{x^{p}}{1+x^{4}}\\sim x^{p-4}$，而 $\\int_1^{+\\infty}x^{p-4}dx$ 收敛当且仅当 $p-4<-1$，即 $p<3$。',
      '两段都收敛才收敛，故 $-1<p<3$。',
      '端点不能取到：$p=-1$ 时 $\\int_0^1\\dfrac{dx}{x(1+x^{4})}$ 对数发散；$p=3$ 时 $\\int_1^{+\\infty}\\dfrac{x^{3}}{1+x^{4}}dx=\\dfrac14\\ln(1+x^{4})\\big|_1^{+\\infty}$ 发散。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-11-3-x2',
    sectionId: 'pk-11-3',
    difficulty: 'exam',
    kind: 'solution',
    stem: '计算 $I=\\displaystyle\\int_0^{+\\infty}\\dfrac{e^{-x}-e^{-2x}}{x}\\,dx$。',
    hint: [
      '引入参数 $\\alpha>0$，考虑 $F(\\alpha)=\\int_0^{+\\infty}\\dfrac{e^{-\\alpha x}-e^{-2x}}{x}\\,dx$，先说明它对 $\\alpha$ 可导。',
      '在积分号下求导得 $F^{\\prime}(\\alpha)=-\\int_0^{+\\infty}e^{-\\alpha x}dx=-\\dfrac1\\alpha$。',
      '利用 $F(2)=0$ 确定积分常数，再取 $\\alpha=1$。',
    ],
    solution: [
      '对 $\\alpha>0$，$F(\\alpha)=\\int_0^{+\\infty}\\dfrac{e^{-\\alpha x}-e^{-2x}}{x}\\,dx$ 收敛：$x\\to0$ 时被积函数趋于 $2-\\alpha$（有限），$x\\to+\\infty$ 时被积式不超过 $e^{-cx}/x$（$c=\\min(\\alpha,2)$），而 $\\int_1^{+\\infty}\\dfrac{e^{-cx}}{x}dx$ 收敛。',
      '在任一 $[\\alpha_0,\\alpha_1]\\subset(0,+\\infty)$ 上，$\\left|\\dfrac{\\partial}{\\partial\\alpha}\\dfrac{e^{-\\alpha x}-e^{-2x}}{x}\\right|=e^{-\\alpha x}\\le e^{-\\alpha_0x}$，而 $\\int_0^{+\\infty}e^{-\\alpha_0x}dx=\\dfrac1{\\alpha_0}$ 收敛，故可在积分号下求导：$F^{\\prime}(\\alpha)=-\\int_0^{+\\infty}e^{-\\alpha x}dx=-\\dfrac1\\alpha$。',
      '积分得 $F(\\alpha)=-\\ln\\alpha+C$。又 $F(2)=0$，故 $C=\\ln2$，$F(\\alpha)=\\ln\\dfrac{2}{\\alpha}$。',
      '于是 $I=F(1)=\\ln2$。',
      '数值检验：$\\int_0^{+\\infty}\\dfrac{e^{-x}-e^{-2x}}{x}dx\\approx0.6931=\\ln2$。',
    ],
    analysis: [
      '含参积分求导的关键是验证可导性：需在参数区间上找到与 $\\alpha$ 无关的控制函数（此处 $e^{-\\alpha_0x}$）。$F(2)=0$ 提供了一个自然的定常数点，这是处理差型广义积分的常用技巧。',
    ],
    source: '考研真题结构变式 · 原创',
  },

  // ---------- 第 12 章 傅里叶级数 ----------
  {
    id: 'q-pk-12-1-x1',
    sectionId: 'pk-12-1',
    difficulty: 'exam',
    kind: 'blank',
    stem: '设 $f(x)=x^{2}$（$-\\pi\\le x\\le\\pi$），其傅里叶级数为 $\\dfrac{a_0}{2}+\\sum\\limits_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)$，则 $a_2=$____',
    answer: '1',
    answerLatex: '1',
    analysis: [
      '$f$ 为偶函数，故 $b_n=0$；$a_n=\\dfrac1\\pi\\int_{-\\pi}^{\\pi}x^{2}\\cos nx\\,dx$。',
      '分部积分两次：$\\int x^{2}\\cos nx\\,dx=\\dfrac{x^{2}\\sin nx}{n}+\\dfrac{2x\\cos nx}{n^{2}}-\\dfrac{2\\sin nx}{n^{3}}$，代入上下限 $\\pm\\pi$ 后正弦项为零，得 $a_n=\\dfrac{4(-1)^{n}}{n^{2}}$。',
      '故 $a_2=\\dfrac{4\\cdot1}{4}=1$。可数值验证 $\\dfrac1\\pi\\int_{-\\pi}^{\\pi}x^{2}\\cos2x\\,dx=1$。',
    ],
    source: '考研真题结构变式 · 原创',
  },
  {
    id: 'q-pk-12-2-x2',
    sectionId: 'pk-12-2',
    difficulty: 'exam',
    kind: 'solution',
    stem: '设 $f(x)=|x|$（$-\\pi\\le x\\le\\pi$），把它展开为以 $2\\pi$ 为周期的傅里叶级数，并利用展开式求 $\\displaystyle\\sum_{k=1}^{\\infty}\\dfrac{1}{(2k-1)^{2}}$。',
    hint: [
      '$f$ 是偶函数，故 $b_n=0$，只算 $a_0$ 与 $a_n$。',
      '$a_n=\\dfrac2\\pi\\int_0^{\\pi}x\\cos nx\\,dx$，分部积分后分 $n$ 为奇数、偶数讨论。',
      '在 $x=0$ 处用狄利克雷收敛定理，得到奇倒数平方和。',
    ],
    solution: [
      '$f$ 在 $[-\\pi,\\pi]$ 上连续、分段光滑且为偶函数，故 $b_n=0$。',
      '$a_0=\\dfrac1\\pi\\int_{-\\pi}^{\\pi}|x|\\,dx=\\dfrac2\\pi\\int_0^{\\pi}x\\,dx=\\pi$。',
      '$a_n=\\dfrac1\\pi\\int_{-\\pi}^{\\pi}|x|\\cos nx\\,dx=\\dfrac2\\pi\\int_0^{\\pi}x\\cos nx\\,dx=\\dfrac2\\pi\\cdot\\dfrac{(-1)^{n}-1}{n^{2}}$（$n\\ge1$），故 $a_{2k}=0$，$a_{2k-1}=-\\dfrac{4}{\\pi(2k-1)^{2}}$。',
      '由狄利克雷定理，在 $[-\\pi,\\pi]$ 上 $|x|=\\dfrac{\\pi}{2}-\\dfrac{4}{\\pi}\\sum\\limits_{k=1}^{\\infty}\\dfrac{\\cos(2k-1)x}{(2k-1)^{2}}$。',
      '令 $x=0$：$0=\\dfrac{\\pi}{2}-\\dfrac{4}{\\pi}\\sum\\limits_{k=1}^{\\infty}\\dfrac{1}{(2k-1)^{2}}$，解得 $\\sum\\limits_{k=1}^{\\infty}\\dfrac{1}{(2k-1)^{2}}=\\dfrac{\\pi^{2}}{8}$。数值上 $1+\\dfrac19+\\dfrac1{25}+\\cdots\\approx1.2337$，与 $\\dfrac{\\pi^{2}}{8}$ 一致。',
    ],
    analysis: [
      '偶函数的傅里叶级数是余弦级数；$a_n$ 中的因子 $(-1)^{n}-1$ 使偶数项为零，只剩奇次谐波。利用收敛定理在连续点取值，即可把函数值翻译成数项级数的和。',
    ],
    source: '考研真题结构变式 · 原创',
  },
]
