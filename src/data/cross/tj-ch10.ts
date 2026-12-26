// 同济大学版《高等数学》第 10 章「重积分」· 跨教材精选
// 取材：大连理工大学《高等数学》第 9 章（重积分与曲线曲面积分）；
//       北京大学《高等数学》第 7 章（重积分、三重积分、重积分的应用）。
// 本文件小节属于同济版，题源只标 DUT / PK，共 4 小节 × 3 题 = 12 题。

import type { CrossProblem } from '../crossProblems'
import { DUT, PK } from './sources'

export const TJ_CH10_CROSS: CrossProblem[] = [
  // ===== tj-10-1 二重积分的概念与性质 =====
  {
    id: 'xp-tj-10-1-1', sectionId: 'tj-10-1', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '设 $f(x,y)$ 在有界闭区域 $D$ 上连续且非负，且 $\\iint_D f(x,y)\\,d\\sigma=0$。则',
    options: [
      '$f(x,y)$ 在 $D$ 的边界上等于 $0$',
      '$f(x,y)$ 在 $D$ 内至少有一点为 $0$',
      '$f(x,y)$ 在 $D$ 上不一定恒等于 $0$',
      '$f(x,y)$ 在 $D$ 上恒等于 $0$',
    ], correct: 'D',
    hint: [
      '用反证法：若存在一点使 $f>0$，由连续性在该点邻域内 $f$ 仍大于某个正数。',
      '该邻域上的积分贡献为正，导致整个积分 $>0$，与已知矛盾。',
    ],
    answer: [
      '假设存在 $(x_0,y_0)\\in D$ 使 $f(x_0,y_0)>0$。由连续性，存在该点的一个小邻域 $U\\subset D$，在其上 $f(x,y)>\\frac{1}{2}f(x_0,y_0)>0$。',
      '于是 $\\iint_U f\\,d\\sigma>0$，而 $f\\ge 0$ 保证其余部分积分非负，故 $\\iint_D f\\,d\\sigma>0$，与已知矛盾。',
      '因此 $f(x,y)\\equiv 0$ 在 $D$ 上成立。选 D。',
    ],
  },
  {
    id: 'xp-tj-10-1-2', sectionId: 'tj-10-1', type: 'judge', source: DUT, difficulty: 'basic',
    stem: '判断：若 $f(x,y)$ 在有界闭区域 $D$ 上可积，则 $f(x,y)$ 在 $D$ 上必连续。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '可积的充分条件包括连续、有界且只有有限个间断点、单调等，但这些都是充分而非必要条件。',
      '构造一个只有有限个间断点的有界函数来检验命题。',
    ],
    answer: [
      '可积推不出连续，只能推出有界：无界必不可积，但有界且只有有限个间断点的函数照样可积。',
      '例如在单位正方形 $[0,1]\\times[0,1]$ 上定义 $f(x,y)=1$（除点 $(1,1)$ 外），$f(1,1)=2$。该函数在 $(1,1)$ 处间断，但有界且只有一个间断点，故可积。故判断为「错误」。',
    ],
  },
  {
    id: 'xp-tj-10-1-3', sectionId: 'tj-10-1', type: 'blank', source: DUT, difficulty: 'intermediate',
    stem: '利用估值不等式估计 $I=\\iint_D (x+y+1)\\,d\\sigma$，其中 $D=\\{(x,y)\\mid 0\\le x\\le 1,\\ 0\\le y\\le 2\\}$。则 $I$ 的下界为 ____，上界为 ____。（两空之间用逗号分隔，如 "2,8"）',
    correct: '2,8', accept: ['2，8'], answerLatex: '$2\\le I\\le 8$',
    hint: [
      '先求被积函数 $f(x,y)=x+y+1$ 在矩形区域 $D$ 上的最小值与最大值。',
      '由于 $f_x=1,f_y=1$，内部无极值，最值在边界取得；再用估值不等式 $mS_D\\le\\iint_D f\\,d\\sigma\\le MS_D$。',
    ],
    answer: [
      '在 $D$ 上，$f(x,y)=x+y+1$ 的最小值在 $(0,0)$ 处取得：$m=f(0,0)=1$；最大值在 $(1,2)$ 处取得：$M=f(1,2)=4$。',
      '区域面积 $S_D=1\\times 2=2$。由估值不等式得 $1\\cdot 2\\le I\\le 4\\cdot 2$，即 $2\\le I\\le 8$。',
    ],
  },

  // ===== tj-10-2 二重积分的计算法 =====
  {
    id: 'xp-tj-10-2-1', sectionId: 'tj-10-2', type: 'solution', source: PK, difficulty: 'intermediate', answerLabel: '详解',
    stem: '计算 $\\displaystyle\\int_0^a dx\\int_x^a e^{y^2}\\,dy$（$a>0$）。',
    hint: [
      '直接对 $y$ 积分无法进行，因为 $e^{y^2}$ 的原函数不是初等函数。',
      '从累次积分的上下限还原积分区域 $D$，再交换积分次序改为先对 $x$ 后对 $y$。',
    ],
    answer: [
      '由积分限知区域 $D=\\{(x,y)\\mid 0\\le x\\le a,\\ x\\le y\\le a\\}$，即由直线 $y=x$、$y=a$、$x=0$ 围成的三角形。',
      '交换次序：外层 $y$ 从 $0$ 到 $a$，内层 $x$ 从 $0$ 到 $y$，即 $\\int_0^a dy\\int_0^y e^{y^2}\\,dx$。',
      '内层积分 $\\int_0^y e^{y^2}\\,dx=e^{y^2}\\cdot x\\big|_0^y=ye^{y^2}$。',
      '外层积分 $\\int_0^a ye^{y^2}\\,dy=\\frac{1}{2}e^{y^2}\\big|_0^a=\\frac{1}{2}(e^{a^2}-1)$。',
    ],
  },
  {
    id: 'xp-tj-10-2-2', sectionId: 'tj-10-2', type: 'choice', source: DUT, difficulty: 'advanced',
    stem: '计算 $\\displaystyle\\iint_D e^{x^2+y^2}\\,d\\sigma$，其中 $D:x^2+y^2\\le a^2$（$a>0$）。',
    options: [
      '$2\\pi(e^{a^2}-1)$',
      '$\\pi(e^{a^2}-1)$',
      '$\\pi e^{a^2}$',
      '$\\dfrac{\\pi}{2}(e^{a^2}-1)$',
    ], correct: 'B',
    hint: [
      '区域为圆盘、被积函数含 $x^2+y^2$，适合换极坐标：$x=\\rho\\cos\\theta,\\ y=\\rho\\sin\\theta$。',
      '注意面积元素 $d\\sigma=\\rho\\,d\\rho\\,d\\theta$，勿忘因子 $\\rho$；$\\rho$ 从 $0$ 到 $a$，$\\theta$ 从 $0$ 到 $2\\pi$。',
    ],
    answer: [
      '换极坐标：$x^2+y^2=\\rho^2$，$d\\sigma=\\rho\\,d\\rho\\,d\\theta$，区域变为 $0\\le\\theta\\le 2\\pi$，$0\\le\\rho\\le a$。',
      '原式 $=\\int_0^{2\\pi}d\\theta\\int_0^a e^{\\rho^2}\\rho\\,d\\rho=2\\pi\\cdot\\frac{1}{2}e^{\\rho^2}\\big|_0^a=\\pi(e^{a^2}-1)$。',
      '若漏掉 $\\rho$ 因子会得到选项 C 的错误结果；若把 $\\theta$ 范围误取为 $\\pi$ 会得到选项 D。选 B。',
    ],
  },
  {
    id: 'xp-tj-10-2-3', sectionId: 'tj-10-2', type: 'solution', source: PK, difficulty: 'intermediate', answerLabel: '详解',
    stem: '计算 $\\displaystyle\\iint_D xy\\,d\\sigma$，其中 $D$ 由 $y=x$、$y=0$、$x=1$ 围成。',
    hint: [
      '先画区域 $D$：由三条线围成的三角形，顶点为 $(0,0),(1,0),(1,1)$。',
      '按 X 型区域定限：$0\\le x\\le 1$，$0\\le y\\le x$，先对 $y$ 积分再对 $x$ 积分。',
    ],
    answer: [
      '区域 $D$ 为 X 型：$0\\le x\\le 1$，$0\\le y\\le x$。',
      '$\\iint_D xy\\,d\\sigma=\\int_0^1 dx\\int_0^x xy\\,dy=\\int_0^1 x\\left[\\frac{y^2}{2}\\right]_0^x dx=\\int_0^1 \\frac{x^3}{2}\\,dx$。',
      '$=\\frac{1}{2}\\cdot\\frac{x^4}{4}\\bigg|_0^1=\\frac{1}{8}$。',
    ],
  },

  // ===== tj-10-3 三重积分 =====
  {
    id: 'xp-tj-10-3-1', sectionId: 'tj-10-3', type: 'solution', source: PK, difficulty: 'intermediate', answerLabel: '详解',
    stem: '计算 $\\displaystyle\\iiint_\\Omega z\\,dV$，其中 $\\Omega$ 为上半球体 $x^2+y^2+z^2\\le 1$，$z\\ge 0$。',
    hint: [
      '区域为半球，被积函数简单，适合用球坐标：$x=\\rho\\sin\\varphi\\cos\\theta$，$y=\\rho\\sin\\varphi\\sin\\theta$，$z=\\rho\\cos\\varphi$。',
      '体积元素 $dV=\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta$，勿忘因子 $\\rho^2\\sin\\varphi$；$\\varphi$ 从 $0$ 到 $\\frac{\\pi}{2}$（上半球）。',
    ],
    answer: [
      '用球坐标：$0\\le\\rho\\le 1$，$0\\le\\varphi\\le\\frac{\\pi}{2}$，$0\\le\\theta\\le 2\\pi$，$z=\\rho\\cos\\varphi$，$dV=\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta$。',
      '$\\iiint_\\Omega z\\,dV=\\int_0^{2\\pi}d\\theta\\int_0^{\\pi/2}\\cos\\varphi\\sin\\varphi\\,d\\varphi\\int_0^1 \\rho^3\\,d\\rho$。',
      '$=2\\pi\\cdot\\left[\\frac{\\sin^2\\varphi}{2}\\right]_0^{\\pi/2}\\cdot\\left[\\frac{\\rho^4}{4}\\right]_0^1=2\\pi\\cdot\\frac{1}{2}\\cdot\\frac{1}{4}=\\frac{\\pi}{4}$。',
    ],
  },
  {
    id: 'xp-tj-10-3-2', sectionId: 'tj-10-3', type: 'choice', source: DUT, difficulty: 'advanced',
    stem: '计算 $\\displaystyle\\iiint_\\Omega dV$，其中 $\\Omega$ 是由曲面 $z=x^2+y^2$ 及平面 $z=2$ 所围的区域。',
    options: [
      '$2\\pi$',
      '$\\pi$',
      '$4\\pi$',
      '$\\dfrac{\\pi}{2}$',
    ], correct: 'A',
    hint: [
      '区域是旋转抛物面与平面围成的立体，适合用柱坐标：$x=r\\cos\\theta$，$y=r\\sin\\theta$，$z=z$。',
      '投影区域为圆盘 $x^2+y^2\\le 2$，即 $r\\le\\sqrt{2}$；$z$ 从抛物面 $z=r^2$ 到平面 $z=2$。',
    ],
    answer: [
      '用柱坐标：$0\\le\\theta\\le 2\\pi$，$0\\le r\\le\\sqrt{2}$，$r^2\\le z\\le 2$，$dV=r\\,dr\\,d\\theta\\,dz$。',
      '$V=\\int_0^{2\\pi}d\\theta\\int_0^{\\sqrt{2}}r\\,dr\\int_{r^2}^2 dz=2\\pi\\int_0^{\\sqrt{2}}r(2-r^2)\\,dr$。',
      '$=2\\pi\\left[r^2-\\frac{r^4}{4}\\right]_0^{\\sqrt{2}}=2\\pi\\left(2-\\frac{4}{4}\\right)=2\\pi\\cdot 1=2\\pi$。选 A。',
    ],
  },
  {
    id: 'xp-tj-10-3-3', sectionId: 'tj-10-3', type: 'judge', source: PK, difficulty: 'intermediate',
    stem: '判断：若空间区域 $\\Omega$ 关于 $Oxy$ 平面对称，且 $f(x,y,z)$ 关于 $z$ 为奇函数（即 $f(x,y,-z)=-f(x,y,z)$），则 $\\iiint_\\Omega f(x,y,z)\\,dV=0$。',
    options: ['正确', '错误'], correct: 'A',
    hint: [
      '对称区域上奇函数的积分为零，这是二重积分奇偶性在三重积分中的推广。',
      '将 $\\Omega$ 分成上下两部分 $\\Omega_+$（$z\\ge 0$）和 $\\Omega_-$（$z\\le 0$），做变量替换 $z\\mapsto -z$ 即可证明。',
    ],
    answer: [
      '将 $\\Omega$ 分成 $\\Omega_+=\\{(x,y,z)\\in\\Omega\\mid z\\ge 0\\}$ 和 $\\Omega_-=\\{(x,y,z)\\in\\Omega\\mid z\\le 0\\}$。',
      '在 $\\Omega_-$ 上做变换 $(x,y,z)\\mapsto(x,y,-z)$，则 $\\iiint_{\\Omega_-}f\\,dV=\\iiint_{\\Omega_+}f(x,y,-z)\\,dV=-\\iiint_{\\Omega_+}f(x,y,z)\\,dV$。',
      '两项相加为零，故 $\\iiint_\\Omega f\\,dV=0$。判断为「正确」。',
    ],
  },

  // ===== tj-10-4 重积分的应用 =====
  {
    id: 'xp-tj-10-4-1', sectionId: 'tj-10-4', type: 'solution', source: PK, difficulty: 'intermediate', answerLabel: '详解',
    stem: '求旋转抛物面 $z=x^2+y^2$ 与平面 $z=1$ 所围立体的体积。',
    hint: [
      '立体在 $xy$ 面上的投影为圆盘 $D:x^2+y^2\\le 1$，顶面 $z=1$，底面 $z=x^2+y^2$。',
      '体积 $V=\\iint_D[1-(x^2+y^2)]\\,d\\sigma$，换极坐标计算。',
    ],
    answer: [
      '投影区域 $D:x^2+y^2\\le 1$，体积 $V=\\iint_D[1-(x^2+y^2)]\\,d\\sigma$。',
      '换极坐标：$V=\\int_0^{2\\pi}d\\theta\\int_0^1(1-\\rho^2)\\rho\\,d\\rho=2\\pi\\int_0^1(\\rho-\\rho^3)\\,d\\rho$。',
      '$=2\\pi\\left[\\frac{\\rho^2}{2}-\\frac{\\rho^4}{4}\\right]_0^1=2\\pi\\left(\\frac{1}{2}-\\frac{1}{4}\\right)=2\\pi\\cdot\\frac{1}{4}=\\frac{\\pi}{2}$。',
    ],
  },
  {
    id: 'xp-tj-10-4-2', sectionId: 'tj-10-4', type: 'choice', source: PK, difficulty: 'advanced',
    stem: '设均匀薄板占有区域 $D:x^2+y^2\\le a^2$（$a>0$），密度 $\\rho\\equiv 1$。则该薄板关于 $x$ 轴的转动惯量 $I_x=$',
    options: [
      '$\\dfrac{\\pi a^4}{2}$',
      '$\\pi a^4$',
      '$\\dfrac{\\pi a^4}{4}$',
      '$\\dfrac{\\pi a^4}{8}$',
    ], correct: 'C',
    hint: [
      '转动惯量公式：$I_x=\\iint_D y^2\\rho\\,d\\sigma$，这里 $\\rho=1$。',
      '换极坐标：$y=\\rho\\sin\\theta$，$d\\sigma=\\rho\\,d\\rho\\,d\\theta$，注意积分时 $\\int_0^{2\\pi}\\sin^2\\theta\\,d\\theta=\\pi$。',
    ],
    answer: [
      '$I_x=\\iint_D y^2\\,d\\sigma=\\int_0^{2\\pi}d\\theta\\int_0^a(\\rho\\sin\\theta)^2\\cdot\\rho\\,d\\rho=\\int_0^{2\\pi}\\sin^2\\theta\\,d\\theta\\int_0^a\\rho^3\\,d\\rho$。',
      '$\\int_0^{2\\pi}\\sin^2\\theta\\,d\\theta=\\pi$，$\\int_0^a\\rho^3\\,d\\rho=\\frac{a^4}{4}$。',
      '故 $I_x=\\pi\\cdot\\frac{a^4}{4}=\\frac{\\pi a^4}{4}$。选 C。',
    ],
  },
  {
    id: 'xp-tj-10-4-3', sectionId: 'tj-10-4', type: 'blank', source: DUT, difficulty: 'intermediate',
    stem: '设均匀薄板占有区域 $D=\\{(x,y)\\mid 0\\le x\\le 1,\\ 0\\le y\\le 1\\}$，密度 $\\rho\\equiv 1$。则该薄板的质心横坐标 $\\bar{x}=$ ____。',
    correct: '1/2', accept: ['0.5'], answerLatex: '$\\dfrac{1}{2}$',
    hint: [
      '质心公式：$\\bar{x}=\\dfrac{\\iint_D x\\rho\\,d\\sigma}{\\iint_D\\rho\\,d\\sigma}$，这里 $\\rho=1$。',
      '分母是区域面积，分子是 $\\int_0^1\\int_0^1 x\\,dy\\,dx$。',
    ],
    answer: [
      '分母 $\\iint_D d\\sigma=1\\times 1=1$（正方形面积）。',
      '分子 $\\iint_D x\\,d\\sigma=\\int_0^1 dx\\int_0^1 x\\,dy=\\int_0^1 x\\,dx=\\frac{1}{2}$。',
      '故 $\\bar{x}=\\frac{1/2}{1}=\\frac{1}{2}$。由对称性也可知正方形质心在中心 $(\\frac{1}{2},\\frac{1}{2})$。',
    ],
  },
]
