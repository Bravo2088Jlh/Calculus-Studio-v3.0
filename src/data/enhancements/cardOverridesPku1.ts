import type { CardOverride } from './cardOverrides'

/** 北大版第 7–8 章长卡片：正文压到 300 字符以内，证明过程移入「查看推导」。 */
export const CARD_OVERRIDES_PKU_1: Record<string, CardOverride> = {
  'pc-7-3-04': {
    body: [
      '三重积分的关键是画对积分立体与它在 $Oxy$ 面上的投影区域：立体图定上下曲面，投影图定外层二重积分。',
      '步骤：① 由题目信息画出 $\\Omega$ 的大致图像；② 判断 $\\Omega$ 是否属于定理 1.1 的类型（平行于 $z$ 轴的直线与边界至多交两点）；③ 确定上下曲面函数与投影区域 $D$ 的表达式。',
      '注意：奇偶对称性要逐项核对——$\\iint_D(x+y)\\,dxdy$ 中 $x$ 项可用 $D$ 关于 $y$ 轴对称，$y$ 项则需 $D$ 关于 $x$ 轴对称，不能机械套用。',
    ],
  },
  'pc-7-3-10': {
    body: [
      '径向距离 $\\rho\\in[0,+\\infty)$，天顶角 $\\varphi\\in[0,\\pi]$（与 $z$ 轴正向夹角），方位角 $\\theta\\in[0,2\\pi)$；$(\\rho,\\varphi,\\theta)$ 与点 $P$ 一一对应。',
      '几何记忆：固定 $\\varphi$ 得圆锥面（半顶角 $\\varphi$）；固定 $\\theta$ 得半平面；固定 $\\rho$ 得球面。$\\rho\\sin\\varphi$ 是投影点到原点的距离，由此可核验坐标替换公式。',
      '注意顺序：不同教材可能写作 $(\\rho,\\theta,\\varphi)$ 或用 $r$ 表示径向距离，甚至 $\\theta,\\varphi$ 含义相反；按文字顺序「径向距离、与 $z$ 轴正向夹角、投影与 $x$ 轴正向夹角」记忆。',
    ],
  },
  'pc-8-3-01': {
    body: [
      '本章问题：第二型曲线积分 $\\int_{\\widehat{AB}}P\\,dx+Q\\,dy$ 何时只与起点 $A$、终点 $B$ 有关，而与路径无关？先介绍区域概念。',
      '简单闭曲线（若尔当曲线）：连续映射 $\\varphi:[\\alpha,\\beta]\\to\\mathbb{R}^2$，$\\varphi(\\alpha)=\\varphi(\\beta)$，且除端点外不与自身相交。',
      '若尔当曲线定理：一条简单闭曲线把平面分成两个连通开集，一个有界、一个无界（严格证明从略）。',
      '单连通区域：区域内任何简单闭曲线的内部都含于该区域，如圆、正方形、上半平面；否则为多连通区域。注意：内部含「点洞」的区域不是凸集，但仍是单连通的。本讲义的区域均指有界区域，简单闭曲线均指逐段光滑曲线。',
    ],
  },
  'pc-8-3-03': {
    body: [
      '格林公式揭示平面区域 $D$ 上的二重积分与边界 $L^+$ 上第二型曲线积分之间的关系，是一元微积分基本定理在平面上的推广。条件是 $P,Q$ 在 $D$ 上有一阶连续偏导数，$D$ 的边界逐段光滑。',
      '证明分两步：先证 $\\oint_{L^+}P\\,dx=-\\iint_D\\frac{\\partial P}{\\partial y}\\,dxdy$——对 $y$ 型区域直接化累次积分，再用辅助线化归一般单连通区域；同理证 $\\oint_{L^+}Q\\,dy=\\iint_D\\frac{\\partial Q}{\\partial x}\\,dxdy$。两式相加即得。',
      '注意：把 $P$ 换成 $Q$、$x$ 换成 $y$ 形式上会得到负号，但正确结果没有负号；原因在边界定向，请按定向自行验证。',
    ],
    derivation: [
      '回顾：$C^1(D)$ 表示 $D$ 上有一阶连续偏导的函数类；二元函数有一阶连续偏导 $\\Rightarrow$ 可微 $\\Rightarrow$ 连续。',
      '情形 1：$D$ 由 $y=y_1(x)$、$y=y_2(x)$（$y_1\\le y_2$，$a\\le x\\le b$）及直线 $x=a$、$x=b$ 围成。此时 $\\oint_{L^+}P\\,dx=-\\int_a^b[P(x,y_2(x))-P(x,y_1(x))]\\,dx$，而 $-\\iint_D\\frac{\\partial P}{\\partial y}\\,dxdy=-\\int_a^b\\left[\\int_{y_1(x)}^{y_2(x)}\\frac{\\partial P}{\\partial y}\\,dy\\right]dx$，二者相等。',
      '情形 2：单连通但边界与平行于坐标轴的直线交点多于两个时，作若干辅助线把 $D$ 分成有限个满足情形 1 的小区域；辅助线上相邻两个小区域的边界积分方向相反、相互抵消。',
      '情形 3、4：多连通区域同样可用辅助线处理。',
      '完全类似地，用 $x=x_1(y)$、$x=x_2(y)$（$c\\le y\\le d$）把区域分成平行于 $x$ 轴的条状小区域，证明 $\\oint_{L^+}Q\\,dy=\\iint_D\\frac{\\partial Q}{\\partial x}\\,dxdy$。两式相加即得格林公式。',
      '注意：把 $P$ 换成 $Q$、$x$ 换成 $y$ 时形式上会得到负号，但正确结果没有负号。原因在于边界的定向（上边界的投影区间随 $y$ 变大而 $x$ 变小），请根据定向自己验证。',
    ],
  },
  'pc-8-3-05': {
    body: [
      '面积公式：若 $\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}=1$，则 $\\oint_{L^+}P\\,dx+Q\\,dy=\\iint_D dxdy=S_D$。特别取 $P=-\\frac12y$，$Q=\\frac12x$，得 $S_D=\\frac12\\oint_{L^+}x\\,dy-y\\,dx$。',
      '$P,Q$ 的取法不唯一（如 $P=y$，$Q=2x$），只要满足上述偏导条件即可；对不规则图形求面积，只需找到边界曲线的参数方程。',
      '把二重积分化为曲线积分：需找 $P,Q$ 使 $\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}=f(x,y)$。方法一取 $P=0$，$Q=\\int_a^x f(s,y)\\,ds$；方法二取 $Q=0$，$P=-\\int_c^y f(x,t)\\,dt$。核心是构造「势函数」，借格林公式把区域积分转为边界积分。',
    ],
  },
  'pc-8-3-06': {
    body: [
      '使用格林公式必须逐点验证条件：只要有一个点使 $P,Q$ 不满足一阶连续偏导，就不能直接在 $D$ 上使用。',
      '情形 1：$L$ 围成的 $D$ 不含原点，条件满足，且 $\\frac{\\partial Q}{\\partial x}=\\frac{\\partial P}{\\partial y}$，故积分为 $\\iint_D0\\,dxdy=0$。',
      '情形 2：$D$ 含原点为内点，不能直接用。挖去原点：作充分小的圆 $C$ 完全落在 $L$ 内，环形区域 $D_1$（多连通）上可用格林公式；$D_1$ 的边界正向为 $L^++\\Gamma^-$，故 $\\oint_{L^+}=\\oint_{\\Gamma^+}$——沿 $L$ 的积分等于沿小圆逆时针的积分。仅在原点处无定义的向量场以后会反复出现。',
    ],
  },
  'pc-8-3-09': {
    body: [
      '设 $D$ 为单连通区域，$P,Q\\in C^1(D)$。以下三条等价：① 沿 $D$ 内任意逐段光滑曲线的积分只与起点、终点有关；② 沿 $D$ 内任意简单闭曲线的积分为零；③ 在 $D$ 上恒有 $\\frac{\\partial Q}{\\partial x}=\\frac{\\partial P}{\\partial y}$。',
      '证明链：$(1\\Leftrightarrow2)$ 直接由命题 1.1；$(3\\Rightarrow2)$ 对闭曲线所围区域用格林公式；$(2\\Rightarrow3)$ 反证，若某点偏导差非零，由连续性在小圆邻域内保持符号，沿其边界积分非零，矛盾。',
      '单连通条件不可丢：$P=\\frac{-(x+y)}{x^2+y^2}$，$Q=\\frac{x-y}{x^2+y^2}$ 在环形区域上满足 $\\frac{\\partial Q}{\\partial x}=\\frac{\\partial P}{\\partial y}$，但沿 $x^2+y^2=1$ 的积分等于 $2\\pi\\ne0$。',
    ],
    derivation: [
      '$(1\\Leftrightarrow2)$ 直接来自命题 1.1。',
      '$(3\\Rightarrow2)$：在 $D$ 内任取一条简单闭曲线 $C$，记 $C$ 所围区域为 $D_1$。由于 $D$ 单连通，$D_1$ 整个含于 $D$，故 $P,Q$ 在 $D_1$ 上也有一阶连续偏导数，可在 $D_1$ 上使用格林公式，得 $\\oint_{C^+}=\\iint_{D_1}0\\,dxdy=0$。',
      '$(2\\Rightarrow3)$：反证法。假设存在 $(x_0,y_0)\\in D$ 使 $\\frac{\\partial Q}{\\partial x}(x_0,y_0)-\\frac{\\partial P}{\\partial y}(x_0,y_0)\\ne0$，不妨设大于 $0$。由连续性，存在充分小的圆邻域 $D_1\\subset D$ 使其上恒有 $\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}>0$。取 $D_1$ 的边界为 $C$，由格林公式 $\\oint_{C^+}>0$，与 (2) 矛盾。',
      '反例说明单连通条件不可丢：取 $P=\\frac{-(x+y)}{x^2+y^2}$，$Q=\\frac{x-y}{x^2+y^2}$，在环形区域 $D:0<\\delta\\le x^2+y^2\\le4$ 上 $P,Q$ 有一阶连续偏导数且 $\\frac{\\partial Q}{\\partial x}=\\frac{\\partial P}{\\partial y}$ 处处成立，但对 $D$ 内的圆周 $C:x^2+y^2=1$，由例 5 得 $\\oint_{C^+}=2\\pi\\ne0$。这说明在多连通区域上定理 1.3 不再成立。',
      '很多时候 $D$ 就是整个平面（无界单连通区域），此时只要验证 $\\frac{\\partial Q}{\\partial x}=\\frac{\\partial P}{\\partial y}$ 在整个平面上成立即可。一旦条件成立，对任意两点之间的曲线积分都可以自由选择路径来计算。',
    ],
  },
  'pc-8-3-10': {
    body: [
      '设 $D$ 为单连通区域，$P,Q\\in C^1(D)$。下列四条等价：① 曲线积分与路径无关；② 沿任意简单闭曲线积分为零；③ $\\frac{\\partial Q}{\\partial x}=\\frac{\\partial P}{\\partial y}$；④ $P\\,dx+Q\\,dy$ 是某函数的全微分，即存在 $u$ 使 $du=P\\,dx+Q\\,dy$。',
      '$(1\\Leftrightarrow2\\Leftrightarrow3)$ 由定理 1.3；$(4\\Rightarrow3)$ 由混合偏导相等；$(3\\Rightarrow4)$ 固定起点 $A$，定义 $u(x,y)=\\int_A^{(x,y)}P\\,dx+Q\\,dy$（路径无关保证定义良好），可验证 $\\frac{\\partial u}{\\partial x}=P$、$\\frac{\\partial u}{\\partial y}=Q$。',
      '此时 $\\int_A^BP\\,dx+Q\\,dy=u(B)-u(A)$。通常需自选单连通区域 $D$，避开 $P,Q$ 没有定义的部分。',
    ],
    derivation: [
      '$(1\\Leftrightarrow2\\Leftrightarrow3)$ 直接来自定理 1.3。',
      '$(4\\Rightarrow3)$：若 $\\mathrm{d}u=P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$，则 $\\frac{\\partial u}{\\partial x}=P$，$\\frac{\\partial u}{\\partial y}=Q$。由于 $P,Q$ 有一阶连续偏导数，$u$ 的两个二阶混合偏导数连续且相等，故 $\\frac{\\partial Q}{\\partial x}=\\frac{\\partial^2u}{\\partial x\\partial y}=\\frac{\\partial^2u}{\\partial y\\partial x}=\\frac{\\partial P}{\\partial y}$。',
      '$(3\\Rightarrow4)$：固定起点 $A=(x_0,y_0)\\in D$，对任意 $(x,y)\\in D$ 定义 $u(x,y):=\\int_{(x_0,y_0)}^{(x,y)}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$。由于积分与路径无关，定义是良好的。',
      '证明 $\\frac{\\partial u}{\\partial x}=P$：固定 $y$，取 $B\'=(x+\\Delta x,y)$ 使线段 $BB\'$ 完全落在 $D$ 内，则 $u(x+\\Delta x,y)-u(x,y)=\\int_x^{x+\\Delta x}P(s,y)\\,\\mathrm{d}s=P(\\xi,y)\\Delta x$（$\\xi$ 介于 $x$ 与 $x+\\Delta x$ 之间），令 $\\Delta x\\to0$ 得 $\\frac{\\partial u}{\\partial x}=P(x,y)$。同理 $\\frac{\\partial u}{\\partial y}=Q(x,y)$。',
      '计算公式的证明：$P,Q$ 连续，故 $u$ 可微且 $\\mathrm{d}u=P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$。设曲线 $\\widehat{AB}$ 的参数方程为 $x=\\varphi(t)$，$y=\\psi(t)$（$\\alpha\\le t\\le\\beta$），则曲线积分化为 $\\int_\\alpha^\\beta\\left(\\frac{\\partial u}{\\partial x}\\frac{\\mathrm{d}x}{\\mathrm{d}t}+\\frac{\\partial u}{\\partial y}\\frac{\\mathrm{d}y}{\\mathrm{d}t}\\right)\\mathrm{d}t=\\int_\\alpha^\\beta\\frac{\\mathrm{d}u(\\varphi(t),\\psi(t))}{\\mathrm{d}t}\\,\\mathrm{d}t=u(B)-u(A)$。',
      '当积分与路径无关时，积分值只依赖于起点与终点，可记为 $\\int_A^BP\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$；固定起点 $A$，则得到关于终点 $(x,y)$ 的二元函数 $u$。',
    ],
  },
  'pc-8-3-11': {
    body: [
      '方法一（曲线积分法）：取定起点 $(x_0,y_0)$，沿特殊路径（如平行于坐标轴的折线）计算 $u(x,y)=\\int_{(x_0,y_0)}^{(x,y)}P\\,dx+Q\\,dy$；不同起点得到的原函数相差一个常数。',
      '方法二（凑全微分法）：利用全微分法则，把 $P\\,dx+Q\\,dy$ 形式地凑成某个函数的全微分。',
      '方法三（待定函数法）：① 固定 $y$，求 $u_1=\\int P(x,y)\\,dx$（不加常数）；② 设 $u=u_1+\\varphi(y)$；③ 由 $\\frac{\\partial u}{\\partial y}=Q$ 得 $\\varphi\'(y)=Q-\\frac{\\partial u_1}{\\partial y}$；④ 验证右端只含 $y$（由 $\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}=0$）；⑤ 积分得 $\\varphi$，于是 $u=u_1+\\varphi$。',
    ],
  },
  'pc-8-4-01': {
    body: [
      '引入：光滑曲面 $S$ 上面密度 $\\rho(x,y,z)$ 连续。用曲线网把 $S$ 分成 $n$ 个小块 $\\Delta S_i$，任取 $(\\xi_i,\\eta_i,\\zeta_i)$，作和 $\\sum\\rho(\\xi_i,\\eta_i,\\zeta_i)\\Delta S_i$；令 $\\lambda$ 为小块直径的最大值，若 $\\lambda\\to0$ 时极限存在，即为曲面质量。',
      '定义中 $S$ 为积分曲面，$f$ 为被积函数，$dS$ 为曲面面积微元（不同参数化有不同表达）。注意 $\\Delta S_i$ 是空间曲面上的面积，不要与 $Oxy$ 平面上的小块面积混淆。',
      '第一型曲面积分与曲面取向无关（第二型则有关）。曲面的质量、重心、转动惯量等问题导致了这一概念。',
    ],
  },
  'pc-8-5-03': {
    body: [
      '基本概念：若曲面上过 $P_0$ 的一切曲线在 $P_0$ 处的切线共面，该平面称为切平面；过 $P_0$ 且垂直于切平面的直线称为法线，其方向为法方向；切平面的法向量也称为曲面在该点的法向量。',
      '命题（隐式曲面）：设 $F\\in C^1$，$F(P_0)=0$，$\\nabla F(P_0)\\ne0$，则曲面 $F=0$ 在 $P_0$ 的法向量为 $\\boldsymbol n=(F_x,F_y,F_z)|_{P_0}$。证明：过 $P_0$ 的曲线 $x=\\varphi(t),y=\\psi(t),z=\\omega(t)$ 满足 $F(\\varphi,\\psi,\\omega)\\equiv0$，对 $t$ 求导得 $\\boldsymbol n\\cdot\\boldsymbol\\tau=0$，由曲线任意性得证。',
      '显函数情形：把 $z=f(x,y)$ 写成 $F=f(x,y)-z=0$，在 $(x_0,y_0,f(x_0,y_0))$ 处法向量为 $(f_x,f_y,-1)$。',
    ],
  },
  'pc-8-5-05': {
    body: [
      '第二型曲面积分有方向性：需约定流体穿过曲面流向哪一侧为正，因此要求曲面能区分两侧。',
      '双侧曲面可连续定义法向量且沿任意路径不翻转（纸有正反、球有里外）；默比乌斯带是单侧曲面：长方形纸条扭转 $180^\\circ$ 后粘合，只有一条边界、一个面，无法用两种颜色连续着色。',
      '对 $z=f(x,y)$，每点有两个法向量 $(f_x,f_y,-1)$（指向下）与 $(-f_x,-f_y,1)$（指向上），据此判断定向。',
    ],
  },
  'pc-8-5-06': {
    body: [
      '流量问题引入：设流速 $\\boldsymbol v=(P,Q,R)$（与时间无关），$S$ 为选定一侧的双侧曲面，单位法向量 $\\boldsymbol n(M)$。分成小片 $\\Delta S_i$，单位时间穿过 $\\Delta S_i$ 沿 $\\boldsymbol n$ 的流量 $\\Delta m_i=\\boldsymbol v(M_i)\\cdot\\boldsymbol n(M_i)\\Delta S_i$（斜柱体体积），求和取极限得总流量。',
      '第二型曲面积分强烈依赖 $S$ 的定向，即连续变动的单位法向量 $\\boldsymbol n(M)$ 的指向。',
      '存在性：$S$ 为分片光滑双侧曲面、边界逐段光滑或为封闭曲面，$P,Q,R$ 连续，则定向后 $\\iint_S\\boldsymbol F\\cdot d\\boldsymbol S$ 存在。性质：线性性、可分割性、定向反转则积分反号。',
    ],
  },
  'pc-8-5-07': {
    body: [
      '几何意义：$|\\cos\\gamma|\\,dS$ 是 $dS$ 在 $Oxy$ 面上的投影面积；$\\cos\\gamma$ 可正可负，故 $\\cos\\gamma\\,dS$ 称为有向投影面积，记作 $dx\\,dy$：$0\\le\\gamma<\\pi/2$ 时为正，$\\pi/2<\\gamma\\le\\pi$ 时为负。类似 $dy\\,dz=\\cos\\alpha\\,dS$，$dz\\,dx=\\cos\\beta\\,dS$。',
      '坐标形式与二重积分的区别：$\\iint_S R(x,y,z)\\,dx\\,dy$ 中被积函数是三元函数且 $(x,y,z)$ 在 $S$ 上取值；这里 $dx\\,dy$ 是有向投影面积，符号由法向量指向决定，而二重积分中的面积元总为正。',
      '与第二型曲线积分 $\\int P\\,dx+Q\\,dy+R\\,dz=\\int(P\\cos\\alpha+Q\\cos\\beta+R\\cos\\gamma)\\,ds$ 形式类似，但那里是切向量的方向余弦，这里是法向量的，含义不同。',
    ],
  },
  'pc-8-6-01': {
    body: [
      '三个推广公式：格林公式（平面区域二重积分 ↔ 边界第二型曲线积分）；高斯公式（空间区域三重积分 ↔ 边界第二型曲面积分）；斯托克斯公式（曲面积分 ↔ 边界曲线积分）。高斯公式也称奥高公式或散度定理，左端是 $\\boldsymbol F$ 通过封闭曲面 $S$ 的通量。',
      '证明思路（特殊情形）：$\\Omega$ 为柱形区域，下底 $z=f_1$、上底 $z=f_2$、侧面 $S_3$。由 $\\iiint_\\Omega\\frac{\\partial R}{\\partial z}\\,dV=\\iint_D[R(x,y,f_2)-R(x,y,f_1)]\\,d\\sigma$，而 $S_3$ 在 $Oxy$ 面投影为零，曲面积分也等于上下底之和，两边相等。',
      '一般区域分割成若干柱形小区域后相加，相邻边界面的积分相互抵消；同理得 $P,Q$ 两式，三式相加即高斯公式。它把第二型曲面积分化为三重积分，通常更易计算，还可结合对称性。',
    ],
    derivation: [
      '两个公式与格林公式的关系：格林公式——平面区域上的二重积分 ↔ 平面区域边界曲线上的第二型曲线积分；高斯公式——空间区域上的三重积分 ↔ 空间区域边界曲面上的第二型曲面积分；斯托克斯公式——空间曲面上的第二型曲面积分 ↔ 空间曲面的边界曲线上的第二型曲线积分。高斯公式又称奥高公式或散度定理（奥斯特罗格拉茨基、高斯等先后发现并证明）。左端是向量场 $\\boldsymbol{F}$ 通过曲面 $S$ 的通量（流量），其物理意义是单位时间通过曲面的流体体积（质量）。边界曲面可以不只是一个曲面。',
      '证明特殊情形：$\\Omega$ 是柱形区域，边界由下底 $S_1$：$z=f_1(x,y)$、上底 $S_2$：$z=f_2(x,y)$（$(x,y)\\in D$）及侧面 $S_3$ 组成，要证 $\\oiint_{S^+}R\\,\\mathrm{d}x\\,\\mathrm{d}y=\\iiint_\\Omega\\frac{\\partial R}{\\partial z}\\,\\mathrm{d}V$。一方面 $\\iiint_\\Omega\\frac{\\partial R}{\\partial z}\\,\\mathrm{d}V=\\iint_D\\mathrm{d}\\sigma\\int_{f_1}^{f_2}\\frac{\\partial R}{\\partial z}\\,\\mathrm{d}z=\\iint_D[R(x,y,f_2)-R(x,y,f_1)]\\,\\mathrm{d}\\sigma$；另一方面 $S_3^+$ 在 $Oxy$ 平面上的投影面积为零，故曲面积分等于上底与下底贡献之和，与上式相同。',
      '对于一般的区域 $\\Omega$，可将其分割成若干这样的小区域，逐块应用上式再相加即得（相邻部分的边界面在第二型曲面积分中相互抵消）。',
      '同理可证 $\\oiint_SP\\,\\mathrm{d}y\\,\\mathrm{d}z=\\iiint_\\Omega\\frac{\\partial P}{\\partial x}\\,\\mathrm{d}V$，$\\oiint_SQ\\,\\mathrm{d}z\\,\\mathrm{d}x=\\iiint_\\Omega\\frac{\\partial Q}{\\partial y}\\,\\mathrm{d}V$，三式相加即得高斯公式。',
      '高斯公式把第二型曲面积分的计算化为三重积分的计算，一般来说三重积分更好算；还可利用三重积分的对称性简化计算：当积分区域具有空间对称性、被积函数关于某变量为奇函数时，可利用高斯公式结合对称性简化计算。',
    ],
  },
  'pc-8-6-02': {
    body: [
      '补面法：$S$ 不封闭时，添加辅助面 $S_1$（常取平面片）使 $S\\cup S_1$ 封闭并围成 $\\Omega$，则 $\\iint_{S^+}\\boldsymbol F\\cdot d\\boldsymbol S=\\iiint_\\Omega\\operatorname{div}\\boldsymbol F\\,dV-\\iint_{S_1^+}\\boldsymbol F\\cdot d\\boldsymbol S$，辅助面定向由 $\\Omega$ 的外侧决定。',
      '散度为零：若 $\\operatorname{div}\\boldsymbol F\\equiv0$，则 $\\boldsymbol F$ 在任何封闭曲面上的积分为零；两个有相同边界曲线 $L$ 的开曲面 $S_1,S_2$（取相反定向构成封闭曲面）上的积分互为相反数。',
      '奇点挖去：$\\Omega$ 含奇点时，取含奇点的小球面 $S_1$ 挖掉，在 $S$ 与 $S_1$ 之间的区域用高斯公式；$S$ 取外侧、$S_1$ 取指向「洞」的内侧。辅助面的选取要使新区域不含奇点。',
    ],
  },
}
