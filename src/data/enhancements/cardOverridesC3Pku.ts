import type { CardOverride } from './cardOverrides'

/** C.3 全平台卡片精简：北大版最长卡片。保留条件与公式，证明移入折叠区。 */
export const CARD_OVERRIDES_C3_PKU: Record<string, CardOverride> = {
  'pc-8-1-01': {
    brief: '第一型曲线积分是函数沿曲线弧长的积分，与曲线方向无关。',
    body: [
      '设 $f(x,y,z)$ 定义在光滑曲线段 $L$ 上。把 $L$ 任意分成 $n$ 小段，第 $i$ 小段弧长为 $\\Delta s_i$，在其上任取一点 $(\\xi_i,\\eta_i,\\zeta_i)$，作和 $\\sum f(\\xi_i,\\eta_i,\\zeta_i)\\Delta s_i$，令 $\\lambda=\\max\\{\\Delta s_i\\}$。',
      '若 $\\lambda\\to0$ 时该和总趋于同一常数（与分法、取点方式无关），则称此极限为 $f$ 沿 $L$ 的第一型曲线积分，记作 $\\int_L f\\,ds$。$f$ 称为被积函数，$L$ 为积分曲线，$ds$ 为弧微分。',
      '闭曲线记作 $\\oint_L f\\,ds$；平面曲线用二元函数 $f(x,y)$，积分微元仍是 $ds$。第一型曲线积分与曲线的走向无关。',
    ],
  },
  'pc-8-6-04': {
    brief: '旋度是向量场的一阶微分向量；斯托克斯公式把旋度通量化为边界曲线积分，格林公式是其平面特例。',
    body: [
      '向量场 $\\boldsymbol F=(P,Q,R)$ 的旋度为 $\\operatorname{rot}\\boldsymbol F=\\left(\\frac{\\partial R}{\\partial y}-\\frac{\\partial Q}{\\partial z},\\ \\frac{\\partial P}{\\partial z}-\\frac{\\partial R}{\\partial x},\\ \\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)$，可写成行列式形式。',
      '斯托克斯公式的向量形式为 $\\oint_{L^+}P\\,dx+Q\\,dy+R\\,dz=\\iint_{S^+}\\operatorname{rot}\\boldsymbol F\\cdot d\\boldsymbol S$，其中 $S$ 的定向与边界 $L$ 的正向按右手法则一致。',
      '旋度通量与曲面形状无关：以同一闭曲线为边界的两张定向曲面，旋度通量相等，因此可选便于计算的曲面。当 $L$ 是 $Oxy$ 平面曲线、$S$ 是该平面上的区域时，公式化为格林公式。',
    ],
  },
  'pc-9-5-01': {
    brief: '二阶常系数齐次方程的特征方程为 $\\lambda^2+p\\lambda+q=0$，其根决定通解形式。',
    body: [
      '二阶常系数齐次方程 $y^{\\prime\\prime}+py^{\\prime}+qy=0$ 的特征方程是 $\\lambda^{2}+p\\lambda+q=0$，特征根为 $\\lambda_{1,2}=\\dfrac12\\left(-p\\pm\\sqrt{p^{2}-4q}\\right)$，允许复数根。',
      '寻求形如 $y=e^{\\lambda x}$ 的解，代入得 $(\\lambda^{2}+p\\lambda+q)e^{\\lambda x}\\equiv0$。因 $e^{\\lambda x}\\neq0$，$\\lambda$ 必满足特征方程，于是求解微分方程归结为求解代数方程。',
      '特征根的重数决定通解形式；本节只讨论常系数情形，非常系数方程在下一节讨论。',
    ],
  },
  'pc-8-5-08': {
    brief: '第二型曲面积分先化为第一型，再由 $z=f(x,y)$ 化为二重积分，符号由曲面定向决定。',
    body: [
      '给定 $S$ 的定向即指定单位法向量 $\\boldsymbol n=(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)$，于是 $\\iint_S\\boldsymbol F\\cdot d\\boldsymbol S=\\iint_S(P\\cos\\alpha+Q\\cos\\beta+R\\cos\\gamma)\\,dS$。',
      '对曲面 $z=f(x,y)$（$(x,y)\\in D$），法向量为 $\\pm(-f_x,-f_y,1)$，上侧取“$+$”，下侧取“$-$”。代入 $dS=\\sqrt{1+f_x^2+f_y^2}\\,d\\sigma$，修正因子恰好约去，得 $\\iint_S\\boldsymbol F\\cdot d\\boldsymbol S=\\pm\\iint_D[P(-f_x)+Q(-f_y)+R]\\,d\\sigma$。',
      '若积分中只有一项，例如 $\\iint_SR\\,dxdy$，可直接化为 $\\pm\\iint_{D_{xy}}R(x,y,f(x,y))\\,dxdy$，符号由法向量与 $z$ 轴正向的夹角决定；这仍是曲面积分记号，不是二重积分。',
    ],
  },
  'pc-10-3-08': {
    brief: '收敛级数按 $\\sum|u_n|$ 是否收敛分为绝对收敛与条件收敛；两者必居其一。',
    body: [
      '对收敛级数 $\\sum u_n$：若 $\\sum|u_n|$ 收敛，称原级数绝对收敛；若 $\\sum|u_n|$ 发散，称条件收敛。任何收敛级数必属其一。',
      '判断顺序：先看 $\\sum|u_n|$；收敛则原级数绝对收敛；发散再判断 $\\sum u_n$ 本身，若收敛则为条件收敛，否则发散。$\\sum|u_n|$ 收敛而 $\\sum u_n$ 发散不可能。',
      '例：$\\sum\\dfrac1{n^2}$ 绝对收敛；$\\sum\\dfrac{(-1)^n}{n}$ 条件收敛；交错 $p$ 级数 $\\sum\\dfrac{(-1)^{n-1}}{n^p}$（$p>0$）在 $p>1$ 时绝对收敛，$0<p\\le1$ 时条件收敛。',
    ],
  },
  'pc-8-5-01': {
    brief: '曲面可用两个参数的方程表示；参数区域到空间中的连续映射的像称为曲面，还需非退化条件。',
    body: [
      '若平面区域 $D$ 上有三个连续函数 $x(u,v),y(u,v),z(u,v)$，则由 $x=x(u,v)$、$y=y(u,v)$、$z=z(u,v)$（$(u,v)\\in D$）确定的点集称为曲面，该方程称为参数方程，$(u,v)$ 为参数；也可写成向量形式 $\\boldsymbol r=\\boldsymbol r(u,v)$。',
      '显式 $z=f(x,y)$ 与隐式 $F(x,y,z)=0$ 都把某一坐标看作另两个坐标的函数；参数法把曲面看作两个自由参数确定的空间点集，例如球面 $x=R\\sin\\varphi\\cos\\theta$，$y=R\\sin\\varphi\\sin\\theta$，$z=R\\cos\\varphi$。',
      '退化情形：三个分量都是常数时像为一点；某个分量只依赖一个参数时像为曲线。仅连续性不足以保证像是真正的曲面，还需非退化条件（如 $\\boldsymbol r_u\\times\\boldsymbol r_v\\neq\\boldsymbol0$）。',
    ],
  },
  'pc-11-3-08': {
    brief: '含参无穷积分在一致收敛下连续、可积，并可在积分号下求极限、交换积分次序。',
    body: [
      '设 $f(x,y)$ 在 $[a,+\\infty)\\times[c,d]$ 上连续，且 $g(y)=\\int_a^{+\\infty}f(x,y)\\,dx$ 在 $[c,d]$ 上一致收敛。',
      '则 $g(y)$ 在 $[c,d]$ 上连续，因此可在积分号下求极限：$\\lim_{y\\to y_0}\\int_a^{+\\infty}f(x,y)\\,dx=\\int_a^{+\\infty}\\lim_{y\\to y_0}f(x,y)\\,dx$。',
      '$g$ 在 $[c,d]$ 上可积，且可交换积分次序：$\\int_c^d dy\\int_a^{+\\infty}f(x,y)\\,dx=\\int_a^{+\\infty}dx\\int_c^d f(x,y)\\,dy$。正常积分只需二元连续即可交换，不需要一致收敛。',
    ],
  },
  'pc-7-3-13': {
    brief: '三重积分的一般换元公式：被积函数乘雅可比行列式的绝对值，柱、球坐标都是特例。',
    body: [
      '设变换 $x=x(u,v,w)$、$y=y(u,v,w)$、$z=z(u,v,w)$ 把 $\\Omega\'$ 一一对应地变到 $\\Omega$，各函数有连续一阶偏导数，雅可比行列式 $J=\\dfrac{\\partial(x,y,z)}{\\partial(u,v,w)}$ 在 $\\Omega\'$ 上处处非零。',
      '则 $\\iiint_{\\Omega}f(x,y,z)\\,dV=\\iiint_{\\Omega\'}f(x(u,v,w),y(u,v,w),z(u,v,w))\\,|J|\\,du\\,dv\\,dw$。',
      '柱坐标的 $J=r$，球坐标的 $J=\\rho^{2}\\sin\\varphi$，故柱、球坐标换元都是本定理的特例。计算 $J$ 时用“新变量表示旧变量”的函数式，被积函数也直接代入。',
    ],
  },
  'pc-12-2-02': {
    brief: '广义单侧导数以单侧极限为基准；分段可微要求分段连续、除有限点外可导且广义单侧导数有限。',
    body: [
      '对第一类间断点 $x_0$，以单侧极限 $f(x_0^{-})$ 为基准定义广义左导数 $f\'(x_0^{-})=\\lim_{h\\to0^{-}}\\dfrac{f(x_0+h)-f(x_0^{-})}{h}$；广义右导数同理，以 $f(x_0^{+})$ 为基准。',
      '普通左、右导数以 $f(x_0)$ 为基准，而广义单侧导数以 $f(x_0^{\\mp})$ 为基准，二者不同。',
      '$f$ 在 $[a,b]$ 上分段可微：$f$ 分段连续，除有限个点外可导，在这些点处广义左、右导数存在且有限（端点只要求相应单侧导数存在）。',
      '例：$\\sqrt{|x|}$ 连续，但在 $0$ 处的广义单侧差商无界，因此不满足分段可微条件。',
    ],
  },
  'pc-11-2-01': {
    brief: '形如 $I(t)=\\int_a^b f(x,t)dx$ 的积分定义了一个关于参数的函数，研究其连续、可导与可积性。',
    body: [
      '形如 $I(t)=\\int_a^b f(x,t)\\,dx$ 的含参定积分定义了一个关于 $t$ 的函数，我们关心它的连续性、可导性与可积性。',
      '设 $f$ 在闭矩形 $[a,b]\\times[c,d]$ 上连续，则对每个固定的 $t\\in[c,d]$，$f(x,t)$ 在 $[a,b]$ 上连续，积分存在，定义 $g(t)=\\int_a^b f(x,t)\\,dx$。',
      '记号：$R=(a,b)\\times(c,d)$ 为开矩形，$\\bar R=[a,b]\\times[c,d]$ 为闭矩形。含参正常积分是含参无穷积分与瑕积分的基础。',
    ],
  },
  'pc-9-1-05': {
    brief: '通解不一定包含所有解；不能由通解得到的解称为奇解，隐式通解称为通积分。',
    body: [
      '通解不一定包含方程的所有解。例：$y^{2}+y\'^{2}=1$ 的通解为 $y=\\sin(x+C)$，但 $y\\equiv1$ 是特解，不能由任何常数 $C$ 得到，这样的解称为奇解。',
      '通解仍代表大多数解；求解常微分方程通常是求通解，再寻找奇解（若有）。奇解多出现在非线性方程中，几何上是通解曲线族的包络或公切线。',
      '隐式形式的通解 $\\Phi(x,y;C_1,\\cdots,C_n)=0$ 称为通积分。例如 $x^{2}-xy+y^{2}=C$ 是 $(x-2y)y\'=2x-y$ 的通积分。',
    ],
  },
  'pc-8-4-04': {
    brief: '参数曲面的面积元为 $\\sqrt{EG-F^2}\\,du\\,dv=\\|\\boldsymbol r_u\\times\\boldsymbol r_v\\|\\,du\\,dv$；第一型曲面积分由此化为二重积分。',
    body: [
      '设参数曲面 $S$：$x=x(u,v)$、$y=y(u,v)$、$z=z(u,v)$，$(u,v)\\in D$。面积元为 $dS=\\sqrt{EG-F^{2}}\\,du\\,dv$，其中 $E=\\boldsymbol r_u\\cdot\\boldsymbol r_u$，$F=\\boldsymbol r_u\\cdot\\boldsymbol r_v$，$G=\\boldsymbol r_v\\cdot\\boldsymbol r_v$。',
      '于是 $\\iint_S f\\,dS=\\iint_D f(x(u,v),y(u,v),z(u,v))\\sqrt{EG-F^{2}}\\,du\\,dv$，也可写成 $\\iint_D f\\|\\boldsymbol r_u\\times\\boldsymbol r_v\\|\\,du\\,dv$。',
      '几何意义：$\\boldsymbol r_u\\times\\boldsymbol r_v$ 是曲面法向量，其模等于两个切向量张成的平行四边形面积，因此 $dS$ 是参数小矩形映射到曲面后的实际面积。',
    ],
    derivation: [
      '先说明叉积模长可由内积表示：$\\|\\boldsymbol a\\times\\boldsymbol b\\|=\\|\\boldsymbol a\\|\\|\\boldsymbol b\\|\\sin\\theta$，而 $(\\boldsymbol a\\cdot\\boldsymbol b)^{2}=\\|\\boldsymbol a\\|^{2}\\|\\boldsymbol b\\|^{2}\\cos^{2}\\theta$，故 $\\|\\boldsymbol a\\times\\boldsymbol b\\|^{2}=\\|\\boldsymbol a\\|^{2}\\|\\boldsymbol b\\|^{2}-(\\boldsymbol a\\cdot\\boldsymbol b)^{2}$。',
      '令 $\\boldsymbol r_u=(x_u,y_u,z_u)$、$\\boldsymbol r_v=(x_v,y_v,z_v)$，则 $E=\\boldsymbol r_u\\cdot\\boldsymbol r_u$，$F=\\boldsymbol r_u\\cdot\\boldsymbol r_v$，$G=\\boldsymbol r_v\\cdot\\boldsymbol r_v$，代入上式得 $\\|\\boldsymbol r_u\\times\\boldsymbol r_v\\|^{2}=EG-F^{2}$。',
      '参数小矩形在曲面上的像面积近似为 $\\|\\boldsymbol r_u\\times\\boldsymbol r_v\\|\\,du\\,dv$，取极限即得面积元 $dS=\\sqrt{EG-F^{2}}\\,du\\,dv$。',
      '把 $f$ 在曲面上的值用参数表示，按面积元积分，即得第一型曲面积分的参数化公式；后续根据 $D$ 的形状选择二重积分的计算方法。',
    ],
  },
  'pc-7-3-12': {
    brief: '柱坐标与球坐标共用同一个 $\\theta$；固定 $\\theta$ 后，$(\\rho,\\varphi)$ 就是 $(r,z)$ 半平面内的极坐标。',
    body: [
      '柱坐标 $(r,\\theta,z)$ 与球坐标 $(\\rho,\\varphi,\\theta)$ 中的 $\\theta$ 是同一个角。固定 $\\theta$，只看过 $z$ 轴的半平面内的点 $(r,z)$，球坐标的 $(\\rho,\\varphi)$ 就是该半平面的极坐标，极轴为 $z$ 轴正半轴。',
      '因此 $z=\\rho\\cos\\varphi$，$r=\\rho\\sin\\varphi$；代入柱坐标换元公式即得球坐标换元公式。',
      '选择坐标看区域与被积函数：柱坐标适合圆柱、旋转体或含 $x^{2}+y^{2}$ 的情形；球坐标适合球体或原点附近的区域。',
    ],
  },
  'pc-9-2-06': {
    brief: '一阶线性齐次方程 $y\'+P(x)y=0$ 的通解为 $y=Ce^{-\\int P}$，且包含一切解。',
    body: [
      '一阶线性方程 $y\'+P(x)y=Q(x)$ 中，$P,Q$ 在 $(a,b)$ 上连续；$Q\\equiv0$ 时称为齐次方程。这里“齐次”借用了线性代数的用法，不是齐次函数。',
      '齐次方程分离变量得通解 $y=C\\exp\\left(-\\int_{x_0}^{x}P(t)\\,dt\\right)$，$x\\in(a,b)$，其中 $x_0$ 是区间内任意取定的一点。',
      '命题：该通解包含齐次方程的一切解；因此齐次方程的解或恒等于零（$C=0$），或恒不等于零（$C\\neq0$）。对线性方程，通解就是全部解，这一结论可推广到任意阶线性方程。',
    ],
    derivation: [
      '设 $y^{*}(x)$ 是齐次方程的任一解。方程两端乘以积分因子 $e^{\\int_{x_0}^{x}P(t)dt}$，得 $y^{*\\prime}e^{\\int P}+P y^{*}e^{\\int P}=0$。',
      '由乘积求导法则，$\\dfrac{d}{dx}\\left(y^{*}e^{\\int P}\\right)=0$，故 $y^{*}e^{\\int P}\\equiv C_0$（某个常数）。',
      '于是 $y^{*}(x)=C_0e^{-\\int_{x_0}^{x}P(t)dt}$，包含在通解函数族中，命题得证。',
    ],
  },
  'pc-11-3-04': {
    brief: '不一致收敛的充要条件是尾积分不能对所有参数一致变小；尾积分在参数趋近点有非零极限可否定一致性。',
    body: [
      '命题 1.1（充要条件）：设 $g(y)=\\int_a^{+\\infty}f(x,y)\\,dx$ 在 $Y$ 上点点收敛，则它在 $Y$ 上不一致收敛，当且仅当 $\\exists\\varepsilon_0>0,\\ \\forall N>a,\\ \\exists A>N,\\ \\exists y\\in Y$，使 $\\left|\\int_A^{+\\infty}f(x,y)\\,dx\\right|\\ge\\varepsilon_0$。',
      '命题 1.2（充分条件）：若 $\\exists y_0\\in Y,\\ \\exists k\\neq0$，使对一切 $A>a$ 都有 $\\lim_{y\\to y_0}\\int_A^{+\\infty}f(x,y)\\,dx=k$，则该含参无穷积分在 $Y$ 上不一致收敛。',
      '直观：命题 1.1 是“尾积分不能对所有 $y$ 一致地小于任意 $\\varepsilon$”的量化；命题 1.2 用尾积分在 $y_0$ 附近的非零极限否定一致性。',
    ],
    derivation: [
      '证明命题 1.2：固定 $A>a$，记 $g_A(y)=\\int_A^{+\\infty}f(x,y)\\,dx$，则 $\\lim_{y\\to y_0}g_A(y)=k\\neq0$，且这个极限与 $A$ 无关。',
      '取 $\\varepsilon_0=\\dfrac{|k|}{2}>0$。由极限定义，存在 $y\\in Y$ 使 $|g_A(y)-k|<\\dfrac{|k|}{2}$。',
      '于是 $|g_A(y)|\\ge |k|-|g_A(y)-k|>|k|-\\dfrac{|k|}{2}=\\dfrac{|k|}{2}=\\varepsilon_0$。对任意 $N>a$ 都可取 $A>N$，满足命题 1.1 的否定式，故不一致收敛。',
    ],
  },
  'pc-8-2-06': {
    brief: '第一型曲线积分与方向无关；第二型与方向有关，二者通过单位切向量的方向余弦互相转化。',
    body: [
      '第一型曲线积分是数量场沿弧长的积分 $\\int_C f\\,ds$，与曲线方向无关；第二型是向量场沿有向曲线的积分 $\\int_C\\boldsymbol F\\cdot d\\boldsymbol r$，反向时积分变号。',
      '微元关系：$d\\boldsymbol r=\\boldsymbol r\'(t)\\,dt$，$ds=|\\boldsymbol r\'(t)|\\,dt$，单位切向量为 $(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)=\\dfrac{\\boldsymbol r\'(t)}{|\\boldsymbol r\'(t)|}$，故 $dx=\\cos\\alpha\\,ds$ 等。',
      '于是 $\\int_{\\widehat{AB}}P\\,dx+Q\\,dy+R\\,dz=\\int_{\\widehat{AB}}(P\\cos\\alpha+Q\\cos\\beta+R\\cos\\gamma)\\,ds$；方向余弦必须与积分方向一致。',
    ],
  },
  'pc-10-4-06': {
    brief: '函数项级数的一致收敛由部分和函数序列的一致收敛定义；一致收敛强于点收敛。',
    body: [
      '设函数项级数 $\\sum_{k=1}^{\\infty}u_k(x)$ 的每一项在集合 $X$ 上有定义。若部分和函数序列 $S_n(x)=\\sum_{k=1}^{n}u_k(x)$ 在 $X$ 上一致收敛，则称该级数在 $X$ 上一致收敛；否则称不一致收敛。',
      '要点：级数的点收敛由部分和序列的点收敛定义，一致收敛由部分和序列的一致收敛定义，和函数 $S(x)$ 是 $S_n(x)$ 的极限。一致收敛 $\\Rightarrow$ 点收敛，反之不然。',
      '常函数级数：数项级数 $\\sum a_k$ 可看作 $u_k(x)=a_k$。若它收敛于 $A$，则作为函数项级数一致收敛于常函数 $A$；对常函数序列，一致收敛与数列收敛等价。',
    ],
  },
  'pc-11-3-11': {
    brief: '含参瑕积分以与参数无关的点为瑕点；一致收敛要求尾积分对一切参数一致趋于零。',
    body: [
      '设 $Y$ 是区间，$f(x,y)$ 在 $(a,b]\\times Y$ 上有定义，在 $(a+\\varepsilon,b]\\times Y$ 上连续。对固定 $y$，$x=a$ 是与 $y$ 无关的瑕点，$g(y)=\\int_a^b f(x,y)\\,dx$ 称为含参变量的瑕积分。',
      '若对任意 $\\varepsilon>0$，存在与 $y$ 无关的 $\\delta_0>0$，使当 $0<\\delta<\\delta_0$ 时，对一切 $y\\in Y$ 都有 $\\left|\\int_a^{a+\\delta}f(x,y)\\,dx\\right|<\\varepsilon$，则称该瑕积分在 $Y$ 上一致收敛。',
      '等价写法：$\\lim_{\\delta\\to0^{+}}\\sup_{y\\in Y}\\left|\\int_a^{a+\\delta}f(x,y)\\,dx\\right|=0$。柯西准则：$\\forall\\varepsilon>0,\\ \\exists\\delta_0>0,\\ \\forall c,c\'\\in(a,a+\\delta_0),\\ \\forall y\\in Y$，有 $\\left|\\int_c^{c\'}f(x,y)\\,dx\\right|<\\varepsilon$。',
    ],
  },
  'pc-10-4-16': {
    brief: '逐项求导要求原级数点收敛、各项可导且导数连续、导数级数一致收敛。',
    body: [
      '设 $\\{u_n(x)\\}$ 定义在 $[a,b]$ 上：① $\\sum u_n(x)$ 在 $[a,b]$ 上点收敛于 $S(x)$；② 每项 $u_n$ 可导且 $u_n\'$ 连续；③ 导数级数 $\\sum u_n\'$ 在 $[a,b]$ 上一致收敛。',
      '则 $S$ 在 $[a,b]$ 上可导，$S\'(x)=\\sum_{n=1}^{\\infty}u_n\'(x)$，且 $S\'$ 连续。',
      '关键是导数级数一致收敛；原级数只需点收敛。若导数级数只在任意闭子区间上一致收敛（内闭一致），也可逐点推出结论。逐项求导的条件比逐项积分更苛刻。',
    ],
    derivation: [
      '设 $\\varphi(x)=\\sum u_n\'(x)$。由导数级数一致收敛及各项导数连续，$\\varphi$ 连续。',
      '任取 $x\\in[a,b]$，在 $[a,x]$ 上对导数级数逐项积分：$\\int_a^x\\varphi(t)\\,dt=\\sum_{n=1}^{\\infty}\\int_a^x u_n\'(t)\\,dt=\\sum_{n=1}^{\\infty}[u_n(x)-u_n(a)]=S(x)-S(a)$。',
      '左端是连续函数的变上限积分，可导；两端求导得 $\\varphi(x)=S\'(x)$，即 $S\'(x)=\\sum u_n\'(x)$。$\\varphi$ 连续，故 $S\'$ 连续。',
    ],
  },
  'pc-9-6-03': {
    brief: '欧拉方程的 $k$ 阶导数项系数为常数乘 $x^k$；在 $x\\neq0$ 的区间上统一令 $t=\\ln|x|$，可化为常系数线性方程。',
    body: [
      '欧拉方程 $a_0x^{n}y^{(n)}+a_1x^{n-1}y^{(n-1)}+\\cdots+a_{n-1}xy\'+a_ny=0$（$a_i$ 为常数）中，$k$ 阶导数项的系数是 $x^{k}$ 的常数倍。',
      '它不是常系数方程。在 $x>0$ 或 $x<0$ 的区间上分别讨论，统一令 $t=\\ln|x|$，即 $|x|=e^{t}$，$x=\\operatorname{sgn}(x)\\,e^{t}$。由 $\\dfrac{dt}{dx}=\\dfrac1x$，得 $y\'_x=y\'_t\\dfrac1x$；写成 $e^{-t}$ 时带符号：$x>0$ 时 $y\'_x=y\'_t e^{-t}$，$x<0$ 时 $y\'_x=-y\'_t e^{-t}$。',
      '由于 $\\dfrac{dt}{dx}=\\dfrac1x$ 在两个半轴上统一成立，有 $xy\'_x=y\'_t$，$x^{2}y^{\\prime\\prime}_{xx}=y^{\\prime\\prime}_{tt}-y\'_t$；一般地 $x^{k}y^{(k)}_x=P_k(D_t)y$，其中 $P_k$ 是常系数多项式。符号在 $x^{k}$ 与 $y^{(k)}_x$ 中相消，因此代入原方程后两个半轴得到同一个常系数线性方程。求出 $y(t)$ 后把 $t=\\ln|x|$ 代回。',
    ],
    derivation: [
      '一阶：由链式法则 $\\dfrac{dy}{dx}=\\dfrac{dy}{dt}\\dfrac{dt}{dx}=\\dfrac{dy}{dt}\\dfrac1x$；于是 $xy\'_x=y\'_t$。',
      '二阶：$\\dfrac{d^2y}{dx^2}=\\dfrac{d}{dx}\\left(\\dfrac1x\\dfrac{dy}{dt}\\right)=\\dfrac1x\\dfrac{d}{dt}\\left(\\dfrac1x\\dfrac{dy}{dt}\\right)=\\dfrac1x\\left(-\\dfrac1x\\dfrac{dy}{dt}+\\dfrac1x\\dfrac{d^2y}{dt^2}\\right)=\\left(\\dfrac{d^2y}{dt^2}-\\dfrac{dy}{dt}\\right)e^{-2t}$，故 $x^2y^{\\prime\\prime}_{xx}=y^{\\prime\\prime}_{tt}-y\'_t$。',
      '三阶：$x^{3}y^{(3)}_x=y^{(3)}_t-3y^{\\prime\\prime}_{tt}+2y\'_t$。一般 $x^ky^{(k)}_x=P_k(D_t)y$，其中 $P_1(\\lambda)=\\lambda$，$P_{k+1}(\\lambda)=(\\lambda-k)P_k(\\lambda)$，$D_t=\\dfrac{d}{dt}$。',
      '把这些式子代入欧拉方程，各阶导数前的 $x^{k}$ 被 $P_k(D_t)$ 整体替换，得到关于 $t$ 的常系数线性方程；$x^{k}$ 的符号不再出现。',
    ],
  },
  'pc-7-3-09': {
    brief: '柱坐标有两种定限方式：投影区域上的“外 2 内 1”，或按半平面截得的区域先对 $\\theta$ 积分。',
    body: [
      '柱坐标的变量是 $(r,\\theta,z)$，目的是化简积分区域或被积函数。',
      '情况 1：$\\Omega$ 是正柱体，在 $Oxy$ 面上投影的极坐标区域为 $D$，底、顶曲面为 $z=\\varphi(r,\\theta)$、$z=\\psi(r,\\theta)$，则 $\\iiint_{\\Omega}f\\,dV=\\iint_D r\\,dr\\,d\\theta\\int_{\\varphi}^{\\psi}f\\,dz$（“外 2 内 1”）。',
      '情况 2：$\\Omega$ 介于半平面 $\\theta=\\alpha$ 与 $\\theta=\\beta$ 之间，极角为 $\\theta$ 的半平面截得 $Orz$ 平面内的区域 $D(\\theta)$，则 $\\iiint_{\\Omega}f\\,dV=\\int_{\\alpha}^{\\beta}d\\theta\\iint_{D(\\theta)}f\\,r\\,dr\\,dz$。',
      '适合柱坐标的情形：积分区域是圆柱形或旋转体；被积函数含 $x^{2}+y^{2}$。',
    ],
  },
  'pc-10-3-02': {
    brief: '莱布尼茨判别法：$u_n$ 单调递减趋于 $0$ 时交错级数收敛，且 $|r_n|\\le u_{n+1}$。',
    body: [
      '若 $\\{u_n\\}$ 单调递减且 $u_n\\to0$，则交错级数 $\\sum_{n=1}^{\\infty}(-1)^{n-1}u_n$ 收敛；部分和满足 $S\\le u_1$，余项满足 $|r_n|=|S-S_n|\\le u_{n+1}$。',
      '误差估计可直接用于近似计算：$n$ 越大，误差越小；余项与第一个被舍去项同号。',
      '注意：单调性只是充分条件，不是必要条件。不满足时判别法失效，级数可能收敛也可能发散，需改用其他方法。证明时也常引入 $f(x)$ 使 $u_n=f(n)$，用导数符号判断单调性。',
    ],
    derivation: [
      '考察偶子列 $\\{S_{2n}\\}$。由 $u_{2n-1}\\ge u_{2n}$，$S_{2n}=S_{2n-2}+(u_{2n-1}-u_{2n})\\ge S_{2n-2}$，故偶子列单调递增。',
      '又 $S_{2n}=u_1-(u_2-u_3)-\\cdots-u_{2n}\\le u_1$，故偶子列有上界，收敛。',
      '奇子列 $S_{2n+1}=S_{2n}+u_{2n+1}$，而 $u_{2n+1}\\to0$，故奇子列与偶子列同极限，$S_n$ 收敛。',
      '余项 $r_n=(-1)^n(u_{n+1}-u_{n+2}+\\cdots)$，取绝对值后仍是满足莱布尼茨条件的交错级数，故 $|r_n|\\le u_{n+1}$。',
    ],
  },
  'pc-9-4-01': {
    brief: '$n$ 阶线性微分方程的最高阶导数系数规范为 $1$；$f\\equiv0$ 为齐次，否则为非齐次。',
    body: [
      '$n$ 阶线性微分方程形如 $y^{(n)}+p_1(x)y^{(n-1)}+\\cdots+p_{n-1}(x)y\'+p_n(x)y=f(x)$，其中 $p_i(x)$ 在 $(a,b)$ 上连续，最高阶导数系数已规范为 $1$。',
      '当 $f(x)\\not\\equiv0$ 时称为非齐次方程；当 $f(x)\\equiv0$ 时称为相应齐次方程。二阶情形 $y^{\prime\\prime}+p(x)y\'+q(x)y=f(x)$ 最常用。',
      '线性方程的通解结构可推广到任意阶；一般不能用初等积分法求高阶方程的通解，需借助特征方程等方法。',
    ],
  },
  'pc-7-3-01': {
    brief: '三重积分是空间区域上积分和的极限，体积元素为 $dV=dx\\,dy\\,dz$。',
    body: [
      '设 $f(x,y,z)$ 在由有限个光滑曲面围成的空间区域 $\\Omega$ 上有定义。把 $\\Omega$ 任意分成 $n$ 个互不重叠的小区域 $\\Omega_i$，体积为 $\\Delta V_i$，在 $\\Omega_i$ 内任取 $(x_i,y_i,z_i)$，作和 $\\sum f(x_i,y_i,z_i)\\Delta V_i$，令 $\\lambda=\\max\\{\\Omega_i\\text{ 的直径}\\}$。',
      '若 $\\lambda\\to0$ 时积分和总趋于同一常数（与分法、取点无关），称其为 $f$ 在 $\\Omega$ 上的三重积分，记作 $\\iiint_{\\Omega}f\\,dV$；$f$ 为被积函数，$\\Omega$ 为积分区域。',
      '有界闭区域上的连续函数或分块连续函数可积；$dV=dx\\,dy\\,dz$ 称为体积元素。',
    ],
  },
  'pc-9-1-03': {
    brief: '函数组线性无关：线性组合恒为零只能推出所有系数为零；两个函数的比值是否为常数可判定相关性。',
    body: [
      '设 $y_1(x),\\cdots,y_n(x)$ 是区间 $I$ 上的 $n$ 个函数。若 $C_1y_1+\\cdots+C_ny_n\\equiv0$（$\\forall x\\in I$）只能推出 $C_1=\\cdots=C_n=0$，称它们线性无关；否则线性相关。',
      '例：$1,\\cos^{2}x,\\sin^{2}x$ 线性相关，因为 $1-\\cos^{2}x-\\sin^{2}x\\equiv0$；$1,x,x^{2}$ 在任何区间上线性无关，因为非零二次多项式的零点至多两个，不可能恒为零。',
      '$n=2$ 时，若其中一个函数不恒为零，则两函数线性相关当且仅当另一个与它的比为常数；若某个函数恒为零，则必线性相关。$n=1$ 时，只要 $y$ 不恒为零就线性无关。',
    ],
  },
  'pc-8-4-05': {
    brief: '曲面关于坐标平面对称时，第一型曲面积分可按被积函数关于剩余变量的奇偶性化简。',
    body: [
      '若曲面 $S$ 关于 $Ozx$ 平面对称，$S_1$ 为 $y\\ge0$ 的一半：当 $f$ 关于 $y$ 为偶函数时，$\\iint_S f\\,dS=2\\iint_{S_1}f\\,dS$；当 $f$ 关于 $y$ 为奇函数时，积分为 $0$。',
      '关于 $Oxy$、$Oyz$ 平面对称时同理：固定对称平面内的两个变量，考察剩余变量的奇偶性。',
      '两个条件缺一不可：曲面必须关于坐标平面对称，被积函数必须具有相应的奇偶性。第一型曲面积分的面积元 $dS$ 在对称点相等，因此结论与二重、三重积分的对称性形式一致。',
    ],
  },
  'pc-9-5-04': {
    brief: '$n$ 阶常系数齐次方程的特征根按重数给出 $n$ 个线性无关特解，线性组合即通解。',
    body: [
      '$n$ 阶常系数齐次方程 $y^{(n)}+a_1y^{(n-1)}+\\cdots+a_ny=0$ 的特征方程为 $\\lambda^{n}+a_1\\lambda^{n-1}+\\cdots+a_n=0$，计重数恰有 $n$ 个根。',
      '根与特解的对应：单实根 $\\lambda$ 对应 $e^{\\lambda x}$；$k$ 重实根对应 $e^{\\lambda x},xe^{\\lambda x},\\cdots,x^{k-1}e^{\\lambda x}$（共 $k$ 个）。',
      '单重复根 $\\alpha\\pm\\mathrm{i}\\beta$ 对应 $e^{\\alpha x}\\cos\\beta x$、$e^{\\alpha x}\\sin\\beta x$；$m$ 重复根再分别乘 $x,\\cdots,x^{m-1}$（共 $2m$ 个）。合计 $n$ 个线性无关特解，其线性组合就是通解。',
      '求高阶特征根常用试根加多项式除法降次。',
    ],
  },
}
