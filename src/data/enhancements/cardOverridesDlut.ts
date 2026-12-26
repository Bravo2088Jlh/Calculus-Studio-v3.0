import type { CardOverride } from './cardOverrides'

/** 大工版正文超过 300 字符的卡片：保留定义、条件与核心方法，长推导移入「查看推导」。 */
export const CARD_OVERRIDES_DLUT: Record<string, CardOverride> = {
  'c-3-1-01': {
    body: [
      '原型问题：① 曲边梯形面积——$f(x)$ 在 $[a,b]$ 上连续且 $f(x)\\geq0$，高在变化，矩形公式失效；② 非均匀细棒质量——线密度 $\\rho(x)$ 连续，密度在变化，「密度×长度」失效。',
      '两题共用四步：① 分划——用分点把 $[a,b]$ 分成 $n$ 个小区间；② 代替——在每个小区间上「以常代变」，部分量近似为 $f(\\xi_i)\\Delta x_i$（或 $\\rho(\\xi_i)\\Delta x_i$）；③ 求和——把各部分量的近似值相加；④ 取极限——令最大区间长度 $\\lambda\\to0$，和式的极限即精确值。',
    ],
    derivation: [
      '历史背景：1609—1619 年间 Kepler 提出行星运动三大定律（椭圆轨道、相等时间扫过相等面积、周期平方与半长轴立方成正比），其中「扫过的面积」需要计算曲边图形；古希腊阿基米德的穷竭法是这一思路的历史源头。',
      '例 1（曲边梯形的面积）：设 $f(x)$ 在 $[a,b]$ 上连续且 $f(x)\\geq 0$，由曲线 $y=f(x)$、直线 $x=a$、$x=b$（$a<b$）及 $x$ 轴围成的图形称为曲边梯形。高在变化，矩形面积公式失效。',
      '例 2（非均匀细棒的质量）：细棒置于 $x$ 轴上，两端点坐标为 $a,b$，点 $x$ 处线密度为 $\\rho(x)$（连续）。密度在变化，「密度×长度」公式失效。',
      '以曲边梯形为例：第 $i$ 个小区间上以 $f(\\xi_i)\\Delta x_i$ 近似小曲边梯形的面积，求和得 $\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i$；当 $\\lambda\\to0$ 时若极限存在，即为曲边梯形面积的精确值。',
    ],
  },
  'c-3-1-03': {
    body: [
      '任插分点 $a=x_0<x_1<\\cdots<x_n=b$，得 $n$ 个小区间，$\\Delta x_i=x_i-x_{i-1}$，$\\lambda=\\max\\Delta x_i$；在每个小区间上任取 $\\xi_i$，作积分和（黎曼和）$S_n=\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i$。',
      '若不论怎样分划、怎样取点，当 $\\lambda\\to0$ 时积分和总趋于同一常数 $I$，则称 $f(x)$ 在 $[a,b]$ 上可积，$I=\\int_a^b f(x)\\,dx$ 称为定积分。',
      '术语：$f$ 为被积函数，$f(x)dx$ 为被积表达式，$x$ 为积分变量，$[a,b]$ 为积分区间，$a,b$ 为下限、上限。定积分是一个数，与积分变量记号无关：$\\int_a^b f(x)dx=\\int_a^b f(t)dt$。',
    ],
  },
  'c2-8-66': {
    body: [
      '求具有二阶连续偏导数的函数 $z=f(x,y)$ 的极值，一般分三步：',
      '① 解 $f_x(x,y)=0$，$f_y(x,y)=0$，求全部驻点；② 对每个驻点算出 $A=f_{xx}$、$B=f_{xy}$、$C=f_{yy}$；③ 由 $AC-B^2$ 的符号判定：大于零为极值（$A<0$ 极大，$A>0$ 极小），小于零非极值，等于零时该方法失效。',
      '偏导数不存在的点也可能是极值点：$z=-\\sqrt{x^2+y^2}$ 在 $(0,0)$ 处偏导数不存在却取极大值。求极值须同时考虑驻点与偏导数不存在的点。',
    ],
  },
  'c2-8-67': {
    body: [
      '若 $f(x,y)$ 在有界闭区域 $D$ 上连续，则必取得最大值与最小值，且最值点或是 $D$ 内的极值点，或在 $D$ 的边界上。',
      '求法（设 $f$ 连续、偏导数存在且只有有限个驻点）：① 求 $D$ 内全部驻点处的函数值；② 求 $f$ 在 $D$ 边界上的最大值与最小值；③ 比较上述所有值，最大者即最大值、最小者即最小值。',
      '实际问题中若由问题性质可知最值在 $D$ 内部取得，且 $D$ 内只有一个驻点，则该驻点的函数值就是所求最值。',
    ],
  },
  'c2-8-68': {
    body: [
      '自变量除定义域外不受其他限制的极值问题称为无条件极值；自变量还须满足附加条件的极值问题称为条件极值。',
      '典型例子：表面积为 $a^2$、体积最大的长方体——在约束 $2(xy+yz+xz)=a^2$ 下求 $V=xyz$ 的最大值。',
      '有时可由约束解出 $z=\\frac{a^2-2xy}{2x+2y}$ 代入 $V$，化为无条件极值；但很多时候解出变量并不容易，需要拉格朗日乘数法直接从约束出发求解。',
    ],
  },
  'c2-8-75': {
    body: [
      '设曲面 $\\Sigma$ 由 $F(x,y,z)=0$ 给出，$M_0(x_0,y_0,z_0)\\in\\Sigma$，$F$ 的偏导数在 $M_0$ 连续且不同时为零。',
      '在 $\\Sigma$ 上任引过 $M_0$ 的曲线 $x=\\varphi(t)$，$y=\\psi(t)$，$z=\\omega(t)$，$t_0$ 对应 $M_0$。由 $F(\\varphi(t),\\psi(t),\\omega(t))\\equiv0$ 对 $t$ 求导得 $F_x x\'(t_0)+F_y y\'(t_0)+F_z z\'(t_0)=0$。',
      '即法向量 $\\boldsymbol n=(F_x,F_y,F_z)|_{M_0}$ 垂直于任一曲线的切向量 $\\boldsymbol\\tau$；所有切线同在一个平面内——该平面为 $\\Sigma$ 在 $M_0$ 的切平面，$\\boldsymbol n$ 为法向量。',
    ],
    derivation: [
      '在曲面 $\\Sigma$ 上通过点 $M_0$ 任意引一条曲线 $\\Gamma$（如图 8-19），假定其参数方程为 $x=\\varphi(t)$，$y=\\psi(t)$，$z=\\omega(t)$（$\\alpha\\leq t\\leq\\beta$），参数 $t=t_0$ 对应 $M_0$，且 $\\varphi\'(t_0)$、$\\psi\'(t_0)$、$\\omega\'(t_0)$ 不全为零，切向量 $\\boldsymbol{\\tau}=(x\'(t_0),y\'(t_0),z\'(t_0))$。',
      '要证明：$\\Sigma$ 上过 $M_0$ 且在 $M_0$ 处有切线的任何曲线，它们的切线都在同一平面上。',
      '曲线 $\\Gamma$ 完全在 $\\Sigma$ 上，故有恒等式 $F[\\varphi(t),\\psi(t),\\omega(t)]\\equiv 0$；$F$ 在 $M_0$ 有连续偏导数且 $\\varphi\',\\psi\',\\omega\'$ 存在，故复合函数在 $t=t_0$ 有全导数且等于零：$F_x(M_0)x\'(t_0)+F_y(M_0)y\'(t_0)+F_z(M_0)z\'(t_0)=0$。',
      '引入 $\\boldsymbol{n}=(F_x(M_0),F_y(M_0),F_z(M_0))$，上式即 $\\boldsymbol{n}\\cdot\\boldsymbol{\\tau}=0$。由 $\\Gamma$ 的任意性，一切切线都与 $\\boldsymbol{n}$ 垂直，故共面；该平面即切平面，方程为 $F_x(M_0)(x-x_0)+F_y(M_0)(y-y_0)+F_z(M_0)(z-z_0)=0$。',
    ],
  },
  'c2-9-24': {
    body: [
      '设闭区域 $\\Omega$ 满足：平行于 $z$ 轴的直线与边界曲面 $S$ 相交不多于两点（否则先分块）。把 $\\Omega$ 投影到 $xOy$ 面得 $D_{xy}$，以 $D_{xy}$ 的边界为准线作母线平行于 $z$ 轴的柱面，把 $S$ 分成下、上两片 $S_1:z=z_1(x,y)$、$S_2:z=z_2(x,y)$，二者在 $D_{xy}$ 上连续，$z_1\\leqslant z_2$。',
      '则 $\\Omega=\\{(x,y,z)\\mid z_1(x,y)\\leqslant z\\leqslant z_2(x,y),\\ (x,y)\\in D_{xy}\\}$。计算时固定 $(x,y)$，先对 $z$ 积分得 $F(x,y)=\\int_{z_1(x,y)}^{z_2(x,y)}f(x,y,z)\\,dz$，再对 $F(x,y)$ 在 $D_{xy}$ 上作二重积分。',
    ],
  },
  'c2-9-29': {
    body: [
      '曲线形构件各点粗细不同，线密度 $\\rho(x,y)$ 沿弧 $\\overset{\\frown}{AB}$（长 $l$）连续变化，「密度×长度」失效。',
      '用分点把弧分成 $n$ 个小弧段，弧长 $\\Delta s_i$；在 $\\Delta s_i$ 上任取 $(x_i,y_i)$，以常代变得 $\\Delta m_i\\approx\\rho(x_i,y_i)\\Delta s_i$。求和后令 $\\lambda=\\max\\{\\Delta s_i\\}\\to0$：$m=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}\\rho(x_i,y_i)\\Delta s_i$。',
    ],
  },
  'c2-9-48': {
    body: [
      '微积分基本定理的推广：格林公式联系平面区域 $D$ 上的二重积分与边界曲线上的曲线积分；高斯公式联系空间立体 $\\Omega$ 上的三重积分与边界曲面上的曲面积分；斯托克斯公式联系曲面 $\\Sigma$ 上的曲面积分与边界曲线上的曲线积分。',
      '若平面区域 $D$ 内任意封闭曲线所围部分均属于 $D$，称 $D$ 为单连通区域，否则为复连通区域。直观上：单连通区域没有「洞」（含点洞），在单连通区域内挖去一点或若干闭区域后就不再单连通。',
      '边界曲线 $L$ 的正向：观察者沿此方向行走时，$D$ 在近处总位于他的左边。',
    ],
  },
  'c2-9-50': {
    body: [
      '先设区域 $D$ 既是 $X$ 型又是 $Y$ 型，且平行于坐标轴的直线与边界 $L$ 至多交于两点。',
      '对 $X$ 型：$\\iint_D\\frac{\\partial P}{\\partial y}dxdy=\\int_a^b[P(x,\\varphi_2(x))-P(x,\\varphi_1(x))]dx=-\\oint_L P\\,dx$；对 $Y$ 型同理 $\\iint_D\\frac{\\partial Q}{\\partial x}dxdy=\\oint_L Q\\,dy$。两式相减即得 $\\oint_L P\\,dx+Q\\,dy=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dxdy$。',
      '一般区域用辅助曲线分成有限个 $X$ 型或 $Y$ 型部分区域，辅助线上的积分一正一负相互抵消；复连通区域可引进辅助线「割开」成单连通区域，公式仍成立。',
    ],
    derivation: [
      '设 $D=\\{(x,y)\\mid\\varphi_1(x)\\leqslant y\\leqslant\\varphi_2(x),\\ a\\leqslant x\\leqslant b\\}$，上、下边界为 $y=\\varphi_2(x)$、$y=\\varphi_1(x)$，左、右边界为直线 $x=a$、$x=b$。',
      '$\\frac{\\partial P}{\\partial y}$ 在 $D$ 上连续，由二重积分的计算法：$\\iint_D\\frac{\\partial P}{\\partial y}\\,dxdy=\\int_a^b dx\\int_{\\varphi_1(x)}^{\\varphi_2(x)}\\frac{\\partial P}{\\partial y}\\,dy=\\int_a^b[P(x,\\varphi_2(x))-P(x,\\varphi_1(x))]\\,dx$。',
      '另一方面，由曲线积分的性质与计算法：$\\oint_L P(x,y)\\,dx=\\int_a^b P(x,\\varphi_1(x))\\,dx+\\int_b^a P(x,\\varphi_2(x))\\,dx=\\int_a^b[P(x,\\varphi_1(x))-P(x,\\varphi_2(x))]\\,dx$（左右两段平行于 $y$ 轴，$dx=0$），故 $\\iint_D\\frac{\\partial P}{\\partial y}\\,dxdy=-\\oint_L P\\,dx$。',
      '$D$ 又是 $Y$ 型：$D=\\{(x,y)\\mid\\psi_1(y)\\leqslant x\\leqslant\\psi_2(y),\\ c\\leqslant y\\leqslant d\\}$，左、右边界为 $x=\\psi_1(y)$、$x=\\psi_2(y)$，上、下边界为 $y=d$、$y=c$。$\\frac{\\partial Q}{\\partial x}$ 连续，同理 $\\iint_D\\frac{\\partial Q}{\\partial x}\\,dxdy=\\int_c^d[Q(\\psi_2(y),y)-Q(\\psi_1(y),y)]\\,dy=\\oint_L Q\\,dy$。',
      '两式相减即得格林公式。若平行于坐标轴的直线与边界曲线的交点超过两点，用辅助线 $\\overline{ABC}$ 把 $D$ 分成 $D_1,D_2,D_3$，各为 $X$ 型或 $Y$ 型，$L_1+L_2+L_3=L$，则 $\\iint_D=\\iint_{D_1}+\\iint_{D_2}+\\iint_{D_3}=\\oint_L$，辅助线上的积分一正一负相互抵消。',
      '若 $D$ 为复连通区域（由几条闭曲线围成），引进一条或几条辅助曲线把 $D$「割开」成单连通区域（如辅助线 $AB$），同样可证格林公式成立。',
    ],
  },
}
