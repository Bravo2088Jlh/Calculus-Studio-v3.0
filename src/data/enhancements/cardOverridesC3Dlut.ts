import type { CardOverride } from './cardOverrides'

/** C.3 全平台卡片精简：大工版最长卡片。保留定义、条件与核心方法，推导移入折叠区。 */
export const CARD_OVERRIDES_C3_DLUT: Record<string, CardOverride> = {
  'c2-8-61': {
    brief: '方向导数等于梯度与单位方向向量的数量积。梯度非零时，沿梯度方向增长最快；梯度为零时，所有方向的方向导数都为零。',
    body: [
      '设 $z=f(x,y)$ 有一阶连续偏导数，方向 $l$ 的单位向量为 $e_l=(\\cos\\alpha,\\sin\\alpha)$，则 $\\frac{\\partial z}{\\partial l}=\\operatorname{grad}z\\cdot e_l=|\\operatorname{grad}z|\\cos\\theta$，其中 $\\theta$ 是梯度与 $e_l$ 的夹角。',
      '当 $\\operatorname{grad}z\\neq0$ 时，由夹角得三个结论：① $\\theta=0$ 时方向导数最大，等于 $|\\operatorname{grad}z|$，即梯度方向是函数增长最快的方向；② $\\theta=\\pi$ 时最小，等于 $-|\\operatorname{grad}z|$；③ $\\theta=\\frac{\\pi}{2}$ 时方向导数为 $0$。',
      '当 $\\operatorname{grad}z=0$ 时，$|\\operatorname{grad}z|=0$，对任意单位方向 $e_l$ 都有 $\\frac{\\partial z}{\\partial l}=0$。此时所有方向的方向导数都为零，不存在唯一的“增长最快”方向；上述“最大/最小”退化为同一个值 $0$，不能再说梯度方向唯一确定。例如 $f(x,y)=x^{2}+y^{2}$ 在 $(0,0)$ 处梯度为零，沿任何方向的方向导数都是 $0$。',
    ],
  },
  'c2-9-62': {
    brief: '双侧曲面可以区分两侧；莫比乌斯带只能连续涂一种颜色，是单侧曲面。',
    body: [
      '若在曲面的一侧涂色后，从任意点出发在曲面上连续移动（不越过边界）都到达不了另一侧，这样的曲面称为双侧曲面；否则称为单侧曲面。',
      '常见双侧曲面：$z=z(x,y)$ 表示的曲面有上、下侧；闭曲面有外、内侧。莫比乌斯带由长方形纸条一端扭转 $180^\\circ$ 后与另一端拼接而成，只能连续涂一种颜色，是单侧曲面的典型例子。',
      '只有在双侧曲面上才能选定一侧的法向量方向，从而得到有向曲面。',
    ],
  },
  'c2-9-73': {
    brief: '高斯公式把空间闭区域上的三重积分化为边界闭曲面上的第二型曲面积分，曲面取外侧。',
    body: [
      '设空间闭区域 $\\Omega$ 由分片光滑的闭曲面 $\\Sigma$ 围成，$P,Q,R$ 在 $\\Omega$ 上有一阶连续偏导数，$\\Sigma$ 取外侧，则 $\\iiint_{\\Omega}\\left(\\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}+\\frac{\\partial R}{\\partial z}\\right)dv=\\oiint_{\\Sigma}P\\,dydz+Q\\,dzdx+R\\,dxdy$。',
      '用方向余弦可写成 $\\iiint_{\\Omega}(P_x+Q_y+R_z)dv=\\oiint_{\\Sigma}(P\\cos\\alpha+Q\\cos\\beta+R\\cos\\gamma)dS$，其中 $\\cos\\alpha,\\cos\\beta,\\cos\\gamma$ 是 $\\Sigma$ 外法向量的方向余弦。',
      '使用要点：$\\Sigma$ 必须封闭且取外侧，取内侧时结果变号；曲面不封闭时补一片辅助曲面，用公式后再减去辅助曲面上的积分；被积函数中缺少的项对应偏导数为零。',
    ],
  },
  'c2-8-74': {
    brief: '曲线由两个隐式方程给出时，用隐函数求导或雅可比行列式求切向量，再写切线、法平面。',
    body: [
      '设曲线 $\\Gamma$ 由 $\\begin{cases}F(x,y,z)=0,\\\\ G(x,y,z)=0\\end{cases}$ 给出，$M_0(x_0,y_0,z_0)\\in\\Gamma$，$F,G$ 有连续偏导数，且 $\\left.\\frac{\\partial(F,G)}{\\partial(y,z)}\\right|_{M_0}\\neq0$。',
      '此时在 $M_0$ 附近可解出 $y=\\psi(x)$、$z=\\omega(x)$。对两个恒等式分别关于 $x$ 求全导数，解出 $\\psi\'(x_0)$、$\\omega\'(x_0)$，得切向量 $\\boldsymbol{\\tau}=(1,\\psi\'(x_0),\\omega\'(x_0))$。',
      '将其乘以 $\\left|\\begin{smallmatrix}F_y&F_z\\\\G_y&G_z\\end{smallmatrix}\\right|_{M_0}$，得到由三个雅可比行列式组成的切向量，代入点向式即得切线方程，代入点法式即得法平面方程。',
    ],
    derivation: [
      '对 $F(x,\\psi(x),\\omega(x))\\equiv0$、$G(x,\\psi(x),\\omega(x))\\equiv0$ 关于 $x$ 求导，得线性方程组 $\\begin{cases}F_x+F_y\\psi\'+F_z\\omega\'=0,\\\\ G_x+G_y\\psi\'+G_z\\omega\'=0.\\end{cases}$',
      '由 $\\frac{\\partial(F,G)}{\\partial(y,z)}\\neq0$，用克拉默法则解出 $\\psi\'=\\frac{\\begin{vmatrix}F_z&F_x\\\\G_z&G_x\\end{vmatrix}}{\\begin{vmatrix}F_y&F_z\\\\G_y&G_z\\end{vmatrix}}$，$\\omega\'=\\frac{\\begin{vmatrix}F_x&F_y\\\\G_x&G_y\\end{vmatrix}}{\\begin{vmatrix}F_y&F_z\\\\G_y&G_z\\end{vmatrix}}$（均在 $M_0$ 处取值）。',
      '于是 $\\boldsymbol{\\tau}_1=(1,\\psi\'(x_0),\\omega\'(x_0))$ 是切向量。把它乘以 $J=\\begin{vmatrix}F_y&F_z\\\\G_y&G_z\\end{vmatrix}_{M_0}$，即得 $\\boldsymbol{\\tau}=(J,\\ \\begin{vmatrix}F_z&F_x\\\\G_z&G_x\\end{vmatrix}_{M_0},\\ \\begin{vmatrix}F_x&F_y\\\\G_x&G_y\\end{vmatrix}_{M_0})$，仍是切向量。',
      '切线方程为 $\\frac{x-x_0}{J}=\\frac{y-y_0}{\\begin{vmatrix}F_z&F_x\\\\G_z&G_x\\end{vmatrix}_{M_0}}=\\frac{z-z_0}{\\begin{vmatrix}F_x&F_y\\\\G_x&G_y\\end{vmatrix}_{M_0}}$；法平面方程为由这三个分量作系数的点法式方程。',
    ],
  },
  'c2-8-56': {
    brief: '方向导数是函数沿某一射线方向的变化率，由沿该射线的差商极限定义。',
    body: [
      '设 $z=f(x,y)$ 在点 $P_0(x_0,y_0)$ 的某邻域内有定义，$l$ 是从 $P_0$ 出发的射线，其方向与 $x$ 轴正向的夹角为 $\\alpha$。在 $l$ 上取 $P(x,y)$，令 $|PP_0|=\\rho$，则 $x=x_0+\\rho\\cos\\alpha$，$y=y_0+\\rho\\sin\\alpha$。',
      '若 $\\lim_{\\rho\\to0^+}\\frac{f(x_0+\\rho\\cos\\alpha,y_0+\\rho\\sin\\alpha)-f(x_0,y_0)}{\\rho}$ 存在，则称其为 $f$ 在 $P_0$ 沿方向 $l$ 的方向导数，记作 $\\left.\\frac{\\partial z}{\\partial l}\\right|_{P_0}$，表示函数沿该方向的变化率。',
      '偏导数 $f_x$、$f_y$ 分别是沿 $x$ 轴、$y$ 轴正方向的方向导数。方向导数只控制一条射线上的变化，不能仅凭它保证函数在该点连续。',
    ],
  },
  'c2-8-33': {
    brief: '偏导数连续是可微的充分条件；偏导存在只是可微的必要条件。',
    body: [
      '若 $f$ 在点 $(x_0,y_0)$ 可微，则 $f_x(x_0,y_0)$、$f_y(x_0,y_0)$ 必存在；反之不成立，例如 $f(x,y)=\\sqrt{|xy|}$ 在原点偏导存在却不可微。',
      '定理：若 $f_x$、$f_y$ 在点 $(x_0,y_0)$ 存在且连续，则 $f$ 在该点可微。偏导连续是可微的充分条件，不是必要条件。',
      '判别时先看偏导是否连续；不连续再按定义检验 $\\frac{\\Delta z-f_x\\Delta x-f_y\\Delta y}{\\sqrt{\\Delta x^2+\\Delta y^2}}\\to0$。',
    ],
  },
  'c-2-8-02': {
    brief: '导数符号决定单调性；可导单调只能推出导数非负。',
    body: [
      '设 $f$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导。若 $f\'(x)>0$，则 $f$ 在 $[a,b]$ 上严格递增；若 $f\'(x)<0$，则严格递减。',
      '证明：对任意 $x_1<x_2$，在 $[x_1,x_2]$ 上用拉格朗日中值定理，$f(x_2)-f(x_1)=f\'(\\xi)(x_2-x_1)$，其符号由 $f\'(\\xi)$ 决定。',
      '求单调区间时，用 $f\'=0$ 的驻点和 $f\'$ 不存在的点划分区间，再判断各区间内 $f\'$ 的符号；若 $f\'\\ge0$ 且零点孤立，仍严格递增。',
      '反向结论：$f$ 可导且递增只能推出 $f\'\\ge0$，如 $y=x^3$ 在 $0$ 处导数为 $0$。',
    ],
  },
  'c2-9-48': {
    brief: '单连通区域没有“洞”；复连通区域有洞。边界正向为沿边界行走时区域在左侧。',
    body: [
      '若平面区域 $D$ 内任意闭曲线所围的部分都属于 $D$，称 $D$ 为单连通区域（直观上“没有洞”）；否则称为复连通区域。',
      '边界曲线 $L$ 的正向：沿此方向行走时，$D$ 在近处总位于左侧。外边界取逆时针，内边界取顺时针。',
      '格林公式、高斯公式、斯托克斯公式分别联系平面区域、空间区域、曲面上的积分与其边界上的积分，是微积分基本定理的推广。',
    ],
  },
  'c2-8-60': {
    brief: '梯度是由偏导数组成的向量，方向为函数增长最快的方向。',
    body: [
      '设 $z=f(x,y)$ 在平面区域 $D$ 内有一阶连续偏导数，则对每一点 $(x,y)\\in D$，向量 $\\frac{\\partial z}{\\partial x}\\boldsymbol{i}+\\frac{\\partial z}{\\partial y}\\boldsymbol{j}$ 称为 $f$ 在该点的梯度，记作 $\\operatorname{grad}z$。',
      '若记 $\\nabla=\\left(\\frac{\\partial}{\\partial x},\\frac{\\partial}{\\partial y}\\right)$，则 $\\operatorname{grad}z=\\nabla z$。梯度是向量，其方向是函数增长最快的方向，模等于方向导数的最大值。',
      '三元函数的梯度为 $\\operatorname{grad}f=(f_x,f_y,f_z)=f_x\\boldsymbol{i}+f_y\\boldsymbol{j}+f_z\\boldsymbol{k}$。',
    ],
  },
  'c2-9-49': {
    brief: '格林公式把平面闭区域上的二重积分化为边界曲线上的第二型曲线积分。',
    body: [
      '设有界闭区域 $D$ 由分段光滑的闭曲线 $L$ 围成，$P,Q$ 在 $D$ 上有一阶连续偏导数，$L$ 取正向，则 $\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dxdy=\\oint_L P\\,dx+Q\\,dy$。',
      '它把平面区域上的二重积分化为其边界上的第二型曲线积分，也可反向用于简化曲线积分。',
      '使用条件：$P,Q$ 在 $D$ 上连续可偏导；$L$ 是 $D$ 的正向边界（外逆内顺）；区域有洞时需把边界方向取对。',
    ],
  },
  'c2-8-70': {
    brief: '拉格朗日乘数法要求约束正则（∇φ≠0）：作 L=f+λφ，解 L_x=L_y=L_λ=0 得可能极值点；∇φ=0 的奇点需单独检查。',
    body: [
      '求 $z=f(x,y)$ 在约束 $\\varphi(x,y)=0$ 下的可能极值点：在 $\\nabla\\varphi(x_0,y_0)\\neq0$（即 $\\varphi_x,\\varphi_y$ 不全为零）时，约束在讨论点附近是光滑曲线，可作拉格朗日函数 $L(x,y,\\lambda)=f(x,y)+\\lambda\\varphi(x,y)$，解方程组 $L_x=L_y=L_\\lambda=0$，即 $\\begin{cases}f_x+\\lambda\\varphi_x=0,\\\\ f_y+\\lambda\\varphi_y=0,\\\\ \\varphi(x,y)=0.\\end{cases}$',
      '正则性条件不可缺少：乘数法由隐函数定理推出，需要 $\\nabla\\varphi\\neq0$ 才能把约束局部解成函数并保证乘子存在。若 $\\nabla\\varphi(x_0,y_0)=0$，该点是约束的奇点，乘数法不适用，不能把 $L_x=L_y=L_\\lambda=0$ 当作必要条件；应单独检查该点是否在约束曲线上，再与其它候选点比较函数值。',
      '解得的 $(x_0,y_0)$ 只是可能极值点，是否为极值需由实际问题或二阶条件判定。',
      '多个变量、多个约束：设约束为 $\\varphi_i(x)=0$，需各约束梯度 $\\nabla\\varphi_i$ 线性无关（雅可比矩阵满秩）才可用乘数法；否则同样要单独讨论奇异点。几何上，在正则约束极值点处 $\\nabla f$ 是各 $\\nabla\\varphi_i$ 的线性组合。',
    ],
  },
  'c2-9-63': {
    brief: '双侧曲面沿任意不越边界的闭路移动法向量不变；选定法向量方向后有向曲面。',
    body: [
      '在光滑曲面 $\\Sigma$ 上取定一点 $M$ 及一个单位法向量 $\\boldsymbol{n}(M)$。若动点从 $M$ 出发，沿 $\\Sigma$ 上任意不越过边界的闭路连续移动回到 $M$ 时，法向量始终与出发时一致，则称 $\\Sigma$ 为双侧曲面；否则为单侧曲面。',
      '在双侧曲面上选定一点处的法向量方向，并沿曲面连续移动以唯一确定各点法向量的方向，就得到有向曲面；该法向量方向也称为有向曲面的方向。',
    ],
  },
}
