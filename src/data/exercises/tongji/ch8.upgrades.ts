import type { Exercise } from '../types'
import { blank, choice, proof } from '../upgradeBuilders'

const s81: Exercise[] = [
  blank('q-tj-8-1-b2-v2', 'tj-8-1', 'basic', String.raw`设 $a$ 为实数，向量 $\boldsymbol a=(a,0,0)$ 的模为`,
    String.raw`|a|`, String.raw`|a|`, [String.raw`\lvert a\rvert`, String.raw`a的绝对值`, 'abs(a)', '|a|'],
    [String.raw`由模的定义 $|\boldsymbol a|=\sqrt{a^2+0^2+0^2}=\sqrt{a^2}$。`, String.raw`因为 $\sqrt{a^2}=|a|$，不能直接写成 $a$。`, String.raw`当 $a<0$ 时向量沿 $x$ 轴负向，模仍为正；当 $a=0$ 时模为零。`]),
  blank('q-tj-8-1-i3-v2', 'tj-8-1', 'intermediate', String.raw`设 $\boldsymbol a,\boldsymbol b$ 为非零向量。若 $\boldsymbol a\times\boldsymbol b=\boldsymbol0$，则两向量`,
    '平行', '平行', ['共线', '平行（共线）', 'parallel', 'collinear'],
    [String.raw`$|\boldsymbol a\times\boldsymbol b|=|\boldsymbol a||\boldsymbol b|\sin\theta$。`, String.raw`非零向量的模均为正，叉积为零当且仅当 $\sin\theta=0$，即 $\theta=0$ 或 $\pi$。`, String.raw`故两向量共线，包括同向与反向。`]),
  proof('q-tj-8-1-a1-v2', 'tj-8-1', 'advanced', String.raw`设 $\boldsymbol a,\boldsymbol b$ 为非零向量。证明 $|\boldsymbol a+\boldsymbol b|=|\boldsymbol a|+|\boldsymbol b|$ 当且仅当 $\boldsymbol a,\boldsymbol b$ 同向。`,
    [String.raw`两边平方，把模展开为数量积。`, String.raw`利用 $\boldsymbol a\cdot\boldsymbol b\le|\boldsymbol a||\boldsymbol b|$，并讨论等号条件。`],
    [String.raw`$|\boldsymbol a+\boldsymbol b|^2=|\boldsymbol a|^2+|\boldsymbol b|^2+2\boldsymbol a\cdot\boldsymbol b$，而 $(|\boldsymbol a|+|\boldsymbol b|)^2=|\boldsymbol a|^2+|\boldsymbol b|^2+2|\boldsymbol a||\boldsymbol b|$。`, String.raw`两边均非负，原等式等价于 $\boldsymbol a\cdot\boldsymbol b=|\boldsymbol a||\boldsymbol b|$。`, String.raw`设夹角为 $\theta$，则 $\cos\theta=1$，故 $\theta=0$，两向量同向；反之同向时等号显然成立。`],
    [String.raw`若允许零向量，等号也必然成立，但零向量没有方向，因此不能直接说“当且仅当同向”；题目排除零向量正是为此。`]),
  proof('q-tj-8-1-projection-c112-a', 'tj-8-1', 'advanced', String.raw`设 $\boldsymbol b\ne\boldsymbol0$。证明向量 $\boldsymbol a$ 在 $\boldsymbol b$ 上的投影向量为 $\operatorname{pr}_{\boldsymbol b}\boldsymbol a=\dfrac{\boldsymbol a\cdot\boldsymbol b}{|\boldsymbol b|^2}\boldsymbol b$。`,
    [String.raw`令 $\boldsymbol p=\operatorname{pr}_{\boldsymbol b}\boldsymbol a$，则 $\boldsymbol p\parallel\boldsymbol b$。`, String.raw`写 $\boldsymbol p=\lambda\boldsymbol b$，再利用 $\boldsymbol a-\boldsymbol p\perp\boldsymbol b$。`],
    [String.raw`设 $\boldsymbol p=\lambda\boldsymbol b$，则 $\boldsymbol a-\boldsymbol p=\boldsymbol a-\lambda\boldsymbol b$。`, String.raw`由投影定义，$\boldsymbol a-\boldsymbol p\perp\boldsymbol b$，故 $(\boldsymbol a-\lambda\boldsymbol b)\cdot\boldsymbol b=0$。`, String.raw`解得 $\lambda=\dfrac{\boldsymbol a\cdot\boldsymbol b}{|\boldsymbol b|^2}$。分母严格为正，$\lambda$ 唯一。`, String.raw`当 $\boldsymbol a\perp\boldsymbol b$ 时投影为零向量；当 $\boldsymbol a$ 与 $\boldsymbol b$ 同向时投影为 $\boldsymbol a$，均与公式一致。`],
    [String.raw`投影向量与 $\boldsymbol b$ 共线；数量投影则是 $\dfrac{\boldsymbol a\cdot\boldsymbol b}{|\boldsymbol b|}$，两者不可混淆。`]),
]

const s82: Exercise[] = [
  blank('q-tj-8-2-b2-v2', 'tj-8-2', 'intermediate', String.raw`设 $\boldsymbol a=(1,\lambda,2)$、$\boldsymbol b=(2,-1,1)$。若 $\boldsymbol a\perp\boldsymbol b$，则 $\lambda=$`,
    '4', '4', ['4'],
    [String.raw`垂直的充要条件是数量积为零：$\boldsymbol a\cdot\boldsymbol b=1\cdot2+\lambda\cdot(-1)+2\cdot1=4-\lambda$。`, String.raw`故 $4-\lambda=0$，得 $\lambda=4$。`, String.raw`此时 $\boldsymbol a=(1,4,2)$ 非零，满足垂直条件。`]),
  proof('q-tj-8-2-i3-v2', 'tj-8-2', 'advanced', String.raw`设 $\boldsymbol a\times\boldsymbol b=\boldsymbol c\ne\boldsymbol0$。证明 $\boldsymbol a$ 与 $\boldsymbol b$ 不平行，且 $\boldsymbol c$ 同时垂直于 $\boldsymbol a,\boldsymbol b$。`,
    [String.raw`用叉积的模说明夹角既不是 $0$ 也不是 $\pi$。`, String.raw`利用 $\boldsymbol a\cdot(\boldsymbol a\times\boldsymbol b)=\boldsymbol b\cdot(\boldsymbol a\times\boldsymbol b)=0$。`],
    [String.raw`设夹角为 $\theta$。由 $0\ne|\boldsymbol c|=|\boldsymbol a||\boldsymbol b|\sin\theta$ 可知 $\boldsymbol a,\boldsymbol b$ 均非零且 $\sin\theta\ne0$。`, String.raw`故 $\theta\ne0,\pi$，两向量不平行。`, String.raw`由叉积的定义，$\boldsymbol c$ 垂直于 $\boldsymbol a,\boldsymbol b$ 张成的平面，所以 $\boldsymbol a\cdot\boldsymbol c=\boldsymbol b\cdot\boldsymbol c=0$。`],
    [String.raw`叉积非零排除了零向量与平行情形；若 $\boldsymbol c=\boldsymbol0$，则不能据此反推 $\boldsymbol a,\boldsymbol b$ 不平行。`]),
  proof('q-tj-8-2-a1-v2', 'tj-8-2', 'exam', String.raw`证明三个向量 $\boldsymbol a,\boldsymbol b,\boldsymbol c$ 共面的充要条件是 $(\boldsymbol a\times\boldsymbol b)\cdot\boldsymbol c=0$。`,
    [String.raw`必要性：若共面，取平面法向量，说明叉积与 $\boldsymbol c$ 垂直。`, String.raw`充分性：用混合积的绝对值表示平行六面体体积。`],
    [String.raw`若三向量共面，则 $\boldsymbol c$ 可分解为沿 $\boldsymbol a,\boldsymbol b$ 的分量（退化情形另行显然成立）。叉积 $\boldsymbol a\times\boldsymbol b$ 垂直于 $\boldsymbol a,\boldsymbol b$ 所在平面，故也垂直于 $\boldsymbol c$，混合积为零。`, String.raw`反之，若混合积为零，则以三向量为棱的平行六面体体积 $|(\boldsymbol a\times\boldsymbol b)\cdot\boldsymbol c|$ 为零，三向量必共面。`, String.raw`若 $\boldsymbol a\times\boldsymbol b=\boldsymbol0$，则 $\boldsymbol a,\boldsymbol b$ 共线，任取 $\boldsymbol c$ 都与它们共面，混合积也为零。`],
    [String.raw`该结论对零向量同样成立；共面指三个向量平移至同一起点后位于同一平面，不要求它们线性无关。`]),
  proof('q-tj-8-2-jacobi-c112-a', 'tj-8-2', 'advanced', String.raw`证明向量恒等式 $(\boldsymbol a\times\boldsymbol b)\times\boldsymbol c=\boldsymbol b(\boldsymbol a\cdot\boldsymbol c)-\boldsymbol a(\boldsymbol b\cdot\boldsymbol c)$。`,
    [String.raw`验证等式两边关于 $\boldsymbol b$ 都是线性的。`, String.raw`分别取 $\boldsymbol b$ 为三个坐标单位向量，用叉积坐标公式计算。`],
    [String.raw`两边关于 $\boldsymbol b$ 都线性，所以只需对 $\boldsymbol b=\boldsymbol e_1,\boldsymbol e_2,\boldsymbol e_3$ 验证。写 $\boldsymbol a=(a_1,a_2,a_3)$、$\boldsymbol c=(c_1,c_2,c_3)$。`, String.raw`若 $\boldsymbol b=\boldsymbol e_1$，则 $\boldsymbol a\times\boldsymbol e_1=(0,a_3,-a_2)$，再叉乘 $\boldsymbol c$ 得 $(a_3c_3+a_2c_2,-a_2c_1,-a_3c_1)$；右边为 $\boldsymbol e_1(a\cdot\boldsymbol c)-\boldsymbol a c_1=(a_2c_2+a_3c_3,-a_2c_1,-a_3c_1)$，两式相同。`, String.raw`若 $\boldsymbol b=\boldsymbol e_2$，则 $\boldsymbol a\times\boldsymbol e_2=(-a_3,0,a_1)$，再叉乘 $\boldsymbol c$ 得 $(-a_1c_2,a_1c_1+a_3c_3,-a_3c_2)$；右边为 $\boldsymbol e_2(a\cdot\boldsymbol c)-\boldsymbol a c_2=(-a_1c_2,a_1c_1+a_3c_3,-a_3c_2)$，两式相同。`, String.raw`若 $\boldsymbol b=\boldsymbol e_3$，则 $\boldsymbol a\times\boldsymbol e_3=(a_2,-a_1,0)$，再叉乘 $\boldsymbol c$ 得 $(-a_1c_3,-a_2c_3,a_1c_1+a_2c_2)$；右边为 $\boldsymbol e_3(a\cdot\boldsymbol c)-\boldsymbol a c_3=(-a_1c_3,-a_2c_3,a_1c_1+a_2c_2)$，两式相同。`, String.raw`三个基向量均已验证，由关于 $\boldsymbol b$ 的线性即得一般情形。`],
    [String.raw`恒等式右边是 $\boldsymbol b$ 与 $\boldsymbol a$ 的线性组合，这也说明结果垂直于 $\boldsymbol a\times\boldsymbol b$。`]),
]

const s83: Exercise[] = [
  blank('q-tj-8-3-b2-v2', 'tj-8-3', 'intermediate', String.raw`过点 $(1,2,3)$ 且法向量为 $(2,-1,2)$ 的平面方程为`,
    String.raw`2x-y+2z=6`, String.raw`2x-y+2z=6`, [String.raw`2x-y+2z-6=0`, String.raw`2x+2z-y=6`, String.raw`-2x+y-2z=-6`],
    [String.raw`点法式为 $2(x-1)-(y-2)+2(z-3)=0$。`, String.raw`展开并合并常数：$2x-y+2z-6=0$，即 $2x-y+2z=6$。`, String.raw`代回点 $(1,2,3)$ 得 $2-2+6=6$，验证通过；法向量也可同除非零常数，但点法式直接展开最简便。`]),
  choice('q-tj-8-3-i3-v2', 'tj-8-3', 'intermediate', String.raw`平面 $\Pi_1:x+y+z=1$ 与 $\Pi_2:2x+2y+2z=3$ 的位置关系是`,
    [String.raw`重合`, String.raw`平行但不重合`, String.raw`垂直`, String.raw`相交成一条直线`], 'B',
    [String.raw`两法向量 $(1,1,1)$ 与 $(2,2,2)$ 平行，所以平面平行或重合。`, String.raw`$\Pi_2$ 化为 $x+y+z=\dfrac32$，常数项与 $\Pi_1$ 不同。`, String.raw`故两平面无公共点，平行但不重合。`]),
  proof('q-tj-8-3-a1-v2', 'tj-8-3', 'advanced', String.raw`设 $abc\ne0$。证明过 $(a,0,0),(0,b,0),(0,0,c)$ 三点的平面方程为 $\dfrac xa+\dfrac yb+\dfrac zc=1$。`,
    [String.raw`先验证三点都满足方程。`, String.raw`由不共线证明三点确定唯一平面，从而该方程就是所求平面。`],
    [String.raw`三点代入分别得 $1,1,1$，均满足方程。`, String.raw`设平面为 $Ax+By+Cz=D$。代入三点得 $Aa=Bb=Cc=D$。`, String.raw`若 $D=0$，由 $abc\ne0$ 得 $A=B=C=0$，不是合法平面，故 $D\ne0$。`, String.raw`于是 $A=D/a,B=D/b,C=D/c$，除以 $D$ 即得截距式。`],
    [String.raw`截距式只适用于三个坐标轴截距均非零的平面；若某截距为零，应改用一般式。`]),
  proof('q-tj-8-3-distance-c112-a', 'tj-8-3', 'exam', String.raw`设平面 $\Pi:Ax+By+Cz+D=0$，其中 $A^2+B^2+C^2\ne0$。证明点 $P(x_0,y_0,z_0)$ 到 $\Pi$ 的距离为 $d=\dfrac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}$。`,
    [String.raw`取 $\boldsymbol n=(A,B,C)$，过 $P$ 作 $\Pi$ 的垂线，设垂足为 $Q$。`, String.raw`利用 $\overrightarrow{PQ}=\lambda\boldsymbol n$，并比较 $Q$ 的平面方程。`],
    [String.raw`设 $Q=P+\lambda\boldsymbol n$，则 $Q$ 的坐标为 $(x_0+\lambda A,y_0+\lambda B,z_0+\lambda C)$。`, String.raw`因 $Q\in\Pi$，有 $Ax_0+By_0+Cz_0+D+\lambda(A^2+B^2+C^2)=0$。`, String.raw`故 $\lambda=-\dfrac{Ax_0+By_0+Cz_0+D}{A^2+B^2+C^2}$。`, String.raw`$PQ=|\lambda||\boldsymbol n|$，代入即得距离公式。`],
    [String.raw`法向量模长非零保证垂线方向与 $\lambda$ 唯一；分子取绝对值是因为距离非负。`]),
]

const s84: Exercise[] = [
  blank('q-tj-8-4-b2-v2', 'tj-8-4', 'intermediate', String.raw`过原点且方向向量为 $(0,a,0)$（$a\ne0$）的直线是`,
    'y', String.raw`y\text{ 轴}`, ['y', 'y-axis'],
    [String.raw`方向向量非零，且只有 $y$ 分量，因此直线沿 $y$ 轴方向。`, String.raw`又直线过原点，故它就是 $y$ 轴，即 $x=z=0$。`, String.raw`若 $a=0$，方向向量为零，不能确定直线；题设 $a\ne0$ 排除了这一退化情形。`]),
  choice('q-tj-8-4-i3-v2', 'tj-8-4', 'advanced', String.raw`过点 $(1,0,2)$、方向向量为 $(0,3,4)$ 的直线方程应写成`,
    [String.raw`$\dfrac{x-1}{0}=\dfrac y3=\dfrac{z-2}{4}$`, String.raw`$x=1,\ \dfrac y3=\dfrac{z-2}{4}$`, String.raw`$\dfrac{x-1}{3}=\dfrac y0=\dfrac{z-2}{4}$`, String.raw`$x=1,\ y=0,\ z=2$`], 'B',
    [String.raw`方向向量的 $x$ 分量为零，故 $x$ 恒为 $1$，不能写成分母为零的对称式。`, String.raw`其余两个分量非零，可写 $\dfrac y3=\dfrac{z-2}{4}$。`, String.raw`所以直线为 $x=1,\ \dfrac y3=\dfrac{z-2}{4}$。`]),
  choice('q-tj-8-4-a1-v2', 'tj-8-4', 'advanced', String.raw`方程组 $\begin{cases}x+y+z=1,\\2x+2y+2z=3\end{cases}$ 表示`,
    [String.raw`一条直线`, String.raw`一个平面`, String.raw`空集`, String.raw`一个点`], 'C',
    [String.raw`第二式除以 $2$ 得 $x+y+z=\dfrac32$，与第一式 $x+y+z=1$ 矛盾。`, String.raw`不存在同时满足两式的点，所以解集为空。`, String.raw`两平面的法向量平行，但方程不成比例，因此不是同平面，也没有交线。`]),
  { ...proof('q-tj-8-4-line-general-c112-a', 'tj-8-4', 'advanced', String.raw`设直线 $L$ 过点 $P_0(x_0,y_0,z_0)$，方向向量为 $\boldsymbol s=(m,n,p)\ne\boldsymbol0$。证明 $L$ 可表示为两个不平行的平面的交线。`,
    [String.raw`从对称式分别取两个独立等式。`, String.raw`若 $m\ne0$，所得两平面公式即使 $n$ 或 $p$ 为零仍成立；若 $m=0$，用坐标等于常数代替对应分母。`, String.raw`验证两平面法向量不平行，并证明其交线方向就是 $\boldsymbol s$。`],
    [String.raw`若 $m\ne0$，取 $\dfrac{x-x_0}{m}=\dfrac{y-y_0}{n}$ 与 $\dfrac{x-x_0}{m}=\dfrac{z-z_0}{p}$，即 $n(x-x_0)-m(y-y_0)=0$ 与 $p(x-x_0)-m(z-z_0)=0$；当 $n=0$ 或 $p=0$ 时，相应等式直接化为 $y=y_0$ 或 $z=z_0$。`, String.raw`两法向量为 $(n,-m,0)$ 与 $(p,0,-m)$，因 $m\ne0$ 它们不平行。`, String.raw`交线过 $P_0$，方向向量为两法向量的叉积 $(m^2,mn,mp)=m(m,n,p)$，故方向正是 $\boldsymbol s$。`, String.raw`若 $m=0$，则 $(n,p)\ne(0,0)$。当 $n\ne0$ 时，取 $x=x_0$ 与 $p(y-y_0)-n(z-z_0)=0$，其法向量叉积为 $(0,n,p)$；当 $n=0$ 时必有 $p\ne0$，取 $x=x_0$ 与 $y=y_0$，两法向量 $(1,0,0)$ 与 $(0,1,0)$ 的叉积为 $(0,0,1)$，与 $\boldsymbol s=(0,0,p)$ 同向。`],
    [String.raw`一般式中两个平面必须不平行，否则交线可能为空或重合；用 $P_0$ 与 $\boldsymbol s$ 构造可保证直线非退化。`]), erratum: String.raw`【C.1.3 勘误】原解答在 $m=0,n=0$ 时取 $x=x_0$ 与 $z=z_0$，两平面交线方向为 $(0,1,0)$，与 $\boldsymbol s=(0,0,p)$ 不符；已改为取 $x=x_0$ 与 $y=y_0$，交线方向为 $(0,0,1)$。` },
]

const s85: Exercise[] = [
  choice('q-tj-8-5-b2-v2', 'tj-8-5', 'intermediate', String.raw`方程 $x^2+y^2+z^2-4x+6y-2z+12=0$ 表示球面。求其球心与半径。`,
    [String.raw`$(2,-3,1),\ \sqrt{14}$`, String.raw`$(2,-3,1),\ \sqrt2$`, String.raw`$(2,3,-1),\ \sqrt2$`, String.raw`$(2,-3,1),\ 2$`], 'B',
    [String.raw`配方得 $(x-2)^2+(y+3)^2+(z-1)^2=4+9+1-12=2$。`, String.raw`与球面标准方程比较，球心为 $(2,-3,1)$，半径为 $\sqrt2$。`, String.raw`配方后右端必须为正；若右端为零只表示一个点，若为负则无实轨迹。本题右端为 $2>0$，确为球面。`]),
  choice('q-tj-8-5-i3-v2', 'tj-8-5', 'advanced', String.raw`过原点及 $(2,0,0),(0,2,0),(0,0,2)$ 四点的球面方程为`,
    [String.raw`$(x-1)^2+(y-1)^2+(z-1)^2=3$`, String.raw`$(x-1)^2+(y-1)^2+(z-1)^2=1$`, String.raw`$x^2+y^2+z^2=2$`, String.raw`$(x-2)^2+(y-2)^2+(z-2)^2=3$`], 'A',
    [String.raw`设球心为 $(a,b,c)$。由原点到三个坐标轴上点等距，得 $a^2+b^2+c^2=(a-2)^2+b^2+c^2=a^2+(b-2)^2+c^2=a^2+b^2+(c-2)^2$。`, String.raw`分别化简得 $a=b=c=1$。`, String.raw`半径平方为球心到原点的距离平方 $1+1+1=3$，故球心 $(1,1,1)$、半径 $\sqrt3$，选 A。`]),
  choice('q-tj-8-5-a1-v2', 'tj-8-5', 'basic', String.raw`设 $a,b,c$ 为非零实数。方程 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}+\dfrac{z^2}{c^2}=1$ 表示的曲面是`,
    [String.raw`恒为球面`, String.raw`椭球面；当 $|a|=|b|=|c|$ 时退化为球面`, String.raw`圆锥面`, String.raw`单叶双曲面`], 'B',
    [String.raw`三个平方项系数均为正，右端为 $1$，是标准椭球面方程。`, String.raw`当 $|a|=|b|=|c|$ 时三系数相等，可写成 $x^2+y^2+z^2=a^2$，此时为球面。`, String.raw`其余情形为三轴半径不等的椭球面，不是圆锥面或双曲面。`]),
  { ...proof('q-tj-8-5-rotation-c112-a', 'tj-8-5', 'advanced', String.raw`$xoz$ 坐标面上的抛物线 $z=x^2$ 绕 $y$ 轴旋转一周，证明所得旋转曲面方程为 $y=x^2+z^2$。`,
    [String.raw`设母线上一点为 $(x_0,0,x_0^2)$。`, String.raw`旋转后该点到 $y$ 轴的距离平方为 $x^2+z^2$，高度不变。`],
    [String.raw`母线上任一点可写为 $(x_0,0,x_0^2)$，其纵坐标为 $y_0=x_0^2$。`, String.raw`绕 $y$ 轴旋转后，高度仍为 $y_0$，到 $y$ 轴的距离 $\sqrt{x^2+z^2}$ 保持为 $|x_0|$。`, String.raw`故 $x^2+z^2=x_0^2=y_0=y$，即 $y=x^2+z^2$。`, String.raw`反之，任取满足 $y=x^2+z^2$ 的点，令 $x_0=\sqrt{x^2+z^2}$，取适当旋转角即可由母线上的 $(x_0,0,x_0^2)$ 得到，故无额外点。`],
    [String.raw`绕 $y$ 轴旋转时，$x^2$ 应替换为 $x^2+z^2$，而 $y$ 保持不变；这是旋转抛物面，不是圆柱面。`]), hidden: true, supersededBy: 'q-tj-8-5-rotation-c112-a-v3', erratum: String.raw`【C.1.3 勘误】$xoz$ 坐标面不含 $y$ 轴，其上曲线 $z=x^2$ 的点纵坐标恒为 $0$，绕 $y$ 轴旋转后轨迹退化在平面 $y=0$ 内，并不生成旋转曲面；且 $(x_0,0,x_0^2)$ 的纵坐标应为 $0$，不是 $x_0^2$。已将母线改为 $xoy$ 面上的 $y=x^2$（结论 $y=x^2+z^2$ 不变）。` },
  { ...proof('q-tj-8-5-rotation-c112-a-v3', 'tj-8-5', 'advanced', String.raw`$xoy$ 坐标面上的抛物线 $y=x^2$ 绕 $y$ 轴旋转一周，证明所得旋转曲面方程为 $y=x^2+z^2$。`,
    [String.raw`设母线上一点为 $(x_0,x_0^2,0)$。`, String.raw`旋转后该点到 $y$ 轴的距离平方为 $x^2+z^2$，纵坐标 $y$ 保持不变。`],
    [String.raw`母线上任一点可写为 $(x_0,x_0^2,0)$，其纵坐标为 $y_0=x_0^2$。`, String.raw`绕 $y$ 轴旋转后，纵坐标仍为 $y_0$，到 $y$ 轴的距离 $\sqrt{x^2+z^2}$ 保持为 $|x_0|$。`, String.raw`故 $y=y_0=x_0^2=x^2+z^2$，即 $y=x^2+z^2$。`, String.raw`反之，任取满足 $y=x^2+z^2$ 的点，令 $x_0=\sqrt{x^2+z^2}$，取适当旋转角即可由母线上的 $(x_0,x_0^2,0)$ 得到，故无额外点。`],
    [String.raw`绕 $y$ 轴旋转时，$x^2$ 应替换为 $x^2+z^2$，而 $y$ 保持不变；这是旋转抛物面，不是圆柱面。`]), revision: 3 },
]

const s86: Exercise[] = [
  choice('q-tj-8-6-b1-v2', 'tj-8-6', 'intermediate', String.raw`空间曲线 $\begin{cases}x^2+y^2=1,\\z=x+1\end{cases}$ 在 $xoy$ 坐标面上的投影方程为`,
    [String.raw`$x^2+y^2=1$`, String.raw`$z=x+1$`, String.raw`$x^2+z^2=1$`, String.raw`$x^2+y^2+z^2=1$`], 'A',
    [String.raw`投影到 $xoy$ 面只需消去 $z$。`, String.raw`第一式已经只含 $x,y$，故投影柱面为 $x^2+y^2=1$。`, String.raw`第二式只确定曲线上每点的高度，不改变水平投影；投影是 $xoy$ 面上的单位圆。`]),
  blank('q-tj-8-6-i3-v2', 'tj-8-6', 'advanced', String.raw`螺旋线 $x=\cos t,\ y=\sin t,\ z=t$ 在 $t=\dfrac\pi2$ 处的切向量为`,
    String.raw`(-1,0,1)`, String.raw`(-1,0,1)`, ['(-1,0,1)', '(-1，0，1)'],
    [String.raw`切向量为 $(x\,'(t),y\,'(t),z\,'(t))=(-\sin t,\cos t,1)$。`, String.raw`代入 $t=\pi/2$ 得 $(-1,0,1)$。`, String.raw`对应点为 $(0,1,\pi/2)$；任何非零数乘该向量也表示同一方向。`]),
  proof('q-tj-8-6-a1-v2', 'tj-8-6', 'exam', String.raw`求空间曲线 $\begin{cases}x^2+y^2+z^2=1,\\z=\dfrac12\end{cases}$ 在 $xoy$ 面上的投影，并说明其形状。`,
    [String.raw`把 $z=1/2$ 代入球面方程。`, String.raw`投影保留 $x,y$ 满足的关系，并令 $z=0$。`],
    [String.raw`代入得 $x^2+y^2+\dfrac14=1$，即 $x^2+y^2=\dfrac34$。`, String.raw`投影到 $xoy$ 面后，$z$ 不再保留，故投影曲线为 $x^2+y^2=\dfrac34,\ z=0$。`, String.raw`这是圆心在原点、半径为 $\dfrac{\sqrt3}{2}$ 的圆。`, String.raw`原曲线本身是球面上高度为 $1/2$ 的截线圆，其水平投影半径由 $\sqrt{1-(1/2)^2}$ 同样得到。`],
    [String.raw`投影不是整个单位圆，因为球面上的高度条件把水平半径缩小为 $\sqrt3/2$。`]),
  proof('q-tj-8-6-spherical-param-c112-a', 'tj-8-6', 'advanced', String.raw`设 $\rho\ge0$，$0\le\varphi\le\pi$，$\theta\in\mathbb R$。证明参数方程 $x=\rho\sin\varphi\cos\theta,\ y=\rho\sin\varphi\sin\theta,\ z=\rho\cos\varphi$ 满足 $x^2+y^2+z^2=\rho^2$，并说明 $\rho=0$ 时的情形。`,
    [String.raw`计算三式平方和，利用 $\sin^2\varphi+\cos^2\varphi=1$。`, String.raw`分别检验 $\rho=0$ 与 $\rho>0$。`],
    [String.raw`$x^2+y^2=\rho^2\sin^2\varphi(\cos^2\theta+\sin^2\theta)=\rho^2\sin^2\varphi$。`, String.raw`再加 $z^2=\rho^2\cos^2\varphi$，得 $x^2+y^2+z^2=\rho^2$。`, String.raw`当 $\rho=0$ 时三坐标恒为零，参数方程只表示原点，符合半径 $0$ 的球面。`, String.raw`当 $\rho>0$ 时，$\varphi$ 控制极角，$\theta$ 控制经度，参数覆盖整个球面；两极处经度参数不唯一，但球面上的点并不因此重复计算面积或长度。`],
    [String.raw`参数在极点 $\varphi=0,\pi$ 处不唯一，这是球坐标的固有退化；代数恒等式本身不受影响。`]),
]

export const upgrades: Exercise[] = [...s81, ...s82, ...s83, ...s84, ...s85, ...s86]
