import type { SectionEnhancementMap } from './types'

export const PKU_EXAMPLES_1: SectionEnhancementMap = {
  'pk-1-3': {
    examples: [
      {
        id: 'ex-pk-ch1-comp1',
        sectionId: 'pk-1-3',
        label: '综合例题 1 · 三角和的部分和有界与 ε-N 证明',
        problem: String.raw`设 $S_n=\sin1+\sin2+\cdots+\sin n$（$n=1,2,\cdots$）。⑴ 用积化和差公式证明：对一切正整数 $n$ 都有 $|S_n|\le\dfrac{1}{\sin\frac12}$；⑵ 用 $\varepsilon$-$N$ 语言证明 $\lim\limits_{n\to\infty}\dfrac{S_n}{n}=0$，并当 $\varepsilon=10^{-3}$ 时给出一个具体可用的 $N$；⑶ 判断能否由 $|S_n|\le\dfrac{1}{\sin\frac12}$ 直接断言 $\{S_n\}$ 收敛，并说明理由。`,
        approach: [
          String.raw`三角和不能逐项估计，先用积化和差把 $\sin k$ 写成两个余弦之差，求和后中间项成对消去。`,
          String.raw`消去后 $S_n$ 只含两个余弦，利用 $|\cos u|\le1$ 得到与 $n$ 无关的界。`,
          String.raw`要证 $S_n/n\to0$，只需把“有界量除以 $n$”夹在两个无穷小之间，再按定义解出 $N$。`
        ],
        solution: [
          String.raw`由积化和差，$2\sin\frac12\sin k=\cos\left(k-\frac12\right)-\cos\left(k+\frac12\right)$，$k=1,2,\cdots,n$。`,
          String.raw`把 $n$ 个等式相加，右端每一项的 $-\cos\left(k+\frac12\right)$ 与下一项的 $+\cos\left(k+\frac12\right)$ 相消，只剩首尾两项：$2\sin\frac12\cdot S_n=\cos\frac12-\cos\left(n+\frac12\right)$。`,
          String.raw`因 $\sin\frac12>0$，得 $S_n=\dfrac{\cos\frac12-\cos\left(n+\frac12\right)}{2\sin\frac12}$。`,
          String.raw`由 $|\cos u|\le1$ 得 $\left|\cos\frac12-\cos\left(n+\frac12\right)\right|\le2$，故 $|S_n|\le\dfrac{1}{\sin\frac12}$，⑴ 得证。`,
          String.raw`⑵ 对任意 $\varepsilon>0$，取 $N=\left\lceil\dfrac{1}{\varepsilon\sin\frac12}\right\rceil$。当 $n>N$ 时，$n\sin\frac12>\dfrac{1}{\varepsilon}$。`,
          String.raw`于是 $\left|\dfrac{S_n}{n}-0\right|\le\dfrac{1}{n\sin\frac12}<\varepsilon$，按定义得 $\lim\limits_{n\to\infty}\dfrac{S_n}{n}=0$。`,
          String.raw`取 $\varepsilon=10^{-3}$：$\sin\frac12\approx0.47943$，$\dfrac{1}{10^{-3}\sin\frac12}\approx2085.9$，故 $N=2086$ 可用（$n\ge2087$ 时 $n\sin\frac12>1000$）。`,
          String.raw`⑶ 不能。有界只说明 $S_n$ 落在 $\left[-\frac{1}{\sin\frac12},\frac{1}{\sin\frac12}\right]$ 内，不排除它在界内来回摆动；例如 $a_n=(-1)^n$ 有界但发散。`,
          String.raw`本题真正用到的是“有界量乘无穷小仍是无穷小”（夹逼定理）：$0\le\left|\dfrac{S_n}{n}\right|\le\dfrac{1}{n\sin\frac12}\to0$。所以结论只是算术平均意义下的收敛，不能加到 $S_n$ 本身。`
        ],
        answer: String.raw`⑴ $|S_n|\le\dfrac{1}{\sin\frac12}$；⑵ $\lim\limits_{n\to\infty}\dfrac{S_n}{n}=0$，$\varepsilon=10^{-3}$ 时取 $N=2086$；⑶ 不能由有界推出收敛。`,
        keyMethod: String.raw`积化和差把三角和压缩成两个余弦之差（望远镜求和），再用“有界量除以 $n$”配合夹逼与 $\varepsilon$-$N$ 定义完成证明。`,
        commonError: String.raw`把“部分和有界”误当成“部分和收敛”；求和时未注意 $\sin\frac12\neq0$ 就约去，或把望远镜求和的中间项符号写错。`,
        knowledgePoints: ['序列极限的定义', '夹逼定理', '四则运算与保序性'],
        source: '阶段 C 原创综合例题'
      }
    ]
  },
  'pk-1-6': {
    examples: [
      {
        id: 'ex-pk-ch1-comp2',
        sectionId: 'pk-1-6',
        label: '综合例题 2 · 用确界证明零点存在定理',
        problem: String.raw`设 $f$ 在 $[0,1]$ 上连续，$f(0)<0<f(1)$。令 $E=\{x\in[0,1]\mid f(x)<0\}$，$c=\sup E$。⑴ 证明 $0<c<1$ 且 $f(c)=0$；⑵ 若再设 $f$ 在 $[0,1]$ 上严格递增，证明 $E=[0,c)$，并求出 $f$ 在 $[0,1]$ 上的全部零点。`,
        approach: [
          String.raw`先确认 $E$ 非空、有上界，才能用确界原理得到 $c$。`,
          String.raw`证明 $c$ 不是端点后，就能从两侧逼近：左侧取 $E$ 中的点列，右侧取 $E$ 外的点列。`,
          String.raw`两次用连续性的保序性夹出 $f(c)=0$；严格单调时再把 $E$ 精确刻画出来。`
        ],
        solution: [
          String.raw`$0\in E$，故 $E\neq\varnothing$；又 $E\subset[0,1]$ 有上界，由确界原理 $c=\sup E$ 存在，且 $0\le c\le1$。`,
          String.raw`由 $f(0)<0$ 与 $f$ 在 $0$ 处连续（局部保号性），存在 $\delta>0$ 使 $x\in[0,\delta)$ 时 $f(x)<0$。于是 $\frac\delta2\in E$，$c\ge\frac\delta2>0$。`,
          String.raw`同理由 $f(1)>0$，存在 $\delta'>0$ 使 $x\in(1-\delta',1]$ 时 $f(x)>0$，这些点都不属于 $E$，故 $c\le1-\delta'<1$。`,
          String.raw`由上确界的定义，对每个 $n$ 存在 $x_n\in E$ 使 $c-\frac1n<x_n\le c$，于是 $x_n\to c$ 且 $f(x_n)<0$。`,
          String.raw`由 $f$ 在 $c$ 处连续，$f(c)=\lim\limits_{n\to\infty}f(x_n)\le0$（极限的保序性）。`,
          String.raw`又 $c<1$，故可令 $x_n'=c+\frac{1-c}{n}\in(c,1]$。由 $c$ 是上界，$x_n'\notin E$，即 $f(x_n')\ge0$。`,
          String.raw`$x_n'\to c$，由连续性 $f(c)=\lim\limits_{n\to\infty}f(x_n')\ge0$。结合第 5 步得 $f(c)=0$，且 $0<c<1$。`,
          String.raw`⑵ 设 $f$ 严格递增。对 $x<c$，$f(x)<f(c)=0$，故 $x\in E$；而 $f(c)=0$ 说明 $c\notin E$；对 $x>c$，$f(x)>f(c)=0$，故 $x\notin E$。所以 $E=[0,c)$。`,
          String.raw`严格递增保证零点唯一：若 $x_1<x_2$ 都是零点，则 $f(x_1)<f(x_2)$，与 $f(x_1)=f(x_2)=0$ 矛盾。`,
          String.raw`结合 ⑴ 的存在性，$f$ 在 $[0,1]$ 上有且只有一个零点，就是 $c$。`
        ],
        answer: String.raw`$c=\sup E$ 满足 $0<c<1$ 且 $f(c)=0$；若 $f$ 严格递增，则 $E=[0,c)$，$f$ 在 $[0,1]$ 上的唯一零点是 $c$。`,
        keyMethod: String.raw`上确界 + 双侧逼近：左侧用 $E$ 内点列、右侧用 $E$ 外点列，两次使用连续性的保序性。`,
        commonError: String.raw`不验证 $c$ 的内点性就从右侧取点；或把 $c\in E$ 与 $c\notin E$ 混为一谈，导致 $E=[0,c]$ 的错误刻画。`,
        knowledgePoints: ['确界与实数连续性公理', '介值定理与零点存在定理'],
        source: '阶段 C 原创综合例题'
      }
    ]
  },
  'pk-2-4': {
    examples: [
      {
        id: 'ex-pk-ch2-comp1',
        sectionId: 'pk-2-4',
        label: '综合例题 1 · 全微分形式不变性与隐函数、参数方程互检',
        problem: String.raw`设曲线 $C$ 由方程 $\arctan\dfrac{y}{x}=\ln\sqrt{x^{2}+y^{2}}$（$x>0$）确定。⑴ 利用一阶微分形式不变性求 $\dfrac{dy}{dx}$；⑵ 以 $\theta=\arctan\dfrac{y}{x}$ 为参数，验证 $C$ 可参数化为 $x=e^{\theta}\cos\theta,\ y=e^{\theta}\sin\theta$（$-\frac\pi2<\theta<\frac\pi2$），并用参数方程求导核对 ⑴ 的结果；⑶ 求 $C$ 在点 $(1,0)$ 处的切线方程，并指出 $C$ 上切线竖直的点。`,
        approach: [
          String.raw`把方程看成两个可微函数的相等，两边同时取微分，求导问题就退化为微分运算，这就是一阶微分形式不变性。`,
          String.raw`用 $\theta=\arctan(y/x)$ 作参数，把 $x,y$ 都用 $\theta$ 表示，从而验证参数式并独立算一次导数。`,
          String.raw`切线斜率就是导数；竖直切线对应分母为零，需要回到参数式看 $dx/d\theta$。`
        ],
        solution: [
          String.raw`记 $u=\dfrac yx$，则 $d\arctan u=\dfrac{du}{1+u^{2}}$，其中 $du=\dfrac{x\,dy-y\,dx}{x^{2}}$，$1+u^{2}=\dfrac{x^{2}+y^{2}}{x^{2}}$。`,
          String.raw`故 $d\arctan\dfrac yx=\dfrac{x\,dy-y\,dx}{x^{2}+y^{2}}$。`,
          String.raw`右端 $d\ln\sqrt{x^{2}+y^{2}}=\dfrac12d\ln(x^{2}+y^{2})=\dfrac{x\,dx+y\,dy}{x^{2}+y^{2}}$。`,
          String.raw`两边微分相等并乘以 $x^{2}+y^{2}$：$x\,dy-y\,dx=x\,dx+y\,dy$，即 $(x-y)dy=(x+y)dx$。`,
          String.raw`当 $x\neq y$ 时 $\dfrac{dy}{dx}=\dfrac{x+y}{x-y}$；当 $x=y$ 时只能 $dx=0$，切线竖直。`,
          String.raw`⑵ 令 $\theta=\arctan\dfrac yx\in\left(-\frac\pi2,\frac\pi2\right)$，则 $\dfrac yx=\tan\theta$；原方程即 $\theta=\ln r$，$r=\sqrt{x^{2}+y^{2}}=e^{\theta}$。`,
          String.raw`于是 $x=r\cos\theta=e^{\theta}\cos\theta$，$y=r\sin\theta=e^{\theta}\sin\theta$。代回验证：$\arctan(\tan\theta)=\theta=\ln e^{\theta}$，这里用到 $\theta$ 落在主值区间。`,
          String.raw`参数求导：$\dfrac{dx}{d\theta}=e^{\theta}(\cos\theta-\sin\theta)$，$\dfrac{dy}{d\theta}=e^{\theta}(\sin\theta+\cos\theta)$，故 $\dfrac{dy}{dx}=\dfrac{\sin\theta+\cos\theta}{\cos\theta-\sin\theta}$。`,
          String.raw`把参数式代入第 5 步：$\dfrac{x+y}{x-y}=\dfrac{\cos\theta+\sin\theta}{\cos\theta-\sin\theta}$，与第 8 步完全一致，形式不变性得到核对。`,
          String.raw`⑶ 点 $(1,0)$ 对应 $\theta=0$（此时 $r=1$），斜率为 $1$，切线为 $y=x-1$。`,
          String.raw`竖直切线出现在 $\cos\theta=\sin\theta$，即 $\theta=\frac\pi4$，对应点 $\left(\dfrac{e^{\pi/4}}{\sqrt2},\dfrac{e^{\pi/4}}{\sqrt2}\right)$，切线为 $x=\dfrac{e^{\pi/4}}{\sqrt2}$。`
        ],
        answer: String.raw`$\dfrac{dy}{dx}=\dfrac{x+y}{x-y}$（$x\neq y$）；$C$ 在 $(1,0)$ 处的切线为 $y=x-1$；在 $\theta=\frac\pi4$ 即点 $\left(\dfrac{e^{\pi/4}}{\sqrt2},\dfrac{e^{\pi/4}}{\sqrt2}\right)$ 处切线竖直。`,
        keyMethod: String.raw`对等式两边同时取微分（形式不变性），再以 $\theta=\arctan(y/x)$ 为参数独立求导互相核对。`,
        commonError: String.raw`忘记 $\arctan$ 的主值范围，把参数范围写成全体实数；或求出导数后不讨论 $x-y=0$ 的竖直切线情形。`,
        knowledgePoints: ['一阶微分的形式不变性', '隐函数求导法', '参数方程所确定函数的导数'],
        source: '阶段 C 原创综合例题'
      }
    ]
  },
  'pk-2-9': {
    examples: [
      {
        id: 'ex-pk-ch2-comp2',
        sectionId: 'pk-2-9',
        label: '综合例题 2 · 变上限积分与积分中值定理',
        problem: String.raw`设 $f$ 在 $[0,+\infty)$ 上连续，$F(x)=\int_0^x (x-t)f(t)\,dt$（$x\ge0$）。⑴ 证明 $F'(x)=\int_0^x f(t)\,dt$，$F''(x)=f(x)$（$x>0$）；⑵ 证明存在 $\xi_x\in[0,x]$ 使 $F(x)=\dfrac{x^{2}}{2}f(\xi_x)$，并求 $\lim\limits_{x\to0^{+}}\dfrac{F(x)}{x^{2}}$；⑶ 若 $\lim\limits_{x\to+\infty}f(x)=L$，证明 $\lim\limits_{x\to+\infty}\dfrac{F(x)}{x^{2}}=\dfrac L2$。`,
        approach: [
          String.raw`含参上限的积分先拆成 $x\int_0^x f-\int_0^x tf$，再用乘积法则与变上限求导。`,
          String.raw`被积函数中 $x-t\ge0$，可把 $f$ 提到积分号外，这正是积分中值定理的用法。`,
          String.raw`处理 $x\to+\infty$ 时做换元 $t=xs$，把区间固定为 $[0,1]$，再对 $f$ 的尾部一致小做分段放缩。`
        ],
        solution: [
          String.raw`拆分：$F(x)=x\int_0^x f(t)\,dt-\int_0^x tf(t)\,dt$。`,
          String.raw`由变上限积分求导与乘积法则：$F'(x)=\int_0^x f(t)\,dt+xf(x)-xf(x)=\int_0^x f(t)\,dt$。`,
          String.raw`再求导得 $F''(x)=f(x)$（$x>0$）。`,
          String.raw`⑵ 固定 $x>0$，权函数 $x-t$ 在 $[0,x]$ 上非负连续，$f$ 连续，由积分中值定理存在 $\xi_x\in[0,x]$ 使 $F(x)=f(\xi_x)\int_0^x(x-t)dt=\dfrac{x^{2}}{2}f(\xi_x)$。`,
          String.raw`由 $0\le\xi_x\le x$ 知 $x\to0^{+}$ 时 $\xi_x\to0$，再由 $f$ 在 $0$ 处连续得 $f(\xi_x)\to f(0)$，故 $\lim\limits_{x\to0^{+}}\dfrac{F(x)}{x^{2}}=\dfrac{f(0)}{2}$。`,
          String.raw`⑶ 对 $x>0$ 作换元 $t=xs$：$F(x)=x^{2}\int_0^1(1-s)f(xs)\,ds$，于是 $\dfrac{F(x)}{x^{2}}=\int_0^1(1-s)f(xs)\,ds$。`,
          String.raw`因 $f(x)\to L$，$f$ 在 $[0,+\infty)$ 上有界：存在 $K>0$ 使 $|f(t)-L|\le K$ 对一切 $t\ge0$ 成立。`,
          String.raw`任给 $\varepsilon>0$，取 $\delta\in(0,1)$ 使 $K\delta<\dfrac\varepsilon2$。由 $f(x)\to L$，存在 $T>0$ 使 $t>T$ 时 $|f(t)-L|<\varepsilon$。`,
          String.raw`令 $X=\dfrac{T}{\delta}$。当 $x>X$ 时，对 $s\in[\delta,1]$ 有 $xs\ge x\delta>T$，故 $|f(xs)-L|<\varepsilon$；对 $s\in[0,\delta]$ 只用有界性。`,
          String.raw`估计：$\left|\dfrac{F(x)}{x^{2}}-\dfrac L2\right|=\left|\int_0^1(1-s)(f(xs)-L)ds\right|\le K\int_0^\delta(1-s)ds+\varepsilon\int_\delta^1(1-s)ds\le K\delta+\dfrac\varepsilon2<\varepsilon$。`,
          String.raw`故 $\lim\limits_{x\to+\infty}\dfrac{F(x)}{x^{2}}=\dfrac L2$（这里用到 $\int_0^1(1-s)ds=\frac12$）。`
        ],
        answer: String.raw`⑴ $F'(x)=\int_0^x f(t)dt$，$F''(x)=f(x)$；⑵ $\lim\limits_{x\to0^{+}}\dfrac{F(x)}{x^{2}}=\dfrac{f(0)}{2}$；⑶ $\lim\limits_{x\to+\infty}\dfrac{F(x)}{x^{2}}=\dfrac L2$。`,
        keyMethod: String.raw`变上限积分求导 + 积分中值定理 + 换元 $t=xs$ 后对 $f$ 的尾部做分段一致放缩。`,
        commonError: String.raw`拆分后忘记 $x$ 也是上限，漏掉 $xf(x)-xf(x)$ 的抵消；或直接对 $F$ 用洛必达而不说明 $F''=f$ 的依据。`,
        knowledgePoints: ['变限积分的求导法则', '积分中值定理', '变上限积分是原函数'],
        source: '阶段 C 原创综合例题'
      }
    ]
  },
  'pk-3-4': {
    examples: [
      {
        id: 'ex-pk-ch3-comp1',
        sectionId: 'pk-3-4',
        label: '综合例题 1 · 区间翻转对称与换元定限',
        problem: String.raw`设 $f$ 在 $[0,1]$ 上连续，$I=\int_0^1 x f(\sin\pi x)\,dx$。⑴ 证明 $I=\dfrac12\int_0^1 f(\sin\pi x)\,dx$；⑵ 计算 $\displaystyle\int_0^1\dfrac{x}{2+\sin\pi x}\,dx$，要求写出每一步换元的积分限。`,
        approach: [
          String.raw`利用 $x$ 与 $1-x$ 关于区间中点对称，把 $x$ 换成 $1-x$，再把两个等式相加消去 $x$。`,
          String.raw`取 $f(u)=\dfrac{1}{2+u}$，先用 $u=\pi x$ 消去 $\pi$，再把 $[0,\pi]$ 对称压缩到 $\left[0,\frac\pi2\right]$。`,
          String.raw`最后用 $t=\tan\frac u2$ 把三角有理式化为有理函数，此时 $t\in[0,1]$，换元仍是有限区间。`
        ],
        solution: [
          String.raw`⑴ 在 $I$ 中令 $x=1-t$，则 $dx=-dt$，$\sin\pi(1-t)=\sin\pi t$，积分限由 $0\to1$ 变为 $1\to0$。`,
          String.raw`于是 $I=\int_1^0(1-t)f(\sin\pi t)(-dt)=\int_0^1(1-t)f(\sin\pi t)\,dt=\int_0^1(1-x)f(\sin\pi x)\,dx$。`,
          String.raw`两式相加：$2I=\int_0^1[x+(1-x)]f(\sin\pi x)\,dx=\int_0^1 f(\sin\pi x)\,dx$，即 $I=\dfrac12\int_0^1 f(\sin\pi x)\,dx$。`,
          String.raw`⑵ 取 $f(u)=\dfrac{1}{2+u}$，得 $I=\dfrac12\int_0^1\dfrac{dx}{2+\sin\pi x}$。`,
          String.raw`令 $u=\pi x$，$dx=\dfrac{du}{\pi}$，$x:0\to1$ 对应 $u:0\to\pi$，故 $I=\dfrac{1}{2\pi}\int_0^\pi\dfrac{du}{2+\sin u}$。`,
          String.raw`由 $\sin(\pi-u)=\sin u$，在 $\left[\frac\pi2,\pi\right]$ 上令 $u=\pi-v$，得 $\int_0^\pi=\int_0^{\pi/2}+\int_0^{\pi/2}=2\int_0^{\pi/2}$，故 $I=\dfrac{1}{\pi}\int_0^{\pi/2}\dfrac{du}{2+\sin u}$。`,
          String.raw`令 $t=\tan\dfrac u2$，$u:0\to\frac\pi2$ 对应 $t:0\to1$；$\sin u=\dfrac{2t}{1+t^{2}}$，$du=\dfrac{2dt}{1+t^{2}}$。`,
          String.raw`代入：$\dfrac{du}{2+\sin u}=\dfrac{2dt}{(1+t^{2})\left(2+\frac{2t}{1+t^{2}}\right)}=\dfrac{dt}{1+t+t^{2}}$。`,
          String.raw`配方：$1+t+t^{2}=\left(t+\frac12\right)^{2}+\frac34$，故 $\int_0^1\dfrac{dt}{1+t+t^{2}}=\dfrac{2}{\sqrt3}\left[\arctan\dfrac{2t+1}{\sqrt3}\right]_0^1=\dfrac{2}{\sqrt3}\left(\dfrac\pi3-\dfrac\pi6\right)=\dfrac{\pi}{3\sqrt3}$。`,
          String.raw`于是 $I=\dfrac{1}{\pi}\cdot\dfrac{\pi}{3\sqrt3}=\dfrac{1}{3\sqrt3}=\dfrac{\sqrt3}{9}$。`
        ],
        answer: String.raw`$I=\dfrac{\sqrt3}{9}$。`,
        keyMethod: String.raw`区间翻转 $x\mapsto1-x$ 把带权 $x$ 的积分化为无权积分，再用 $u=\pi x$、对称压缩与 $t=\tan(u/2)$ 逐层换元。`,
        commonError: String.raw`换元后忘记改积分限（尤其 $x=1-t$ 使上下限颠倒）；把 $\int_{\pi/2}^{\pi}$ 直接当作与 $\int_0^{\pi/2}$ 相等而漏掉换元步骤。`,
        knowledgePoints: ['定积分的换元法（换元必换限）', '奇偶函数与周期函数的定积分', '翻转公式'],
        source: '阶段 C 原创综合例题'
      }
    ]
  },
  'pk-3-5': {
    examples: [
      {
        id: 'ex-pk-ch3-comp2',
        sectionId: 'pk-3-5',
        label: '综合例题 2 · 弧长、旋转体体积与侧面积',
        problem: String.raw`设曲线弧 $\Gamma:y=\dfrac{x^{2}}{2}$（$0\le x\le1$）。⑴ 求 $\Gamma$ 的弧长 $s$；⑵ 求 $\Gamma$ 与 $x$ 轴、直线 $x=1$ 所围图形绕 $x$ 轴旋转所得旋转体的体积 $V$；⑶ 求 $\Gamma$ 绕 $x$ 轴旋转所得旋转曲面的侧面积 $S$。`,
        approach: [
          String.raw`三个量都归结为对 $x$ 的积分，先统一算出 $y'$ 与弧微分 $ds=\sqrt{1+y'^{2}}\,dx$。`,
          String.raw`弧长与侧面积要用 $ds$，体积只用截面圆面积 $\pi y^{2}$，注意区分被积表达式。`,
          String.raw`侧面积积分含 $x^{2}\sqrt{1+x^{2}}$，作 $x=\tan\theta$ 后用 $\sec$ 的递推公式。`
        ],
        solution: [
          String.raw`$y'=x$，弧微分 $ds=\sqrt{1+x^{2}}\,dx$。`,
          String.raw`⑴ $s=\int_0^1\sqrt{1+x^{2}}\,dx$。`,
          String.raw`用公式 $\int\sqrt{1+x^{2}}dx=\dfrac12\left[x\sqrt{1+x^{2}}+\ln\left(x+\sqrt{1+x^{2}}\right)\right]$，得 $s=\dfrac12\left[\sqrt2+\ln(1+\sqrt2)\right]$。`,
          String.raw`⑵ 截面是半径 $y$ 的圆，$V=\pi\int_0^1y^{2}dx=\pi\int_0^1\dfrac{x^{4}}{4}dx=\dfrac{\pi}{20}$。`,
          String.raw`⑶ 侧面积 $S=2\pi\int_0^1y\,ds=\pi\int_0^1x^{2}\sqrt{1+x^{2}}\,dx$。`,
          String.raw`令 $x=\tan\theta$，$\theta:0\to\frac\pi4$，$dx=\sec^{2}\theta\,d\theta$，$\sqrt{1+x^{2}}=\sec\theta$，于是 $S=\pi\int_0^{\pi/4}\tan^{2}\theta\sec^{3}\theta\,d\theta$。`,
          String.raw`用 $\tan^{2}\theta=\sec^{2}\theta-1$：$S=\pi\int_0^{\pi/4}\left(\sec^{5}\theta-\sec^{3}\theta\right)d\theta$。`,
          String.raw`由 $\int\sec^{3}\theta\,d\theta=\dfrac12\left(\sec\theta\tan\theta+\ln|\sec\theta+\tan\theta|\right)$ 与 $\int\sec^{5}\theta\,d\theta=\dfrac14\sec^{3}\theta\tan\theta+\dfrac34\int\sec^{3}\theta\,d\theta$，得 $\int\left(\sec^{5}-\sec^{3}\right)d\theta=\dfrac14\sec^{3}\theta\tan\theta-\dfrac14\int\sec^{3}\theta\,d\theta$。`,
          String.raw`在 $\left[0,\frac\pi4\right]$ 上 $\sec\frac\pi4=\sqrt2$，$\tan\frac\pi4=1$，$\int_0^{\pi/4}\sec^{3}\theta\,d\theta=\dfrac12\left[\sqrt2+\ln(1+\sqrt2)\right]$，故 $\int_0^{\pi/4}\left(\sec^{5}-\sec^{3}\right)d\theta=\dfrac{\sqrt2}{2}-\dfrac{\sqrt2+\ln(1+\sqrt2)}{8}=\dfrac{3\sqrt2-\ln(1+\sqrt2)}{8}$。`,
          String.raw`所以 $S=\dfrac{\pi\left(3\sqrt2-\ln(1+\sqrt2)\right)}{8}$。`
        ],
        answer: String.raw`$s=\dfrac{\sqrt2+\ln(1+\sqrt2)}{2}$，$V=\dfrac{\pi}{20}$，$S=\dfrac{\pi\left(3\sqrt2-\ln(1+\sqrt2)\right)}{8}$。`,
        keyMethod: String.raw`先统一弧微分 $ds=\sqrt{1+y'^{2}}dx$，再按“弧长用 $ds$、体积用 $\pi y^{2}$、侧面积用 $2\pi y\,ds$”选择被积表达式。`,
        commonError: String.raw`把侧面积写成 $2\pi\int y^{2}dx$（那是体积的被积式）；或换元 $x=\tan\theta$ 后仍用 $0\to1$ 作积分限。`,
        knowledgePoints: ['曲线的弧长与弧微分', '旋转体与已知截面立体的体积', '旋转体的侧面积'],
        source: '阶段 C 原创综合例题'
      }
    ]
  },
  'pk-4-4': {
    examples: [
      {
        id: 'ex-pk-ch4-comp1',
        sectionId: 'pk-4-4',
        label: '综合例题 1 · 拉格朗日余项的符号与近似计算',
        problem: String.raw`设 $f(x)=\ln(1+x)$。⑴ 写出 $f$ 在 $x=0$ 处带拉格朗日余项的四阶泰勒公式；⑵ 利用不同阶的余项证明：当 $x>0$ 时 $x-\dfrac{x^{2}}{2}<\ln(1+x)<x-\dfrac{x^{2}}{2}+\dfrac{x^{3}}{3}$；⑶ 用 ⑴ 计算 $\ln1.2$ 的近似值，并证明误差小于 $10^{-4}$。`,
        approach: [
          String.raw`逐阶求导并在 $x=0$ 取值，注意 $\ln(1+x)$ 各阶导数的符号与阶乘的约分。`,
          String.raw`余项的正负决定泰勒多项式在真值的哪一侧，比较二阶与三阶余项即可得到夹逼。`,
          String.raw`近似计算时余项中的 $1+\xi>1$，可用放大得到与 $x$ 有关的显式误差界。`
        ],
        solution: [
          String.raw`$f'(x)=\dfrac{1}{1+x}$，$f''(x)=-\dfrac{1}{(1+x)^{2}}$，$f'''(x)=\dfrac{2}{(1+x)^{3}}$，$f^{(4)}(x)=-\dfrac{6}{(1+x)^{4}}$，$f^{(5)}(x)=\dfrac{24}{(1+x)^{5}}$。`,
          String.raw`在 $0$ 处：$f(0)=0$，$f'(0)=1$，$f''(0)=-1$，$f'''(0)=2$，$f^{(4)}(0)=-6$。`,
          String.raw`故 $\ln(1+x)=x-\dfrac{x^{2}}{2}+\dfrac{x^{3}}{3}-\dfrac{x^{4}}{4}+R_4$，其中 $R_4=\dfrac{f^{(5)}(\xi)}{5!}x^{5}=\dfrac{x^{5}}{5(1+\xi)^{5}}$，$\xi$ 介于 $0$ 与 $x$ 之间。`,
          String.raw`⑵ 取三阶公式的余项 $R_3=\dfrac{f^{(4)}(\eta)}{4!}x^{4}=-\dfrac{x^{4}}{4(1+\eta)^{4}}$。当 $x>0$ 时 $\eta\in(0,x)$，$R_3<0$，故 $\ln(1+x)<x-\dfrac{x^{2}}{2}+\dfrac{x^{3}}{3}$。`,
          String.raw`再取二阶公式的余项 $R_2=\dfrac{f'''(\zeta)}{3!}x^{3}=\dfrac{x^{3}}{3(1+\zeta)^{3}}$，其中 $\zeta\in(0,x)$，$R_2>0$，故 $\ln(1+x)>x-\dfrac{x^{2}}{2}$。`,
          String.raw`⑶ 取 $x=0.2$，四阶泰勒多项式 $P_4(0.2)=0.2-0.02+\dfrac{0.008}{3}-0.0004$。`,
          String.raw`计算：$0.2-0.02=0.18$，$\dfrac{0.008}{3}=0.0026667$，故 $P_4(0.2)=0.1822667$。`,
          String.raw`误差 $|R_4|=\left|\dfrac{0.2^{5}}{5(1+\xi)^{5}}\right|\le\dfrac{0.00032}{5}=6.4\times10^{-5}<10^{-4}$（因 $1+\xi>1$，实际误差更小）。`,
          String.raw`所以 $\ln1.2\approx0.1822667$，绝对误差小于 $6.4\times10^{-5}$；与真值 $0.1823216$ 相差约 $5.5\times10^{-5}$，与估计相符，故 $0.1823$ 是可靠的近似值。`
        ],
        answer: String.raw`$\ln1.2\approx0.1822667$，误差不超过 $6.4\times10^{-5}$（从而小于 $10^{-4}$）。`,
        keyMethod: String.raw`拉格朗日余项既给出误差界，其符号又决定泰勒多项式在真值的哪一侧，一题两用。`,
        commonError: String.raw`把四阶泰勒多项式误写成展开到 $x^{5}$；或误取 $|f^{(5)}|\le1$，把误差界缩小 $24$ 倍从而误判精度。`,
        knowledgePoints: ['泰勒中值定理（拉格朗日余项）', '误差估计与近似计算'],
        source: '阶段 C 原创综合例题'
      }
    ]
  },
  'pk-4-5': {
    examples: [
      {
        id: 'ex-pk-ch4-comp2',
        sectionId: 'pk-4-5',
        label: '综合例题 2 · 内接圆柱的体积与侧面积最优问题',
        problem: String.raw`设圆锥的高为 $H$、底面半径为 $R$（$H,R>0$）。在圆锥内作一同轴圆柱：下底面落在圆锥底面上，上底面圆周落在圆锥侧面上。⑴ 求圆柱体积的最大值及此时的圆柱高；⑵ 求圆柱侧面积的最大值及此时的圆柱高；⑶ 比较两个最优圆柱，说明体积最大与侧面积最大能否由同一个圆柱同时实现。`,
        approach: [
          String.raw`用轴截面中的相似三角形把上底半径 $r$ 表示为高 $h$ 的函数，把问题化为一元最值。`,
          String.raw`分别对体积与侧面积求导，用一阶导数的符号变化（或二阶导数）判别极大。`,
          String.raw`两个目标函数不同，最大值点一般不同，需要比较 $h$ 的取值。`
        ],
        solution: [
          String.raw`设圆柱高为 $h\in(0,H)$，上底半径为 $r$。由轴截面相似：$\dfrac rR=\dfrac{H-h}{H}$，故 $r=R\left(1-\dfrac hH\right)$。`,
          String.raw`⑴ 体积 $V(h)=\pi r^{2}h=\pi R^{2}h\left(1-\dfrac hH\right)^{2}$。`,
          String.raw`求导：$V'(h)=\pi R^{2}\left(1-\dfrac hH\right)\left(1-\dfrac{3h}{H}\right)$。`,
          String.raw`在 $(0,H)$ 内唯一临界点 $h=\dfrac H3$；当 $0<h<\frac H3$ 时 $V'>0$，当 $\frac H3<h<H$ 时 $V'<0$。`,
          String.raw`故 $h=\dfrac H3$ 是唯一极大值点，也是最大值点。`,
          String.raw`最大值 $V_{\max}=\pi R^{2}\cdot\dfrac H3\cdot\left(\dfrac23\right)^{2}=\dfrac{4\pi R^{2}H}{27}$，此时 $r=\dfrac{2R}{3}$。`,
          String.raw`⑵ 侧面积 $S(h)=2\pi rh=2\pi Rh\left(1-\dfrac hH\right)$。`,
          String.raw`$S'(h)=2\pi R\left(1-\dfrac{2h}{H}\right)$，临界点 $h=\dfrac H2$；且 $S''(h)=-\dfrac{4\pi R}{H}<0$，故为最大值点。`,
          String.raw`最大值 $S_{\max}=2\pi R\cdot\dfrac H2\cdot\dfrac12=\dfrac{\pi RH}{2}$，此时 $r=\dfrac R2$。`,
          String.raw`⑶ 体积最大时 $h=\dfrac H3$，侧面积最大时 $h=\dfrac H2$，两者不同，故不能由同一个圆柱同时实现；体积最优的圆柱更矮更粗，侧面积最优的圆柱更高更细。`
        ],
        answer: String.raw`$V_{\max}=\dfrac{4\pi R^{2}H}{27}$（$h=\dfrac H3$，$r=\dfrac{2R}{3}$）；$S_{\max}=\dfrac{\pi RH}{2}$（$h=\dfrac H2$，$r=\dfrac R2$）；两个最优圆柱不同。`,
        keyMethod: String.raw`用轴截面相似消去约束，把体积与侧面积分别化为一元函数，再用费马必要条件与一阶（或二阶）充分条件判别最值。`,
        commonError: String.raw`把圆柱体积误写成 $\pi r^{2}H$（用了圆锥高而不是圆柱高）；或忘记 $h$ 的定义域 $(0,H)$，漏掉端点比较。`,
        knowledgePoints: ['极值点的一阶必要条件（费马定理）', '极值的两个充分判别法', '最值问题'],
        source: '阶段 C 原创综合例题'
      }
    ]
  },
  'pk-5-3': {
    examples: [
      {
        id: 'ex-pk-ch5-comp1',
        sectionId: 'pk-5-3',
        label: '综合例题 1 · 直线与平面位置关系的联立求解',
        problem: String.raw`已知点 $A(1,-1,2)$，平面 $\Pi_1:x+y-2z+3=0$，直线 $L_0:\dfrac{x-1}{2}=\dfrac{y}{-1}=\dfrac{z+1}{3}$。⑴ 求过 $A$、平行于 $\Pi_1$ 且垂直于 $L_0$ 的直线 $L$ 的方程；⑵ 求 $L$ 与平面 $\Pi_2:2x-y+z=1$ 的交点；⑶ 求 $L$ 到 $\Pi_1$ 的距离，并说明该距离与 $L$ 上点的选取无关。`,
        approach: [
          String.raw`“平行于平面”给出方向向量与法向量内积为零，“垂直于直线”给出方向向量与 $L_0$ 方向内积为零，故方向向量是这两向量的外积。`,
          String.raw`求交点要把直线写成参数式再代入平面方程。`,
          String.raw`直线与平面平行时，各点到平面的有向距离相同，可用点到平面距离公式。`
        ],
        solution: [
          String.raw`$\Pi_1$ 的法向量 $\vec n_1=(1,1,-2)$，$L_0$ 的方向向量 $\vec d_0=(2,-1,3)$。`,
          String.raw`设 $L$ 的方向向量为 $\vec d$，条件为 $\vec d\cdot\vec n_1=0$ 且 $\vec d\cdot\vec d_0=0$，故 $\vec d\parallel\vec n_1\times\vec d_0$。`,
          String.raw`计算外积：$\vec n_1\times\vec d_0=(1\cdot3-(-2)(-1),\,(-2)\cdot2-1\cdot3,\,1\cdot(-1)-1\cdot2)=(1,-7,-3)$。`,
          String.raw`验证：$(1,-7,-3)\cdot(1,1,-2)=1-7+6=0$，$(1,-7,-3)\cdot(2,-1,3)=2+7-9=0$，两个条件都满足。`,
          String.raw`⑴ 所求直线为 $\dfrac{x-1}{1}=\dfrac{y+1}{-7}=\dfrac{z-2}{-3}$。`,
          String.raw`⑵ 令参数式 $(x,y,z)=(1+t,\,-1-7t,\,2-3t)$，代入 $\Pi_2$：$2(1+t)-(-1-7t)+(2-3t)=5+6t=1$。`,
          String.raw`解得 $t=-\dfrac23$，交点 $P\left(\dfrac13,\dfrac{11}{3},4\right)$。代回验算：$\dfrac23-\dfrac{11}{3}+4=1$。`,
          String.raw`⑶ $L$ 的方向与 $\vec n_1$ 垂直，故 $L\parallel\Pi_1$（且 $A\notin\Pi_1$）。$L$ 到 $\Pi_1$ 的距离等于 $A$ 到 $\Pi_1$ 的距离：$d=\dfrac{|1-1-4+3|}{\sqrt{1+1+4}}=\dfrac{1}{\sqrt6}=\dfrac{\sqrt6}{6}$。`,
          String.raw`与点的选取无关：沿 $L$ 的方向移动时，有向距离函数 $\dfrac{x+y-2z+3}{\sqrt6}$ 的方向导数为 $\dfrac{\vec n_1\cdot\vec d}{\sqrt6}=0$，故它在 $L$ 上为常数。`
        ],
        answer: String.raw`⑴ $\dfrac{x-1}{1}=\dfrac{y+1}{-7}=\dfrac{z-2}{-3}$；⑵ $\left(\dfrac13,\dfrac{11}{3},4\right)$；⑶ $d=\dfrac{\sqrt6}{6}$。`,
        keyMethod: String.raw`方向向量取平面法向量与已知直线方向向量的外积；位置关系问题一律先写成内积、外积的代数条件再求解。`,
        commonError: String.raw`把“平行于平面”误写成方向向量与法向量平行；求交点时代入后不检验，或距离公式中漏取绝对值。`,
        knowledgePoints: ['平面的点法式与一般方程', '直线的方程', '点到平面的距离与三点式'],
        source: '阶段 C 原创综合例题'
      }
    ]
  },
  'pk-5-4': {
    examples: [
      {
        id: 'ex-pk-ch5-comp2',
        sectionId: 'pk-5-4',
        label: '综合例题 2 · 旋转曲面、截痕与柱面的辨析',
        problem: String.raw`在 $yOz$ 平面上取椭圆 $\Gamma:\dfrac{y^{2}}{4}+\dfrac{(z-2)^{2}}{9}=1$，将 $\Gamma$ 绕 $z$ 轴旋转一周得曲面 $S$。⑴ 求 $S$ 的方程并指出它的类型；⑵ 用平面 $z=h$ 截 $S$，按 $h$ 的取值范围讨论截痕的形状；⑶ 判断 $S$ 是否为柱面，说明理由；⑷ 以 $S$ 与坐标面 $x=0$ 的交线为准线、母线平行于 $x$ 轴作柱面 $S_1$，求 $S_1$ 的方程并证明 $S\cap S_1=\Gamma$。`,
        approach: [
          String.raw`绕 $z$ 轴旋转时，把原方程中的 $y^{2}$ 换成 $x^{2}+y^{2}$，$z$ 保持不变。`,
          String.raw`截痕法：令 $z=h$，观察方程右端随 $h$ 的符号变化。`,
          String.raw`柱面的本质是“沿某方向平移准线”，方程中缺少某个变量；若有界则一定不是柱面，联立两方程即可定出交线。`
        ],
        solution: [
          String.raw`⑴ 旋转把 $y^{2}$ 换成 $x^{2}+y^{2}$：$S:\dfrac{x^{2}+y^{2}}{4}+\dfrac{(z-2)^{2}}{9}=1$。`,
          String.raw`这是中心在 $(0,0,2)$、半轴长依次为 $2,2,3$ 的旋转椭球面（绕 $z$ 轴旋转的椭球面）。`,
          String.raw`⑵ 令 $z=h$：$\dfrac{x^{2}+y^{2}}{4}=1-\dfrac{(h-2)^{2}}{9}$。`,
          String.raw`当 $|h-2|<3$（即 $-1<h<5$）时右端为正，截痕是圆 $x^{2}+y^{2}=4\left(1-\dfrac{(h-2)^{2}}{9}\right)$，半径为 $2\sqrt{1-\dfrac{(h-2)^{2}}{9}}$。`,
          String.raw`当 $h=5$ 或 $h=-1$ 时右端为零，截痕退化为一点 $(0,0,h)$；当 $|h-2|>3$ 时右端为负，截痕为空集。`,
          String.raw`⑶ 先看平行于 $x$ 轴的直线：把 $(x_0+t,y_0,z_0)$ 代入 $S$ 得 $\dfrac{(x_0+t)^{2}+y_0^{2}}{4}=1-\dfrac{(z_0-2)^{2}}{9}$，右端为常数而左端随 $t$ 严格变化，故这样的直线不可能整条落在 $S$ 上。`,
          String.raw`更一般地，$S$ 有界：由方程得 $x^{2}+y^{2}\le4$，$|z-2|\le3$；而柱面上每点都有一条整条母线通过，故柱面必无界。所以 $S$ 不是柱面。`,
          String.raw`⑷ $x=0$ 时 $S$ 的方程化为 $\dfrac{y^{2}}{4}+\dfrac{(z-2)^{2}}{9}=1$，即 $\Gamma$。母线平行于 $x$ 轴的柱面方程与 $x$ 无关，故 $S_1:\dfrac{y^{2}}{4}+\dfrac{(z-2)^{2}}{9}=1$（椭圆柱面）。`,
          String.raw`若 $(x,y,z)\in S\cap S_1$，由 $S_1$ 得 $\dfrac{y^{2}}{4}+\dfrac{(z-2)^{2}}{9}=1$；代入 $S$ 得 $\dfrac{x^{2}}{4}+1=1$，故 $x=0$。`,
          String.raw`反之，$x=0$ 且满足 $S_1$ 的点显然属于 $S$，故 $S\cap S_1=\Gamma$。`
        ],
        answer: String.raw`⑴ $S:\dfrac{x^{2}+y^{2}}{4}+\dfrac{(z-2)^{2}}{9}=1$，是旋转椭球面；⑵ $-1<h<5$ 时截痕为圆，$h=5$ 或 $h=-1$ 时退化为一点，$h<-1$ 或 $h>5$ 时截痕为空；⑶ 不是柱面；⑷ $S_1:\dfrac{y^{2}}{4}+\dfrac{(z-2)^{2}}{9}=1$，且 $S\cap S_1=\Gamma$。`,
        keyMethod: String.raw`旋转曲面用“$y^{2}\to x^{2}+y^{2}$”直接写出方程，截痕法判别类型；柱面用“缺少一个变量 + 沿该方向平移”刻画，有界性是否定柱面的快捷理由。`,
        commonError: String.raw`旋转时把 $z$ 也换成 $x^{2}+y^{2}$；或认为“方程中出现 $x^{2}+y^{2}$”就是柱面，忽略柱面方程必须缺少一个变量。`,
        knowledgePoints: ['二次曲面与九种标准方程', '柱面'],
        source: '阶段 C 原创综合例题'
      }
    ]
  },
  'pk-6-5': {
    examples: [
      {
        id: 'ex-pk-ch6-comp1',
        sectionId: 'pk-6-5',
        label: '综合例题 1 · 全微分形式不变性求隐函数偏导',
        problem: String.raw`设 $F(u,v,w)$ 在区域内有连续偏导数，$z=z(x,y)$ 由方程 $F(x+y,\ y+z,\ z+x)=0$ 确定，且在所讨论的点处 $F_2+F_3\neq0$（$F_1,F_2,F_3$ 表示 $F$ 对第一、二、三个变量的偏导数）。⑴ 用一阶全微分形式不变性求 $dz$ 及 $\dfrac{\partial z}{\partial x}$、$\dfrac{\partial z}{\partial y}$；⑵ 证明 $\dfrac{\partial z}{\partial x}-\dfrac{\partial z}{\partial y}=\dfrac{F_2-F_3}{F_2+F_3}$；⑶ 取 $F(u,v,w)=u^{2}+v^{2}-w$，在点 $(x,y,z)=(0,0,0)$ 处验证 ⑴⑵ 的公式，并与直接求偏导的结果对照。`,
        approach: [
          String.raw`把 $F$ 的三个中间变量分别记成 $u,v,w$，对 $F(u,v,w)=0$ 两边取全微分。`,
          String.raw`把所有 $dz$ 项归并，利用 $F_2+F_3\neq0$ 解出 $dz$，$dx$、$dy$ 的系数就是两个偏导数。`,
          String.raw`具体验证时先检查 $F(0,0,0)=0$ 与 $F_2+F_3\neq0$，这正是隐函数存在定理的条件。`
        ],
        solution: [
          String.raw`令 $u=x+y$，$v=y+z$，$w=z+x$，则方程为 $F(u,v,w)=0$。`,
          String.raw`由一阶全微分形式不变性：$F_1\,du+F_2\,dv+F_3\,dw=0$，即 $F_1(dx+dy)+F_2(dy+dz)+F_3(dz+dx)=0$。`,
          String.raw`按 $dx,dy,dz$ 归并：$(F_2+F_3)dz=-(F_1+F_3)dx-(F_1+F_2)dy$。`,
          String.raw`由 $F_2+F_3\neq0$：$dz=-\dfrac{F_1+F_3}{F_2+F_3}dx-\dfrac{F_1+F_2}{F_2+F_3}dy$（各偏导数在点 $(x+y,y+z,z+x)$ 处取值）。`,
          String.raw`故 $\dfrac{\partial z}{\partial x}=-\dfrac{F_1+F_3}{F_2+F_3}$，$\dfrac{\partial z}{\partial y}=-\dfrac{F_1+F_2}{F_2+F_3}$。`,
          String.raw`⑵ 两式相减：$\dfrac{\partial z}{\partial x}-\dfrac{\partial z}{\partial y}=\dfrac{-(F_1+F_3)+(F_1+F_2)}{F_2+F_3}=\dfrac{F_2-F_3}{F_2+F_3}$。`,
          String.raw`⑶ 取 $F(u,v,w)=u^{2}+v^{2}-w$，则 $F_1=2u$，$F_2=2v$，$F_3=-1$。在 $(0,0,0)$ 处 $u=v=w=0$，$F(0,0,0)=0$，$F_2+F_3=-1\neq0$，隐函数存在定理的条件满足。`,
          String.raw`公式 ⑴ 给出 $\dfrac{\partial z}{\partial x}=\dfrac{1}{-1}=-1$，$\dfrac{\partial z}{\partial y}=\dfrac{0}{-1}=0$；公式 ⑵ 给出 $\dfrac{\partial z}{\partial x}-\dfrac{\partial z}{\partial y}=\dfrac{0-(-1)}{-1}=-1$。`,
          String.raw`直接求导：方程即 $(x+y)^{2}+(y+z)^{2}-(z+x)=0$。对 $x$ 求偏导得 $2(x+y)+2(y+z)z_x-z_x-1=0$，即 $z_x=\dfrac{1-2(x+y)}{2(y+z)-1}$，在原点 $z_x=-1$。`,
          String.raw`对 $y$ 求偏导得 $2(x+y)+2(y+z)(1+z_y)-z_y=0$，即 $z_y=\dfrac{-2(x+y)-2(y+z)}{2(y+z)-1}$，在原点 $z_y=0$。于是 $z_x-z_y=-1$，与 ⑵ 一致。`
        ],
        answer: String.raw`⑴ $dz=-\dfrac{F_1+F_3}{F_2+F_3}dx-\dfrac{F_1+F_2}{F_2+F_3}dy$，$\dfrac{\partial z}{\partial x}=-\dfrac{F_1+F_3}{F_2+F_3}$，$\dfrac{\partial z}{\partial y}=-\dfrac{F_1+F_2}{F_2+F_3}$；⑵ 成立；⑶ 在原点 $z_x=-1$，$z_y=0$，公式与直接求导一致。`,
        keyMethod: String.raw`对隐式等式整体取全微分（形式不变性），比逐个复合求导更不易漏项；再用隐函数存在定理的 $F_z\neq0$ 保证 $dz$ 可解。`,
        commonError: String.raw`把 $F_2\,dv$ 中的 $dv$ 只写成 $dz$，漏掉 $dy$（因为 $v=y+z$）；或把 $F_1,F_2,F_3$ 误当成对 $x,y,z$ 的偏导数。`,
        knowledgePoints: ['一阶全微分形式不变性', '多元复合函数链式法则', '一个方程的隐函数存在定理'],
        source: '阶段 C 原创综合例题'
      }
    ]
  },
  'pk-6-9': {
    examples: [
      {
        id: 'ex-pk-ch6-comp2',
        sectionId: 'pk-6-9',
        label: '综合例题 2 · 黑塞矩阵判别与拉格朗日乘子联合求最值',
        problem: String.raw`求 $f(x,y)=x^{4}+y^{4}-4xy+1$ 在闭圆盘 $D=\{(x,y)\mid x^{2}+y^{2}\le2\}$ 上的最大值与最小值。`,
        approach: [
          String.raw`闭圆盘上连续函数必有最值，先求内部稳定点，用黑塞矩阵判别。`,
          String.raw`边界是光滑曲线，约束梯度不为零，用拉格朗日乘子法求候选点。`,
          String.raw`比较内部极值点与边界候选点的函数值，即得最值。`
        ],
        solution: [
          String.raw`内部：$f_x=4x^{3}-4y$，$f_y=4y^{3}-4x$。令其为零得 $y=x^{3}$ 且 $x=y^{3}$。`,
          String.raw`代入得 $x=x^{9}$，即 $x(x^{8}-1)=0$，故 $x=0,1,-1$，稳定点为 $(0,0),(1,1),(-1,-1)$。`,
          String.raw`二阶偏导：$f_{xx}=12x^{2}$，$f_{yy}=12y^{2}$，$f_{xy}=-4$。`,
          String.raw`在 $(1,1)$ 与 $(-1,-1)$：黑塞矩阵 $\begin{pmatrix}12&-4\\-4&12\end{pmatrix}$，行列式 $144-16=128>0$ 且 $f_{xx}=12>0$，都是严格极小值点，$f=1+1-4+1=-1$。`,
          String.raw`在 $(0,0)$：行列式 $0-16=-16<0$，是鞍点，不是极值点（沿 $y=x$ 与 $y=-x$ 分别为 $2x^{4}-4x^{2}+1$ 与 $2x^{4}+4x^{2}+1$，在原点两侧符号不同）。`,
          String.raw`边界 $x^{2}+y^{2}=2$：约束梯度 $(2x,2y)\neq(0,0)$，用拉格朗日乘子，$L=f+\lambda(x^{2}+y^{2}-2)$。`,
          String.raw`驻点条件：$4x^{3}-4y+2\lambda x=0$，$4y^{3}-4x+2\lambda y=0$。第一式乘 $y$ 减去第二式乘 $x$，得 $4(x^{2}-y^{2})(xy+1)=0$。`,
          String.raw`若 $x^{2}=y^{2}$，结合 $x^{2}+y^{2}=2$ 得四个点 $(1,1),(-1,-1),(1,-1),(-1,1)$，函数值依次为 $-1,-1,7,7$。`,
          String.raw`若 $xy=-1$，由 $x^{2}+y^{2}=2$ 得 $(x+y)^{2}=0$，即 $y=-x$，$x=\pm1$，仍是 $(1,-1),(-1,1)$ 两点，不产生新候选点。`,
          String.raw`比较：内部极小值 $-1$；边界候选值 $-1$ 与 $7$。故最小值 $-1$（在 $(1,1)$、$(-1,-1)$ 取得），最大值 $7$（在 $(1,-1)$、$(-1,1)$ 取得）。`
        ],
        answer: String.raw`最小值 $-1$，在 $(1,1)$ 与 $(-1,-1)$ 取得；最大值 $7$，在 $(1,-1)$ 与 $(-1,1)$ 取得。`,
        keyMethod: String.raw`内部用黑塞矩阵判别极值，边界用拉格朗日乘子；两式乘 $y$、乘 $x$ 后相减得到 $(x^{2}-y^{2})(xy+1)=0$ 是关键消元。`,
        commonError: String.raw`只求内部稳定点就下结论，遗漏边界；或在 $(0,0)$ 处因 $\det H<0$ 误判为极大（实际是鞍点）。`,
        knowledgePoints: ['二元函数的极值与一阶必要条件', '二阶充分条件与黑塞矩阵', '条件极值与拉格朗日乘子法'],
        source: '阶段 C 原创综合例题'
      }
    ]
  }
}
