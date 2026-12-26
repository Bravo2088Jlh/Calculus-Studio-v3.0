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
  // 12-1 常数项级数的概念和性质
  c(
    'q-tj-12-1-i3-v2', 'tj-12-1', 'intermediate',
    String.raw`设 $q$ 为实参数，则级数 $\displaystyle\sum_{n=1}^{\infty}(q^n-q^{n+1})$ 收敛当且仅当`,
    [String.raw`$|q|<1$`, String.raw`$q=1$`, String.raw`$|q|<1$ 或 $q=1$`, String.raw`$q$ 为任意实数`],
    'C',
    [String.raw`把通项写成 $(1-q)q^n$。`, String.raw`分别讨论 $q=1$、$|q|<1$、$|q|\ge1$ 且 $q\ne1$。`],
    [String.raw`当 $q=1$ 时，通项恒为 $0$，级数收敛于 $0$。`, String.raw`当 $|q|<1$ 时，几何级数收敛，且原级数 $(1-q)\sum q^n$ 收敛，和为 $q$。`, String.raw`当 $|q|>1$ 时，通项 $(1-q)q^n$ 不趋于 $0$，级数发散。`, String.raw`当 $q=-1$ 时，通项为 $(-1)^n-(-1)^{n+1}=2(-1)^n$，不趋于 $0$，级数发散。`],
    [String.raw`$q=1$ 是必须单独检查的退化情形，此时虽然几何级数发散，但原级数的通项全部为零。`, String.raw`$|q|\ge1$ 且 $q\ne1$ 时均可用通项判别法判定发散。`],
  ),
  b(
    'q-tj-12-1-i4-v2', 'tj-12-1', 'intermediate',
    String.raw`$\displaystyle\sum_{n=1}^{\infty}\frac1{n(n+1)(n+2)}=$________。`,
    '1/4', String.raw`\dfrac14`, [String.raw`1/4`, String.raw`0.25`],
    [String.raw`使用裂项 $\frac1{n(n+1)(n+2)}=\frac12\left(\frac1{n(n+1)}-\frac1{(n+1)(n+2)}\right)$。`, String.raw`写出前 $N$ 项部分和并令 $N\to\infty$。`],
    [String.raw`部分和 $S_N=\frac12\left[\left(1-\frac1{N+1}\right)-\left(\frac12-\frac1{N+2}\right)\right]$。`, String.raw`化简得 $S_N=\frac14-\frac1{2(N+1)}+\frac1{2(N+2)}$。`, String.raw`令 $N\to\infty$，得级数和为 $\frac14$。`],
    [String.raw`裂项后相邻项相消，只剩首尾项。`, String.raw`也可以由 $\frac1{n(n+2)}$ 的部分和再减 $\frac1{(n+1)(n+2)}$ 验证。`],
  ),
  c(
    'q-tj-12-1-a1-v2', 'tj-12-1', 'advanced',
    String.raw`下列命题中正确的是`,
    [String.raw`收敛级数任意加括号后仍收敛，且和不变`, String.raw`收敛级数任意去括号后仍收敛，且和不变`, String.raw`发散级数任意加括号后必发散`, String.raw`级数加括号后收敛，则原级数必收敛`],
    'A',
    [String.raw`加括号后的部分和是原部分和数列的子列。`, String.raw`去括号可能改变求和顺序，需寻找反例。`],
    [String.raw`若原级数部分和 $S_n\to S$，则加括号后的部分和是 $\{S_n\}$ 的子列，也趋于 $S$，故 A 正确。`, String.raw`反例：$(1-1)+(1-1)+\cdots$ 收敛于 $0$，去括号后为 $1-1+1-1+\cdots$，部分和振荡，发散。`, String.raw`因此 B、D 错误；发散级数加括号也可能收敛，如 $(1-1)+(1-1)+\cdots$，故 C 错误。`],
    [String.raw`收敛级数加括号保持收敛，但发散级数加括号可能收敛。`, String.raw`去括号通常没有这种保障。`],
  ),
  proof(
    'q-tj-12-1-new-pairing-c112-a', 'tj-12-1', 'exam',
    String.raw`设 $\sum_{n=1}^{\infty}u_n$ 收敛于 $S$。证明 $\sum_{n=1}^{\infty}(u_{2n-1}+u_{2n})$ 也收敛于 $S$。`,
    [String.raw`把新级数的部分和写成原级数的偶数项部分和。`, String.raw`直接使用原级数部分和的极限。`],
    [String.raw`令 $S_N=\sum_{n=1}^Nu_n$，新级数前 $N$ 项和为 $T_N=\sum_{n=1}^N(u_{2n-1}+u_{2n})=\sum_{k=1}^{2N}u_k=S_{2N}$。`, String.raw`因为 $S_n\to S$，其子列 $S_{2N}\to S$，所以 $T_N\to S$。`, String.raw`故新级数收敛于 $S$。`],
    [String.raw`这是“收敛级数任意加括号后收敛且和不变”的直接证明。`, String.raw`不能把该结论反向使用，因为去括号后的部分和不一定是原子列。`],
  ),
  solution(
    'q-tj-12-1-new-parameter-power-c112-a', 'tj-12-1', 'exam',
    String.raw`设 $\alpha$ 为实参数，研究级数 $\displaystyle\sum_{n=1}^{\infty}n^\alpha r^n$ 的敛散性（$r$ 为实参数）。`,
    [String.raw`先用比值法处理 $|r|\ne1$。`, String.raw`$r=1$ 时化为 $p$ 级数；$r=-1$ 时讨论绝对收敛与交错级数。`],
    [String.raw`当 $|r|\ne1$ 时，$\left|\frac{(n+1)^\alpha r^{n+1}}{n^\alpha r^n}\right|=|r|(1+1/n)^\alpha\to|r|$。故 $|r|<1$ 时对任意 $\alpha$ 绝对收敛；$|r|>1$ 时发散。`, String.raw`当 $r=1$ 时，级数为 $\sum n^\alpha$，当且仅当 $\alpha<-1$ 时收敛。`, String.raw`当 $r=-1$ 时，级数为 $\sum(-1)^nn^\alpha$。若 $\alpha<-1$，绝对值级数收敛，故绝对收敛。`, String.raw`若 $-1\le\alpha<0$，$n^\alpha$ 最终单调递减趋于 $0$，由莱布尼茨判别法收敛，但绝对值级数 $\sum n^\alpha$ 发散，故条件收敛。`, String.raw`若 $\alpha\ge0$，通项不趋于 $0$，发散。`],
    [String.raw`参数讨论必须包含 $r=\pm1$ 两个边界以及 $\alpha=-1,0$ 的临界值。`, String.raw`$r=-1,\ -1\le\alpha<0$ 时是条件收敛，不能只写“交错级数收敛”而漏掉绝对值级数发散。`],
  ),

  // 12-2 常数项级数的判别法
  b(
    'q-tj-12-2-i3-v2', 'tj-12-2', 'intermediate',
    String.raw`级数 $\displaystyle\sum_{n=2}^{\infty}(-1)^n\frac{\ln n}{n}$ 的收敛类型为________收敛。`,
    '条件', String.raw`\text{条件}`, ['条件收敛'],
    [String.raw`验证 $u_n=\ln n/n$ 是否最终递减并趋于 $0$。`, String.raw`再判断 $\sum(\ln n)/n$ 是否收敛。`],
    [String.raw`令 $f(x)=\ln x/x$，则 $f'(x)=(1-\ln x)/x^2<0$（$x>e$），且 $f(x)\to0$，故由莱布尼茨判别法原级数收敛。`, String.raw`另一方面，$\int_2^X\frac{\ln x}{x}\,dx=\frac12[(\ln X)^2-(\ln2)^2]\to+\infty$，由积分判别法绝对值级数发散。`, String.raw`所以原级数为条件收敛。`],
    [String.raw`“单调递减”只需最终成立，前面的有限项不影响敛散性。`, String.raw`条件收敛要求原级数收敛而绝对值级数发散。`],
  ),
  c(
    'q-tj-12-2-i4-v2', 'tj-12-2', 'intermediate',
    String.raw`级数 $\displaystyle\sum_{n=2}^{\infty}\frac1{n(\ln n)^p}$ 的敛散性为`,
    [String.raw`对任意实数 $p$ 都收敛`, String.raw`$p>1$ 时收敛，$p\le1$ 时发散`, String.raw`$p>0$ 时收敛，$p\le0$ 时发散`, String.raw`对任意实数 $p$ 都发散`],
    'B',
    [String.raw`使用积分判别法。`, String.raw`令 $t=\ln x$ 计算积分。`],
    [String.raw`当 $p>0$ 时，$f(x)=1/[x(\ln x)^p]$ 在 $[2,+\infty)$ 上最终为正的单调递减连续函数。`, String.raw`$\int_2^Xf(x)\,dx=\int_{\ln2}^{\ln X}t^{-p}\,dt$，当且仅当 $p>1$ 时收敛。`, String.raw`当 $p\le0$ 时，通项不小于 $1/(n\ln n)$，而 $\sum1/(n\ln n)$ 发散，故原级数发散。`],
    [String.raw`这是对数 $p$ 级数，临界值仍是 $p=1$。`, String.raw`$p\le0$ 时不能直接声称 $f$ 单调递减，应改用比较判别法。`],
  ),
  b(
    'q-tj-12-2-a2-v2', 'tj-12-2', 'advanced',
    String.raw`级数 $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^n}{\sqrt n}$ 是________收敛。`,
    '条件', String.raw`\text{条件}`, ['条件收敛'],
    [String.raw`检查交错级数条件。`, String.raw`再考察绝对值级数。`],
    [String.raw`$1/\sqrt n$ 单调递减趋于 $0$，故由莱布尼茨判别法原级数收敛。`, String.raw`绝对值级数为 $\sum1/\sqrt n$，是 $p=1/2$ 的 $p$ 级数，发散。`, String.raw`所以原级数条件收敛。`],
    [String.raw`不能因为 $1/\sqrt n\to0$ 就认为绝对值级数收敛。`, String.raw`$p$ 级数 $\sum1/n^p$ 收敛当且仅当 $p>1$。`],
  ),
  proof(
    'q-tj-12-2-new-ratio-failure-c112-a', 'tj-12-2', 'advanced',
    String.raw`证明：正项级数比值判别法中，若 $\lim u_{n+1}/u_n=1$，则不能据此判定原级数的敛散性。`,
    [String.raw`构造两个比值极限都为 $1$ 的正项级数。`, String.raw`其中一个收敛，另一个发散。`],
    [String.raw`取 $u_n=1/n^2$，则 $u_{n+1}/u_n=(n/(n+1))^2\to1$，但 $\sum1/n^2$ 收敛。`, String.raw`再取 $v_n=1/n$，则 $v_{n+1}/v_n=n/(n+1)\to1$，但调和级数 $\sum1/n$ 发散。`, String.raw`两个级数的比值极限相同而为 $1$，敛散性却不同，故比值极限为 $1$ 时判别法失效。`],
    [String.raw`判别法失效不等于级数发散，而是需要换用比较、积分或其他方法。`, String.raw`该反例也说明通项趋于零同样不能保证级数收敛。`],
  ),
  solution(
    'q-tj-12-2-new-parameter-compare-c112-a', 'tj-12-2', 'exam',
    String.raw`设 $a,b$ 为实参数，研究正项级数 $\displaystyle\sum_{n=1}^{\infty}\frac{n^a}{(n+1)^b}$ 的敛散性。`,
    [String.raw`用极限比较法，与 $p$ 级数比较。`, String.raw`计算 $\frac{n^a/(n+1)^b}{1/n^{b-a}}$ 的极限。`],
    [String.raw`$\frac{n^a}{(n+1)^b}=n^{a-b}(1+1/n)^{-b}\sim n^{a-b}$。`, String.raw`若 $b-a>1$，则与收敛的 $p$ 级数 $\sum1/n^{b-a}$ 极限比较，原级数收敛。`, String.raw`若 $b-a<1$，则与发散的 $p$ 级数 $\sum1/n^{b-a}$ 比较，原级数发散。`, String.raw`若 $b-a=1$，则通项渐近于 $1/n$，由调和级数发散知原级数发散。`, String.raw`综上，当且仅当 $b-a>1$ 时收敛。`],
    [String.raw`临界情形 $b-a=1$ 必须单独处理，极限比较表明它仍发散。`, String.raw`$(1+1/n)^{-b}\to1$ 对任意实参数 $b$ 都成立。`],
  ),

  // 12-3 幂级数
  c(
    'q-tj-12-3-i2-v2', 'tj-12-3', 'intermediate',
    String.raw`设幂级数 $\sum a_n(x-x_0)^n$ 的收敛半径为 $0<R<\infty$。下列结论正确的是`,
    [String.raw`在 $|x-x_0|<R$ 内条件收敛`, String.raw`在 $|x-x_0|<R$ 内绝对收敛，两个端点须分别检验`, String.raw`在 $|x-x_0|\le R$ 上必绝对收敛`, String.raw`在 $|x-x_0|>R$ 上仍可能收敛`],
    'B',
    [String.raw`回忆阿贝尔定理。`, String.raw`端点 $|x-x_0|=R$ 的敛散性不能由半径决定。`],
    [String.raw`幂级数在收敛区间内部绝对收敛。`, String.raw`在收敛区间外发散；在两个端点处可能绝对收敛、条件收敛或发散，必须分别代入检验。`],
    [String.raw`收敛半径只决定内部与外部的行为，不能自动确定端点。`, String.raw`例如 $\sum x^n/n$ 在 $x=1$ 条件收敛，在 $x=-1$ 收敛；而 $\sum x^n$ 在两端点均发散。`],
  ),
  b(
    'q-tj-12-3-i3-v2', 'tj-12-3', 'intermediate',
    String.raw`幂级数 $\displaystyle\sum_{n=0}^{\infty}\frac{(x-1)^n}{n^2}$ 的收敛半径为________。`,
    '1', String.raw`1`, [],
    [String.raw`使用 $R=\lim|a_n/a_{n+1}|$。`, String.raw`这里 $a_n=1/n^2$。`],
    [String.raw`$R=\lim\frac{1/n^2}{1/(n+1)^2}=\lim\left(\frac{n+1}{n}\right)^2=1$。`],
    [String.raw`幂级数中心为 $x=1$，但收敛半径与中心平移无关。`, String.raw`系数中的 $n^2$ 不影响半径极限为 $1$。`],
  ),
  c(
    'q-tj-12-3-a2-v2', 'tj-12-3', 'advanced',
    String.raw`幂级数 $\displaystyle\sum_{n=0}^{\infty}\frac{n+1}{n!}(x-2)^n$ 的收敛半径为`,
    [String.raw`$+\infty$`, String.raw`$0$`, String.raw`$1$`, String.raw`$2$`],
    'A',
    [String.raw`计算相邻系数之比的极限。`, String.raw`$R=\lim|a_n/a_{n+1}|$，阶乘增长使该极限为 $+\infty$。`],
    [String.raw`$a_n=(n+1)/n!$，故 $\frac{a_n}{a_{n+1}}=\frac{(n+1)^2}{n+2}\to+\infty$。`, String.raw`因此 $R=+\infty$，幂级数在全实轴上收敛。`, String.raw`也可拆成 $\sum n(x-2)^n/n!+\sum(x-2)^n/n!=(x-1)e^{x-2}$ 验证其处处收敛。`],
    [String.raw`系数比中约去 $n!$ 后应为 $(n+1)^2/(n+2)$，不能再除以 $n$。`, String.raw`该级数实际上是指数函数的线性组合，故收敛半径为无穷。`],
  ),
  proof(
    'q-tj-12-3-new-abel-c112-a', 'tj-12-3', 'exam',
    String.raw`设幂级数 $\sum a_nx^n$ 在 $x_0\ne0$ 处收敛。证明它在所有满足 $|x|<|x_0|$ 的点 $x$ 处绝对收敛。`,
    [String.raw`由 $x_0$ 处收敛，先得到 $a_nx_0^n\to0$，从而数列有界。`, String.raw`把 $a_nx^n$ 写成 $(a_nx_0^n)(x/x_0)^n$，用几何级数比较。`],
    [String.raw`因为 $a_nx_0^n\to0$，存在 $M>0$ 使 $|a_nx_0^n|\le M$ 对一切 $n$ 成立。`, String.raw`对 $|x|<|x_0|$，有 $|a_nx^n|\le M|x/x_0|^n$。`, String.raw`由于 $|x/x_0|<1$，几何级数 $\sum M|x/x_0|^n$ 收敛，由比较判别法 $\sum a_nx^n$ 绝对收敛。`],
    [String.raw`该结论是阿贝尔定理的核心：一个非零收敛点保证更小模长范围内绝对收敛。`, String.raw`有界性来自收敛级数通项趋于零，而不是直接假设系数有界。`],
  ),
  solution(
    'q-tj-12-3-new-sum-n2-c112-a', 'tj-12-3', 'exam',
    String.raw`求幂级数 $\displaystyle\sum_{n=1}^{\infty}n^2x^n$ 的收敛域与和函数。`,
    [String.raw`先求收敛半径并检验端点。`, String.raw`从几何级数 $\sum x^n=x/(1-x)$ 出发，连续施以 $x\frac d{dx}$。`],
    [String.raw`$\sum n^2x^n=x\frac d{dx}\left(x\frac d{dx}\frac1{1-x}\right)$。`, String.raw`第一次求导并乘 $x$ 得 $\sum nx^n=\frac{x}{(1-x)^2}$。`, String.raw`第二次求导并乘 $x$ 得 $\sum n^2x^n=x\frac{(1-x)^2+2x(1-x)}{(1-x)^4}=\frac{x(1+x)}{(1-x)^3}$。`, String.raw`收敛半径为 $1$；$x=\pm1$ 时通项不趋于 $0$，故收敛域为 $(-1,1)$。`],
    [String.raw`逐项求导只在收敛区间内部进行。`, String.raw`端点必须单独检验，不能把闭区间直接作为收敛域。`],
  ),

  // 12-4 函数展开成幂级数
  b(
    'q-tj-12-4-i3-v2', 'tj-12-4', 'intermediate',
    String.raw`函数 $\arctan x$ 的麦克劳林级数的收敛域为________。`,
    String.raw`[-1,1]`, String.raw`[-1,1]`, [String.raw`-1\le x\le1`, String.raw`[-1,1]`, '-1<=x<=1'],
    [String.raw`写出 $\arctan x=\sum_{n=0}^{\infty}\frac{(-1)^nx^{2n+1}}{2n+1}$。`, String.raw`分别检验 $x=\pm1$。`],
    [String.raw`级数半径为 $1$。在 $x=1$ 时为交错调和级数，收敛；在 $x=-1$ 时为其负值，也收敛。`, String.raw`故收敛域为 $[-1,1]$。`],
    [String.raw`两个端点都收敛，因此应取闭区间。`, String.raw`在端点处收敛于 $\pm\pi/4$，与函数值一致。`],
  ),
  b(
    'q-tj-12-4-i4-v2', 'tj-12-4', 'intermediate',
    String.raw`函数 $(1+x)^\alpha$ 的麦克劳林展开式中，$x^2$ 项的系数为________。`,
    'alpha(alpha-1)/2', String.raw`\dfrac{\alpha(\alpha-1)}{2}`, [String.raw`alpha(alpha-1)/2`, String.raw`alpha*(alpha-1)/2`, String.raw`(alpha^2-alpha)/2`, 'α(α-1)/2', '(α^2-α)/2'],
    [String.raw`二项式级数为 $1+\alpha x+\frac{\alpha(\alpha-1)}{2!}x^2+\cdots$。`, String.raw`直接读取 $x^2$ 项系数。`],
    [String.raw`$(1+x)^\alpha=\sum_{n=0}^{\infty}\binom{\alpha}{n}x^n$，其中 $\binom{\alpha}{2}=\frac{\alpha(\alpha-1)}2$。`],
    [String.raw`系数含有阶乘形式的下降阶乘。`, String.raw`当 $\alpha$ 为非负整数时，$n>\alpha$ 的系数为零，级数自动成为多项式。`],
  ),
  c(
    'q-tj-12-4-a1-v2', 'tj-12-4', 'advanced',
    String.raw`设 $f$ 在 $|x|<R$ 内任意阶可导，且泰勒公式余项 $R_n(x)\to0$。则下列结论正确的是`,
    [String.raw`$f$ 的麦克劳林级数在 $|x|<R$ 内收敛于 $0$`, String.raw`$f$ 的麦克劳林级数在 $|x|<R$ 内收敛于 $f(x)$`, String.raw`$f$ 的麦克劳林级数必在 $|x|\le R$ 上收敛`, String.raw`$f$ 的麦克劳林级数必发散`],
    'B',
    [String.raw`泰勒公式写成 $f(x)=S_n(x)+R_n(x)$。`, String.raw`若 $R_n(x)\to0$，部分和 $S_n(x)$ 的极限就是 $f(x)$。`],
    [String.raw`由 $R_n(x)\to0$，得 $S_n(x)=f(x)-R_n(x)\to f(x)$。`, String.raw`因此麦克劳林级数在 $|x|<R$ 内收敛于 $f(x)$。`],
    [String.raw`“任意阶可导”本身不足以保证泰勒级数收敛于原函数，还必须控制余项。`, String.raw`端点 $|x|=R$ 不在题设保证范围内。`],
  ),
  solution(
    'q-tj-12-4-new-log-ratio-c112-a', 'tj-12-4', 'exam',
    String.raw`将 $f(x)=\ln\frac{1+x}{1-x}$ 展开成麦克劳林级数，并求其收敛域。`,
    [String.raw`利用 $\ln(1+x)$ 与 $-\ln(1-x)$ 的已知展开。`, String.raw`合并后只保留奇次幂，再检验端点。`],
    [String.raw`在 $|x|<1$ 内，$\ln(1+x)=\sum_{n=1}^{\infty}\frac{(-1)^{n-1}x^n}{n}$，$-\ln(1-x)=\sum_{n=1}^{\infty}\frac{x^n}{n}$。`, String.raw`相加得 $f(x)=\sum_{n=1}^{\infty}\frac{[(-1)^{n-1}+1]x^n}{n}$。`, String.raw`当 $n$ 为偶数时系数为 $0$，当 $n=2k+1$ 时系数为 $2/(2k+1)$，故 $f(x)=2\sum_{k=0}^{\infty}\frac{x^{2k+1}}{2k+1}$。`, String.raw`在 $x=1$ 时级数为 $2\sum1/(2k+1)$，发散；在 $x=-1$ 时为其负值，也发散。因此收敛域为 $(-1,1)$。`],
    [String.raw`$\ln(1+x)$ 与 $\ln(1-x)$ 的展开都先在 $|x|<1$ 内使用，合并后再讨论端点。`, String.raw`展开式只含奇次幂，与 $f$ 是奇函数一致。`],
  ),

  // 12-5 傅里叶级数
  b(
    'q-tj-12-5-i3-v2', 'tj-12-5', 'intermediate',
    String.raw`设 $f(x)=x$ 在 $(-\pi,\pi)$ 上，并以 $2\pi$ 为周期延拓。其傅里叶级数在 $x=\pi$ 处收敛于________。`,
    '0', String.raw`0`, [],
    [String.raw`周期延拓在 $x=\pi$ 处发生跳跃。`, String.raw`使用狄利克雷定理，取左右极限的平均值。`],
    [String.raw`$f(\pi^-)=\pi$，而 $f(\pi^+)=f(-\pi^+)=-\pi$。`, String.raw`傅里叶级数在间断点收敛于 $\frac{f(\pi^-)+f(\pi^+)}2=\frac{\pi-\pi}{2}=0$。`],
    [String.raw`周期延拓的右极限对应下一周期的 $-\pi$，不是 $\pi$。`, String.raw`在连续点处傅里叶级数收敛于函数值，在跳跃点处收敛于左右极限平均值。`],
  ),
  c(
    'q-tj-12-5-i4-v2', 'tj-12-5', 'intermediate',
    String.raw`设 $f$ 是周期为 $2\pi$ 的可积奇函数，则其傅里叶级数`,
    [String.raw`只含正弦项`, String.raw`只含余弦项和常数项`, String.raw`只含常数项`, String.raw`同时含正弦项和余弦项`],
    'A',
    [String.raw`利用 $f(x)\cos nx$ 的奇偶性。`, String.raw`计算 $a_n$ 与 $b_n$。`],
    [String.raw`$a_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\cos nx\,dx=0$，因为被积函数为奇函数。`, String.raw`所以傅里叶级数只含正弦项 $b_n\sin nx$。`],
    [String.raw`常数项 $a_0/2$ 也属于余弦项部分，故同样为零。`, String.raw`偶函数才只含余弦项和常数项。`],
  ),
  c(
    'q-tj-12-5-a2-v2', 'tj-12-5', 'advanced',
    String.raw`设 $f(x)=|x|$ 在 $[-\pi,\pi]$ 上，其傅里叶级数为 $\dfrac\pi2-\dfrac4\pi\sum_{n=1}^{\infty}\dfrac{\cos((2n-1)x)}{(2n-1)^2}$。其中 $\cos x$ 项的系数为`,
    [String.raw`$\dfrac4\pi$`, String.raw`$-\dfrac4{\pi^2}$`, String.raw`$-\dfrac8\pi$`, String.raw`$-\dfrac4\pi$`],
    'D',
    [String.raw`取 $n=1$，此时 $2n-1=1$。`, String.raw`直接读取 $\cos x$ 的系数。`],
    [String.raw`当 $n=1$ 时，对应项为 $-\frac4\pi\cdot\frac{\cos x}{1^2}=-\frac4\pi\cos x$。`, String.raw`所以 $\cos x$ 项系数为 $-\frac4\pi$。`],
    [String.raw`系数包含级数整体因子 $-4/\pi$。`, String.raw`不能漏掉整体因子中的 $\pi$，也不能漏掉负号。`],
  ),
  proof(
    'q-tj-12-5-new-parity-c112-a', 'tj-12-5', 'exam',
    String.raw`证明：周期为 $2\pi$ 的可积偶函数，其傅里叶级数只含余弦项；周期为 $2\pi$ 的可积奇函数，其傅里叶级数只含正弦项。`,
    [String.raw`写出 $a_n,b_n$ 的积分定义。`, String.raw`利用被积函数在对称区间上的奇偶性。`],
    [String.raw`若 $f$ 为偶函数，则 $f(x)\sin nx$ 为奇函数，故 $b_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\sin nx\,dx=0$，只剩余弦项。`, String.raw`若 $f$ 为奇函数，则 $f(x)\cos nx$ 为奇函数，故 $a_n=0$（包括 $a_0=0$），只剩正弦项。`],
    [String.raw`奇偶性判断的是整个被积函数 $f(x)\cos nx$ 或 $f(x)\sin nx$。`, String.raw`该结论与傅里叶级数在具体点的收敛性无关，只涉及系数是否为零。`],
  ),
  solution(
    'q-tj-12-5-new-basel-c112-a', 'tj-12-5', 'exam',
    String.raw`设 $f(x)=x^2$ 在 $[-\pi,\pi]$ 上。求其傅里叶级数，并利用 $x=\pi$ 处的收敛值证明 $\displaystyle\sum_{n=1}^{\infty}\frac1{n^2}=\frac{\pi^2}{6}$。`,
    [String.raw`$f$ 为偶函数，只计算 $a_n$。`, String.raw`在 $x=\pi$ 处使用狄利克雷定理，注意级数收敛于 $f(\pi)=\pi^2$。`],
    [String.raw`$a_0=\frac2\pi\int_0^\pi x^2dx=\frac{2\pi^2}{3}$。`, String.raw`$a_n=\frac2\pi\int_0^\pi x^2\cos nx\,dx=\frac{4(-1)^n}{n^2}$，所以 $x^2=\frac{\pi^2}{3}+4\sum_{n=1}^{\infty}\frac{(-1)^n\cos nx}{n^2}$。`, String.raw`令 $x=\pi$，得 $\pi^2=\frac{\pi^2}{3}+4\sum_{n=1}^{\infty}\frac{(-1)^n(-1)^n}{n^2}=\frac{\pi^2}{3}+4\sum_{n=1}^{\infty}\frac1{n^2}$。`, String.raw`移项得 $\sum_{n=1}^{\infty}\frac1{n^2}=\frac{\pi^2}{6}$。`],
    [String.raw`$f$ 为偶函数，故所有 $b_n=0$。`, String.raw`$x=\pi$ 是连续点，傅里叶级数收敛于 $\pi^2$，不需要取左右极限平均值。`],
  ),
]
