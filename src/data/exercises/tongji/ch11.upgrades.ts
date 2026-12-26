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
  // 11-1 对弧长的曲线积分
  c(
    'q-tj-11-1-i2-v2', 'tj-11-1', 'intermediate',
    String.raw`圆柱螺线 $L:x=\cos t,\ y=\sin t,\ z=t$（$0\le t\le2\pi$）的弧长为`,
    [String.raw`$2\pi$`, String.raw`$2\sqrt2\pi$`, String.raw`$4\pi$`, String.raw`$2\sqrt3\pi$`],
    'B',
    [String.raw`计算 $\sqrt{x'(t)^2+y'(t)^2+z'(t)^2}$。`, String.raw`弧长等于该速率在 $[0,2\pi]$ 上的定积分。`],
    [String.raw`$x'=-\sin t,y'=\cos t,z'=1$，故速率 $\sqrt{\sin^2t+\cos^2t+1}=\sqrt2$。`, String.raw`$L=\int_0^{2\pi}\sqrt2\,dt=2\sqrt2\pi$。`],
    [String.raw`螺线高度增加 $2\pi$，每周水平投影长度为 $2\pi$，故每周弧长为 $\sqrt{(2\pi)^2+(2\pi)^2}=2\sqrt2\pi$。`, String.raw`不能只计算水平投影的圆周长度。`],
  ),
  c(
    'q-tj-11-1-a1-v2', 'tj-11-1', 'advanced',
    String.raw`设 $L$ 为单位圆 $x^2+y^2=1$，则 $\displaystyle\int_L(x^2+y^2)\,ds$ 等于`,
    [String.raw`$\pi$`, String.raw`$0$`, String.raw`$2\pi$`, String.raw`$4\pi$`],
    'C',
    [String.raw`在 $L$ 上 $x^2+y^2\equiv1$。`, String.raw`于是积分化为单位圆的弧长。`],
    [String.raw`$\int_L(x^2+y^2)\,ds=\int_L1\,ds$。`, String.raw`单位圆周长为 $2\pi$，故原式 $=2\pi$。`],
    [String.raw`被积函数在积分路径上恒为 $1$，结果应是路径长度 $2\pi$，不是圆面积 $\pi$。`, String.raw`对弧长积分使用 $ds$，不能使用面积元。`],
  ),
  proof(
    'q-tj-11-1-new-reparam-c112-a', 'tj-11-1', 'exam',
    String.raw`设 $L$ 为光滑曲线，$\boldsymbol r(t)$（$a\le t\le b$）为其正则参数方程。若 $t=t(s)$ 为 $C^1$ 可微且 $t'(s)>0$ 的参数变换，证明 $\int_Lf\,ds$ 不随参数改变。`,
    [String.raw`写出两种参数下的弧长元素。`, String.raw`使用换元公式 $dt=t'(s)\,ds$。`],
    [String.raw`原参数下 $ds=\|\boldsymbol r'(t)\|dt$。`, String.raw`新参数下 $ds=\left\|\frac{d}{ds}\boldsymbol r(t(s))\right\|ds=\|\boldsymbol r'(t)\|t'(s)ds$。`, String.raw`由于 $t'(s)>0$，新参数下的积分 $\int f(\boldsymbol r(t(s)))\|\boldsymbol r'(t(s))\|t'(s)\,ds$ 经 $t=t(s)$ 换元后等于原积分。`, String.raw`故 $\int_Lf\,ds$ 与参数选择无关。`],
    [String.raw`$t'(s)>0$ 保证参数变换保持取向；即使取向反转，第一类曲线积分也不变，因为 $ds$ 取绝对值。`, String.raw`关键是链式法则和弧长元素的绝对值。`],
  ),

  // 11-2 对坐标的曲线积分
  b(
    'q-tj-11-2-i3-v2', 'tj-11-2', 'intermediate',
    String.raw`设 $L$ 为从 $(0,0)$ 到 $(1,1)$ 的线段 $y=x$，则 $\displaystyle\int_Lx\,dx+y\,dy=$________。`,
    '1', String.raw`1`, [],
    [String.raw`在 $L$ 上有 $y=x$，故 $dy=dx$。`, String.raw`积分方向从 $x=0$ 到 $x=1$。`],
    [String.raw`$\int_Lx\,dx+y\,dy=\int_0^1x\,dx+\int_0^1x\,dx=2\cdot\frac12=1$。`, String.raw`也可注意到被积式为 $d(x^2+y^2)/2$，端点值之差为 $(1^2+1^2)/2=1$。`],
    [String.raw`第二类曲线积分与方向有关，本题上下限由起点到终点确定。`, String.raw`不能把 $x\,dx+y\,dy$ 误写成 $x^2+y^2$ 的微分。`],
  ),
  b(
    'q-tj-11-2-a2-v2', 'tj-11-2', 'advanced',
    String.raw`设 $L$ 为从 $(0,0)$ 到 $(1,1)$ 的抛物线段 $x=t,\ y=t^2$（$0\le t\le1$），则 $\displaystyle\int_Ly^2\,dx+x^2\,dy=$________。`,
    '7/10', String.raw`\dfrac{7}{10}`, [String.raw`7/10`, String.raw`0.7`],
    [String.raw`代入 $x=t,y=t^2$，得 $dx=dt,dy=2t\,dt$。`, String.raw`注意参数方向为 $t:0\to1$。`],
    [String.raw`原式 $=\int_0^1(t^4+ t^2\cdot2t)\,dt=\int_0^1(t^4+2t^3)\,dt$。`, String.raw`$=\frac15+\frac12=\frac7{10}$。`],
    [String.raw`$x^2\,dy$ 中的 $dy=2t\,dt$，不能漏掉系数 $2$。`, String.raw`曲线方向与参数增加方向一致。`],
  ),
  solution(
    'q-tj-11-2-new-work-c112-a', 'tj-11-2', 'exam',
    String.raw`变力 $\vec F=(-y,x)$ 使质点沿折线 $(0,0)\to(1,0)\to(1,1)\to(0,0)$ 运动，求变力所做的功。`,
    [String.raw`做功为 $W=\int_LP\,dx+Q\,dy$。`, String.raw`可分段参数化，也可使用格林公式。`],
    [String.raw`三段分别计算。第一段 $y=0,dy=0$，功为 $0$。`, String.raw`第二段 $x=1,dx=0,y:0\to1$，功为 $\int_0^1x\,dy=1$。`, String.raw`第三段 $y=x$ 从 $(1,1)$ 回到 $(0,0)$，$P=-x,Q=x,dy=dx$，功为 $\int_1^0(-x+x)dx=0$。`, String.raw`故总功 $W=1$。`, String.raw`用格林公式验证：$Q_x-P_y=1-(-1)=2$，三角形面积为 $1/2$，故 $W=2\cdot1/2=1$。`],
    [String.raw`闭曲线取逆时针正向，与格林公式一致。`, String.raw`分段计算时必须按各段的实际方向确定积分上下限。`],
  ),

  // 11-3 格林公式及其应用
  c(
    'q-tj-11-3-i1-v2', 'tj-11-3', 'intermediate',
    String.raw`使用格林公式 $\displaystyle\oint_LP\,dx+Q\,dy=\iint_D(Q_x-P_y)\,d\sigma$ 的完整条件是`,
    [String.raw`$L$ 为任意闭曲线，$P,Q$ 连续`, String.raw`$L$ 为 $D$ 的分段光滑正向边界，$P,Q$ 在 $D$ 上连续可微`, String.raw`$L$ 为开曲线，$P,Q$ 可积`, String.raw`$P=Q$ 且 $L$ 为任意曲线`],
    'B',
    [String.raw`检查曲线是否闭合、是否分段光滑。`, String.raw`检查 $P,Q$ 在区域上是否具有所需偏导数，并注意正向规定。`],
    [String.raw`格林公式要求 $D$ 是平面区域，$L=\partial D$ 取分段光滑正向闭曲线，$P,Q$ 在 $D$ 上连续可微。`, String.raw`正向指沿边界行进时区域 $D$ 始终在左侧。`],
    [String.raw`仅有连续性不足以保证所需偏导存在；开曲线也不满足闭曲线格林公式。`, String.raw`$P=Q$ 不是格林公式的应用条件。`],
  ),
  { ...b(
    'q-tj-11-3-i3-v2', 'tj-11-3', 'intermediate',
    String.raw`设 $P=2xy+y^2$，$Q=x^2+2y$，且 $u=x^2y+xy^2$ 满足 $du=P\,dx+Q\,dy$。则 $\displaystyle\int_{(0,0)}^{(1,1)}P\,dx+Q\,dy=$________。`,
    '2', String.raw`2`, [],
    [String.raw`被积式为全微分时，积分只与起点、终点有关。`, String.raw`用 $u(1,1)-u(0,0)$ 计算。`],
    [String.raw`$u_x=2xy+y^2=P$，$u_y=x^2+2y=Q$，故 $du=P\,dx+Q\,dy$。`, String.raw`积分等于 $u(1,1)-u(0,0)=(1+1)-0=2$。`],
    [String.raw`全微分积分只与起点、终点有关，与路径无关。`, String.raw`也可验证 $P_y=2x=Q_x$，与 $\mathbb R^2$ 上路径无关的条件一致。`],
  ), erratum: String.raw`【C.1.3 勘误】原题 $Q=x^2+2y$ 与 $P=2xy+y^2$ 不满足 $P_y=Q_x$（$2x+2y\ne2x$），且 $u=x^2y+xy^2$ 的 $u_y=x^2+2xy$ 不等于题给的 $Q$，全微分前提不成立。已把 $Q$ 改为 $x^2+2xy$，此时 $du=P\,dx+Q\,dy$ 成立，积分值 $u(1,1)-u(0,0)=2$ 不变。正确修正版见 q-tj-11-3-i3-v3。` },
  { ...b(
    'q-tj-11-3-i3-v3', 'tj-11-3', 'intermediate',
    String.raw`设 $P=2xy+y^2$，$Q=x^2+2xy$，且 $u=x^2y+xy^2$ 满足 $du=P\,dx+Q\,dy$。则 $\displaystyle\int_{(0,0)}^{(1,1)}P\,dx+Q\,dy=$________。`,
    '2', String.raw`2`, [],
    [String.raw`被积式为全微分时，积分只与起点、终点有关。`, String.raw`用 $u(1,1)-u(0,0)$ 计算。`],
    [String.raw`$u_x=2xy+y^2=P$，$u_y=x^2+2xy=Q$，故 $du=P\,dx+Q\,dy$。`, String.raw`积分等于 $u(1,1)-u(0,0)=(1+1)-0=2$。`],
    [String.raw`全微分积分只与起点、终点有关，与路径无关。`, String.raw`也可验证 $P_y=2x+2y=Q_x$，与 $\mathbb R^2$ 上路径无关的条件一致。`],
  ), revision: 3 },
  c(
    'q-tj-11-3-a1-v2', 'tj-11-3', 'advanced',
    String.raw`椭圆 $x=a\cos t,\ y=b\sin t$（$0\le t\le2\pi$，$a,b>0$）取逆时针正向，其所围面积为`,
    [String.raw`$2\pi ab$`, String.raw`$\pi ab$`, String.raw`$4\pi ab$`, String.raw`$\dfrac{\pi ab}{2}$`],
    'B',
    [String.raw`使用面积公式 $A=\frac12\oint_Lx\,dy-y\,dx$。`, String.raw`代入椭圆参数方程。`],
    [String.raw`$dx=-a\sin t\,dt$，$dy=b\cos t\,dt$。`, String.raw`$x\,dy-y\,dx=ab(\cos^2t+\sin^2t)dt=ab\,dt$。`, String.raw`$A=\frac12\int_0^{2\pi}ab\,dt=\pi ab$。`],
    [String.raw`面积公式中的系数 $1/2$ 不能漏掉。`, String.raw`当 $a=b=R$ 时退化为圆面积 $\pi R^2$。`],
  ),
  proof(
    'q-tj-11-3-new-annulus-c112-a', 'tj-11-3', 'exam',
    String.raw`设 $D$ 为外边界 $C_1$ 与内边界 $C_0$ 之间的有界区域，两条边界均为分段光滑曲线，$P,Q$ 在 $D$ 上连续可微。证明 $\displaystyle\iint_D(Q_x-P_y)\,d\sigma=\oint_{C_1}P\,dx+Q\,dy+\oint_{C_0}P\,dx+Q\,dy$，其中 $C_1$ 取逆时针，$C_0$ 取顺时针。`,
    [String.raw`用一条割线把环状区域分成两个单连通区域。`, String.raw`分别对两个区域使用格林公式，再相加。`],
    [String.raw`沿割线将 $D$ 分成 $D_1,D_2$，使外边界与内边界分别分配给两个区域。`, String.raw`对 $D_1,D_2$ 使用格林公式后相加，内部割线因方向相消。`, String.raw`剩余外边界保持逆时针，内边界因区域在其左侧而取顺时针，故得到题述等式。`],
    [String.raw`该结论说明格林公式可推广到有洞区域，但所有边界必须按区域在左的规则取向。`, String.raw`若内边界也取逆时针，右端会少减去内边界积分。`],
  ),

  // 11-4 对面积的曲面积分
  c(
    'q-tj-11-4-i1-v2', 'tj-11-4', 'intermediate',
    String.raw`设 $\Sigma$ 为上半球面 $z=\sqrt{1-x^2-y^2}$，则 $\displaystyle\iint_\Sigma1\,dS$ 等于`,
    [String.raw`$\pi$`, String.raw`$\dfrac{4\pi}{3}$`, String.raw`$2\pi$`, String.raw`$4\pi$`],
    'C',
    [String.raw`被积函数为 $1$ 时，积分等于球面面积。`, String.raw`单位半球面的面积是单位球面积的一半。`],
    [String.raw`单位球面积为 $4\pi$，上半球面面积为 $2\pi$。`, String.raw`也可用 $dS=\frac1z\,dx\,dy$ 在单位圆盘上积分得到 $2\pi$。`],
    [String.raw`不要与半球体积 $\frac{2\pi}{3}$ 混淆。`, String.raw`第一类曲面积分使用正面积元 $dS$，与曲面侧无关。`],
  ),
  c(
    'q-tj-11-4-a2-v2', 'tj-11-4', 'advanced',
    String.raw`设 $\Sigma$ 为上半球面 $z=\sqrt{1-x^2-y^2}$，则 $\displaystyle\iint_\Sigma z\,dS$ 等于`,
    [String.raw`$\dfrac{\pi}{2}$`, String.raw`$2\pi$`, String.raw`$0$`, String.raw`$\pi$`],
    'D',
    [String.raw`使用 $dS=\frac1z\,dx\,dy$，被积函数中的 $z$ 可以约去。`, String.raw`剩余积分是单位圆盘面积。`],
    [String.raw`$\iint_\Sigma z\,dS=\iint_Dz\cdot\frac1z\,dx\,dy=\iint_D1\,dx\,dy=\pi$。`],
    [String.raw`$z\,dS=r\,dr\,d\theta$，因此结果也可由 $\int_0^{2\pi}\int_0^1r\,dr\,d\theta$ 得到。`, String.raw`在边界 $r=1$ 处 $z=0$，但奇异性可积。`],
  ),
  proof(
    'q-tj-11-4-new-orientation-c112-a', 'tj-11-4', 'advanced',
    String.raw`证明第一类曲面积分 $\displaystyle\iint_\Sigma f\,dS$ 与曲面所取的一侧无关。`,
    [String.raw`第一类曲面积分的面积元 $dS$ 恒为正。`, String.raw`曲面的两种侧只改变法向方向，不改变面积微元。`],
    [String.raw`无论 $\Sigma$ 取上侧还是下侧，$dS$ 都表示正的面积微元。`, String.raw`换成相反侧时，法向量 $\vec n$ 变为 $-\vec n$，但 $dS=\|\vec r_u\times\vec r_v\|\,du\,dv$ 不变。`, String.raw`因此积分区域与被积函数均不变，故 $\iint_\Sigma f\,dS$ 与侧无关。`],
    [String.raw`与侧有关的是第二类曲面积分，因为其投影带正负号。`, String.raw`不能把第一类曲面积分中的 $dS$ 写成有向面积元。`],
  ),

  // 11-5 对坐标的曲面积分
  c(
    'q-tj-11-5-i2-v2', 'tj-11-5', 'intermediate',
    String.raw`设 $\Sigma$ 为 $z=0$ 上的单位圆盘且取下侧，则 $\displaystyle\iint_\Sigma1\,dx\,dy$ 等于`,
    [String.raw`$0$`, String.raw`$\pi$`, String.raw`$-\pi$`, String.raw`$2\pi$`],
    'C',
    [String.raw`下侧在 $xOy$ 面上的投影取负号。`, String.raw`单位圆盘面积为 $\pi$。`],
    [String.raw`$\iint_\Sigma1\,dx\,dy=-\iint_D1\,dx\,dy=-\pi$。`],
    [String.raw`第二类曲面积分与侧有关，下侧应取负号。`, String.raw`若取上侧，结果才是 $+\pi$。`],
  ),
  c(
    'q-tj-11-5-a2-v2', 'tj-11-5', 'advanced',
    String.raw`设 $\Sigma$ 为抛物面 $z=1-x^2-y^2$ 在 $x^2+y^2\le1$ 上的一部分，取上侧，则 $\displaystyle\iint_\Sigma z\,dx\,dy$ 等于`,
    [String.raw`$\dfrac{\pi}{2}$`, String.raw`$-\dfrac{\pi}{2}$`, String.raw`$\dfrac{\pi}{4}$`, String.raw`$\pi$`],
    'A',
    [String.raw`取上侧时 $dx\,dy$ 对应正投影。`, String.raw`用极坐标计算 $\iint_D(1-x^2-y^2)\,dx\,dy$。`],
    [String.raw`原式 $=\int_0^{2\pi}\int_0^1(1-r^2)r\,dr\,d\theta=2\pi(\frac12-\frac14)=\frac\pi2$。`],
    [String.raw`这里被积函数是 $z$，面积元是 $dx\,dy$，不要再乘曲面面积元。`, String.raw`上侧保证投影取正号。`],
  ),
  proof(
    'q-tj-11-5-new-two-kinds-c112-a', 'tj-11-5', 'exam',
    String.raw`设 $\vec F=(P,Q,R)$，曲面 $\Sigma$ 取定一侧，相应法向量的方向余弦为 $(\cos\alpha,\cos\beta,\cos\gamma)$。证明 $\displaystyle\iint_\Sigma P\,dy\,dz+Q\,dz\,dx+R\,dx\,dy=\iint_\Sigma(P\cos\alpha+Q\cos\beta+R\cos\gamma)\,dS$。`,
    [String.raw`使用有向投影关系 $dy\,dz=\cos\alpha\,dS$ 等。`, String.raw`将三个有向投影项相加。`],
    [String.raw`曲面的有向面积元满足 $d\vec S=\vec n\,dS=(\cos\alpha\,dS,\cos\beta\,dS,\cos\gamma\,dS)$。`, String.raw`其三个分量分别为 $dy\,dz,dz\,dx,dx\,dy$。`, String.raw`因此 $P\,dy\,dz+Q\,dz\,dx+R\,dx\,dy=(P\cos\alpha+Q\cos\beta+R\cos\gamma)\,dS$，积分即得。`],
    [String.raw`方向余弦由所取的一侧决定，换侧后三个余弦同时变号。`, String.raw`该公式是两类曲面积分之间的桥梁。`],
  ),

  // 11-6 高斯公式与斯托克斯公式
  b(
    'q-tj-11-6-i1-v2', 'tj-11-6', 'intermediate',
    String.raw`设 $\Sigma$ 为立方体 $0\le x,y,z\le1$ 的边界外侧，$\vec F=(x,y,z)$，则 $\displaystyle\oiint_\Sigma\vec F\cdot d\vec S=$________。`,
    '3', String.raw`3`, [],
    [String.raw`使用高斯公式，把闭曲面积分化为散度的三重积分。`, String.raw`$\operatorname{div}\vec F=3$。`],
    [String.raw`$\oiint_\Sigma\vec F\cdot d\vec S=\iiint_\Omega\operatorname{div}\vec F\,dv$。`, String.raw`$\operatorname{div}\vec F=1+1+1=3$，$\Omega$ 的体积为 $1$。`, String.raw`故积分等于 $3$。`],
    [String.raw`闭曲面必须取外侧，才能直接使用题述形式的高斯公式。`, String.raw`也可分六个面计算，结果相同。`],
  ),
  c(
    'q-tj-11-6-i2-v2', 'tj-11-6', 'intermediate',
    String.raw`斯托克斯公式中，曲面 $\Sigma$ 的法向方向与边界闭曲线 $L$ 的正向必须满足`,
    [String.raw`两者始终同向`, String.raw`法向与曲线切向处处垂直`, String.raw`法向与曲线正向符合右手螺旋规则`, String.raw`法向必须竖直向上`],
    'C',
    [String.raw`想象右手四指沿 $L$ 的正向卷曲。`, String.raw`拇指指向就是 $\Sigma$ 的法向方向。`],
    [String.raw`斯托克斯公式 $\oint_LP\,dx+Q\,dy+R\,dz=\iint_\Sigma\operatorname{rot}\vec F\cdot\vec n\,dS$ 要求 $L$ 与 $\Sigma$ 的定向协调。`, String.raw`协调定向规定为右手螺旋规则。`],
    [String.raw`若只反转曲面法向或只反转边界方向之一，积分会变号。`, String.raw`法向不必竖直，只需与边界定向协调。`],
  ),
  { ...c(
    'q-tj-11-6-a1-v2', 'tj-11-6', 'advanced',
    String.raw`设 $\Sigma$ 为球面 $x^2+y^2+z^2=R^2$（$R>0$）的外侧，$\vec F=\dfrac{(x,y,z)}{(x^2+y^2+z^2)^{3/2}}$，则 $\displaystyle\oiint_\Sigma\vec F\cdot d\vec S$ 等于`,
    [String.raw`$4\pi R$`, String.raw`$\dfrac{4\pi}{R^2}$`, String.raw`$0$`, String.raw`$\dfrac{4\pi}{R}$`],
    'D',
    [String.raw`在球面上 $\vec F=\frac1{R^2}(x,y,z)$。`, String.raw`单位外法向量为 $\frac1R(x,y,z)$，故 $\vec F\cdot\vec n=1/R^3$。`],
    [String.raw`球面面积为 $4\pi R^2$。`, String.raw`通量 $=\frac1{R^3}\cdot4\pi R^2=\frac{4\pi}{R}$。`, String.raw`因此结果应填写 $\frac{4\pi}{R}$，与 $R$ 成反比。`],
    [String.raw`向量场在原点有奇性，不能对整个以原点为中心的球体直接套用散度为零的结论，因为原点不在场定义域内。`, String.raw`在球面上直接计算可避免奇性问题。`],
  ), erratum: String.raw`【C.1.3 勘误】原解在球面上把 $\vec F$ 写成 $\frac1{R^2}(x,y,z)$、点积写成 $1/R^3$；正确应为 $\vec F=(x,y,z)/R^3$、$\vec F\cdot\vec n=(x^2+y^2+z^2)/R^4=1/R^2$，故通量为 $\frac1{R^2}\cdot4\pi R^2=4\pi$（与 $R$ 无关）。原答案 $\frac{4\pi}{R}$ 有误且四个选项都没有正确值，已把 D 改为 $4\pi$。正确修正版见 q-tj-11-6-a1-v3。` },
  { ...c(
    'q-tj-11-6-a1-v3', 'tj-11-6', 'advanced',
    String.raw`设 $\Sigma$ 为球面 $x^2+y^2+z^2=R^2$（$R>0$）的外侧，$\vec F=\dfrac{(x,y,z)}{(x^2+y^2+z^2)^{3/2}}$，则 $\displaystyle\oiint_\Sigma\vec F\cdot d\vec S$ 等于`,
    [String.raw`$4\pi R$`, String.raw`$\dfrac{4\pi}{R^2}$`, String.raw`$0$`, String.raw`$4\pi$`],
    'D',
    [String.raw`在球面上 $x^2+y^2+z^2=R^2$，故 $\vec F=\frac1{R^3}(x,y,z)$。`, String.raw`单位外法向量为 $\frac1R(x,y,z)$，故 $\vec F\cdot\vec n=\frac{(x^2+y^2+z^2)}{R^4}=\frac1{R^2}$。`],
    [String.raw`球面面积为 $4\pi R^2$。`, String.raw`通量 $=\frac1{R^2}\cdot4\pi R^2=4\pi$。`, String.raw`结果与 $R$ 无关，这是点源场的通量特征。`],
    [String.raw`向量场在原点有奇性，不能对整个以原点为中心的球体直接套用散度为零的结论；对“球体挖去小球”用高斯公式可知任意以原点为中心的球面通量都是 $4\pi$。`, String.raw`在球面上直接计算可避免奇性问题。`],
  ), revision: 3 },
  proof(
    'q-tj-11-6-new-conservative-c112-a', 'tj-11-6', 'exam',
    String.raw`设 $u$ 在空间区域 $\Omega$ 上二阶偏导连续，$\vec F=\nabla u$。证明对 $\Omega$ 内任意分段光滑闭曲线 $L$，都有 $\displaystyle\oint_L\vec F\cdot d\vec r=0$。`,
    [String.raw`把 $\vec F\cdot d\vec r$ 写成 $du$。`, String.raw`闭曲线的起点与终点相同，势函数增量为零。`],
    [String.raw`$\vec F\cdot d\vec r=u_x\,dx+u_y\,dy+u_z\,dz=du$。`, String.raw`设 $L$ 的参数方程为 $\vec r(t)$，$a\le t\le b$，且 $\vec r(a)=\vec r(b)$。`, String.raw`则 $\oint_L\vec F\cdot d\vec r=\int_a^b\frac d{dt}u(\vec r(t))\,dt=u(\vec r(b))-u(\vec r(a))=0$。`],
    [String.raw`该结论说明保守场沿任何闭曲线的环量为零。`, String.raw`也可以由 $\operatorname{rot}(\nabla u)=0$ 再用斯托克斯公式，但要求适当的光滑性。`],
  ),
  solution(
    'q-tj-11-6-new-stokes-triangle-c112-a', 'tj-11-6', 'exam',
    String.raw`设 $L$ 为三角形区域 $\Sigma:x+y+z=1$（$x,y,z\ge0$）取上侧时的正向边界，$\vec F=(0,0,x)$。用斯托克斯公式计算 $\displaystyle\oint_L\vec F\cdot d\vec r$。`,
    [String.raw`先求 $\operatorname{rot}\vec F$。`, String.raw`三角形取法向 $(1,1,1)/\sqrt3$，面积投影到 $xOy$ 面为 $1/2$。`],
    [String.raw`$\operatorname{rot}\vec F=(R_y-Q_z,P_z-R_x,Q_x-P_y)=(0,-1,0)$。`, String.raw`$\Sigma$ 的单位法向量为 $\vec n=(1,1,1)/\sqrt3$，故 $\operatorname{rot}\vec F\cdot\vec n=-1/\sqrt3$。`, String.raw`三角形面积为 $\sqrt3/2$，所以 $\iint_\Sigma\operatorname{rot}\vec F\cdot\vec n\,dS=-\frac1{\sqrt3}\cdot\frac{\sqrt3}{2}=-\frac12$。`, String.raw`由斯托克斯公式，原环量 $=-1/2$。`],
    [String.raw`边界正向与法向必须按右手规则协调，本题给定的法向对应顶点 $(1,0,0)\to(0,1,0)\to(0,0,1)$ 的方向。`, String.raw`也可直接分段参数化验证结果。`],
  ),

  // 11-7 向量场
  b(
    'q-tj-11-7-i3-v2', 'tj-11-7', 'intermediate',
    String.raw`向量场 $\vec F=(yz,xz,xy)$ 是某个数量场的梯度，该数量场为________。`,
    String.raw`xyz+C`, String.raw`xyz+C`, [String.raw`u=xyz+C`, String.raw`xyz+C`, 'xyz', 'u=xyz'],
    [String.raw`寻找 $u$ 使 $u_x=yz,u_y=xz,u_z=xy$。`, String.raw`对 $u_x$ 关于 $x$ 积分。`],
    [String.raw`$u_x=yz$，故 $u=xyz+\phi(y,z)$。`, String.raw`由 $u_y=xz+\phi_y=xz$ 得 $\phi_y=0$；由 $u_z=xy+\phi_z=xy$ 得 $\phi_z=0$。`, String.raw`所以 $u=xyz+C$。`],
    [String.raw`势函数允许相差任意常数。`, String.raw`该场是无旋场，因为 $\vec F=\nabla(xyz)$，而 $\operatorname{rot}(\nabla u)=0$。`],
  ),
  b(
    'q-tj-11-7-i4-v2', 'tj-11-7', 'intermediate',
    String.raw`向量场 $\vec F=(y^2,z^2,x^2)$ 的散度为________。`,
    '0', String.raw`0`, [],
    [String.raw`使用 $\operatorname{div}\vec F=P_x+Q_y+R_z$。`, String.raw`注意每个分量分别对同名变量求导。`],
    [String.raw`$P=y^2$ 对 $x$ 求导为 $0$；$Q=z^2$ 对 $y$ 求导为 $0$；$R=x^2$ 对 $z$ 求导为 $0$。`, String.raw`故散度为 $0$。`],
    [String.raw`不能把 $P$ 对 $y$ 求导，散度定义要求对应分量变量求导。`, String.raw`散度为零表示无源，不代表向量场本身为零。`],
  ),
  c(
    'q-tj-11-7-a1-v2', 'tj-11-7', 'advanced',
    String.raw`设 $\vec F$ 在单连通区域 $\Omega$ 上一阶偏导连续，则“$\vec F$ 是保守场”的充要条件是`,
    [String.raw`$\operatorname{div}\vec F=0$`, String.raw`$\operatorname{rot}\vec F=0$`, String.raw`$\vec F$ 的每个分量均为常数`, String.raw`$\operatorname{div}\vec F=\operatorname{rot}\vec F$`],
    'B',
    [String.raw`保守场等价于存在势函数 $u$ 使 $\vec F=\nabla u$。`, String.raw`在单连通区域内，无旋是保守的充要条件。`],
    [String.raw`若 $\vec F=\nabla u$，则 $\operatorname{rot}\vec F=0$。`, String.raw`反之，在单连通区域且一阶偏导连续时，由无旋可构造势函数，故保守。`],
    [String.raw`单连通条件不可省略；在有洞区域内，无旋未必保守。`, String.raw`散度为零对应无源场，与保守性不同。`],
  ),
  proof(
    'q-tj-11-7-new-div-curl-c112-a', 'tj-11-7', 'exam',
    String.raw`设 $\vec F=(P,Q,R)$ 具有连续二阶偏导数。证明 $\operatorname{div}(\operatorname{rot}\vec F)=0$。`,
    [String.raw`写出旋度的三个分量。`, String.raw`再对旋度求散度，利用混合偏导相等消去各项。`],
    [String.raw`$\operatorname{rot}\vec F=(R_y-Q_z,P_z-R_x,Q_x-P_y)$。`, String.raw`$\operatorname{div}(\operatorname{rot}\vec F)=\partial_x(R_y-Q_z)+\partial_y(P_z-R_x)+\partial_z(Q_x-P_y)$。`, String.raw`$=R_{yx}-Q_{zx}+P_{zy}-R_{xy}+Q_{xz}-P_{yz}=0$。`],
    [String.raw`二阶混合偏导连续是交换求导次序的依据。`, String.raw`该恒等式说明任何旋度场都是无源的。`],
  ),
  solution(
    'q-tj-11-7-new-potential-c112-a', 'tj-11-7', 'exam',
    String.raw`求向量场 $\vec F=(e^x\cos y,-e^x\sin y,z)$ 的一个势函数 $u$，并计算 $\vec F$ 从 $(0,0,0)$ 到 $(1,0,1)$ 沿任意路径的曲线积分。`,
    [String.raw`在单连通空间 $\mathbb R^3$ 中验证旋度为零，再说明积分与路径无关。`, String.raw`对 $P$ 关于 $x$ 积分，再依次确定待定函数。`],
    [String.raw`各偏导连续，且 $P_y=-e^x\sin y=Q_x$，$P_z=0=R_x$，$Q_z=0=R_y$，故 $\operatorname{rot}\vec F=0$；$\mathbb R^3$ 单连通，所以 $\vec F$ 是保守场。`, String.raw`$u_x=e^x\cos y$，积分得 $u=e^x\cos y+\phi(y,z)$。`, String.raw`$u_y=-e^x\sin y+\phi_y=-e^x\sin y$，故 $\phi_y=0$；再由 $u_z=\phi_z=z$，得 $\phi=z^2/2$。`, String.raw`所以 $u=e^x\cos y+z^2/2$。`, String.raw`积分值为 $u(1,0,1)-u(0,0,0)=(e+1/2)-1=e-1/2$。`],
    [String.raw`势函数不唯一，可以相差任意常数，但不影响积分值。`, String.raw`由于场是保守场，结果只与起点、终点有关。`],
  ),
]
