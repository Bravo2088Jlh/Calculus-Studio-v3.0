import type { Exercise } from '../types'
import { blank, choice, proof, solution } from '../upgradeBuilders'

export const upgrades: Exercise[] = [
  // 10-1 数项级数的概念与性质
  choice(
    'q-pk-10-1-b1-v2', 'pk-10-1', 'basic',
    String.raw`用裂项相消法可得 $\displaystyle\sum_{n=1}^{\infty}\frac1{n(n+1)(n+2)}=$`,
    [String.raw`$\dfrac16$`, String.raw`$\dfrac14$`, String.raw`$\dfrac13$`, String.raw`$\dfrac12$`],
    'B',
    [
      String.raw`裂项：$\dfrac1{n(n+1)(n+2)}=\dfrac12\left[\dfrac1{n(n+1)}-\dfrac1{(n+1)(n+2)}\right]$。`,
      String.raw`前 $N$ 项和为 $S_N=\dfrac12\left[\dfrac1{1\cdot2}-\dfrac1{(N+1)(N+2)}\right]$，令 $N\to\infty$ 得 $S=\dfrac14$。`,
      String.raw`关键方法：二阶分母相邻乘积裂项后，部分和只剩首尾两项。`,
      String.raw`易错点：裂项系数是 $1/2$，不是 $1$；若漏掉系数会错得 $1/2$。`,
    ],
  ),
  choice(
    'q-pk-10-1-i2-v2', 'pk-10-1', 'intermediate',
    String.raw`设 $p$ 为实常数，则级数 $\displaystyle\sum_{n=1}^{\infty}\left[\left(1+\frac1n\right)^p-1\right]$ 的敛散性为`,
    [
      String.raw`$p>1$ 时收敛，$p\le1$ 时发散`,
      String.raw`$p\ne0$ 时发散，$p=0$ 时收敛于 $0$`,
      String.raw`对任意 $p$ 都收敛`,
      String.raw`对任意 $p$ 都发散`,
    ],
    'B',
    [
      String.raw`当 $n\to\infty$ 时，$\left(1+\dfrac1n\right)^p-1=\dfrac pn+O(n^{-2})$。`,
      String.raw`若 $p\ne0$，通项与 $p/n$ 同阶，故级数与调和级数同敛散，发散；若 $p=0$，通项恒为 $0$，级数收敛于 $0$。`,
      String.raw`关键方法：用二项式渐近展开找到通项的主项 $p/n$，再用极限比较判别法。`,
      String.raw`易错点：不能因为括号内趋于 $1$ 就认为级数收敛；真正决定敛散的是括号外展开后的一阶项 $p/n$。`,
    ],
  ),
  {
    ...proof(
      'q-pk-c112-10-1-cauchy-loglog', 'pk-10-1', 'advanced',
      String.raw`用柯西收敛原理证明级数 $\displaystyle\sum_{n=2}^{\infty}\frac1{n\ln n}$ 发散。`,
      [
        String.raw`反设级数收敛，则对 $\varepsilon_0=1$ 存在 $N$，使任意 $n>N$ 和正整数 $p$ 都有 $\displaystyle\sum_{k=n+1}^{n+p}\frac1{k\ln k}<1$。`,
        String.raw`取 $p=\left\lceil(n+1)^{\mathrm e}\right\rceil-n$，让片段右端恰好越过 $(n+1)^{\mathrm e}$。`,
        String.raw`用积分比较 $\displaystyle\sum_{k=n+1}^{n+p}\frac1{k\ln k}\ge\int_{n+1}^{n+p+1}\frac{dx}{x\ln x}$，得片段和不小于 $1$，与柯西条件矛盾。`,
      ],
      [
        String.raw`反设级数收敛。由柯西收敛原理，对 $\varepsilon_0=1$，存在 $N$，使当 $n>N$ 时，对任意正整数 $p$ 都有 $\displaystyle\sum_{k=n+1}^{n+p}\frac1{k\ln k}<1$。`,
        String.raw`取 $n>N$ 且 $n\ge2$，令 $p=\left\lceil(n+1)^{\mathrm e}\right\rceil-n$（正整数）。因 $\dfrac1{x\ln x}$ 在 $[2,+\infty)$ 上单调递减，当 $k\ge n+1\ge3$ 时 $\dfrac1{k\ln k}\ge\displaystyle\int_k^{k+1}\frac{dx}{x\ln x}$。`,
        String.raw`对 $k=n+1,\dots,n+p$ 求和得 $\displaystyle\sum_{k=n+1}^{n+p}\frac1{k\ln k}\ge\int_{n+1}^{n+p+1}\frac{dx}{x\ln x}=\ln\ln(n+p+1)-\ln\ln(n+1)$。`,
        String.raw`由 $n+p+1\ge(n+1)^{\mathrm e}$ 得 $\ln(n+p+1)\ge\mathrm e\ln(n+1)$，于是 $\ln\ln(n+p+1)\ge1+\ln\ln(n+1)$，即片段和 $\ge1$，与柯西条件中小于 $1$ 矛盾。故级数发散。`,
      ],
      [
        String.raw`关键方法：柯西原理只需找到一组 $n,p$ 使片段和不小于 $\varepsilon_0$；关键是取随 $n$ 增长的 $p$，使片段覆盖到 $(n+1)^{\mathrm e}$ 这一量级，从而用积分比较得到与 $n$ 无关的下界。`,
        String.raw`易错点：片段长度不足时下界会随 $n$ 趋于 $0$；例如取 $p=n^2$ 只能得到 $\dfrac{1}{2\ln(2n^2)}\to0$，无法与固定的 $\varepsilon_0$ 比较。`,
      ],
    ),
    erratum: '【C.1.3 勘误】原证取 $p=n^2$，所得下界 $\\frac{1}{2\\ln(2n^2)}\\to0$，不能与 $\\varepsilon_0$ 比较（原解析误称其趋于 $+\\infty$）。现改取 $p=\\lceil(n+1)^{\\mathrm{e}}\\rceil-n$，用积分比较得片段和 $\\ge1$。结论不变。',
  },
  solution(
    'q-pk-c112-10-1-sum-function-limit', 'pk-10-1', 'exam',
    String.raw`设 $\displaystyle S(x)=\sum_{n=1}^{\infty}\frac{x^n}{n(n+1)}$。(1) 求 $|x|<1$ 时的和函数；(2) 求 $\displaystyle\lim_{x\to1^-}S(x)$，并由此计算 $\displaystyle\sum_{n=1}^{\infty}\frac1{n(n+1)}$。`,
    [
      String.raw`利用 $\dfrac1{n(n+1)}=\dfrac1n-\dfrac1{n+1}$ 拆分级数。`,
      String.raw`使用 $\sum x^n/n=-\ln(1-x)$ 和 $\sum x^n/(n+1)=[-\ln(1-x)-x]/x$。`,
      String.raw`化简后用洛必达法则或泰勒展开求 $x\to1^-$ 的极限。`,
    ],
    [
      String.raw`对 $|x|<1$，$S(x)=\sum_{n=1}^{\infty}\dfrac{x^n}{n}-\sum_{n=1}^{\infty}\dfrac{x^n}{n+1}$。`,
      String.raw`第一和为 $-\ln(1-x)$。第二和为 $\dfrac1x\sum_{m=2}^{\infty}\dfrac{x^m}{m}=\dfrac{-\ln(1-x)-x}{x}$。`,
      String.raw`当 $x\ne0$ 时，$S(x)=-\ln(1-x)-\dfrac{-\ln(1-x)-x}{x}=1+\left(\dfrac1x-1\right)\ln(1-x)$；在 $x=0$ 处由原级数得 $S(0)=0$，上述式子在该点取连续延拓。`,
      String.raw`当 $x\to1^-$ 时，$(1/x-1)\ln(1-x)=\dfrac{x-1}{x}\ln(1-x)\to0$，故极限为 $1$。由阿贝尔定理（或数项级数收敛），$\sum_{n=1}^{\infty}1/[n(n+1)]=\lim_{x\to1^-}S(x)=1$。`,
    ],
    [
      String.raw`关键方法：把数项级数嵌入幂级数，通过和函数在端点的极限求级数和。`,
      String.raw`易错点：拆分后第二个级数从 $m=2$ 开始，必须补回 $x$；在 $x=0$ 时公式有可去奇点，但本题只取 $x\to1^-$。`,
    ],
  ),

  // 10-2 正项级数及其判别法
  blank(
    'q-pk-10-2-b2-v2', 'pk-10-2', 'basic',
    String.raw`设 $u_n=\dfrac{n!}{n^n}$，则 $\displaystyle\lim_{n\to\infty}\frac{u_{n+1}}{u_n}=$________。`,
    String.raw`1/e`, String.raw`\dfrac1{\mathrm e}`, [String.raw`1/e`, String.raw`e^-1`, String.raw`exp(-1)`, String.raw`0.3678794412`],
    [
      String.raw`$\dfrac{u_{n+1}}{u_n}=\dfrac{(n+1)!}{(n+1)^{n+1}}\cdot\dfrac{n^n}{n!}=\left(\dfrac{n}{n+1}\right)^n=\left(1+\dfrac1n\right)^{-n}$。`,
      String.raw`因此极限为 $\mathrm e^{-1}=1/\mathrm e$。`,
      String.raw`关键方法：先化简阶乘与幂的比值，再识别重要极限 $\left(1+\dfrac1n\right)^n\to\mathrm e$。`,
      String.raw`易错点：比值是 $\left(1+\dfrac1n\right)^{-n}$，不是 $\left(1+\dfrac1n\right)^n$，否则会错得 $\mathrm e$。`,
    ],
  ),
  choice(
    'q-pk-10-2-i3-v2', 'pk-10-2', 'intermediate',
    String.raw`级数 $\displaystyle\sum_{n=1}^{\infty}\frac{(n!)^2}{(2n)!}$ 的敛散性及依据是`,
    [
      String.raw`收敛，因为比值极限为 $\dfrac14<1$`,
      String.raw`发散，因为比值极限为 $1$`,
      String.raw`收敛，因为通项小于 $\dfrac1n$`,
      String.raw`发散，因为通项不趋于 $0$`,
    ],
    'A',
    [
      String.raw`令 $u_n=(n!)^2/(2n)!$，则 $\dfrac{u_{n+1}}{u_n}=\dfrac{(n+1)^2}{(2n+2)(2n+1)}=\dfrac{n+1}{2(2n+1)}\to\dfrac14$。`,
      String.raw`由比值判别法，极限小于 $1$，故级数收敛。`,
      String.raw`关键方法：阶乘比值用相邻项相消化简，再取比值极限。`,
      String.raw`易错点：$(2n+2)!=(2n+2)(2n+1)(2n)!$，不能只约去一个因子；通项趋于 $0$ 是必要条件，不能据此判定收敛。`,
    ],
  ),
  proof(
    'q-pk-c112-10-2-raabe', 'pk-10-2', 'advanced',
    String.raw`设 $u_n>0$，且 $\dfrac{u_{n+1}}{u_n}=1-\dfrac{a}{n}+O(n^{-2})$。证明：当 $a>1$ 时 $\sum u_n$ 收敛；当 $0<a\le1$ 时 $\sum u_n$ 发散。`,
    [
      String.raw`把 $O(n^{-2})$ 的估计写为 $|r_n|\le C/n^2$。`,
      String.raw`当 $a>1$ 时取 $a/2<p<a$，证明充分大的 $n$ 有 $u_{n+1}/u_n\le((n+1)/n)^{-p}$。`,
      String.raw`当 $0<a<1$ 时取 $a<p<1$，证明充分大的 $n$ 有 $u_{n+1}/u_n\ge((n+1)/n)^{-p}$；当 $a=1$ 时对比值取对数，证明 $u_n\sim C/n$。`,
    ],
    [
      String.raw`由假设，存在 $C$，使充分大的 $n$ 有 $\left|\dfrac{u_{n+1}}{u_n}-1+\dfrac an\right|\le\dfrac C{n^2}$。`,
      String.raw`若 $a>1$，取 $a/2<p<a$。充分大的 $n$ 满足 $1-\dfrac an+\dfrac C{n^2}\le1-\dfrac pn\le\left(1+\dfrac1n\right)^{-p}$，故 $u_{n+1}/u_n\le((n+1)/n)^{-p}$。令 $v_n=n^pu_n$，则 $v_{n+1}/v_n=(u_{n+1}/u_n)((n+1)/n)^p\le1$，所以 $v_n$ 单调不增且有下界 $0$。取足够大的 $N$，对 $n\ge N$ 有 $u_n=n^{-p}v_n\le N^pv_Nn^{-p}$。因 $p>1$，$\sum u_n$ 收敛。`,
      String.raw`若 $0<a<1$，取 $a<p<1$。因为 $(1+1/n)^{-p}=1-p/n+O(n^{-2})$ 且 $p>a$，充分大的 $n$ 有 $1-\dfrac an+\dfrac C{n^2}\ge\left(1+\dfrac1n\right)^{-p}$。于是 $v_{n+1}\ge v_n$，其中 $v_n=n^pu_n$，故 $v_n\ge v_N>0$，从而 $u_n\ge v_Nn^{-p}$。因 $p<1$，$\sum u_n$ 发散。`,
      String.raw`若 $a=1$，则 $\ln\dfrac{u_{n+1}}{u_n}=\ln\left(1-\dfrac1n+O(n^{-2})\right)=-\dfrac1n+O(n^{-2})$。从 $N$ 到 $n$ 求和，得 $\ln u_n=-\ln n+C+o(1)$，所以 $u_n\sim C_0/n$（$C_0>0$）。故 $\sum u_n$ 与调和级数同敛散，发散。`,
    ],
    [
      String.raw`关键方法：拉阿伯判别法把比值展开中的 $1-a/n$ 与 $p$ 级数比较。`,
      String.raw`易错点：$a>1$ 时选的 $p$ 必须同时满足 $p<a$ 和 $p>1$；$0<a<1$ 时则应选 $a<p<1$；$a=1$ 需对比值取对数，不能直接归入 $p<1$ 的比较。`,
    ],
  ),
  solution(
    'q-pk-c112-10-2-parameter-integral-test', 'pk-10-2', 'exam',
    String.raw`设 $p$ 为实参数，讨论级数 $\displaystyle\sum_{n=2}^{\infty}\frac{(\ln n)^q}{n^p}$（$q$ 为固定实数）的敛散性，并说明 $p=1$ 时的临界情形。`,
    [
      String.raw`当 $p\ne1$ 时，用 $p$ 级数作比较，注意对数因子的增长速度。`,
      String.raw`当 $p>1$ 时，证明 $(\ln n)^q\le C_\varepsilon n^\varepsilon$，取 $0<\varepsilon<p-1$。`,
      String.raw`当 $p<1$ 或 $p=1$ 时，利用对数函数增长缓慢给出下界并比较。`,
    ],
    [
      String.raw`若 $p>1$，任取 $0<\varepsilon<p-1$。由于 $\dfrac{(\ln n)^q}{n^\varepsilon}\to0$（对数增长慢于任意正幂），存在 $C$ 使 $(\ln n)^q\le Cn^\varepsilon$。于是 $0\le\dfrac{(\ln n)^q}{n^p}\le C n^{-(p-\varepsilon)}$，且 $p-\varepsilon>1$，故级数收敛。`,
      String.raw`若 $p<1$，取 $0<\varepsilon<1-p$。充分大的 $n$ 有 $(\ln n)^q\ge c n^{-\varepsilon}$（$c>0$），故通项至少为 $c n^{-(p+\varepsilon)}$，而 $p+\varepsilon<1$，所以级数发散。`,
      String.raw`若 $p=1$，则 $q=0$ 时是调和级数，发散；$q\ne0$ 时，$\dfrac{(\ln n)^q}{\ln n}=(\ln n)^{q-1}$。当 $q>1$ 时该比值趋于 $+\infty$，通项大于 $1/n$；当 $q<1$ 时用积分判别法，$\displaystyle\int_2^\infty\frac{(\ln x)^q}{x}\,dx=\int_{\ln2}^\infty u^q\,du$ 发散。因此 $p=1$ 时对任意固定 $q$ 都发散。`,
    ],
    [
      String.raw`关键方法：先由幂次 $p$ 判断主项，再用“对数慢于任何正幂”控制对数因子。`,
      String.raw`易错点：不能把 $(\ln n)^q$ 当成常数；在 $p=1$ 时它不足以改变发散性，无论 $q$ 取何固定实数值。`,
    ],
  ),

  // 10-3 交错级数与任意项级数
  choice(
    'q-pk-10-3-b1-v2', 'pk-10-3', 'basic',
    String.raw`级数 $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{\sqrt n}$ 是`,
    [
      String.raw`绝对收敛的`,
      String.raw`发散的`,
      String.raw`条件收敛的`,
      String.raw`无法判断敛散性的`,
    ],
    'C',
    [
      String.raw`$1/\sqrt n$ 单调递减趋于 $0$，由莱布尼茨判别法，原交错级数收敛。`,
      String.raw`但绝对值级数为 $\sum n^{-1/2}$，是 $p=1/2\le1$ 的 $p$ 级数，发散。因此原级数条件收敛。`,
      String.raw`关键方法：先判断交错级数本身，再去掉交错符号判断绝对收敛。`,
      String.raw`易错点：莱布尼茨判别法只给条件收敛或绝对收敛中的“收敛”部分，不能省略绝对值级数的检验。`,
    ],
  ),
  choice(
    'q-pk-10-3-i2-v2', 'pk-10-3', 'intermediate',
    String.raw`级数 $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^n}{n}\sin\frac1{n^2}$ 的敛散性为`,
    [
      String.raw`条件收敛`,
      String.raw`绝对收敛`,
      String.raw`发散`,
      String.raw`敛散性无法确定`,
    ],
    'B',
    [
      String.raw`当 $n\to\infty$ 时，$\sin(1/n^2)\sim1/n^2$，故 $\left|\dfrac{(-1)^n}{n}\sin\dfrac1{n^2}\right|\sim\dfrac1{n^3}$。`,
      String.raw`$\sum n^{-3}$ 收敛，由极限比较判别法，绝对值级数收敛，所以原级数绝对收敛。`,
      String.raw`关键方法：看到正弦小量先作等价无穷小替代，将通项化为 $n^{-3}$ 量级。`,
      String.raw`易错点：不能一见到 $(-1)^n$ 就判条件收敛；本题的绝对值衰减阶数为 $3$，足以绝对收敛。`,
    ],
  ),
  proof(
    'q-pk-c112-10-3-dirichlet-test', 'pk-10-3', 'advanced',
    String.raw`证明狄利克雷判别法：若 $\{a_n\}$ 单调递减趋于 $0$，且数列 $b_n$ 的部分和 $B_n=\sum_{k=1}^n b_k$ 有界，则级数 $\sum a_nb_n$ 收敛。`,
    [
      String.raw`使用阿贝尔 变换：$\sum_{k=1}^n a_kb_k=a_nB_n+\sum_{k=1}^{n-1}(a_k-a_{k+1})B_k$。`,
      String.raw`由 $B_k$ 有界和 $a_k-a_{k+1}\ge0$，证明第一个和一致绝对收敛。`,
      String.raw`再用柯西收敛原理证明第二个和满足柯西条件。`,
    ],
    [
      String.raw`阿贝尔 变换给出 $\sum_{k=1}^n a_kb_k=a_nB_n+\sum_{k=1}^{n-1}(a_k-a_{k+1})B_k$。设 $|B_k|\le M$，则 $|a_nB_n|\le Ma_n\to0$。`,
      String.raw`由于 $a_k-a_{k+1}\ge0$ 且 $\sum_{k=1}^{\infty}(a_k-a_{k+1})=a_1$，级数 $\sum(a_k-a_{k+1})B_k$ 绝对收敛。因此 $\sum a_kb_k$ 的部分和等于一个趋于零的项与一个收敛级数部分和之和，故收敛。`,
      String.raw`等价地，由柯西原理，任给 $\varepsilon>0$，先取 $N$ 使 $Ma_N<\varepsilon/2$，再取足够大的 $N$ 使 $\sum_{k=N}^{n-1}(a_k-a_{k+1})M=M(a_N-a_n)<\varepsilon/2$，两段合并即满足柯西条件。`,
    ],
    [
      String.raw`关键方法：阿贝尔 变换把带有有界部分和的 $b_k$ 转化为非负可求和权重 $a_k-a_{k+1}$。`,
      String.raw`易错点：必须同时使用 $a_n\to0$ 和 $a_n$ 单调性；仅有 $a_n\to0$ 而部分和有界，不足以保证 $\sum a_nb_n$ 收敛。`,
    ],
  ),
  solution(
    'q-pk-c112-10-3-riemann-rearrangement', 'pk-10-3', 'exam',
    String.raw`构造交错调和级数 $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}n$ 的一种重排，使其收敛于 $\ln2$，并证明你的构造确实收敛到该值。`,
    [
      String.raw`从部分和 $0$ 开始，依次取尚未使用的正项 $1,1/3,1/5,\ldots$，使部分和首次超过 $\ln2$。`,
      String.raw`再依次取尚未使用的负项 $-1/2,-1/4,-1/6,\ldots$，直到部分和降至 $\ln2$ 或以下；然后重复这两个步骤。`,
      String.raw`证明正项段和负项段交替跨过目标值，且每次跨越所用的末项都趋于尾部，故摆动幅度趋于 $0$。`,
    ],
    [
      String.raw`设 $L=\ln2$，初始部分和为 $0<L$。第一阶段依次取尚未使用的正项 $1,1/3,1/5,\ldots$，直到部分和首次超过 $L$。`,
      String.raw`第二阶段依次取尚未使用的负项 $-1/2,-1/4,-1/6,\ldots$，直到部分和降至 $L$ 或以下。以后重复：先取正项跨过 $L$，再取负项跨回 $L$ 下方。正项调和级数与负项调和级数的绝对值都发散，而各项都趋于 $0$，所以每个阶段都能在有限步内完成，且按原顺序不重复地取遍全部正项和负项。`,
      String.raw`记第 $k$ 个正项段末的部分和为 $P_k>L$，随后负项段末的部分和为 $N_k\le L$。正项段内的部分和不超过 $P_k$ 且不低于 $N_{k-1}$，负项段内的部分和不低于 $N_k$ 且不超过 $P_k$，故整个重排的部分和始终在相邻的 $N_k$ 与 $P_k$ 之间摆动。`,
      String.raw`向上跨越 $L$ 的幅度不超过该正项段最后加入的正项，负项段把部分和拉到 $L$ 下方的幅度也不超过该段最后加入的负项的绝对值。当阶段趋于后段时，这两个末项都趋于 $0$，故 $P_k-L\to0$ 且 $L-N_k\to0$。于是 $P_k-N_k\to0$，夹逼可知重排级数收敛于 $L=\ln2$。`,
    ],
    [
      String.raw`关键方法：黎曼重排定理的构造性证明——正项使部分和越过目标，负项把部分和拉回目标下方。`,
      String.raw`易错点：重排必须保留每一个正项和负项且不重复；若每次随意增加固定多个负项，不能保证部分和始终夹住目标值。`,
    ],
  ),

  // 10-4 函数项级数的一致收敛
  blank(
    'q-pk-10-4-b2-v2', 'pk-10-4', 'basic',
    String.raw`函数项级数 $\displaystyle\sum_{n=1}^{\infty}(x^n-x^{n-1})$ 在 $(-1,1)$ 上的和函数为 $S(x)=$________。`,
    '-1', String.raw`-1`, ['-1'],
    [
      String.raw`前 $N$ 项和为 $S_N(x)=(x-1)+(x^2-x)+\cdots+(x^N-x^{N-1})=x^N-1$。`,
      String.raw`当 $|x|<1$ 时 $x^N\to0$，故 $S(x)=\lim_{N\to\infty}S_N(x)=-1$。`,
      String.raw`关键方法：相邻幂次相消，把函数项级数化为等比数列的部分和。`,
      String.raw`易错点：该等式只在 $|x|<1$ 成立；在 $x=1$ 时通项为 $0$，和为 $0$，不能把 $-1$ 外推到端点。`,
    ],
  ),
  choice(
    'q-pk-10-4-i1-v2', 'pk-10-4', 'intermediate',
    String.raw`函数序列 $f_n(x)=\dfrac{nx}{1+n^2x^2}$ 在 $[0,1]$ 上`,
    [
      String.raw`一致收敛于 $0$`,
      String.raw`逐点收敛于 $0$，但不一致收敛`,
      String.raw`逐点收敛于 $\dfrac12$`,
      String.raw`对每个 $x$ 都不收敛`,
    ],
    'B',
    [
      String.raw`对每个固定 $x\in[0,1]$，当 $n\to\infty$ 时 $f_n(x)\sim1/(nx)\to0$（$x=0$ 时恒为 $0$），故逐点极限为 $0$。`,
      String.raw`取 $x_n=1/n\in[0,1]$，则 $f_n(x_n)=\dfrac1{2}$，不趋于 $0$，故不一致收敛。`,
      String.raw`关键方法：用点列法寻找峰值为常数的位置，是证明不一致收敛的常用手段。`,
      String.raw`易错点：逐点收敛只固定 $x$ 后再令 $n\to\infty$，不一致收敛允许 $x_n$ 随 $n$ 变化。`,
    ],
  ),
  proof(
    'q-pk-c112-10-4-uniform-continuity', 'pk-10-4', 'advanced',
    String.raw`设函数序列 $f_n$ 在区间 $I$ 上一致收敛于 $f$，且每个 $f_n$ 在 $I$ 上连续。证明 $f$ 在 $I$ 上连续。`,
    [
      String.raw`固定 $x_0\in I$，用一致收敛把 $f(x)$ 与 $f_n(x)$ 的差控制为同一个 $\varepsilon/3$。`,
      String.raw`再利用 $f_n$ 在 $x_0$ 连续，选择邻域使 $|f_n(x)-f_n(x_0)|<\varepsilon/3$。`,
      String.raw`用三角不等式合并三段误差。`,
    ],
    [
      String.raw`由一致收敛，任给 $\varepsilon>0$，存在 $N$，使当 $n\ge N$ 时，对一切 $x\in I$ 都有 $|f_n(x)-f(x)|<\varepsilon/3$。固定这样的 $n=N$。`,
      String.raw`因为 $f_N$ 在 $x_0$ 连续，存在邻域 $U$，使 $x\in U\cap I$ 时 $|f_N(x)-f_N(x_0)|<\varepsilon/3$。`,
      String.raw`于是 $|f(x)-f(x_0)|\le|f(x)-f_N(x)|+|f_N(x)-f_N(x_0)|+|f_N(x_0)-f(x_0)|<\varepsilon$。故 $f$ 在 $x_0$ 连续。由 $x_0$ 任意，$f$ 在 $I$ 上连续。`,
    ],
    [
      String.raw`关键方法：一致收敛保证可以选取同一个 $f_N$ 同时控制定义域上所有点的误差。`,
      String.raw`易错点：若只有逐点收敛，选出的 $N$ 可能依赖 $x$，无法完成上述三角不等式证明。`,
    ],
  ),
  solution(
    'q-pk-c112-10-4-sawtooth-series', 'pk-10-4', 'exam',
    String.raw`对 $0<x<2\pi$，求函数项级数 $\displaystyle S(x)=\sum_{n=1}^{\infty}\frac{\sin nx}{n}$ 的和函数，并说明它在任何闭区间 $[\delta,2\pi-\delta]$（$0<\delta<\pi$）上一致收敛。`,
    [
      String.raw`先对 $|r|<1$ 求 $\sum r^n\sin nx$，利用复指数等比级数或两式相加。`,
      String.raw`令 $r\to1^-$，利用阿贝尔定理得到 $S(x)$。`,
      String.raw`在 $[\delta,2\pi-\delta]$ 上用狄利克雷判别法证明一致收敛。`,
    ],
    [
      String.raw`对 $0<r<1$，先求 $\sum_{n=1}^{\infty}r^n\sin nx=\dfrac{r\sin x}{1-2r\cos x+r^2}$。再对 $r$ 积分，利用 $\displaystyle\sum_{n=1}^{\infty}\frac{r^n}{n}\sin nx=\int_0^r\frac{\sin x}{1-2t\cos x+t^2}\,dt$。`,
      String.raw`计算积分得 $\displaystyle\sum_{n=1}^{\infty}\frac{r^n}{n}\sin nx=\arctan\frac{r\sin x}{1-r\cos x}$。固定 $0<x<2\pi$，令 $r\to1^-$。当 $0<x<\pi$ 时，$\dfrac{\sin x}{1-\cos x}=\cot\dfrac x2$，故极限为 $\arctan\left(\cot\dfrac x2\right)=\dfrac\pi2-\dfrac x2$；当 $\pi<x<2\pi$ 时，同理取主值可得同一表达式 $\dfrac{\pi-x}{2}$。因此 $S(x)=\dfrac{\pi-x}{2}$。`,
      String.raw`在 $[\delta,2\pi-\delta]$ 上，$\sin(x/2)\ge\sin(\delta/2)>0$，故 $\left|\sum_{n=1}^N\sin nx\right|=\left|\dfrac{\sin(Nx/2)\sin(x/2)}{\sin(x/2)}\right|\le\dfrac1{\sin(\delta/2)}$ 有界，且 $1/n$ 单调趋于 $0$。由狄利克雷判别法的一致形式，级数在该闭区间上一致收敛。`,
    ],
    [
      String.raw`关键方法：阿贝尔参数 $r^n$ 既用于求和，也把端点附近的奇异性隔开；一致收敛再用部分和有界的狄利克雷判别法。`,
      String.raw`易错点：直接令 $r=1$ 后对几何级数公式取极限时，分母在 $x=0,2\pi$ 附近趋零；必须限制在远离端点的区间。`,
    ],
  ),

  // 10-5 幂级数
  choice(
    'q-pk-10-5-b1-v2', 'pk-10-5', 'basic',
    String.raw`幂级数 $\displaystyle\sum_{n=1}^{\infty}\frac{(2x)^n}{n}$ 的收敛半径为`,
    [String.raw`$2$`, String.raw`$1$`, String.raw`$\dfrac12$`, String.raw`$+\infty$`],
    'C',
    [
      String.raw`该级数为 $\sum (2x)^n/n$，收敛要求 $|2x|<1$，即 $|x|<1/2$。`,
      String.raw`因此收敛半径 $R=1/2$。端点 $x=\pm1/2$ 是否收敛不影响半径，只影响收敛域。`,
      String.raw`关键方法：把 $x$ 的系数全部并入 $(ax)^n$，半径通常为 $1/|a|$。`,
      String.raw`易错点：$R=2$ 是把 $|2x|<1$ 错解为 $|x|<2$；半径是区间半长，不是系数的倒数之和。`,
    ],
  ),
  choice(
    'q-pk-10-5-i3-v2', 'pk-10-5', 'intermediate',
    String.raw`幂级数 $\displaystyle\sum_{n=1}^{\infty}\frac{(x-2)^n}{n\,3^n}$ 的收敛域为`,
    [
      String.raw`$[-1,5)$`,
      String.raw`$(-1,5]$`,
      String.raw`$(-1,5)$`,
      String.raw`$[-1,5]$`,
    ],
    'A',
    [
      String.raw`令 $t=(x-2)/3$，级数化为 $\sum t^n/n$，收敛半径为 $1$，故 $|x-2|<3$，即 $-1<x<5$。`,
      String.raw`在 $x=5$ 时 $t=1$，级数为调和级数，发散；在 $x=-1$ 时 $t=-1$，级数为交错调和级数，收敛。`,
      String.raw`所以收敛域为 $[-1,5)$。`,
      String.raw`关键方法：平移不改变收敛半径，端点必须还原为 $x-2=\pm3$ 分别判断。`,
      String.raw`易错点：不能把两个端点都包含；右端点对应 $t=1$ 发散，左端点对应 $t=-1$ 收敛。`,
    ],
  ),
  proof(
    'q-pk-c112-10-5-termwise-differentiation', 'pk-10-5', 'advanced',
    String.raw`设幂级数 $f(x)=\sum_{n=0}^{\infty}a_nx^n$ 的收敛半径为 $R>0$。证明：在 $(-R,R)$ 内可以逐项求导，且 $\displaystyle f'(x)=\sum_{n=1}^{\infty}n a_nx^{n-1}$。`,
    [
      String.raw`任取 $0<r<R$，证明 $\sum n a_nx^{n-1}$ 在 $[-r,r]$ 上一致收敛。`,
      String.raw`利用 $n r^{n-1}$ 有界（因 $r/R<1$，与收敛等比级数比较）。`,
      String.raw`由一致收敛下可逐项求导或逐项积分的定理，得到结论。`,
    ],
    [
      String.raw`任取 $0<r<R$。取 $q$ 满足 $r<q<R$。由于 $\sum a_nq^n$ 收敛，$|a_n|q^n\le M$。对 $|x|\le r$，有 $|n a_nx^{n-1}|\le Mn q^{-1}(r/q)^{n-1}$。`,
      String.raw`级数 $\sum n q^{-1}(r/q)^{n-1}$ 是收敛的等比级数加权和，故由魏尔斯特拉斯 M 判别法，$\sum n a_nx^{n-1}$ 在 $[-r,r]$ 上一致收敛。`,
      String.raw`对 $[-r,r]$ 上的幂级数应用“一致收敛级数可逐项积分”的定理，有 $\displaystyle\int_0^x\sum_{n=1}^{\infty}n a_nt^{n-1}\,dt=\sum_{n=1}^{\infty}a_nx^n=f(x)-a_0$。左边上限函数可微，求导即得 $f'(x)=\sum_{n=1}^{\infty}n a_nx^{n-1}$。`,
      String.raw`由于 $r$ 可任意接近 $R$，结论对一切 $|x|<R$ 成立。`,
    ],
    [
      String.raw`关键方法：在半径内部的任意闭子区间上建立一致收敛，再使用逐项积分定理间接证明逐项求导。`,
      String.raw`易错点：不能只在开区间 $(-R,R)$ 上直接套 M 判别法而不取闭子区间；端点处逐项求导需另行讨论。`,
    ],
  ),
  solution(
    'q-pk-c112-10-5-series-differential-equation', 'pk-10-5', 'exam',
    String.raw`设 $\displaystyle y(x)=\sum_{n=0}^{\infty}\frac{(n+1)^2}{n!}x^n$。(1) 求和函数 $y(x)$；(2) 验证 $y$ 满足 $(D-1)^3y=0$，其中 $D=\dfrac{d}{dx}$；(3) 写出 $y(0),y'(0),y''(0)$。`,
    [
      String.raw`把 $(n+1)^2$ 展开为 $n^2+2n+1$，分别使用 $\sum x^n/n!=\mathrm e^x$、$\sum nx^n/n!=x\mathrm e^x$、$\sum n^2x^n/n!=(x^2+x)\mathrm e^x$。`,
      String.raw`令 $y=P(x)\mathrm e^x$，则 $(D-1)y=P'\mathrm e^x$，连续作用三次。`,
      String.raw`对和函数直接求导，或对级数逐项求导后令 $x=0$。`,
    ],
    [
      String.raw`$\sum n^2x^n/n!=(x^2+x)\mathrm e^x$，$\sum nx^n/n!=x\mathrm e^x$，$\sum x^n/n!=\mathrm e^x$。所以 $y=[x^2+x+2x+1]\mathrm e^x=(x^2+3x+1)\mathrm e^x$。`,
      String.raw`设 $P(x)=x^2+3x+1$。因为 $(D-1)(P\mathrm e^x)=P'\mathrm e^x$，所以 $(D-1)^2y=P''\mathrm e^x=2\mathrm e^x$，$(D-1)^3y=0$。`,
      String.raw`由 $y=(x^2+3x+1)\mathrm e^x$，得 $y(0)=1$，$y'=(x^2+5x+4)\mathrm e^x$，故 $y'(0)=4$；$y''=(x^2+7x+9)\mathrm e^x$，故 $y''(0)=9$。`,
    ],
    [
      String.raw`关键方法：将幂级数系数拆成 $n$ 的低次多项式，利用指数级数的矩公式求和；再通过 $D-1$ 观察重根微分方程。`,
      String.raw`易错点：$\sum n^2x^n/n!=(x^2+x)\mathrm e^x$，不是 $x^2\mathrm e^x$；$(D-1)^3$ 要连续作用三次，不能只作用两次。`,
    ],
  ),

  // 10-6 泰勒级数
  choice(
    'q-pk-10-6-b1-v2', 'pk-10-6', 'basic',
    String.raw`函数 $\mathrm e^{2x}$ 的麦克劳林级数为`,
    [
      String.raw`$\displaystyle\sum_{n=0}^{\infty}\frac{2^nx^n}{n!}$`,
      String.raw`$\displaystyle\sum_{n=0}^{\infty}\frac{2x^n}{n!}$`,
      String.raw`$\displaystyle\sum_{n=0}^{\infty}\frac{x^{2n}}{n!}$`,
      String.raw`$\displaystyle\sum_{n=0}^{\infty}\frac{(2x)^n}{(2n)!}$`,
    ],
    'A',
    [
      String.raw`由 $\mathrm e^t=\sum t^n/n!$，令 $t=2x$ 即得 $\mathrm e^{2x}=\sum 2^nx^n/n!$。`,
      String.raw`该级数收敛半径为 $+\infty$。B 漏掉 $x$ 的幂次，C 只含偶次幂，D 的分母错误。`,
      String.raw`关键方法：已知函数的麦克劳林级数作自变量代换时，收敛域按代换后的不等式确定。`,
      String.raw`易错点：$(2x)^n=2^nx^n$，系数 $2^n$ 必须保留；不能把 $\mathrm e^{2x}$ 误认为只含偶次幂。`,
    ],
  ),
  choice(
    'q-pk-10-6-i2-v2', 'pk-10-6', 'intermediate',
    String.raw`$(1-x)^{-3}$ 在 $x=0$ 处的泰勒级数为`,
    [
      String.raw`$\displaystyle\sum_{n=0}^{\infty}x^n$（$|x|<1$）`,
      String.raw`$\displaystyle\sum_{n=0}^{\infty}\frac{(n+1)(n+2)}2x^n$（$|x|<1$）`,
      String.raw`$\displaystyle\sum_{n=0}^{\infty}(n+1)x^n$（$|x|<1$）`,
      String.raw`$\displaystyle\sum_{n=0}^{\infty}\frac{(n+1)(n+2)}2x^{n+1}$（$|x|<1$）`,
    ],
    'B',
    [
      String.raw`由 $\dfrac1{1-x}=\sum x^n$，连续求导两次：$\dfrac1{(1-x)^2}=\sum_{n=1}^{\infty}n x^{n-1}=\sum_{n=0}^{\infty}(n+1)x^n$。`,
      String.raw`再求导一次：$\dfrac2{(1-x)^3}=\sum_{n=1}^{\infty}n(n+1)x^{n-1}=\sum_{n=0}^{\infty}(n+1)(n+2)x^n$，除以 $2$ 即得。`,
      String.raw`关键方法：对几何级数逐次求导并调整幂次与下标。`,
      String.raw`易错点：第二次求导后要除以 $2$；D 整体多乘一个 $x$，不再是 $(1-x)^{-3}$。`,
    ],
  ),
  proof(
    'q-pk-c112-10-6-taylor-lagrange', 'pk-10-6', 'advanced',
    String.raw`证明泰勒中值定理：设 $f$ 在包含 $x_0$ 的区间上 $n$ 阶连续可导，在 $x_0$ 的去心邻域内 $n+1$ 阶可导，则对任意 $x$，存在介于 $x_0$ 与 $x$ 之间的 $\xi$，使 $f(x)=\displaystyle\sum_{k=0}^n\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}$。`,
    [
      String.raw`令 $R_n(x)=f(x)-\sum_{k=0}^n f^{(k)}(x_0)(x-x_0)^k/k!$。`,
      String.raw`构造辅助函数 $\Phi(t)=R_n(t)-\dfrac{R_n(x)}{(x-x_0)^{n+1}}(t-x_0)^{n+1}$。`,
      String.raw`说明 $\Phi$ 在端点及一系列中间点为零，最终得到 $\Phi^{(n+1)}(\xi)=0$。`,
    ],
    [
      String.raw`记 $P_n(t)$ 为 $n$ 阶泰勒多项式，$R_n(t)=f(t)-P_n(t)$。则 $R_n^{(k)}(x_0)=0$（$k=0,1,\ldots,n$），且 $R_n^{(n+1)}(t)=f^{(n+1)}(t)$。`,
      String.raw`固定 $x\ne x_0$，令 $G(t)=R_n(t)-\dfrac{R_n(x)}{(x-x_0)^{n+1}}(t-x_0)^{n+1}$。则 $G(x_0)=G(x)=0$，且 $G^{(k)}(x_0)=0$（$k=0,\ldots,n$）。`,
      String.raw`由 $G(x_0)=G(x)=0$，罗尔定理给出 $G'(\xi_1)=0$；又 $G'(x_0)=0$，继续在 $[x_0,\xi_1]$ 上使用罗尔定理。如此反复 $n+1$ 次，得到 $\xi$ 使 $G^{(n+1)}(\xi)=0$。`,
      String.raw`计算得 $G^{(n+1)}(t)=R_n^{(n+1)}(t)-(n+1)!\dfrac{R_n(x)}{(x-x_0)^{n+1}}=f^{(n+1)}(t)-(n+1)!\dfrac{R_n(x)}{(x-x_0)^{n+1}}$。因此 $R_n(x)=\dfrac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}$，泰勒公式得证。当 $x=x_0$ 时等式显然成立。`,
    ],
    [
      String.raw`关键方法：泰勒余项满足在 $x_0$ 处直到 $n$ 阶导数均为零；构造辅助函数后反复使用罗尔定理。`,
      String.raw`易错点：不能直接对 $R_n$ 反复罗尔就声称得到拉格朗日余项，因为 $R_n^{(n+1)}=f^{(n+1)}$ 并不为零；必须构造带 $(t-x_0)^{n+1}$ 的辅助函数。`,
    ],
  ),
  {
    ...solution(
      'q-pk-c112-10-6-power-series-ode', 'pk-10-6', 'exam',
      String.raw`用幂级数法求解初值问题 $y''+xy'=0,\ y(0)=1,\ y'(0)=0$，并求所得级数的收敛域。`,
      [
        String.raw`设 $y=\sum_{n=0}^{\infty}a_nx^n$，计算 $y'$、$y''$ 并代入。`,
        String.raw`比较系数得递推关系 $a_{n+2}=-\dfrac{n}{(n+2)(n+1)}a_n$。`,
        String.raw`由初值确定 $a_0=1,a_1=0$，求出偶次项系数并用比值法判断收敛域。`,
      ],
      [
        String.raw`$y'=\sum_{n=1}^{\infty}n a_nx^{n-1}$，$y''=\sum_{n=0}^{\infty}(n+2)(n+1)a_{n+2}x^n$，$xy'=\sum_{n=1}^{\infty}n a_nx^n$。代入并比较 $x^n$ 系数，得 $(n+2)(n+1)a_{n+2}+n a_n=0$。`,
        String.raw`所以 $a_{n+2}=-\dfrac{n}{(n+2)(n+1)}a_n$。由 $a_0=1,a_1=0$ 可知所有奇次系数为 $0$。对偶数项，$a_{2k}=(-1)^k/[2^k k!]$。`,
        String.raw`因此 $y(x)=\sum_{k=0}^{\infty}\dfrac{(-1)^k}{2^k k!}x^{2k}=\sum_{k=0}^{\infty}\dfrac{(-x^2/2)^k}{k!}=\mathrm e^{-x^2/2}$。`,
        String.raw`验证：$y'=-x\mathrm e^{-x^2/2}$，$y''=(x^2-1)\mathrm e^{-x^2/2}$，故 $y''+xy'=0$，且 $y(0)=1,y'(0)=0$。相邻偶次项绝对值之比为 $\dfrac{|x|^2}{2(k+1)}\to0$，所以收敛域为 $(-\infty,+\infty)$。`,
      ],
      [
        String.raw`关键方法：幂级数解线性变系数方程时，代入后按同次幂系数比较，得到系数递推；初值直接给出前两个系数。`,
        String.raw`易错点：$xy'$ 的下标从 $n=1$ 开始，$n=0$ 项为 $0$；递推中分子是 $n$，不是 $n+1$。`,
      ],
    ),
    hidden: true,
    supersededBy: 'q-pk-c112-10-6-power-series-ode-v3',
    erratum: '【C.1.3 勘误】原解系数算错：递推 $a_{n+2}=-n a_n/((n+2)(n+1))$ 在 $n=0$ 时给出 $a_2=0$，随后所有系数为 $0$，正确答案为 $y\\equiv1$；$\\mathrm{e}^{-x^2/2}$ 不满足方程（$(\\mathrm{e}^{-x^2/2})\'\' + x(\\mathrm{e}^{-x^2/2})\'=-\\mathrm{e}^{-x^2/2}\\ne0$）。正确版本见 q-pk-c112-10-6-power-series-ode-v3。',
  },

  // C.1.3 勘误修订版
  {
    ...solution(
      'q-pk-c112-10-6-power-series-ode-v3', 'pk-10-6', 'exam',
      String.raw`用幂级数法求解初值问题 $y''+xy'=0,\ y(0)=1,\ y'(0)=0$，并求所得级数的收敛域。`,
      [
        String.raw`设 $y=\sum_{n=0}^{\infty}a_nx^n$，代入后比较 $x^n$ 系数，得系数递推。`,
        String.raw`先由 $a_0,a_1$ 算 $a_2$，注意递推式右端含因子 $n$。`,
        String.raw`归纳说明 $n\ge2$ 的系数全为零，级数退化为多项式，再说明收敛域。`,
      ],
      [
        String.raw`$y'=\sum_{n=1}^{\infty}n a_nx^{n-1}$，$y''=\sum_{n=0}^{\infty}(n+2)(n+1)a_{n+2}x^n$，$xy'=\sum_{n=1}^{\infty}n a_nx^n$。代入 $y''+xy'=0$ 并比较 $x^n$ 的系数，得 $(n+2)(n+1)a_{n+2}+n a_n=0$，即 $a_{n+2}=-\dfrac{n}{(n+2)(n+1)}a_n\quad(n\ge0)$。`,
        String.raw`由初值得 $a_0=1$，$a_1=0$。在递推式中取 $n=0$，右端含因子 $n=0$，故 $a_2=0$；再由 $n=1$ 得 $a_3=-\dfrac{1}{3\cdot2}a_1=0$。`,
        String.raw`归纳：若 $a_n=0$ 且 $a_{n+1}=0$，则 $a_{n+2}=0$。故 $a_n=0$ 对一切 $n\ge2$ 成立，级数只有两项：$y(x)=a_0+a_1x\equiv1$。`,
        String.raw`收敛域：该幂级数是有限多项式（常数 $1$），对一切 $x\in(-\infty,+\infty)$ 收敛，收敛半径 $R=+\infty$。`,
        String.raw`验证：$y\equiv1$ 时 $y'=y''=0$，确有 $y''+xy'=0$ 且 $y(0)=1,\ y'(0)=0$；又 $y''+xy'=0$ 是系数在全实轴连续的线性方程，其初值问题解唯一，故 $y\equiv1$ 就是唯一解。反观 $y=\mathrm e^{-x^2/2}$，代入得 $y''+xy'=-\mathrm e^{-x^2/2}\ne0$，并不满足方程。`,
      ],
      [
        String.raw`关键方法：先写递推再算前几项；递推式右端含因子 $n$，$n=0$ 时直接给出 $a_2=0$，系数随即全部"掐断"，级数退化为多项式。`,
        String.raw`易错点：不能把偶次项误写成 $a_{2k}=\dfrac{(-1)^k}{2^k k!}$；只需求出 $a_2=0$ 再归纳，或直接把 $\mathrm e^{-x^2/2}$ 代回检验即可发现矛盾。`,
      ],
    ),
    revision: 3,
  },
]
