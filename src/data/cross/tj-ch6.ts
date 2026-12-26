// 同济大学版《高等数学》第 6 章「定积分的应用」· 跨教材精选
// 取材：大连理工大学《高等数学》3.5 微元法，定积分在几何学与物理学中的应用
//       （总量可加性与微元定义、直角坐标/参数方程/极坐标下的面积、旋转体体积、弧长与侧面积、变力做功、液体静压力、引力）；
//       北京大学《高等数学》3.5 定积分的若干应用（弧微分三种形式、圆盘法体积、旋转体侧面积、截面面积已知的立体、摆线弧长、椭圆旋转体）。
// 本文件小节属于同济版，题源只标 DUT / PK，共 3 小节 × 3 题 = 9 题。

import type { CrossProblem } from '../crossProblems'
import { DUT, PK } from './sources'

export const TJ_CH6_CROSS: CrossProblem[] = [
  // ===== tj-6-1 定积分的元素法 =====
  {
    id: 'xp-tj-6-1-1', sectionId: 'tj-6-1', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '设 $f(x)$ 在 $[a,b]$ 上有连续导数且 $f(x)\\ge 0$。把曲线段 $y=f(x)$ 绕 $x$ 轴旋转一周所得旋转曲面的侧面积微元是',
    options: [
      '$\\mathrm{d}S=2\\pi f(x)\\,\\mathrm{d}x$',
      '$\\mathrm{d}S=\\pi f^{2}(x)\\,\\mathrm{d}x$',
      '$\\mathrm{d}S=2\\pi f(x)\\sqrt{1+\\left[f^{\\prime}(x)\\right]^{2}}\\,\\mathrm{d}x$',
      '$\\mathrm{d}S=2\\pi x\\sqrt{1+\\left[f^{\\prime}(x)\\right]^{2}}\\,\\mathrm{d}x$',
    ], correct: 'C',
    hint: [
      '先分清三类微元各管什么：体积用「圆盘面积 $\\times$ 厚度」，侧面积用「周长 $\\times$ 母线」，弧长用弧微分 $\\mathrm{d}s$。',
      '侧面积微元的母线是曲线的一小段弧长，把它用 $\\mathrm{d}x$ 表示时就要代入弧微分公式。',
    ],
    answer: [
      '微元取位于 $[x,x+\\mathrm{d}x]$ 上那小段弧旋转成的小圆台侧面：圆周长为 $2\\pi y=2\\pi f(x)$（绕 $x$ 轴旋转，半径是点到 $x$ 轴的距离，即纵坐标），母线是弧微元 $\\mathrm{d}s$。',
      '由 $\\mathrm{d}s=\\sqrt{1+\\left[f^{\\prime}(x)\\right]^{2}}\\,\\mathrm{d}x$，得 $\\mathrm{d}S=2\\pi f(x)\\,\\mathrm{d}s=2\\pi f(x)\\sqrt{1+\\left[f^{\\prime}(x)\\right]^{2}}\\,\\mathrm{d}x$。',
      '对照干扰项：A 把斜母线当成水平宽度 $\\mathrm{d}x$，误差与 $\\mathrm{d}x$ 同阶，不满足微元要求；B 是圆盘法的体积微元 $\\mathrm{d}V=\\pi f^{2}(x)\\mathrm{d}x$；D 中的 $x$ 是绕 $y$ 轴旋转时才用到的半径。选 C。',
    ],
  },
  {
    id: 'xp-tj-6-1-2', sectionId: 'tj-6-1', type: 'judge', source: DUT, difficulty: 'intermediate',
    stem: '判断：设所求总量 $Q$ 对区间 $[a,b]$ 具有可加性，若对任一小区间 $[x,x+\\mathrm{d}x]$ 上的部分量 $\\Delta Q$ 都有 $\\Delta Q-f(x)\\mathrm{d}x$ 是 $\\mathrm{d}x\\to 0$ 时比 $\\mathrm{d}x$ 高阶的无穷小，其中 $f(x)$ 在 $[a,b]$ 上连续，则 $Q=\\displaystyle\\int_a^{b}f(x)\\,\\mathrm{d}x$。',
    options: ['正确', '错误'], correct: 'A',
    hint: [
      '微元法两步是「化整为零、以常代变」写出 $\\mathrm{d}Q=f(x)\\mathrm{d}x$，再「积零为整」积分；判据藏在近似代替的误差有多大。',
      '把区间任意分划，将各部分量之和拆成黎曼和与误差和两部分，令分划无限加细看误差和趋于什么。',
    ],
    answer: [
      '可加性保证「总量等于各部分量之和」：对分划 $a=x_0<x_1<\\cdots<x_n=b$ 有 $Q=\\sum\\limits_{i=1}^{n}\\Delta Q_i$；而 $\\Delta Q_i=f(\\xi_i)\\Delta x_i+o(\\Delta x_i)$ 正是「以常代变、以直代曲」的要求。',
      '记 $\\lambda=\\max\\limits_i\\Delta x_i$。由 $f$ 在闭区间上连续，高阶无穷小可一致控制：对任意 $\\varepsilon>0$，当 $\\lambda$ 足够小时 $\\left|\\Delta Q_i-f(\\xi_i)\\Delta x_i\\right|\\le\\varepsilon\\Delta x_i$ 对每个 $i$ 成立，于是误差和 $\\le\\varepsilon\\sum\\Delta x_i=\\varepsilon(b-a)$，而 $\\sum f(\\xi_i)\\Delta x_i\\to\\int_a^b f(x)\\mathrm{d}x$。',
      '令 $\\lambda\\to 0$，误差和趋于 $0$，故 $Q=\\int_a^b f(x)\\,\\mathrm{d}x$，这正是元素法的合法性依据；若近似误差只与 $\\mathrm{d}x$ 同阶（例如把旋转面母线的 $\\mathrm{d}s$ 换成 $\\mathrm{d}x$），积分结果一般就不是原量。判断为「正确」。',
    ],
  },
  {
    id: 'xp-tj-6-1-3', sectionId: 'tj-6-1', type: 'solution', source: DUT, difficulty: 'intermediate', answerLabel: '详解',
    stem: '求由抛物线 $x=y^{2}$ 与直线 $y=x-2$ 所围平面图形的面积。要求先说明选哪个变量作积分变量更简便，再用元素法列出积分并计算。',
    hint: [
      '先把直线改写成 $x=y+2$，这样两条边界都能用同一个变量 $y$ 表示。',
      '选积分变量的原则是「微元易写、不必分块」：观察图形上（下）边界或左（右）边界是否各由一条曲线给出。',
    ],
    answer: [
      '联立 $x=y^{2}$ 与 $x=y+2$：$y^{2}=y+2$，即 $(y-2)(y+1)=0$，得 $y=2$（此时 $x=4$）与 $y=-1$（此时 $x=1$），交点为 $(4,2)$ 与 $(1,-1)$。',
      '选 $y$ 为积分变量，区间 $[-1,2]$。取 $y=0$ 试算得直线 $x=2$ 在抛物线 $x=0$ 的右侧，故水平窄条微元为「右减左」：$\\mathrm{d}A=\\left[(y+2)-y^{2}\\right]\\mathrm{d}y$，整个图形一块就够。',
      '若改选 $x$ 为积分变量，下边界在 $x=1$ 处由抛物线下支 $y=-\\sqrt{x}$ 换成直线 $y=x-2$，必须拆成 $[0,1]$ 与 $[1,4]$ 两段分别列微元，明显麻烦。',
      '$A=\\displaystyle\\int_{-1}^{2}\\left[(y+2)-y^{2}\\right]\\mathrm{d}y=\\left[\\dfrac{y^{2}}{2}+2y-\\dfrac{y^{3}}{3}\\right]_{-1}^{2}=\\left(2+4-\\dfrac{8}{3}\\right)-\\left(\\dfrac{1}{2}-2+\\dfrac{1}{3}\\right)=\\dfrac{10}{3}+\\dfrac{7}{6}=\\dfrac{9}{2}$。',
      '验算（对 $x$ 分块）：$A=\\displaystyle\\int_0^{1}2\\sqrt{x}\\,\\mathrm{d}x+\\int_1^{4}\\left(\\sqrt{x}-x+2\\right)\\mathrm{d}x=\\dfrac{4}{3}+\\left[\\dfrac{2}{3}x^{\\frac{3}{2}}-\\dfrac{x^{2}}{2}+2x\\right]_1^{4}=\\dfrac{4}{3}+\\dfrac{19}{6}=\\dfrac{9}{2}$，两种选法结果一致。',
    ],
  },

  // ===== tj-6-2 定积分在几何学上的应用 =====
  {
    id: 'xp-tj-6-2-1', sectionId: 'tj-6-2', type: 'choice', source: DUT, difficulty: 'advanced',
    stem: '心形线 $r=1+\\cos\\theta$ 一整周所围图形的面积为',
    options: [
      '$\\dfrac{3\\pi}{2}$',
      '$\\dfrac{3\\pi}{4}$',
      '$3\\pi$',
      '$\\pi$',
    ], correct: 'A',
    hint: [
      '曲边扇形面积微元来自圆扇形公式：$\\mathrm{d}A=\\dfrac{1}{2}r^{2}(\\theta)\\mathrm{d}\\theta$，先平方再乘 $\\dfrac12$。',
      '展开 $(1+\\cos\\theta)^{2}=1+2\\cos\\theta+\\cos^{2}\\theta$，用降幂公式 $\\cos^{2}\\theta=\\dfrac{1+\\cos 2\\theta}{2}$ 逐项积分；一整周取 $0\\le\\theta\\le 2\\pi$。',
    ],
    answer: [
      '曲线关于极轴对称，$\\theta$ 从 $0$ 到 $2\\pi$ 描出完整一周，$A=\\dfrac{1}{2}\\displaystyle\\int_0^{2\\pi}(1+\\cos\\theta)^{2}\\,\\mathrm{d}\\theta$。',
      '$\\displaystyle\\int_0^{2\\pi}\\left(1+2\\cos\\theta+\\cos^{2}\\theta\\right)\\mathrm{d}\\theta=2\\pi+2\\left[\\sin\\theta\\right]_0^{2\\pi}+\\int_0^{2\\pi}\\dfrac{1+\\cos 2\\theta}{2}\\mathrm{d}\\theta=2\\pi+0+\\pi=3\\pi$。',
      '再乘系数 $\\dfrac12$，得 $A=\\dfrac{3\\pi}{2}$（一般心形线 $r=a(1+\\cos\\theta)$ 的面积为 $\\dfrac{3}{2}\\pi a^{2}$，此处 $a=1$）。',
      '校验：只取上半 $\\dfrac12\\displaystyle\\int_0^{\\pi}(1+\\cos\\theta)^{2}\\mathrm{d}\\theta=\\dfrac12\\left(\\pi+0+\\dfrac{\\pi}{2}\\right)=\\dfrac{3\\pi}{4}$，加倍正是 $\\dfrac{3\\pi}{2}$，可见 B 漏乘了对称的 $2$；C 漏掉扇形系数 $\\dfrac12$；D 只保留展开式的常数项。选 A。',
    ],
  },
  {
    id: 'xp-tj-6-2-2', sectionId: 'tj-6-2', type: 'solution', source: PK, difficulty: 'intermediate', answerLabel: '详解',
    stem: '求摆线（旋轮线）$x=a\\left(t-\\sin t\\right)$，$y=a\\left(1-\\cos t\\right)$（$a>0$，$0\\le t\\le 2\\pi$）第一拱的弧长。',
    hint: [
      '参数式曲线用 $s=\\displaystyle\\int_\\alpha^{\\beta}\\sqrt{\\left[x^{\\prime}(t)\\right]^{2}+\\left[y^{\\prime}(t)\\right]^{2}}\\,\\mathrm{d}t$，不要套直角坐标的 $\\sqrt{1+y^{\\prime 2}}\\,\\mathrm{d}x$。',
      '化简 $2-2\\cos t$ 用半角公式 $1-\\cos t=2\\sin^{2}\\dfrac{t}{2}$；开方出来的是绝对值，要先判断 $\\sin\\dfrac{t}{2}$ 在区间上的符号。',
    ],
    answer: [
      '求导：$x^{\\prime}(t)=a(1-\\cos t)$，$y^{\\prime}(t)=a\\sin t$。',
      '$\\left[x^{\\prime}\\right]^{2}+\\left[y^{\\prime}\\right]^{2}=a^{2}\\left[(1-\\cos t)^{2}+\\sin^{2}t\\right]=a^{2}\\left(2-2\\cos t\\right)=4a^{2}\\sin^{2}\\dfrac{t}{2}$。',
      '开方：$\\sqrt{\\left[x^{\\prime}\\right]^{2}+\\left[y^{\\prime}\\right]^{2}}=2a\\left|\\sin\\dfrac{t}{2}\\right|$；当 $0\\le t\\le 2\\pi$ 时 $0\\le\\dfrac{t}{2}\\le\\pi$，$\\sin\\dfrac{t}{2}\\ge 0$，绝对值可去掉（这一步若判错符号，弧长会积成 $0$）。',
      '$s=2a\\displaystyle\\int_0^{2\\pi}\\sin\\dfrac{t}{2}\\,\\mathrm{d}t=2a\\left[-2\\cos\\dfrac{t}{2}\\right]_0^{2\\pi}=-4a\\left(\\cos\\pi-\\cos 0\\right)=-4a(-2)=8a$。',
      '校验：第一拱的底边（$x$ 从 $0$ 到 $2\\pi a$）长 $2\\pi a\\approx 6.28a$，弧长 $8a$ 略大于该弦长且为滚圆直径 $2a$ 的 $4$ 倍，符合「弧长大于弦长」，结果合理。',
    ],
  },
  {
    id: 'xp-tj-6-2-3', sectionId: 'tj-6-2', type: 'solution', source: DUT, difficulty: 'intermediate', answerLabel: '详解',
    stem: '求椭圆 $\\dfrac{x^{2}}{9}+\\dfrac{y^{2}}{4}=1$ 所围图形分别绕 $x$ 轴与绕 $y$ 轴旋转一周所得旋转体的体积。',
    hint: [
      '先认旋转轴再定半径：绕 $x$ 轴以纵坐标 $y$ 为半径、对 $x$ 积分；绕 $y$ 轴以横坐标 $x$ 为半径、对 $y$ 积分，微元都是 $\\pi r^{2}\\times$厚度。',
      '用椭圆方程把 $y^{2}$（或 $x^{2}$）解出来直接代入，可省去开根号；图形关于坐标轴对称，先算一半再乘 $2$。',
    ],
    answer: [
      '绕 $x$ 轴：由方程得 $y^{2}=4\\left(1-\\dfrac{x^{2}}{9}\\right)$，$x\\in[-3,3]$，圆盘微元 $\\mathrm{d}V=\\pi y^{2}\\mathrm{d}x$，故 $V_x=4\\pi\\displaystyle\\int_{-3}^{3}\\left(1-\\dfrac{x^{2}}{9}\\right)\\mathrm{d}x=8\\pi\\int_0^{3}\\left(1-\\dfrac{x^{2}}{9}\\right)\\mathrm{d}x$（被积函数为偶函数）。',
      '$V_x=8\\pi\\left[x-\\dfrac{x^{3}}{27}\\right]_0^{3}=8\\pi\\left(3-\\dfrac{27}{27}\\right)=8\\pi\\cdot 2=16\\pi$，与椭球体积公式 $\\dfrac{4}{3}\\pi ab^{2}=\\dfrac{4}{3}\\pi\\cdot 3\\cdot 2^{2}=16\\pi$ 吻合。',
      '绕 $y$ 轴：换 $y$ 为积分变量，$x^{2}=9\\left(1-\\dfrac{y^{2}}{4}\\right)$，$y\\in[-2,2]$，半径是横坐标 $x$，故 $V_y=9\\pi\\displaystyle\\int_{-2}^{2}\\left(1-\\dfrac{y^{2}}{4}\\right)\\mathrm{d}y=18\\pi\\int_0^{2}\\left(1-\\dfrac{y^{2}}{4}\\right)\\mathrm{d}y$。',
      '$V_y=18\\pi\\left[y-\\dfrac{y^{3}}{12}\\right]_0^{2}=18\\pi\\left(2-\\dfrac{8}{12}\\right)=18\\pi\\cdot\\dfrac{4}{3}=24\\pi$，即 $\\dfrac{4}{3}\\pi\\cdot 2\\cdot 3^{2}=24\\pi$（绕哪条轴，那条轴上的半轴长充当「高」，另一条半轴是旋转半径）。',
      '校验：$a=b=3$ 时两式都化为 $\\dfrac{4}{3}\\pi\\cdot 27=36\\pi$，恰为半径 $3$ 的球体积；本题 $V_y>V_x$，因为绕 $y$ 轴时半径可达 $3$ 而绕 $x$ 轴时半径只到 $2$，结果合理。',
    ],
  },

  // ===== tj-6-3 定积分在物理学上的应用 =====
  {
    id: 'xp-tj-6-3-1', sectionId: 'tj-6-3', type: 'choice', source: DUT, difficulty: 'advanced',
    stem: '一半径为 $R$ 的圆柱形桶水平放置，内盛密度为 $\\rho$ 的液体，液面恰好过端面的圆心（半桶），重力加速度为 $g$，则该端面一侧所受的液体侧压力为',
    options: [
      '$\\dfrac{1}{2}\\pi\\rho gR^{2}$',
      '$\\dfrac{2}{3}\\rho gR^{3}$',
      '$\\dfrac{4}{3}\\rho gR^{3}$',
      '$\\dfrac{1}{3}\\rho gR^{3}$',
    ], correct: 'B',
    hint: [
      '两个因子都随深度变：深度 $x$ 处压强 $p=\\rho gx$，水平细条的宽度由圆的方程给出，压力微元 $\\mathrm{d}F=\\rho gx\\cdot(\\text{宽度})\\,\\mathrm{d}x$。',
      '以液面为 $x=0$、竖直向下为正方向建系，则下半圆面 $x$ 从 $0$ 积到 $R$；积分时凑微分 $x\\,\\mathrm{d}x=-\\dfrac{1}{2}\\mathrm{d}\\left(R^{2}-x^{2}\\right)$。',
    ],
    answer: [
      '深度 $x$ 处细条宽 $2y=2\\sqrt{R^{2}-x^{2}}$，面积微元 $\\mathrm{d}A=2\\sqrt{R^{2}-x^{2}}\\,\\mathrm{d}x$，于是 $\\mathrm{d}F=\\rho gx\\cdot 2\\sqrt{R^{2}-x^{2}}\\,\\mathrm{d}x$。',
      '$F=2\\rho g\\displaystyle\\int_0^{R}x\\sqrt{R^{2}-x^{2}}\\,\\mathrm{d}x=2\\rho g\\left[-\\dfrac{1}{3}\\left(R^{2}-x^{2}\\right)^{\\frac{3}{2}}\\right]_0^{R}=2\\rho g\\left(0+\\dfrac{R^{3}}{3}\\right)=\\dfrac{2}{3}\\rho gR^{3}$。',
      '用形心验证：半圆面面积 $\\dfrac{\\pi R^{2}}{2}$，其形心深度 $\\dfrac{4R}{3\\pi}$，故 $F=\\rho g\\cdot\\dfrac{4R}{3\\pi}\\cdot\\dfrac{\\pi R^{2}}{2}=\\dfrac{2}{3}\\rho gR^{3}$，两法一致。',
      '干扰项来源：A 是漏掉深度因子 $x$ 直接用 $\\rho g$ 乘面积的结果，量纲是 $\\rho gR^{2}$ 而非力；C 把细条宽度放大一倍；D 漏掉宽度里的系数 $2$。选 B。',
    ],
  },
  {
    id: 'xp-tj-6-3-2', sectionId: 'tj-6-3', type: 'solution', source: DUT, difficulty: 'intermediate', answerLabel: '详解',
    stem: '一底面积为 $S$ 的封闭圆柱形容器内盛有恒温理想气体，压强 $p$ 与体积 $V$ 满足 $pV=k$（$k>0$ 为常数）。气体准静态膨胀，推动面积为 $S$ 的活塞使气柱长度由 $a$ 增大到 $b$（$0<a<b$），求此过程中气体压力所做的功，并求 $k=600$（单位为 $\\mathrm{N}\\cdot\\mathrm{m}$）、$a=0.3\\ \\mathrm{m}$、$b=0.6\\ \\mathrm{m}$ 时的数值。',
    hint: [
      '先把所有物理量统一到一个积分变量上：取气柱长度 $x$，则 $V=xS$、$p=\\dfrac{k}{V}$、活塞受力 $F=pS$。',
      '$F$ 随 $x$ 变化，不能用 $W=Fs$；在 $[x,x+\\mathrm{d}x]$ 上以常代变得 $\\mathrm{d}W=F(x)\\mathrm{d}x$，再沿 $a$ 到 $b$ 积分。',
    ],
    answer: [
      '建模：气柱长为 $x$ 时体积 $V=xS$，由 $pV=k$ 得 $p=\\dfrac{k}{xS}$，故活塞受到的推力 $F(x)=p\\cdot S=\\dfrac{k}{x}$，其中面积 $S$ 被约去（说明功与活塞大小无关，只与 $k$ 和体积比有关）。',
      '功的微元 $\\mathrm{d}W=F(x)\\,\\mathrm{d}x=\\dfrac{k}{x}\\,\\mathrm{d}x$（推力方向与位移方向一致，取正号），积分区间为气柱长度的范围 $[a,b]$。',
      '$W=k\\displaystyle\\int_a^{b}\\dfrac{\\mathrm{d}x}{x}=k\\left[\\ln x\\right]_a^{b}=k\\ln\\dfrac{b}{a}$，也可写成 $W=k\\ln\\dfrac{V_2}{V_1}$（等温膨胀的功只取决于体积比）。',
      '代数值：$W=600\\ln\\dfrac{0.6}{0.3}=600\\ln 2\\approx 600\\times 0.6931=415.9\\ \\mathrm{J}$。',
      '校验：$F(a)=\\dfrac{600}{0.3}=2000\\ \\mathrm{N}$，$F(b)=\\dfrac{600}{0.6}=1000\\ \\mathrm{N}$，位移 $0.3\\ \\mathrm{m}$，变力做功应介于 $1000\\times 0.3=300\\ \\mathrm{J}$ 与 $2000\\times 0.3=600\\ \\mathrm{J}$ 之间，$415.9\\ \\mathrm{J}$ 落在其中且小于「以最大力算」的值，合理；若把 $\\ln$ 误积成 $x$ 就会得到与量纲不符的数。',
    ],
  },
  {
    id: 'xp-tj-6-3-3', sectionId: 'tj-6-3', type: 'judge', source: DUT, difficulty: 'intermediate',
    stem: '判断：求长为 $l$、质量为 $m$ 的均匀细棒对其垂直平分线上距棒 $a$ 处一单位质量质点的引力时，可以直接把各段引力微元的大小相加，即引力大小为 $F=\\displaystyle\\int_{-\\frac{l}{2}}^{\\frac{l}{2}}\\dfrac{Gm\\,\\mathrm{d}x}{l\\left(a^{2}+x^{2}\\right)}$。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '元素法的前提是所求量对区间「可加」；先想一想引力是矢量还是标量，各微元的方向是否相同。',
      '把棒放在 $x$ 轴上、中点取作原点、质点放在 $(0,a)$，写出 $\\mathrm{d}F$ 后沿两个坐标轴分解，再用对称性判断哪个分量为 $0$。',
    ],
    answer: [
      '引力是矢量且各微元方向不同（都沿微元与质点的连线），不满足「可加性」，按大小直接积分相当于把不同方向的力当同向相加，结果必定偏大，故命题不成立。',
      '以 $l=2$、$a=1$、棒质量与质点质量都取 $1$ 检验：题面式子给出 $\\displaystyle\\int_{-1}^{1}\\dfrac{G\\,\\mathrm{d}x}{2\\left(x^{2}+1\\right)}=\\dfrac{G}{2}\\cdot\\dfrac{\\pi}{2}=\\dfrac{\\pi}{4}G\\approx 0.785G$，而按正确做法得 $\\dfrac{2G}{1\\cdot\\sqrt{4+4}}\\approx 0.707G$，前者确实偏大。',
      '正确做法：质量微元 $\\dfrac{m}{l}\\mathrm{d}x$，$\\mathrm{d}F=\\dfrac{Gm\\,\\mathrm{d}x}{l\\left(a^{2}+x^{2}\\right)}$，$\\mathrm{d}F_x$ 与 $\\mathrm{d}F_y$ 才分别可加。由对称性 $F_x=0$；又 $\\cos\\alpha=\\dfrac{a}{\\sqrt{a^{2}+x^{2}}}$，故 $\\mathrm{d}F_y=-\\mathrm{d}F\\cos\\alpha=-\\dfrac{Gma}{l}\\cdot\\dfrac{\\mathrm{d}x}{\\left(a^{2}+x^{2}\\right)^{\\frac{3}{2}}}$。',
      '$F_y=-\\dfrac{2Gma}{l}\\displaystyle\\int_0^{\\frac{l}{2}}\\dfrac{\\mathrm{d}x}{\\left(a^{2}+x^{2}\\right)^{\\frac{3}{2}}}=-\\dfrac{2Gma}{l}\\left[\\dfrac{x}{a^{2}\\sqrt{a^{2}+x^{2}}}\\right]_0^{\\frac{l}{2}}=-\\dfrac{2Gm}{a\\sqrt{4a^{2}+l^{2}}}$，即引力沿中垂线指向棒，大小为 $\\dfrac{2Gm}{a\\sqrt{4a^{2}+l^{2}}}$。判断为「错误」。',
    ],
  },
]
