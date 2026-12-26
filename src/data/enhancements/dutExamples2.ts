import type { SectionEnhancementMap } from './types'

/**
 * 阶段 C：大工版（DUT）第 7–10 章原创综合例题。
 * 定位：高于课件例题、接近考研基础到中等难度，串联同一章 2–3 个知识点。
 * 全部题目自拟函数、区域、数据与问法，不照抄真题原文。
 */
export const DUT_EXAMPLES_2: SectionEnhancementMap = {
  'dut-7-4': {
    examples: [
      {
        id: 'ex-dut-ch7-comp1',
        sectionId: 'dut-7-4',
        label: '综合例题 1 · 点到平面距离、垂足与对称点',
        problem: String.raw`已知点 $P(3,-1,2)$ 与平面 $\Pi:\ x-2y+2z-4=0$。(1) 求点 $P$ 到平面 $\Pi$ 的距离 $d$；(2) 求过点 $P$ 且垂直于 $\Pi$ 的直线的对称式方程与参数方程；(3) 求 $P$ 在 $\Pi$ 上的垂足 $M$，以及 $P$ 关于平面 $\Pi$ 的对称点 $P'$。`,
        approach: [
          String.raw`先从平面方程读出法向量 $\boldsymbol{n}=(1,-2,2)$，它同时充当距离公式的分母和所求直线的方向向量。`,
          String.raw`把直线写成参数式后代入平面方程，求出参数即得垂足（距离公式的“几何版本”）。`,
          String.raw`对称点由“$M$ 是 $PP'$ 的中点”给出，最后把 $P'$ 代回平面方程与距离公式校验。`,
        ],
        solution: [
          String.raw`平面 $\Pi$ 的法向量 $\boldsymbol{n}=(1,-2,2)$，$|\boldsymbol{n}|=\sqrt{1^2+(-2)^2+2^2}=3$。`,
          String.raw`(1) 由点到平面的距离公式，$d=\dfrac{|3-2\times(-1)+2\times2-4|}{\sqrt{1^2+(-2)^2+2^2}}=\dfrac{|3+2+4-4|}{3}=\dfrac{5}{3}$。`,
          String.raw`(2) 所求直线垂直于 $\Pi$，故其方向向量可取 $\boldsymbol{s}=\boldsymbol{n}=(1,-2,2)$，对称式方程为 $\dfrac{x-3}{1}=\dfrac{y+1}{-2}=\dfrac{z-2}{2}$。`,
          String.raw`令该比值为 $t$，得参数方程 $x=3+t$，$y=-1-2t$，$z=2+2t$。`,
          String.raw`(3) 把参数式代入平面方程：$(3+t)-2(-1-2t)+2(2+2t)-4=0$，整理得 $3+t+2+4t+4+4t-4=0$，即 $9t+5=0$，$t=-\dfrac{5}{9}$。`,
          String.raw`垂足 $M=\left(3-\dfrac{5}{9},\,-1+\dfrac{10}{9},\,2-\dfrac{10}{9}\right)=\left(\dfrac{22}{9},\dfrac{1}{9},\dfrac{8}{9}\right)$；代回检验：$\dfrac{22}{9}-\dfrac{2}{9}+\dfrac{16}{9}-4=4-4=0$，确实在 $\Pi$ 上。`,
          String.raw`$M$ 是 $PP'$ 的中点，故 $P'=P+2t\boldsymbol{s}=\left(3-\dfrac{10}{9},\,-1+\dfrac{20}{9},\,2-\dfrac{20}{9}\right)=\left(\dfrac{17}{9},\dfrac{11}{9},-\dfrac{2}{9}\right)$。`,
          String.raw`校验：$P'$ 代入 $\Pi$ 的左端为 $\dfrac{17}{9}-\dfrac{22}{9}-\dfrac{4}{9}-4=-1-4=-5$，恰为 $P$ 对应值 $5$ 的相反数，故 $P'$ 在 $\Pi$ 另一侧且到 $\Pi$ 的距离同为 $\dfrac{5}{3}$。`,
        ],
        answer: String.raw`$d=\dfrac{5}{3}$；直线 $\dfrac{x-3}{1}=\dfrac{y+1}{-2}=\dfrac{z-2}{2}$（参数式 $x=3+t$，$y=-1-2t$，$z=2+2t$）；垂足 $M\left(\dfrac{22}{9},\dfrac{1}{9},\dfrac{8}{9}\right)$，对称点 $P'\left(\dfrac{17}{9},\dfrac{11}{9},-\dfrac{2}{9}\right)$。`,
        keyMethod: String.raw`以平面法向量为方向向量，把“距离—垂足—对称点”三问串成一条链：距离公式定标尺，参数式与平面求交得垂足，中点公式得对称点，最后代回验证。`,
        commonError: String.raw`求对称点时只取 $t=-\frac{5}{9}$ 得到垂足就当对称点（漏乘 $2$）；或把直线方向向量取成平面上两已知点之差，此时直线虽在 $\Pi$ 内却不垂直于 $\Pi$，与题意矛盾。`,
        knowledgePoints: ['点到平面的距离公式', '直线的对称式方程（点向式）', '直线的参数方程'],
        source: '阶段 C 原创综合例题',
      },
    ],
  },
  'dut-7-5': {
    examples: [
      {
        id: 'ex-dut-ch7-comp2',
        sectionId: 'dut-7-5',
        label: '综合例题 2 · 球面配方、截痕与距离极值',
        problem: String.raw`已知曲面 $S:\ x^2+y^2+z^2-4x+2y-6z+4=0$。(1) 判断 $S$ 是否为球面，若是求出球心与半径；(2) 求 $S$ 与 $xOy$ 坐标面的交线，说明它是什么曲线并给出圆心与半径；(3) 求 $S$ 上的点到 $xOy$ 面距离的最大值与最小值，并指出取到最值的点。`,
        approach: [
          String.raw`先按“一般方程表示球面的条件”配方，化为标准方程读出球心与半径。`,
          String.raw`与 $xOy$ 面（$z=0$）联立即截痕法：比较球心到该平面的距离与半径，判断交线类型并算圆半径。`,
          String.raw`到 $xOy$ 面的距离就是 $|z|$，沿过球心且垂直于该平面的直线去找 $z$ 的两个端点。`,
        ],
        solution: [
          String.raw`(1) 配方：$(x^2-4x+4)+(y^2+2y+1)+(z^2-6z+9)=4+1+9-4$，即 $(x-2)^2+(y+1)^2+(z-3)^2=10$。平方项系数相同且不含 $xy,yz,zx$ 项，右端 $10>0$，故 $S$ 是球面，球心 $M_0(2,-1,3)$，半径 $R=\sqrt{10}$。`,
          String.raw`(2) 令 $z=0$ 代入标准方程：$(x-2)^2+(y+1)^2+9=10$，得 $(x-2)^2+(y+1)^2=1$（限制在平面 $z=0$ 内）。`,
          String.raw`所以交线是圆 $\begin{cases}(x-2)^2+(y+1)^2=1,\\ z=0,\end{cases}$ 圆心 $(2,-1,0)$，半径 $1$。`,
          String.raw`几何复核：球心到 $xOy$ 面的距离 $d=3<R=\sqrt{10}$，平面与球面必交于圆，圆半径 $\sqrt{R^2-d^2}=\sqrt{10-9}=1$，与上式一致。`,
          String.raw`(3) 到 $xOy$ 面的距离为 $|z|$。球面上的点可写成 $M=M_0+R\boldsymbol{u}$（$|\boldsymbol{u}|=1$），于是 $z=3+\sqrt{10}\,u_z$，其中 $-1\leqslant u_z\leqslant1$。`,
          String.raw`当 $u_z=1$ 时 $z$ 最大，为 $3+\sqrt{10}$，对应点 $P_1(2,-1,3+\sqrt{10})$；当 $u_z=-1$ 时 $z$ 最小，为 $3-\sqrt{10}<0$，故距离最小值为 $|3-\sqrt{10}|=\sqrt{10}-3$，对应点 $P_2(2,-1,3-\sqrt{10})$。`,
          String.raw`校验：过球心且垂直于 $xOy$ 面的直线为 $x=2$，$y=-1$，代入球面得 $(z-3)^2=10$，即 $z=3\pm\sqrt{10}$，与上面的结论一致；且 $|3+\sqrt{10}|=\sqrt{10}+3$、$|3-\sqrt{10}|=\sqrt{10}-3$。`,
        ],
        answer: String.raw`$S$ 是球面，球心 $(2,-1,3)$，半径 $\sqrt{10}$；与 $xOy$ 面的交线为圆 $\begin{cases}(x-2)^2+(y+1)^2=1,\\ z=0,\end{cases}$ 圆心 $(2,-1,0)$、半径 $1$；最大距离 $3+\sqrt{10}$（在 $(2,-1,3+\sqrt{10})$ 取得），最小距离 $\sqrt{10}-3$（在 $(2,-1,3-\sqrt{10})$ 取得）。`,
        keyMethod: String.raw`配方得标准形 → 与坐标面联立得截痕 → 用“球心到平面距离与半径比较”定圆半径 → 沿法线方向取距离的两个端点。`,
        commonError: String.raw`把右端 $10$ 直接当半径（应为 $\sqrt{10}$）；判断交线时只看到 $(x-2)^2+(y+1)^2=1$ 就忘了它被限制在 $z=0$ 内；计算最小距离时写成 $3-\sqrt{10}$ 而不取绝对值。`,
        knowledgePoints: ['球面的方程', '一般方程表示球面的条件', '截痕法'],
        source: '阶段 C 原创综合例题',
      },
    ],
  },
  'dut-8-4': {
    examples: [
      {
        id: 'ex-dut-ch8-comp1',
        sectionId: 'dut-8-4',
        label: '综合例题 1 · 抽象复合函数求二阶偏导与 Laplace 方程',
        problem: String.raw`设 $u=f(x^2-y^2,\,2xy)$，其中 $f$ 具有二阶连续偏导数。(1) 求 $\dfrac{\partial u}{\partial x}$ 与 $\dfrac{\partial u}{\partial y}$；(2) 证明 $\dfrac{\partial^2 u}{\partial x^2}+\dfrac{\partial^2 u}{\partial y^2}=4(x^2+y^2)\left(f_{11}+f_{22}\right)$；(3) 取 $f(s,t)=e^{s}\cos t$，验证此时的 $u$ 满足 Laplace 方程 $\dfrac{\partial^2 u}{\partial x^2}+\dfrac{\partial^2 u}{\partial y^2}=0$，并求 $u_x(1,0)$ 与 $u_y(1,0)$。`,
        approach: [
          String.raw`先设中间变量 $s=x^2-y^2$、$t=2xy$，把四个偏导 $s_x,s_y,t_x,t_y$ 一次算清，再写链式法则。`,
          String.raw`对抽象 $f$ 求二阶偏导时，$f_1,f_2$ 仍是 $s,t$ 的函数，必须再用一次链式法则，并利用 $f_{12}=f_{21}$（二阶偏导连续）。`,
          String.raw`最后代入具体的 $f$ 做数值检验，用 $\cos$ 的符号说明两个二阶偏导为何抵消。`,
        ],
        solution: [
          String.raw`记 $s=x^2-y^2$，$t=2xy$，则 $u=f(s,t)$，且 $s_x=2x$，$s_y=-2y$，$t_x=2y$，$t_y=2x$。`,
          String.raw`(1) 由链式法则：$u_x=f_1\cdot2x+f_2\cdot2y=2xf_1+2yf_2$；$u_y=f_1\cdot(-2y)+f_2\cdot2x=-2yf_1+2xf_2$。`,
          String.raw`(2) 再对 $x$ 求导：$u_{xx}=2f_1+2x\left(f_{11}\cdot2x+f_{12}\cdot2y\right)+2y\left(f_{21}\cdot2x+f_{22}\cdot2y\right)$，即 $u_{xx}=2f_1+4x^2f_{11}+4xyf_{12}+4xyf_{21}+4y^2f_{22}$。`,
          String.raw`对 $y$ 求导：$u_{yy}=-2f_1+(-2y)\left(f_{11}\cdot(-2y)+f_{12}\cdot2x\right)+2x\left(f_{21}\cdot(-2y)+f_{22}\cdot2x\right)$，即 $u_{yy}=-2f_1+4y^2f_{11}-4xyf_{12}-4xyf_{21}+4x^2f_{22}$。`,
          String.raw`因 $f$ 的二阶偏导连续，$f_{12}=f_{21}$；两式相加时 $2f_1$ 与 $-2f_1$ 抵消，$4xyf_{12}+4xyf_{21}$ 与 $-4xyf_{12}-4xyf_{21}$ 抵消，得 $u_{xx}+u_{yy}=4(x^2+y^2)(f_{11}+f_{22})$。`,
          String.raw`(3) 取 $f(s,t)=e^{s}\cos t$：$f_1=e^{s}\cos t$，$f_2=-e^{s}\sin t$，$f_{11}=e^{s}\cos t$，$f_{22}=-e^{s}\cos t$，于是 $f_{11}+f_{22}=0$。`,
          String.raw`由 (2) 得 $u_{xx}+u_{yy}=0$，即 $u=e^{x^2-y^2}\cos 2xy$ 是调和函数。`,
          String.raw`一阶偏导：$u_x=2xf_1+2yf_2=e^{x^2-y^2}\left(2x\cos2xy-2y\sin2xy\right)$，故 $u_x(1,0)=e\cdot(2\cdot1\cdot1-0)=2e$；$u_y=-2yf_1+2xf_2=e^{x^2-y^2}\left(-2y\cos2xy-2x\sin2xy\right)$，故 $u_y(1,0)=e\cdot(0-0)=0$。`,
        ],
        answer: String.raw`$u_x=2xf_1+2yf_2$，$u_y=-2yf_1+2xf_2$；$u_{xx}+u_{yy}=4(x^2+y^2)(f_{11}+f_{22})$；当 $f=e^{s}\cos t$ 时 $u_{xx}+u_{yy}=0$，且 $u_x(1,0)=2e$，$u_y(1,0)=0$。`,
        keyMethod: String.raw`“先列中间变量偏导、再逐层代入”的链式法则；抽象函数的二阶导须对 $f_1,f_2$ 再链一次，并用 $f_{12}=f_{21}$ 合并同类项。`,
        commonError: String.raw`把 $f_1,f_2$ 当成常数再对 $x$ 求导，只写出 $2f_1$ 而漏掉 $(f_1)_x=2xf_{11}+2yf_{12}$；或把 $\frac{\partial^2u}{\partial x^2}$ 与 $f_{11}$ 混同，忘记乘以 $(s_x)^2=4x^2$。`,
        knowledgePoints: ['链式法则（定理 2）', '复合求导的常用记号 f₁、f₂、f₁₂', '链式法则的反复应用'],
        source: '阶段 C 原创综合例题',
      },
    ],
  },
  'dut-8-7': {
    examples: [
      {
        id: 'ex-dut-ch8-comp2',
        sectionId: 'dut-8-7',
        label: '综合例题 2 · 闭圆盘上的极值与拉格朗日乘数法',
        problem: String.raw`求函数 $f(x,y)=x^2-xy+y^2$ 在闭区域 $D=\{(x,y)\mid x^2+y^2\leqslant4\}$ 上的最大值与最小值，并指出取到最值的点。`,
        approach: [
          String.raw`闭区域上的最值分两路：内部解驻点，用 $AC-B^2$ 判别；边界 $x^2+y^2=4$ 上作条件极值。`,
          String.raw`边界用拉格朗日乘数法，把两个驻点方程相加可迅速分出两个分支（$x=y$ 与 $x+y=0$）。`,
          String.raw`把内部值与边界候选值统一比较；最后用极坐标在边界上复核值域，检验答案。`,
        ],
        solution: [
          String.raw`内部：$f_x=2x-y$，$f_y=2y-x$，令其为零解得唯一驻点 $(0,0)$，$f(0,0)=0$。`,
          String.raw`判别：$A=f_{xx}=2$，$B=f_{xy}=-1$，$C=f_{yy}=2$，$AC-B^2=4-1=3>0$ 且 $A>0$，故 $(0,0)$ 为极小值点。又 $f=\left(x-\dfrac{y}{2}\right)^2+\dfrac{3}{4}y^2\geqslant0$，等号仅在原点成立，故 $0$ 是全局最小值。`,
          String.raw`边界：在 $x^2+y^2=4$ 上令 $L=x^2-xy+y^2+\lambda(x^2+y^2-4)$。`,
          String.raw`驻点方程：$L_x=2x-y+2\lambda x=0$，$L_y=2y-x+2\lambda y=0$。两式相加得 $x+y+2\lambda(x+y)=0$，即 $(x+y)(1+2\lambda)=0$。`,
          String.raw`情形一 $1+2\lambda=0$（$\lambda=-\dfrac12$）：回代得 $2x-y-x=0$，即 $x=y$；结合 $x^2+y^2=4$ 得 $(\sqrt2,\sqrt2)$ 与 $(-\sqrt2,-\sqrt2)$，$f=2-2+2=2$。`,
          String.raw`情形二 $x+y=0$（即 $y=-x$）：回代得 $2x+x+2\lambda x=0$，因 $x\neq0$ 有 $\lambda=-\dfrac32$；结合 $x^2+y^2=4$ 得 $(\sqrt2,-\sqrt2)$ 与 $(-\sqrt2,\sqrt2)$，$f=2+2+2=6$。`,
          String.raw`比较：内部值 $0$，边界候选值 $2$ 与 $6$，故最大值为 $6$，最小值（即内部极小值）为 $0$。`,
          String.raw`复核（极坐标）：边界上令 $x=2\cos\theta$，$y=2\sin\theta$，则 $f=4-4\sin\theta\cos\theta=4-2\sin2\theta\in[2,6]$，与情形一、二的结果吻合。`,
        ],
        answer: String.raw`最大值 $f=6$，在 $(\sqrt2,-\sqrt2)$ 与 $(-\sqrt2,\sqrt2)$ 取得；最小值 $f=0$，在 $(0,0)$ 取得。`,
        keyMethod: String.raw`闭区域最值 = 内部驻点 + 边界条件极值两路候选再统一比较；边界方程组靠“两式相加”消去 $\lambda$ 快速分支。`,
        commonError: String.raw`只算内部驻点就下结论，漏掉边界上的最大值 $6$；解出 $\lambda$ 的两支后忘记代回约束方程求点；把边界上的最小值 $2$ 当成全局最小，忽略内部的 $0$。`,
        knowledgePoints: ['极值的充分条件（定理 2）', '有界闭区域上最值的求法', '拉格朗日乘数法'],
        source: '阶段 C 原创综合例题',
      },
    ],
  },
  'dut-9-2': {
    examples: [
      {
        id: 'ex-dut-ch9-comp1',
        sectionId: 'dut-9-2',
        label: '综合例题 1 · 交换积分次序与极坐标下的绝对值分割',
        problem: String.raw`(1) 计算 $I_1=\int_0^1 dx\int_x^1 e^{y^2}\,dy$；(2) 计算 $I_2=\iint_D\left|x^2+y^2-1\right|\,d\sigma$，其中 $D=\{(x,y)\mid x^2+y^2\leqslant4\}$。`,
        approach: [
          String.raw`(1) 内层对 $y$ 积 $e^{y^2}$ 得不到初等原函数，先画出积分区域，改成先对 $x$ 积分。`,
          String.raw`(2) 被积函数含绝对值，先找出变号曲线 $x^2+y^2=1$，把 $D$ 分成两块，再分别去掉绝对值符号。`,
          String.raw`圆形区域一律优先极坐标：$d\sigma=r\,dr\,d\theta$，极点在区域内部时 $\theta$ 取满一周。`,
        ],
        solution: [
          String.raw`(1) 原积分区域为 $D_1=\{(x,y)\mid 0\leqslant x\leqslant1,\ x\leqslant y\leqslant1\}$，即以 $(0,0)$、$(1,0)$、$(1,1)$ 为顶点的三角形。`,
          String.raw`改按 $Y$ 型描述：$0\leqslant y\leqslant1$，$0\leqslant x\leqslant y$，于是 $I_1=\int_0^1 e^{y^2}\,dy\int_0^y dx=\int_0^1 y\,e^{y^2}dy$。`,
          String.raw`凑微分：$\int_0^1 y\,e^{y^2}dy=\dfrac12\int_0^1 e^{y^2}\,d(y^2)=\dfrac12\left[e^{y^2}\right]_0^1=\dfrac{e-1}{2}$。`,
          String.raw`(2) 令 $x=r\cos\theta$，$y=r\sin\theta$，则 $d\sigma=r\,dr\,d\theta$，$D$ 化为 $0\leqslant\theta\leqslant2\pi$，$0\leqslant r\leqslant2$（极点在区域内部）。`,
          String.raw`在 $r=1$ 处 $x^2+y^2-1$ 变号：$0\leqslant r\leqslant1$ 时为负，$1\leqslant r\leqslant2$ 时为正。故 $I_2=\int_0^{2\pi}d\theta\left[\int_0^1(1-r^2)r\,dr+\int_1^2(r^2-1)r\,dr\right]$。`,
          String.raw`分别计算：$\int_0^1(r-r^3)dr=\dfrac12-\dfrac14=\dfrac14$；$\int_1^2(r^3-r)dr=\left[\dfrac{r^4}{4}-\dfrac{r^2}{2}\right]_1^2=(4-2)-\left(\dfrac14-\dfrac12\right)=2+\dfrac14=\dfrac94$。`,
          String.raw`两段相加为 $\dfrac14+\dfrac94=\dfrac52$，再乘 $2\pi$ 得 $I_2=5\pi$。`,
          String.raw`复核：$\iint_D(x^2+y^2-1)d\sigma=2\pi\int_0^2r^3dr-\pi\cdot2^2=8\pi-4\pi=4\pi$，而单位圆盘上的积分为 $2\pi\int_0^1r^3dr-\pi=\dfrac{\pi}{2}-\pi=-\dfrac{\pi}{2}$，故 $I_2=4\pi-2\left(-\dfrac{\pi}{2}\right)=5\pi$，两法一致。`,
        ],
        answer: String.raw`$I_1=\dfrac{e-1}{2}$；$I_2=5\pi$。`,
        keyMethod: String.raw`二重积分先“看区域再定次序”：内层难积就换序；被积函数带绝对值就按零点曲线切分区域；圆形区域优先极坐标。`,
        commonError: String.raw`换序时边界写错，把 $\int_0^1 y\,e^{y^2}dy$ 误写成 $\int_0^1 e^{y^2}dy$；去绝对值时只用 $\iint_D(x^2+y^2-1)d\sigma$ 代替 $\iint_D|\cdot|d\sigma$，漏掉负部分的系数 $2$，结果少 $\pi$。`,
        knowledgePoints: ['X 型区域与 Y 型区域', '区域的分割与积分限的确定', '把二重积分化为极坐标形式的步骤'],
        source: '阶段 C 原创综合例题',
      },
    ],
  },
  'dut-9-9': {
    examples: [
      {
        id: 'ex-dut-ch9-comp2',
        sectionId: 'dut-9-9',
        label: '综合例题 2 · 补面后用高斯公式与对称性化简',
        problem: String.raw`计算 $I=\iint_{\Sigma}x^2\,dy\,dz+y^2\,dz\,dx+z^2\,dx\,dy$，其中 $\Sigma$ 为上半球面 $z=\sqrt{4-x^2-y^2}$ 的上侧。`,
        approach: [
          String.raw`$\Sigma$ 只有球冠没有底面，不是封闭曲面，先补上圆盘 $\Sigma_1:\ z=0$ 并把方向配成外侧。`,
          String.raw`对封闭曲面用高斯公式，散度为 $2x+2y+2z$；利用区域的对称性把含奇函数的项判为零。`,
          String.raw`剩下的 $\iiint_\Omega 2z\,dv$ 用截面法（先二后一）计算，最后减去补面上的积分。`,
        ],
        solution: [
          String.raw`补面：取 $\Sigma_1:\ z=0$，$x^2+y^2\leqslant4$，方向取下侧（法向量 $(0,0,-1)$）。则 $\Sigma+\Sigma_1$ 恰为上半球体 $\Omega:\ x^2+y^2+z^2\leqslant4,\ z\geqslant0$ 的边界且取外侧。`,
          String.raw`记 $P=x^2$，$Q=y^2$，$R=z^2$，它们在全空间有一阶连续偏导数，$\Omega$ 为闭区域，满足高斯公式的全部条件。`,
          String.raw`$\dfrac{\partial P}{\partial x}+\dfrac{\partial Q}{\partial y}+\dfrac{\partial R}{\partial z}=2x+2y+2z$，故 $\iint_{\Sigma+\Sigma_1}(x^2dydz+y^2dzdx+z^2dxdy)=\iiint_\Omega(2x+2y+2z)\,dv$。`,
          String.raw`对称性：$\Omega$ 关于平面 $x=0$ 对称而 $2x$ 是 $x$ 的奇函数，故 $\iiint_\Omega2x\,dv=0$；同理 $\iiint_\Omega2y\,dv=0$。于是右端为 $2\iiint_\Omega z\,dv$。`,
          String.raw`截面法：高度 $z$ 处的截面是圆盘 $x^2+y^2\leqslant4-z^2$，面积 $\pi(4-z^2)$，故 $\iiint_\Omega z\,dv=\int_0^2 z\cdot\pi(4-z^2)\,dz=\pi\left[2z^2-\dfrac{z^4}{4}\right]_0^2=\pi(8-4)=4\pi$。`,
          String.raw`由此 $\iint_{\Sigma+\Sigma_1}=2\times4\pi=8\pi$。`,
          String.raw`补面上的积分：$\Sigma_1$ 位于 $z=0$ 内，其上 $R=z^2=0$，且法向量沿 $z$ 轴，面积元素向 $yOz$ 面与 $zOx$ 面的投影为零，故 $\iint_{\Sigma_1}x^2dydz+y^2dzdx+z^2dxdy=0$。`,
          String.raw`所以 $I=8\pi-0=8\pi$。`,
          String.raw`直接验算：$\Sigma$ 上 $z^2=4-x^2-y^2$ 且取上侧，$I=\iint_{x^2+y^2\leqslant4}(4-x^2-y^2)\,dxdy=2\pi\int_0^2(4-r^2)r\,dr=2\pi\left[2r^2-\dfrac{r^4}{4}\right]_0^2=2\pi(8-4)=8\pi$，与高斯公式的结果一致（另两项分别是 $x,y$ 的奇函数在对称球冠上的积分，为零）。`,
        ],
        answer: String.raw`$I=8\pi$。`,
        keyMethod: String.raw`非闭曲面先补面成闭（方向配套：球冠上侧配底面下侧），再用高斯公式；三重积分里用对称性砍掉奇函数项，补面上的积分最后要减去。`,
        commonError: String.raw`补面时把 $\Sigma_1$ 也取上侧，所得封闭曲面成了内法向，结果整体差一个符号；或直接在 $\Sigma$ 上用高斯公式，忽略它缺少 $z=0$ 的底面而并非闭曲面。`,
        knowledgePoints: ['定理 1：高斯公式', '截面法（先二后一法）', '定理 1：化为二重积分（Σ: z=z(x,y)）'],
        source: '阶段 C 原创综合例题',
      },
    ],
  },
  'dut-10-2': {
    examples: [
      {
        id: 'ex-dut-ch10-comp1',
        sectionId: 'dut-10-2',
        label: '综合例题 1 · 比值判别法与比较判别法的取舍',
        problem: String.raw`判断下列正项级数的敛散性：(1) $\sum_{n=1}^{\infty}\dfrac{(n!)^2}{(2n)!}$；(2) $\sum_{n=1}^{\infty}\dfrac{1}{n^{1+1/n}}$。`,
        approach: [
          String.raw`(1) 通项含阶乘与双阶乘结构，先试比值判别法，比值极限小于 $1$ 即可判收敛。`,
          String.raw`再用“比值不超过 $\frac12$”把通项放大成几何级数，作为比较判别法的旁证。`,
          String.raw`(2) 通项是 $n^{-1}\cdot n^{-1/n}$，与调和级数只差一个趋于 $1$ 的因子，用比较判别法的极限形式；同时说明比值、根值为何失效。`,
        ],
        solution: [
          String.raw`(1) 记 $a_n=\dfrac{(n!)^2}{(2n)!}>0$。`,
          String.raw`$\dfrac{a_{n+1}}{a_n}=\dfrac{((n+1)!)^2}{(2n+2)!}\cdot\dfrac{(2n)!}{(n!)^2}=\dfrac{(n+1)^2}{(2n+2)(2n+1)}=\dfrac{n+1}{2(2n+1)}$。`,
          String.raw`$\lim_{n\to\infty}\dfrac{a_{n+1}}{a_n}=\dfrac{1}{4}<1$，由比值判别法，$\sum_{n=1}^{\infty}a_n$ 收敛。`,
          String.raw`旁证（比较判别法）：$\dfrac{n+1}{4n+2}\leqslant\dfrac12$，故 $a_n\leqslant\dfrac12a_{n-1}\leqslant\cdots\leqslant\dfrac{1}{2^{n-1}}a_1=\dfrac{1}{2^{n}}$，而 $\sum_{n=1}^{\infty}\dfrac{1}{2^n}$ 收敛，结论一致。`,
          String.raw`(2) 记 $b_n=n^{-1-1/n}=n^{-1}\cdot n^{-1/n}$。先求 $n^{1/n}$：由 $\ln n^{1/n}=\dfrac{\ln n}{n}\to0$ 得 $n^{1/n}\to e^{0}=1$。`,
          String.raw`于是 $n^{-1/n}=\dfrac{1}{n^{1/n}}\to1$，从而 $\lim_{n\to\infty}\dfrac{b_n}{1/n}=\lim_{n\to\infty}n^{-1/n}=1\in(0,+\infty)$。`,
          String.raw`调和级数 $\sum_{n=1}^{\infty}\dfrac1n$ 发散，由比较判别法的极限形式，$\sum_{n=1}^{\infty}b_n$ 发散。`,
          String.raw`补充说明：对 (2) 检验比值与根值，$\dfrac{b_{n+1}}{b_n}\to1$ 且 $\sqrt[n]{b_n}\to1$（因 $\sqrt[n]{b_n}=n^{-1/n}\cdot n^{-1/n^2}\to1$），两种判别法都失效，只能靠比较法。`,
        ],
        answer: String.raw`(1) 收敛（比值极限为 $\dfrac14$）；(2) 发散（与调和级数同阶，比值与根值判别法均失效）。`,
        keyMethod: String.raw`含阶乘、幂塔优先比值或根值；一旦比值与根值的极限都为 $1$，改取通项的等价主部，与 $p$ 级数作极限形式比较。`,
        commonError: String.raw`算 (1) 的比值时把 $(2n+2)!$ 只写出一个因子 $2n+1$，得到错误的极限；对 (2) 因为通项趋于 $0$ 就误判收敛（通项趋于零只是必要条件），或在比值极限为 $1$ 时直接断言收敛。`,
        knowledgePoints: ['定理 4：比值判别法', '定理 3：比较判别法的极限形式', 'p 级数的敛散性'],
        source: '阶段 C 原创综合例题',
      },
    ],
  },
  'dut-10-5': {
    examples: [
      {
        id: 'ex-dut-ch10-comp2',
        sectionId: 'dut-10-5',
        label: '综合例题 2 · 逐项积分展开 arctan 与交错级数估值',
        problem: String.raw`(1) 把 $f(x)=\arctan x$ 展开成 $x$ 的幂级数，并求收敛域；(2) 利用该展开式求 $\sum_{n=0}^{\infty}\dfrac{(-1)^n}{2n+1}$ 的和；(3) 取前四项（到 $x^7$ 项）计算 $\arctan\dfrac12$ 的近似值，并给出误差上界。`,
        approach: [
          String.raw`直接求 $n$ 阶导不可行，改走间接展开：先写出 $\dfrac{1}{1+x^2}$ 的几何级数，再逐项积分。`,
          String.raw`收敛域要分两步：先得 $|x|<1$；端点 $x=\pm1$ 必须单独判敛（莱布尼茨判别法）。`,
          String.raw`估值用交错级数的性质：截断误差不超过第一个被舍项；端点求和则用和函数在收敛域端点处的连续性。`,
        ],
        solution: [
          String.raw`(1) 由 $\dfrac{1}{1+x^2}=\dfrac{1}{1-(-x^2)}=\sum_{n=0}^{\infty}(-1)^n x^{2n}$，得收敛半径 $R=1$，在 $|x|<1$ 内成立。`,
          String.raw`在 $(-1,1)$ 内幂级数可逐项积分，又 $\arctan x=\int_0^x\dfrac{dt}{1+t^2}$，故 $\arctan x=\sum_{n=0}^{\infty}(-1)^n\dfrac{x^{2n+1}}{2n+1}$，$|x|<1$。`,
          String.raw`端点检验：$x=1$ 时得 $\sum_{n=0}^{\infty}\dfrac{(-1)^n}{2n+1}$，其各项绝对值 $\dfrac{1}{2n+1}$ 单调递减趋于 $0$，由莱布尼茨判别法收敛；$x=-1$ 时为该级数的相反数，也收敛。故收敛域为 $[-1,1]$。`,
          String.raw`(2) 和函数 $\arctan x$ 在 $x=1$ 处连续，令 $x\to1^{-}$ 得 $\arctan1=\dfrac{\pi}{4}=\sum_{n=0}^{\infty}\dfrac{(-1)^n}{2n+1}$。`,
          String.raw`(3) 取 $x=\dfrac12$，得 $\arctan\dfrac12=\dfrac12-\dfrac{1}{3\cdot2^3}+\dfrac{1}{5\cdot2^5}-\dfrac{1}{7\cdot2^7}+\cdots$。`,
          String.raw`前四项分别为 $\dfrac12=0.5$，$-\dfrac{1}{24}\approx-0.041667$，$\dfrac{1}{160}=0.006250$，$-\dfrac{1}{896}\approx-0.001116$，求和得 $0.463467$。`,
          String.raw`这是交错级数且各项绝对值单调递减趋于 $0$，故 $S$ 介于相邻两个部分和之间，截断误差不超过第一个被舍项 $\dfrac{1}{9\cdot2^9}=\dfrac{1}{4608}\approx0.000217$。`,
          String.raw`所以 $\arctan\dfrac12\approx0.4635$，误差不超过 $2.2\times10^{-4}$（与真值 $0.463648$ 相符，且该近似为不足近似，因为第一个被舍项为正）。`,
        ],
        answer: String.raw`$\arctan x=\sum_{n=0}^{\infty}\dfrac{(-1)^n x^{2n+1}}{2n+1}$，收敛域 $[-1,1]$；$\sum_{n=0}^{\infty}\dfrac{(-1)^n}{2n+1}=\dfrac{\pi}{4}$；$\arctan\dfrac12\approx0.4635$，误差不超过 $\dfrac{1}{4608}<2.2\times10^{-4}$。`,
        keyMethod: String.raw`间接展开的固定套路：把待展函数化成某个标准展开式的导数或积分（$\arctan'=1/(1+x^2)$），先展开再逐项积分；端点单独判敛；估值用交错级数的“首项界误差”。`,
        commonError: String.raw`只写 $|x|<1$ 就把收敛域写成 $(-1,1)$，漏判端点 $x=\pm1$；逐项积分后忘记除以 $2n+1$ 而写成 $x^{2n+1}$；估值时拿首项 $\frac12$ 当误差界，而不是第一个被舍去的项。`,
        knowledgePoints: ['间接展开法', '逐项积分公式', '莱布尼茨判别法'],
        source: '阶段 C 原创综合例题',
      },
    ],
  },
}
