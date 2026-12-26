// 同济大学《高等数学》第七版 ch9「多元函数微分法及其应用」· 跨教材精选
// 取材：大连理工大学 ch8、北京大学 ch6；本文件小节属于同济版，题源只标 DUT / PK。
// 共 8 小节 × 3 题 = 24 题。

import type { CrossProblem } from '../crossProblems'
import { DUT, PK } from './sources'

export const TJ_CH9_CROSS: CrossProblem[] = [
  // ===== tj-9-1 多元函数的基本概念 =====
  {
    id: 'xp-tj-9-1-1', sectionId: 'tj-9-1', type: 'judge', source: DUT, difficulty: 'basic',
    stem: '判断：二元函数 $f(x,y)$ 在点 $(x_0,y_0)$ 处的二重极限存在，当且仅当沿任何直线路径 $y-y_0=k(x-x_0)$ 趋近时极限都存在且相等。',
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
    id: 'xp-tj-9-1-2', sectionId: 'tj-9-1', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '函数 $f(x,y)=\\dfrac{x^2y}{x^4+y^2}$（$(x,y)\\ne(0,0)$，$f(0,0)=0$）在原点处',
    options: ['可微', '偏导不存在', '不连续但偏导存在', '连续'], correct: 'C',
    hint: [
      '先看连续性：沿不同路径极限是否一致？用 $y=kx$ 和 $y=x^2$ 分别代入。',
      '再看偏导：固定另一变量为 $0$，按定义求差商极限。',
    ],
    answer: [
      '沿 $y=kx$：$f(x,kx)=\\dfrac{kx^3}{x^4+k^2x^2}=\\dfrac{kx}{x^2+k^2}\\to 0$（$x\\to 0$）。',
      '沿 $y=x^2$：$f(x,x^2)=\\dfrac{x^4}{x^4+x^4}=\\dfrac{1}{2}\\ne 0$，故二重极限不存在，$f$ 在原点不连续。',
      '但 $f_x(0,0)=\\lim_{h\\to 0}\\dfrac{f(h,0)-0}{h}=0$，同理 $f_y(0,0)=0$，偏导存在。选 C。',
    ],
  },
  {
    id: 'xp-tj-9-1-3', sectionId: 'tj-9-1', type: 'solution', source: PK, difficulty: 'advanced',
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

  // ===== tj-9-2 偏导数 =====
  {
    id: 'xp-tj-9-2-1', sectionId: 'tj-9-2', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '设 $f(x,y)=\\dfrac{xy}{x^{2}+y^{2}}$（$(x,y)\\ne(0,0)$，$f(0,0)=0$），则 $f_{x}(0,0)=$',
    options: ['$1$', '$0$', '$\\infty$', '不存在'], correct: 'B',
    hint: [
      '用偏导定义 $f_{x}(0,0)=\\lim\\limits_{h\\to 0}\\dfrac{f(h,0)-f(0,0)}{h}$。',
      '代入 $y=0$ 时分子恒为零。',
    ],
    answer: [
      '$f(h,0)=\\dfrac{h\\cdot 0}{h^2+0}=0$，故 $f_{x}(0,0)=\\lim\\limits_{h\\to 0}\\dfrac{0-0}{h}=0$。',
      '同理 $f_y(0,0)=0$，但函数在原点不连续（沿 $y=x$ 极限为 $\\dfrac{1}{2}$）。选 B。',
    ],
  },
  {
    id: 'xp-tj-9-2-2', sectionId: 'tj-9-2', type: 'blank', source: PK, difficulty: 'intermediate',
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
    id: 'xp-tj-9-2-3', sectionId: 'tj-9-2', type: 'judge', source: DUT, difficulty: 'basic',
    stem: '判断：若二元函数 $f(x,y)$ 在点 $(x_0,y_0)$ 处的两个混合偏导数 $f_{xy}$ 与 $f_{yx}$ 都存在，则必有 $f_{xy}(x_0,y_0)=f_{yx}(x_0,y_0)$。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '克莱罗定理（混偏导相等）的条件是混合偏导在该点连续，仅有存在性不够。',
      '经典反例：$f(x,y)=\\dfrac{xy(x^2-y^2)}{x^2+y^2}$（原点补 $0$），在原点 $f_{xy}\\ne f_{yx}$。',
    ],
    answer: [
      '错误。混偏导相等需要连续性条件：若 $f_{xy}$ 与 $f_{yx}$ 在 $(x_0,y_0)$ 的某邻域内存在且在该点连续，才保证相等。',
      '反例中两混合偏导在原点都存在但不连续，且值分别为 $1$ 和 $-1$。故判断为「错误」。',
    ],
  },

  // ===== tj-9-3 全微分 =====
  {
    id: 'xp-tj-9-3-1', sectionId: 'tj-9-3', type: 'judge', source: DUT, difficulty: 'basic',
    stem: '判断：若二元函数 $f(x,y)$ 在点 $(x_0,y_0)$ 处的两个偏导数 $f_x$、$f_y$ 都存在，则 $f$ 在该点必可微。',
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
  {
    id: 'xp-tj-9-3-2', sectionId: 'tj-9-3', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '设 $z=x^2y$，则在点 $(1,2)$ 处的全微分 $dz$ 等于',
    options: ['$dx+4dy$', '$4dx+2dy$', '$2dx+4dy$', '$4dx+dy$'], correct: 'D',
    hint: [
      '全微分公式 $dz=z_xdx+z_ydy$，先分别求两个偏导数。',
      '$z_x=2xy$、$z_y=x^2$，代入点 $(1,2)$ 得数值系数。',
    ],
    answer: [
      '$z_x=2xy$，在 $(1,2)$ 处 $z_x=4$；$z_y=x^2$，在 $(1,2)$ 处 $z_y=1$。',
      '故 $dz=4dx+1dy=4dx+dy$，选 D。',
    ],
  },
  {
    id: 'xp-tj-9-3-3', sectionId: 'tj-9-3', type: 'solution', source: PK, difficulty: 'advanced',
    stem: '用全微分作近似计算：当半径 $r$ 从 $10\\,\\mathrm{cm}$ 增加到 $10.1\\,\\mathrm{cm}$、高 $h$ 从 $20\\,\\mathrm{cm}$ 减少到 $19.8\\,\\mathrm{cm}$ 时，圆柱体积 $V=\\pi r^2h$ 的改变量 $\\Delta V$ 的近似值。',
    hint: [
      '全微分 $dV=V_rdr+V_hdh$，其中 $V_r=2\\pi rh$、$V_h=\\pi r^2$。',
      '取 $r=10,h=20,dr=0.1,dh=-0.2$，代入即可。',
    ],
    answer: [
      '$V_r=2\\pi rh=2\\pi\\cdot 10\\cdot 20=400\\pi$，$V_h=\\pi r^2=\\pi\\cdot 100=100\\pi$。',
      '$dV=400\\pi\\cdot 0.1+100\\pi\\cdot(-0.2)=40\\pi-20\\pi=20\\pi\\approx 62.8\\,\\mathrm{cm^3}$。',
      '即体积约增加 $62.8\\,\\mathrm{cm^3}$（精确值可用 $V(10.1,19.8)-V(10,20)$ 验证，误差很小）。',
    ],
    answerLabel: '详解',
  },

  // ===== tj-9-4 多元复合函数的求导法则 =====
  {
    id: 'xp-tj-9-4-1', sectionId: 'tj-9-4', type: 'choice', source: DUT, difficulty: 'intermediate',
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
    id: 'xp-tj-9-4-2', sectionId: 'tj-9-4', type: 'solution', source: PK, difficulty: 'advanced',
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
    id: 'xp-tj-9-4-3', sectionId: 'tj-9-4', type: 'judge', source: DUT, difficulty: 'basic',
    stem: '判断：若 $z=f(u,v)$ 可微，$u=u(x,y)$、$v=v(x,y)$ 也可微，则全微分形式不变性表明 $dz=f_udu+f_vdv$ 恒成立，无论 $u,v$ 是中间变量还是自变量。',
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

  // ===== tj-9-5 隐函数的求导公式 =====
  {
    id: 'xp-tj-9-5-1', sectionId: 'tj-9-5', type: 'choice', source: DUT, difficulty: 'intermediate',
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
    id: 'xp-tj-9-5-2', sectionId: 'tj-9-5', type: 'solution', source: PK, difficulty: 'advanced',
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
    id: 'xp-tj-9-5-3', sectionId: 'tj-9-5', type: 'judge', source: DUT, difficulty: 'basic',
    stem: '判断：由方程 $F(x,y)=0$ 确定的隐函数 $y=y(x)$，其导数公式 $\\dfrac{dy}{dx}=-\\dfrac{F_x}{F_y}$ 中的负号可以省略。',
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

  // ===== tj-9-6 多元函数微分学的几何应用 =====
  {
    id: 'xp-tj-9-6-1', sectionId: 'tj-9-6', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '球面 $x^2+y^2+z^2=14$ 在点 $(1,2,3)$ 处的切平面方程为',
    options: ['$x+y+z=6$', '$2x+4y+6z=14$', '$x+2y+3z=0$', '$x+2y+3z=14$'], correct: 'D',
    hint: [
      '曲面 $F(x,y,z)=0$ 的切平面法向量为梯度 $(F_x,F_y,F_z)$。',
      '这里 $F=x^2+y^2+z^2-14$，法向量 $(2x,2y,2z)$ 在 $(1,2,3)$ 处为 $(2,4,6)$，可简化为 $(1,2,3)$。',
    ],
    answer: [
      '法向量 $(1,2,3)$，切平面方程 $1(x-1)+2(y-2)+3(z-3)=0$。',
      '展开得 $x+2y+3z-1-4-9=0$，即 $x+2y+3z=14$，选 D。',
    ],
  },
  {
    id: 'xp-tj-9-6-2', sectionId: 'tj-9-6', type: 'solution', source: PK, difficulty: 'advanced',
    stem: '求空间曲线 $x=t,y=t^2,z=t^3$ 在点 $(1,1,1)$ 处的切线与法平面方程。',
    hint: [
      '参数曲线在 $t_0$ 处的切向量为 $(x\'(t_0),y\'(t_0),z\'(t_0))$。',
      '切线用对称式，法平面以切向量为法向量。',
    ],
    answer: [
      '点 $(1,1,1)$ 对应 $t=1$。切向量 $(x\',y\',z\')=(1,2t,3t^2)\\big|_{t=1}=(1,2,3)$。',
      '切线方程：$\\dfrac{x-1}{1}=\\dfrac{y-1}{2}=\\dfrac{z-1}{3}$。',
      '法平面方程：$1(x-1)+2(y-1)+3(z-1)=0$，即 $x+2y+3z=6$。',
    ],
    answerLabel: '详解',
  },
  {
    id: 'xp-tj-9-6-3', sectionId: 'tj-9-6', type: 'judge', source: DUT, difficulty: 'basic',
    stem: '判断：曲面 $z=f(x,y)$ 在点 $(x_0,y_0,z_0)$ 处的法向量可以取为 $(f_x,f_y,-1)$。',
    options: ['正确', '错误'], correct: 'A',
    hint: [
      '将显式曲面写为隐式 $F(x,y,z)=f(x,y)-z=0$，法向量为 $(F_x,F_y,F_z)=(f_x,f_y,-1)$。',
      '也可以取相反方向 $(-f_x,-f_y,1)$，两者都垂直于切平面。',
    ],
    answer: [
      '正确。显式曲面 $z=f(x,y)$ 的法向量确实为 $(f_x,f_y,-1)$，这是由隐式化 $F=f(x,y)-z=0$ 得到的。',
      '该向量垂直于曲面上过该点的任意切线。故判断为「正确」。',
    ],
  },

  // ===== tj-9-7 方向导数与梯度 =====
  {
    id: 'xp-tj-9-7-1', sectionId: 'tj-9-7', type: 'choice', source: PK, difficulty: 'intermediate',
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
    id: 'xp-tj-9-7-2', sectionId: 'tj-9-7', type: 'blank', source: DUT, difficulty: 'intermediate',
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
    id: 'xp-tj-9-7-3', sectionId: 'tj-9-7', type: 'solution', source: PK, difficulty: 'advanced',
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

  // ===== tj-9-8 多元函数的极值及其求法 =====
  {
    id: 'xp-tj-9-8-1', sectionId: 'tj-9-8', type: 'choice', source: DUT, difficulty: 'intermediate',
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
    id: 'xp-tj-9-8-2', sectionId: 'tj-9-8', type: 'solution', source: PK, difficulty: 'advanced',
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
    id: 'xp-tj-9-8-3', sectionId: 'tj-9-8', type: 'judge', source: DUT, difficulty: 'basic',
    stem: '判断：二元函数 $f(x,y)$ 在驻点 $(x_0,y_0)$ 处，若 $D=f_{xx}f_{yy}-f_{xy}^2<0$，则该点一定是极值点。',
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
