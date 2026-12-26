import type { Exercise } from '../types'
import { blank, choice, proof, solution } from '../upgradeBuilders'

export const upgrades: Exercise[] = [
  // 9-1 微分方程的基本概念
  choice(
    'q-pk-9-1-b1-v2', 'pk-9-1', 'basic',
    String.raw`方程 $(y''')^2+\sin x\,y''+(y')^4=\mathrm e^x$ 的阶数为`,
    [String.raw`$1$ 阶`, String.raw`$2$ 阶`, String.raw`$3$ 阶`, String.raw`$4$ 阶`],
    'C',
    [
      String.raw`微分方程的阶由未知函数实际出现的最高阶导数决定，与导数的幂次无关。`,
      String.raw`方程中出现了 $y'''$、$y''$ 和 $y'$，最高阶为三阶；$(y''')^2$ 仍是三阶导数的平方，不是六阶导数。`,
      String.raw`关键方法：先找全部导数记号，再比较阶数，最后忽略系数与幂次。`,
      String.raw`易错点：把平方误认为阶数翻倍，或把 $(y')^4$ 误认为四阶导数。`,
    ],
  ),
  blank(
    'q-pk-9-1-i2-v2', 'pk-9-1', 'intermediate',
    String.raw`方程 $y''+y=0$ 满足初值条件 $y(0)=2,\ y'(0)=3$ 的解为 $y=2\cos x+3\sin x$，则 $y\left(\dfrac\pi2\right)=$________。`,
    '3', String.raw`3`, ['3'],
    [
      String.raw`通解为 $y=C_1\cos x+C_2\sin x$。由 $y(0)=2$ 得 $C_1=2$；又 $y'=-C_1\sin x+C_2\cos x$，由 $y'(0)=3$ 得 $C_2=3$。`,
      String.raw`因此 $y\left(\dfrac\pi2\right)=2\cos\dfrac\pi2+3\sin\dfrac\pi2=3$。`,
      String.raw`关键方法：二阶线性齐次方程用两个独立初值确定两个任意常数。`,
      String.raw`易错点：$y'(0)$ 对应余弦项的系数 $C_2$，不是正弦项在 $0$ 处的函数值。`,
    ],
  ),
  proof(
    'q-pk-c112-9-1-wronskian-abel', 'pk-9-1', 'advanced',
    String.raw`设 $y_1,y_2$ 是方程 $y''+p(x)y'+q(x)y=0$ 在区间 $I$ 上的两个解，其中 $p,q$ 连续。记 $W=y_1y_2'-y_1'y_2$。证明 $W'+pW=0$，并证明：若 $W(x_0)=0$，则 $W\equiv0$；若 $y_1,y_2$ 线性无关，则 $W$ 在 $I$ 上处处非零。`,
    [
      String.raw`对 $W$ 求导，并把 $y_i''=-p y_i'-q y_i$ 代入。`,
      String.raw`解一阶线性方程 $W'+pW=0$，得到 $W(x)=W(x_0)\exp\left(-\int_{x_0}^x p(t)\,dt\right)$。`,
      String.raw`若 $y_1,y_2$ 线性相关，则某处 $W=0$；结合阿贝尔公式说明线性无关时 $W$ 不可能有零点。`,
    ],
    [
      String.raw`求导得 $W'=y_1'y_2'+y_1y_2''-y_1''y_2-y_1'y_2'=y_1y_2''-y_1''y_2$。代入方程得 $W'=y_1(-p y_2'-q y_2)-(-p y_1'-q y_1)y_2=-p(y_1y_2'-y_1'y_2)=-pW$。`,
      String.raw`因此 $W'+pW=0$。取定 $x_0\in I$，有 $W(x)=W(x_0)\exp\left(-\int_{x_0}^x p(t)\,dt\right)$。若 $W(x_0)=0$，则右端恒为 $0$，故 $W\equiv0$。`,
      String.raw`若 $y_1,y_2$ 线性相关，则存在不全为零的常数 $c_1,c_2$ 使 $c_1y_1+c_2y_2\equiv0$。例如 $c_1\ne0$ 时 $y_1=-(c_2/c_1)y_2$，从而 $W\equiv0$，所以在某处 $W=0$。`,
      String.raw`反设线性无关但存在 $x_1$ 使 $W(x_1)=0$，由前一部分又得 $W\equiv0$，于是 $y_1,y_2$ 线性相关，矛盾。因此线性无关时 $W$ 处处非零。`,
    ],
    [
      String.raw`关键方法：阿贝尔公式把朗斯基行列式的零点问题转化为一个一阶线性方程。`,
      String.raw`易错点：$W(x_0)=0$ 只对线性方程的解组才能推出 $W\equiv0$；任意两个可导函数在某点朗斯基行列式为零，并不保证它们线性相关。`,
    ],
  ),
  solution(
    'q-pk-c112-9-1-fundamental-system', 'pk-9-1', 'exam',
    String.raw`设 $y_1,y_2,y_3$ 是三阶线性齐次方程 $y'''+p_2(x)y''+p_1(x)y'+p_0(x)y=0$ 在区间 $I$ 上的三个解，其中 $p_0,p_1,p_2$ 连续。若矩阵 $\begin{pmatrix}y_1&y_2&y_3\\y_1'&y_2'&y_3'\\y_1''&y_2''&y_3''\end{pmatrix}$ 在 $x_0\in I$ 处可逆，证明 $C_1y_1+C_2y_2+C_3y_3$ 是该方程的通解。`,
    [
      String.raw`由叠加原理，任意线性组合都是解。`,
      String.raw`利用矩阵在 $x_0$ 处可逆，为任意给定初值 $y(x_0),y'(x_0),y''(x_0)$ 求出常数 $C_1,C_2,C_3$。`,
      String.raw`用三阶线性方程初值问题解的存在唯一性，证明任一解都可写成该组合。`,
    ],
    [
      String.raw`由齐次线性方程的叠加原理，$y=C_1y_1+C_2y_2+C_3y_3$ 对任意常数 $C_i$ 都是方程的解。`,
      String.raw`任取 $a,b,c\in\mathbb R$。令 $z=C_1y_1+C_2y_2+C_3y_3$，则 $z(x_0),z'(x_0),z''(x_0)$ 是上述矩阵乘以 $(C_1,C_2,C_3)^T$。矩阵可逆，故存在唯一常数使 $z(x_0)=a,\ z'(x_0)=b,\ z''(x_0)=c$。`,
      String.raw`设 $y$ 是方程的任一解，取 $a=y(x_0),b=y'(x_0),c=y''(x_0)$，便可选出常数使 $z$ 与 $y$ 在 $x_0$ 处具有相同的三组初值。`,
      String.raw`由于系数连续，线性方程初值问题在 $I$ 上的解唯一，因此 $y\equiv z$。所以三个解线性无关，且它们的线性组合包含方程的一切解，故为通解。`,
    ],
    [
      String.raw`关键方法：把“基本解组”转化为初值匹配问题，再用唯一性完成覆盖性证明。`,
      String.raw`易错点：仅仅验证线性组合是解还不够，通解还必须包含方程的所有解；此处唯一性定理是关键。`,
    ],
  ),

  // 9-2 一阶微分方程
  choice(
    'q-pk-9-2-b2-v2', 'pk-9-2', 'basic',
    String.raw`在 $x>0$ 上，一阶线性方程 $y'+\left(x+\dfrac1x\right)y=0$ 的积分因子为`,
    [
      String.raw`$\mathrm e^{x^2/2}$`,
      String.raw`$x\mathrm e^{x^2/2}$`,
      String.raw`$x^2\mathrm e^{x^2/2}$`,
      String.raw`$x\mathrm e^{x^2/2+1}$`,
    ],
    'B',
    [
      String.raw`一阶线性方程 $y'+P(x)y=Q(x)$ 的积分因子为 $\mu=\exp\left(\int P(x)\,dx\right)$。`,
      String.raw`这里 $P(x)=x+1/x$，故 $\int P(x)\,dx=\dfrac{x^2}{2}+\ln x$，于是 $\mu=\mathrm e^{x^2/2+\ln x}=x\mathrm e^{x^2/2}$（$x>0$），即 $x*e^(x^2/2)$。`,
      String.raw`关键方法：积分因子的对数等于 $P(x)$ 的原函数；积分常数可略去。`,
      String.raw`易错点：$\ln x$ 的指数化在 $x>0$ 时给出因子 $x$，不能写成 $|x|$ 后忘记定义域限制。`,
    ],
  ),
  choice(
    'q-pk-9-2-i4-v2', 'pk-9-2', 'intermediate',
    String.raw`用代换 $z=y^{-3}$ 处理伯努利方程 $y'+2y=xy^4$，所得关于 $z$ 的一阶线性方程为`,
    [
      String.raw`$z'-6z=-3x$`,
      String.raw`$z'+6z=3x$`,
      String.raw`$z'-6z=3x$`,
      String.raw`$z'+6z=-3x$`,
    ],
    'A',
    [
      String.raw`伯努利方程 $y'+P y=Q y^\alpha$ 取 $z=y^{1-\alpha}$。本题 $\alpha=4$，故 $z=y^{-3}$，且 $z'=-3y^{-4}y'$。`,
      String.raw`原方程除以 $y^4$ 得 $y^{-4}y'+2y^{-3}=x$，即 $-\dfrac13z'+2z=x$，整理为 $z'-6z=-3x$。`,
      String.raw`关键方法：先除以 $y^\alpha$，再用 $z'= (1-\alpha)y^{-\alpha}y'$ 消去 $y'$。`,
      String.raw`易错点：$z=y^{-3}$ 的导数带有因子 $-3$，移项时 $2z$ 与 $x$ 的符号都要相应改变。`,
    ],
  ),
  proof(
    'q-pk-c112-9-2-linear-zero', 'pk-9-2', 'advanced',
    String.raw`设 $P(x)$ 在区间 $I$ 上连续。证明：齐次线性方程 $y'=P(x)y$ 的任一解或者恒为零，或者在 $I$ 上处处不为零；并证明其通解为 $y=C\exp\left(\int_{x_0}^xP(t)\,dt\right)$。`,
    [
      String.raw`对任意解 $y$，直接计算 $\left(y\exp\left(-\int_{x_0}^xP\right)\right)'$。`,
      String.raw`由导数为零证明该量为常数，从而得到通解。`,
      String.raw`若 $y(x_1)=0$，代入通解公式可得 $y\equiv0$。`,
    ],
    [
      String.raw`令 $A(x)=\int_{x_0}^xP(t)\,dt$。对解 $y$，有 $\left(y\mathrm e^{-A}\right)'=\left(y'-Py\right)\mathrm e^{-A}=0$，故 $y\mathrm e^{-A}=C$。`,
      String.raw`因此 $y=C\mathrm e^{A(x)}=C\exp\left(\int_{x_0}^xP(t)\,dt\right)$。反过来，对此式求导得 $y'=Py$，所以它确为通解。`,
      String.raw`若 $y(x_1)=0$，则 $C\mathrm e^{A(x_1)}=0$。指数因子非零，故 $C=0$，于是 $y\equiv0$。也就是说，非零解在 $I$ 上不能取零值。`,
    ],
    [
      String.raw`关键方法：积分因子把齐次方程化为某个量的导数为零，避免分离变量时人为丢掉零解。`,
      String.raw`易错点：通解公式中的 $C$ 可以取零；不能因为分离变量时除以了 $y$ 就漏掉 $y\equiv0$。`,
    ],
  ),
  solution(
    'q-pk-c112-9-2-nonlinear-substitution', 'pk-9-2', 'exam',
    String.raw`求解微分方程 $y'=(x+y)^2$，并求满足 $y(0)=0$ 的特解及其最大连续区间。`,
    [
      String.raw`令 $u=x+y$，则 $u'=1+y'=1+u^2$。`,
      String.raw`分离变量得 $\arctan u=x+C$，回代 $y=u-x$。`,
      String.raw`用 $y(0)=0$ 确定 $C$，再由正切函数的定义域确定最大区间。`,
    ],
    [
      String.raw`令 $u=x+y$，则 $y=u-x$，$y'=u'-1$。代入方程得 $u'-1=u^2$，即 $u'=1+u^2$。`,
      String.raw`分离变量并积分：$\dfrac{du}{1+u^2}=dx$，所以 $\arctan u=x+C$，从而 $u=\tan(x+C)$。因此通解为 $y=\tan(x+C)-x$。`,
      String.raw`由 $y(0)=0$ 得 $\tan C=0$，可取 $C=0$，故特解为 $y=\tan x-x$。`,
      String.raw`验证：$y'=\sec^2x-1=\tan^2x=(x+y)^2$。由于 $\tan x$ 在 $x=\dfrac\pi2+k\pi$ 处无定义，包含 $0$ 的最大连续区间为 $\left(-\dfrac\pi2,\dfrac\pi2\right)$。`,
    ],
    [
      String.raw`关键方法：非线性项是 $x+y$ 的平方时，作整体平移代换可化为一阶可分离变量方程。`,
      String.raw`易错点：$u'=1+y'$ 中的 $1$ 不能漏掉；求出正切式后还必须说明定义域，不能默认它在整个实轴上成立。`,
    ],
  ),

  // 9-3 存在唯一性定理与皮卡迭代
  choice(
    'q-pk-9-3-b1-v2', 'pk-9-3', 'basic',
    String.raw`设 $f(x,y)$ 在矩形 $R:|x|\le a,\ |y|\le b$ 上连续，$M=\max_R|f|$，且 $M>0$。仅由皮卡存在唯一性定理中的存在性部分，可以保证初值问题 $y'=f(x,y),\ y(0)=0$ 在哪个区间上至少有解？`,
    [
      String.raw`$[-a,a]$，且解必唯一`,
      String.raw`$\left[-\min(a,b/M),\min(a,b/M)\right]$，但唯一性还需利普希茨条件`,
      String.raw`$[-b/M,b/M]$，且解必唯一`,
      String.raw`$[-M,M]$，与 $a,b$ 无关`,
    ],
    'B',
    [
      String.raw`皮卡定理取 $h=\min(a,b/M)$ 时保证解至少在 $[-h,h]$ 上存在。`,
      String.raw`题设只给出连续，没有给出对 $y$ 的利普希茨条件，因此不能保证唯一性。A 把存在区间误扩大到 $[-a,a]$，C 漏掉横向限制 $a$，D 与定理形式不符。`,
      String.raw`关键方法：存在性来自连续性与 Picard 迭代，唯一性来自利普希茨条件，两者要区分。`,
      String.raw`易错点：$M>0$ 时 $b/M$ 才有意义；即使 $M=0$，方程右端恒为零，解唯一，但本题不需讨论这一特殊情形。`,
    ],
  ),
  {
    ...choice(
      'q-pk-9-3-i3-v2', 'pk-9-3', 'intermediate',
      String.raw`下列四个初值问题中，由 $f(x,y)$ 在 $(0,0)$ 附近对 $y$ 满足局部利普希茨条件可直接保证解唯一的是`,
      [
        String.raw`$y'=y^{2/3},\ y(0)=0$`,
        String.raw`$y'=\sqrt{|y|},\ y(0)=0$`,
        String.raw`$y'=y^3,\ y(0)=0$`,
        String.raw`$y'=\operatorname{sgn}y,\ y(0)=0$`,
      ],
      'C',
      [
        String.raw`$f(y)=y^3$ 连续可导，$f_y=3y^2$ 连续，所以在任意有限点附近对 $y$ 利普希茨，初值问题解唯一。`,
        String.raw`$y^{2/3}$ 与 $\sqrt{|y|}$ 在 $0$ 附近的差商无界，不满足利普希茨条件；$\operatorname{sgn}y$ 在 $0$ 不连续。它们都不能由该定理直接保证唯一性。`,
        String.raw`关键方法：优先检查 $f_y$ 是否连续；连续偏导是局部利普希茨的常用充分条件。`,
        String.raw`易错点：右端连续只给存在性，不给唯一性；$y^{2/3}$ 的经典非唯一反例是 $y\equiv0$ 与 $y=x^3/27$（此时 $y'=x^2/9=y^{2/3}$）。`,
      ],
    ),
    erratum: '【C.1.3 勘误】原解析把非零解误写为 $y=x^3$，实际 $(x^3)\'=3x^2 \ne (x^3)^{2/3}=x^2$；正确反例为 $y=x^3/27$，其导数 $x^2/9=y^{2/3}$。答案 C 不变。',
  },
  {
    ...proof(
      'q-pk-c112-9-3-gronwall', 'pk-9-3', 'advanced',
      String.raw`设 $\varphi$ 在 $[0,h]$ 上连续且非负，常数 $C\ge0,\ L\ge0$。若 $\varphi(x)\le C+L\displaystyle\int_0^x\varphi(t)\,dt$ 对一切 $x\in[0,h]$ 成立，证明 $\varphi(x)\le C\mathrm e^{Lx}$。`,
      [
        String.raw`令 $\Phi(x)=\int_0^x\varphi(t)\,dt$，把题设改写为 $\Phi'\le C+L\Phi$。`,
        String.raw`乘以积分因子 $\mathrm e^{-Lx}$，考察 $\Phi(x)\mathrm e^{-Lx}$ 的单调性；$L=0$ 时单独处理。`,
        String.raw`由 $\Phi(0)=0$ 得到 $\Phi(x)\le\dfrac CL(\mathrm e^{Lx}-1)$，再回代 $\varphi\le C+L\Phi$。`,
      ],
      [
        String.raw`若 $L=0$，则由题设直接得 $\varphi(x)\le C$，结论显然。以下设 $L>0$。令 $\Phi(x)=\int_0^x\varphi(t)\,dt$，则 $\Phi(0)=0$，$\Phi'=\varphi$，且 $\Phi'\le C+L\Phi$。`,
        String.raw`两边同乘 $\mathrm e^{-Lx}>0$：$\left(\Phi(x)\mathrm e^{-Lx}\right)'=(\Phi'-L\Phi)\mathrm e^{-Lx}\le C\mathrm e^{-Lx}$。从 $0$ 到 $x$ 积分，并注意 $\Phi(0)=0$，得 $\Phi(x)\mathrm e^{-Lx}\le\dfrac CL\left(1-\mathrm e^{-Lx}\right)$。`,
        String.raw`两边乘 $\mathrm e^{Lx}$ 得 $\Phi(x)\le\dfrac CL(\mathrm e^{Lx}-1)$。再代回题设：$\varphi(x)\le C+L\Phi(x)\le C+L\cdot\dfrac CL(\mathrm e^{Lx}-1)=C\mathrm e^{Lx}$。`,
      ],
      [
        String.raw`关键方法：把积分不等式化为 $\Phi$ 的一阶微分不等式，再乘积分因子 $\mathrm e^{-Lx}$ 后积分。`,
        String.raw`易错点：若先与常数 $C/L$ 作差再求导，必须补上差函数自身的导数项，否则会推出 $\Phi\le0$ 的错误结论；$L=0$ 虽简单，也应单独验证。`,
      ],
    ),
    erratum: '【C.1.3 勘误】原证明对 $(\\Phi-\\frac{C}{L})\\mathrm{e}^{-Lx}$ 求导时漏项，实际 $(\\Phi\\mathrm{e}^{-Lx})\'=(\\Phi\'-L\\Phi)\\mathrm{e}^{-Lx}\\le C\\mathrm{e}^{-Lx}$，积分得 $\\Phi(x)\\le\\frac{C}{L}(\\mathrm{e}^{Lx}-1)$，结论不变。',
  },
  solution(
    'q-pk-c112-9-3-picard-exponential', 'pk-9-3', 'exam',
    String.raw`对初值问题 $y'=y,\ y(0)=1$ 取 $y_0(x)\equiv1$，构造皮卡序列 $y_{n+1}(x)=1+\displaystyle\int_0^x y_n(t)\,dt$。计算 $y_1,y_2,y_3$，证明 $y_n(x)=\displaystyle\sum_{k=0}^n\dfrac{x^k}{k!}$，并说明该序列在任意有界区间上一致收敛于 $\mathrm e^x$。`,
    [
      String.raw`逐次积分得到前三项，并用数学归纳法证明部分和公式。`,
      String.raw`在 $[-A,A]$ 上用魏尔斯特拉斯判别法估计尾项。`,
      String.raw`利用指数级数收敛证明极限函数满足原初值问题。`,
    ],
    [
      String.raw`$y_1=1+x$，$y_2=1+x+\dfrac{x^2}{2}$，$y_3=1+x+\dfrac{x^2}{2}+\dfrac{x^3}{6}$。若 $y_n=\sum_{k=0}^n x^k/k!$，则 $y_{n+1}=1+\sum_{k=0}^n x^{k+1}/(k+1)!=\sum_{k=0}^{n+1}x^k/k!$，归纳成立。`,
      String.raw`固定 $A>0$。当 $|x|\le A$ 且 $k\ge1$ 时，$\dfrac{A^k}{k!}=\dfrac{A}{k}\dfrac{A^{k-1}}{(k-1)!}$，故从充分大的 $k$ 起以 $1/2$ 的等比数列为控制，$\sum A^k/k!$ 收敛。由 M 判别法，$\sum x^k/k!$ 在 $[-A,A]$ 上一致收敛。`,
      String.raw`因此 $y_n$ 在 $[-A,A]$ 上一致收敛于 $S(x)=\sum_{k=0}^{\infty}x^k/k!$。逐项求导得 $S'=\sum_{k=1}^{\infty}x^{k-1}/(k-1)!=S$，且 $S(0)=1$，故 $S$ 是初值问题的解，即 $S(x)=\mathrm e^x$。`,
    ],
    [
      String.raw`关键方法：皮卡迭代在 $y'=y$ 时恰好产生指数函数的泰勒部分和。`,
      String.raw`易错点：逐点收敛不等于一致收敛，必须用在 $[-A,A]$ 上与 $x$ 无关的控制数列；同时 $A$ 可任意取，说明序列在每个有界区间上一致收敛。`,
    ],
  ),

  // 9-4 高阶线性微分方程
  blank(
    'q-pk-9-4-b2-v2', 'pk-9-4', 'basic',
    String.raw`函数组 $1,\mathrm e^x,\mathrm e^{2x}$ 的朗斯基行列式 $W(0)=$________。`,
    '2', String.raw`2`, ['2'],
    [
      String.raw`$W(x)=\begin{vmatrix}1&\mathrm e^x&\mathrm e^{2x}\\0&\mathrm e^x&2\mathrm e^{2x}\\0&\mathrm e^x&4\mathrm e^{2x}\end{vmatrix}$。按第一列展开，得 $W(x)=\mathrm e^x\cdot4\mathrm e^{2x}-2\mathrm e^{2x}\cdot\mathrm e^x=2\mathrm e^{3x}$。`,
      String.raw`所以 $W(0)=2\ne0$，三个函数线性无关。`,
      String.raw`关键方法：对指数函数组，朗斯基行列式可化为范德蒙德行列式；本题直接展开更简洁。`,
      String.raw`易错点：第二行、第三行分别是函数的一阶、二阶导数，$1$ 的导数均为 $0$。`,
    ],
  ),
  choice(
    'q-pk-9-4-i2-v2', 'pk-9-4', 'intermediate',
    String.raw`设 $1,\ 1+\mathrm e^x,\ 1+\mathrm e^{-x}$ 都是同一个二阶线性非齐次方程 $y''+p(x)y'+q(x)y=f(x)$ 的解，则该方程的通解为`,
    [
      String.raw`$C_1\mathrm e^x+C_2\mathrm e^{-x}$`,
      String.raw`$1+C_1\mathrm e^x+C_2\mathrm e^{-x}$`,
      String.raw`$1+C_1\mathrm e^x+C_2x\mathrm e^{-x}$`,
      String.raw`$C_1+C_2\mathrm e^x$`,
    ],
    'B',
    [
      String.raw`非齐次方程任意两个解之差是对应齐次方程的解。取特解 $1$，则 $\mathrm e^x$ 与 $\mathrm e^{-x}$ 都是齐次解。`,
      String.raw`它们的朗斯基行列式为 $-2\ne0$，故线性无关。于是通解为 $1+C_1\mathrm e^x+C_2\mathrm e^{-x}$。`,
      String.raw`关键方法：非齐次通解等于一个特解加对应齐次方程的基本解组线性组合。`,
      String.raw`易错点：A 漏掉特解 $1$；C 中的 $x\mathrm e^{-x}$ 不是由已知解差得到的齐次解；D 少一个独立常数。`,
    ],
  ),
  proof(
    'q-pk-c112-9-4-superposition', 'pk-9-4', 'advanced',
    String.raw`设线性算子 $L[y]=y^{(n)}+p_{n-1}(x)y^{(n-1)}+\cdots+p_0(x)y$。证明：(1) 若 $L[y_i]=f_i$，则 $L[\sum c_i y_i]=\sum c_i f_i$；(2) 非齐次方程 $L[y]=f$ 的任意两个解之差是对应齐次方程的解；(3) 若非齐次方程有 $n+1$ 个解 $y_0,y_1,\ldots,y_n$，且 $y_1-y_0,\ldots,y_n-y_0$ 线性无关，则 $y=y_0+\sum_{i=1}^n C_i(y_i-y_0)$ 是其通解。`,
    [
      String.raw`利用求导与常数乘法对线性运算的分配性证明 (1)。`,
      String.raw`对 (2) 取 $c_1=1,c_2=-1$。`,
      String.raw`对 (3) 先说明任一非齐次解 $y$ 减去 $y_0$ 后是齐次解，再用 $n$ 阶齐次方程的基本解组定理。`,
    ],
    [
      String.raw`因为 $y^{(k)}$ 与乘以函数 $p_j(x)$ 都是线性运算，所以 $L[\sum c_i y_i]=\sum c_iL[y_i]=\sum c_i f_i$。特别地，齐次方程的解集和非齐次方程解集的差都保持线性结构。`,
      String.raw`若 $L[y_1]=L[y_2]=f$，则 $L[y_1-y_2]=L[y_1]-L[y_2]=0$，故 $y_1-y_2$ 是齐次解。`,
      String.raw`令 $z=y-y_0$。由 (2)，$L[z]=L[y]-L[y_0]=f-f=0$。又 $y_i-y_0$ 是 $n$ 个线性无关的齐次解，故构成基本解组，存在常数 $C_i$ 使 $z=\sum_{i=1}^n C_i(y_i-y_0)$。`,
      String.raw`所以 $y=y_0+\sum_{i=1}^n C_i(y_i-y_0)$。反之，由线性性，该式对任意 $C_i$ 都是非齐次方程的解，且含 $n$ 个独立任意常数，故为通解。`,
    ],
    [
      String.raw`关键方法：非齐次解集是齐次解空间的一个仿射陪集，特解负责定位，齐次基本解组负责自由度。`,
      String.raw`易错点：$y_0$ 本身通常不是齐次解，不能把它并入齐次解空间；但把它作为固定平移项只加一次。`,
    ],
  ),
  solution(
    'q-pk-c112-9-4-reconstruct-equation', 'pk-9-4', 'exam',
    String.raw`已知 $y_1=\mathrm e^x,\ y_2=x\mathrm e^x$ 是某个二阶线性齐次方程 $y''+p y'+q y=0$ 的两个线性无关解，其中 $p,q$ 为常数。(1) 求 $p,q$ 并写出方程；(2) 求非齐次方程 $y''-2y'+y=\mathrm e^x$ 的通解；(3) 求满足 $y(0)=1,\ y'(0)=0$ 的特解。`,
    [
      String.raw`把 $y_1,y_2$ 分别代入，比较 $\mathrm e^x$ 与 $x\mathrm e^x$ 的系数。`,
      String.raw`非齐次方程有 $1$ 为二重特征根，用 $y^*=Ax^2\mathrm e^x$。`,
      String.raw`由初值确定 $C_1,C_2$，注意 $y'$ 在 $0$ 处包含 $C_1+C_2$。`,
    ],
    [
      String.raw`$y_1''+py_1'+qy_1=(1+p+q)\mathrm e^x=0$，故 $1+p+q=0$。又 $y_2'=(1+x)\mathrm e^x,\ y_2''=(2+x)\mathrm e^x$，代入得 $[(2+p)+(1+p+q)x]\mathrm e^x=0$，所以 $2+p=0$。于是 $p=-2,\ q=1$，方程为 $y''-2y'+y=0$。`,
      String.raw`特征方程为 $(r-1)^2=0$，齐次通解为 $(C_1+C_2x)\mathrm e^x$。右端 $\mathrm e^x$ 对应二重根，设 $y^*=Ax^2\mathrm e^x$，代入得 $2A\mathrm e^x=\mathrm e^x$，故 $A=1/2$。非齐次通解为 $y=\left(C_1+C_2x+\dfrac{x^2}{2}\right)\mathrm e^x$。`,
      String.raw`$y(0)=C_1=1$。又 $y'=\left(C_2+x+C_1+C_2x+\dfrac{x^2}{2}\right)\mathrm e^x$，所以 $y'(0)=C_2+C_1=0$，得 $C_2=-1$。`,
      String.raw`因此特解为 $y=\left(1-x+\dfrac{x^2}{2}\right)\mathrm e^x$。`,
    ],
    [
      String.raw`关键方法：由已知解反求常系数方程，再用重根共振确定特解形式。`,
      String.raw`易错点：$x\mathrm e^x$ 代入后产生关于 $x$ 的恒等式，必须令 $x$ 的系数也为零；求 $y'(0)$ 时不能只保留 $C_2$。`,
    ],
  ),

  // 9-5 常系数线性微分方程
  choice(
    'q-pk-9-5-b1-v2', 'pk-9-5', 'basic',
    String.raw`方程 $y''+4y=0$ 的通解为`,
    [
      String.raw`$C_1\mathrm e^{2x}+C_2\mathrm e^{-2x}$`,
      String.raw`$C_1\cos2x+C_2\sin2x$`,
      String.raw`$C_1\cos4x+C_2\sin4x$`,
      String.raw`$(C_1+C_2x)\mathrm e^{2x}$`,
    ],
    'B',
    [
      String.raw`特征方程为 $r^2+4=0$，特征根为 $r=\pm2\mathrm i$。`,
      String.raw`共轭复根 $\alpha\pm\beta\mathrm i$ 对应 $y=\mathrm e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$。这里 $\alpha=0,\ \beta=2$，故通解为 $C_1\cos2x+C_2\sin2x$。`,
      String.raw`关键方法：二阶常系数齐次方程按特征根为实根、重根、复根三种情形写通解。`,
      String.raw`易错点：A 对应 $y''-4y=0$，C 把角频率错写为 $4$，D 把复根情形误当二重实根。`,
    ],
  ),
  choice(
    'q-pk-9-5-i2-v2', 'pk-9-5', 'intermediate',
    String.raw`用待定系数法求 $y''-4y'+4y=x\mathrm e^{2x}$ 的特解时，应设`,
    [
      String.raw`$(Ax+B)\mathrm e^{2x}$`,
      String.raw`$Ax^2\mathrm e^{2x}$`,
      String.raw`$x^2(Ax+B)\mathrm e^{2x}$`,
      String.raw`$Ax^3\mathrm e^{2x}$`,
    ],
    'C',
    [
      String.raw`齐次方程特征根为 $r=2$（二重）。右端为 $x\mathrm e^{2x}$，指数 $2$ 是二重特征根，因此特解形式要乘 $x^2$。`,
      String.raw`又右端含有一次多项式 $x$，故应设 $y^*=x^2(Ax+B)\mathrm e^{2x}$，即选项 C。`,
      String.raw`关键方法：共振时先乘 $x^k$，$k$ 等于对应特征根的重数；多项式部分仍保留其次数。`,
      String.raw`易错点：B 只适用于右端为常数乘 $\mathrm e^{2x}$，漏掉右端的一次因子 $x$；D 多乘了一次 $x$。`,
    ],
  ),
  proof(
    'q-pk-c112-9-5-resonance-operator', 'pk-9-5', 'advanced',
    String.raw`设 $P(r)=r^2+pr+q$，考虑方程 $P(D)y=\mathrm e^{\alpha x}$，其中 $D=\dfrac{d}{dx}$，$\alpha$ 为实数。证明：(1) 若 $P(\alpha)\ne0$，则 $y^*=\dfrac{\mathrm e^{\alpha x}}{P(\alpha)}$ 是特解；(2) 若 $\alpha$ 是单根，则 $y^*=\dfrac{x\mathrm e^{\alpha x}}{P'(\alpha)}$ 是特解；(3) 若 $\alpha$ 是二重根，则 $y^*=\dfrac{x^2\mathrm e^{\alpha x}}{P''(\alpha)}$ 是特解。`,
    [
      String.raw`证明平移公式 $P(D)(u\mathrm e^{\alpha x})=\mathrm e^{\alpha x}P(D+\alpha)u$。`,
      String.raw`在 $r=\alpha$ 处作泰勒展开 $P(\alpha+s)=P(\alpha)+P'(\alpha)s+\dfrac12P''(\alpha)s^2$。`,
      String.raw`三种情形分别取 $u$ 为常数、一次函数、二次函数，使高阶项消失。`,
    ],
    [
      String.raw`由二项式展开与求导的可交换性，$P(D)(u\mathrm e^{\alpha x})=\mathrm e^{\alpha x}P(D+\alpha)u$。`,
      String.raw`令 $s=D$，有 $P(\alpha+s)=P(\alpha)+P'(\alpha)s+\dfrac12P''(\alpha)s^2$。若 $P(\alpha)\ne0$，取 $u=1/P(\alpha)$，则 $P(D+\alpha)u=P(\alpha)u=1$，得到 (1)。`,
      String.raw`若 $\alpha$ 是单根，则 $P(\alpha)=0,\ P'(\alpha)\ne0$。取 $u=x/P'(\alpha)$，则 $u'=1/P'(\alpha),\ u''=0$，故 $P(D+\alpha)u=P'(\alpha)u'=1$，得到 (2)。`,
      String.raw`若 $\alpha$ 是二重根，则 $P(\alpha)=P'(\alpha)=0,\ P''(\alpha)=2\ne0$。取 $u=x^2/P''(\alpha)$，则 $u''=2/P''(\alpha)$，故 $P(D+\alpha)u=\dfrac12P''(\alpha)u''=1$，得到 (3)。`,
    ],
    [
      String.raw`关键方法：常数微分算子满足平移公式，待定系数法本质上是泰勒展开后逐阶消去高阶导数。`,
      String.raw`易错点：单根与二重根对应的分母分别是 $P'(\alpha)$ 与 $P''(\alpha)$，不是同一个量；二重根时 $P''(\alpha)=2$，会带来系数 $1/2$。`,
    ],
  ),
  solution(
    'q-pk-c112-9-5-initial-resonance', 'pk-9-5', 'exam',
    String.raw`求解 $y''-2y'+y=(x+1)\mathrm e^x$，并求满足 $y(0)=1,\ y'(0)=2$ 的特解。`,
    [
      String.raw`作 $y=u\mathrm e^x$，把方程化为 $u''=x+1$。`,
      String.raw`积分两次，得到含两个任意常数的 $u$。`,
      String.raw`用 $y(0)=1$ 与 $y'(0)=u'(0)+u(0)=2$ 确定常数。`,
    ],
    [
      String.raw`$y'=(u'+u)\mathrm e^x$，$y''=(u''+2u'+u)\mathrm e^x$。代入得 $\mathrm e^x u''=(x+1)\mathrm e^x$，故 $u''=x+1$。`,
      String.raw`积分得 $u'=\dfrac{x^2}{2}+x+C_1$，再积分得 $u=\dfrac{x^3}{6}+\dfrac{x^2}{2}+C_1x+C_2$。因此 $y=\left(\dfrac{x^3}{6}+\dfrac{x^2}{2}+C_1x+C_2\right)\mathrm e^x$。`,
      String.raw`由 $y(0)=C_2=1$。又 $y'(0)=u'(0)+u(0)=C_1+C_2=2$，故 $C_1=1$。`,
      String.raw`所以特解为 $y=\left(\dfrac{x^3}{6}+\dfrac{x^2}{2}+x+1\right)\mathrm e^x$。代回可验证左端恰为 $(x+1)\mathrm e^x$。`,
    ],
    [
      String.raw`关键方法：遇到 $P(D)$ 且右端指数对应重根时，令 $y=u\mathrm e^{\alpha x}$ 可把方程降阶为 $u''=...$。`,
      String.raw`易错点：$y'(0)$ 不是 $u'(0)$，而是 $u'(0)+u(0)$；漏掉 $u(0)$ 会错得 $C_1=2$。`,
    ],
  ),

  // 9-6 常数变易法与欧拉方程
  blank(
    'q-pk-9-6-b2-v2', 'pk-9-6', 'basic',
    String.raw`对欧拉方程 $x^2y''+5xy'+4y=0$（$x>0$）作代换 $x=\mathrm e^t$，化为 $\dfrac{d^2y}{dt^2}+k\dfrac{dy}{dt}+4y=0$，则 $k=$________。`,
    '4', String.raw`4`, ['4'],
    [
      String.raw`代换公式为 $xy'=\dfrac{dy}{dt}$，$x^2y''=\dfrac{d^2y}{dt^2}-\dfrac{dy}{dt}$。`,
      String.raw`代入得 $\dfrac{d^2y}{dt^2}-\dfrac{dy}{dt}+5\dfrac{dy}{dt}+4y=0$，即 $\dfrac{d^2y}{dt^2}+4\dfrac{dy}{dt}+4y=0$，故 $k=4$。`,
      String.raw`关键方法：一般地，$x^2y''+axy'+by=0$ 化为 $y_{tt}+(a-1)y_t+by=0$。`,
      String.raw`易错点：$x^2y''$ 中含有 $-y_t$，不能直接把 $5$ 照搬为 $k$。`,
    ],
  ),
  choice(
    'q-pk-9-6-i3-v2', 'pk-9-6', 'intermediate',
    String.raw`用常数变易法求 $y''+y=\mathrm e^x$ 的一个特解，取齐次基本解组 $\cos x,\sin x$，可得 $y^*=$`,
    [
      String.raw`$\dfrac12\mathrm e^x$`,
      String.raw`$\mathrm e^x$`,
      String.raw`$\dfrac12x\mathrm e^x$`,
      String.raw`$\mathrm e^x(\cos x+\sin x)$`,
    ],
    'A',
    [
      String.raw`常数变易方程组为 $C_1'\cos x+C_2'\sin x=0$，$-C_1'\sin x+C_2'\cos x=\mathrm e^x$，朗斯基行列式为 $1$。`,
      String.raw`解得 $C_1'=-\mathrm e^x\sin x$，$C_2'=\mathrm e^x\cos x$。取 $C_1=\dfrac12\mathrm e^x(\cos x-\sin x)$，$C_2=\dfrac12\mathrm e^x(\sin x+\cos x)$，代入 $C_1\cos x+C_2\sin x$ 得 $y^*=\dfrac12\mathrm e^x$。`,
      String.raw`也可直接观察：$(\mathrm e^x/2)''+\mathrm e^x/2=\mathrm e^x$，验证成立。`,
      String.raw`关键方法：常数变易法的两个导数由附加条件和原方程联立求得；简单右端可先用待定系数猜测再验证。`,
      String.raw`易错点：齐次基本解的导数符号要写对，$(\cos x)'=-\sin x$；不能把 $y^*=\mathrm e^x$ 代入，因为其左端为 $2\mathrm e^x$。`,
    ],
  ),
  proof(
    'q-pk-c112-9-6-euler-indicial', 'pk-9-6', 'advanced',
    String.raw`设 $a,b$ 为实常数。对欧拉方程 $x^2y''+axy'+by=0$（$x>0$），证明：若 $y=x^m$，则 $m$ 必须满足指示方程 $m(m-1)+am+b=0$。并分别说明指示方程有两个不同实根、一个二重实根、一对共轭复根时通解的形式。`,
    [
      String.raw`计算 $y'=mx^{m-1}$，$y''=m(m-1)x^{m-2}$ 并代入。`,
      String.raw`令 $x=\mathrm e^t$，说明欧拉方程化为常系数方程 $y_{tt}+(a-1)y_t+by=0$。`,
      String.raw`常系数方程的特征方程正是 $r^2+(a-1)r+b=0$，即 $r(r-1)+ar+b=0$。`,
    ],
    [
      String.raw`代入 $y=x^m$ 得 $[m(m-1)+am+b]x^m=0$。由于 $x^m>0$，必须有 $m(m-1)+am+b=0$。`,
      String.raw`令 $x=\mathrm e^t$，则 $xy'=y_t$，$x^2y''=y_{tt}-y_t$，原方程化为 $y_{tt}+(a-1)y_t+by=0$。其特征方程为 $r^2+(a-1)r+b=0$，与上述指示方程相同。`,
      String.raw`若有两个不同实根 $m_1\ne m_2$，则 $y=C_1x^{m_1}+C_2x^{m_2}$。若为二重实根 $m$，则 $y=x^m(C_1+C_2\ln x)$。若为共轭复根 $\alpha\pm\beta\mathrm i$（$\beta>0$），则 $y=x^\alpha\left[C_1\cos(\beta\ln x)+C_2\sin(\beta\ln x)\right]$。`,
    ],
    [
      String.raw`关键方法：欧拉方程可直接试幂函数，也可用 $x=\mathrm e^t$ 化为常系数方程；两种方法给出同一个指示方程。`,
      String.raw`易错点：复根情形要在 $\ln x$ 中取三角函数，不能写成 $\cos(\beta x)$；二重根时第二个解必须乘 $\ln x$。`,
    ],
  ),
  solution(
    'q-pk-c112-9-6-nonhomogeneous-euler', 'pk-9-6', 'exam',
    String.raw`求解欧拉方程 $x^2y''-xy'+y=x^2$（$x>0$），并求满足 $y(1)=0,\ y'(1)=2$ 的特解。`,
    [
      String.raw`先解齐次方程，指示方程为 $m(m-1)-m+1=(m-1)^2=0$。`,
      String.raw`用 $x=\mathrm e^t$ 或直接试 $y^*=Ax^2$ 求非齐次特解。`,
      String.raw`代入 $x=1$ 的两个初值条件确定 $C_1,C_2$。`,
    ],
    [
      String.raw`齐次方程 $x^2y''-xy'+y=0$ 的指示方程为 $(m-1)^2=0$，故 $y_h=x(C_1+C_2\ln x)$。`,
      String.raw`设 $y^*=Ax^2$，则 $(y^*)'=2Ax$，$(y^*)''=2A$。代入左端得 $2Ax^2-2Ax^2+Ax^2=Ax^2$，与右端比较得 $A=1$。`,
      String.raw`因此通解为 $y=x(C_1+C_2\ln x)+x^2$。由 $y(1)=C_1+1=0$ 得 $C_1=-1$。`,
      String.raw`求导得 $y'=C_1+C_2(\ln x+1)+2x$。由 $y'(1)=C_1+C_2+2=2$ 得 $C_2=1$。`,
      String.raw`故所求特解为 $y=x(\ln x-1)+x^2$。`,
    ],
    [
      String.raw`关键方法：欧拉方程先求齐次通解，再按右端幂函数形式试同幂特解；初值条件仍在原变量 $x$ 下计算。`,
      String.raw`易错点：$y'(1)$ 中含有 $C_2(\ln1+1)=C_2$，不能漏掉；若用 $t=\ln x$ 求导，需换算回 $x$ 的导数。`,
    ],
  ),

  // 9-7 线性微分方程组
  choice(
    'q-pk-9-7-b1-v2', 'pk-9-7', 'basic',
    String.raw`关于含两个未知函数的一阶线性微分方程组，下列说法正确的是`,
    [
      String.raw`函数组只要满足其中一个方程，就是方程组的解`,
      String.raw`通解中任意常数共有两个即可，不必检验独立性`,
      String.raw`方程组各方程相互独立，可以分别求解后任意拼接`,
      String.raw`解必须同时满足每一个方程，通解应含两个独立的任意常数`,
    ],
    'D',
    [
      String.raw`方程组的解是函数组 $(x(t),y(t))$，代入后必须使每一个方程都成为恒等式。`,
      String.raw`通解除常数个数等于方程个数外，还要求常数独立，即雅可比行列式 $D(x,y)/D(C_1,C_2)$ 不在所讨论区间上恒为零。`,
      String.raw`关键方法：把“解”理解为满足全部方程的向量值函数，把“通解”理解为含完整独立自由度的解族。`,
      String.raw`易错点：满足一个方程只是必要条件；常数名义上很多但若能合并，仍然不是通解。`,
    ],
  ),
  blank(
    'q-pk-9-7-i2-v2', 'pk-9-7', 'intermediate',
    String.raw`设方程组的通解为 $x=C_1\mathrm e^t+C_2\mathrm e^{-t},\ y=C_1\mathrm e^t-C_2\mathrm e^{-t}$，则雅可比行列式 $\dfrac{D(x,y)}{D(C_1,C_2)}=$________。`,
    '-2', String.raw`-2`, ['-2'],
    [
      String.raw`计算四个偏导：$x_{C_1}=\mathrm e^t,\ x_{C_2}=\mathrm e^{-t},\ y_{C_1}=\mathrm e^t,\ y_{C_2}=-\mathrm e^{-t}$。`,
      String.raw`所以 $\dfrac{D(x,y)}{D(C_1,C_2)}=\mathrm e^t(-\mathrm e^{-t})-\mathrm e^{-t}\mathrm e^t=-1-1=-2$。`,
      String.raw`关键方法：雅可比行列式衡量两个任意常数是否独立；非零行列式说明参数变化确实产生两个方向的解。`,
      String.raw`易错点：第二列 $y$ 对 $C_2$ 的偏导是 $-\mathrm e^{-t}$，符号不能漏掉。`,
    ],
  ),
  proof(
    'q-pk-c112-9-7-cayley-hamilton', 'pk-9-7', 'advanced',
    String.raw`设常系数线性方程组 $\boldsymbol y'=A\boldsymbol y$，其中 $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$。证明：$\boldsymbol y$ 的每个分量都满足二阶常系数齐次方程 $z''-(a+d)z'+(ad-bc)z=0$。`,
    [
      String.raw`直接求导得 $\boldsymbol y''=A^2\boldsymbol y$。`,
      String.raw`计算 $A^2-(a+d)A+(ad-bc)I=0$。`,
      String.raw`用该矩阵恒等式作用于 $\boldsymbol y$，再取两个分量。`,
    ],
    [
      String.raw`由 $\boldsymbol y'=A\boldsymbol y$，得 $\boldsymbol y''=A\boldsymbol y'=A^2\boldsymbol y$。`,
      String.raw`直接计算 $A^2-(a+d)A+(ad-bc)I$，其四个元素均为 $0$。例如左上元素为 $a^2+bc-a(a+d)+ad-bc=0$，其余同理。因此 $A^2=(a+d)A-(ad-bc)I$。`,
      String.raw`于是 $\boldsymbol y''-(a+d)\boldsymbol y'+(ad-bc)\boldsymbol y=A^2\boldsymbol y-(a+d)A\boldsymbol y+(ad-bc)\boldsymbol y=0$。分别取第一、第二分量即得所述二阶方程。`,
    ],
    [
      String.raw`关键方法：二阶矩阵的凯莱—哈密顿恒等式把一阶方程组的分量方程提升为二阶常系数方程。`,
      String.raw`易错点：$\operatorname{tr}A=a+d$，$\det A=ad-bc$，不能把 $a-d$ 当作迹；该结论说明每个分量满足同一个二阶方程，但不代表两个分量独立。`,
    ],
  ),
  solution(
    'q-pk-c112-9-7-system-initial', 'pk-9-7', 'exam',
    String.raw`求解方程组 $\begin{cases}x'=x+2y+\mathrm e^t,\\y'=2x+y+\mathrm e^t,\end{cases}$ 并求满足 $x(0)=0,\ y(0)=1$ 的特解。`,
    [
      String.raw`系数矩阵 $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ 的特征值为 $3,-1$，对应特征向量可取 $(1,1),(1,-1)$。`,
      String.raw`求非齐次特解 $\boldsymbol y^*=a\mathrm e^t$，注意 $1$ 不是特征值。`,
      String.raw`叠加齐次通解与特解，再用两个初值确定常数。`,
    ],
    [
      String.raw`齐次方程通解为 $\boldsymbol y_h=C_1(1,1)\mathrm e^{3t}+C_2(1,-1)\mathrm e^{-t}$，即 $x_h=C_1\mathrm e^{3t}+C_2\mathrm e^{-t}$，$y_h=C_1\mathrm e^{3t}-C_2\mathrm e^{-t}$。`,
      String.raw`设 $\boldsymbol y^*=(p,q)\mathrm e^t$。代入得 $(I-A)(p,q)^T=(1,1)^T$，其中 $I-A=\begin{pmatrix}0&-2\\-2&0\end{pmatrix}$，解得 $p=q=-1/2$。`,
      String.raw`所以通解为 $x=C_1\mathrm e^{3t}+C_2\mathrm e^{-t}-\dfrac12\mathrm e^t$，$y=C_1\mathrm e^{3t}-C_2\mathrm e^{-t}-\dfrac12\mathrm e^t$。`,
      String.raw`由 $x(0)=0$ 得 $C_1+C_2=1/2$；由 $y(0)=1$ 得 $C_1-C_2=3/2$。解得 $C_1=1,\ C_2=-1/2$。`,
      String.raw`故特解为 $x=\mathrm e^{3t}-\dfrac12\mathrm e^{-t}-\dfrac12\mathrm e^t$，$y=\mathrm e^{3t}+\dfrac12\mathrm e^{-t}-\dfrac12\mathrm e^t$。`,
    ],
    [
      String.raw`关键方法：常系数方程组用特征值、特征向量求齐次通解；非齐次项若为 $\mathrm e^{\lambda t}\boldsymbol b$ 且 $\lambda$ 不是特征值，直接设同指数向量特解。`,
      String.raw`易错点：非齐次特解方程是 $(I-A)(p,q)^T=(1,1)^T$，不是 $(A-I)(p,q)^T=(1,1)^T$；否则特解符号会相反。`,
    ],
  ),
]
