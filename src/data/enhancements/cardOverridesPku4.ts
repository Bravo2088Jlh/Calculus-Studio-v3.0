import type { CardOverride } from './cardOverrides'

/** 北大版第 11 章（广义积分与含参变量积分）长卡片：判别法条件与性质保留在正文，长证明移入「查看推导」。 */
export const CARD_OVERRIDES_PKU_4: Record<string, CardOverride> = {
  'pc-11-1-11': {
    body: [
      '瑕积分：被积函数在瑕点附近无界。例 $\\int_0^1\\frac{\\mathrm{d}x}{\\sqrt[4]{x}}$，$x=0$ 为瑕点，$\\int_\\varepsilon^1x^{-\\frac14}\\,\\mathrm{d}x=\\frac43\\left(1-\\varepsilon^{\\frac34}\\right)\\to\\frac43$，故定义该积分的值为这个极限。',
      '四种情形：① 下限 $a$ 为瑕点：$\\lim\\limits_{\\varepsilon\\to0+}\\int_{a+\\varepsilon}^b f\\,\\mathrm{d}x$ 存在则收敛；② 上限 $b$ 为瑕点同理；③ $a,b$ 都是瑕点：任取 $c\\in(a,b)$ 拆成两段，两段都收敛才算收敛；④ 瑕点 $c$ 在内部：$\\int_a^b f=\\int_a^c f+\\int_c^b f$，同样要求两段都收敛。',
      '敛散性取决于瑕点附近的性态：$\\int_0^1\\frac{\\mathrm{d}x}{\\sqrt[4]{x}}$ 收敛，而 $\\int_0^1\\frac{\\mathrm{d}x}{x}=-\\ln\\varepsilon\\to+\\infty$（$\\varepsilon\\to0+$）发散。',
    ],
  },
  'pc-11-2-03': {
    body: [
      '设 $f(x,y)$ 在闭矩形 $\\bar R=[a,b]\\times[c,d]$ 上连续，则 $g(y)=\\int_a^b f(x,y)\\,\\mathrm{d}x$ 在 $[c,d]$ 上可积，且 $\\int_c^d\\mathrm{d}y\\int_a^b f\\,\\mathrm{d}x=\\int_a^b\\mathrm{d}x\\int_c^d f\\,\\mathrm{d}y$，即二元连续时可交换积分次序（证明略）。',
      '注：这正是二重积分在矩形区域上两种累次积分相等的结论，该定理本身没有提供新东西。',
      '应用：形如 $\\int_a^b\\frac{\\varphi(x)}{\\ln x}\\,\\mathrm{d}x$ 的积分，若分子可写成 $\\int_u^v x^y\\,\\mathrm{d}y$，可化为含参积分后交换次序（例 3）。',
      '判断“长得像”瑕积分的积分：先确认端点是否为瑕点——函数在端点有定义且极限有限（可去间断点）时，补充定义后仍是正常积分。',
    ],
  },
  'pc-11-2-05': {
    body: [
      '积分上下限也可以是参数的函数：$g(y)=\\int_{u(y)}^{v(y)}f(x,y)\\,\\mathrm{d}x$，其中 $f$ 在 $\\bar R=[a,b]\\times[c,d]$ 上连续，$a\\le u(y),v(y)\\le b$。',
      '性质：① 若 $u,v$ 连续，则 $g$ 连续；② 在①下 $g$ 可积，可交换积分次序；③ 若 $f_y$ 连续、$u,v$ 可导，则 $g\'(y)=\\int_u^v f_y(x,y)\\,\\mathrm{d}x+f(v,y)v\'-f(u,y)u\'$；$u,v$ 为常数时即定理 1.3。',
      '证明：令三元函数 $F(u,v,y)=\\int_u^v f(x,y)\\,\\mathrm{d}x$，则 $\\frac{\\partial F}{\\partial u}=-f(u,y)$、$\\frac{\\partial F}{\\partial v}=f(v,y)$、$\\frac{\\partial F}{\\partial y}=\\int_u^v f_y\\,\\mathrm{d}x$，由多元复合函数的链式法则即得。',
      '特例：被积函数不含 $y$ 时 $g\'(y)=f(v)v\'-f(u)u\'$，与上学期的变上限积分求导一致。',
    ],
  },
  'pc-11-3-02': {
    body: [
      '函数项级数一致收敛的判别回顾。柯西准则：对任意 $\\varepsilon>0$，存在 $N$，使 $m>n\\ge N$ 时对一切 $y\\in Y$ 有 $\\left|\\sum_{k=n+1}^m u_k(y)\\right|<\\varepsilon$。',
      'Weierstrass M 判别：若 $|u_k(y)|\\le\\varphi_k$ 且 $\\sum\\varphi_k$ 收敛，则 $\\sum u_k(y)$ 在 $Y$ 上一致收敛。',
      '狄利克雷判别：$u_k(y)$ 关于 $k$ 单调且一致趋于 0，部分和 $V_n(y)$ 一致有界，则 $\\sum u_kv_k$ 一致收敛。阿贝尔判别：$u_k(y)$ 单调且一致有界，$\\sum v_k(y)$ 一致收敛，则 $\\sum u_kv_k$ 一致收敛。',
      '对照：$\\{u_k(y)\\}$ 一致收敛于 0 即 $\\lim\\limits_{k\\to\\infty}\\sup_{y\\in Y}|u_k(y)|=0$；一致有界即 $\\sup_k\\sup_{y\\in Y}|u_k(y)|<\\infty$。含参无穷积分的版本完全类似。',
    ],
  },
  'pc-11-3-03': {
    body: [
      '与函数项级数对照：部分和 $S_n(y)$ 对应截断积分 $g_A(y)=\\int_a^A f(x,y)\\,\\mathrm{d}x$；一致收敛都等价于 $\\lim\\sup_{y\\in Y}|\\cdot-g(y)|=0$。',
      '定义 1.1（点点收敛）：若对每个固定的 $y\\in[c,d]$，无穷积分 $\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x$ 都收敛，记其值为 $g(y)$，则称该含参积分在 $[c,d]$ 上点点收敛。',
      '定义 1.2（一致收敛）：若对任意 $\\varepsilon>0$，存在与 $y$ 无关的 $N>a$，当 $A>N$ 时对一切 $y\\in Y$ 都有 $\\left|\\int_A^{+\\infty}f(x,y)\\,\\mathrm{d}x\\right|<\\varepsilon$，则称在 $Y$ 上一致收敛。一致收敛 $\\Rightarrow$ 点点收敛，反之不然。',
      '几何意义：$A$ 充分大时曲线 $g_A(y)$ 落在以 $g(y)$ 为中心、宽 $2\\varepsilon$ 的带形区域内。一致收敛与区间有关：大区间上一致收敛，子区间上也一致收敛。',
    ],
  },
  'pc-11-3-05': {
    body: [
      '定理 1.1（柯西准则）：$\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x$ 在 $Y$ 上一致收敛，当且仅当对任意 $\\varepsilon>0$，存在 $N>a$，使当 $A\',A>N$ 时对一切 $y\\in Y$ 都有 $\\left|\\int_A^{A\'}f(x,y)\\,\\mathrm{d}x\\right|<\\varepsilon$。',
      '定理 1.2（M 判别法）：若存在 $\\varphi(x)\\ge0$ 使 $|f(x,y)|\\le\\varphi(x)$ 对一切 $x\\ge a$、$y\\in Y$ 成立，且 $\\int_a^{+\\infty}\\varphi(x)\\,\\mathrm{d}x$ 收敛，则 $\\int_a^{+\\infty}f(x,y)\\,\\mathrm{d}x$ 在 $Y$ 上一致收敛（且绝对收敛）。',
      '证明：$\\left|\\int_A^{A\'}f\\,\\mathrm{d}x\\right|\\le\\int_A^{A\'}\\varphi\\,\\mathrm{d}x<\\varepsilon$，由柯西准则即得。M 判别法只适用于绝对一致收敛，非绝对情形要用狄利克雷判别法。',
      '基本积分：$\\int_0^{+\\infty}\\mathrm{e}^{-x^2}\\mathrm{d}x=\\frac{\\sqrt\\pi}{2}$，换元可得 $\\int_0^{+\\infty}\\mathrm{e}^{-cx^2}\\mathrm{d}x=\\frac{\\sqrt\\pi}{2\\sqrt c}$（$c>0$）。',
    ],
  },
  'pc-11-3-12': {
    body: [
      '瑕积分版本（以 $a$ 为瑕点），与无穷积分的判别法完全平行：',
      'M 判别法：若 $|f(x,y)|\\le g(x)$，其中 $g$ 不依赖 $y$ 且 $\\int_a^bg(x)\\,\\mathrm{d}x$ 收敛，则 $\\int_a^bf(x,y)\\,\\mathrm{d}x$ 在 $Y$ 上一致收敛。',
      '狄利克雷判别：对每个固定 $y$，$g(x,y)$ 关于 $x$ 单调，且 $x\\to a^+$ 时在 $Y$ 上一致趋于 0；又 $\\left|\\int_a^c f(x,y)\\,\\mathrm{d}x\\right|\\le M$（$\\forall c\\in(a,b]$，$\\forall y\\in Y$），则 $\\int_a^b fg\\,\\mathrm{d}x$ 一致收敛。',
      '阿贝尔判别：$g(x,y)$ 关于 $x$ 单调且一致有界（$|g|\\le M$），而 $\\int_a^b f(x,y)\\,\\mathrm{d}x$ 在 $Y$ 上一致收敛，则 $\\int_a^b fg\\,\\mathrm{d}x$ 一致收敛。',
      '一致收敛保证瑕积分对参数的连续性与交换积分次序的合理性。',
    ],
  },
  'pc-11-3-13': {
    body: [
      '定理 1.4（连续性与可积性）：设 $f$ 在 $(a,b]\\times[c,d]$ 上连续，瑕积分 $g(y)=\\int_a^bf(x,y)\\,\\mathrm{d}x$ 在 $[c,d]$ 上一致收敛，则 $g$ 在 $[c,d]$ 上连续（可交换极限与积分），且可积：$\\int_c^d\\mathrm{d}y\\int_a^b f\\,\\mathrm{d}x=\\int_a^b\\mathrm{d}x\\int_c^d f\\,\\mathrm{d}y$。',
      '定理 1.5（可微性）：若 $f$ 与 $f_y$ 连续，$\\int_a^bf\\,\\mathrm{d}x$ 在 $[c,d]$ 上点点收敛，而 $\\int_a^bf_y\\,\\mathrm{d}x$ 在 $[c,d]$ 上一致收敛，则 $g$ 可导且 $g\'(y)=\\int_a^bf_y(x,y)\\,\\mathrm{d}x$。',
      '结论对上限 $b$ 为瑕点同样成立，$[c,d]$ 换成其他区间也成立。使用流程：确认瑕点 → 用 M 判别法验证 $f$ 与 $f_y$ 的一致收敛 → 积分号下求导，再积分回去并用特殊值定常数（例 11）。',
    ],
  },
  'pc-11-3-14': {
    body: [
      '定理 1.6：$\\int_0^{+\\infty}x^{\\alpha-1}\\mathrm{e}^{-x}\\,\\mathrm{d}x$ 收敛 $\\iff\\alpha>0$。拆为 $\\int_0^1+\\int_1^{+\\infty}$：第一项与 $\\int_0^1x^{\\alpha-1}\\mathrm{d}x$ 同敛散，$\\alpha>0$ 时收敛；第二项因 $\\mathrm{e}^{-x}$ 衰减极快，对一切 $\\alpha$ 收敛。',
      '命题 1.1：① $\\Gamma(1)=1$；② 递推 $\\Gamma(\\alpha+1)=\\alpha\\Gamma(\\alpha)$（$\\alpha>0$，分部积分）；③ 阶乘推广 $\\Gamma(n+1)=n!$；④ $\\Gamma\\left(\\frac12\\right)=\\sqrt\\pi$（令 $t=\\sqrt x$，化为 $2\\int_0^{+\\infty}\\mathrm{e}^{-t^2}\\mathrm{d}t$）。',
      '应用：$\\Gamma\\left(\\frac{11}{2}\\right)=\\frac92\\cdot\\frac72\\cdot\\frac52\\cdot\\frac32\\cdot\\frac12\\Gamma\\left(\\frac12\\right)=\\frac{945}{32}\\sqrt\\pi$；其他值用递推公式与 $\\Gamma$ 函数值表（表只列出 $1\\le\\alpha\\le2$ 的值）。',
    ],
    derivation: [
      '无论 $\\alpha$ 取何值这都是无穷积分，但 $x=0$ 为瑕点当且仅当 $\\alpha<1$，此时称为无穷瑕积分。写成 $\\int_0^1+\\int_1^{+\\infty}$。',
      '第一项：当 $\\alpha<1$ 时以 $x=0$ 为瑕点，$\\frac{x^{\\alpha-1}\\mathrm{e}^{-x}}{1/x^{1-\\alpha}}=\\mathrm{e}^{-x}\\to1$（$x\\to0^+$），故与 $\\int_0^1\\frac{\\mathrm{d}x}{x^{1-\\alpha}}$ 同敛散：$1-\\alpha\\ge1$（即 $\\alpha\\le0$）时发散，$0<1-\\alpha<1$（即 $0<\\alpha<1$）时收敛；当 $\\alpha\\ge1$ 时 $x=0$ 不是瑕点，为正常定积分。总之 $\\alpha>0$ 时第一项收敛，$\\alpha\\le0$ 时发散。',
      '第二项：$x\\to+\\infty$ 时对任意实数 $\\alpha$ 都有 $\\frac{x^{\\alpha-1}\\mathrm{e}^{-x}}{1/x^2}=\\frac{x^{\\alpha+1}}{\\mathrm{e}^x}\\to0$，与 $\\int_1^{+\\infty}\\frac{\\mathrm{d}x}{x^2}$ 同阶，故对一切 $\\alpha$ 收敛。综合得 $\\alpha>0$ 时整体收敛，$\\alpha\\le0$ 时发散。',
      '递推公式：$\\Gamma(\\alpha+1)=\\int_0^{+\\infty}x^{\\alpha}\\,\\mathrm{d}(-\\mathrm{e}^{-x})=-x^{\\alpha}\\mathrm{e}^{-x}\\big|_0^{+\\infty}+\\alpha\\int_0^{+\\infty}x^{\\alpha-1}\\mathrm{e}^{-x}\\,\\mathrm{d}x=\\alpha\\Gamma(\\alpha)$，也可写作 $\\Gamma(\\alpha)=(\\alpha-1)\\Gamma(\\alpha-1)$（$\\alpha>1$）。',
    ],
  },
  'pc-11-3-16': {
    body: [
      '定理 1.8：$B$ 函数 $\\int_0^1x^{p-1}(1-x)^{q-1}\\,\\mathrm{d}x$ 收敛 $\\iff p>0$ 且 $q>0$（$B$ 是大写希腊字母 Beta）。方法：拆为 $\\int_0^{1/2}+\\int_{1/2}^1$，分别与 $\\int_0x^{p-1}\\mathrm{d}x$、$\\int^1(1-x)^{q-1}\\mathrm{d}x$ 比较。',
      '性质：① 对称性 $B(p,q)=B(q,p)$（令 $x=1-t$）；② 第二表示式 $B(p,q)=\\int_0^{+\\infty}\\frac{t^{p-1}}{(1+t)^{p+q}}\\,\\mathrm{d}t$（令 $x=\\frac{t}{1+t}$）；③ $B(p,q)=\\frac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)}$（证明见推导）。',
      '应用：$m,n$ 为自然数时 $B(m,n)=\\frac{(m-1)!(n-1)!}{(m+n-1)!}$；$B\\left(\\frac12,\\frac12\\right)=\\pi$。可借助 $\\Gamma$ 函数值表求一些无穷积分与瑕积分的值。',
    ],
    derivation: [
      '令 $x=ty$（$t>0$），有 $\\Gamma(\\alpha)=t^{\\alpha}\\int_0^{+\\infty}y^{\\alpha-1}\\mathrm{e}^{-ty}\\,\\mathrm{d}y$，即 $\\frac{\\Gamma(\\alpha)}{t^{\\alpha}}=\\int_0^{+\\infty}y^{\\alpha-1}\\mathrm{e}^{-ty}\\,\\mathrm{d}y$。',
      '用 $p+q$ 代替 $\\alpha$、$1+t$ 代替 $t$，得 $\\frac{\\Gamma(p+q)}{(1+t)^{p+q}}=\\int_0^{+\\infty}y^{p+q-1}\\mathrm{e}^{-(1+t)y}\\,\\mathrm{d}y$。两边同乘 $t^{p-1}$ 再对 $t$ 从 0 到 $+\\infty$ 积分：$\\Gamma(p+q)\\int_0^{+\\infty}\\frac{t^{p-1}}{(1+t)^{p+q}}\\,\\mathrm{d}t=\\int_0^{+\\infty}t^{p-1}\\,\\mathrm{d}t\\int_0^{+\\infty}y^{p+q-1}\\mathrm{e}^{-(1+t)y}\\,\\mathrm{d}y$。',
      '左端即 $B(p,q)$；右端符合交换积分次序的条件，于是 $\\Gamma(p+q)B(p,q)=\\int_0^{+\\infty}y^{p+q-1}\\mathrm{e}^{-y}\\,\\mathrm{d}y\\int_0^{+\\infty}t^{p-1}\\mathrm{e}^{-ty}\\,\\mathrm{d}t=\\int_0^{+\\infty}y^{p+q-1}\\mathrm{e}^{-y}\\cdot\\frac{\\Gamma(p)}{y^p}\\,\\mathrm{d}y=\\Gamma(p)\\Gamma(q)$。',
    ],
  },
}
