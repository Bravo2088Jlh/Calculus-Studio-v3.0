// 北京大学《高等数学》ch6「多元函数微分学」· 跨教材精选
// 取材：大连理工大学 ch8、同济大学 ch9；本文件小节属于北大版，题源只标 DUT / TJ。
// 共 9 小节 × 3 题 = 27 题。

import type { CrossProblem } from '../crossProblems'
import { DUT, TJ } from './sources'

export const PKU_CH6_CROSS: CrossProblem[] = [
  // ===== pk-6-1 多元函数 =====
  {
    id: 'xp-pk-6-1-1', sectionId: 'pk-6-1', type: 'choice', source: DUT, difficulty: 'basic',
    stem: '点集 $E=\\{(x,y)\\mid 1<x^2+y^2\\le 2\\}\\cup\\{(2,0)\\}$ 中，点 $(2,0)$ 是',
    options: ['内点', '边界点', '聚点', '孤立点'], correct: 'D',
    hint: [
      '内点要求存在邻域完全含于 $E$；边界点的任一邻域既含 $E$ 的点又含不属于 $E$ 的点。',
      '孤立点存在某邻域与 $E$ 只有该点一个交点；聚点的去心邻域总含有 $E$ 中的点。',
    ],
    answer: [
      '点 $(2,0)$ 不在圆环 $1<x^2+y^2\\le 2$ 内，且存在足够小的邻域使其与圆环无交集。',
      '因此该邻域与 $E$ 只有 $(2,0)$ 这一个交点，符合孤立点定义。选 D。',
    ],
  },
  {
    id: 'xp-pk-6-1-2', sectionId: 'pk-6-1', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '函数 $z=\\sqrt{y-x^2}+\\ln(4-x^2-y^2)$ 的定义域为',
    options: [
      '$\\{(x,y)\\mid y\\ge x^2,\\ x^2+y^2<4\\}$',
      '$\\{(x,y)\\mid y>x^2,\\ x^2+y^2\\le 4\\}$',
      '$\\{(x,y)\\mid y\\ge x^2,\\ x^2+y^2\\le 4\\}$',
      '$\\{(x,y)\\mid y>x^2,\\ x^2+y^2<4\\}$'
    ], correct: 'A',
    hint: [
      '根号要求被开方数非负：$y-x^2\\ge 0$。',
      '对数要求真数大于零：$4-x^2-y^2>0$，两者取交集。',
    ],
    answer: [
      '由 $\\sqrt{y-x^2}$ 得 $y\\ge x^2$（抛物线及其上方）。',
      '由 $\\ln(4-x^2-y^2)$ 得 $x^2+y^2<4$（半径 2 的开圆盘内部）。',
      '定义域为两者交集 $\\{(x,y)\\mid y\\ge x^2,\\ x^2+y^2<4\\}$，选 A。',
    ],
  },
  {
    id: 'xp-pk-6-1-3', sectionId: 'pk-6-1', type: 'judge', source: DUT, difficulty: 'basic',
    stem: '判断命题：若平面点集 $E$ 的边界点都属于 $E$，则 $E$ 一定是闭集。',
    options: ['正确', '错误'], correct: 'A',
    hint: [
      '闭集的定义：点集 $E$ 的边界 $\\partial E\\subset E$，即所有边界点都属于 $E$。',
      '开集的定义：$E$ 的所有点都是内点，即 $E$ 不含任何边界点。',
    ],
    answer: [
      '根据闭集定义，若 $E$ 的边界点全体 $\\partial E$ 都包含在 $E$ 中，则 $E$ 为闭集。',
      '例如闭圆盘 $\\{(x,y)\\mid x^2+y^2\\le 1\\}$ 的边界圆周上的点都属于该集合，故为闭集。判断为「正确」。',
    ],
  },

  // ===== pk-6-2 多元函数的极限 =====
  {
    id: 'xp-pk-6-2-1', sectionId: 'pk-6-2', type: 'judge', source: TJ, difficulty: 'basic',
    stem: '判断命题：若二元函数 $f(x,y)$ 沿所有直线路径 $y=kx$ 趋近原点时极限都存在且相等，则二重极限 $\\lim_{(x,y)\\to(0,0)}f(x,y)$ 一定存在。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '二重极限要求动点以任意方式（直线、抛物线、螺旋线等）趋近定点时函数值都趋于同一常数。',
      '仅沿所有直线极限相同是不够的——还需考察曲线路径，如 $y=x^2$ 或 $y=\\sqrt{x}$。',
    ],
    answer: [
      '错误。即使沿所有直线 $y=kx$ 极限都相同，沿曲线路径仍可能得到不同极限。',
      '例如 $f(x,y)=\\dfrac{x^2y}{x^4+y^2}$（原点补 $0$）沿 $y=kx$ 极限均为 $0$，但沿 $y=x^2$ 得 $\\dfrac{1}{2}$，故二重极限不存在。判断为「错误」。',
    ],
  },
  {
    id: 'xp-pk-6-2-2', sectionId: 'pk-6-2', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '极限 $\\lim_{(x,y)\\to(0,0)}\\dfrac{x^2y}{x^4+y^2}$',
    options: ['等于 0', '等于 1', '不存在', '等于 $\\dfrac{1}{2}$'], correct: 'C',
    hint: [
      '沿不同路径趋近原点，观察极限值是否一致。',
      '先试直线路径 $y=kx$，再试曲线路径如 $y=x^2$。',
    ],
    answer: [
      '沿 $y=kx$：$\\dfrac{x^2(kx)}{x^4+k^2x^2}=\\dfrac{kx^3}{x^2(x^2+k^2)}=\\dfrac{kx}{x^2+k^2}\\to 0$（$x\\to 0$）。',
      '沿 $y=x^2$：$\\dfrac{x^2\\cdot x^2}{x^4+x^4}=\\dfrac{x^4}{2x^4}=\\dfrac{1}{2}$。',
      '两条路径极限不同（$0$ 与 $\\dfrac{1}{2}$），故二重极限不存在。选 C。',
    ],
  },
  {
    id: 'xp-pk-6-2-3', sectionId: 'pk-6-2', type: 'solution', source: TJ, difficulty: 'advanced',
    stem: '讨论累次极限 $\\lim_{x\\to 0}\\lim_{y\\to 0}\\dfrac{x-y}{x+y}$ 与 $\\lim_{y\\to 0}\\lim_{x\\to 0}\\dfrac{x-y}{x+y}$ 是否存在，并说明它们与二重极限的关系。',
    hint: [
      '累次极限是先后令一个变量趋于定点：先内层后外层，注意分母不能为零。',
      '若两个累次极限存在但不相等，则二重极限一定不存在。',
    ],
    answer: [
      '先内层 $y\\to 0$：$\\lim_{y\\to 0}\\dfrac{x-y}{x+y}=\\dfrac{x}{x}=1$（$x\\ne 0$），再外层 $x\\to 0$ 得 $1$。',
      '先内层 $x\\to 0$：$\\lim_{x\\to 0}\\dfrac{x-y}{x+y}=\\dfrac{-y}{y}=-1$（$y\\ne 0$），再外层 $y\\to 0$ 得 $-1$。',
      '两个累次极限分别为 $1$ 和 $-1$，不相等，故二重极限 $\\lim_{(x,y)\\to(0,0)}\\dfrac{x-y}{x+y}$ 不存在。',
    ],
    answerLabel: '详解',
  },

  // ===== pk-6-3 多元函数的连续性 =====
  {
    id: 'xp-pk-6-3-1', sectionId: 'pk-6-3', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '函数 $f(x,y)=\\begin{cases}\\dfrac{x^2y^2}{x^4+y^4},&(x,y)\\ne(0,0)\\\\0,&(x,y)=(0,0)\\end{cases}$ 在何处连续？',
    options: [
      '在 $\\mathbb{R}^2$ 上处处连续',
      '除原点外处处连续',
      '仅在原点连续',
      '处处不连续'
    ], correct: 'B',
    hint: [
      '当 $(x_0,y_0)\\ne(0,0)$ 时，分母非零，由四则运算法则极限等于函数值。',
      '在原点需单独验证：沿不同路径极限是否一致？用 $y=kx$ 代入。',
    ],
    answer: [
      '当 $(x_0,y_0)\\ne(0,0)$ 时分母 $x_0^4+y_0^4\\ne0$，故连续。',
      '在原点沿 $y=kx$：$f=\\dfrac{x^2k^2x^2}{x^4+k^4x^4}=\\dfrac{k^2}{1+k^4}$，随 $k$ 变化，极限不存在，故在原点不连续。',
      '因此除原点外处处连续。选 B。',
    ],
  },
  {
    id: 'xp-pk-6-3-2', sectionId: 'pk-6-3', type: 'judge', source: DUT, difficulty: 'basic',
    stem: '判断命题：若二元函数 $f(x,y)$ 在点 $(x_0,y_0)$ 处连续，则它在该点的两个偏导数一定存在。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '一元函数中可导必连续，但多元函数中连续与可偏导没有必然联系。',
      '反例：$f(x,y)=|x|+|y|$ 在原点连续，但两偏导都不存在（绝对值函数在零点不可导）。',
    ],
    answer: [
      '错误。多元函数连续不能保证偏导存在。例如 $f(x,y)=|x|+|y|$ 在原点连续。',
      '但 $f_x(0,0)=\\lim_{h\\to 0}\\dfrac{|h|-0}{h}$ 不存在（左右极限分别为 $1$ 和 $-1$）。',
      '同理 $f_y(0,0)$ 也不存在。故判断为「错误」。',
    ],
  },
  {
    id: 'xp-pk-6-3-3', sectionId: 'pk-6-3', type: 'solution', source: DUT, difficulty: 'advanced',
    stem: '证明函数 $f(x,y)=\\sin(x+y)+|x+y+1|$ 在 $\\mathbb{R}^2$ 上处处连续。',
    hint: [
      '利用和差化积公式估计 $|\\sin(x+y)-\\sin(x_0+y_0)|$。',
      '利用三角不等式 $||a|-|b||\\le|a-b|$ 估计绝对值项的差。',
    ],
    answer: [
      '对任意 $(x_0,y_0)$，先估计正弦项：$|\\sin(x+y)-\\sin(x_0+y_0)|\\le|(x+y)-(x_0+y_0)|\\le|x-x_0|+|y-y_0|$。',
      '再估计绝对值项：$||x+y+1|-|x_0+y_0+1||\\le|(x+y+1)-(x_0+y_0+1)|=|x-x_0|+|y-y_0|$。',
      '相加得 $|f(x,y)-f(x_0,y_0)|\\le 2|x-x_0|+2|y-y_0|$。',
      '对任意 $\\varepsilon>0$，取 $\\delta=\\varepsilon/4$，当 $|x-x_0|<\\delta$ 且 $|y-y_0|<\\delta$ 时，上式 $<\\varepsilon$，故 $f$ 在 $(x_0,y_0)$ 连续。由 $(x_0,y_0)$ 任意性，$f$ 在 $\\mathbb{R}^2$ 上处处连续。',
    ],
    answerLabel: '详解',
  },

  // ===== pk-6-4 偏导数与全微分 =====
  {
    id: 'xp-pk-6-4-1', sectionId: 'pk-6-4', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '设 $f(x,y)=\\dfrac{x^{2}y}{x^{2}+y^{2}}$（$(x,y)\\ne(0,0)$），$f(0,0)=0$，则 $f$ 在 $(0,0)$ 处',
    options: ['偏导存在且可微', '偏导存在但不可微', '偏导不存在', '可微但偏导不存在'], correct: 'B',
    hint: [
      '用定义算 $f_x(0,0)$ 和 $f_y(0,0)$。',
      '检查可微性需验证 $\\lim\\limits_{(\\Delta x,\\Delta y)\\to(0,0)}\\dfrac{f(\\Delta x,\\Delta y)-f(0,0)-f_x\\Delta x-f_y\\Delta y}{\\sqrt{\\Delta x^{2}+\\Delta y^{2}}}=0$ 是否成立。',
    ],
    answer: [
      '$f_x(0,0)=\\lim\\limits_{h\\to 0}\\dfrac{f(h,0)}{h}=0$，同理 $f_y(0,0)=0$。',
      '但沿 $y=x$ 趋近时 $f(x,x)=\\dfrac{x^3}{2x^2}=\\dfrac{x}{2}$，而可微要求线性近似误差为高阶无穷小，这里不满足。',
      '故偏导存在但不可微。选 B。',
    ],
  },
  {
    id: 'xp-pk-6-4-2', sectionId: 'pk-6-4', type: 'blank', source: DUT, difficulty: 'intermediate',
    stem: '设 $z=x^2y+\\sin(xy)$，则混合偏导数 $\\dfrac{\\partial^2 z}{\\partial x\\partial y}\\Big|_{(1,0)}=$ ____。',
    correct: '3', accept: ['3.0'], answerLatex: '3',
    hint: [
      '先求一阶偏导 $z_x$ 或 $z_y$，再对另一变量求偏导。',
      '注意乘积法则和链式法则：$(\\sin(xy))_x=y\\cos(xy)$，$(y\\cos(xy))_y=\\cos(xy)-xy\\sin(xy)$。',
    ],
    answer: [
      '$z_x=2xy+y\\cos(xy)$，再对 $y$ 求偏导：$z_{xy}=2x+\\cos(xy)-xy\\sin(xy)$。',
      '代入 $(1,0)$：$z_{xy}(1,0)=2\\cdot 1+\\cos 0-1\\cdot 0\\cdot\\sin 0=2+1-0=3$。',
    ],
  },
  {
    id: 'xp-pk-6-4-3', sectionId: 'pk-6-4', type: 'judge', source: DUT, difficulty: 'basic',
    stem: '判断命题：若二元函数 $f(x,y)$ 在点 $(x_0,y_0)$ 处的两个偏导数 $f_x$、$f_y$ 都存在，则 $f$ 在该点必可微。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '一元中可导等价于可微，但多元中偏导存在只是可微的必要条件而非充分条件。',
      '经典反例：$f(x,y)=\\dfrac{xy}{x^2+y^2}$（原点补 $0$）在原点两偏导均为 $0$ 但不连续，更不可微。',
    ],
    answer: [
      '错误。可微要求全增量能被线性函数逼近：$\\Delta z=f_x\\Delta x+f_y\\Delta y+o(\\rho)$。',
      '仅有偏导存在不能保证这一点——还需偏导连续才是可微的充分条件。故判断为「错误」。',
    ],
  },

  // ===== pk-6-5 复合函数微分法·一阶全微分形式不变性 =====
  {
    id: 'xp-pk-6-5-1', sectionId: 'pk-6-5', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '设 $w=f(u,v)$，$u=x+y$，$v=xy$，则 $\\dfrac{\\partial w}{\\partial x}=$',
    options: ['$yf_u+f_v$', '$xf_u+yf_v$', '$f_u+f_v$', '$f_u+yf_v$'], correct: 'D',
    hint: [
      '链式法则：每条从 $w$ 到 $x$ 的路径贡献一项乘积，所有路径求和。',
      '$w\\to u\\to x$ 路径：$\\dfrac{\\partial w}{\\partial u}\\dfrac{\\partial u}{\\partial x}=f_u\\cdot 1$；$w\\to v\\to x$ 路径：$\\dfrac{\\partial w}{\\partial v}\\dfrac{\\partial v}{\\partial x}=f_v\\cdot y$。',
    ],
    answer: [
      '$\\dfrac{\\partial w}{\\partial x}=\\dfrac{\\partial w}{\\partial u}\\dfrac{\\partial u}{\\partial x}+\\dfrac{\\partial w}{\\partial v}\\dfrac{\\partial v}{\\partial x}$。',
      '$\\dfrac{\\partial u}{\\partial x}=1$，$\\dfrac{\\partial v}{\\partial x}=y$，故 $\\dfrac{\\partial w}{\\partial x}=f_u\\cdot 1+f_v\\cdot y=f_u+yf_v$，选 D。',
    ],
  },
  {
    id: 'xp-pk-6-5-2', sectionId: 'pk-6-5', type: 'solution', source: DUT, difficulty: 'advanced',
    stem: '设 $z=f(x^2-y^2,2xy)$，$f$ 具有二阶连续偏导数，求 $\\dfrac{\\partial^2 z}{\\partial x^2}$。',
    hint: [
      '先求一阶：令 $u=x^2-y^2$、$v=2xy$，则 $z_x=f_u\\cdot 2x+f_v\\cdot 2y$。',
      '再对 $x$ 求导时注意 $f_u,f_v$ 仍是 $u,v$ 的函数，需再次用链式法则。',
    ],
    answer: [
      '令 $u=x^2-y^2$，$v=2xy$，则 $z_x=2xf_u+2yf_v$。',
      '$\\dfrac{\\partial^2 z}{\\partial x^2}=\\dfrac{\\partial}{\\partial x}(2xf_u)+\\dfrac{\\partial}{\\partial x}(2yf_v)$。',
      '$\\dfrac{\\partial}{\\partial x}(2xf_u)=2f_u+2x(f_{uu}\\cdot 2x+f_{uv}\\cdot 2y)=2f_u+4x^2f_{uu}+4xyf_{uv}$。',
      '$\\dfrac{\\partial}{\\partial x}(2yf_v)=2y(f_{vu}\\cdot 2x+f_{vv}\\cdot 2y)=4xyf_{vu}+4y^2f_{vv}$。',
      '因 $f_{uv}=f_{vu}$，合并得 $\\dfrac{\\partial^2 z}{\\partial x^2}=2f_u+4x^2f_{uu}+8xyf_{uv}+4y^2f_{vv}$。',
    ],
    answerLabel: '详解',
  },
  {
    id: 'xp-pk-6-5-3', sectionId: 'pk-6-5', type: 'judge', source: TJ, difficulty: 'basic',
    stem: '判断命题：若 $z=f(u,v)$ 可微，$u=u(x,y)$、$v=v(x,y)$ 也可微，则全微分形式不变性表明 $dz=f_udu+f_vdv$ 恒成立，无论 $u,v$ 是中间变量还是自变量。',
    options: ['正确', '错误'], correct: 'A',
    hint: [
      '一阶全微分形式不变性是多元微分学的重要性质：$dz$ 的表达式不依赖 $u,v$ 的身份。',
      '这与高阶微分不同——二阶及以上微分不具有形式不变性。',
    ],
    answer: [
      '正确。一阶全微分形式不变性保证 $dz=f_udu+f_vdv$ 始终成立，这为隐式求导和复合函数微分提供了便利。',
      '例如 $u=\\sin(x^2+y^2)$ 时 $du=\\cos(x^2+y^2)d(x^2+y^2)$ 可直接代入。故判断为「正确」。',
    ],
  },

  // ===== pk-6-6 方向导数与梯度 =====
  {
    id: 'xp-pk-6-6-1', sectionId: 'pk-6-6', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '函数 $f(x,y)=x^2+y^2$ 在点 $(1,1)$ 处沿方向 $\\vec{l}=(1,1)$ 的方向导数为',
    options: ['$2\\sqrt{2}$', '$4$', '$2$', '$\\sqrt{2}$'], correct: 'A',
    hint: [
      '方向导数公式 $\\dfrac{\\partial f}{\\partial l}=f_x\\cos\\alpha+f_y\\cos\\beta$，方向向量须先单位化。',
      '$\\vec{l}=(1,1)$ 的模为 $\\sqrt{2}$，单位化后方向余弦为 $\\left(\\dfrac{1}{\\sqrt{2}},\\dfrac{1}{\\sqrt{2}}\\right)$。',
    ],
    answer: [
      '$f_x=2x$，$f_y=2y$，在 $(1,1)$ 处 $\\nabla f=(2,2)$。',
      '单位化 $\\vec{l}$：$\\cos\\alpha=\\cos\\beta=\\dfrac{1}{\\sqrt{2}}$。',
      '$\\dfrac{\\partial f}{\\partial l}=2\\cdot\\dfrac{1}{\\sqrt{2}}+2\\cdot\\dfrac{1}{\\sqrt{2}}=\\dfrac{4}{\\sqrt{2}}=2\\sqrt{2}$，选 A。',
    ],
  },
  {
    id: 'xp-pk-6-6-2', sectionId: 'pk-6-6', type: 'blank', source: DUT, difficulty: 'intermediate',
    stem: '函数 $f(x,y,z)=xyz$ 在点 $(1,2,3)$ 处的梯度 $\\nabla f=$ ____（写成向量形式如 (a,b,c)）。',
    correct: '(6,3,2)', accept: ['6,3,2'], answerLatex: '(6,3,2)',
    hint: [
      '梯度定义为 $\\nabla f=(f_x,f_y,f_z)$，分别求三个偏导数后代入该点。',
      '$f_x=yz$、$f_y=xz$、$f_z=xy$。',
    ],
    answer: [
      '$f_x=yz$，在 $(1,2,3)$ 处 $f_x=6$；$f_y=xz$，$f_y=3$；$f_z=xy$，$f_z=2$。',
      '故 $\\nabla f=(6,3,2)$。梯度指向函数增长最快的方向，其模 $|\\nabla f|=\\sqrt{36+9+4}=7$。',
    ],
  },
  {
    id: 'xp-pk-6-6-3', sectionId: 'pk-6-6', type: 'solution', source: TJ, difficulty: 'advanced',
    stem: '求函数 $f(x,y)=x^2-xy+y^2$ 在点 $(1,1)$ 处沿什么方向方向导数最大？最大值是多少？',
    hint: [
      '方向导数的最大值出现在梯度方向，最大值等于梯度的模。',
      '先求梯度 $\\nabla f=(f_x,f_y)$，再计算其模长和方向。',
    ],
    answer: [
      '$f_x=2x-y$，$f_y=-x+2y$，在 $(1,1)$ 处 $\\nabla f=(1,1)$。',
      '梯度方向即方向导数最大的方向，单位化得 $\\vec{l}^0=\\left(\\dfrac{1}{\\sqrt{2}},\\dfrac{1}{\\sqrt{2}}\\right)$。',
      '最大方向导数值 $=|\\nabla f|=\\sqrt{1^2+1^2}=\\sqrt{2}$。',
      '结论：沿 $(1,1)$ 方向（或单位向量 $\\left(\\dfrac{1}{\\sqrt{2}},\\dfrac{1}{\\sqrt{2}}\\right)$）方向导数最大，最大值为 $\\sqrt{2}$。',
    ],
    answerLabel: '详解',
  },

  // ===== pk-6-7 多元函数的微分中值定理与泰勒公式 =====
  {
    id: 'xp-pk-6-7-1', sectionId: 'pk-6-7', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '函数 $f(x,y)=e^x\\cos y$ 在点 $(0,0)$ 处的二阶泰勒多项式（带佩亚诺余项）为',
    options: [
      '$1+x+\\dfrac{1}{2}x^2-\\dfrac{1}{2}y^2+o(\\rho^2)$',
      '$1+x+\\dfrac{1}{2}x^2+\\dfrac{1}{2}y^2+o(\\rho^2)$',
      '$1+x-\\dfrac{1}{2}x^2-\\dfrac{1}{2}y^2+o(\\rho^2)$',
      '$1+x+y+\\dfrac{1}{2}x^2+o(\\rho^2)$'
    ], correct: 'A',
    hint: [
      '用一元展开 $e^x=1+x+\\frac{1}{2}x^2+o(x^2)$，$\\cos y=1-\\frac{1}{2}y^2+o(y^2)$。',
      '两式相乘，注意 $o(x^2),o(y^2),xy^2,x^2y^2$ 等都是 $o(\\rho^2)$。',
    ],
    answer: [
      '$e^x=1+x+\\dfrac{1}{2}x^2+o(x^2)$，$\\cos y=1-\\dfrac{1}{2}y^2+o(y^2)$。',
      '相乘：$e^x\\cos y=(1+x+\\dfrac{1}{2}x^2)(1-\\dfrac{1}{2}y^2)+o(\\rho^2)=1+x+\\dfrac{1}{2}x^2-\\dfrac{1}{2}y^2+o(\\rho^2)$。',
      '选 A。',
    ],
  },
  {
    id: 'xp-pk-6-7-2', sectionId: 'pk-6-7', type: 'solution', source: DUT, difficulty: 'advanced',
    stem: '求 $f(x,y)=x^2y-xy^2$ 在点 $(2,1)$ 处的三阶泰勒公式，并说明为什么结果恰为原式。',
    hint: [
      '计算各阶偏导在 $(2,1)$ 的值：一阶 $f_x,f_y$，二阶 $f_{xx},f_{xy},f_{yy}$，三阶 $f_{xxx},f_{xxy},f_{xyy},f_{yyy}$。',
      '$n$ 次多项式的 $n$ 阶泰勒多项式就是其自身，因为高阶余项为零。',
    ],
    answer: [
      '各阶偏导在 $(2,1)$ 的值：$f=2$；$f_x=2xy-y^2$，$f_x(2,1)=3$；$f_y=x^2-2xy$，$f_y(2,1)=0$。',
      '二阶：$f_{xx}=2y$，$f_{xx}(2,1)=2$；$f_{xy}=2x-2y$，$f_{xy}(2,1)=2$；$f_{yy}=-2x$，$f_{yy}(2,1)=-4$。',
      '三阶：$f_{xxx}=0$，$f_{xxy}=2$，$f_{xyy}=-2$，$f_{yyy}=0$。',
      '代入三阶泰勒公式并化简：$f=2+3(x-2)+(x-2)^2+2(x-2)(y-1)-2(y-1)^2+(x-2)^2(y-1)-(x-2)(y-1)^2$。',
      '展开后恰为 $x^2y-xy^2$ 本身——因为 $f$ 是三次多项式，其三阶泰勒多项式就是其自身，余项为零。',
    ],
    answerLabel: '详解',
  },
  {
    id: 'xp-pk-6-7-3', sectionId: 'pk-6-7', type: 'judge', source: TJ, difficulty: 'basic',
    stem: '判断命题：若二元函数 $f(x,y)$ 在点 $(x_0,y_0)$ 的某邻域内有连续的二阶偏导数，则混合偏导数 $f_{xy}(x_0,y_0)=f_{yx}(x_0,y_0)$。',
    options: ['正确', '错误'], correct: 'A',
    hint: [
      '这是克莱罗定理（Schwarz 定理）的内容：混合偏导连续时相等。',
      '连续性条件是关键，仅有存在性不够。',
    ],
    answer: [
      '正确。克莱罗定理指出：若 $f_{xy}$ 与 $f_{yx}$ 在 $(x_0,y_0)$ 的某邻域内存在且在该点连续，则两者相等。',
      '题目已给「连续的二阶偏导数」，满足定理条件，故 $f_{xy}=f_{yx}$。判断为「正确」。',
    ],
  },

  // ===== pk-6-8 隐函数存在定理·逆函数存在定理 =====
  {
    id: 'xp-pk-6-8-1', sectionId: 'pk-6-8', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '由方程 $x^2+y^2+z^2=4z$ 确定的隐函数 $z=z(x,y)$，其偏导数 $\\dfrac{\\partial z}{\\partial x}=$',
    options: ['$\\dfrac{2x}{z-4}$', '$\\dfrac{x}{z-2}$', '$-\\dfrac{x}{2-z}$', '$\\dfrac{x}{2-z}$'], correct: 'D',
    hint: [
      '隐函数求导公式：$\\dfrac{\\partial z}{\\partial x}=-\\dfrac{F_x}{F_z}$，其中 $F(x,y,z)=x^2+y^2+z^2-4z$。',
      '先算 $F_x=2x$、$F_z=2z-4$，注意负号。',
    ],
    answer: [
      '$F_x=2x$，$F_z=2z-4$，故 $\\dfrac{\\partial z}{\\partial x}=-\\dfrac{2x}{2z-4}=\\dfrac{x}{2-z}$。',
      '选 D。',
    ],
  },
  {
    id: 'xp-pk-6-8-2', sectionId: 'pk-6-8', type: 'solution', source: DUT, difficulty: 'advanced',
    stem: '设方程组 $\\begin{cases}x^2+y^2-uv=0\\\\xy+u^2-v^2=0\\end{cases}$ 确定 $u=u(x,y)$、$v=v(x,y)$，求 $\\dfrac{\\partial u}{\\partial x}$ 与 $\\dfrac{\\partial v}{\\partial x}$。',
    hint: [
      '两方程对 $x$ 求偏导，把 $u,v$ 看作 $x,y$ 的函数，得到关于 $u_x,v_x$ 的线性方程组。',
      '用克拉默法则求解，雅可比行列式 $J=\\dfrac{D(F,G)}{D(u,v)}=\\begin{vmatrix}-v&-u\\\\2u&-2v\\end{vmatrix}=2(u^2+v^2)$。',
    ],
    answer: [
      '令 $F=x^2+y^2-uv$，$G=xy+u^2-v^2$。两方程对 $x$ 求偏导：$2x-u_xv-uv_x=0$，$y+2uu_x-2vv_x=0$。',
      '整理得线性方程组 $\\begin{cases}vu_x+uv_x=2x\\\\2uu_x-2vv_x=-y\\end{cases}$。',
      '系数行列式 $J=\\begin{vmatrix}v&u\\\\2u&-2v\\end{vmatrix}=-2(v^2+u^2)$。',
      '$u_x=\\dfrac{\\begin{vmatrix}2x&u\\\\-y&-2v\\end{vmatrix}}{J}=\\dfrac{-4xv+uy}{-2(u^2+v^2)}=\\dfrac{4xv-uy}{2(u^2+v^2)}$。',
      '$v_x=\\dfrac{\\begin{vmatrix}v&2x\\\\2u&-y\\end{vmatrix}}{J}=\\dfrac{-vy-4xu}{-2(u^2+v^2)}=\\dfrac{vy+4xu}{2(u^2+v^2)}$。',
    ],
    answerLabel: '详解',
  },
  {
    id: 'xp-pk-6-8-3', sectionId: 'pk-6-8', type: 'judge', source: TJ, difficulty: 'basic',
    stem: '判断命题：由方程 $F(x,y)=0$ 确定的隐函数 $y=y(x)$，其导数公式 $\\dfrac{dy}{dx}=-\\dfrac{F_x}{F_y}$ 中的负号可以省略。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '隐函数求导公式的推导：对 $F(x,y(x))=0$ 两边关于 $x$ 求导，得 $F_x+F_y\\dfrac{dy}{dx}=0$。',
      '解出 $\\dfrac{dy}{dx}$ 时负号来自移项，不可省略。',
    ],
    answer: [
      '错误。由 $F_x+F_y\\dfrac{dy}{dx}=0$ 解出 $\\dfrac{dy}{dx}=-\\dfrac{F_x}{F_y}$，负号是必须的。',
      '几何上，负号反映了等高线法向量与切线斜率的关系。故判断为「错误」。',
    ],
  },

  // ===== pk-6-9 极值问题 =====
  {
    id: 'xp-pk-6-9-1', sectionId: 'pk-6-9', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '函数 $f(x,y)=x^2+y^2-xy-x-y$ 的驻点为',
    options: ['$\\left(\\dfrac{1}{2},\\dfrac{1}{2}\\right)$', '$(-1,-1)$', '$(1,1)$', '$(0,0)$'], correct: 'C',
    hint: [
      '驻点满足 $f_x=0$ 且 $f_y=0$，解联立方程组。',
      '$f_x=2x-y-1$，$f_y=2y-x-1$，解线性方程组即可。',
    ],
    answer: [
      '$f_x=2x-y-1=0$，$f_y=2y-x-1=0$。',
      '由第一式 $y=2x-1$，代入第二式：$2(2x-1)-x-1=0$，即 $3x-3=0$，得 $x=1$，进而 $y=1$。',
      '驻点为 $(1,1)$，选 C。进一步判别：$A=f_{xx}=2$，$B=f_{xy}=-1$，$C=f_{yy}=2$，$D=AC-B^2=3>0$ 且 $A>0$，故为极小值点。',
    ],
  },
  {
    id: 'xp-pk-6-9-2', sectionId: 'pk-6-9', type: 'solution', source: DUT, difficulty: 'advanced',
    stem: '求函数 $z=xy$ 在约束条件 $x+y=1$ 下的条件极值。',
    hint: [
      '用拉格朗日乘子法：构造 $L(x,y,\\lambda)=xy+\\lambda(x+y-1)$。',
      '解方程组 $L_x=0,L_y=0,L_\\lambda=0$ 得条件稳定点，再判别极大或极小。',
    ],
    answer: [
      '构造 $L=xy+\\lambda(x+y-1)$。',
      '$L_x=y+\\lambda=0$，$L_y=x+\\lambda=0$，$L_\\lambda=x+y-1=0$。',
      '由前两式 $x=y=-\\lambda$，代入第三式得 $2x=1$，即 $x=y=\\dfrac{1}{2}$，$\\lambda=-\\dfrac{1}{2}$。',
      '条件极值 $z=\\dfrac{1}{2}\\cdot\\dfrac{1}{2}=\\dfrac{1}{4}$。',
      '判别：由约束 $y=1-x$，$z=x(1-x)$ 是开口向下的抛物线，在 $x=\\dfrac{1}{2}$ 处取最大值，故为条件极大值 $\\dfrac{1}{4}$。',
    ],
    answerLabel: '详解',
  },
  {
    id: 'xp-pk-6-9-3', sectionId: 'pk-6-9', type: 'judge', source: TJ, difficulty: 'basic',
    stem: '判断命题：二元函数 $f(x,y)$ 在驻点 $(x_0,y_0)$ 处，若 $D=f_{xx}f_{yy}-f_{xy}^2<0$，则该点一定是极值点。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '二阶充分条件：$D>0$ 且 $f_{xx}>0$ 为极小，$D>0$ 且 $f_{xx}<0$ 为极大。',
      '$D<0$ 时该点为鞍点（非极值），如 $z=x^2-y^2$ 在原点。',
    ],
    answer: [
      '错误。$D<0$ 时驻点为鞍点，不是极值点。典型例子 $f(x,y)=x^2-y^2$ 在原点 $D=-4<0$，但沿 $x$ 轴向上、沿 $y$ 轴向下，故非极值。',
      '只有 $D>0$ 时才可能是极值点（再由 $f_{xx}$ 符号判别极大或极小）。故判断为「错误」。',
    ],
  },
]
