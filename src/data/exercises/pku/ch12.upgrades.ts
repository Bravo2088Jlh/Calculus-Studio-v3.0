import type { Exercise } from '../types'
import { blank, choice, proof, solution } from '../upgradeBuilders'

export const upgrades: Exercise[] = [
  // 12-1 傅里叶系数与三角函数系
  choice(
    'q-pk-12-1-b1-v2', 'pk-12-1', 'basic',
    String.raw`设 $m,n$ 为正整数且 $m\ne n$，则 $\displaystyle\int_{-\pi}^{\pi}\sin mx\sin nx\,dx=$`,
    [String.raw`$\pi$`, String.raw`$0$`, String.raw`$2\pi$`, String.raw`$\dfrac\pi2$`],
    'B',
    [
      String.raw`由积化和差，$\sin mx\sin nx=\dfrac12[\cos(m-n)x-\cos(m+n)x]$。`,
      String.raw`因为 $m\ne n$，$m-n$ 与 $m+n$ 都是非零整数，而 $\int_{-\pi}^{\pi}\cos kx\,dx=0$（$k$ 为非零整数），所以原积分为 $0$。`,
      String.raw`关键方法：利用三角函数系在 $[-\pi,\pi]$ 上的正交性。`,
      String.raw`易错点：若 $m=n$，积分为 $\pi$；本题必须使用 $m\ne n$ 的条件。`,
    ],
  ),
  blank(
    'q-pk-12-1-i3-v2', 'pk-12-1', 'intermediate',
    String.raw`设 $f(x)$ 是以 $2\pi$ 为周期的奇函数，在 $[-\pi,\pi]$ 上可积，则其傅里叶系数 $a_7=$________。`,
    '0', String.raw`0`, ['0'],
    [
      String.raw`$a_7=\dfrac1\pi\int_{-\pi}^{\pi}f(x)\cos7x\,dx$。`,
      String.raw`$f$ 为奇函数，$\cos7x$ 为偶函数，乘积为奇函数，在对称区间上积分为 $0$。事实上所有 $a_n$（包括 $a_0$）都为 $0$。`,
      String.raw`关键方法：利用奇偶性判断哪些傅里叶系数自动消失。`,
      String.raw`易错点：奇函数对应正弦级数，$a_n=0$；偶函数对应余弦级数，$b_n=0$，不要混淆。`,
    ],
  ),
  proof(
    'q-pk-c112-12-1-trig-orthogonality', 'pk-12-1', 'advanced',
    String.raw`在内积 $\langle f,g\rangle=\dfrac1\pi\int_{-\pi}^{\pi}f(x)g(x)\,dx$ 下，证明函数系 $\{1,\cos nx,\sin nx:n=1,2,\ldots\}$ 是正交系，即任意两个不同元素内积为 $0$，且 $\|1\|^2=2$，$\|\cos nx\|^2=\|\sin nx\|^2=1$。`,
    [
      String.raw`用积化和差公式处理不同频率的余弦、余弦与正弦、正弦与正弦。`,
      String.raw`常数与任何正频三角函数正交，因为在整周期上积分为零。`,
      String.raw`用二倍角公式计算 $\cos^2nx$、$\sin^2nx$ 的积分。`,
    ],
    [
      String.raw`对 $m\ne n$，$\int_{-\pi}^{\pi}\cos mx\cos nx\,dx=\dfrac12\int_{-\pi}^{\pi}[\cos(m+n)x+\cos(m-n)x]dx=0$；同理 $\int\sin mx\sin nx=0$。`,
      String.raw`对任意 $m,n\ge1$，$\int_{-\pi}^{\pi}\cos mx\sin nx\,dx=0$，因为该乘积为奇函数；同时 $\int_{-\pi}^{\pi}\cos nx\,dx=\int_{-\pi}^{\pi}\sin nx\,dx=0$，故常数与正频三角函数正交。`,
      String.raw`$\|1\|^2=\dfrac1\pi\int_{-\pi}^{\pi}1\,dx=2$。又 $\cos^2nx=(1+\cos2nx)/2$，$\sin^2nx=(1-\cos2nx)/2$，在 $[-\pi,\pi]$ 上积分均为 $\pi$，所以 $\|\cos nx\|^2=\|\sin nx\|^2=1$。综上该函数系正交；将常数 $1$ 换成 $1/\sqrt2$ 后即为单位正交系。`,
    ],
    [
      String.raw`关键方法：积化和差处理同类型不同频率，奇偶性处理正弦与余弦，二倍角处理范数。`,
      String.raw`易错点：常数 $1$ 的范数平方是 $2$，不是 $1$；若要常数也单位化，应取 $1/\sqrt2$。`,
    ],
  ),
  solution(
    'q-pk-c112-12-1-quadratic-fourier', 'pk-12-1', 'exam',
    String.raw`将 $f(x)=x^2$（$-\pi\le x\le\pi$，以 $2\pi$ 为周期延拓）展开为傅里叶级数，并利用 $x=0$ 处的展开式求 $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{n^2}$。`,
    [
      String.raw`$f$ 为偶函数，故 $b_n=0$，只需计算 $a_0,a_n$。`,
      String.raw`计算 $a_n$ 时作两次分部积分，注意 $\sin n\pi=0,\ \cos n\pi=(-1)^n$。`,
      String.raw`在 $x=0$ 处代入傅里叶级数，解出交错平方级数。`,
    ],
    [
      String.raw`$a_0=\dfrac1\pi\int_{-\pi}^{\pi}x^2dx=\dfrac{2\pi^2}{3}$。对 $n\ge1$，$a_n=\dfrac2\pi\int_0^\pi x^2\cos nx\,dx$。分部积分得 $\int_0^\pi x^2\cos nx\,dx=\dfrac{2\pi(-1)^n}{n^2}$，故 $a_n=\dfrac{4(-1)^n}{n^2}$。`,
      String.raw`因此 $x^2=\dfrac{\pi^2}{3}+\sum_{n=1}^{\infty}\dfrac{4(-1)^n}{n^2}\cos nx$（$-\pi\le x\le\pi$）。`,
      String.raw`令 $x=0$，得 $0=\dfrac{\pi^2}{3}+4\sum_{n=1}^{\infty}\dfrac{(-1)^n}{n^2}$。所以 $\sum_{n=1}^{\infty}\dfrac{(-1)^{n-1}}{n^2}=\dfrac{\pi^2}{12}$。`,
    ],
    [
      String.raw`关键方法：偶函数只算余弦系数；分部积分后利用端点的周期性符号 $(-1)^n$。`,
      String.raw`易错点：傅里叶级数的常数项是 $a_0/2=\pi^2/3$，不是 $a_0$；$a_n=4(-1)^n/n^2$，求和时注意符号转换。`,
    ],
  ),

  // 12-2 傅里叶级数的收敛性与展开
  choice(
    'q-pk-12-2-b1-v2', 'pk-12-2', 'basic',
    String.raw`设 $f(x)$ 以 $2\pi$ 为周期且满足狄利克雷条件，$x_0$ 是 $f$ 的跳跃间断点，则其傅里叶级数在 $x_0$ 处收敛于`,
    [
      String.raw`$f(x_0)$`,
      String.raw`$\dfrac{f(x_0^+)+f(x_0^-)}2$`,
      String.raw`$f(x_0^-)$`,
      String.raw`$f(x_0^+)$`,
    ],
    'B',
    [
      String.raw`狄利克雷收敛定理指出：在连续点处，傅里叶级数收敛于 $f(x_0)$；在跳跃间断点处，收敛于左右极限的平均值。`,
      String.raw`因此 $S(x_0)=\dfrac{f(x_0^+)+f(x_0^-)}2$，与 $f(x_0)$ 的具体取值无关。`,
      String.raw`关键方法：先判断 $x_0$ 是连续点还是间断点，间断点取左右极限平均。`,
      String.raw`易错点：不能直接代入函数值 $f(x_0)$；间断点处函数值可以任意修改而不改变傅里叶系数与级数和。`,
    ],
  ),
  choice(
    'q-pk-12-2-i4-v2', 'pk-12-2', 'intermediate',
    String.raw`设 $f(x)$ 以 $2l$ 为周期，在 $[-l,l]$ 上有界可积，则其傅里叶系数 $b_n$ 的正确表达式为`,
    [
      String.raw`$\dfrac1\pi\displaystyle\int_{-l}^{l}f(x)\sin nx\,dx$`,
      String.raw`$\dfrac1l\displaystyle\int_{-l}^{l}f(x)\sin nx\,dx$`,
      String.raw`$\dfrac1l\displaystyle\int_{-l}^{l}f(x)\sin\dfrac{n\pi x}{l}\,dx$`,
      String.raw`$\dfrac2l\displaystyle\int_0^{l}f(x)\sin\dfrac{n\pi x}{l}\,dx$`,
    ],
    'C',
    [
      String.raw`令 $t=\pi x/l$，将 $[-\pi,\pi]$ 上的标准公式作换元，得到 $b_n=\dfrac1l\int_{-l}^lf(x)\sin(n\pi x/l)\,dx$。`,
      String.raw`D 只有在 $f$ 为奇函数时才成立；A、B 的频率或系数错误。`,
      String.raw`关键方法：一般周期 $2l$ 的三角函数为 $\cos(n\pi x/l),\sin(n\pi x/l)$，系数因子为 $1/l$。`,
      String.raw`易错点：不能把 $2\pi$ 周期的 $1/\pi$ 公式原封不动搬过来；若利用奇偶性把区间减半，才出现 $2/l$。`,
    ],
  ),
  proof(
    'q-pk-c112-12-2-dirichlet-convergence', 'pk-12-2', 'advanced',
    String.raw`证明狄利克雷收敛定理：设 $f$ 以 $2\pi$ 为周期，在 $[-\pi,\pi]$ 上分段光滑。则其傅里叶级数在每一点 $x_0$ 收敛于 $s=\dfrac{f(x_0^+)+f(x_0^-)}2$。`,
    [
      String.raw`写出狄利克雷核 $D_n(t)=\dfrac12+\sum_{k=1}^n\cos kt$，以及 $S_nf(x_0)=\dfrac1{2\pi}\int_{-\pi}^{\pi}D_n(t)f(x_0+t)\,dt$。`,
      String.raw`利用 $D_n$ 的偶性配对正负 $t$，把 $S_nf(x_0)-s$ 写成 $\dfrac1{2\pi}\int_0^\pi[f(x_0+t)+f(x_0-t)-2s]\dfrac{\sin((n+1/2)t)}{\sin(t/2)}dt$。`,
      String.raw`令 $G(t)=\dfrac{f(x_0+t)+f(x_0-t)-2s}{2\sin(t/2)}$，证明 $G$ 在 $[0,\pi]$ 上有界且分段光滑，再在分段上分部积分证明 $\int_0^\pi G(t)\sin((n+1/2)t)\,dt\to0$。`,
    ],
    [
      String.raw`傅里叶部分和 $S_nf(x_0)=\dfrac1{2\pi}\int_{-\pi}^{\pi}D_n(t)f(x_0+t)\,dt$，其中 $D_n(t)=1+2\sum_{k=1}^n\cos kt=\dfrac{\sin((n+1/2)t)}{\sin(t/2)}$，且 $\dfrac1{2\pi}\int_{-\pi}^{\pi}D_n(t)dt=1$。`,
      String.raw`因此 $S_nf(x_0)-s=\dfrac1{2\pi}\int_{-\pi}^{\pi}D_n(t)[f(x_0+t)-s]dt$。由于 $D_n$ 为偶函数，配对 $t$ 与 $-t$，得 $S_nf(x_0)-s=\dfrac1{2\pi}\int_0^\pi[f(x_0+t)+f(x_0-t)-2s]\dfrac{\sin((n+1/2)t)}{\sin(t/2)}dt$。`,
      String.raw`令 $G(t)=\dfrac{f(x_0+t)+f(x_0-t)-2s}{2\sin(t/2)}$。由分段光滑性，$f(x_0+t)=f(x_0^+)+O(t)$，$f(x_0-t)=f(x_0^-)+O(t)$（端点处按周期延拓理解左右极限），且 $s=[f(x_0^+)+f(x_0^-)]/2$，故分子为 $O(t)$。又 $2\sin(t/2)\sim t$，所以 $G(t)$ 在 $0$ 附近有界；在 $0$ 的其他小邻域内由分段光滑性有界，在 $[\delta,\pi]$ 上因分母不为零且 $f$ 有界，$G$ 也可积。`,
      String.raw`于是 $S_nf(x_0)-s=\dfrac1\pi\int_0^\pi G(t)\sin(\lambda t)\,dt$，其中 $\lambda=n+1/2$。将 $[0,\pi]$ 分为有限个区间，使 $G$ 在每个区间上连续可导。任取其中一段 $[u,v]$，分部积分得 $\displaystyle\int_u^vG(t)\sin(\lambda t)\,dt=\left[-\dfrac{G(t)\cos(\lambda t)}\lambda\right]_u^v+\dfrac1\lambda\int_u^vG'(t)\cos(\lambda t)\,dt$。由 $G,G'$ 在相应分段上有界，右端为 $O(1/\lambda)$；有限段合并仍为 $O(1/\lambda)$，故当 $n\to\infty$ 时该积分趋于 $0$。因此 $S_nf(x_0)\to s$。`,
    ],
    [
      String.raw`关键方法：狄利克雷核把部分和写成卷积；减去左右极限平均并除以 $\sin(t/2)$ 后，所得 $G$ 有界且分段光滑，再用分部积分证明振荡积分趋于零。`,
      String.raw`易错点：仅知分子为 $o(1)$ 不足以控制除以 $t$ 后的奇性，必须用分段光滑性得到 $O(t)$；也不能漏掉端点处按周期延拓理解的左右极限。`,
    ],
  ),
  solution(
    'q-pk-c112-12-2-absolute-value-series', 'pk-12-2', 'exam',
    String.raw`将 $f(x)=|x|$（$-\pi\le x\le\pi$，以 $2\pi$ 为周期延拓）展开为傅里叶余弦级数，并利用 $x=0$ 处的值求 $\displaystyle\sum_{k=1}^{\infty}\frac1{(2k-1)^2}$。`,
    [
      String.raw`$|x|$ 为偶函数，故 $b_n=0$。计算 $a_0$ 与 $a_n$。`,
      String.raw`说明傅里叶级数在 $[-\pi,\pi]$ 上收敛于 $|x|$。`,
      String.raw`令 $x=0$，注意此时所有余弦项均为 $1$。`,
    ],
    [
      String.raw`$a_0=\dfrac2\pi\int_0^\pi x\,dx=\pi$。对 $n\ge1$，$a_n=\dfrac2\pi\int_0^\pi x\cos nx\,dx=\dfrac2\pi\left[\dfrac{x\sin nx}{n}+\dfrac{\cos nx}{n^2}\right]_0^\pi=\dfrac{2[(-1)^n-1]}{\pi n^2}$。`,
      String.raw`当 $n$ 为偶数时 $a_n=0$；当 $n=2k-1$ 为奇数时 $a_n=-\dfrac4{\pi(2k-1)^2}$。故 $|x|=\dfrac\pi2-\dfrac4\pi\sum_{k=1}^{\infty}\dfrac{\cos(2k-1)x}{(2k-1)^2}$。`,
      String.raw`该级数在 $[-\pi,\pi]$ 上一致收敛于 $|x|$。令 $x=0$，得 $0=\dfrac\pi2-\dfrac4\pi\sum_{k=1}^{\infty}\dfrac1{(2k-1)^2}$，所以 $\displaystyle\sum_{k=1}^{\infty}\frac1{(2k-1)^2}=\dfrac{\pi^2}{8}$。`,
    ],
    [
      String.raw`关键方法：偶函数用余弦级数；$x\cos nx$ 的积分用分部积分，奇数频率才保留。`,
      String.raw`易错点：常数项是 $a_0/2=\pi/2$；$x=0$ 时余弦为 $1$，不是 $0$，否则会错误地认为奇数倒数和为 $0$。`,
    ],
  ),

  // 12-3 贝塞尔不等式、帕塞瓦尔等式与最佳逼近
  choice(
    'q-pk-12-3-b1-v2', 'pk-12-3', 'basic',
    String.raw`设 $f$ 在 $[-\pi,\pi]$ 上平方可积，傅里叶系数为 $a_0,a_n,b_n$。帕塞瓦尔等式为`,
    [
      String.raw`$\dfrac{a_0^2}{2}+\displaystyle\sum_{n=1}^{\infty}(a_n^2+b_n^2)=\dfrac1\pi\int_{-\pi}^{\pi}f^2(x)\,dx$`,
      String.raw`$\dfrac{a_0^2}{2}+\displaystyle\sum_{n=1}^{\infty}(a_n^2+b_n^2)=\dfrac1{2\pi}\int_{-\pi}^{\pi}f^2(x)\,dx$`,
      String.raw`$\dfrac{a_0^2}{2}+\displaystyle\sum_{n=1}^{\infty}(a_n^2+b_n^2)=\dfrac1\pi\int_{-\pi}^{\pi}|f(x)|\,dx$`,
      String.raw`$a_0^2+\displaystyle\sum_{n=1}^{\infty}(a_n^2+b_n^2)=\dfrac1\pi\int_{-\pi}^{\pi}f^2(x)\,dx$`,
    ],
    'A',
    [
      String.raw`在内积 $\langle f,g\rangle=\pi^{-1}\int_{-\pi}^{\pi}fg$ 下，单位正交系为 $1/\sqrt2,\cos nx,\sin nx$，因此 $\|f\|^2=a_0^2/2+\sum(a_n^2+b_n^2)$。`,
      String.raw`右端为 $\|f\|^2=\pi^{-1}\int_{-\pi}^{\pi}f^2dx$。B 的因子错误，C 积分对象错误，D 漏掉常数项应除以 $2$。`,
      String.raw`关键方法：把帕塞瓦尔等式看成一个无穷维正交展开的勾股定理。`,
      String.raw`易错点：常数项贡献是 $a_0^2/2$，因为单位化常数是 $1/\sqrt2$；不是 $a_0^2$。`,
    ],
  ),
  choice(
    'q-pk-12-3-i2-v2', 'pk-12-3', 'intermediate',
    String.raw`对 $f(x)=x$（$-\pi\le x<\pi$，以 $2\pi$ 为周期延拓）应用帕塞瓦尔等式，可得 $\displaystyle\sum_{n=1}^{\infty}\frac1{n^2}=$`,
    [String.raw`$\dfrac{\pi^2}{12}$`, String.raw`$\dfrac{\pi^2}{6}$`, String.raw`$\dfrac{\pi^4}{90}$`, String.raw`$\dfrac{\pi^2}{3}$`],
    'B',
    [
      String.raw`$f$ 为奇函数，$a_n=0$，且 $b_n=\dfrac{2(-1)^{n+1}}n$。`,
      String.raw`帕塞瓦尔等式给出 $\displaystyle\sum_{n=1}^{\infty}\frac4{n^2}=\dfrac1\pi\int_{-\pi}^{\pi}x^2dx=\dfrac{2\pi^2}{3}$。两边除以 $4$，得 $\sum1/n^2=\pi^2/6$。`,
      String.raw`关键方法：先写傅里叶系数，再代入平方和公式。`,
      String.raw`易错点：$\pi^2/12$ 是交错倒数和；$\pi^4/90$ 是四次倒数和，不能混淆。`,
    ],
  ),
  proof(
    'q-pk-c112-12-3-best-approximation', 'pk-12-3', 'advanced',
    String.raw`设 $f\in L^2[-\pi,\pi]$，其傅里叶系数为 $a_n,b_n$。对任意 $n$ 次三角多项式 $T_n(x)=\alpha_0+\sum_{k=1}^n(\alpha_k\cos kx+\beta_k\sin kx)$，证明：使平均平方误差 $\displaystyle\delta_n^2=\dfrac1{2\pi}\int_{-\pi}^{\pi}[f(x)-T_n(x)]^2dx$ 最小的三角多项式唯一，且就是傅里叶部分和 $S_n(x)=\dfrac{a_0}{2}+\sum_{k=1}^n(a_k\cos kx+b_k\sin kx)$。`,
    [
      String.raw`利用三角函数系的正交性，写出 $f-T_n$ 的平均平方误差配方。`,
      String.raw`说明所有平方项非负，等号成立当且仅当各系数分别等于傅里叶系数。`,
      String.raw`由非负平方项的唯一性得到最佳逼近多项式的唯一性。`,
    ],
    [
      String.raw`由正交性，$\delta_n^2=C-\dfrac{a_0^2}{4}-\dfrac12\sum_{k=1}^n(a_k^2+b_k^2)+\left(\alpha_0-\dfrac{a_0}{2}\right)^2+\dfrac12\sum_{k=1}^n[(\alpha_k-a_k)^2+(\beta_k-b_k)^2]$，其中 $C=\dfrac1{2\pi}\int_{-\pi}^{\pi}f^2dx$ 与 $T_n$ 无关。`,
      String.raw`因此 $\delta_n^2$ 最小时，所有平方项必须同时为 $0$，即 $\alpha_0=a_0/2$，$\alpha_k=a_k$，$\beta_k=b_k$（$k=1,\ldots,n$）。`,
      String.raw`这恰好给出 $T_n=S_n$。由于每个平方项非负且系数条件唯一，最小误差唯一；最佳逼近多项式在几乎处处意义下唯一，而两个连续多项式若几乎处处相等就处处相等，故它作为三角多项式也唯一。`,
    ],
    [
      String.raw`关键方法：傅里叶部分和的正交投影性质，把最小二乘问题转化为平方和最小化。`,
      String.raw`易错点：常数项要比较的是 $\alpha_0$ 与 $a_0/2$，不是 $\alpha_0$ 与 $a_0$；非恒定项前的权重是 $1/2$，但零点条件不受正权重影响。`,
    ],
  ),
  solution(
    'q-pk-c112-12-3-parseval-quartic', 'pk-12-3', 'exam',
    String.raw`设 $f(x)=x^2$（$-\pi\le x\le\pi$）。(1) 写出其傅里叶系数；(2) 利用帕塞瓦尔等式求 $\displaystyle\sum_{n=1}^{\infty}\frac1{n^4}$。`,
    [
      String.raw`$f$ 为偶函数，$b_n=0$；计算 $a_0=2\pi^2/3$，$a_n=4(-1)^n/n^2$。`,
      String.raw`计算 $\dfrac1\pi\int_{-\pi}^{\pi}x^4dx=\dfrac{2\pi^4}{5}$。`,
      String.raw`代入帕塞瓦尔等式，注意保留常数项 $a_0^2/2$。`,
    ],
    [
      String.raw`$a_0=\dfrac1\pi\int_{-\pi}^{\pi}x^2dx=\dfrac{2\pi^2}{3}$，$a_n=\dfrac2\pi\int_0^\pi x^2\cos nx\,dx=\dfrac{4(-1)^n}{n^2}$，$b_n=0$。`,
      String.raw`帕塞瓦尔等式给出 $\dfrac12\left(\dfrac{2\pi^2}{3}\right)^2+\sum_{n=1}^{\infty}\dfrac{16}{n^4}=\dfrac1\pi\int_{-\pi}^{\pi}x^4dx=\dfrac{2\pi^4}{5}$。`,
      String.raw`左边常数项为 $\dfrac{2\pi^4}{9}$。因此 $16\sum_{n=1}^{\infty}1/n^4=\dfrac{2\pi^4}{5}-\dfrac{2\pi^4}{9}=\dfrac{8\pi^4}{45}$。`,
      String.raw`所以 $\displaystyle\sum_{n=1}^{\infty}\frac1{n^4}=\dfrac{\pi^4}{90}$。`,
    ],
    [
      String.raw`关键方法：傅里叶系数平方和等于函数平方积分，选择 $x^2$ 可把 $a_n^2$ 化为 $1/n^4$。`,
      String.raw`易错点：不能漏掉 $a_0^2/2$，否则会错得 $\pi^4/15$；$x^4$ 在 $[-\pi,\pi]$ 上的积分是 $2\pi^5/5$，再乘 $1/\pi$ 得 $2\pi^4/5$。`,
    ],
  ),
]
