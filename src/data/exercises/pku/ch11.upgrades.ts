import type { Exercise } from '../types'
import { blank, choice, proof, solution } from '../upgradeBuilders'

export const upgrades: Exercise[] = [
  // 11-1 无穷积分与瑕积分
  choice(
    'q-pk-11-1-b1-v2', 'pk-11-1', 'basic',
    String.raw`无穷积分 $\displaystyle\int_1^{+\infty}\frac{dx}{x\sqrt x}$ 的值为`,
    [String.raw`$1$`, String.raw`$2$`, String.raw`$\dfrac12$`, String.raw`发散`],
    'B',
    [
      String.raw`$\dfrac1{x\sqrt x}=x^{-3/2}$，故原积分为 $\lim_{A\to\infty}\int_1^A x^{-3/2}\,dx$。`,
      String.raw`计算得 $\int_1^A x^{-3/2}dx=[-2x^{-1/2}]_1^A=2-\dfrac2{\sqrt A}\to2$。`,
      String.raw`关键方法：无穷积分先计算到有限上限，再取极限；也可直接用 $p$ 积分公式。`,
      String.raw`易错点：$\int x^{-3/2}dx=-2x^{-1/2}$，系数是 $-2$，不是 $-2/3$；后者对应 $x^{-5/2}$。`,
    ],
  ),
  choice(
    'q-pk-11-1-i4-v2', 'pk-11-1', 'intermediate',
    String.raw`瑕积分 $\displaystyle\int_0^1\frac{dx}{x^p(\ln x)^q}$ 收敛的充要条件是`,
    [
      String.raw`$p<1$`,
      String.raw`$p<1$ 且 $q<1$`,
      String.raw`$p<1$，或 $p=1$ 且 $q\ge1$`,
      String.raw`$p>1$`,
    ],
    'B',
    [
      String.raw`当 $p<1$ 时，$x\to0^+$ 端幂次起决定作用；但 $x\to1^-$ 时 $\ln x\sim x-1$，故还须 $q<1$ 才能保证该端可积。当 $p>1$ 时，$x\to0^+$ 端已发散。`,
      String.raw`当 $p=1$ 时，令 $t=-\ln x$，则 $dx/x=-dt$，$\ln x=-t$，积分化为常数倍 $\displaystyle\int_0^{+\infty}t^{-q}\,dt$。$t\to0^+$ 端要求 $q<1$，$t\to+\infty$ 端要求 $q>1$，两个条件不能同时成立，故发散。`,
      String.raw`关键方法：先按幂次 $p$ 分类，并分别检查 $x=0$ 与 $x=1$ 两个端点；临界 $p=1$ 时用对数代换化为 $p$ 积分。`,
      String.raw`易错点：不能只检查 $x=0$。当 $p<1$ 且 $q\ge1$ 时，$x=1$ 端发散；当 $p=1$ 时两端条件矛盾，因此不存在收敛的 $q$。`,
    ],
  ),
  proof(
    'q-pk-c112-11-1-dirichlet-integral', 'pk-11-1', 'advanced',
    String.raw`证明狄利克雷判别法对无穷积分的一个可导版本：设 $f(x)$ 在 $[a,+\infty)$ 上连续，$g(x)$ 在 $[a,+\infty)$ 上连续可导、单调递减且趋于 $0$，且 $\left|\displaystyle\int_a^A f(x)\,dx\right|\le M$ 对一切 $A\ge a$ 成立，则 $\displaystyle\int_a^{+\infty}f(x)g(x)\,dx$ 收敛。`,
    [
      String.raw`对 $\int_a^A fg$ 分部积分，取 $G(x)=\int_a^x f(t)\,dt$。`,
      String.raw`边界项 $G(A)g(A)$ 趋于 $0$，余下积分由 $|G|\le M$ 和 $\int_a^\infty|g'|$ 控制。`,
      String.raw`由柯西收敛原理或绝对收敛性得到结论。`,
    ],
    [
      String.raw`令 $G(x)=\int_a^x f(t)\,dt$，则 $G'=f$，且 $|G(x)|\le M$。分部积分得 $\int_a^A fg=[Gg]_a^A-\int_a^A Gg'\,dx$。`,
      String.raw`因为 $g(A)\to0$ 且 $G(A)$ 有界，所以 $G(A)g(A)\to0$。又 $g$ 单调递减，$g'\le0$，故 $\displaystyle\int_a^\infty|Gg'|\,dx\le M\int_a^\infty|g'|\,dx=M(g(a)-\lim_{x\to\infty}g(x))=Mg(a)<\infty$。`,
      String.raw`因此 $\int_a^\infty Gg'\,dx$ 绝对收敛，结合边界项趋于 $0$，可知 $\int_a^A fg$ 当 $A\to\infty$ 时有极限，即原无穷积分收敛。`,
    ],
    [
      String.raw`关键方法：把有界原积分转化为分部积分后的绝对可积项。`,
      String.raw`易错点：需要 $g$ 单调且趋于 $0$ 两个条件同时使用；仅有 $g\to0$ 不能保证 $\int|g'|$ 可控。`,
    ],
  ),
  solution(
    'q-pk-c112-11-1-euler-beta-integral', 'pk-11-1', 'exam',
    String.raw`计算 $\displaystyle I(a)=\int_0^{+\infty}\frac{x^{a-1}}{1+x}\,dx$，其中 $0<a<1$，并说明 $a$ 超出该范围时积分的敛散性。`,
    [
      String.raw`令 $x=t/(1-t)$，把 $(0,+\infty)$ 化为 $(0,1)$。`,
      String.raw`识别所得积分为 $B(a,1-a)$，再用贝塔—伽马关系与欧拉反射公式。`,
      String.raw`由 $x\to0^+$ 与 $x\to+\infty$ 两端的渐近阶数验证收敛范围。`,
    ],
    [
      String.raw`令 $x=\dfrac{t}{1-t}$，则 $1+x=\dfrac1{1-t}$，$dx=\dfrac{dt}{(1-t)^2}$。当 $x:0\to+\infty$ 时，$t:0\to1$。因此 $I(a)=\int_0^1\left(\dfrac{t}{1-t}\right)^{a-1}(1-t)\dfrac{dt}{(1-t)^2}=\int_0^1t^{a-1}(1-t)^{-a}\,dt=B(a,1-a)$。`,
      String.raw`由贝塔—伽马关系及欧拉反射公式，$I(a)=B(a,1-a)=\Gamma(a)\Gamma(1-a)=\dfrac\pi{\sin\pi a}$。收敛条件正是贝塔函数两个参数为正，即 $0<a<1$。`,
      String.raw`当 $a\le0$ 时，$x\to0^+$ 被积函数至少按 $x^{-1}$ 增长（$a=0$ 时为 $1/[x(1+x)]$），积分发散；当 $a\ge1$ 时，$x\to+\infty$ 被积函数至少按 $1/x$ 衰减（$a=1$ 时为 $1/(1+x)$），积分发散。`,
    ],
    [
      String.raw`关键方法：端点分别对应贝塔函数的两个参数 $a$ 与 $1-a$，因此收敛区间恰为 $0<a<1$。`,
      String.raw`易错点：$a=0$ 和 $a=1$ 都是临界发散情形，不能包含在收敛区间内；若引用 $B(a,1-a)$，必须说明其参数为正。`,
    ],
  ),

  // 11-2 含参变量的正常积分
  blank(
    'q-pk-11-2-b2-v2', 'pk-11-2', 'basic',
    String.raw`$\displaystyle\lim_{y\to0}\int_0^1(x^2+y^2)\,dx=$________。`,
    String.raw`1/3`, String.raw`\dfrac13`, [String.raw`1/3`, String.raw`0.3333333333`],
    [
      String.raw`被积函数 $x^2+y^2$ 在 $[0,1]\times[-1,1]$ 上连续，由含参变量正常积分的连续性，可将极限移入积分号。`,
      String.raw`所以原式 $=\int_0^1x^2\,dx=\dfrac13$。`,
      String.raw`关键方法：连续性保证“极限与积分”交换次序。`,
      String.raw`易错点：$y^2$ 在积分后贡献 $y^2$，其极限为 $0$；不能把 $y^2$ 误当成 $y$ 而残留一次项。`,
    ],
  ),
  choice(
    'q-pk-11-2-i4-v2', 'pk-11-2', 'intermediate',
    String.raw`设 $f(x,y)=\dfrac{2xy^2}{(x^2+y^2)^2}$（$y>0$），则 $\displaystyle\lim_{y\to0^+}\int_0^1f(x,y)\,dx$ 与 $\displaystyle\int_0^1\lim_{y\to0^+}f(x,y)\,dx$ 分别为`,
    [
      String.raw`$1$ 与 $0$`,
      String.raw`$0$ 与 $1$`,
      String.raw`均为 $0$`,
      String.raw`均为 $1$`,
    ],
    'A',
    [
      String.raw`$\int_0^1\dfrac{2xy^2}{(x^2+y^2)^2}dx=\left[-\dfrac{y^2}{x^2+y^2}\right]_0^1=1-\dfrac{y^2}{1+y^2}=\dfrac1{1+y^2}\to1$。`,
      String.raw`对每个固定 $x>0$，$\dfrac{2xy^2}{(x^2+y^2)^2}\sim\dfrac{2y^2}{x^3}\to0$；在 $x=0$ 处函数值恒为 $0$，所以积分号内极限为 $0$。`,
      String.raw`两者不相等，说明连续性条件不满足时不能交换极限与积分。`,
      String.raw`关键方法：含参积分先积后极限与先极限后积分可能不同，需寻找宽度趋于 $0$ 的尖峰区域。`,
      String.raw`易错点：$y\to0^+$ 时峰高趋于 $+\infty$、峰宽为 $y$ 量级，但 $x=0$ 处函数值仍为 $0$；逐点极限不能反映这种集中质量。`,
    ],
  ),
  proof(
    'q-pk-c112-11-2-dominated-convergence', 'pk-11-2', 'advanced',
    String.raw`设 $a<b$，$f(x,y)$ 在 $[a,b]\times(c,d)$ 上连续，且存在常数 $M$ 使 $|f(x,y)|\le M$。证明 $\displaystyle g(y)=\int_a^bf(x,y)\,dx$ 在 $(c,d)$ 上连续，并证明 $\displaystyle\lim_{y\to y_0}g(y)=\int_a^bf(x,y_0)\,dx$。`,
    [
      String.raw`利用一致连续性估计 $|f(x,y)-f(x,y_0)|$。`,
      String.raw`对积分使用 $|g(y)-g(y_0)|\le\int_a^b|f(x,y)-f(x,y_0)|dx$。`,
      String.raw`由 $y\to y_0$ 时上界一致趋于 $0$，得到连续性。`,
    ],
    [
      String.raw`固定 $y_0\in(c,d)$。任给 $\varepsilon>0$，由 $f$ 在闭矩形 $[a,b]\times[y_0-\eta,y_0+\eta]$ 上连续，存在 $\delta>0$，使 $|y-y_0|<\delta$ 时，对一切 $x\in[a,b]$ 都有 $|f(x,y)-f(x,y_0)|<\varepsilon/(b-a)$。`,
      String.raw`于是 $|g(y)-g(y_0)|\le\int_a^b|f(x,y)-f(x,y_0)|dx<\varepsilon$。所以 $g(y)\to g(y_0)=\int_a^bf(x,y_0)dx$。`,
      String.raw`题设有界性条件保证积分存在且估计有效；实际上仅需 $f$ 在相关闭矩形上连续即可。`,
    ],
    [
      String.raw`关键方法：含参正常积分的连续性本质上是二元一致连续性在积分估计中的应用。`,
      String.raw`易错点：不能把 $x$ 与 $y$ 的极限交换而不加条件；本题的关键是 $y\to y_0$ 时误差上界与 $x$ 无关。`,
    ],
  ),
  solution(
    'q-pk-c112-11-2-log-parameter', 'pk-11-2', 'exam',
    String.raw`设 $\displaystyle I(a)=\int_0^{\pi/2}\ln(a^2\cos^2x+\sin^2x)\,dx$，其中 $a>0$。求 $I(a)$。`,
    [
      String.raw`验证 $|r|<1$ 时可作代换，令 $r=a-1$，或直接在 $a=1$ 附近验证被积函数及其 $a$ 偏导连续。`,
      String.raw`对 $a$ 求导，并用 $t=\tan x$ 计算 $I'(a)$。`,
      String.raw`由 $I(1)=0$ 积分定常数。`,
    ],
    [
      String.raw`当 $a>0$ 时，$a^2\cos^2x+\sin^2x>0$。在包含所讨论 $a$ 的闭区间上，被积函数及其对 $a$ 的偏导数连续，故可在积分号下求导：$I'(a)=\int_0^{\pi/2}\dfrac{2a\cos^2x}{a^2\cos^2x+\sin^2x}\,dx$。`,
      String.raw`令 $t=\tan x$，则 $\cos^2x=1/(1+t^2)$，$a^2\cos^2x+\sin^2x=(a^2+t^2)/(1+t^2)$，$dx=dt/(1+t^2)$。因此 $I'(a)=2a\int_0^{+\infty}\dfrac{dt}{(t^2+a^2)(t^2+1)}$。`,
      String.raw`当 $a\ne1$ 时，部分分式给出 $\dfrac1{(t^2+a^2)(t^2+1)}=\dfrac1{a^2-1}\left(\dfrac1{t^2+1}-\dfrac1{t^2+a^2}\right)$。故 $I'(a)=\dfrac{2a}{a^2-1}\left(\dfrac\pi2-\dfrac\pi{2a}\right)=\dfrac\pi{a+1}$。$a=1$ 时直接积分也得 $I'(1)=\pi/2$，与公式一致。`,
      String.raw`所以 $I(a)=\pi\ln(a+1)+C$。又 $I(1)=\int_0^{\pi/2}\ln1\,dx=0$，故 $C=-\pi\ln2$。因此 $I(a)=\pi\ln\dfrac{a+1}{2}$。`,
    ],
    [
      String.raw`关键方法：积分号下求导把对数积分化为有理函数积分，再用特殊值 $I(1)=0$ 定常数。`,
      String.raw`易错点：部分分式的分母是 $a^2-1$，不是 $a-1$；$a=1$ 是公式的可去情形，需单独验证或取极限。`,
    ],
  ),

  // 11-3 含参变量的广义积分与特殊函数
  blank(
    'q-pk-11-3-b2-v2', 'pk-11-3', 'basic',
    String.raw`由 $\Gamma(n+1)=n!$，得 $\Gamma(7)=$________。`,
    '720', String.raw`720`, ['720'],
    [
      String.raw`$\Gamma(7)=6!=720$。也可由递推公式 $\Gamma(\alpha+1)=\alpha\Gamma(\alpha)$ 从 $\Gamma(1)=1$ 逐步计算。`,
      String.raw`关键方法：伽马函数把阶乘推广到非整数，正整数点满足 $\Gamma(n+1)=n!$。`,
      String.raw`易错点：$\Gamma(7)=6!$，不是 $7!$；下标总比阶乘数小 $1$。`,
    ],
  ),
  choice(
    'q-pk-11-3-i4-v2', 'pk-11-3', 'intermediate',
    String.raw`设 $\displaystyle J(t)=\int_0^{+\infty}t\mathrm e^{-tx^2}\,dx$。关于 $J(t)$ 的一致收敛性，下列说法正确的是`,
    [
      String.raw`在 $[c,d]$（$0<c<d$）上不一致，在 $[0,d]$ 上一致`,
      String.raw`在 $[c,d]$（$0<c<d$）上一致，在 $[0,d]$ 上不一致`,
      String.raw`在两个区间上都一致`,
      String.raw`在两个区间上都不一致`,
    ],
    'B',
    [
      String.raw`在 $[c,d]$ 上，$0\le t\mathrm e^{-tx^2}\le d\mathrm e^{-cx^2}$，而 $\int_0^\infty\mathrm e^{-cx^2}dx$ 收敛，由 M 判别法一致收敛。`,
      String.raw`在 $[0,d]$ 上，对任意固定 $A>0$，$\int_A^\infty t\mathrm e^{-tx^2}dx=\int_{\sqrt tA}^\infty\mathrm e^{-u^2}du\to\sqrt\pi/2\ne0$（$t\to0^+$），故不一致收敛。`,
      String.raw`关键方法：参数区间远离 $0$ 时可用统一控制函数；包含 $0$ 时考察尾部积分不趋于 $0$。`,
      String.raw`易错点：$J(0)=0$ 是逐点值，但 $t\to0^+$ 时尾部积分不趋于 $0$，这正是非一致收敛的表现。`,
    ],
  ),
  proof(
    'q-pk-c112-11-3-beta-gamma', 'pk-11-3', 'advanced',
    String.raw`证明贝塔函数与伽马函数的关系：对 $a,b>0$，有 $\displaystyle B(a,b)=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}$。`,
    [
      String.raw`从 $\Gamma(a)\Gamma(b)$ 的二重积分表示出发，令 $u=st,\ v=s(1-t)$。`,
      String.raw`计算雅可比行列式，并将 $u,v>0$ 变为 $s>0,\ 0<t<1$。`,
      String.raw`分离变量积分，识别 $B(a,b)$ 与 $\Gamma(a+b)$。`,
    ],
    [
      String.raw`$\Gamma(a)\Gamma(b)=\int_0^\infty\int_0^\infty u^{a-1}v^{b-1}\mathrm e^{-(u+v)}\,du\,dv$。令 $u=st,\ v=s(1-t)$，其中 $s>0,\ 0<t<1$。`,
      String.raw`雅可比行列式为 $\left|\dfrac{\partial(u,v)}{\partial(s,t)}\right|=s$，且 $u+v=s$，$u^{a-1}v^{b-1}=s^{a+b-2}t^{a-1}(1-t)^{b-1}$。`,
      String.raw`被积函数非负，且两端积分均由 $\Gamma(a),\Gamma(b)$ 的收敛性保证为有限值，故可先截断积分区域再作变量代换并取极限。于是 $\Gamma(a)\Gamma(b)=\int_0^\infty s^{a+b-1}\mathrm e^{-s}\,ds\int_0^1t^{a-1}(1-t)^{b-1}\,dt=\Gamma(a+b)B(a,b)$。`,
      String.raw`由于 $\Gamma(a+b)>0$，两边同除即得 $B(a,b)=\Gamma(a)\Gamma(b)/\Gamma(a+b)$。`,
    ],
    [
      String.raw`关键方法：用 $u+v=s$ 与 $u/(u+v)=t$ 把两个伽马积分变成可分离变量。`,
      String.raw`易错点：雅可比绝对值是 $s$，不是 $1/s$；指数 $s^{a+b-1}$ 来自 $s^{a+b-2}$ 再乘雅可比 $s$。`,
    ],
  ),
  solution(
    'q-pk-c112-11-3-log-square-integral', 'pk-11-3', 'exam',
    String.raw`利用含参积分计算 $\displaystyle I=\int_0^{+\infty}\frac{(\ln x)^2}{1+x^2}\,dx$。`,
    [
      String.raw`令 $F(a)=\int_0^\infty x^{a-1}/(1+x^2)\,dx$，先确定其收敛范围。`,
      String.raw`用 $x^2=t$ 将 $F(a)$ 化为贝塔函数，求出 $F(a)$。`,
      String.raw`注意 $I=F''(1)$，对所得三角函数式求二阶导数。`,
    ],
    [
      String.raw`当 $0<a<2$ 时，$x\to0^+$ 与 $x\to+\infty$ 两端分别要求 $a>0$ 与 $a<2$，故 $F(a)$ 在 $(0,2)$ 内定义。令 $t=x^2$，则 $F(a)=\dfrac12\int_0^\infty t^{a/2-1}/(1+t)\,dt$。`,
      String.raw`由 $11.1$ 节的经典积分 $\int_0^\infty t^{s-1}/(1+t)\,dt=\pi/\sin\pi s$（$0<s<1$），取 $s=a/2$，得 $F(a)=\dfrac\pi2\csc\dfrac{\pi a}{2}$。`,
      String.raw`在 $a=1$ 的小邻域内取 $0<\varepsilon<1/2$，则 $\left|\dfrac{x^{a-1}(\ln x)^2}{1+x^2}\right|\le x^{-\varepsilon}(\ln x)^2$（$0<x\le1$），且当 $x\ge1$ 时不超过 $x^{-2+\varepsilon}(\ln x)^2$；这两个控制函数在相应端点都可积。故由含参广义积分的求导定理，$F'(a)$ 与 $F''(a)$ 可在积分号下求得，从而 $I=F''(1)$。`,
      String.raw`设 $u=\pi a/2$，则 $F(a)=\dfrac\pi2\csc u$。$F''(a)=\dfrac\pi2\left(\dfrac\pi2\right)^2\csc u(\cot^2u+\csc^2u)$。代入 $a=1$，$u=\pi/2$，$\csc u=1,\ \cot u=0$，得 $I=\dfrac{\pi^3}{8}$。`,
    ],
    [
      String.raw`关键方法：把对数平方看作参数导数，将困难积分转为贝塔函数在参数点的二阶导数。`,
      String.raw`易错点：$F''(1)$ 确实产生 $(\ln x)^2$，因为 $\partial_a^2x^{a-1}=x^{a-1}(\ln x)^2$；求导时还要乘 $(\pi/2)^2$。`,
    ],
  ),

  // C.1.3 勘误修订版
  {
    ...choice(
      'q-pk-11-3-i4-v3', 'pk-11-3', 'intermediate',
      String.raw`设 $\displaystyle J(t)=\int_0^{+\infty}t\mathrm e^{-tx^2}\,dx$。关于 $J(t)$ 的一致收敛性，下列说法正确的是`,
      [
        String.raw`在 $[c,d]$（$0<c<d$）上不一致，在 $[0,d]$ 上一致`,
        String.raw`在 $[c,d]$（$0<c<d$）上一致，在 $[0,d]$ 上不一致`,
        String.raw`在两个区间上都一致`,
        String.raw`在两个区间上都不一致`,
      ],
      'C',
      [
        String.raw`在 $[c,d]$ 上，$0\le t\mathrm e^{-tx^2}\le d\mathrm e^{-cx^2}$，而 $\displaystyle\int_0^\infty d\mathrm e^{-cx^2}dx=\dfrac{d\sqrt\pi}{2\sqrt c}<+\infty$，由 M 判别法一致收敛。`,
        String.raw`在 $[0,d]$ 上考察尾积分。令 $u=\sqrt t\,x$，得 $R_A(t)=\displaystyle\int_A^{+\infty}t\mathrm e^{-tx^2}dx=\sqrt t\int_{A\sqrt t}^{+\infty}\mathrm e^{-u^2}du$（$t>0$），且 $R_A(0)=0$。`,
        String.raw`分两种情形估计。若 $t\le1/A$，则 $R_A(t)\le\sqrt t\cdot\dfrac{\sqrt\pi}{2}\le\dfrac{\sqrt\pi}{2\sqrt A}$；若 $t>1/A$，则 $A\sqrt t>\sqrt A$，且当 $u\ge\sqrt A$ 时 $\mathrm e^{-u^2}\le\mathrm e^{-u\sqrt A}$，故 $R_A(t)\le\sqrt d\displaystyle\int_{\sqrt A}^{+\infty}\mathrm e^{-u\sqrt A}du=\dfrac{\sqrt d\,\mathrm e^{-A}}{\sqrt A}$。`,
        String.raw`因此 $\sup_{0\le t\le d}R_A(t)\le\max\left\{\dfrac{\sqrt\pi}{2\sqrt A},\ \dfrac{\sqrt d\,\mathrm e^{-A}}{\sqrt A}\right\}\to0\quad(A\to+\infty)$，即在 $[0,d]$ 上也一致收敛。故两个区间上都一致，选 C。`,
        String.raw`附注：$J(t)=\sqrt t\displaystyle\int_0^{+\infty}\mathrm e^{-u^2}du=\dfrac{\sqrt\pi}{2}\sqrt t$，$t\to0^+$ 时 $J(t)\to0$，与一致收敛相容；原解把 $\int_{A\sqrt t}^\infty\mathrm e^{-u^2}du$ 误当成尾积分，漏掉了因子 $\sqrt t$。`,
      ],
    ),
    revision: 3,
  },
]
