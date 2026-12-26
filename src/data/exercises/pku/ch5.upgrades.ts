import type { Exercise } from '../types'
import { blank, choice, proof, solution } from '../upgradeBuilders'

export const upgrades: Exercise[] = [
  // 5-1：向量的概念、数量积与向量积
  blank(
    'q-pk-5-1-b2-v2', 'pk-5-1', 'basic',
    String.raw`设向量 $\boldsymbol a=(3,-4,12)$。求 $|\boldsymbol a|$，并写出与 $\boldsymbol a$ 同向的单位向量。`,
    String.raw`13, (3/13,-4/13,12/13)`, String.raw`13,\quad \left(\dfrac3{13},-\dfrac4{13},\dfrac{12}{13}\right)`,
    [String.raw`13,(3/13,-4/13,12/13)`, String.raw`13，(3/13,-4/13,12/13)`],
    [
      String.raw`模为各分量平方和的算术根：$|\boldsymbol a|=\sqrt{3^2+(-4)^2+12^2}=\sqrt{169}=13$。`,
      String.raw`同向单位向量为 $\boldsymbol a/|\boldsymbol a|$，故结果是 $\left(\dfrac3{13},-\dfrac4{13},\dfrac{12}{13}\right)$。`,
      String.raw`关键方法：先求模，再以模除每个分量；反向单位向量才是其相反数。`,
      String.raw`易错点：$(-4)^2=16$，不能把负号遗漏；单位向量保留方向，不能把各分量取绝对值。`,
    ],
  ),
  proof(
    'q-pk-5-1-a1-v2', 'pk-5-1', 'advanced',
    String.raw`设 $\boldsymbol a,\boldsymbol b$ 为非零向量。证明 $\boldsymbol a\parallel\boldsymbol b$ 当且仅当 $\boldsymbol a\times\boldsymbol b=\boldsymbol0$。进一步说明：若允许零向量，为什么不能直接套用上述夹角判据，必须单独约定零向量的平行性。`,
    [
      String.raw`设夹角为 $\theta$，利用 $|\boldsymbol a\times\boldsymbol b|=|\boldsymbol a||\boldsymbol b|\sin\theta$。`,
      String.raw`分别证明必要性与充分性，注意夹角范围为 $[0,\pi]$。`,
      String.raw`对零向量的退化情形单独检验。`,
    ],
    [
      String.raw`必要性：若 $\boldsymbol a\parallel\boldsymbol b$，则 $\theta=0$ 或 $\pi$，所以 $|\boldsymbol a\times\boldsymbol b|=|\boldsymbol a||\boldsymbol b|\sin\theta=0$。向量积的模为零意味着向量积为零向量。`,
      String.raw`充分性：若 $\boldsymbol a\times\boldsymbol b=\boldsymbol0$，则 $0=|\boldsymbol a||\boldsymbol b|\sin\theta$。非零条件保证前两个因子均正，故 $\sin\theta=0$。在 $[0,\pi]$ 上这等价于 $\theta=0$ 或 $\pi$，即两向量平行（含反向）。`,
      String.raw`若删去非零条件，取 $\boldsymbol a=\boldsymbol0$、$\boldsymbol b=(1,0,0)$，虽有 $\boldsymbol a\times\boldsymbol b=\boldsymbol0$，但零向量与 $\boldsymbol b$ 的夹角没有通常定义，不能继续使用 $\sin\theta$ 论证。不同教材对零向量平行性可能采用退化约定，因此定理保留非零条件可消除歧义。`,
      String.raw`这一判据与数量积判据不同：垂直对应 $\boldsymbol a\cdot\boldsymbol b=0$，平行对应 $\boldsymbol a\times\boldsymbol b=\boldsymbol0$。`,
    ],
    [
      String.raw`关键方法：用向量积的模把代数条件转化为夹角的三角条件。`,
      String.raw`易错点：叉积为零是零向量，不是标量 $0$ 的书写问题；非零条件同时排除两向量中的零向量。`,
    ],
  ),
  solution(
    'q-pk-c112-5-1-a', 'pk-5-1', 'intermediate',
    String.raw`设非零向量 $\boldsymbol a,\boldsymbol b$ 满足 $|\boldsymbol a|=2$、$|\boldsymbol b|=3$、$|\boldsymbol a+\boldsymbol b|=\sqrt{19}$。求 $\boldsymbol a\cdot\boldsymbol b$、$\boldsymbol a\times\boldsymbol b$ 的模及两向量的夹角。`,
    [
      String.raw`对 $|\boldsymbol a+\boldsymbol b|$ 平方，利用数量积展开。`,
      String.raw`由 $\cos\theta=(\boldsymbol a\cdot\boldsymbol b)/(|\boldsymbol a||\boldsymbol b|)$ 求夹角。`,
      String.raw`用 $|\boldsymbol a\times\boldsymbol b|^2=|\boldsymbol a|^2|\boldsymbol b|^2-(\boldsymbol a\cdot\boldsymbol b)^2$。`,
    ],
    [
      String.raw`$|\boldsymbol a+\boldsymbol b|^2=|\boldsymbol a|^2+|\boldsymbol b|^2+2\boldsymbol a\cdot\boldsymbol b$，故 $19=4+9+2\boldsymbol a\cdot\boldsymbol b$，得 $\boldsymbol a\cdot\boldsymbol b=3$。`,
      String.raw`$\cos\theta=\dfrac3{2\cdot3}=\dfrac12$，所以 $\theta=\dfrac\pi3$。`,
      String.raw`$|\boldsymbol a\times\boldsymbol b|^2=2^2\cdot3^2-3^2=27$，故 $|\boldsymbol a\times\boldsymbol b|=3\sqrt3$。也可由 $2\cdot3\cdot\sin(\pi/3)$ 得到同一结果。`,
      String.raw`叉积的具体方向还需知道 $\boldsymbol a,\boldsymbol b$ 在空间中的取向，题设只能确定其模。`,
    ],
    [
      String.raw`关键方法：和向量模长给出数量积，再由数量积确定夹角与向量积模长。`,
      String.raw`易错点：不能把 $\sqrt{19}$ 直接当作 $|\boldsymbol a|+|\boldsymbol b|$；数量积为 $3$ 而不是 $6$。`,
    ],
  ),
  choice(
    'q-pk-c112-5-1-b', 'pk-5-1', 'exam',
    String.raw`设 $\boldsymbol a,\boldsymbol b,\boldsymbol c$ 为任意向量，$k$ 为任意实数。下列恒等式或命题中正确的是`,
    [
      String.raw`$(\boldsymbol a+\boldsymbol b)\times(\boldsymbol a-\boldsymbol b)=-2\boldsymbol a\times\boldsymbol b$`,
      String.raw`$(\boldsymbol a\times\boldsymbol b)\times\boldsymbol c=\boldsymbol a\times(\boldsymbol b\times\boldsymbol c)$ 对一切向量成立`,
      String.raw`若 $\boldsymbol a\cdot(\boldsymbol b\times\boldsymbol c)=0$，则 $\boldsymbol a,\boldsymbol b,\boldsymbol c$ 必两两垂直`,
      String.raw`若 $\boldsymbol a\perp\boldsymbol b$，则 $(\boldsymbol a+\boldsymbol b)\times\boldsymbol a=\boldsymbol0$`,
    ],
    'A',
    [
      String.raw`A：展开得 $\boldsymbol a\times\boldsymbol a-\boldsymbol a\times\boldsymbol b+\boldsymbol b\times\boldsymbol a-\boldsymbol b\times\boldsymbol b=-2\boldsymbol a\times\boldsymbol b$，恒等式成立。`,
      String.raw`B：取 $\boldsymbol a=\boldsymbol e_1,\boldsymbol b=\boldsymbol e_2,\boldsymbol c=\boldsymbol e_1$，则 $(\boldsymbol a\times\boldsymbol b)\times\boldsymbol c=\boldsymbol e_3\times\boldsymbol e_1=\boldsymbol e_2$，而 $\boldsymbol a\times(\boldsymbol b\times\boldsymbol c)=\boldsymbol e_1\times(\boldsymbol e_2\times\boldsymbol e_1)=\boldsymbol e_1\times\boldsymbol e_3=-\boldsymbol e_2$，不相等。`,
      String.raw`例如 $\boldsymbol a=(1,1,0),\boldsymbol b=(1,0,0),\boldsymbol c=(0,1,0)$，三向量共面，混合积为零，但 $\boldsymbol a$ 与 $\boldsymbol b,\boldsymbol c$ 均不垂直；共面并不蕴含两两垂直。`,
      String.raw`D：若 $\boldsymbol a\perp\boldsymbol b$，则 $(\boldsymbol a+\boldsymbol b)\times\boldsymbol a=\boldsymbol b\times\boldsymbol a=-\boldsymbol a\times\boldsymbol b$，一般非零。例如 $\boldsymbol a=\boldsymbol e_1,\boldsymbol b=\boldsymbol e_2$ 时结果为 $-\boldsymbol e_3$。`,
      String.raw`综上只有 A 恒成立。关键方法是利用分配律与反交换律展开，并用坐标基向量检验不能直接套用的三重积；易错点是叉积不满足结合律。`,
    ],
  ),

  // 5-2：空间直角坐标系、距离与方向角
  choice(
    'q-pk-5-2-b2-v2', 'pk-5-2', 'basic',
    String.raw`已知非零向量 $\boldsymbol v$ 的方向角为 $\alpha=\beta=\gamma=\dfrac\pi3$。下列结论正确的是`,
    [
      String.raw`不存在，因为三个方向余弦的平方和为 $3/4\ne1$`,
      String.raw`存在，一个同向单位向量为 $(1/2,1/2,1/2)$`,
      String.raw`存在，一个同向单位向量为 $(1/\sqrt3,1/\sqrt3,1/\sqrt3)$`,
      String.raw`存在，因为三个方向角都小于 $\pi/2$`,
    ],
    'A',
    [
      String.raw`非零向量的三个方向角必须满足 $\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1$。`,
      String.raw`当 $\alpha=\beta=\gamma=\pi/3$ 时，$\cos\alpha=\cos\beta=\cos\gamma=1/2$，故左边为 $3/4\ne1$，矛盾，选 A。`,
      String.raw`关键方法：方向角的基本关系是三个方向余弦的平方和为 $1$；易错点：三个角都小于 $\pi/2$ 并不能保证方向角合法，$(1/2,1/2,1/2)$ 的模为 $\sqrt3/2$，不是单位向量。`,
    ],
  ),
  proof(
    'q-pk-5-2-a1-v2', 'pk-5-2', 'advanced',
    String.raw`设非零向量 $\boldsymbol a$ 与三个坐标轴正方向的夹角分别为锐角 $\alpha,\beta,\gamma$。证明 $\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1$，并证明若 $\cos\alpha:\cos\beta:\cos\gamma=1:2:2$，则 $\cos\alpha=1/3$。`,
    [
      String.raw`用方向余弦定义写出 $\cos\alpha=a_x/|\boldsymbol a|$ 等。`,
      String.raw`代入并利用分量平方和等于模的平方。`,
      String.raw`设公共比值 $t$，由方向余弦平方和求 $t^2$，再用三个角均为锐角确定符号。`,
    ],
    [
      String.raw`记 $\boldsymbol a=(a_x,a_y,a_z)$，则 $\cos\alpha=a_x/|\boldsymbol a|$、$\cos\beta=a_y/|\boldsymbol a|$、$\cos\gamma=a_z/|\boldsymbol a|$。`,
      String.raw`所以 $\cos^2\alpha+\cos^2\beta+\cos^2\gamma=(a_x^2+a_y^2+a_z^2)/|\boldsymbol a|^2=1$。`,
      String.raw`设 $\cos\alpha=t,\cos\beta=2t,\cos\gamma=2t$，则 $t^2+4t^2+4t^2=1$，即 $t^2=1/9$。`,
      String.raw`三个角均为锐角，所以 $t,2t$ 均为正，故 $t=1/3$。于是 $\cos\alpha=1/3,\cos\beta=\cos\gamma=2/3$。取 $\boldsymbol a=(1,2,2)$ 即可实现，其模为 $3$。`,
    ],
    [
      String.raw`关键方法：方向余弦是单位向量的坐标，三个数必须满足球面方程。`,
      String.raw`易错点：比值为正只说明对应余弦同号；必须利用三个锐角条件排除全负解。`,
    ],
  ),
  solution(
    'q-pk-c112-5-2-a', 'pk-5-2', 'intermediate',
    String.raw`在 $z$ 轴上求一点，使它到点 $A(1,2,0)$ 与 $B(-1,1,3)$ 的距离相等，并求该点到原点的距离。`,
    [
      String.raw`设所求点为 $P(0,0,z)$，写出距离平方相等的方程。`,
      String.raw`解一次方程得到 $z$，注意距离相等时可先平方去掉根号。`,
      String.raw`计算 $OP$。`,
    ],
    [
      String.raw`$|PA|^2=1+4+z^2=z^2+5$，$|PB|^2=1+1+(z-3)^2=z^2-6z+11$。`,
      String.raw`令二者相等：$z^2+5=z^2-6z+11$，所以 $6z=6$，$z=1$，所求点为 $P(0,0,1)$。`,
      String.raw`$|OP|=\sqrt{0^2+0^2+1^2}=1$。`,
      String.raw`代回核验：$|PA|=\sqrt{1+4+1}=\sqrt6$，$|PB|=\sqrt{1+1+4}=\sqrt6$，二者相等。`,
    ],
    [
      String.raw`关键方法：距离平方等式消去二次项，轨迹是线性的垂直平分面。`,
      String.raw`易错点：$PB^2$ 中的 $(z-3)^2$ 必须展开为 $z^2-6z+9$，常数项合并为 $11$。`,
    ],
  ),
  choice(
    'q-pk-c112-5-2-b', 'pk-5-2', 'exam',
    String.raw`设 $\boldsymbol a,\boldsymbol b$ 为不共线向量，$P$ 为线段 $AB$ 上一点，且 $|\overrightarrow{AP}|:|\overrightarrow{PB}|=2:3$。若 $\overrightarrow{OA}=\boldsymbol a,\overrightarrow{OB}=\boldsymbol b$，则 $\overrightarrow{OP}$ 等于`,
    [
      String.raw`$\dfrac25\boldsymbol a+\dfrac35\boldsymbol b$`,
      String.raw`$\dfrac35\boldsymbol a+\dfrac25\boldsymbol b$`,
      String.raw`$2\boldsymbol a+3\boldsymbol b$`,
      String.raw`$\dfrac25\boldsymbol a-\dfrac35\boldsymbol b$`,
    ],
    'B',
    [
      String.raw`由 $AP:PB=2:3$，$\overrightarrow{AP}=\dfrac25\overrightarrow{AB}$，故 $\overrightarrow{OP}=\overrightarrow{OA}+\overrightarrow{AP}=\boldsymbol a+\dfrac25(\boldsymbol b-\boldsymbol a)=\dfrac35\boldsymbol a+\dfrac25\boldsymbol b$，选 B。`,
      String.raw`A 把 $2:3$ 颠倒；C 没有用总长度 $5$ 归一化；D 的负号使其一般落在线段外。`,
      String.raw`关键方法：先写 $\overrightarrow{AP}=t\overrightarrow{AB}$，再展开；内分公式中 $\boldsymbol a$ 的权重是 $PB/(AP+PB)$。`,
      String.raw`易错点：靠近 $A$ 的点应分配更大的 $\boldsymbol a$ 权重。`,
    ],
  ),

  // 5-3：平面与直线方程
  blank(
    'q-pk-5-3-b2-v2', 'pk-5-3', 'basic',
    String.raw`求过点 $P(1,-2,3)$ 且与向量 $\boldsymbol n=(2,1,-2)$ 垂直的平面与三个坐标轴的交点坐标。`,
    String.raw`(-3/2,0,0);(0,-3,0);(0,0,3/2)`, String.raw`\left(-\dfrac32,0,0\right);\quad(0,-3,0);\quad\left(0,0,\dfrac32\right)`,
    [String.raw`(-3/2,0,0);(0,-3,0);(0,0,3/2)`, String.raw`(-3/2,0,0),(0,-3,0),(0,0,3/2)`],
    [
      String.raw`点法式为 $2(x-1)+(y+2)-2(z-3)=0$，整理得 $2x+y-2z+3=0$，即 $2x+y-2z=-3$。`,
      String.raw`令另外两个坐标为零：与 $x,y,z$ 轴的交点依次为 $(-3/2,0,0),(0,-3,0),(0,0,3/2)$，相应的有向截距依次为 $-3/2,-3,3/2$。`,
      String.raw`关键方法：用平面上的位移向量与法向量点积为零建立方程，再分别置两坐标为零；易错点：$P$ 的 $y$ 坐标为 $-2$，对应 $y+2$；截距是带符号的坐标值，不是到原点的距离。`,
    ],
  ),
  proof(
    'q-pk-5-3-a1-v2', 'pk-5-3', 'advanced',
    String.raw`证明直线 $L:\dfrac{x-1}{2}=\dfrac{y+1}{-1}=\dfrac z3$ 与平面 $\Pi:x+2y-z-3=0$ 垂直，并求它们的交点。`,
    [
      String.raw`从对称式读出直线方向向量和平面上一点。`,
      String.raw`验证方向向量与平面法向量平行。`,
      String.raw`将参数方程代入平面方程求参数，再代回坐标。`,
    ],
    [
      String.raw`直线方向向量 $\boldsymbol s=(2,-1,3)$，平面法向量 $\boldsymbol n=(1,2,-1)$，且 $\boldsymbol s=-2\boldsymbol n$，故 $\boldsymbol s\parallel\boldsymbol n$，直线垂直于平面。`,
      String.raw`令公共比值为 $t$，则 $x=1+2t,\ y=-1-t,\ z=3t$。代入平面：$(1+2t)+2(-1-t)-3t-3=0$，即 $-4-3t=0$，所以 $t=-4/3$。`,
      String.raw`交点为 $\left(1-\dfrac83,-1+\dfrac43,-4\right)=\left(-\dfrac53,\dfrac13,-4\right)$。`,
      String.raw`因为直线不平行于平面，参数方程确给出唯一交点；代回可得 $-5/3+2/3+4-3=0$。`,
    ],
    [
      String.raw`关键方法：线面垂直转化为方向向量与法向量共线；交点由参数方程消去。`,
      String.raw`易错点：平面常数项是 $-3$，代入时不可漏掉；公共比值 $t$ 不是弧长。`,
    ],
  ),
  solution(
    'q-pk-c112-5-3-a', 'pk-5-3', 'intermediate',
    String.raw`求过点 $P(1,0,1)$ 且与直线 $L_0:x=y=z$ 垂直的平面方程；说明所有过 $L_0$ 的平面组成的平面束如何表示，并判断 $P$ 是否在 $L_0$ 上。`,
    [
      String.raw`所求平面的法向量应平行于 $L_0$ 的方向向量。`,
      String.raw`过 $L_0$ 的平面都经过原点，其方程可写为一次齐次式。`,
      String.raw`用平面束参数表示全部平面并加唯一性条件。`,
    ],
    [
      String.raw`$L_0$ 的方向向量为 $(1,1,1)$，故所求平面为 $(x-1)+y+(z-1)=0$，即 $x+y+z=2$。`,
      String.raw`过 $L_0$ 的平面必过原点，设其为 $Ax+By+Cz=0$。因 $(1,1,1)$ 在平面上，$A+B+C=0$。令 $C=-A-B$，方程化为 $A(x-z)+B(y-z)=0$。`,
      String.raw`所以平面束为 $x-z+\lambda(y-z)=0$（$\lambda\in\mathbb R$），再加上 $y-z=0$，即覆盖全部平面。参数式不能漏掉系数 $A=0$ 对应的那个平面。`,
      String.raw`$P(1,0,1)$ 不在 $L_0$ 上，因为它的三个坐标不相等；因此过 $P$ 且含 $L_0$ 的平面不存在，这与垂直于 $L_0$ 的平面 $x+y+z=2$ 是两回事。`,
    ],
    [
      String.raw`关键方法：线面垂直用方向向量定法向量；平面束由一个参数加一个遗漏平面构成。`,
      String.raw`易错点：只写 $x-z+\lambda(y-z)=0$ 会漏掉 $y-z=0$；过 $L_0$ 的平面与过 $P$ 的平面不是同一件事。`,
    ],
  ),
  choice(
    'q-pk-c112-5-3-b', 'pk-5-3', 'exam',
    String.raw`设点 $P$ 到平面 $\Pi:x+y+z=1$ 的距离为 $2\sqrt3$，且 $P$ 在直线 $L:x=y,\ z=t$ 上。下列哪组 $P$ 的坐标满足全部条件？`,
    [
      String.raw`$(3,3,1)$`,
      String.raw`$(3,3,7)$`,
      String.raw`$(-3,-3,7)$`,
      String.raw`$(5,5,7)$`,
    ],
    'A',
    [
      String.raw`设 $P=(a,a,t)$，距离条件为 $\dfrac{|2a+t-1|}{\sqrt3}=2\sqrt3$，即 $|2a+t-1|=6$。`,
      String.raw`A：$|6+1-1|/\sqrt3=6/\sqrt3=2\sqrt3$，满足。B：$|6+7-1|/\sqrt3=4\sqrt3$，不满足。C：$|-6+7-1|/\sqrt3=0$，不满足。D：$|10+7-1|/\sqrt3=16/\sqrt3$，不满足。`,
      String.raw`满足距离条件的点还满足 $2a+t-1=\pm6$，所以直线上一般有两个关于平面的对称位置；本题四个候选中只有 A 满足。`,
      String.raw`关键方法：距离公式给出一个绝对值方程，再逐一代入候选点；易错点是漏掉绝对值或把 $\sqrt3$ 约分错误。`,
    ],
  ),

  // 5-4：常见二次曲面
  choice(
    'q-pk-5-4-b2-v2', 'pk-5-4', 'basic',
    String.raw`方程 $x^2+y^2+z^2-4x+6y-2z+6=0$ 配方后表示什么曲面？若将常数 $6$ 改为 $14$，结论又如何？请从下列结论中选择正确的一项。`,
    [
      String.raw`球心 $(2,-3,1)$、半径 $2\sqrt2$ 的球面；改为 $14$ 后为一个点 $(2,-3,1)$`,
      String.raw`球心 $(2,-3,1)$、半径 $\sqrt8$ 的空心球壳；改为 $14$ 后为半径 $2$ 的球面`,
      String.raw`球心 $(2,-3,1)$、半径 $8$ 的球面；改为 $14$ 后为一个点 $(2,-3,1)$`,
      String.raw`椭球面；改为 $14$ 后为锥面`,
    ],
    'A',
    [
      String.raw`移项并配方得 $(x-2)^2+(y+3)^2+(z-1)^2=-6+4+9+1=8$，故为球心 $(2,-3,1)$、半径 $\sqrt8=2\sqrt2$ 的球面。`,
      String.raw`若常数改为 $14$，右端为 $-14+4+9+1=0$，方程变为 $(x-2)^2+(y+3)^2+(z-1)^2=0$，只表示一个点 $(2,-3,1)$，而不是球面。`,
      String.raw`B 把半径 $\sqrt8$ 错写为 $2$，并把“球面方程所表示的点集”误称为空心球壳；C 把半径错写为右端 $8$；D 误判了二次曲面类型。`,
      String.raw`关键方法：配方后根据右端正、零、负分类；右端为 $0$ 是一个点，半径应取右端的算术平方根。`,
    ],
  ),
  proof(
    'q-pk-5-4-a1-v2', 'pk-5-4', 'advanced',
    String.raw`设 $a,b,c$ 为非零实数。证明方程 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}+\dfrac{z^2}{c^2}=1$ 表示椭球面；当 $|a|=|b|=|c|=R$ 时化为球面。进一步说明若把右端 $1$ 改为 $0$，所得曲面是什么。`,
    [
      String.raw`用非零分母说明三个平方项系数均为正。`,
      String.raw`用变量代换 $X=x/a,Y=y/b,Z=z/c$ 化为单位球面。`,
      String.raw`对右端为零的齐次方程，按 $c\ne0$ 解出 $z$ 并识别为上下两叶锥面。`,
    ],
    [
      String.raw`由于 $a^2,b^2,c^2>0$，方程可写为 $X^2+Y^2+Z^2=1$，其中 $X=x/a,Y=y/b,Z=z/c$。这是可逆的线性伸缩，不改变曲面的基本类型，故原方程为椭球面，半轴长为 $|a|,|b|,|c|$。`,
      String.raw`当 $|a|=|b|=|c|=R$ 时，方程直接化为 $x^2+y^2+z^2=R^2$，即球心在原点、半径为 $R$ 的球面。`,
      String.raw`若右端改为 $0$，则 $z^2/c^2=-x^2/a^2-y^2/b^2\le0$。移项得 $z=\pm c\sqrt{x^2/a^2+y^2/b^2}$，这是以原点为顶点、关于原点对称的两叶二次锥面。`,
      String.raw`当 $R=0$ 时球面退化为原点，因此“球面”通常取 $R>0$；锥面方程在顶点处两个分支相接。`,
    ],
    [
      String.raw`关键方法：比较标准方程，抓住平方项系数符号与右端是否为零。`,
      String.raw`易错点：$a,b,c$ 可负，但半轴长是 $|a|,|b|,|c|$；椭球面右端改为零不是球面，而是锥面。`,
    ],
  ),
  solution(
    'q-pk-c112-5-4-a', 'pk-5-4', 'intermediate',
    String.raw`$xoz$ 坐标面上的抛物线 $z=x^2$ 分别绕 $x$ 轴、$z$ 轴旋转一周，求所得旋转曲面的方程，并说明它们与平面 $z=1$ 的交线形状。`,
    [
      String.raw`绕 $x$ 轴旋转时，$x$ 不变，$z^2$ 换成 $y^2+z^2$。`,
      String.raw`绕 $z$ 轴旋转时，$z$ 不变，$x^2$ 换成 $x^2+y^2$。`,
      String.raw`分别令 $z=1$，识别交线。`,
    ],
    [
      String.raw`绕 $x$ 轴旋转得 $y^2+z^2=x^4$。令 $z=1$，得 $y^2+1=x^4$，即 $x^4-y^2=1$，这是 $xOz$ 平面上的双曲线（在 $z=1$ 的平面内）。`,
      String.raw`绕 $z$ 轴旋转得 $z=x^2+y^2$。令 $z=1$，得 $x^2+y^2=1$，这是圆。`,
      String.raw`也可由旋转体截面理解：固定到旋转轴距离 $r=|x|$，母线上的高度为 $z=r^2$，所以绕 $z$ 轴时 $r^2=x^2+y^2$；绕 $x$ 轴时固定 $x$，到 $x$ 轴距离的平方为 $y^2+z^2=x^4$。`,
      String.raw`注意 $z=x^2$ 在 $xoz$ 坐标面上位于 $z\ge0$ 的部分，但旋转后的 $y^2+z^2=x^4$ 自动包含 $x<0$ 的部分。`,
    ],
    [
      String.raw`关键方法：绕哪个轴旋转，就保留该轴坐标，并把另一垂直坐标的平方替换为两个垂直坐标平方和。`,
      String.raw`易错点：绕 $x$ 轴不能得到 $z=x^2+y^2$；两个曲面的类型不同，不能只记“平方换成平方和”。`,
    ],
  ),
  choice(
    'q-pk-c112-5-4-b', 'pk-5-4', 'exam',
    String.raw`设 $a>0$。圆柱面 $x^2+y^2=a^2$ 与球面 $x^2+y^2+z^2=4a^2$ 的交线在 $xOy$ 平面上的投影方程为`,
    [
      String.raw`$x^2+y^2=a^2$`,
      String.raw`$x^2+y^2=4a^2$`,
      String.raw`$z^2=3a^2$`,
      String.raw`$x^2+y^2+z^2=a^2$`,
    ],
    'A',
    [
      String.raw`交线上的点同时满足两式。消去 $z$ 得 $x^2+y^2=a^2$，这正是投影到 $xOy$ 平面的柱面方程。`,
      String.raw`由球面还可得 $z^2=3a^2$，所以原交线是两张高度为 $z=\pm\sqrt3a$ 的平面上的两个圆，而不是一个圆。`,
      String.raw`B 是整个球面与 $xOy$ 平面的交线，C 是高度条件而非投影方程，D 不是已知曲面的交线条件。`,
      String.raw`关键方法：投影就是消去被投影掉的坐标；易错点：不能把 $z=\pm\sqrt3a$ 代入后丢掉水平半径条件。`,
    ],
  ),

  // 5-5：空间曲线的参数方程、切线、法平面与弧长
  blank(
    'q-pk-5-5-b2-v2', 'pk-5-5', 'basic',
    String.raw`空间曲线 $\Gamma:x=t,\ y=t^2,\ z=t^3$ 上对应 $t=1$ 的点为 $P$。求 $P$ 的坐标及 $\Gamma$ 在 $P$ 处的一个切向量。`,
    String.raw`(1,1,1);(1,2,3)`, String.raw`P=(1,1,1),\quad \boldsymbol r'(1)=(1,2,3)`,
    [String.raw`(1,1,1);(1,2,3)`, String.raw`(1,1,1),(1,2,3)`, String.raw`P(1,1,1);切向量(1,2,3)`, String.raw`P(1,1,1),切向量(1,2,3)`],
    [
      String.raw`代入 $t=1$ 得 $P=(1,1,1)$。`,
      String.raw`求导得 $\boldsymbol r'(t)=(1,2t,3t^2)$，故 $\boldsymbol r'(1)=(1,2,3)\ne\boldsymbol0$，它是曲线在该点的切向量。`,
      String.raw`关键方法：参数曲线切向量由位置向量求导获得；易错点：切向量不是 $(t,t^2,t^3)$，切线方向只能取非零数乘。`,
    ],
  ),
  proof(
    'q-pk-5-5-a1-v2', 'pk-5-5', 'advanced',
    String.raw`证明参数曲线 $\boldsymbol r(t)=(\cos t,\sin t,t)$ 的切向量与圆柱面 $x^2+y^2=1$ 在对应点的径向向量垂直，并求密切平面的法向量；证明该法向量与 $z$ 轴正方向的夹角恒为 $\pi/4$。`,
    [
      String.raw`圆柱面在 $(x,y,z)$ 处的法向量可取径向向量 $(x,y,0)$。`,
      String.raw`验证 $\boldsymbol r'(t)\cdot(x,y,0)=0$。`,
      String.raw`密切平面由 $\boldsymbol r'(t)$ 与 $\boldsymbol r''(t)$ 张成，计算其法向量的模及 $z$ 分量。`,
    ],
    [
      String.raw`$\boldsymbol r'(t)=(-\sin t,\cos t,1)$，对应点的径向向量为 $(\cos t,\sin t,0)$，二者点积为 $-\sin t\cos t+\cos t\sin t=0$，故切向量与径向向量垂直。圆柱面的切平面由所有与径向向量垂直的方向组成，因此该切向量位于圆柱面的切平面内。`,
      String.raw`$\boldsymbol r''(t)=(-\cos t,-\sin t,0)$，密切平面法向量为 $\boldsymbol b=\boldsymbol r'\times\boldsymbol r''=(\sin t,-\cos t,1)$。`,
      String.raw`$|\boldsymbol b|=\sqrt{\sin^2t+\cos^2t+1}=\sqrt2$，且 $\boldsymbol b\cdot\boldsymbol e_z=1$，所以其与 $z$ 轴正方向的夹角 $\theta$ 满足 $\cos\theta=1/\sqrt2$。由 $\theta\in[0,\pi]$ 得 $\theta=\pi/4$。`,
      String.raw`因此密切平面本身不平行于 $z$ 轴；其法向量与 $z$ 轴既不垂直也不平行。`,
    ],
    [
      String.raw`关键方法：曲面的切平面用法向量，曲线的密切平面用位置向量的一、二阶导数叉积。`,
      String.raw`易错点：密切平面法向量与 $z$ 轴夹角是 $\pi/4$，不能把法向量的夹角与平面的倾角混为一谈。`,
    ],
  ),
  solution(
    'q-pk-c112-5-5-a', 'pk-5-5', 'intermediate',
    String.raw`空间曲线由 $\boldsymbol r(t)=(t,2t,3t)$（$0\le t\le1$）给出。求从起点到终点的弧长，并写出终点处的切线与法平面方程。`,
    [
      String.raw`计算速度向量及其模。`,
      String.raw`弧长是速度模关于参数的积分。`,
      String.raw`在 $t=1$ 处用点向式写切线，用法向量写点法式平面。`,
    ],
    [
      String.raw`$\boldsymbol r'(t)=(1,2,3)$，故 $|\boldsymbol r'(t)|=\sqrt{1+4+9}=\sqrt{14}$，参数 $t$ 不是单位弧长参数。`,
      String.raw`$L=\int_0^1\sqrt{14}\,dt=\sqrt{14}$。`,
      String.raw`终点为 $P(1,2,3)$，切向量为 $(1,2,3)$，切线为 $\dfrac{x-1}{1}=\dfrac{y-2}{2}=\dfrac{z-3}{3}$。`,
      String.raw`法平面以 $(1,2,3)$ 为法向量且过 $P$，故 $(x-1)+2(y-2)+3(z-3)=0$，即 $x+2y+3z=14$。`,
    ],
    [
      String.raw`关键方法：直线参数式可直接读出起点、终点和方向向量；法平面垂直于切线。`,
      String.raw`易错点：弧长不是 $1$；切线方程与法平面方程中的常数项分别来自不同构造。`,
    ],
  ),
  choice(
    'q-pk-c112-5-5-b', 'pk-5-5', 'exam',
    String.raw`曲线 $\Gamma:x=t,\ y=t^2,\ z=t^3$ 在对应 $t=1$ 的点 $P(1,1,1)$ 处的法平面方程为`,
    [
      String.raw`$x+2y+3z=7$`,
      String.raw`$x-1+2(y-1)+3(z-1)=0$`,
      String.raw`$x+2y+3z=14$`,
      String.raw`$(x-1)(y-1)(z-1)=0$`,
    ],
    'B',
    [
      String.raw`$\boldsymbol r'(1)=(1,2,3)$，法平面过 $P$ 且以该切向量为法向量。`,
      String.raw`点法式为 $(x-1)+2(y-1)+3(z-1)=0$，整理得 $x+2y+3z=6$，所以 B 正确。`,
      String.raw`A 的常数项错误；C 虽然常数项为 $14$，但它也是把 $P$ 代错后的方程；D 表示三个坐标平面的并，不是平面。`,
      String.raw`关键方法：法平面方程的点法式；易错点：展开后常数项为 $1+2+3=6$，并应代点核验。`,
    ],
  ),

  // C.1.3 勘误修订版
  {
    ...blank(
      'q-pk-5-3-b2-v3', 'pk-5-3', 'basic',
      String.raw`求过点 $P(1,-2,3)$ 且与向量 $\boldsymbol n=(2,1,-2)$ 垂直的平面与三个坐标轴的交点坐标。`,
      String.raw`(-3,0,0);(0,-6,0);(0,0,3)`, String.raw`(-3,0,0);\quad(0,-6,0);\quad(0,0,3)`,
      [String.raw`(-3,0,0),(0,-6,0),(0,0,3)`, String.raw`x=-3;y=-6;z=3`],
      [
        String.raw`点法式为 $2(x-1)+(y+2)-2(z-3)=0$，展开得 $2x-2+y+2-2z+6=0$，即 $2x+y-2z+6=0$，也就是 $2x+y-2z=-6$。`,
        String.raw`分别令另两个坐标为零：$x$ 轴上由 $2x=-6$ 得 $(-3,0,0)$；$y$ 轴上由 $y=-6$ 得 $(0,-6,0)$；$z$ 轴上由 $-2z=-6$ 得 $(0,0,3)$。`,
        String.raw`代回核验：$P(1,-2,3)$ 满足 $2\cdot1+(-2)-2\cdot3=-6$，三个交点也分别满足该方程。`,
        String.raw`关键方法：先用点法式写出平面并整理为 $Ax+By+Cz=D$，再分别置两个坐标为零求截距；易错点：$P$ 的 $y$ 坐标为 $-2$，整理后常数项是 $+6$（即右端 $-6$），符号不能写反。`,
      ],
    ),
    revision: 3,
  },
  {
    ...proof(
      'q-pk-5-3-a1-v3', 'pk-5-3', 'advanced',
      String.raw`证明直线 $L:\dfrac{x-1}{2}=\dfrac{y+1}{-1}=\dfrac z3$ 与平面 $\Pi:2x-y+3z-3=0$ 垂直，并求它们的交点。`,
      [
        String.raw`从对称式读出直线的方向向量和平面上一点。`,
        String.raw`验证方向向量与平面法向量平行。`,
        String.raw`将参数方程代入平面方程求参数，再代回坐标。`,
      ],
      [
        String.raw`直线方向向量 $\boldsymbol s=(2,-1,3)$；平面 $\Pi$ 的法向量 $\boldsymbol n=(2,-1,3)$。`,
        String.raw`因为 $\boldsymbol s=\boldsymbol n$，两者平行，故 $L\perp\Pi$。`,
        String.raw`令公共比值为 $t$，则 $x=1+2t,\ y=-1-t,\ z=3t$。代入平面方程：$2(1+2t)-(-1-t)+3\cdot3t-3=0$，即 $2+4t+1+t+9t-3=14t=0$，所以 $t=0$。`,
        String.raw`交点为 $t=0$ 对应的基准点 $(1,-1,0)$：它在直线上（三个比值均为 $0$），也满足平面方程 $2\cdot1-(-1)+0-3=0$。`,
        String.raw`方向向量与法向量平行保证直线垂直于平面并与之相交于唯一一点，上述代入得到唯一解 $t=0$，与此一致。`,
      ],
      [
        String.raw`关键方法：线面垂直转化为方向向量与法向量共线；交点由参数方程代入平面求得。`,
        String.raw`易错点：平面方程中 $y$ 的系数是 $-1$，代入 $y=-1-t$ 时符号容易看错；公共比值 $t$ 不是弧长。`,
      ],
    ),
    revision: 3,
  },
]
