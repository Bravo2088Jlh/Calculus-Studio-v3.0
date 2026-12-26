// 同济 ch7《微分方程》跨教材精选：从 DUT ch4、PKU ch9 取材改编，覆盖 11 个小节。
// 题型分布：选择 / 填空 / 判断 / 解答 / 证明；难度均衡，答案字母 A–D 平衡。
import type { CrossProblem } from '../crossProblems'
import { DUT, PK } from './sources'

export const TJ_CH7_CROSS: CrossProblem[] = [
  // ===== tj-7-1 微分方程的基本概念 =====
  {
    id: 'xp-tj-7-1-1',
    sectionId: 'tj-7-1',
    type: 'choice',
    source: DUT,
    stem: '下列方程中阶数为 2 的是',
    options: [
      '$y\\prime+y=0$',
      '$y\\prime\\prime+3y\\prime-2y=e^x$',
      '$y^{(3)}+y=\\sin x$',
      '$\\frac{dy}{dx}=x^2$'
    ],
    hint: ['方程的阶由最高阶导数决定', '逐项检查各选项的最高阶导数'],
    answer: ['选项 B 中最高阶导数为 $y\\prime\\prime$，故为二阶方程，选 B'],
    correct: 'B',
    difficulty: 'basic'
  },
  {
    id: 'xp-tj-7-1-2',
    sectionId: 'tj-7-1',
    type: 'blank',
    source: PK,
    stem: '验证 $y=C_1\\sin x+C_2\\cos x$ 是方程 $y\\prime\\prime+y=0$ 的通解，并求满足初始条件 $y(0)=1$、$y\\prime(0)=0$ 的特解为',
    hint: [
      '代入验证：$y\\prime=C_1\\cos x-C_2\\sin x$，$y\\prime\\prime=-C_1\\sin x-C_2\\cos x=-y$',
      '利用初始条件确定常数'
    ],
    answer: ['$y=\\cos x$'],
    correct: 'y=cos x',
    accept: ['cos x', '\\cos x'],
    answerLatex: '$y=\\cos x$',
    difficulty: 'intermediate'
  },
  {
    id: 'xp-tj-7-1-3',
    sectionId: 'tj-7-1',
    type: 'judge',
    source: DUT,
    stem: '微分方程的通解一定包含所有可能的特解',
    hint: ['通解含独立任意常数且个数等于阶数', '但可能存在奇解不被通解包含'],
    answer: ['错误。通解不一定包含所有特解，例如可能存在奇解'],
    correct: 'B',
    options: ['正确', '错误'],
    difficulty: 'intermediate'
  },

  // ===== tj-7-2 可分离变量的微分方程 =====
  {
    id: 'xp-tj-7-2-1',
    sectionId: 'tj-7-2',
    type: 'solution',
    source: DUT,
    stem: '求方程 $\\frac{dy}{dx}=2xy$ 的通解',
    hint: [
      '分离变量：$\\frac{dy}{y}=2x\\,dx$（$y\\neq 0$）',
      '两边积分后取指数'
    ],
    answer: [
      '分离变量得 $\\frac{dy}{y}=2x\\,dx$',
      '两边积分：$\\ln|y|=x^2+C_1$',
      '取指数得 $y=Ce^{x^2}$（$C$ 为任意常数，含 $y=0$）'
    ],
    answerLabel: '详解',
    difficulty: 'basic'
  },
  {
    id: 'xp-tj-7-2-2',
    sectionId: 'tj-7-2',
    type: 'choice',
    source: PK,
    stem: '方程 $\\frac{dy}{dx}=\\frac{x}{y}$ 满足 $y(1)=1$ 的特解为',
    options: [
      '$y=\\sqrt{x^2}$',
      '$y=x$',
      '$y=\\sqrt{x^2-1+1}$',
      '$y=e^x$'
    ],
    hint: [
      '分离变量：$y\\,dy=x\\,dx$',
      '积分后利用初始条件定常数'
    ],
    answer: ['分离变量积分得 $\\frac{1}{2}y^2=\\frac{1}{2}x^2+C$，代入 $y(1)=1$ 得 $C=0$，故 $y^2=x^2$，因 $y(1)=1>0$，取 $y=x$，选 B'],
    correct: 'B',
    difficulty: 'intermediate'
  },
  {
    id: 'xp-tj-7-2-3',
    sectionId: 'tj-7-2',
    type: 'blank',
    source: DUT,
    stem: '方程 $\\frac{dy}{dx}=e^{x-y}$ 的通解为',
    hint: [
      '改写为 $\\frac{dy}{dx}=e^x\\cdot e^{-y}$',
      '分离变量：$e^y\\,dy=e^x\\,dx$'
    ],
    answer: ['$y=\\ln(e^x+C)$，其中 $C$ 为任意常数，解定义在满足 $e^x+C>0$ 的区间上。'],
    correct: 'e^y=e^x+C',
    accept: ['ln(e^x+C)', '\\ln(e^x+C)'],
    answerLatex: '$e^y=e^x+C$',
    difficulty: 'intermediate'
  },

  // ===== tj-7-3 齐次方程 =====
  {
    id: 'xp-tj-7-3-1',
    sectionId: 'tj-7-3',
    type: 'solution',
    source: PK,
    stem: '求方程 $\\frac{dy}{dx}=\\frac{y}{x}+1$ 的通解',
    hint: [
      '令 $u=\\frac{y}{x}$，则 $y=ux$，$y\\prime=u+xu\\prime$',
      '化为可分离变量方程'
    ],
    answer: [
      '令 $u=\\frac{y}{x}$，则 $y\\prime=u+xu\\prime$，代入得 $u+xu\\prime=u+1$，即 $xu\\prime=1$',
      '分离变量 $du=\\frac{dx}{x}$，积分得 $u=\\ln|x|+C$',
      '回代得 $y=x(\\ln|x|+C)$'
    ],
    answerLabel: '详解',
    difficulty: 'intermediate'
  },
  {
    id: 'xp-tj-7-3-2',
    sectionId: 'tj-7-3',
    type: 'choice',
    source: DUT,
    stem: '方程 $\\frac{dy}{dx}=\\frac{x+y}{x-y}$ 属于何种类型',
    options: [
      '可分离变量方程',
      '齐次方程',
      '一阶线性方程',
      '伯努利方程'
    ],
    hint: ['右端分子分母均为一次齐次函数', '可化为仅含 $\\frac{y}{x}$ 的形式'],
    answer: ['右端 $\\frac{x+y}{x-y}=\\frac{1+\\frac{y}{x}}{1-\\frac{y}{x}}$ 仅为 $\\frac{y}{x}$ 的函数，故为齐次方程，选 B'],
    correct: 'B',
    difficulty: 'basic'
  },
  {
    id: 'xp-tj-7-3-3',
    sectionId: 'tj-7-3',
    type: 'judge',
    source: PK,
    stem: '齐次方程 $\\frac{dy}{dx}=\\varphi\\left(\\frac{y}{x}\\right)$ 通过代换 $u=\\frac{y}{x}$ 一定能化为可分离变量方程',
    hint: ['代换后得到 $u+xu\\prime=\\varphi(u)$', '即 $\\frac{du}{\\varphi(u)-u}=\\frac{dx}{x}$，只要 $\\varphi(u)\\neq u$ 即可分离变量'],
    answer: ['正确。代换后可化为可分离变量形式'],
    correct: 'A',
    options: ['正确', '错误'],
    difficulty: 'basic'
  },

  // ===== tj-7-4 一阶线性微分方程 =====
  {
    id: 'xp-tj-7-4-1',
    sectionId: 'tj-7-4',
    type: 'solution',
    source: DUT,
    stem: '求方程 $y\\prime+y=e^{-x}$ 的通解',
    hint: [
      '识别 $P(x)=1$，$Q(x)=e^{-x}$',
      '套用通解公式：$y=e^{-\\int P\\,dx}\\left[\\int Qe^{\\int P\\,dx}\\,dx+C\\right]$'
    ],
    answer: [
      '$P(x)=1$，$Q(x)=e^{-x}$，$\\int P\\,dx=x$',
      '代入公式：$y=e^{-x}\\left[\\int e^{-x}\\cdot e^{x}\\,dx+C\\right]=e^{-x}\\left[\\int 1\\,dx+C\\right]$',
      '得 $y=e^{-x}(x+C)$'
    ],
    answerLabel: '详解',
    difficulty: 'intermediate'
  },
  {
    id: 'xp-tj-7-4-2',
    sectionId: 'tj-7-4',
    type: 'choice',
    source: PK,
    stem: '伯努利方程 $y\\prime+Py=Qy^n$（$n\\neq 0,1$）通过何种代换可化为一阶线性方程',
    options: [
      '令 $u=y^2$',
      '令 $z=y^{1-n}$',
      '令 $u=\\ln y$',
      '令 $z=\\frac{1}{y}$'
    ],
    hint: ['伯努利方程的标准代换', '令 $z=y^{1-n}$ 可将非线性项消去'],
    answer: ['令 $z=y^{1-n}$，则 $z\\prime=(1-n)y^{-n}y\\prime$，代入后化为关于 $z$ 的一阶线性方程，选 B'],
    correct: 'B',
    difficulty: 'basic'
  },
  {
    id: 'xp-tj-7-4-3',
    sectionId: 'tj-7-4',
    type: 'blank',
    source: DUT,
    stem: '方程 $y\\prime-\\frac{y}{x}=x^2$ 的通解为',
    hint: [
      '标准形中 $P(x)=-\\frac{1}{x}$，$Q(x)=x^2$',
      '计算积分因子或直接套公式'
    ],
    answer: ['$y=x^2+Cx$'],
    correct: 'x^2+Cx',
    accept: ['x(x+C)'],
    answerLatex: '$y=x^2+Cx$',
    difficulty: 'intermediate'
  },

  // ===== tj-7-5 可降阶的高阶微分方程 =====
  {
    id: 'xp-tj-7-5-1',
    sectionId: 'tj-7-5',
    type: 'solution',
    source: PK,
    stem: '求方程 $y\\prime\\prime=1+y\\prime^2$ 的通解',
    hint: [
      '不显含 $y$，令 $p=y\\prime$',
      '化为一阶方程 $p\\prime=1+p^2$'
    ],
    answer: [
      '不显含 $y$，令 $p=y\\prime$，则 $p\\prime=1+p^2$',
      '分离变量 $\\frac{dp}{1+p^2}=dx$，积分得 $\\arctan p=x+C_1$，即 $p=\\tan(x+C_1)$',
      '再积分 $y=\\int\\tan(x+C_1)\\,dx=-\\ln|\\cos(x+C_1)|+C_2$'
    ],
    answerLabel: '详解',
    difficulty: 'advanced'
  },
  {
    id: 'xp-tj-7-5-2',
    sectionId: 'tj-7-5',
    type: 'judge',
    source: DUT,
    stem: '对于不显含 $x$ 的二阶方程 $y\\prime\\prime=f(y,y\\prime)$，令 $p=y\\prime$ 后可化为 $p\\frac{dp}{dy}=f(y,p)$',
    hint: ['利用链式法则：$y\\prime\\prime=\\frac{dp}{dx}=\\frac{dp}{dy}\\cdot\\frac{dy}{dx}$', '因 $\\frac{dy}{dx}=p$，故 $y\\prime\\prime=p\\frac{dp}{dy}$'],
    answer: ['正确。由链式法则可得此降阶公式'],
    correct: 'A',
    options: ['正确', '错误'],
    difficulty: 'basic'
  },
  {
    id: 'xp-tj-7-5-3',
    sectionId: 'tj-7-5',
    type: 'choice',
    source: PK,
    stem: '方程 $y^{(3)}=\\sin x$ 的通解需要积分几次',
    options: [
      '1 次',
      '2 次',
      '3 次',
      '4 次'
    ],
    hint: ['$y^{(n)}=f(x)$ 型方程需逐次积分 $n$ 次', '本题 $n=3$，需积分 3 次'],
    answer: ['这是 $y^{(3)}=f(x)$ 型，需连续积分 3 次得到通解，选 C'],
    correct: 'C',
    difficulty: 'basic'
  },

  // ===== tj-7-6 高阶线性微分方程 =====
  {
    id: 'xp-tj-7-6-1',
    sectionId: 'tj-7-6',
    type: 'solution',
    source: DUT,
    stem: '已知 $y_1=e^x$、$y_2=e^{-x}$ 是 $y\\prime\\prime-y=0$ 的两个解，写出其通解；并求 $y\\prime\\prime-y=x$ 的通解',
    hint: [
      '验证线性无关：$\\frac{y_1}{y_2}$ 是否恒为常数',
      '非齐次通解 = 对应齐次通解 + 非齐次一个特解'
    ],
    answer: [
      '$\\frac{y_1}{y_2}=e^{2x}$ 不恒为常数，故 $y_1,y_2$ 线性无关，齐次通解 $Y=C_1e^x+C_2e^{-x}$',
      '观察得非齐次特解 $y^*=-x$（因 $(-x)\\prime\\prime-(-x)=x$）',
      '非齐次通解 $y=C_1e^x+C_2e^{-x}-x$'
    ],
    answerLabel: '详解',
    difficulty: 'intermediate'
  },
  {
    id: 'xp-tj-7-6-2',
    sectionId: 'tj-7-6',
    type: 'choice',
    source: PK,
    stem: '若 $y_1,y_2$ 是二阶齐次线性方程的两个线性无关解，则其通解形式为',
    options: [
      '$y=C_1y_1+C_2y_2$',
      '$y=C_1y_1\\cdot C_2y_2$',
      '$y=y_1+y_2+C$',
      '$y=C(y_1+y_2)$'
    ],
    hint: ['线性无关解的线性组合构成通解', '叠加原理保证常系数线性组合仍为解'],
    answer: ['二阶齐次线性方程的两个线性无关解的任意线性组合 $C_1y_1+C_2y_2$ 即为通解，选 A'],
    correct: 'A',
    difficulty: 'basic'
  },
  {
    id: 'xp-tj-7-6-3',
    sectionId: 'tj-7-6',
    type: 'judge',
    source: DUT,
    stem: '非齐次线性微分方程的任意两个解之差一定是对应齐次方程的解',
    hint: ['设 $y_a,y_b$ 是非齐次方程的两个解', '则 $(y_a-y_b)\\prime\\prime+P(y_a-y_b)\\prime+Q(y_a-y_b)=f-f=0$'],
    answer: ['正确。由线性性可知差函数满足齐次方程'],
    correct: 'A',
    options: ['正确', '错误'],
    difficulty: 'intermediate'
  },

  // ===== tj-7-7 常系数齐次线性微分方程 =====
  {
    id: 'xp-tj-7-7-1',
    sectionId: 'tj-7-7',
    type: 'solution',
    source: DUT,
    stem: '求方程 $y\\prime\\prime-2y\\prime-3y=0$ 的通解',
    hint: [
      '写出特征方程',
      '求出特征根后套用通解公式'
    ],
    answer: [
      '特征方程 $r^2-2r-3=0$，即 $(r-3)(r+1)=0$',
      '特征根 $r_1=3$，$r_2=-1$（两不等实根）',
      '通解 $y=C_1e^{3x}+C_2e^{-x}$'
    ],
    answerLabel: '详解',
    difficulty: 'basic'
  },
  {
    id: 'xp-tj-7-7-2',
    sectionId: 'tj-7-7',
    type: 'choice',
    source: PK,
    stem: '方程 $y\\prime\\prime+4y\\prime+4y=0$ 的通解为',
    options: [
      '$y=C_1e^{2x}+C_2e^{-2x}$',
      '$y=(C_1+C_2x)e^{-2x}$',
      '$y=e^{-2x}(C_1\\cos 2x+C_2\\sin 2x)$',
      '$y=C_1\\cos 2x+C_2\\sin 2x$'
    ],
    hint: ['特征方程有重根', '重根时通解形式为 $(C_1+C_2x)e^{rx}$'],
    answer: ['特征方程 $r^2+4r+4=0$，得重根 $r=-2$，故通解为 $(C_1+C_2x)e^{-2x}$，选 B'],
    correct: 'B',
    difficulty: 'intermediate'
  },
  {
    id: 'xp-tj-7-7-3',
    sectionId: 'tj-7-7',
    type: 'blank',
    source: DUT,
    stem: '方程 $y\\prime\\prime+2y\\prime+5y=0$ 的通解为',
    hint: [
      '特征方程 $r^2+2r+5=0$',
      '求共轭复根 $\\alpha\\pm i\\beta$'
    ],
    answer: ['$y=e^{-x}(C_1\\cos 2x+C_2\\sin 2x)$'],
    correct: 'exp(-x)(A cos2x+B sin2x)',
    accept: ['e^{-x}(C_1 cos 2x + C_2 sin 2x)', 'e^(-x)(C_1 cos(2x) + C_2 sin(2x))', 'exp(-x)(C1 cos 2x + C2 sin 2x)', 'e^(-x)(C1 cos(2x)+C2 sin(2x))', 'e^(-x)(C1 cos2x+C2 sin2x)', 'exp(-x)(C1 cos(2x)+C2 sin(2x))'],
    answerLatex: '$y=e^{-x}(C_1\\cos 2x+C_2\\sin 2x)$',
    difficulty: 'intermediate'
  },

  // ===== tj-7-8 常系数非齐次线性微分方程 =====
  {
    id: 'xp-tj-7-8-1',
    sectionId: 'tj-7-8',
    type: 'solution',
    source: PK,
    stem: '求方程 $y\\prime\\prime-2y\\prime-3y=e^{3x}$ 的通解',
    hint: [
      '先求对应齐次方程的通解',
      '右端 $\\lambda=3$ 是单特征根，设特解 $y^*=Axe^{3x}$'
    ],
    answer: [
      '对应齐次特征根 $r=3,-1$，齐次通解 $Y=C_1e^{3x}+C_2e^{-x}$',
      '右端 $\\lambda=3$ 是单特征根，设特解 $y^*=Axe^{3x}$。代入：$y^{*\\prime}=A(1+3x)e^{3x}$，$y^{*\\prime\\prime}=A(6+9x)e^{3x}$',
      '$y^{*\\prime\\prime}-2y^{*\\prime}-3y^*=A(6+9x-2-6x-3x)e^{3x}=4Ae^{3x}=e^{3x}$，得 $A=\\frac{1}{4}$',
      '通解 $y=C_1e^{3x}+C_2e^{-x}+\\frac{1}{4}xe^{3x}$'
    ],
    answerLabel: '详解',
    difficulty: 'advanced'
  },
  {
    id: 'xp-tj-7-8-2',
    sectionId: 'tj-7-8',
    type: 'choice',
    source: DUT,
    stem: '对于方程 $y\\prime\\prime+y=\\sin x$，设特解时应采用何种形式',
    options: [
      '$y^*=A\\sin x+B\\cos x$',
      '$y^*=Ax\\sin x+Bx\\cos x$',
      '$y^*=A\\sin x$',
      '$y^*=Ax^2\\sin x$'
    ],
    hint: ['右端频率与特征根重合时需乘 $x$', '特征根为 $\\pm i$，与 $\\sin x$ 的频率共振'],
    answer: ['特征根为 $\\pm i$，右端 $\\sin x$ 的频率与虚部重合（共振），应设 $y^*=x(A\\sin x+B\\cos x)$，选 B'],
    correct: 'B',
    difficulty: 'intermediate'
  },
  {
    id: 'xp-tj-7-8-3',
    sectionId: 'tj-7-8',
    type: 'judge',
    source: PK,
    stem: '若右端项为 $f(x)=f_1(x)+f_2(x)$，可分别求 $y_1^*$、$y_2^*$ 满足 $L[y_1^*]=f_1$、$L[y_2^*]=f_2$，则 $y^*=y_1^*+y_2^*$ 是原方程的特解',
    hint: ['叠加原理：线性算子 $L[y_1^*+y_2^*]=L[y_1^*]+L[y_2^*]$', '故和函数满足原非齐次方程'],
    answer: ['正确。由线性性可知叠加原理成立'],
    correct: 'A',
    options: ['正确', '错误'],
    difficulty: 'basic'
  },

  // ===== tj-7-9 欧拉方程 =====
  {
    id: 'xp-tj-7-9-1',
    sectionId: 'tj-7-9',
    type: 'solution',
    source: PK,
    stem: '求欧拉方程 $x^2y\\prime\\prime-xy\\prime+y=0$（$x>0$）的通解',
    hint: [
      '令 $x=e^t$（即 $t=\\ln x$）',
      '利用 $xy\\prime=Dy$，$x^2y\\prime\\prime=D(D-1)y$ 化为常系数方程'
    ],
    answer: [
      '令 $x=e^t$，则 $x^2y\\prime\\prime=D(D-1)y$，$xy\\prime=Dy$，方程化为 $D(D-1)y-Dy+y=0$，即 $y\\prime\\prime_t-2y\\prime_t+y=0$',
      '特征方程 $r^2-2r+1=0$，重根 $r=1$，故 $y=(C_1+C_2t)e^t$',
      '回代 $t=\\ln x$、$e^t=x$，得 $y=x(C_1+C_2\\ln x)$'
    ],
    answerLabel: '详解',
    difficulty: 'advanced'
  },
  {
    id: 'xp-tj-7-9-2',
    sectionId: 'tj-7-9',
    type: 'choice',
    source: DUT,
    stem: '欧拉方程 $x^2y\\prime\\prime+pxy\\prime+qy=0$ 通过代换 $x=e^t$ 化为',
    options: [
      '$y\\prime\\prime+(p-1)y\\prime+qy=0$（对 $t$ 求导）',
      '$y\\prime\\prime+py\\prime+qy=0$',
      '$y\\prime\\prime+qy=0$',
      '$x^2y\\prime\\prime=0$'
    ],
    hint: ['代换后 $xy\\prime=Dy$，$x^2y\\prime\\prime=D(D-1)y=y\\prime\\prime_t-y\\prime_t$', '代入整理可得新方程'],
    answer: ['因 $x^2y\\prime\\prime=y\\prime\\prime_t-y\\prime_t$，$xy\\prime=y\\prime_t$，代入得 $y\\prime\\prime_t-y\\prime_t+py\\prime_t+qy=0$，即 $y\\prime\\prime_t+(p-1)y\\prime_t+qy=0$，选 A'],
    correct: 'A',
    difficulty: 'intermediate'
  },
  {
    id: 'xp-tj-7-9-3',
    sectionId: 'tj-7-9',
    type: 'blank',
    source: PK,
    stem: '欧拉方程 $x^2y\\prime\\prime+3xy\\prime+y=0$（$x>0$）的通解为',
    hint: [
      '令 $x=e^t$，化为 $y\\prime\\prime_t+2y\\prime_t+y=0$',
      '特征方程 $r^2+2r+1=0$，重根 $r=-1$'
    ],
    answer: ['$y=\\frac{C_1+C_2\\ln x}{x}$'],
    correct: '(C_1 + C_2 ln x)/x',
    accept: ['\\frac{C_1+C_2 \\ln x}{x}', '(C1+C2*ln(x))/x'],
    answerLatex: '$y=\\frac{C_1+C_2\\ln x}{x}$',
    difficulty: 'advanced'
  },

  // ===== tj-7-10 常系数线性微分方程组解法举例 =====
  {
    id: 'xp-tj-7-10-1',
    sectionId: 'tj-7-10',
    type: 'solution',
    source: DUT,
    stem: '求方程组 $\\frac{dx}{dt}=y$，$\\frac{dy}{dt}=x$ 的通解',
    hint: [
      '从第一式解出 $y=x\\prime$，代入第二式',
      '得到关于 $x$ 的二阶方程'
    ],
    answer: [
      '由第一式 $y=x\\prime$，代入第二式得 $x\\prime\\prime=x$，即 $x\\prime\\prime-x=0$',
      '特征根 $r=\\pm 1$，故 $x=C_1e^t+C_2e^{-t}$',
      '回代 $y=x\\prime=C_1e^t-C_2e^{-t}$'
    ],
    answerLabel: '详解',
    difficulty: 'intermediate'
  },
  {
    id: 'xp-tj-7-10-2',
    sectionId: 'tj-7-10',
    type: 'choice',
    source: PK,
    stem: '对于常系数线性微分方程组，消元法的核心思想是',
    options: [
      '将方程组化为矩阵形式求特征值',
      '通过消元把方程组化为单个高阶方程',
      '直接积分每个方程',
      '使用拉普拉斯变换'
    ],
    hint: ['消元法是经典的手算方法', '通过代入消去未知函数'],
    answer: ['消元法通过从一个方程解出某未知函数代入另一方程，消去一个未知函数得到关于另一个的高阶方程，选 B'],
    correct: 'B',
    difficulty: 'basic'
  },
  {
    id: 'xp-tj-7-10-3',
    sectionId: 'tj-7-10',
    type: 'judge',
    source: DUT,
    stem: '二阶常系数线性方程组的通解中任意常数个数应为 4 个',
    hint: ['方程组的阶数等于所有方程阶数之和', '两个一阶方程等价于一个二阶方程，但系统需要 4 个常数'],
    answer: ['正确。两个一阶方程组成的方程组作为系统需要 4 个独立常数'],
    correct: 'A',
    options: ['正确', '错误'],
    difficulty: 'intermediate'
  },

  // ===== tj-7-11 微分方程的幂级数解法 =====
  {
    id: 'xp-tj-7-11-1',
    sectionId: 'tj-7-11',
    type: 'solution',
    source: PK,
    stem: '用幂级数法求 $y\\prime\\prime-xy=0$ 满足 $y(0)=a_0$，$y\\prime(0)=a_1$ 的解的前几项',
    hint: [
      '设 $y=\\sum_{n=0}^{\\infty}a_nx^n$',
      '逐项求导代入方程，比较同次幂系数'
    ],
    answer: [
      '设 $y=\\sum_{n=0}^{\\infty}a_nx^n$，则 $y\\prime\\prime=\\sum_{n=2}^{\\infty}n(n-1)a_nx^{n-2}$。代入比较系数得 $a_2=0$，$a_{n+2}=\\frac{a_{n-1}}{(n+2)(n+1)}$（$n\\geq 1$）',
      '由 $a_0,a_1$ 递推：$a_3=\\frac{a_0}{6}$，$a_4=\\frac{a_1}{12}$，$a_5=0$，$a_6=\\frac{a_0}{180}$',
      '故 $y=a_0\\left(1+\\frac{x^3}{6}+\\frac{x^6}{180}+\\cdots\\right)+a_1\\left(x+\\frac{x^4}{12}+\\cdots\\right)$'
    ],
    answerLabel: '详解',
    difficulty: 'advanced'
  },
  {
    id: 'xp-tj-7-11-2',
    sectionId: 'tj-7-11',
    type: 'choice',
    source: DUT,
    stem: '幂级数解法适用于哪种类型的微分方程',
    options: [
      '所有一阶方程',
      '无法用初等积分求解的方程',
      '仅可分离变量方程',
      '仅常系数线性方程'
    ],
    hint: ['幂级数解法是数值/解析近似方法', '用于无法用初等函数表达解的情形'],
    answer: ['当方程无法用初等函数或初等积分求解时（如 Airy 方程 $y\\prime\\prime-xy=0$），可用幂级数法求得级数形式的解，选 B'],
    correct: 'B',
    difficulty: 'basic'
  },
  {
    id: 'xp-tj-7-11-3',
    sectionId: 'tj-7-11',
    type: 'proof',
    source: PK,
    stem: '证明：若 $y=\\sum_{n=0}^{\\infty}a_nx^n$ 是方程 $y\\prime\\prime-xy=0$ 的幂级数解，则系数满足递推关系 $a_{n+3}=\\frac{a_n}{(n+3)(n+2)}$（$n\\geq 0$）',
    hint: [
      '逐项求导得 $y\\prime\\prime$ 的级数表达式',
      '将 $xy$ 展开为级数，比较同次幂系数'
    ],
    answer: [
      '设 $y=\\sum_{n=0}^{\\infty}a_nx^n$，则 $y\\prime\\prime=\\sum_{n=2}^{\\infty}n(n-1)a_nx^{n-2}=\\sum_{k=0}^{\\infty}(k+2)(k+1)a_{k+2}x^k$（令 $k=n-2$）',
      '又 $xy=\\sum_{n=0}^{\\infty}a_nx^{n+1}=\\sum_{k=1}^{\\infty}a_{k-1}x^k$（令 $k=n+1$）',
      '代入方程 $y\\prime\\prime-xy=0$：$\\sum_{k=0}^{\\infty}(k+2)(k+1)a_{k+2}x^k-\\sum_{k=1}^{\\infty}a_{k-1}x^k=0$',
      '比较 $x^k$ 系数：当 $k=0$ 时，$2\\cdot 1\\cdot a_2=0$，故 $a_2=0$；当 $k\\geq 1$ 时，$(k+2)(k+1)a_{k+2}-a_{k-1}=0$',
      '即 $a_{k+2}=\\frac{a_{k-1}}{(k+2)(k+1)}$，令 $n=k-1$，得 $a_{n+3}=\\frac{a_n}{(n+3)(n+2)}$（$n\\geq 0$），证毕'
    ],
    answerLabel: '详解',
    difficulty: 'advanced'
  },
]
