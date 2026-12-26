import type { CrossProblem } from '../crossProblems'
import { DUT, PK } from './sources'

export const TJ_CH11_CROSS: CrossProblem[] = [
  // tj-11-1 对弧长的曲线积分
  {
    id: 'xp-tj-11-1-1', sectionId: 'tj-11-1', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '设 $L$ 为圆周 $x^2+y^2=a^2$，则 $\\displaystyle\\oint_L \\sqrt{x^2+y^2}\\,ds=$',
    options: ['$2\\pi a^2$', '$\\pi a^2$', '$4\\pi a^2$', '$a^2$'], correct: 'A',
    hint: ['在 $L$ 上 $\\sqrt{x^2+y^2}=a$（常数）。', '第一类曲线积分与方向无关，$\\oint_L ds$ 等于曲线总长。'],
    answer: ['$\\sqrt{x^2+y^2}=a$，故原式 $=a\\oint_L ds=a\\cdot(2\\pi a)=2\\pi a^2$。', '选 A。'],
  },
  {
    id: 'xp-tj-11-1-2', sectionId: 'tj-11-1', type: 'solution', source: PK, difficulty: 'intermediate',
    stem: '计算 $\\displaystyle\\int_L (x+y)\\,ds$，其中 $L$ 是连接 $O(0,0)$、$A(1,0)$、$B(1,1)$ 的折线段 $OAB$。',
    hint: ['利用可加性：$\\int_{OAB}=\\int_{OA}+\\int_{AB}$。', '在水平段 $y=0$，$ds=dx$；在竖直段 $x=1$，$ds=dy$。'],
    answer: ['$OA$：$y=0$，$0\\le x\\le1$，$ds=dx$，$\\int_{OA}(x+y)ds=\\int_0^1 x\\,dx=\\dfrac12$。', '$AB$：$x=1$，$0\\le y\\le1$，$ds=dy$，$\\int_{AB}(x+y)ds=\\int_0^1(1+y)dy=\\dfrac32$。', '合计 $=\\dfrac12+\\dfrac32=2$。'],
    answerLabel: '详解',
  },
  {
    id: 'xp-tj-11-1-3', sectionId: 'tj-11-1', type: 'choice', source: DUT, difficulty: 'advanced',
    stem: '设螺旋线 $\\Gamma:x=a\\cos t,y=a\\sin t,z=bt$（$0\\le t\\le2\\pi$），则 $\\displaystyle\\int_\\Gamma z\\,ds=$',
    options: ['$2\\pi^2 ab\\sqrt{a^2+b^2}$', '$\\pi^2 ab\\sqrt{a^2+b^2}$', '$4\\pi^2 ab\\sqrt{a^2+b^2}$', '$0$'], correct: 'A',
    hint: ['先算弧微分 $ds=\\sqrt{(-a\\sin t)^2+(a\\cos t)^2+b^2}\\,dt$。', '代入 $z=bt$，从 $0$ 到 $2\\pi$ 作定积分。'],
    answer: ['$ds=\\sqrt{a^2+b^2}\\,dt$，$z=bt$。', '$\\int_\\Gamma z\\,ds=\\int_0^{2\\pi} bt\\sqrt{a^2+b^2}\\,dt=b\\sqrt{a^2+b^2}\\cdot\\dfrac{(2\\pi)^2}{2}=2\\pi^2 ab\\sqrt{a^2+b^2}$。', '选 A。'],
  },

  // tj-11-2 对坐标的曲线积分
  {
    id: 'xp-tj-11-2-1', sectionId: 'tj-11-2', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '设 $L$ 为抛物线 $y=x^2$ 上从 $(0,0)$ 到 $(1,1)$ 的一段，则 $\\displaystyle\\int_L xy\\,dx=$',
    options: ['$\\dfrac14$', '$\\dfrac13$', '$\\dfrac15$', '$\\dfrac16$'], correct: 'A',
    hint: ['以 $x$ 为参数，$y=x^2$，$x$ 从 $0$ 变到 $1$。', '代入被积表达式直接积分。'],
    answer: ['$\\int_L xy\\,dx=\\int_0^1 x\\cdot x^2\\,dx=\\int_0^1 x^3 dx=\\dfrac14$。', '选 A。'],
  },
  {
    id: 'xp-tj-11-2-2', sectionId: 'tj-11-2', type: 'judge', source: DUT, difficulty: 'intermediate',
    stem: '命题：若平面向量场 $\\boldsymbol{F}=(P,Q)$ 在单连通区域 $D$ 内满足 $\\dfrac{\\partial P}{\\partial y}=\\dfrac{\\partial Q}{\\partial x}$，则第二型曲线积分 $\\int_{\\widehat{AB}}P\\,dx+Q\\,dy$ 与路径无关。',
    options: ['正确', '错误'],
    hint: ['这是格林公式导出的路径无关等价条件之一。', '注意前提"单连通区域"不可丢。'],
    answer: ['在单连通区域内，$P_y=Q_x$ 与"沿任意闭路积分为零""与路径无关""是全微分"四者等价。', '判断为「正确」。'],
  },
  {
    id: 'xp-tj-11-2-3', sectionId: 'tj-11-2', type: 'solution', source: PK, difficulty: 'advanced',
    stem: '计算 $\\displaystyle\\oint_C \\dfrac{-(x+y)\\,dx+(x-y)\\,dy}{x^2+y^2}$，其中 $C$ 为圆周 $x^2+y^2=a^2$ 逆时针方向。',
    hint: ['取参数方程 $x=a\\cos t,y=a\\sin t$，$t$ 从 $0$ 到 $2\\pi$。', '代入后化简被积表达式。'],
    answer: ['$x=a\\cos t,y=a\\sin t$，$dx=-a\\sin t\\,dt$，$dy=a\\cos t\\,dt$。', '分子 $=-(a\\cos t+a\\sin t)(-a\\sin t)+(a\\cos t-a\\sin t)(a\\cos t)=a^2(\\sin^2t+\\cos^2t)=a^2$。', '分母 $=a^2$，故原式 $=\\int_0^{2\\pi}dt=2\\pi$。'],
    answerLabel: '详解',
  },

  // tj-11-3 格林公式及其应用
  {
    id: 'xp-tj-11-3-1', sectionId: 'tj-11-3', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '设 $L$ 为圆周 $x^2+y^2=a^2$ 逆时针方向，则 $\\displaystyle\\oint_L(x\\,dy-y\\,dx)=$',
    options: ['$2\\pi a^2$', '$\\pi a^2$', '$0$', '$4\\pi a^2$'], correct: 'A',
    hint: ['用格林公式：$\\oint_L P\\,dx+Q\\,dy=\\iint_D(Q_x-P_y)\\,d\\sigma$。', '这里 $P=-y$，$Q=x$，偏导差为 $1-(-1)=2$。'],
    answer: ['$\\iint_D 2\\,d\\sigma=2\\cdot\\pi a^2=2\\pi a^2$。', '选 A。'],
  },
  {
    id: 'xp-tj-11-3-2', sectionId: 'tj-11-3', type: 'solution', source: DUT, difficulty: 'advanced',
    stem: '用格林公式计算 $\\displaystyle\\oint_L (x^2-y)\\,dx+(x+y^2)\\,dy$，其中 $L$ 为单位圆 $x^2+y^2=1$ 逆时针方向。',
    hint: ['识别 $P=x^2-y$，$Q=x+y^2$，计算 $Q_x-P_y$。', '在单位圆盘上作二重积分。'],
    answer: ['$P=x^2-y$，$Q=x+y^2$，$Q_x=1$，$P_y=-1$，故 $Q_x-P_y=2$。', '由格林公式，原式 $=\\iint_D 2\\,dxdy=2\\cdot S_D=2\\pi$（$D$ 为单位圆，面积 $\\pi$）。'],
    answerLabel: '详解',
  },
  {
    id: 'xp-tj-11-3-3', sectionId: 'tj-11-3', type: 'judge', source: PK, difficulty: 'intermediate',
    stem: '命题：在多连通区域（有洞）中，即使处处满足 $\\dfrac{\\partial Q}{\\partial x}=\\dfrac{\\partial P}{\\partial y}$，第二型曲线积分仍可能与路径有关。',
    options: ['正确', '错误'],
    hint: ['经典反例：$P=\\dfrac{-y}{x^2+y^2}$，$Q=\\dfrac{x}{x^2+y^2}$，在原点挖洞的环形区域上 $P_y=Q_x$，但绕原点的闭路积分不为零。', '单连通条件是路径无关等价定理的必要前提。'],
    answer: ['在复连通区域中，$P_y=Q_x$ 不能保证沿含洞的闭路积分为零，因此不一定路径无关。', '判断为「正确」。'],
  },

  // tj-11-4 对面积的曲面积分
  {
    id: 'xp-tj-11-4-1', sectionId: 'tj-11-4', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '锥面 $z=\\sqrt{x^2+y^2}$ 被柱面 $x^2+y^2=1$ 截出部分的表面积为',
    options: ['$\\sqrt2\\pi$', '$2\\pi$', '$\\pi$', '$\\dfrac{\\pi}{2}$'], correct: 'A',
    hint: ['投影到 $xOy$ 面，$D:x^2+y^2\\le1$。', '计算 $z_x,z_y$，得 $dS=\\sqrt{1+z_x^2+z_y^2}\\,dxdy$。'],
    answer: ['$z_x=\\dfrac{x}{\\sqrt{x^2+y^2}}$，$z_y=\\dfrac{y}{\\sqrt{x^2+y^2}}$，$1+z_x^2+z_y^2=2$。', '$dS=\\sqrt2\\,dxdy$，面积 $=\\iint_D\\sqrt2\\,dxdy=\\sqrt2\\pi$。', '选 A。'],
  },
  {
    id: 'xp-tj-11-4-2', sectionId: 'tj-11-4', type: 'solution', source: PK, difficulty: 'advanced',
    stem: '求曲面积分 $\\displaystyle\\iint_S (x^2+y^2+z^2)\\,dS$，其中 $S$ 为圆柱面 $x^2+y^2=R^2$，$0\\le z\\le H$（不含上下底）。',
    hint: ['在 $S$ 上 $x^2+y^2=R^2$，被积函数简化为 $R^2+z^2$。', '将 $S$ 写成 $y=\\pm\\sqrt{R^2-x^2}$ 或用柱坐标参数化。'],
    answer: ['方法一（函数图像）：$S$ 由 $y=\\sqrt{R^2-x^2}$ 和 $y=-\\sqrt{R^2-x^2}$ 组成，$\\sqrt{1+y_x^2+y_z^2}=\\dfrac{R}{\\sqrt{R^2-x^2}}$。', '投影到 $Ozx$ 面：矩形 $-R\\le x\\le R$，$0\\le z\\le H$。', '$\\iint_S(R^2+z^2)dS=2\\iint_D(R^2+z^2)\\dfrac{R}{\\sqrt{R^2-x^2}}dzdx=2R\\int_0^H(R^2+z^2)dz\\int_{-R}^R\\dfrac{dx}{\\sqrt{R^2-x^2}}$。', '$=2R\\pi H(R^2+\\dfrac{H^2}{3})=2\\pi RH(R^2+\\dfrac{H^2}{3})$。'],
    answerLabel: '详解',
  },
  {
    id: 'xp-tj-11-4-3', sectionId: 'tj-11-4', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '半球面 $z=\\sqrt{R^2-x^2-y^2}$ 的表面积为',
    options: ['$2\\pi R^2$', '$4\\pi R^2$', '$\\pi R^2$', '$\\dfrac{2}{3}\\pi R^2$'], correct: 'A',
    hint: ['投影区域 $D:x^2+y^2\\le R^2$。', '$dS=\\dfrac{R}{\\sqrt{R^2-x^2-y^2}}dxdy$，用极坐标计算。'],
    answer: ['$dS=\\dfrac{R}{\\sqrt{R^2-r^2}}rdrd\\theta$，面积 $=\\int_0^{2\\pi}d\\theta\\int_0^R\\dfrac{Rr}{\\sqrt{R^2-r^2}}dr=2\\pi R^2$。', '选 A。'],
  },

  // tj-11-5 对坐标的曲面积分
  {
    id: 'xp-tj-11-5-1', sectionId: 'tj-11-5', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '平面 $z=1$ 被圆 $x^2+y^2=1$ 截出部分取上侧，则 $\\displaystyle\\iint_\\Sigma z\\,dxdy=$',
    options: ['$\\pi$', '$2\\pi$', '$0$', '$1$'], correct: 'A',
    hint: ['上侧为正，投影到 $xOy$ 面 $D:x^2+y^2\\le1$。', '在 $\\Sigma$ 上 $z=1$。'],
    answer: ['$\\iint_\\Sigma z\\,dxdy=+\\iint_D 1\\,dxdy=S_D=\\pi$。', '选 A。'],
  },
  {
    id: 'xp-tj-11-5-2', sectionId: 'tj-11-5', type: 'judge', source: DUT, difficulty: 'intermediate',
    stem: '命题：第二型曲面积分 $\\iint_\\Sigma R\\,dxdy$ 的值与曲面 $\\Sigma$ 所取的侧有关，换侧则积分值变号。',
    options: ['正确', '错误'],
    hint: ['第二型曲面积分本质是向量场通量，法向量反向时点积变号。', '这与第一型曲面积分（与侧无关）形成对比。'],
    answer: ['由定义，$\\iint_{\\Sigma^-}R\\,dxdy=-\\iint_{\\Sigma^+}R\\,dxdy$，换侧确实变号。', '判断为「正确」。'],
  },
  {
    id: 'xp-tj-11-5-3', sectionId: 'tj-11-5', type: 'solution', source: PK, difficulty: 'advanced',
    stem: '计算 $\\displaystyle\\iint_\\Sigma x\\,dydz+y\\,dzdx+z\\,dxdy$，其中 $\\Sigma$ 为平面 $x+y+z=1$ 在第一卦限部分，取法向量与三坐标轴正向均夹锐角的一侧。',
    hint: ['将曲面写成 $z=1-x-y$，投影到 $xOy$ 面 $D:x\\ge0,y\\ge0,x+y\\le1$。', '法向量 $(1,1,1)$ 指向上方/外侧，各投影项符号均为正。'],
    answer: ['$z=1-x-y$，$z_x=-1$，$z_y=-1$。法向量 $(1,1,1)$ 与坐标轴正向均夹锐角，三项均取正号。', '$\\iint_\\Sigma x\\,dydz=\\iint_D x\\,dxdy$，$\\iint_\\Sigma y\\,dzdx=\\iint_D y\\,dxdy$，$\\iint_\\Sigma z\\,dxdy=\\iint_D(1-x-y)dxdy$。', '合计 $=\\iint_D(x+y+1-x-y)dxdy=\\iint_D 1\\,dxdy=S_D=\\dfrac12$（$D$ 为直角边长为 1 的等腰直角三角形）。'],
    answerLabel: '详解',
  },

  // tj-11-6 高斯公式与斯托克斯公式
  {
    id: 'xp-tj-11-6-1', sectionId: 'tj-11-6', type: 'solution', source: DUT, difficulty: 'advanced',
    stem: '用高斯公式计算 $\\displaystyle\\oiint_\\Sigma x\\,dydz+y\\,dzdx+z\\,dxdy$，其中 $\\Sigma$ 为球面 $x^2+y^2+z^2=a^2$ 外侧。',
    hint: ['高斯公式：$\\oiint_\\Sigma P\\,dydz+Q\\,dzdx+R\\,dxdy=\\iiint_\\Omega(P_x+Q_y+R_z)dv$。', '这里 $P=x,Q=y,R=z$，散度为 $3$。'],
    answer: ['$P_x+Q_y+R_z=1+1+1=3$。', '由高斯公式，原式 $=\\iiint_\\Omega 3\\,dv=3V_\\Omega=3\\cdot\\dfrac{4}{3}\\pi a^3=4\\pi a^3$。'],
    answerLabel: '详解',
  },
  {
    id: 'xp-tj-11-6-2', sectionId: 'tj-11-6', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '设 $\\Sigma$ 为球面 $x^2+y^2+z^2=a^2$ 外侧，则 $\\displaystyle\\oiint_\\Sigma x^2\\,dydz=$',
    options: ['$0$', '$\\dfrac{4}{3}\\pi a^3$', '$\\dfrac{2}{3}\\pi a^3$', '$4\\pi a^3$'], correct: 'A',
    hint: ['用高斯公式，$P=x^2,Q=0,R=0$，散度 $P_x=2x$。', '球体关于 $yz$ 面对称，$2x$ 为奇函数，三重积分为零。'],
    answer: ['$\\iiint_\\Omega 2x\\,dv=0$（对称性，被积函数关于 $x$ 为奇函数，积分区域对称）。', '选 A。'],
  },
  {
    id: 'xp-tj-11-6-3', sectionId: 'tj-11-6', type: 'judge', source: DUT, difficulty: 'intermediate',
    stem: '命题：高斯公式 $\\oiint_\\Sigma P\\,dydz+Q\\,dzdx+R\\,dxdy=\\iiint_\\Omega(P_x+Q_y+R_z)dv$ 要求 $\\Sigma$ 为闭曲面且取外侧，$P,Q,R$ 在 $\\Omega$ 上有一阶连续偏导数。',
    options: ['正确', '错误'],
    hint: ['这是高斯公式的标准条件。', '若 $\\Sigma$ 非闭，需补面成闭后再用公式。'],
    answer: ['所述条件正是高斯公式成立的前提：闭曲面、外侧定向、被积函数光滑。', '判断为「正确」。'],
  },

  // tj-11-7 场论初步
  {
    id: 'xp-tj-11-7-1', sectionId: 'tj-11-7', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '向量场 $\\boldsymbol{A}=(x^2,yz,z^2)$ 的散度 $\\operatorname{div}\\boldsymbol{A}=$',
    options: ['$2x+z+2z$', '$2x+y+z$', '$x+y+z$', '$2x+2z$'], correct: 'A',
    hint: ['散度 $\\operatorname{div}\\boldsymbol{A}=\\dfrac{\\partial P}{\\partial x}+\\dfrac{\\partial Q}{\\partial y}+\\dfrac{\\partial R}{\\partial z}$。', '逐项求偏导：$\\dfrac{\\partial}{\\partial x}x^2=2x$，$\\dfrac{\\partial}{\\partial y}(yz)=z$，$\\dfrac{\\partial}{\\partial z}z^2=2z$。'],
    answer: ['$\\operatorname{div}\\boldsymbol{A}=2x+z+2z=2x+3z$。', '选项 A 即 $2x+z+2z$（未合并前），选 A。'],
  },
  {
    id: 'xp-tj-11-7-2', sectionId: 'tj-11-7', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '向量场 $\\boldsymbol{A}=(x^2,yz,z^2)$ 的旋度 $\\operatorname{rot}\\boldsymbol{A}=$',
    options: ['$(-y,0,0)$', '$(0,-y,0)$', '$(0,0,-y)$', '$(-y,-y,0)$'], correct: 'A',
    hint: ['旋度 $\\operatorname{rot}\\boldsymbol{A}=\\nabla\\times\\boldsymbol{A}=\\begin{vmatrix}\\vec{i}&\\vec{j}&\\vec{k}\\\\\\dfrac{\\partial}{\\partial x}&\\dfrac{\\partial}{\\partial y}&\\dfrac{\\partial}{\\partial z}\\\\x^2&yz&z^2\\end{vmatrix}$。', '按行列式展开：$x$ 分量 $=\\dfrac{\\partial R}{\\partial y}-\\dfrac{\\partial Q}{\\partial z}$，$y$ 分量 $=\\dfrac{\\partial P}{\\partial z}-\\dfrac{\\partial R}{\\partial x}$，$z$ 分量 $=\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}$。'],
    answer: ['$x$ 分量 $=\\dfrac{\\partial}{\\partial y}z^2-\\dfrac{\\partial}{\\partial z}(yz)=0-y=-y$。', '$y$ 分量 $=\\dfrac{\\partial}{\\partial z}x^2-\\dfrac{\\partial}{\\partial x}z^2=0-0=0$。', '$z$ 分量 $=\\dfrac{\\partial}{\\partial x}(yz)-\\dfrac{\\partial}{\\partial y}x^2=0-0=0$。', '故 $\\operatorname{rot}\\boldsymbol{A}=(-y,0,0)$，选 A。'],
  },
  {
    id: 'xp-tj-11-7-3', sectionId: 'tj-11-7', type: 'judge', source: PK, difficulty: 'intermediate',
    stem: '命题：若向量场 $\\boldsymbol{F}$ 在单连通区域 $D$ 内处处满足 $\\operatorname{rot}\\boldsymbol{F}=\\boldsymbol{0}$，则 $\\boldsymbol{F}$ 为保守场（存在势函数 $u$ 使 $\\boldsymbol{F}=\\nabla u$）。',
    options: ['正确', '错误'],
    hint: ['这是保守场的等价刻画之一：旋度为零 $\\Leftrightarrow$ 路径无关 $\\Leftrightarrow$ 存在势函数。', '单连通条件保证无"洞"导致的全局障碍。'],
    answer: ['在单连通区域内，$\\operatorname{rot}\\boldsymbol{F}=\\boldsymbol{0}$ 与保守性等价，确实存在势函数。', '判断为「正确」。'],
  },
]
