import type { Exercise } from '../types'
import { blank, choice, proof, solution } from '../upgradeBuilders'

type Answer = 'A' | 'B' | 'C' | 'D'

function c(
  id: string,
  sectionId: string,
  difficulty: Exercise['difficulty'],
  stem: string,
  options: [string, string, string, string],
  answer: Answer,
  hint: string[],
  solution: string[],
  analysis: string[],
): Exercise {
  return { ...choice(id, sectionId, difficulty, stem, options, answer, analysis), hint, solution }
}

function b(
  id: string,
  sectionId: string,
  difficulty: Exercise['difficulty'],
  stem: string,
  answer: string,
  answerLatex: string,
  accept: string[],
  hint: string[],
  solution: string[],
  analysis: string[],
): Exercise {
  return { ...blank(id, sectionId, difficulty, stem, answer, answerLatex, accept, analysis), hint, solution }
}

export const upgrades: Exercise[] = [
  // 9-1 多元函数的基本概念
  c(
    'q-tj-9-1-i3-v2', 'tj-9-1', 'intermediate',
    String.raw`设 $a$ 为实参数，函数 $z=\ln(a^2-x^2-y^2)$ 的定义域非空，当且仅当`,
    [String.raw`$a>0$`, String.raw`$a<0$`, String.raw`$a\ne0$`, String.raw`$a$ 为任意实数`],
    'C',
    [String.raw`先看对数真数能否为正，而不只是非负。`, String.raw`注意 $a^2$ 只依赖于 $a$ 的平方。`],
    [String.raw`真数 $a^2-x^2-y^2$ 的最大值在 $(x,y)=(0,0)$ 处取得，为 $a^2$。`, String.raw`定义域非空等价于存在 $(x,y)$ 使 $a^2-x^2-y^2>0$，等价于 $a^2>0$，即 $a\ne0$。`],
    [String.raw`$a=0$ 时真数恒为 $-x^2-y^2\le0$，对数无定义；$a\ne0$ 时原点附近真数为正。`, String.raw`不能把对数真数条件误写为 $a^2-x^2-y^2\ge0$。`],
  ),
  c(
    'q-tj-9-1-a1-v2', 'tj-9-1', 'advanced',
    String.raw`极限 $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^2+y^2}$ 的值为`,
    [String.raw`$0$`, String.raw`$1$`, String.raw`不存在`, String.raw`与趋近路径有关`],
    'A',
    [String.raw`把分子拆成 $x^2/(x^2+y^2)$ 与 $y$ 的乘积。`, String.raw`利用 $0\le x^2/(x^2+y^2)\le1$ 作夹逼。`],
    [String.raw`当 $(x,y)\ne(0,0)$ 时，$\left|\frac{x^2y}{x^2+y^2}\right|\le |y|$。`, String.raw`当 $(x,y)\to(0,0)$ 时 $|y|\to0$，由夹逼定理极限为 $0$。`],
    [String.raw`分子含有因子 $y$，且剩余分式有界，因此高频振荡被 $|y|$ 控制。`, String.raw`若只检验 $y=kx$，会得到与 $k$ 有关的表达式，但取 $x\to0$ 后仍趋于 $0$，不能据此判为不存在。`],
  ),
  proof(
    'q-tj-9-1-new-path-c112-a', 'tj-9-1', 'exam',
    String.raw`设 $f$ 在 $(0,0)$ 的去心邻域有定义。证明：若 $\lim_{(x,y)\to(0,0)}f(x,y)=L$，则沿任何一条完全落在该邻域内且趋于 $(0,0)$ 的连续路径，极限都为 $L$；并举例说明反之不成立。`,
    [String.raw`第一问直接使用二重极限的 $\varepsilon$-$\delta$ 定义。`, String.raw`第二问选取沿坐标轴极限不同、但沿某些直线极限相同的函数。`],
    [String.raw`任给 $\varepsilon>0$，由二重极限存在，存在 $\delta>0$，当 $0<\sqrt{x^2+y^2}<\delta$ 时 $|f(x,y)-L|<\varepsilon$。`, String.raw`设连续路径 $(x(t),y(t))$ 在 $t=t_0$ 附近趋于 $(0,0)$ 且不经过原点，则存在 $\eta>0$，当 $0<|t-t_0|<\eta$ 时，$0<\sqrt{x(t)^2+y(t)^2}<\delta$，故 $|f(x(t),y(t))-L|<\varepsilon$，第一问得证。`, String.raw`取 $f(x,y)=xy/(x^2+y^2)$（$f(0,0)=0$）。沿 $y=kx$ 趋近时极限为 $k/(1+k^2)$，随 $k$ 改变；特别沿 $x$ 轴极限为 $0$，沿 $y=x$ 极限为 $1/2$。`, String.raw`该函数沿每条过原点的直线都有极限，但二重极限不存在，故反之不成立。`],
    [String.raw`二重极限要求所有趋近方式一致；连续路径只是其中一个子类。`, String.raw`反例中必须明确写出至少两条给出不同极限的路径。`],
  ),

  // 9-2 偏导数与全微分
  b(
    'q-tj-9-2-i4-v2', 'tj-9-2', 'intermediate',
    String.raw`设 $z=x^y$（$x>0$），则 $\left.\dfrac{\partial^2z}{\partial x\,\partial y}\right|_{(e,1)}=$________。`,
    '2', String.raw`2`, [],
    [String.raw`先对 $x$ 求偏导，并把 $y$ 暂时视为常数。`, String.raw`再对所得结果关于 $y$ 求偏导。`],
    [String.raw`$z_x=yx^{y-1}$。`, String.raw`$z_{xy}=x^{y-1}+yx^{y-1}\ln x$。`, String.raw`代入 $(x,y)=(e,1)$，得 $1+\ln e=2$。`],
    [String.raw`求 $z_x$ 时 $x^y=e^{y\ln x}$，对 $x$ 求导得到 $y x^{y-1}$。`, String.raw`对 $y$ 求导时，既要求幂函数因子 $x^{y-1}$ 的导数，也不能漏掉前面的乘积因子 $y$。`],
  ),
  c(
    'q-tj-9-2-a2-v2', 'tj-9-2', 'advanced',
    String.raw`设 $x,y>0$，$z=x^\alpha y^\beta$，其中 $\alpha,\beta$ 为常数，则 $\dfrac{\partial^2z}{\partial x\,\partial y}=$`,
    [String.raw`$\alpha\beta x^{\alpha-1}y^{\beta-1}$`, String.raw`$(\alpha+\beta)x^{\alpha-1}y^{\beta-1}$`, String.raw`$\alpha\beta x^\alpha y^\beta$`, String.raw`$x^{\alpha-1}y^{\beta-1}$`],
    'A',
    [String.raw`分别求出 $z_x$ 与 $z_y$。`, String.raw`再对 $z_x=\alpha x^{\alpha-1}y^\beta$ 关于 $y$ 求导。`],
    [String.raw`$z_x=\alpha x^{\alpha-1}y^\beta$，$z_y=\beta x^\alpha y^{\beta-1}$。`, String.raw`所以 $z_{xy}=\alpha x^{\alpha-1}\cdot\beta y^{\beta-1}=\alpha\beta x^{\alpha-1}y^{\beta-1}$。`],
    [String.raw`$x,y>0$ 保证任意实指数幂均可求导。`, String.raw`混合偏导两个变量各求一次，系数应为 $\alpha\beta$，不是 $\alpha+\beta$。`],
  ),
  proof(
    'q-tj-9-2-new-partial-continuity-c112-a', 'tj-9-2', 'exam',
    String.raw`设 $f(x,y)=\begin{cases}\dfrac{xy}{x^2+y^2},&(x,y)\ne(0,0),\\0,&(x,y)=(0,0).\end{cases}$ 证明 $f$ 在原点两个偏导数都存在，但 $f$ 在原点不连续。`,
    [String.raw`用偏导数定义分别沿 $x$ 轴、$y$ 轴计算。`, String.raw`不连续性只需找到两条给出不同极限的路径。`],
    [String.raw`$f_x(0,0)=\lim_{h\to0}\frac{f(h,0)-f(0,0)}h=0$，同理 $f_y(0,0)=0$。`, String.raw`沿 $x$ 轴趋近时 $f(x,0)=0$，极限为 $0$；沿 $y=x$ 趋近时 $f(x,x)=1/2$，极限为 $1/2$。`, String.raw`两个路径极限不同，故 $\lim_{(x,y)\to(0,0)}f(x,y)$ 不存在，因此 $f$ 在原点不连续。`],
    [String.raw`该题说明偏导数存在只反映坐标轴方向的信息，不能推出连续。`, String.raw`验证偏导存在必须使用定义，因为分母在原点为零。`],
  ),

  // 9-3 全微分
  c(
    'q-tj-9-3-i3-v2', 'tj-9-3', 'intermediate',
    String.raw`设 $z=\arctan(xy)$，则全微分为`,
    [String.raw`$\dfrac{y\,dx+x\,dy}{1+x^2y^2}$`, String.raw`$\dfrac{x\,dx+y\,dy}{1+x^2y^2}$`, String.raw`$y\,dx+x\,dy$`, String.raw`$\dfrac{y\,dx-x\,dy}{1+x^2y^2}$`],
    'A',
    [String.raw`使用全微分公式 $dz=z_x\,dx+z_y\,dy$。`, String.raw`arctan 的导数要乘以内层函数对相应变量的偏导。`],
    [String.raw`$z_x=\dfrac{y}{1+x^2y^2}$，$z_y=\dfrac{x}{1+x^2y^2}$。`, String.raw`故 $dz=\dfrac{y\,dx+x\,dy}{1+x^2y^2}$。`],
    [String.raw`内层函数 $xy$ 对 $x,y$ 的偏导分别是 $y,x$，不能颠倒。`, String.raw`分母应为 $1+(xy)^2$。`],
  ),
  c(
    'q-tj-9-3-a1-v2', 'tj-9-3', 'advanced',
    String.raw`下列条件中，是二元函数 $f$ 在点 $P$ 可微的充分但非必要条件的是`,
    [String.raw`$f$ 在 $P$ 的某邻域内满足 $f_x,f_y$ 连续`, String.raw`$f$ 在 $P$ 连续`, String.raw`$f$ 在 $P$ 两个偏导数都存在`, String.raw`$f$ 在 $P$ 的 Hessian 矩阵为零`],
    'A',
    [String.raw`回忆“偏导连续 $\Rightarrow$ 可微”的定理。`, String.raw`可微函数的偏导数不一定连续。`],
    [String.raw`若 $f_x,f_y$ 在 $P$ 附近连续，则 $f$ 在 $P$ 可微，故这是充分条件。`, String.raw`存在可微函数其偏导数在一点不连续，因此该条件不是必要条件。`, String.raw`连续、偏导存在均不能单独推出可微；Hessian 为零与可微无必然关系。`],
    [String.raw`充分非必要意味着该条件能保证结论，但结论成立时该条件可以失效。`, String.raw`不要把“偏导存在且连续”与“偏导存在”混为一谈。`],
  ),
  solution(
    'q-tj-9-3-new-norm-c112-a', 'tj-9-3', 'exam',
    String.raw`证明 $f(x,y)=\sqrt{x^2+y^2}$ 在 $(0,0)$ 处连续但不可微，并说明两个偏导数的情形。`,
    [String.raw`连续性和偏导数都用定义验证。`, String.raw`若可微，则两个偏导数必须存在，可用这一必要条件反证。`],
    [String.raw`由 $0\le\sqrt{x^2+y^2}\le|x|+|y|$，得 $f(x,y)\to0=f(0,0)$，故连续。`, String.raw`$f_x(0,0)=\lim_{h\to0}\frac{|h|}{h}$ 不存在；同理 $f_y(0,0)=\lim_{h\to0}\frac{|h|}{h}$ 也不存在。`, String.raw`若函数在原点可微，则两个偏导数必存在，矛盾，故 $f$ 在原点不可微。`],
    [String.raw`本题的关键是 $|h|$ 在 $h=0$ 左右导数不同，不能误写成偏导数为 $1$。`, String.raw`连续是可微的必要条件，但连续函数仍可能因方向性尖点而不可微。`],
  ),

  // 9-4 复合函数求导
  c(
    'q-tj-9-4-i1-v2', 'tj-9-4', 'intermediate',
    String.raw`设 $z=f(u,v)$，$u=x^2+y^2$，$v=e^{x+y}$，且 $f$ 可微，则 $z_x=$`,
    [String.raw`$2x f_1+e^{x+y}f_2$`, String.raw`$2x f_1+2y f_2$`, String.raw`$f_1+e^{x+y}f_2$`, String.raw`$2x f_1+f_2$`],
    'A',
    [String.raw`分别计算中间变量 $u,v$ 对 $x$ 的偏导数。`, String.raw`按“各路径相乘再相加”写出链式法则。`],
    [String.raw`$u_x=2x$，$v_x=e^{x+y}$。`, String.raw`$z_x=f_u u_x+f_v v_x=2x f_1+e^{x+y}f_2$。`],
    [String.raw`$f_1,f_2$ 表示 $f$ 对第一、第二中间变量的偏导数。`, String.raw`$v=e^{x+y}$ 对 $x$ 求导仍是 $e^{x+y}$，不是 $2e^{x+y}$。`],
  ),
  c(
    'q-tj-9-4-a1-v2', 'tj-9-4', 'advanced',
    String.raw`设 $z=f(x+y,xy)$，且 $f$ 二阶偏导连续，则 $z_{xy}=$`,
    [String.raw`$f_{11}+(x+y)f_{12}+xyf_{22}+f_2$`, String.raw`$f_{11}+(x+y)f_{12}+xyf_{22}$`, String.raw`$f_{11}+2y f_{12}+y^2f_{22}$`, String.raw`$f_2+f_{12}+f_{22}$`],
    'A',
    [String.raw`先求 $z_x=f_1+yf_2$。`, String.raw`对 $y$ 求导时，乘积中的 $y$ 也要求导。`],
    [String.raw`$\partial_y f_1=f_{11}+x f_{12}$，$\partial_y f_2=f_{12}+x f_{22}$。`, String.raw`$z_{xy}=f_{11}+xf_{12}+f_2+y(f_{12}+xf_{22})=f_{11}+(x+y)f_{12}+xyf_{22}+f_2$。`],
    [String.raw`最容易漏掉的是 $\partial_y(yf_2)$ 中的 $f_2$ 项。`, String.raw`选项 C 实际是 $z_{xx}$，变量求导顺序不同。`],
  ),
  solution(
    'q-tj-9-4-new-laplacian-c112-a', 'tj-9-4', 'exam',
    String.raw`设 $z=f(u,v)$，$u=x^2+y^2$，$v=x^2-y^2$，且 $f$ 二阶偏导连续。求 $z_{xx}+z_{yy}$。`,
    [String.raw`分别计算 $u,v$ 对 $x,y$ 的一阶、二阶偏导数。`, String.raw`使用 $z_{xx}=f_{11}u_x^2+2f_{12}u_xv_x+f_{22}v_x^2+f_1u_{xx}+f_2v_{xx}$。`],
    [String.raw`$u_x=2x,v_x=2x,u_y=2y,v_y=-2y,u_{xx}=u_{yy}=2,v_{xx}=2,v_{yy}=-2,u_{xy}=v_{xy}=0$。`, String.raw`$z_{xx}=4x^2f_{11}+8x^2f_{12}+4x^2f_{22}+2f_1+2f_2$。`, String.raw`$z_{yy}=4y^2f_{11}-8y^2f_{12}+4y^2f_{22}+2f_1-2f_2$。`, String.raw`相加得 $z_{xx}+z_{yy}=4(x^2+y^2)f_{11}+8(x^2-y^2)f_{12}+4(x^2+y^2)f_{22}+4f_1$。`],
    [String.raw`$v_y=-2y$ 导致 $z_{yy}$ 中混合项变号，而 $v_{yy}=-2$ 导致 $f_2$ 项相消。`, String.raw`该式是拉普拉斯算子在非线性中间变量下的链式展开。`],
  ),

  // 9-5 隐函数求导
  b(
    'q-tj-9-5-i1-v2', 'tj-9-5', 'intermediate',
    String.raw`设 $xyz+x+y+z-3=0$ 在 $(1,1,1)$ 附近确定 $z=z(x,y)$，则 $\left.z_x\right|_{(1,1)}=$________。`,
    '-1', String.raw`-1`, [],
    [String.raw`令 $F(x,y,z)=xyz+x+y+z-3$。`, String.raw`使用 $z_x=-F_x/F_z$，并代入给定点。`],
    [String.raw`$F_x=yz+1$，$F_z=xy+1$。`, String.raw`在 $(1,1,1)$ 处 $F_x=2,F_z=2$，故 $z_x=-2/2=-1$。`],
    [String.raw`公式要求 $F_z\ne0$，本题 $F_z=2$ 满足。`, String.raw`隐函数求导时把 $z$ 看作 $x,y$ 的函数，不能直接把 $z$ 当常数。`],
  ),
  c(
    'q-tj-9-5-a1-v2', 'tj-9-5', 'advanced',
    String.raw`设 $F$ 连续可微，$F(x_0,y_0,z_0)=0$，$F_z(x_0,y_0,z_0)=0$ 但 $F_x(x_0,y_0,z_0)\ne0$。由隐函数定理，在该点附近可以局部确定`,
    [String.raw`$z=z(x,y)$，且 $z_x=-F_x/F_z$`, String.raw`$x=x(y,z)$，且 $x_y=-F_y/F_x$`, String.raw`$y=y(x,z)$，且 $y_x=-F_x/F_y$`, String.raw`任意两个变量之一，与偏导数是否为零无关`],
    'B',
    [String.raw`隐函数定理允许解出对应对应偏导数非零的变量。`, String.raw`本题 $F_x\ne0$，应把 $x$ 解为 $y,z$ 的函数。`],
    [String.raw`因为 $F_x(x_0,y_0,z_0)\ne0$，局部存在可微函数 $x=x(y,z)$ 满足 $F(x(y,z),y,z)=0$。`, String.raw`对 $y$ 求导得 $F_x x_y+F_y=0$，故 $x_y=-F_y/F_x$。`],
    [String.raw`$F_z=0$ 时不能使用 $z_x=-F_x/F_z$，但可以改解 $x$。`, String.raw`选择解出的变量必须对应定理中非零的偏导数。`],
  ),
  proof(
    'q-tj-9-5-new-implicit-unique-c112-a', 'tj-9-5', 'exam',
    String.raw`设 $F(x,y)$ 在 $(x_0,y_0)$ 附近连续可微，$F(x_0,y_0)=0$，$F_y(x_0,y_0)\ne0$。证明：若方程 $F(x,y)=0$ 在 $x_0$ 附近确定可微函数 $y=y(x)$，则 $y'(x_0)=-F_x(x_0,y_0)/F_y(x_0,y_0)$；并在 $F_y$ 不变号的邻域内说明这样的可微函数至多有一个。`,
    [String.raw`对 $F(x,y(x))=0$ 使用链式法则。`, String.raw`唯一性可对两个解之差使用拉格朗日中值定理。`],
    [String.raw`由 $F_y(x_0,y_0)\ne0$ 及连续性，存在邻域使 $F_y$ 不变号且不为零。`, String.raw`链式法则给出 $F_x(x,y(x))+F_y(x,y(x))y'(x)=0$，代入 $(x_0,y_0)$ 即得公式。`, String.raw`若 $y_1,y_2$ 都是同一 $x$ 处的解，且 $y_1\ne y_2$，则在中值区间内存在 $\xi$ 使 $F(x,y_1)-F(x,y_2)=F_y(x,\xi)(y_1-y_2)$。`, String.raw`左边为 $0$，而 $F_y(x,\xi)\ne0$，矛盾，故 $y_1=y_2$。`],
    [String.raw`本题证明的是导数公式与唯一性；局部存在性来自隐函数定理。`, String.raw`唯一性论证必须使用 $F_y$ 在相应邻域内不为零。`],
  ),

  // 9-6 空间曲线与曲面的几何应用
  b(
    'q-tj-9-6-i2-v2', 'tj-9-6', 'intermediate',
    String.raw`曲面 $z=x^2+2y^2$ 在点 $(1,1,3)$ 处的切平面方程为________。`,
    String.raw`2x+4y-z-3=0`, String.raw`2x+4y-z-3=0`, [String.raw`z=2x+4y-3`],
    [String.raw`计算 $f_x,f_y$ 在 $(1,1)$ 处的值。`, String.raw`使用切平面公式 $z-z_0=f_x(x-x_0)+f_y(y-y_0)$。`],
    [String.raw`$f_x=2x,f_y=4y$，在 $(1,1)$ 处分别为 $2,4$。`, String.raw`$z-3=2(x-1)+4(y-1)$，整理得 $2x+4y-z-3=0$。`],
    [String.raw`切平面法向量可取 $(f_x,f_y,-1)=(2,4,-1)$。`, String.raw`点 $(1,1,3)$ 在曲面上，因为 $1+2=3$。`],
  ),
  c(
    'q-tj-9-6-a1-v2', 'tj-9-6', 'advanced',
    String.raw`球面 $x^2+y^2+z^2=9$ 在点 $(1,2,2)$ 处的法线方程为`,
    [String.raw`$\dfrac{x-1}{1}=\dfrac{y-2}{2}=\dfrac{z-2}{2}$`, String.raw`$\dfrac{x-1}{2}=\dfrac{y-2}{1}=\dfrac{z-2}{2}$`, String.raw`$\dfrac{x-1}{1}=\dfrac{y-2}{2}=\dfrac{z-2}{1}$`, String.raw`$x+2y+2z=9$`],
    'A',
    [String.raw`球面在一点的法向量就是该点的位置向量。`, String.raw`法线方向比应与 $(1,2,2)$ 成比例。`],
    [String.raw`令 $F=x^2+y^2+z^2-9$，$\nabla F=(2x,2y,2z)$。`, String.raw`在 $(1,2,2)$ 处梯度为 $(2,4,4)$，可约去公因子 $2$，故法线方程为 $\frac{x-1}{1}=\frac{y-2}{2}=\frac{z-2}{2}$。`],
    [String.raw`选项 D 是过该点的平面，不是直线；且代入原点不满足球面。`, String.raw`方向向量可相差非零倍数，但三个分量比例不能改变。`],
  ),
  solution(
    'q-tj-9-6-new-intersection-c112-a', 'tj-9-6', 'exam',
    String.raw`求空间曲线 $\begin{cases}x^2+y^2+z^2=6,\\x+y+z=0\end{cases}$ 在点 $(1,-2,1)$ 处的切线方程。`,
    [String.raw`曲线是两个曲面的交线，其切向量同时垂直于两个曲面的法向量。`, String.raw`计算两个梯度的叉积。`],
    [String.raw`球面法向量为 $(2x,2y,2z)$，在给定点为 $(2,-4,2)$；平面法向量为 $(1,1,1)$。`, String.raw`切向量 $\boldsymbol\tau=(2,-4,2)\times(1,1,1)=(-6,0,6)$，可取 $(-1,0,1)$。`, String.raw`故切线方程为 $\dfrac{x-1}{-1}=\dfrac{y+2}{0}=z-1$，即 $x=1-t,\ y=-2,\ z=1+t$。`],
    [String.raw`两个法向量不平行，叉积非零，说明交点处两曲面横截相交。`, String.raw`方向比为 $0$ 的分量表示相应坐标保持不变，本题 $y=-2$。`],
  ),

  // 9-7 方向导数与梯度
  c(
    'q-tj-9-7-i4-v2', 'tj-9-7', 'intermediate',
    String.raw`设 $f(x,y)=e^{x^2+y^2}$，则 $f$ 在 $(1,0)$ 处沿方向 $(1,1)$ 的方向导数为`,
    [String.raw`$2e$`, String.raw`$e$`, String.raw`$\sqrt2e$`, String.raw`$2\sqrt2e$`],
    'C',
    [String.raw`先把方向 $(1,1)$ 单位化。`, String.raw`方向导数等于梯度与单位方向向量的点积。`],
    [String.raw`单位方向向量为 $e_l=(1/\sqrt2,1/\sqrt2)$。`, String.raw`$\nabla f=(2xe^{x^2+y^2},2ye^{x^2+y^2})$，在 $(1,0)$ 为 $(2e,0)$。`, String.raw`$\dfrac{\partial f}{\partial l}=(2e,0)\cdot(1/\sqrt2,1/\sqrt2)=\sqrt2e$。`],
    [String.raw`方向导数定义中的方向向量必须是单位向量。`, String.raw`若直接用 $(1,1)$ 点积会得到 $2e$，多出因子 $\sqrt2$。`],
  ),
  c(
    'q-tj-9-7-a2-v2', 'tj-9-7', 'advanced',
    String.raw`函数 $f=x^2+y^2$ 在点 $(1,2)$ 处下降最快的单位方向向量为`,
    [String.raw`$\left(-\dfrac1{\sqrt5},-\dfrac2{\sqrt5}\right)$`, String.raw`$(-1,-2)$`, String.raw`$\left(\dfrac1{\sqrt5},\dfrac2{\sqrt5}\right)$`, String.raw`$\left(-\dfrac2{\sqrt5},-\dfrac1{\sqrt5}\right)$`],
    'A',
    [String.raw`最快下降方向与梯度方向相反。`, String.raw`最后必须把向量单位化。`],
    [String.raw`$\nabla f=(2x,2y)$，在 $(1,2)$ 处为 $(2,4)$，模为 $\sqrt{20}=2\sqrt5$。`, String.raw`故最快下降单位方向为 $-\nabla f/|\nabla f|=(-1/\sqrt5,-2/\sqrt5)$。`],
    [String.raw`只写 $(-1,-2)$ 表示方向正确但不是单位方向。`, String.raw`梯度非零时最大值方向和最小值方向分别沿梯度与负梯度。`],
  ),
  proof(
    'q-tj-9-7-new-directional-extrema-c112-a', 'tj-9-7', 'exam',
    String.raw`设 $f$ 在点 $P$ 可微，$\nabla f(P)\ne0$。证明沿所有单位方向 $e_l$ 的方向导数 $\partial_l f(P)$ 的最大值为 $|\nabla f(P)|$，最小值为 $-|\nabla f(P)|$，并说明梯度为零时的情形。`,
    [String.raw`写出 $\partial_l f(P)=\nabla f(P)\cdot e_l$。`, String.raw`使用柯西—施瓦茨不等式，并检查等号条件。`],
    [String.raw`由柯西—施瓦茨不等式，$|\nabla f(P)\cdot e_l|\le|\nabla f(P)||e_l|=|\nabla f(P)|$。`, String.raw`当 $e_l=\nabla f(P)/|\nabla f(P)|$ 时点积等于 $|\nabla f(P)|$；当 $e_l=-\nabla f(P)/|\nabla f(P)|$ 时点积等于 $-|\nabla f(P)|$。`, String.raw`故最大值、最小值分别为 $|\nabla f(P)|$ 与 $-|\nabla f(P)|$。`, String.raw`若 $\nabla f(P)=0$，则对任意单位方向 $e_l$ 都有 $\partial_l f(P)=0$，此时所有方向的方向导数相同，不存在唯一的最快方向。`],
    [String.raw`等号条件是证明关键：方向向量必须与梯度共线。`, String.raw`零梯度情形必须单独讨论，否则“梯度方向”没有定义。`],
  ),

  // 9-8 多元函数极值
  c(
    'q-tj-9-8-i2-v2', 'tj-9-8', 'intermediate',
    String.raw`设 $f=x^3+y^3$，则在原点处`,
    [String.raw`$A=B=C=0$，且原点是极小值点`, String.raw`$A=B=C=0$，且原点是极大值点`, String.raw`$A=B=C=0$，二阶导数判别法失效，原点不是极值点`, String.raw`$AC-B^2>0$，原点是极小值点`],
    'C',
    [String.raw`计算 $f_{xx},f_{xy},f_{yy}$ 在原点处的值。`, String.raw`当 $AC-B^2=0$ 时，沿坐标轴观察函数值的变化。`],
    [String.raw`$f_{xx}=6x,f_{xy}=0,f_{yy}=6y$，故原点处 $A=B=C=0$，$AC-B^2=0$。`, String.raw`沿 $y=0$，$f(x,0)=x^3$ 在原点两侧异号；沿 $x=0$，$f(0,y)=y^3$ 也异号。`, String.raw`因此原点附近函数值既有大于 $0$ 又有小于 $0$ 的部分，原点不是极值点。`],
    [String.raw`二阶导数判别法只在 $AC-B^2\ne0$ 时给出结论；等号情形必须另作判断。`, String.raw`不能因为所有二阶偏导为零就认为原点是极值点。`],
  ),
  b(
    'q-tj-9-8-a2-v2', 'tj-9-8', 'advanced',
    String.raw`函数 $f=xy$ 在约束 $x^2+y^2=1$ 下的最大值与最小值之和为________。`,
    '0', String.raw`0`, [],
    [String.raw`约束圆可参数化为 $x=\cos t,y=\sin t$。`, String.raw`则 $f=\frac12\sin2t$。`],
    [String.raw`$f=\cos t\sin t=\frac12\sin2t$，故最大值为 $1/2$，最小值为 $-1/2$。`, String.raw`两者之和为 $0$。`],
    [String.raw`也可用拉格朗日乘数法得 $y=\lambda x,x=\lambda y$，再结合约束求解。`, String.raw`最大值与最小值关于原点中心对称，因此和为 $0$。`],
  ),
  proof(
    'q-tj-9-8-new-fermat-c112-a', 'tj-9-8', 'exam',
    String.raw`证明：若二元可微函数 $f$ 在内点 $(x_0,y_0)$ 处取得极值，则 $f_x(x_0,y_0)=f_y(x_0,y_0)=0$。并举例说明反之不成立。`,
    [String.raw`固定 $y=y_0$，把 $f(x,y_0)$ 看作一元函数，使用费马定理。`, String.raw`反例可取 $f=x^2-y^2$。`],
    [String.raw`若 $f$ 在 $(x_0,y_0)$ 取得极值，则一元函数 $g(x)=f(x,y_0)$ 在 $x_0$ 取得极值。由费马定理 $g'(x_0)=f_x(x_0,y_0)=0$。`, String.raw`同理，固定 $x=x_0$，得到 $f_y(x_0,y_0)=0$。`, String.raw`反之，取 $f=x^2-y^2$，有 $f_x=2x,f_y=-2y$，故原点为驻点；但 $f(x,0)=x^2\ge0$，$f(0,y)=-y^2\le0$，原点不是极值点。`],
    [String.raw`极值点必须是定义域内点，否则不能沿两个坐标轴自由变化。`, String.raw`驻点只是极值的必要条件，充分性需要额外判别。`],
  ),
]
