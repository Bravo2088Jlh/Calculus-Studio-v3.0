import type { CardOverride } from './cardOverrides'

/** 北大版第 9 章（常微分方程）长卡片：定义与结论保留主体，长推导移入「查看推导」。 */
export const CARD_OVERRIDES_PKU_2: Record<string, CardOverride> = {
  'pc-9-1-01': {
    body: [
      '许多力学、物理问题的数学模型是常微分方程（ODE）：未知函数与自变量、未知函数及其导函数之间的方程。',
      '例 1.1：质量 $m$ 的物体在常力 $F$ 下作直线运动，$m\\frac{d^2s}{dt^2}=F$，是二阶 ODE。例 1.2：镭的衰变率与现存量成正比，$\\frac{dR}{dt}=-aR$（$a>0$），是一阶 ODE。',
      'ODE 与 PDE 之别：ODE 只有一个自变量（如时间 $t$），出现常导数，未知函数是一元函数，如 $\\frac{dy}{dt}=-ky$；PDE 至少两个自变量（空间与时间），出现偏导数，如 $\\frac{\\partial u}{\\partial t}=\\frac{\\partial^2u}{\\partial x^2}$、拉普拉斯方程。ODE 描述单变量演化（摆钟），PDE 描述多维变化（热传导）。',
    ],
    derivation: [
      '建模特点：往往不能直接确定未知函数对自变量的依赖关系，但可以列出关于自变量、未知函数及未知函数导函数的方程式。',
      '牛顿第二定律、衰变规律都不依赖于时间，对任何时刻 $t$ 都成立，因此方程隐式表明对某个时间段 $t\\in(a,b)$ 成立，这个时间段就是未知函数的定义域。',
      'ODE 与 PDE 对比：自变量个数（一个 / 至少两个）；导数类型（常导数 / 偏导数）；函数形式（一元 / 多元）；举例（$\\frac{dy}{dt}=-ky$ / $\\frac{\\partial u}{\\partial t}=\\frac{\\partial^2u}{\\partial x^2}$）。',
    ],
  },
  'pc-9-1-04': {
    body: [
      '一阶方程的通解含一个任意常数，二阶方程含两个：通解中独立任意常数的个数等于方程的阶数，且能代表方程的大多数解。',
      '常见形式：$y=\\sum_{i=1}^{n}C_iy_i(x)$，$C_i$ 独立等价于解函数组 $y_i$ 在 $(a,b)$ 上线性无关。',
      '约定 1.1（独立性）：称 $\\varphi(x;C_1,\\cdots,C_n)$ 中的 $n$ 个任意常数独立，若 $\\varphi,\\varphi\',\\cdots,\\varphi^{(n-1)}$ 关于 $C_1,\\cdots,C_n$ 的雅可比行列式不恒为零（存在某 $x\\in(a,b)$ 使其非零）。',
    ],
  },
  'pc-9-1-06': {
    body: [
      '初值问题（柯西问题）给出 $x_0$ 处从零阶到 $n-1$ 阶导数的值，是实际问题中最常见的定解条件。',
      '求解步骤：将 $\\varphi(x_0)=y_0,\\ \\varphi\'(x_0)=y_1,\\cdots,\\varphi^{(n-1)}(x_0)=y_{n-1}$ 代入通解，得到以 $C_1,\\cdots,C_n$ 为未知量的 $n\\times n$ 线性方程组；解出 $C_i^0$ 后回代即得特解。',
      '二阶情形为 $2\\times2$ 方程组，可用克拉默法则。解的存在唯一性在 §3 讨论，绝大多数初值问题只有唯一解。',
    ],
  },
  'pc-9-2-02': {
    body: [
      '特征：右端可写成 $f(x)g(y)$。如 $y\'=y\\cos x$、$\\frac{dy}{dx}=\\frac{y^2+1}{x^2+1}$ 可分离；$\\frac{dy}{dx}=x^5\\cos y+y\\sin x$ 不可分离。',
      '步骤 1：$g(y)\\ne0$ 时分离变量 $\\frac{dy}{g(y)}=f(x)dx$，两边积分得通积分 $G(y)=F(x)+C$；能解出 $y=\\varphi(x,C)$ 时即为通解。',
      '步骤 2：若 $g(y)=0$ 有根 $y_0$，常数函数 $y\\equiv y_0$ 也是解；它可能不包含在通解中，此时称为奇解。解出后务必代回原方程验证。',
    ],
  },
  'pc-9-2-05': {
    body: [
      '(a) $\\Delta\\ne0$：$a_1x+b_1y+c_1=0$ 与 $a_2x+b_2y+c_2=0$ 有唯一解 $(x_0,y_0)$。令 $u=x-x_0$，$v=y-y_0$，方程化为 $\\frac{dv}{du}=f\\left(\\frac{a_1u+b_1v}{a_2u+b_2v}\\right)$，成为齐次方程，回到类型 2（连自变量也换了）。',
      '(b) $\\Delta=0$：若 $a_1b_1\\ne0$，令 $z=a_1x+b_1y$，得 $\\frac{dz}{dx}=a_1+b_1f\\left(\\frac{z+c_1}{kz+c_2}\\right)$，是变量分离方程；若 $a_1\\ne0,b_1=0$，方程为 $y\'=F(x)$，直接分离变量；$a_1=b_1=0$ 时化归类型 1。',
      '记忆要点：只需记住何时用什么换元——$\\Delta\\ne0$ 平移消常数项，$\\Delta=0$ 令 $z=$ 分子去掉常数项；其余通过换元自然推导。',
    ],
  },
  'pc-9-2-16': {
    body: [
      '指数定义：$\\sinh x=\\frac{e^x-e^{-x}}{2}$，$\\cosh x=\\frac{e^x+e^{-x}}{2}$，$\\tanh x=\\frac{\\sinh x}{\\cosh x}$，$\\coth x=\\frac{\\cosh x}{\\sinh x}$，$\\operatorname{sech}x=\\frac{1}{\\cosh x}$，$\\operatorname{csch}x=\\frac{1}{\\sinh x}$。',
      '奇偶性：$\\cosh x$、$\\operatorname{sech}x$ 为偶函数，其余为奇函数。核心恒等式：$\\cosh x\\pm\\sinh x=e^{\\pm x}$，$\\cosh^2x-\\sinh^2x=1$，$\\operatorname{sech}^2x=1-\\tanh^2x$，$\\operatorname{csch}^2x=\\coth^2x-1$。',
      '导数：$(\\sinh x)\'=\\cosh x$，$(\\cosh x)\'=\\sinh x$，$(\\tanh x)\'=\\operatorname{sech}^2x$，$(\\coth x)\'=-\\operatorname{csch}^2x$。反双曲函数：$\\operatorname{arsinh}x=\\ln(x+\\sqrt{x^2+1})$，$\\operatorname{arcosh}x=\\ln(x+\\sqrt{x^2-1})$（$x\\ge1$），$\\operatorname{artanh}x=\\frac12\\ln\\frac{1+x}{1-x}$（$|x|<1$）。',
      '积分：$\\int\\sinh x\\,dx=\\cosh x+C$，$\\int\\cosh x\\,dx=\\sinh x+C$，$\\int\\tanh x\\,dx=\\ln(\\cosh x)+C$。',
    ],
  },
  'pc-9-3-01': {
    body: [
      '动机：不能用初等积分法求解的方程是否仍有解？若能肯定初值问题有唯一解，就可用其他方法求近似解。本节介绍存在唯一性定理的利普希茨充分条件与皮卡逐次逼近法。',
      '利普希茨条件：若在区域 $D$ 内 $|f(x,y_1)-f(x,y_2)|\\le L|y_1-y_2|$，其中 $(x,y_i)\\in D$，$L$ 为常数，则称 $f$ 在 $D$ 内对 $y$ 满足利普希茨条件，$L$ 为利普希茨常数。',
      '注意：一阶方程的一般形式是 $F(x,y,y\')=0$，本节研究的是能解出导数的 $y\'=f(x,y)$ 这一情形。',
    ],
    derivation: [
      '历史注记：19 世纪 20 年代，柯西第一个给出初值问题存在唯一解的充分条件（为此后人把初值问题也称为柯西问题）；1876 年，利普希茨给出了比柯西条件更弱的充分条件；1893 年，皮卡在利普希茨条件下用逐次逼近法对存在唯一性定理给出了新的证明。',
      '皮卡逐次逼近法在证明定理的同时也给出了求解的一种方法，因此无论在理论上或应用上均受重视。',
      '讲义说明：本节只整理重要内容，不够全面，遇不清楚的内容请自行看书；存在唯一性定理的证明不作为教学基本要求，但皮卡序列的构造应当掌握。',
    ],
  },
  'pc-9-3-04': {
    body: [
      '第一步（等价积分方程）：$y(x)=y_0+\\int_{x_0}^{x}f(t,y(t))\\,dt$。',
      '第二步（初始函数）：取 $y_0(x)\\equiv y_0$，$x\\in I=[x_0-h,x_0+h]$。',
      '第三步（递归构造）：$y_{n+1}(x)=y_0+\\int_{x_0}^{x}f(t,y_n(t))\\,dt$，$n\\ge0$。',
      '第四步（收敛性）：$f$ 连续且对 $y$ 满足利普希茨条件时，皮卡序列在 $I$ 上一致收敛，极限 $\\varphi(x)=\\lim y_n(x)$ 就是初值问题的唯一解；该构造同时给出近似解的数值方法。',
    ],
  },
  'pc-9-4-04': {
    body: [
      '朗斯基行列式 $W(x)=\\begin{vmatrix}f_1&\\cdots&f_n\\\\ \\vdots&&\\vdots\\\\ f_1^{(n-1)}&\\cdots&f_n^{(n-1)}\\end{vmatrix}$：第 $i$ 行是各函数的 $i-1$ 阶导数。',
      '命题一：$f_1,\\cdots,f_n$ 在 $[a,b]$ 上线性相关 $\\Rightarrow$ $W(x)\\equiv0$。命题二（逆否命题）：若存在 $x$ 使 $W(x)\\ne0$，则函数组线性无关。',
      '注意：反之不真——$W\\equiv0$ 不一定线性相关（如 $x^2$ 与 $x|x|$ 在 $(-1,1)$ 上）；若函数组是某线性齐次方程的解，则命题变为充要条件（命题 3.1）。',
    ],
    derivation: [
      '证明（$n=2$）：由线性相关，存在不全为零的 $k_1,k_2$ 使 $k_1f_1(x)+k_2f_2(x)\\equiv0$，求导得 $k_1f_1\'(x)+k_2f_2\'(x)\\equiv0$。对任意取定的 $x$，方程组 $f_1(x)\\alpha+f_2(x)\\beta=0$、$f_1\'(x)\\alpha+f_2\'(x)\\beta=0$ 总有非零解 $\\alpha=k_1,\\beta=k_2$，故系数行列式 $W(x)=0$；由 $x$ 的任意性得 $W\\equiv0$。',
      '讲义所举 $1,x^2,2x^2+3$ 的 $W(x)=0$，但这三个函数其实线性相关（$3\\cdot 1+2x^2-(2x^2+3)\\equiv0$），不能作为「$W\\equiv0$ 未必线性相关」的反例；真正的反例是 $x^2$ 与 $x|x|$ 在 $(-1,1)$ 上：$W\\equiv0$ 却线性无关。',
    ],
  },
  'pc-9-4-06': {
    body: [
      '必要性直接来自定理 3.2（线性相关 $\\Rightarrow$ $W\\equiv0$）。',
      '充分性：设 $W\\equiv0$。取 $x_0\\in(a,b)$，$W(x_0)=0$，故 $\\varphi_1(x_0)k_1+\\varphi_2(x_0)k_2=0$、$\\varphi_1\'(x_0)k_1+\\varphi_2\'(x_0)k_2=0$ 有非零解 $k_1=C_1,k_2=C_2$。',
      '令 $y=C_1\\varphi_1+C_2\\varphi_2$，则 $y$ 是齐次方程的解且 $y(x_0)=y\'(x_0)=0$；由解的唯一性（定理 3.1）得 $y\\equiv0$，而 $C_1,C_2$ 不全为零，故 $\\varphi_1,\\varphi_2$ 线性相关。',
      '当 $\\varphi_1,\\varphi_2$ 是齐次方程的解时，$W(x)$ 要么恒为零、要么处处不为零，故条件可写成「$W(x)\\ne0,\\ \\forall x\\in(a,b)$」。$n$ 阶推广：$n$ 个解线性相关 $\\Leftrightarrow W\\equiv0$。',
    ],
  },
  'pc-9-4-07': {
    body: [
      '设 $\\varphi_1,\\varphi_2$ 是二阶线性齐次方程 $y\'\'+p(x)y\'+q(x)y=0$ 的两个线性无关解，则通解为 $y=C_1\\varphi_1+C_2\\varphi_2$，且包含方程的一切解。',
      '要点：常数独立性等价于 $W(x)\\ne0$；任一解 $\\varphi$ 在 $W(x_0)\\ne0$ 的点处可由初值条件定出 $C_1^0,C_2^0$，由解的唯一性得 $\\varphi\\equiv C_1^0\\varphi_1+C_2^0\\varphi_2$。',
      '重要对比：一般通解未必包含一切解（可能有奇解）；二阶线性齐次方程的通解包含一切解。实用意义：两个线性无关解（基本解组）立即给出通解，判线性无关只需验 $W$ 在某点非零。$n$ 阶情形同理（定理 3.5）。',
    ],
    derivation: [
      '证明第一步（是通解）：只要证 $y=C_1\\varphi_1+C_2\\varphi_2$ 中的两个任意常数独立，即雅可比行列式 $\\frac{\\mathrm{D}(y,y\')}{\\mathrm{D}(C_1,C_2)}\\ne0$。而 $\\frac{\\mathrm{D}(y,y\')}{\\mathrm{D}(C_1,C_2)}=\\begin{vmatrix}\\varphi_1(x)&\\varphi_2(x)\\\\ \\varphi_1\'(x)&\\varphi_2\'(x)\\end{vmatrix}=W(x)$，由命题 3.1，$\\varphi_1,\\varphi_2$ 线性无关时 $W(x)\\ne0$（某 $x\\in(a,b)$），故常数独立。',
      '证明第二步（包含所有解）：存在 $x_0\\in(a,b)$ 使 $W(x_0)\\ne0$。设 $y=\\varphi(x)$ 是任一解，考虑同一方程满足 $y(x_0)=\\varphi(x_0)$、$y\'(x_0)=\\varphi\'(x_0)$ 的初值问题，$\\varphi$ 显然是它的解。',
      '$W(x_0)\\ne0$ 表明关于 $C_1,C_2$ 的方程组 $C_1\\varphi_1(x_0)+C_2\\varphi_2(x_0)=\\varphi(x_0)$、$C_1\\varphi_1\'(x_0)+C_2\\varphi_2\'(x_0)=\\varphi\'(x_0)$ 有解 $(C_1^0,C_2^0)$。由初值问题解的唯一性（定理 3.1）得 $\\varphi(x)=C_1^0\\varphi_1(x)+C_2^0\\varphi_2(x)$。',
    ],
  },
  'pc-9-4-10': {
    body: [
      '设 $y^*$ 是 $y\'\'+p(x)y\'+q(x)y=f(x)$ 的一个特解，$\\varphi_1,\\varphi_2$ 是对应齐次方程的两个线性无关解，则非齐次方程的通解为 $y=C_1\\varphi_1+C_2\\varphi_2+y^*$。',
      '证明：代入即知 $y$ 是解，且两个常数的雅可比行列式仍为 $W(x)$，故独立；又任一解 $y$ 与 $y^*$ 之差满足齐次方程，由齐次通解结构可写成 $C_1\\varphi_1+\\cdots+C_n\\varphi_n$，故非齐次通解包含一切解。',
      '只需求出齐次基本解组与一个特解，即可写出通解；常系数情形的求法见 §5。',
    ],
  },
  'pc-9-5-02': {
    body: [
      '命题 1.1：$y=e^{\\lambda x}$ 是 $y\'\'+py\'+qy=0$ 的解 $\\Leftrightarrow$ $\\lambda$ 是特征方程 $\\lambda^2+p\\lambda+q=0$ 的根。故求出特征根即得解。',
      '情况 1（相异实根 $\\lambda_1\\ne\\lambda_2$）：$e^{\\lambda_1x},e^{\\lambda_2x}$ 线性无关，通解 $y=C_1e^{\\lambda_1x}+C_2e^{\\lambda_2x}$。',
      '情况 2（二重根 $\\lambda_1$）：$e^{\\lambda_1x}$ 与 $xe^{\\lambda_1x}$ 线性无关，通解 $y=(C_1+C_2x)e^{\\lambda_1x}$。',
    ],
    derivation: [
      '验证 $y_2=xe^{\\lambda_1x}$：$y_2\'=(1+\\lambda_1x)e^{\\lambda_1x}$，$y_2\'\'=(2\\lambda_1+\\lambda_1^2x)e^{\\lambda_1x}$，代入得 $y_2\'\'+py_2\'+qy_2=e^{\\lambda_1x}\\left[(2\\lambda_1+p)+(\\lambda_1^2+p\\lambda_1+q)x\\right]$。',
      '由于 $\\lambda_1$ 是二重根，$\\lambda^2+p\\lambda+q=(\\lambda-\\lambda_1)^2$，比较系数得 $p=-2\\lambda_1$，即 $2\\lambda_1+p=0$；又 $\\lambda_1^2+p\\lambda_1+q=0$，故方括号恒为零，$y_2$ 是解。',
      '$e^{\\lambda_1x}$ 与 $xe^{\\lambda_1x}$ 线性无关（朗斯基行列式 $e^{2\\lambda_1x}\\ne0$），故通解为 $y=(C_1+C_2x)e^{\\lambda_1x}$。',
    ],
  },
  'pc-9-5-03': {
    body: [
      '情况 3（共轭复根 $\\alpha\\pm\\mathrm{i}\\beta$，$\\beta\\ne0$）：由欧拉公式得两个复值解 $e^{(\\alpha\\pm\\mathrm{i}\\beta)x}$，取线性组合得实值解 $y_1=e^{\\alpha x}\\cos\\beta x$，$y_2=e^{\\alpha x}\\sin\\beta x$，二者线性无关。',
      '通解 $y=e^{\\alpha x}(C_1\\cos\\beta x+C_2\\sin\\beta x)$；纯虚根 $\\pm\\mathrm{i}\\beta$ 时 $y=C_1\\cos\\beta x+C_2\\sin\\beta x$。',
      '三种情况总表（根 → 基本解组）：相异实根 → $e^{\\lambda_1x},e^{\\lambda_2x}$；二重实根 → $e^{\\lambda_1x},xe^{\\lambda_1x}$；共轭复根 → $e^{\\alpha x}\\cos\\beta x,e^{\\alpha x}\\sin\\beta x$。求通解等价于求两个线性无关特解。',
    ],
    derivation: [
      '$y_1^*=e^{(\\alpha+\\mathrm{i}\\beta)x}=e^{\\alpha x}(\\cos\\beta x+\\mathrm{i}\\sin\\beta x)$，$y_2^*=e^{(\\alpha-\\mathrm{i}\\beta)x}=e^{\\alpha x}(\\cos\\beta x-\\mathrm{i}\\sin\\beta x)$，均为方程的解。',
      '取 $y_1=\\frac12(y_1^*+y_2^*)=e^{\\alpha x}\\cos\\beta x$，$y_2=\\frac{1}{2\\mathrm{i}}(y_1^*-y_2^*)=e^{\\alpha x}\\sin\\beta x$；线性组合的系数可为复数，故 $y_1,y_2$ 仍是解，且朗斯基行列式 $\\beta e^{2\\alpha x}\\ne0$，线性无关。',
      '注释 1.1：习惯用上述基本解组作基函数，理论上并非强制——任何两个线性无关特解都能构成通解。',
    ],
  },
  'pc-9-5-05': {
    body: [
      '非齐次方程的通解 = 对应齐次方程的通解 + 非齐次方程的一个特解。故只需求出一个特解。',
      '常数变易法一般较繁；当非齐次项 $f(x)$ 为多项式、指数、三角及它们的乘积时，可用待定系数法。',
      '常系数齐次方程总能解出通解；常系数非齐次方程没有统一的一般方法，需按 $f(x)$ 的类型分别处理。本节讨论 $f=P_n(x)$、$ae^{\\alpha x}$、$a\\cos\\beta x+b\\sin\\beta x$ 三种基本情形。',
    ],
  },
  'pc-9-5-06': {
    body: [
      '设 $f(x)=P_n(x)$（$n$ 是 $x$ 的最高次数，与方程阶数无关），试设 $y=Q_n(x)$，代入得 $Q_n\'\'+pQ_n\'+qQ_n=P_n(x)$。',
      '① $q\\ne0$：左端由 $qQ_n$ 保证为 $n$ 次，比较同次幂系数可定出 $n+1$ 个常数。② $q=0$：$Q_n$ 不是解，改设 $y=xQ_n(x)$，代入得 $x(Q_n\'\'+pQ_n\')+2Q_n\'+pQ_n=P_n$；(a) $p\\ne0$ 时比较系数可解；(b) $p=0$ 时再设 $y=x^2Q_n(x)$，此时方程为 $y\'\'=f$，可解。',
      '规律：某形式不是解时，乘上一个 $x$ 再试。',
    ],
    derivation: [
      '$Q_n\'(x)$ 是 $n-1$ 次多项式，$Q_n\'\'(x)$ 是 $n-2$ 次多项式。',
      '① $q\\ne0$：两端都是 $n$ 次多项式（非零项 $qQ_n$ 保证左端达到 $n$ 次，$Q_n\'\'+pQ_n\'$ 最多 $n-1$ 次），比较同次幂系数得 $n+1$ 个方程，定出 $b_0,\\cdots,b_n$。',
      '② $q=0$：左端次数不超过 $n-1$，$Q_n$ 不可能是解。设 $y=xQ_n(x)$，则 $y\'=Q_n+xQ_n\'$，$y\'\'=2Q_n\'+xQ_n\'\'$，代入整理得 $x(Q_n\'\'+pQ_n\')+2Q_n\'+pQ_n=P_n(x)$。',
      '(a) $p\\ne0$：非零项 $pQ_n$ 使左端达到 $n$ 次，比较系数可定出 $n+1$ 个常数。',
      '(b) $p=0$：左端为 $n-1$ 次，$xQ_n$ 仍不是解。再设 $y=x^2Q_n(x)$，则 $y\'=2xQ_n+x^2Q_n\'$，$y\'\'=2Q_n+4xQ_n\'+x^2Q_n\'\'$；此时方程即 $y\'\'=f$，代入得 $x^2Q_n\'\'+4xQ_n\'+2Q_n=P_n$，两端均为 $n$ 次，可定出常数。',
    ],
  },
  'pc-9-5-08': {
    body: [
      '设 $y=Ae^{\\alpha x}$，代入得 $A(\\alpha^2+p\\alpha+q)e^{\\alpha x}=ae^{\\alpha x}$。',
      '① $\\alpha$ 不是特征根：$A=\\frac{a}{\\alpha^2+p\\alpha+q}$，$y=Ae^{\\alpha x}$。',
      '② $\\alpha$ 是单特征根：改设 $y=Axe^{\\alpha x}$，得 $A(2\\alpha+p)=a$（$2\\alpha+p\\ne0$），$y=\\frac{a}{2\\alpha+p}xe^{\\alpha x}$。',
      '③ $\\alpha$ 是重特征根：再设 $y=Ax^2e^{\\alpha x}$，得 $2A=a$，$y=\\frac a2x^2e^{\\alpha x}$。某形式不是解时，乘上一个 $x$（重根时乘 $x^2$）。',
    ],
  },
  'pc-9-5-10': {
    body: [
      '设 $y=A\\cos\\beta x+B\\sin\\beta x$，代入并合并同类项，比较系数得关于 $A,B$ 的方程组，其系数行列式 $\\Delta=(q-\\beta^2)^2+p^2\\beta^2$。',
      '① $\\pm\\mathrm{i}\\beta$ 不是特征根（即 $q-\\beta^2$ 与 $p\\beta$ 不同时为零）：$\\Delta\\ne0$，有唯一解 $A^*,B^*$，特解 $y=A^*\\cos\\beta x+B^*\\sin\\beta x$。',
      '② $\\pm\\mathrm{i}\\beta$ 是特征根（$q=\\beta^2$ 且 $p=0$）：改设 $y=x(A\\cos\\beta x+B\\sin\\beta x)$，由 $pA+2\\beta B=a$、$-2\\beta A+pB=b$（系数行列式 $p^2+4\\beta^2>0$）唯一确定 $A,B$。二阶方程中 $\\pm\\mathrm{i}\\beta$ 至多是单根，乘一次 $x$ 即可。',
    ],
    derivation: [
      '代入：$y\'=-A\\beta\\sin\\beta x+B\\beta\\cos\\beta x$，$y\'\'=-A\\beta^2\\cos\\beta x-B\\beta^2\\sin\\beta x$，合并得 $[A(q-\\beta^2)+pB\\beta]\\cos\\beta x+[B(q-\\beta^2)-pA\\beta]\\sin\\beta x$。',
      '$\\cos\\beta x,\\sin\\beta x$ 线性无关，两端系数相等，得关于 $A,B$ 的方程组；有唯一解的充要条件是 $\\Delta=(q-\\beta^2)^2+p^2\\beta^2\\ne0$。',
      '判别：$\\lambda=\\beta\\mathrm{i}$ 代入特征方程得 $(q-\\beta^2)+p\\beta\\mathrm{i}=0$，当且仅当 $q-\\beta^2=0$ 且 $p\\beta=0$，即 $\\pm\\beta\\mathrm{i}$ 是特征根。此时 $\\Delta=0$，须乘 $x$。',
      '乘 $x$ 后：令 $Y=A\\cos\\beta x+B\\sin\\beta x$，$y=xY$，$y\'=Y+xY\'$，$y\'\'=2Y\'+xY\'\'$，代入得 $y\'\'+py\'+qy=(pY+2Y\')+x(Y\'\'+pY\'+qY)$；由 $q=\\beta^2,p=0$ 得 $pY+2Y\'=(2\\beta B)\\cos\\beta x-(2\\beta A)\\sin\\beta x$，比较系数即得。',
    ],
  },
  'pc-9-5-12': {
    body: [
      '总表（非齐次项 → 特解设法；括号内为对应特征根条件）：$P_n(x)$ → $Q_n(x)$（0 非根）、$xQ_n(x)$（0 单根）、$x^2Q_n(x)$（0 重根）。',
      '$ae^{\\alpha x}$ → $Ae^{\\alpha x}$（$\\alpha$ 非根）、$xAe^{\\alpha x}$（单根）、$x^2Ae^{\\alpha x}$（重根）。$a\\cos\\beta x+b\\sin\\beta x$ → $A\\cos\\beta x+B\\sin\\beta x$（$\\pm\\mathrm{i}\\beta$ 非根）、$x(A\\cos\\beta x+B\\sin\\beta x)$（是根）。',
      '$P_n(x)e^{\\alpha x}$ → $Q_n(x)e^{\\alpha x}$（$\\alpha$ 非根）、$xQ_n(x)e^{\\alpha x}$（单根）、$x^2Q_n(x)e^{\\alpha x}$（重根）。$P_n(x)e^{\\alpha x}(a\\cos\\beta x+b\\sin\\beta x)$ → $e^{\\alpha x}[Q_n(x)\\cos\\beta x+R_n(x)\\sin\\beta x]$（$\\alpha\\pm\\mathrm{i}\\beta$ 非根）、乘 $x$（是根）。',
      '前 3 类分别是第 4、5 类的特例。非齐次项为多项之和时，用叠加原理分别求特解再相加；待定系数法对高阶常系数方程同样适用。',
    ],
  },
  'pc-9-6-01': {
    body: [
      '用途：非齐次项不属于待定系数法的几类函数，或方程为变系数（如欧拉方程）时，可用常数变易法。',
      '设 $y\'\'+p(x)y\'+q(x)y=f(x)$，已知齐次方程两个线性无关解 $\\varphi_1,\\varphi_2$。令 $y=C_1(x)\\varphi_1(x)+C_2(x)\\varphi_2(x)$，并附加条件 $C_1\'\\varphi_1+C_2\'\\varphi_2=0$，使 $y\'$ 中不出现 $C_i\'$。',
      '代入原方程，含 $C_1,C_2$ 的项因 $\\varphi_1,\\varphi_2$ 满足齐次方程而消失，得 $C_1\'\\varphi_1\'+C_2\'\\varphi_2\'=f$。与附加条件联立，系数行列式 $W(x)\\ne0$，可唯一解出 $C_1\',C_2\'$，积分后即得非齐次方程的解。',
    ],
    derivation: [
      '设 $y=C_1(x)\\varphi_1(x)+C_2(x)\\varphi_2(x)$ 是非齐次方程 $y\'\'+p(x)y\'+q(x)y=f(x)$ 的解。',
      '求导：$y\'=C_1\\varphi_1\'+C_2\\varphi_2\'+C_1\'\\varphi_1+C_2\'\\varphi_2$。为避免 $y\'\'$ 中出现 $C_i$ 的二阶导数，人为引入条件 $C_1\'\\varphi_1+C_2\'\\varphi_2=0$，于是 $y\'=C_1\\varphi_1\'+C_2\\varphi_2\'$。',
      '再求导：$y\'\'=C_1\\varphi_1\'\'+C_2\\varphi_2\'\'+C_1\'\\varphi_1\'+C_2\'\\varphi_2\'$。',
      '代入并按 $C_1,C_2$ 分组：$C_1\'\\varphi_1\'+C_2\'\\varphi_2\'+C_1[\\varphi_1\'\'+p\\varphi_1\'+q\\varphi_1]+C_2[\\varphi_2\'\'+p\\varphi_2\'+q\\varphi_2]=f$。方括号为零，剩下 $C_1\'\\varphi_1\'+C_2\'\\varphi_2\'=f$。',
      '与附加条件联立，系数行列式为 $W(x)\\ne0$，故 $C_1\',C_2\'$ 唯一确定；积分得 $C_1,C_2$，回代即得解。',
      '讲义说明：$f(x)$ 即使属于待定系数法的类型，也可用常数变易法，只是更繁；积分常数直接保留时可得通解。',
    ],
  },
  'pc-9-6-02': {
    body: [
      '步骤 1：求齐次方程的通解 $C_1\\varphi_1(x)+C_2\\varphi_2(x)$。',
      '步骤 2：设 $y=C_1(x)\\varphi_1+C_2(x)\\varphi_2$，其中 $C_1\',C_2\'$ 满足 $C_1\'\\varphi_1+C_2\'\\varphi_2=0$，$C_1\'\\varphi_1\'+C_2\'\\varphi_2\'=f$。',
      '步骤 3：解出 $C_1\',C_2\'$（$W\\ne0$ 保证唯一）。步骤 4：积分并代回，即得一个特解；积分常数保留时得到通解。推导对变系数方程同样成立，只要已知齐次方程的两个线性无关解。',
    ],
  },
  'pc-9-7-01': {
    body: [
      '一般形式：$y_i\'=\\sum_{j=1}^{n}a_{ij}y_j+f_i(x)$（$i=1,\\cdots,n$），$a_{ij}$ 为常数，$f_i$ 在 $(a,b)$ 上连续。',
      '特点：方程个数与未知函数个数相同；每个方程右端是所有未知函数的线性组合加非齐次项；每个方程都是一阶的，左端为单个未知函数的导数。本节只讨论这种一阶常系数线性方程组。',
      '$f_i\\equiv0$ 时称为齐次方程组，否则为非齐次。$n=1$ 时退化为普通的一阶常系数线性方程。',
    ],
  },
  'pc-9-7-02': {
    body: [
      '特解：函数组 $y_1=\\varphi_1(x),\\cdots,y_n=\\varphi_n(x)$ 在 $(a,b)$ 上可微，代入后使方程组每个方程成为恒等式。',
      '通解：带有 $n$ 个独立任意常数 $C_1,\\cdots,C_n$ 的解组；独立性指雅可比行列式 $\\frac{\\mathrm{D}(\\varphi_1,\\cdots,\\varphi_n)}{\\mathrm{D}(C_1,\\cdots,C_n)}\\ne0$。',
      '例 2.2 对引例的函数组算得 $\\det J=-2\\ne0$，验证 $C_1,C_2$ 独立，确为通解。',
    ],
  },
  'pc-9-7-05': {
    body: [
      '消元法：用微分法消去其他未知函数，得到只含一个未知函数的高阶常系数方程；解出它后，再由消元过程的关系式求其余未知函数。未知函数较少时较简便。',
      '以三个未知函数为例（保留 $x$）：对第一式求导并代入原方程组，得 $\\ddot{x}=A_1x+A_2y+A_3z+F_1(t)$；再求导得 $\\dddot{x}=B_1x+B_2y+B_3z+F_2(t)$。',
      '若 $\\begin{vmatrix}a_2&a_3\\\\ A_2&A_3\\end{vmatrix}\\ne0$，由第一式与 $\\ddot{x}$ 式解出 $y,z$ 代入 $\\dddot{x}$ 式，得关于 $x$ 的三阶方程；若行列式为零，则由两式消去 $a_2y+a_3z$ 得二阶方程，解出 $x$ 后再解 $y,z$ 的方程组。未知函数多于三个时一般需矩阵法。',
    ],
    derivation: [
      '设 $\\dot{x}=a_1x+a_2y+a_3z+f_1(t)$（(3)），$\\dot{y}=b_1x+b_2y+b_3z+f_2(t)$（(4)），$\\dot{z}=c_1x+c_2y+c_3z+f_3(t)$（(5)）。若要保留 $x$，就要消去 $y,z$。',
      '对 (3) 求导并利用 (3)(4)(5)：$\\ddot{x}=a_1\\dot{x}+a_2\\dot{y}+a_3\\dot{z}+f_1\'(t)=a_1(a_1x+a_2y+a_3z+f_1)+a_2(b_1x+b_2y+b_3z+f_2)+a_3(c_1x+c_2y+c_3z+f_3)+f_1\'(t)$，整理得 $\\ddot{x}=A_1x+A_2y+A_3z+F_1(t)$（(6)）。再对 (6) 求导，同理得 $\\dddot{x}=B_1x+B_2y+B_3z+F_2(t)$（(7)）。',
      '情况 1：若 $\\begin{vmatrix}a_2&a_3\\\\ A_2&A_3\\end{vmatrix}\\ne0$，由 (3)(6) 解出 $y=y(x,\\dot{x},\\ddot{x},t)$，$z=z(x,\\dot{x},\\ddot{x},t)$（(9.106)），代入 (7) 得关于 $x$ 的三阶线性方程；求出 $x$ 后回代求 $y,z$。',
      '情况 2：若行列式为零，$(a_2,a_3)$ 与 $(A_2,A_3)$ 成比例，由 (3)(6) 消去 $a_2y+a_3z$ 得关于 $x$ 的二阶方程，解出 $x=\\varphi(t,C_1,C_2)$；代入 (4)(5) 得以 $y,z$ 为未知函数的方程组，按两个未知函数的方法求解。',
      '注释 2.1：以上讨论较抽象，请多做练习题体会。未知函数多于三个时消元法较麻烦，一般需用矩阵法（本讲义未展开）。',
    ],
  },
}
