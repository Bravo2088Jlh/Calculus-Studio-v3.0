export interface FormulaGroup {
  id: string
  num: string
  title: string
  tag?: string
  brief: string
  formulas: string[]
  notes: string[]
  tips: string[]
  figure?: { src: string; caption: string }
}

export interface FormulaTopic {
  id: string
  number: number
  title: string
  groups: FormulaGroup[]
}

export const FORMULA_TOPICS: FormulaTopic[] = [
  {
    id: "topic-1",
    number: 1,
    title: "极限与连续",
    groups: [
    {
      id: "f-1-1",
      num: "1.1",
      title: "两个重要极限",
      tag: "必背",
      brief: "极限计算的两大基石：$\\frac{\\sin x}{x}\\to 1$ 与 $(1+\\frac1x)^x\\to e$，配合等价无穷小与 $1^\\infty$ 型公式使用。",
      formulas: [
        "\\lim_{x\\to 0}\\frac{\\sin x}{x}=1 \\qquad\\qquad \\lim_{x\\to\\infty}\\left(1+\\frac{1}{x}\\right)^{x}=e \\qquad\\qquad \\lim_{x\\to 0}(1+x)^{\\frac{1}{x}}=e",
      ],
      notes: [
      ],
      tips: [
      ],
    },
    {
      id: "f-1-2",
      num: "1.2",
      title: "常用极限",
      brief: "几个可直接引用的极限结论，含 $x^a\\ln x\\to 0$、$x^{1/x}\\to 1$、$x^x\\to 1$ 等幂指型极限。",
      formulas: [
        "\\lim_{x\\to\\infty}\\frac{1}{x}=0 \\qquad \\lim_{x\\to 0^+}x^{a}\\ln x=0\\ (a>0) \\qquad \\lim_{x\\to+\\infty}x^{\\frac{1}{x}}=1 \\qquad \\lim_{x\\to 0^+}x^{x}=1",
      ],
      notes: [
      ],
      tips: [
      ],
    },
    {
      id: "f-1-3",
      num: "1.3",
      title: "等价无穷小替换表",
      tag: "必背",
      brief: "$x\\to 0$ 时最常用的等价无穷小，是化简极限的核心工具；务必注意只能替换乘除因子。",
      formulas: [
        "\\begin{aligned} &\\sin x \\sim x, &&\\tan x \\sim x, &&\\arcsin x \\sim x, &&\\arctan x \\sim x,\\\\ &e^x-1 \\sim x, &&\\ln(1+x) \\sim x, &&1-\\cos x \\sim \\tfrac{1}{2}x^{2}, &&(1+x)^{a}-1 \\sim ax\\ (a\\neq 0),\\\\ &a^x -1 \\sim x\\ln a\\ (a>0,\\ a\\neq 1), &&\\sqrt{1+x}-1 \\sim \\tfrac{1}{2}x, &&\\tan x - \\sin x \\sim \\tfrac{1}{2}x^{3}, &&x-\\sin x \\sim \\tfrac{1}{6}x^{3} \\end{aligned}",
      ],
      notes: [
      ],
      tips: [
        "易错提醒：等价替换只能用于乘除因子，加减中直接替换可能出错（如 $\\tan x-\\sin x$ 就不能各自替换成 $x-x=0$）。",
      ],
    },
    {
      id: "f-1-4",
      num: "1.4",
      title: "极限运算法则与存在准则",
      brief: "四则运算法则、夹逼准则与单调有界准则，是极限存在性论证的基本依据。",
      formulas: [
        "\\lim(f\\pm g)=\\lim f\\pm\\lim g \\qquad \\lim(f\\cdot g)=\\lim f\\cdot\\lim g \\qquad \\lim\\frac{f}{g}=\\frac{\\lim f}{\\lim g}\\ (\\lim g\\neq 0)",
      ],
      notes: [
        "夹逼准则：若 $g(x)\\le f(x)\\le h(x)$ 且 $\\lim g=\\lim h=L$，则 $\\lim f=L$。单调有界数列必有极限。",
      ],
      tips: [
      ],
    },
    {
      id: "f-1-5",
      num: "1.5",
      title: "洛必达法则",
      tag: "必背",
      brief: "处理 $\\frac00$ 与 $\\frac\\infty\\infty$ 型未定式；其余未定式需先转化，$1^\\infty$ 型有专用公式。",
      formulas: [
        "\\lim_{x\\to a}\\frac{f(x)}{g(x)}=\\lim_{x\\to a}\\frac{f'(x)}{g'(x)}",
      ],
      notes: [
        "仅适用于 $\\frac{0}{0}$ 或 $\\frac{\\infty}{\\infty}$ 型未定式；其他型（$0\\cdot\\infty,\\ \\infty-\\infty,\\ 1^\\infty,\\ 0^0,\\ \\infty^0$）需先化为这两种。$1^\\infty$ 型常用公式：$\\lim u^{v}=e^{\\lim (u-1)v}$。",
      ],
      tips: [
      ],
    },
    {
      id: "f-1-6",
      num: "1.6",
      title: "连续与间断点",
      brief: "连续的等价定义与间断点分类（可去、跳跃、无穷、振荡），判断间断点类型是常考点。",
      formulas: [
        "f(x)\\ \\text{在}\\ x_0\\ \\text{连续} \\iff \\lim_{x\\to x_0}f(x)=f(x_0)",
      ],
      notes: [
        "间断点分类：可去（左右极限存在且相等≠函数值）、跳跃（左右极限存在但不等）、无穷/振荡（左右极限至少一个不存在）。",
      ],
      tips: [
      ],
    },
    ],
  },
  {
    id: "topic-2",
    number: 2,
    title: "导数与微分",
    groups: [
    {
      id: "f-2-1",
      num: "2.1",
      title: "导数定义",
      brief: "导数的两种等价极限定义，是用定义求导、讨论可导性与分段点导数的出发点。",
      formulas: [
        "f'(x)=\\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h} \\qquad\\quad f'(x)=\\lim_{\\Delta x\\to 0}\\frac{f(x+\\Delta x)-f(x)}{\\Delta x}",
      ],
      notes: [
      ],
      tips: [
      ],
    },
    {
      id: "f-2-2",
      num: "2.2",
      title: "基本初等函数导数公式表",
      tag: "必背",
      brief: "全部基本初等函数的导数公式，求导运算的基础，须与积分表互逆记忆。",
      formulas: [
        "\\begin{aligned} &(C)'=0 &&(x^{n})'=nx^{n-1} &&(x^{a})'=ax^{a-1}\\\\[4pt] &(\\sin x)'=\\cos x &&(\\cos x)'=-\\sin x &&(\\tan x)'=\\sec^{2}x\\\\[4pt] &(\\cot x)'=-\\csc^{2}x &&(\\sec x)'=\\sec x\\tan x &&(\\csc x)'=-\\csc x\\cot x\\\\[4pt] &(e^{x})'=e^{x} &&(a^{x})'=a^{x}\\ln a &&(\\ln|x|)'=\\frac{1}{x}\\\\[4pt] &(\\log_{a}x)'=\\frac{1}{x\\ln a} &&(\\arcsin x)'=\\frac{1}{\\sqrt{1-x^{2}}} &&(\\arccos x)'=-\\frac{1}{\\sqrt{1-x^{2}}}\\\\[4pt] &(\\arctan x)'=\\frac{1}{1+x^{2}} &&(\\text{arccot}\\,x)'=-\\frac{1}{1+x^{2}} \\end{aligned}",
      ],
      notes: [
      ],
      tips: [
      ],
    },
    {
      id: "f-2-3",
      num: "2.3",
      title: "求导法则",
      brief: "四则、链式、反函数、参数方程与隐函数求导法则，覆盖各类函数的求导路径。",
      formulas: [
        "\\begin{aligned} &(u\\pm v)'=u'\\pm v' \\qquad &(uv)'=u'v+uv' \\qquad &\\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^{2}}\\\\[6pt] &\\text{链式法则：}\\frac{dy}{dx}=\\frac{dy}{du}\\cdot\\frac{du}{dx} \\qquad &\\text{反函数：}\\frac{dy}{dx}=\\frac{1}{dx/dy} \\qquad &\\text{参数方程：}\\frac{dy}{dx}=\\frac{y'(t)}{x'(t)},\\ \\ \\frac{d^{2}y}{dx^{2}}=\\frac{(y'/x')'}{x'} \\end{aligned}",
      ],
      notes: [
        "隐函数求导：对方程 $F(x,y)=0$ 两边关于 $x$ 求导，把 $y$ 看作 $x$ 的函数；或用 $\\dfrac{dy}{dx}=-\\dfrac{F_x}{F_y}$。对数求导法适用于幂指函数 $u(x)^{v(x)}$。",
      ],
      tips: [
      ],
    },
    {
      id: "f-2-4",
      num: "2.4",
      title: "高阶导数与莱布尼茨公式",
      brief: "莱布尼茨乘积高阶导数公式，以及 $\\sin$、$\\cos$、$\\frac1{x+a}$、$e^{ax}$、$\\ln(1+x)$ 的 $n$ 阶导数通式。",
      formulas: [
        "(uv)^{(n)}=\\sum_{k=0}^{n}\\binom{n}{k}u^{(k)}v^{(n-k)}",
        "\\begin{aligned} &(\\sin x)^{(n)}=\\sin\\!\\left(x+\\frac{n\\pi}{2}\\right) \\qquad &(\\cos x)^{(n)}=\\cos\\!\\left(x+\\frac{n\\pi}{2}\\right)\\\\[4pt] &\\left(\\frac{1}{x+a}\\right)^{(n)}=\\frac{(-1)^{n}\\,n!}{(x+a)^{n+1}} \\qquad &\\left(e^{ax}\\right)^{(n)}=a^{n}e^{ax} \\qquad &[\\ln(1+x)]^{(n)}=\\frac{(-1)^{n-1}(n-1)!}{(1+x)^{n}} \\end{aligned}",
      ],
      notes: [
      ],
      tips: [
      ],
    },
    {
      id: "f-2-5",
      num: "2.5",
      title: "微分与形式不变性",
      brief: "微分定义、增量线性主部与一阶微分形式不变性，是换元积分与近似计算的理论基础。",
      formulas: [
        "dy=f'(x)\\,dx \\qquad \\Delta y=f'(x)\\Delta x+o(\\Delta x) \\qquad \\text{一阶微分形式不变性：无论 } u \\text{ 是否为自变量，} dy=f'(u)\\,du",
      ],
      notes: [
      ],
      tips: [
      ],
    },
    ],
  },
  {
    id: "topic-3",
    number: 3,
    title: "中值定理与导数应用",
    groups: [
    {
      id: "f-3-1",
      num: "3.1",
      title: "三大微分中值定理",
      tag: "必背",
      brief: "罗尔、拉格朗日、柯西中值定理及其条件，是导数应用与证明题的核心工具。",
      formulas: [
        "\\begin{aligned} &\\textbf{罗尔定理：}\\ \\ f(a)=f(b)\\ \\Rightarrow\\ \\exists\\,\\xi\\in(a,b),\\ f'(\\xi)=0\\\\[6pt] &\\textbf{拉格朗日中值定理：}\\ \\ f(b)-f(a)=f'(\\xi)(b-a),\\ \\ \\xi\\in(a,b)\\\\[6pt] &\\textbf{柯西中值定理：}\\ \\ \\frac{f(b)-f(a)}{g(b)-g(a)}=\\frac{f'(\\xi)}{g'(\\xi)},\\ \\ g'(x)\\neq 0 \\end{aligned}",
      ],
      notes: [
      ],
      tips: [
      ],
    },
    {
      id: "f-3-2",
      num: "3.2",
      title: "泰勒公式与麦克劳林公式",
      brief: "带皮亚诺余项与拉格朗日余项的泰勒公式；$x_0=0$ 时为麦克劳林公式，用多项式逼近函数并估计误差。",
      formulas: [
        "f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^{k}+o\\left((x-x_0)^{n}\\right)",
        "f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^{k}+\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1},\\quad \\xi\\ \\text{介于 }x_0\\text{ 与 }x\\text{ 之间}",
      ],
      notes: [
        "第一式为皮亚诺余项形式，$o((x-x_0)^n)$ 刻画局部逼近（用于求极限）；第二式为拉格朗日余项形式，用于整体误差估计。$x_0=0$ 时即麦克劳林公式。",
        "高阶无穷小：若 $\\lim\\dfrac{\\beta}{\\alpha}=0$，称 $\\beta$ 是比 $\\alpha$ 高阶的无穷小，记 $\\beta=o(\\alpha)$。展开式中的 $o(x^n)$ 即「比 $x^n$ 高阶的无穷小」之意。",
      ],
      tips: [
        "常用麦克劳林展开的间接求法：由 $e^x$、$\\sin x$、$\\cos x$、$\\ln(1+x)$、$(1+x)^\\alpha$ 五个基本展开式，经代换、求导、积分得到其他展开式（如 $\\arctan x$ 可由 $\\frac{1}{1+x^2}$ 逐项积分得到）。",
      ],
    },
    {
      id: "f-3-3",
      num: "3.3",
      title: "常用麦克劳林展开",
      tag: "必背",
      brief: "$e^x$、$\\sin x$、$\\cos x$、$\\tan x$、$\\ln(1+x)$、$(1+x)^\\alpha$、$\\frac{1}{1\\pm x}$、$\\arctan x$、$\\arcsin x$ 的展开式（含高阶无穷小余项与收敛范围），求极限与级数展开必备。",
      formulas: [
        "\\textbf{指数函数}",
        "e^{x}=1+x+\\frac{x^{2}}{2!}+\\cdots+\\frac{x^{n}}{n!}+o(x^{n})\\quad (x\\in\\mathbb{R})",
        "\\textbf{三角函数}",
        "\\sin x=x-\\frac{x^{3}}{3!}+\\frac{x^{5}}{5!}-\\cdots+(-1)^{n}\\frac{x^{2n+1}}{(2n+1)!}+o(x^{2n+2})\\quad (x\\in\\mathbb{R})",
        "\\cos x=1-\\frac{x^{2}}{2!}+\\frac{x^{4}}{4!}-\\cdots+(-1)^{n}\\frac{x^{2n}}{(2n)!}+o(x^{2n+1})\\quad (x\\in\\mathbb{R})",
        "\\tan x=x+\\frac{x^{3}}{3}+\\frac{2x^{5}}{15}+o(x^{5})\\quad (|x|<\\tfrac{\\pi}{2})",
        "\\textbf{对数与幂函数}",
        "\\ln(1+x)=x-\\frac{x^{2}}{2}+\\frac{x^{3}}{3}-\\cdots+(-1)^{n-1}\\frac{x^{n}}{n}+o(x^{n})\\quad (-1<x\\leqslant 1)",
        "(1+x)^{\\alpha}=1+\\alpha x+\\frac{\\alpha(\\alpha-1)}{2!}x^{2}+\\cdots+\\frac{\\alpha(\\alpha-1)\\cdots(\\alpha-n+1)}{n!}x^{n}+o(x^{n})\\quad (|x|<1)",
        "\\frac{1}{1-x}=1+x+x^{2}+\\cdots+x^{n}+o(x^{n})\\quad (|x|<1)",
        "\\frac{1}{1+x}=1-x+x^{2}-x^{3}+\\cdots+(-1)^{n}x^{n}+o(x^{n})\\quad (|x|<1)",
        "\\textbf{反三角函数}",
        "\\arctan x=x-\\frac{x^{3}}{3}+\\frac{x^{5}}{5}-\\cdots+(-1)^{n}\\frac{x^{2n+1}}{2n+1}+o(x^{2n+2})\\quad (|x|\\leqslant 1)",
        "\\arcsin x=x+\\frac{x^{3}}{6}+\\frac{3x^{5}}{40}+\\cdots+\\frac{(2n-1)!!}{(2n)!!}\\cdot\\frac{x^{2n+1}}{2n+1}+o(x^{2n+2})\\quad (|x|\\leqslant 1)",
      ],
      notes: [
        "每个展开式末尾的 $o(x^{n})$ 是高阶无穷小余项，表示「比 $x^n$ 更高阶、可忽略的项」。求极限时按需取到与分母同阶即可，例如 $\\sin x=x-\\frac{x^3}{3!}+o(x^3)$。",
      ],
      tips: [
        "当 $\\alpha$ 为正整数时，$(1+x)^\\alpha$ 按二项式定理展开只有有限项，且对一切 $x$ 成立。",
        "将 $x$ 换成 $-x$ 即可由 $\\frac{1}{1-x}$ 得到 $\\frac{1}{1+x}$；记住 $\\frac{1}{1-x}$ 一项，两式都可直接写出。",
      ],
    },
    {
      id: "f-3-4",
      num: "3.3+",
      title: "五个无穷小的大小关系",
      brief: "一张数轴图记住 $x\\to 0^+$ 时 $\\arctan x<\\sin x<x<\\arcsin x<\\tan x$；四个相邻差均与 $\\frac{x^3}{6}$ 等价（三阶项系数等距）。",
      formulas: [
      ],
      notes: [
        "把泰勒展开的三阶项画到数轴上：当 $x\\to 0^{+}$ 时，这五个函数从小到大等距排开，四个相邻差均与 $\\tfrac{1}{6}x^{3}$ 等价（严格说每差为 $\\tfrac{1}{6}x^{3}+o(x^{3})$）。",
      ],
      tips: [
        "为什么正好是等距五格？写出各自的麦克劳林展开（取到三阶项）： $\\arctan x = x-\\frac{x^{3}}{3}+o(x^{3})=x-2\\cdot\\frac{x^{3}}{6}+o(x^{3})$， $\\sin x = x-\\frac{x^{3}}{6}+o(x^{3})$， $x=x$， $\\arcsin x = x+\\frac{x^{3}}{6}+o(x^{3})$， $\\tan x = x+\\frac{x^{3}}{3}+o(x^{3})=x+2\\cdot\\frac{x^{3}}{6}+o(x^{3})$。 三阶项系数依次是 $-2,\\,-1,\\,0,\\,+1,\\,+2$ 个 $\\frac{x^{3}}{6}$，所以按三阶项系数在数轴上等距排成五格——这张图其实就是「泰勒展开三阶项系数表」的图像版。 用法：比较 $x\\to 0^{+}$ 时无穷小的大小、快速算极限，例如 $\\lim_{x\\to 0}\\frac{\\arcsin x-\\sin x}{x^{3}}=\\frac{1}{3}$。 注意：当 $x<0$ 时所有不等号方向反转（因为 $x^{3}<0$），用之前先看清 $x$ 的符号。",
      ],
      figure: { src: "/figures/formula-infinitesimal-order.svg", caption: "当 x→0⁺ 时五个无穷小按三阶项系数等距排开（轴标为三次项系数），相邻差均与 (1/6)x³ 等价，可用各自麦克劳林展开逐段验证。" },
    },
    {
      id: "f-3-5",
      num: "3.4",
      title: "单调性、极值、凹凸性与渐近线",
      brief: "用一阶、二阶导数判定单调性、极值、凹凸性与拐点，并求水平、铅直、斜渐近线及曲率。",
      formulas: [
      ],
      notes: [
        "极值必要条件：$f'(x_0)=0$（驻点）。第一充分条件：$f'$ 在 $x_0$ 两侧变号；第二充分条件：$f''(x_0)>0$ 极小值，$f''(x_0)<0$ 极大值。",
        "凹凸性：$f''>0$ 为凹（下凸），$f''<0$ 为凸（上凸）；连续曲线凹凸性改变的点是拐点。若二阶导数在两侧异号且函数在该点连续，可据此判定；该点的二阶导数允许不存在。",
        "曲率：$K=\\dfrac{|y''|}{\\left(1+y'^{2}\\right)^{3/2}}$，曲率半径 $R=\\dfrac{1}{K}$。",
        "水平渐近线 $y=\\lim_{x\\to\\infty}f(x)$；铅直渐近线 $x=x_0$（$\\lim_{x\\to x_0}f=\\infty$）；斜渐近线 $y=kx+b$，其中 $k=\\lim\\frac{f}{x},\\ b=\\lim(f-kx)$。",
      ],
      tips: [
      ],
    },
    ],
  },
  {
    id: "topic-4",
    number: 4,
    title: "不定积分",
    groups: [
    {
      id: "f-4-1",
      num: "4.1",
      title: "基本积分公式表",
      tag: "必背",
      brief: "与导数表互逆的基本积分公式，含三角、有理、根式等常见类型，是不定积分计算的基础。",
      formulas: [
        "\\begin{aligned} &\\int k\\,dx=kx+C &&\\int x^{n}\\,dx=\\frac{x^{n+1}}{n+1}+C\\ (n\\neq -1) &&\\int\\frac{1}{x}\\,dx=\\ln|x|+C\\\\[4pt] &\\int e^{x}\\,dx=e^{x}+C &&\\int a^{x}\\,dx=\\frac{a^{x}}{\\ln a}+C\\ (a>0,\\ a\\neq 1) &&\\int\\sin x\\,dx=-\\cos x+C\\\\[4pt] &\\int\\cos x\\,dx=\\sin x+C &&\\int\\sec^{2}x\\,dx=\\tan x+C &&\\int\\csc^{2}x\\,dx=-\\cot x+C\\\\[4pt] &\\int\\sec x\\tan x\\,dx=\\sec x+C &&\\int\\csc x\\cot x\\,dx=-\\csc x+C &&\\int\\tan x\\,dx=-\\ln|\\cos x|+C\\\\[4pt] &\\int\\cot x\\,dx=\\ln|\\sin x|+C &&\\int\\sec x\\,dx=\\ln|\\sec x+\\tan x|+C &&\\int\\csc x\\,dx=\\ln\\left|\\tan\\frac{x}{2}\\right|+C\\\\[4pt] &\\int\\frac{dx}{1+x^{2}}=\\arctan x+C &&\\int\\frac{dx}{a^{2}+x^{2}}=\\frac{1}{a}\\arctan\\frac{x}{a}+C &&\\int\\frac{dx}{\\sqrt{1-x^{2}}}=\\arcsin x+C\\\\[4pt] &\\int\\frac{dx}{\\sqrt{a^{2}-x^{2}}}=\\arcsin\\frac{x}{a}+C\\ (a>0,\\ |x|<a) &&\\int\\frac{dx}{x^{2}-a^{2}}=\\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right|+C &&\\int\\frac{dx}{\\sqrt{x^{2}\\pm a^{2}}}=\\ln\\left|x+\\sqrt{x^{2}\\pm a^{2}}\\right|+C \\end{aligned}",
      ],
      notes: [
      ],
      tips: [
        "参数说明：$a=1$ 时 $\\int a^{x}\\,dx=x+C$；$a<0$ 时 $\\int\\frac{dx}{\\sqrt{a^{2}-x^{2}}}$ 可写为 $\\arcsin\\frac{x}{|a|}+C$。",
        "等价形式：$\\int\\csc x\\,dx=\\ln|\\csc x-\\cot x|+C=\\ln\\left|\\tan\\frac{x}{2}\\right|+C$，两种写法都对。",
      ],
    },
    {
      id: "f-4-2",
      num: "4.2",
      title: "换元与分部积分法",
      brief: "三角代换处理三类根式，分部积分公式 $\\int u\\,dv=uv-\\int v\\,du$ 配合“反对幂三指”选 $u$ 口诀。",
      formulas: [
        "\\sqrt{a^{2}-x^{2}}\\Rightarrow x=a\\sin t \\qquad \\sqrt{a^{2}+x^{2}}\\Rightarrow x=a\\tan t \\qquad \\sqrt{x^{2}-a^{2}}\\Rightarrow x=a\\sec t",
        "\\int u\\,dv=uv-\\int v\\,du",
      ],
      notes: [
      ],
      tips: [
        "选 $u$ 口诀（反、对、幂、三、指，排前面的当 $u$）：反三角、对数、幂函数、三角、指数，按此顺序优先选作 $u$。",
      ],
    },
    ],
  },
  {
    id: "topic-5",
    number: 5,
    title: "定积分及其应用",
    groups: [
    {
      id: "f-5-1",
      num: "5.1",
      title: "牛顿–莱布尼茨公式",
      tag: "必背",
      brief: "微积分基本定理与变上限积分求导公式，连接定积分与原函数，是积分计算的核心。",
      formulas: [
        "\\int_{a}^{b}f(x)\\,dx=F(b)-F(a),\\quad F'(x)=f(x) \\qquad\\qquad \\frac{d}{dx}\\int_{a}^{x}f(t)\\,dt=f(x) \\qquad \\frac{d}{dx}\\int_{\\varphi(x)}^{\\psi(x)}f(t)\\,dt=f(\\psi)\\psi'-f(\\varphi)\\varphi'",
      ],
      notes: [
      ],
      tips: [
      ],
    },
    {
      id: "f-5-2",
      num: "5.2",
      title: "定积分重要性质",
      brief: "区间可加性、对称区间奇偶函数化简、周期函数积分与华里士（Wallis）公式。",
      formulas: [
        "\\int_{a}^{b}f\\,dx=-\\int_{b}^{a}f\\,dx \\qquad \\int_{a}^{b}=\\int_{a}^{c}+\\int_{c}^{b} \\qquad \\int_{-a}^{a}f(x)\\,dx=\\int_{0}^{a}\\big[f(x)+f(-x)\\big]\\,dx",
        "\\text{奇函数}:\\ \\int_{-a}^{a}f\\,dx=0 \\qquad\\quad \\text{偶函数}:\\ \\int_{-a}^{a}f\\,dx=2\\int_{0}^{a}f\\,dx \\qquad\\quad \\text{周期函数}:\\ \\int_{a}^{a+T}f\\,dx=\\int_{0}^{T}f\\,dx",
        "\\textbf{华里士(Wallis)公式：}\\ \\int_{0}^{\\frac{\\pi}{2}}\\sin^{n}x\\,dx=\\int_{0}^{\\frac{\\pi}{2}}\\cos^{n}x\\,dx= \\begin{cases}\\dfrac{(n-1)!!}{n!!}\\cdot\\dfrac{\\pi}{2}, & n\\ \\text{为偶数}\\\\[2ex] \\dfrac{(n-1)!!}{n!!}, & n\\ \\text{为奇数}\\end{cases}",
      ],
      notes: [
      ],
      tips: [
      ],
    },
    {
      id: "f-5-3",
      num: "5.3",
      title: "反常积分",
      brief: "无穷限与瑕积分的定义，以及 $p$-积分敛散性结论和高斯积分 $\\int_0^{+\\infty}e^{-x^2}dx=\\frac{\\sqrt\\pi}{2}$。",
      formulas: [
        "\\int_{a}^{+\\infty}f(x)\\,dx=\\lim_{b\\to+\\infty}\\int_{a}^{b}f(x)\\,dx \\qquad\\quad \\int_{a}^{b}f(x)\\,dx=\\lim_{\\varepsilon\\to 0^+}\\int_{a+\\varepsilon}^{b}f(x)\\,dx\\ (\\text{瑕点}\\ a)",
      ],
      notes: [
        "重要结论：$\\displaystyle\\int_{1}^{+\\infty}\\frac{dx}{x^{p}}$ 当 $p>1$ 收敛、$p\\le 1$ 发散；$\\displaystyle\\int_{0}^{1}\\frac{dx}{x^{p}}$ 当 $p<1$ 收敛、$p\\ge 1$ 发散。常用：$\\displaystyle\\int_{0}^{+\\infty}e^{-x^{2}}dx=\\frac{\\sqrt{\\pi}}{2}$。",
      ],
      tips: [
      ],
    },
    {
      id: "f-5-4",
      num: "5.4",
      title: "定积分的几何与物理应用",
      brief: "平面面积、旋转体体积（圆盘与柱壳）、弧长、旋转曲面面积与变力做功的积分公式。",
      formulas: [
        "\\begin{aligned} &\\textbf{平面面积：}\\ S=\\int_{a}^{b}\\big[f(x)-g(x)\\big]dx \\qquad \\text{极坐标：}\\ S=\\frac{1}{2}\\int_{\\alpha}^{\\beta}r^{2}(\\theta)\\,d\\theta\\\\[6pt] &\\textbf{旋转体体积：}\\ V_{x}=\\pi\\int_{a}^{b}f^{2}(x)\\,dx \\qquad V_{y}=2\\pi\\int_{a}^{b}x\\,|f(x)|\\,dx\\ \\text{（柱壳法）}\\\\[6pt] &\\textbf{弧长：}\\ s=\\int_{a}^{b}\\sqrt{1+y'^{2}}\\,dx \\qquad \\text{参数：}\\ s=\\int_{t_1}^{t_2}\\sqrt{x'^{2}(t)+y'^{2}(t)}\\,dt \\qquad \\text{极坐标：}\\ s=\\int_{\\alpha}^{\\beta}\\sqrt{r^{2}+r'^{2}}\\,d\\theta\\\\[6pt] &\\textbf{旋转曲面面积：}\\ S=2\\pi\\int_{a}^{b}|y|\\sqrt{1+y'^{2}}\\,dx \\qquad \\textbf{功：}\\ W=\\int_{a}^{b}F(x)\\,dx \\end{aligned}",
      ],
      notes: [
      ],
      tips: [
      ],
    },
    ],
  },
  {
    id: "topic-6",
    number: 6,
    title: "常微分方程",
    groups: [
    {
      id: "f-6-1",
      num: "6.1",
      title: "一阶微分方程解法",
      brief: "可分离变量、一阶线性与伯努利方程的标准解法与通解公式。",
      formulas: [
        "\\begin{aligned} &\\textbf{可分离变量：}\\ \\frac{dy}{dx}=f(x)g(y)\\ \\Rightarrow\\ \\int\\frac{dy}{g(y)}=\\int f(x)\\,dx\\\\[6pt] &\\textbf{一阶线性：}\\ y'+P(x)y=Q(x)\\ \\Rightarrow\\ y=e^{-\\int P dx}\\left[\\int Q\\,e^{\\int P dx}dx+C\\right]\\\\[6pt] &\\textbf{伯努利：}\\ y'+P(x)y=Q(x)y^{n}\\ \\xrightarrow{\\ z=y^{1-n}\\ }\\ z'+(1-n)Pz=(1-n)Q \\end{aligned}",
      ],
      notes: [
        "阶是方程中出现的最高阶导数的阶数。对系数连续的正常形 $n$ 阶线性方程，在同一点给定函数值和前 $n-1$ 阶导数可唯一确定解。",
        "常见建模：指数增长/衰减 $y'=ky$；牛顿冷却 $T'=-k(T-T_0)$；逻辑斯蒂增长 $y'=ky(1-y/M)$；阻尼振动 $mx''+cx'+kx=F(t)$；RLC 电路 $Lq''+Rq'+q/C=E(t)$。",
      ],
      tips: [
        "易错提醒：分离变量除以 $g(y)$ 时可能丢失常数解，需单独检查 $g(y)=0$ 对应的解。",
      ],
    },
    {
      id: "f-6-2",
      num: "6.2",
      title: "二阶常系数线性微分方程",
      brief: "由特征根判别式 $\\Delta$ 的三种情形写出齐次通解，非齐次通解 = 齐次通解 + 特解。",
      formulas: [
        "\\Delta>0:\\ y=C_1e^{r_1x}+C_2e^{r_2x} \\qquad \\Delta=0:\\ y=(C_1+C_2x)e^{rx} \\qquad \\Delta<0:\\ y=e^{\\alpha x}(C_1\\cos\\beta x+C_2\\sin\\beta x)",
      ],
      notes: [
        "其中 $\\Delta=p^2-4q$ 为特征方程 $r^2+pr+q=0$ 的判别式，$r_{1,2}$ 为特征根；$\\Delta<0$ 时 $r=\\alpha\\pm i\\beta$。",
      ],
      tips: [
        "结构定理：非齐次通解 = 对应齐次通解 + 非齐次特解；叠加原理适用于右端为若干项之和的情形。",
      ],
    },
    {
      id: "f-6-3",
      num: "6.3",
      title: "齐次方程与可化为齐次的方程",
      tag: "必背",
      brief: "$y'=\\varphi(y/x)$ 令 $u=y/x$ 化为可分离变量方程；一次分式型系数行列式非零时平移化齐次。",
      formulas: [
        "\\textbf{齐次方程：}\\ \\frac{dy}{dx}=\\varphi\\!\\left(\\frac{y}{x}\\right)\\ \\xrightarrow{\\ u=y/x\\ }\\ u+x\\frac{du}{dx}=\\varphi(u)\\ \\Rightarrow\\ \\int\\frac{du}{\\varphi(u)-u}=\\int\\frac{dx}{x}",
        "\\textbf{可化为齐次：}\\ \\frac{dy}{dx}=\\frac{a_1x+b_1y+c_1}{a_2x+b_2y+c_2},\\quad \\begin{vmatrix}a_1&b_1\\\\ a_2&b_2\\end{vmatrix}\\neq 0:\\ \\text{解出交点 }(h,k),\\ \\text{令 }x=X+h,\\ y=Y+k\\ \\text{化为齐次方程}",
      ],
      notes: [
        "若 $\\varphi(u)=u$，则 $u=C$ 给出分离变量时丢失的解 $y=Cx$；若系数行列式为 $0$（两直线平行），令 $z=a_1x+b_1y$ 化为可分离变量方程。",
      ],
      tips: [
        "易错提醒：代换后 $y'=u+xu'$（乘积求导法则），别漏掉 $xu'$ 项；解出 $u$ 后记得回代 $u=y/x$。",
      ],
    },
    {
      id: "f-6-4",
      num: "6.4",
      title: "全微分方程与积分因子",
      tag: "必背",
      brief: "在单连通区域内，若 $P,Q$ 一阶连续可微且 $P_y=Q_x$，则 $P\\,dx+Q\\,dy=0$ 为全微分方程，通解 $u(x,y)=C$；不是全微分时可尝试乘积分因子。",
      formulas: [
        "\\textbf{全微分方程（单连通区域，$P,Q$ 一阶连续可微）：}\\ P\\,dx+Q\\,dy=0,\\quad \\frac{\\partial P}{\\partial y}=\\frac{\\partial Q}{\\partial x}\\ \\Rightarrow\\ \\exists\\,u(x,y),\\ du=P\\,dx+Q\\,dy,\\ \\text{通解 }u(x,y)=C",
        "u(x,y)=\\int_{x_0}^{x}P(x,y_0)\\,dx+\\int_{y_0}^{y}Q(x,y)\\,dy\\quad(\\text{折线路径法求原函数})",
        "\\begin{aligned} &\\textbf{只含 }x\\text{ 的积分因子：}\\ \\frac{P_y-Q_x}{Q}=\\varphi(x)\\ \\Rightarrow\\ \\mu=e^{\\int\\varphi(x)dx}\\\\[4pt] &\\textbf{只含 }y\\text{ 的积分因子：}\\ \\frac{Q_x-P_y}{P}=\\psi(y)\\ \\Rightarrow\\ \\mu=e^{\\int\\psi(y)dy} \\end{aligned}",
      ],
      notes: [
        "乘积分因子 $\\mu$ 后方程 $\\mu P\\,dx+\\mu Q\\,dy=0$ 满足 $(\\mu P)_y=(\\mu Q)_x$。常见积分因子：$\\dfrac{1}{x^2},\\ \\dfrac{1}{y^2},\\ \\dfrac{1}{xy},\\ \\dfrac{1}{x^2+y^2}$。",
      ],
      tips: [
        "易错提醒：判据 $P_y=Q_x$ 保证全微分需区域单连通；乘积分因子可能增解或失解（如 $y=0$），最后要检验。",
      ],
    },
    {
      id: "f-6-5",
      num: "6.5",
      title: "可降阶的高阶方程（三型）",
      brief: "$y^{(n)}=f(x)$ 逐次积分；$y''=f(x,y')$ 令 $p=y'$；$y''=f(y,y')$ 令 $p=y'$ 并以 $y$ 为自变量。",
      formulas: [
        "\\begin{aligned} &\\textbf{型一 }y^{(n)}=f(x):\\ \\text{连续积分 }n\\text{ 次}\\\\[4pt] &\\textbf{型二 }y''=f(x,y')\\ (\\text{不显含 }y):\\ \\text{令 }p=y',\\ y''=p'\\ \\Rightarrow\\ p'=f(x,p)\\\\[4pt] &\\textbf{型三 }y''=f(y,y')\\ (\\text{不显含 }x):\\ \\text{令 }p=y',\\ y''=p\\frac{dp}{dy}\\ \\Rightarrow\\ p\\frac{dp}{dy}=f(y,p) \\end{aligned}",
      ],
      notes: [
        "型三以 $y$ 为新自变量、$p=p(y)$；解出 $p(y)$ 后再回到 $\\dfrac{dy}{dx}=p(y)$ 分离变量积分一次。",
      ],
      tips: [
        "易错提醒：型三中 $y''=p\\dfrac{dp}{dy}$ 而非 $\\dfrac{dp}{dy}$（链式法则 $\\frac{dp}{dx}=\\frac{dp}{dy}\\cdot\\frac{dy}{dx}$）；除以 $p$ 时检查 $p=0$（即 $y=C$）是否为解。",
      ],
    },
    {
      id: "f-6-6",
      num: "6.6",
      title: "高阶线性方程解的结构",
      brief: "$n$ 阶线性齐次方程通解是 $n$ 个线性无关解的线性组合（朗斯基行列式判定）；非齐次通解 = 齐次通解 + 特解。",
      formulas: [
        "\\textbf{朗斯基行列式：}\\ W(x)=\\begin{vmatrix}y_1&y_2&\\cdots&y_n\\\\ y_1'&y_2'&\\cdots&y_n'\\\\ \\vdots&\\vdots&&\\vdots\\\\ y_1^{(n-1)}&y_2^{(n-1)}&\\cdots&y_n^{(n-1)}\\end{vmatrix}\\neq 0\\ \\Rightarrow\\ y_1,\\cdots,y_n\\ \\text{线性无关}",
        "\\textbf{通解结构：}\\ y_h=C_1y_1+C_2y_2+\\cdots+C_ny_n;\\qquad y=y_h+y^{*}\\quad(y^{*}\\ \\text{为非齐次方程的一个特解})",
        "\\textbf{叠加原理：}\\ L[y]=f_1+f_2,\\ L[y_1^{*}]=f_1,\\ L[y_2^{*}]=f_2\\ \\Rightarrow\\ y^{*}=y_1^{*}+y_2^{*}",
      ],
      notes: [
        "线性齐次方程的解组要么 $W(x)$ 恒为零、要么处处非零；非齐次方程两个解之差是对应齐次方程的解。",
      ],
      tips: [
      ],
    },
    {
      id: "f-6-7",
      num: "6.7",
      title: "非齐次特解待定系数法",
      tag: "必背",
      brief: "右端为 $e^{\\lambda x}P_m(x)$ 型或 $e^{\\alpha x}(P\\cos\\beta x+Q\\sin\\beta x)$ 型时设同型特解，共振时乘 $x^k$，$k$ 为特征根重数。",
      formulas: [
        "\\begin{aligned} &\\textbf{型一 }f(x)=e^{\\lambda x}P_m(x):\\quad y^{*}=x^{k}Q_m(x)e^{\\lambda x},\\quad k=\\begin{cases}0,&\\lambda\\ \\text{不是特征根}\\\\ 1,&\\lambda\\ \\text{是单特征根}\\\\ 2,&\\lambda\\ \\text{是二重特征根}\\end{cases}\\\\[8pt] &\\textbf{型二 }f(x)=e^{\\alpha x}\\big[P_l(x)\\cos\\beta x+P_n(x)\\sin\\beta x\\big]:\\\\[4pt] &\\quad y^{*}=x^{k}e^{\\alpha x}\\big[R_m(x)\\cos\\beta x+S_m(x)\\sin\\beta x\\big],\\quad m=\\max(l,n),\\quad k=\\begin{cases}0,&\\alpha\\pm i\\beta\\ \\text{不是特征根}\\\\ 1,&\\alpha\\pm i\\beta\\ \\text{是特征根}\\end{cases} \\end{aligned}",
      ],
      notes: [
        "$Q_m,R_m,S_m$ 为 $m$ 次待定系数一般多项式；右端即使只含 $\\cos$（或只含 $\\sin$），特解也必须同时设 $\\cos$ 与 $\\sin$ 两项。$f=f_1+f_2$ 时分别求特解再相加（叠加原理）。",
      ],
      tips: [
        "易错提醒：忘记乘 $x^k$（共振）是最常见失分点——先求特征根、再定 $k$、后设特解。",
      ],
    },
    {
      id: "f-6-8",
      num: "6.8",
      title: "常数变易法",
      brief: "把齐次通解中的常数换成待定函数求特解，适用于任意连续右端 $f(x)$，不限于待定系数法的两种类型。",
      formulas: [
        "\\textbf{二阶 }y''+py'+qy=f(x):\\ \\text{设 }y^{*}=u_1(x)y_1+u_2(x)y_2,\\quad \\begin{cases}u_1'y_1+u_2'y_2=0\\\\ u_1'y_1'+u_2'y_2'=f(x)\\end{cases}",
        "u_1'=-\\frac{y_2 f}{W},\\quad u_2'=\\frac{y_1 f}{W},\\quad W=y_1y_2'-y_1'y_2\\ \\Rightarrow\\ y^{*}=-y_1\\int\\frac{y_2 f}{W}\\,dx+y_2\\int\\frac{y_1 f}{W}\\,dx",
      ],
      notes: [
        "一阶线性 $y'+P(x)y=Q(x)$ 的常数变易：先解齐次得 $y=Ce^{-\\int P dx}$，再设 $C=C(x)$ 代入得 $C'=Qe^{\\int P dx}$——这就是一阶线性通解公式的来源。",
      ],
      tips: [
      ],
    },
    {
      id: "f-6-9",
      num: "6.9",
      title: "欧拉方程",
      brief: "变系数方程 $x^2y''+pxy'+qy=f(x)$ 令 $x=e^t$ 化为常系数线性方程，解出后回代 $t=\\ln x$。",
      formulas: [
        "x^2y''+pxy'+qy=f(x)\\ (x>0)\\ \\xrightarrow{\\ x=e^t,\\ t=\\ln x\\ }\\ \\frac{d^2y}{dt^2}+(p-1)\\frac{dy}{dt}+qy=f(e^t)",
        "\\text{记 }D=\\frac{d}{dt}:\\quad xy'=Dy,\\qquad x^2y''=D(D-1)y,\\qquad x^ky^{(k)}=D(D-1)\\cdots(D-k+1)y",
      ],
      notes: [
        "解出后把 $t=\\ln x$ 代回；$x<0$ 时令 $x=-e^t$（即 $t=\\ln|x|$）。",
      ],
      tips: [
      ],
    },
    ],
  },
  {
    id: "topic-7",
    number: 7,
    title: "无穷级数",
    groups: [
    {
      id: "f-7-1",
      num: "7.1",
      title: "正项级数审敛法",
      brief: "比较 / 极限比较、比值（达朗贝尔）、根值（柯西）审敛法，以及 $p$-级数与调和级数的敛散性。",
      formulas: [
        "\\begin{aligned} &\\textbf{比较/极限比较判别法：}\\ \\lim_{n\\to\\infty}\\frac{u_n}{v_n}=l\\ (0<l<+\\infty)\\ \\Rightarrow\\ \\text{同敛散}\\\\[6pt] &\\textbf{比值法（达朗贝尔）：}\\ L=\\lim_{n\\to\\infty}\\left|\\frac{u_{n+1}}{u_n}\\right|\\ \\Rightarrow\\ L<1\\ \\text{收敛},\\ L>1\\ \\text{发散}\\\\[6pt] &\\textbf{根值法（柯西）：}\\ L=\\lim_{n\\to\\infty}\\sqrt[n]{|u_n|}\\ \\Rightarrow\\ L<1\\ \\text{收敛},\\ L>1\\ \\text{发散} \\end{aligned}",
      ],
      notes: [
        "$p$-级数 $\\sum \\frac{1}{n^{p}}$：$p>1$ 收敛，$p\\le 1$ 发散。调和级数 $\\sum\\frac{1}{n}$ 发散；$\\sum\\frac{(-1)^{n-1}}{n}$ 条件收敛。",
        "积分判别法：$f$ 非负、单调递减且 $u_n=f(n)$，则 $\\sum u_n$ 与 $\\displaystyle\\int_1^{+\\infty}f(x)\\,dx$ 同敛散。",
      ],
      tips: [
        "选法口诀：含 $n!$、$n^n$、$a^n$ 优先比值法；含整体 $n$ 次方 $(\\ \\cdot\\ )^n$ 优先根值法；含 $\\ln n$、$n^p$ 用比较法（与 $p$-级数比）。比值/根值 $\\rho=1$ 时失效，改用比较法。",
      ],
    },
    {
      id: "f-7-2",
      num: "7.2",
      title: "交错级数与绝对收敛",
      brief: "莱布尼茨判别法，以及绝对收敛与条件收敛的关系。",
      formulas: [
        "\\textbf{莱布尼茨判别法：}\\ u_n\\ \\text{单调递减且}\\ \\lim_{n\\to\\infty}u_n=0\\ \\Rightarrow\\ \\sum(-1)^{n-1}u_n\\ \\text{收敛}",
      ],
      notes: [
        "绝对收敛 ⇒ 收敛；条件收敛：原级数收敛但取绝对值后发散。",
        "莱布尼茨级数的余项估计：$|S-S_n|\\le u_{n+1}$，且余项与第一个被舍去项同号。",
      ],
      tips: [
        "判断流程：先看 $\\sum|u_n|$（用正项级数判别法）；若发散，再用莱布尼茨或定义讨论原级数。",
        "易错提醒：条件收敛级数不能随意交换求和次序（黎曼重排定理：重排后可收敛于任意实数或发散）。",
      ],
    },
    {
      id: "f-7-3",
      num: "7.3",
      title: "幂级数收敛半径",
      brief: "收敛半径的比值 / 根值求法，逐项求导积分半径不变，常用和函数 $\\sum x^n=\\frac1{1-x}$。",
      formulas: [
        "\\text{收敛半径：}\\ \\frac{1}{R}=\\limsup_{n\\to\\infty}\\sqrt[n]{|a_n|};\\qquad R=\\lim_{n\\to\\infty}\\left|\\frac{a_n}{a_{n+1}}\\right|\\quad\\text{（比值最终有定义且极限存在时）}",
      ],
      notes: [
        "约定 $1/R=0$ 对应 $R=+\\infty$，$1/R=+\\infty$ 对应 $R=0$。常用和函数：$\\displaystyle\\sum_{n=0}^{\\infty}x^{n}=\\frac{1}{1-x}\\ (|x|<1)$；逐项求导、逐项积分后收敛半径不变。常用展开见 §3.3。",
        "逐项求导/积分公式：$\\left(\\sum a_nx^n\\right)'=\\sum na_nx^{n-1}$，$\\displaystyle\\int_0^x\\left(\\sum a_nt^n\\right)dt=\\sum\\frac{a_n}{n+1}x^{n+1}$；半径不变，但端点敛散性可能改变。",
      ],
      tips: [
        "易错提醒：端点 $x=x_0\\pm R$ 必须单独代入原级数判断敛散，不能直接写闭区间。",
        "求和函数套路：先求导/先积分凑成几何级数 → 求和 → 再还原（积分回去或求导回去）。",
      ],
    },
    {
      id: "f-7-4",
      num: "7.4",
      title: "收敛必要条件与级数性质",
      tag: "必背",
      brief: "收敛必有通项 $u_n\\to 0$（必要非充分）；几何级数与 $p$-级数是两大基准，收敛级数可逐项加减、乘常数。",
      formulas: [
        "\\sum_{n=1}^{\\infty}u_n\\ \\text{收敛}\\ \\Rightarrow\\ \\lim_{n\\to\\infty}u_n=0\\quad(\\text{逆命题不成立：}\\textstyle\\sum\\frac1n\\ \\text{发散但}\\ \\frac1n\\to 0)",
        "\\textbf{几何级数：}\\ \\sum_{n=1}^{\\infty}q^{n}=\\frac{q}{1-q}\\ (|q|<1);\\qquad \\sum_{n=0}^{\\infty}q^{n}=\\frac{1}{1-q}\\ (|q|<1);\\qquad |q|\\ge 1\\ \\text{发散}",
      ],
      notes: [
        "性质：增删或改变有限项不改变敛散性；收敛级数可逐项相加减、可乘常数；收敛 ± 发散 = 发散；收敛级数加括号后仍收敛（逆命题不成立）。$p$-级数敛散性见 §7.1。",
      ],
      tips: [
        "易错提醒：$u_n\\to 0$ 只是必要条件——$u_n\\not\\to 0$ 可立即断定发散，但 $u_n\\to 0$ 不能断定收敛。",
      ],
    },
    {
      id: "f-7-5",
      num: "7.5",
      title: "傅里叶级数",
      brief: "周期函数展开为三角级数：系数公式、狄利克雷收敛定理、奇偶延拓与周期 $2l$ 推广。",
      formulas: [
        "\\textbf{周期 }2\\pi:\\ f(x)\\sim\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}\\big(a_n\\cos nx+b_n\\sin nx\\big),\\quad a_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,dx,\\quad b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,dx",
        "\\textbf{周期 }2l:\\ f(x)\\sim\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}\\left(a_n\\cos\\frac{n\\pi x}{l}+b_n\\sin\\frac{n\\pi x}{l}\\right),\\quad a_n=\\frac{1}{l}\\int_{-l}^{l}f(x)\\cos\\frac{n\\pi x}{l}\\,dx,\\quad b_n=\\frac{1}{l}\\int_{-l}^{l}f(x)\\sin\\frac{n\\pi x}{l}\\,dx",
        "\\textbf{狄利克雷收敛定理：}\\ \\text{级数和}=\\begin{cases}f(x),&x\\ \\text{为连续点}\\\\[4pt] \\dfrac{f(x^-)+f(x^+)}{2},&x\\ \\text{为间断点}\\\\[4pt] \\dfrac{f(-l^+)+f(l^-)}{2},&x=\\pm l\\ \\text{（端点）}\\end{cases}",
      ],
      notes: [
        "定理条件：一个周期内连续或只有有限个第一类间断点，且至多有限个极值点。奇函数 ⇒ $a_n=0$（正弦级数）；偶函数 ⇒ $b_n=0$（余弦级数）；只给 $[0,l]$ 上的函数时可作奇延拓或偶延拓。帕塞瓦尔等式（$[-\\pi,\\pi]$）：$\\dfrac1\\pi\\displaystyle\\int_{-\\pi}^{\\pi}f^2(x)\\,dx=\\dfrac{a_0^2}{2}+\\sum_{n=1}^{\\infty}(a_n^2+b_n^2)$。",
      ],
      tips: [
        "易错提醒：间断点与端点 $\\pm l$ 处级数不等于 $f(x)$，而是左右极限的平均值；常数项是 $\\dfrac{a_0}{2}$，用统一系数公式算出 $a_0$ 后记得减半。",
      ],
    },
    {
      id: "f-7-6",
      num: "7.6",
      title: "函数项级数的一致收敛",
      brief: "M 判别法可判定一致收敛。各项连续时，和函数连续；闭有界区间上各项可积时，可逐项积分。逐项求导另需检查导数级数。",
      formulas: [
        "\\textbf{M 判别法：}\\ |u_n(x)|\\le M_n\\ (x\\in I),\\ \\sum M_n\\ \\text{收敛}\\ \\Rightarrow\\ \\sum u_n(x)\\ \\text{在 }I\\ \\text{上一致收敛}",
        "\\textbf{定义：}\\ \\sup_{x\\in I}\\left|\\sum_{k=n+1}^{\\infty}u_k(x)\\right|\\to 0\\quad(n\\to\\infty)",
      ],
      notes: [
        "一致收敛级数的性质：各项连续则和函数连续；在闭有界区间各项可积时可逐项积分；若各项有连续导数、$\\sum u_n'$ 一致收敛且 $\\sum u_n$ 在某点收敛，则可逐项求导。幂级数在收敛区间内闭一致收敛，故可逐项求导/积分（见 §7.3）。",
      ],
      tips: [
      ],
    },
    ],
  },
  {
    id: "topic-8",
    number: 8,
    title: "多元函数微积分",
    groups: [
    {
      id: "f-8-1",
      num: "8.1",
      title: "偏导数与全微分",
      brief: "偏导数定义与全微分公式，理解多元函数可微、偏导存在与连续之间的关系。",
      formulas: [
        "f_x(x,y)=\\lim_{\\Delta x\\to 0}\\frac{f(x+\\Delta x,y)-f(x,y)}{\\Delta x} \\qquad\\quad dz=\\frac{\\partial z}{\\partial x}dx+\\frac{\\partial z}{\\partial y}dy",
      ],
      notes: [
        "关系链：偏导连续 ⇒ 可微 ⇒ 连续且偏导存在，反之均不成立。可微定义：$\\Delta z=f_x\\Delta x+f_y\\Delta y+o(\\rho)$，$\\rho=\\sqrt{\\Delta x^2+\\Delta y^2}$。",
        "判断二重极限不存在：取不同路径（$y=kx$、$y=x^2$ 等）得到不同极限；判断不可微：验证 $\\dfrac{\\Delta z-f_x\\Delta x-f_y\\Delta y}{\\rho}$ 不趋于 $0$。",
      ],
      tips: [
        "易错提醒：偏导存在 ≠ 可微（甚至推不出连续）；$f_{xy}=f_{yx}$ 需两个混合偏导都连续才保证成立。",
      ],
    },
    {
      id: "f-8-2",
      num: "8.2",
      title: "多元链式法则与隐函数求导",
      brief: "多元复合函数链式法则，以及由 $F(x,y)=0$、$F(x,y,z)=0$ 确定隐函数的求导公式。",
      formulas: [
        "z=f(u,v),\\ u=u(x,y),\\ v=v(x,y):\\quad \\frac{\\partial z}{\\partial x}=\\frac{\\partial f}{\\partial u}\\frac{\\partial u}{\\partial x}+\\frac{\\partial f}{\\partial v}\\frac{\\partial v}{\\partial x} \\qquad F(x,y)=0:\\ \\frac{dy}{dx}=-\\frac{F_x}{F_y}\\ (F_y\\neq 0) \\qquad F(x,y,z)=0:\\ \\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z}\\ (F_z\\neq 0)",
      ],
      notes: [
        "隐函数求导公式要求分母 $F_y\\neq 0$（或 $F_z\\neq 0$）。作为存在性定理，还要求 $F$ 在所讨论点的邻域内连续可微；$F_y\\neq 0$ 才能保证方程局部解出单值函数 $y(x)$。",
        "全导数：$u=u(t),v=v(t)$ 时 $\\dfrac{dz}{dt}=f_u\\dfrac{du}{dt}+f_v\\dfrac{dv}{dt}$。方程组 $F(x,y,u,v)=0,\\ G(x,y,u,v)=0$ 确定 $u,v$：要求雅可比 $J=\\dfrac{\\partial(F,G)}{\\partial(u,v)}\\neq 0$，则 $\\dfrac{\\partial u}{\\partial x}=-\\dfrac{1}{J}\\dfrac{\\partial(F,G)}{\\partial(x,v)}$，$\\dfrac{\\partial v}{\\partial x}=-\\dfrac{1}{J}\\dfrac{\\partial(F,G)}{\\partial(u,x)}$。",
      ],
      tips: [
        "链式法则口诀：画树状图，一条路径一项，同路径相乘、分路径相加；求二阶偏导时注意 $f_u,f_v$ 仍是 $u,v$ 的复合函数，要再走一遍链式法则。",
      ],
    },
    {
      id: "f-8-3",
      num: "8.3",
      title: "二元函数极值",
      brief: "驻点处用 $\\Delta=AC-B^2$ 判别极值与鞍点，条件极值用拉格朗日乘数法。",
      formulas: [
        "\\text{令}\\ f_x=f_y=0,\\ \\text{记}\\ A=f_{xx},\\ B=f_{xy},\\ C=f_{yy}:\\quad \\Delta=AC-B^{2} \\begin{cases} >0,\\ A>0 \\Rightarrow \\text{极小值}\\\\ >0,\\ A<0 \\Rightarrow \\text{极大值}\\\\ <0 \\Rightarrow \\text{非极值（鞍点）} \\end{cases}",
      ],
      notes: [
        "条件极值（拉格朗日乘数法）：求 $f(x,y)$ 在约束 $\\varphi(x,y)=0$ 下的极值，解方程组 $f_x=\\lambda\\varphi_x,\\ f_y=\\lambda\\varphi_y,\\ \\varphi=0$。此法在正则点（$\\nabla\\varphi\\neq\\mathbf{0}$）使用；约束奇点（$\\nabla\\varphi=\\mathbf{0}$）须另行检查。",
        "两个约束 $\\varphi=0,\\psi=0$ 时 $L=f+\\lambda\\varphi+\\mu\\psi$。闭区域最值：内部驻点 + 边界（化为条件极值或降为一元）+ 不可导点，全部代入比较。$\\Delta=0$ 判别失效时可用二元泰勒展开 $f(x_0+h,y_0+k)=f+(f_xh+f_yk)+\\frac12(f_{xx}h^2+2f_{xy}hk+f_{yy}k^2)+o(h^2+k^2)$ 按定义判断。",
      ],
      tips: [
      ],
    },
    {
      id: "f-8-4",
      num: "8.4",
      title: "重积分计算",
      brief: "二重积分极坐标换元，三重积分直角、柱坐标、球坐标的体积元素与换系技巧。",
      formulas: [
        "\\iint_{D}f(x,y)\\,d\\sigma=\\int_{\\alpha}^{\\beta}d\\theta\\int_{r_1(\\theta)}^{r_2(\\theta)}f(r\\cos\\theta,r\\sin\\theta)\\,r\\,dr \\quad(\\text{极坐标：}x=r\\cos\\theta,\\ y=r\\sin\\theta,\\ d\\sigma=r\\,dr\\,d\\theta)",
        "\\iiint_{\\Omega}f\\,dV:\\ \\text{直角（先一后二）} \\qquad \\text{柱坐标：} dV=r\\,dr\\,d\\theta\\,dz \\qquad \\text{球坐标：} dV=r^{2}\\sin\\varphi\\,dr\\,d\\theta\\,d\\varphi",
      ],
      notes: [
        "常见极坐标区域：圆 $x^2+y^2\\le 2ax$：$-\\frac\\pi2\\le\\theta\\le\\frac\\pi2$，$0\\le r\\le 2a\\cos\\theta$。中值定理：$\\iint_D f\\,d\\sigma=f(\\xi,\\eta)\\cdot A(D)$；估值：$mA(D)\\le\\iint_D f\\,d\\sigma\\le MA(D)$（$m\\le f\\le M$）。",
      ],
      tips: [
        "换序/换系技巧：区域为圆域、扇形或被积函数含 $x^2+y^2$ 时优先极坐标；球体、锥体优先球坐标。",
        "易错提醒：二重积分换序必须重新画区域、重新定上下限；极坐标下 $\\theta$ 的范围要由射线扫过区域确定。",
      ],
    },
    {
      id: "f-8-5",
      num: "8.5",
      title: "曲线积分与曲面积分",
      brief: "第一类、第二类曲线积分的计算，格林公式、高斯公式与斯托克斯公式三大积分定理。",
      formulas: [
        "\\begin{aligned} &\\textbf{第一类（对弧长）：}\\ \\int_{L}f\\,ds=\\int_{a}^{b}f\\big(x(t),y(t)\\big)\\sqrt{x'^{2}+y'^{2}}\\,dt \\qquad (\\text{无向})\\\\[6pt] &\\textbf{第二类（对坐标）：}\\ \\int_{L}P\\,dx+Q\\,dy\\ \\ (\\text{有向}) \\qquad \\textbf{格林公式（$L$ 取正向边界）：}\\ \\oint_{L}P\\,dx+Q\\,dy=\\iint_{D}\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dxdy\\\\[6pt] &\\textbf{高斯公式（$\\Sigma$ 取外侧）：}\\ \\oiint_{\\Sigma}\\mathbf{F}\\cdot d\\mathbf{S}=\\iiint_{\\Omega}\\nabla\\cdot\\mathbf{F}\\,dV \\qquad \\textbf{斯托克斯公式（边界方向与曲面法向成右手定则）：}\\ \\oint_{L}\\mathbf{F}\\cdot d\\mathbf{r}=\\iint_{\\Sigma}(\\nabla\\times\\mathbf{F})\\cdot d\\mathbf{S} \\end{aligned}",
      ],
      notes: [
        "方向与光滑性约定：格林公式取正向边界（沿边界行进、区域在左侧）；高斯公式取外法向；斯托克斯公式中边界方向与曲面法向成右手定则。各公式均要求曲线（曲面）分片光滑且相应偏导数连续。",
        "格林公式面积公式：$A=\\dfrac12\\oint_L x\\,dy-y\\,dx$。散度 $\\operatorname{div}\\mathbf{F}=P_x+Q_y+R_z$；旋度 $\\operatorname{rot}\\mathbf{F}=(R_y-Q_z,\\ P_z-R_x,\\ Q_x-P_y)$；恒等式 $\\operatorname{div}(\\operatorname{rot}\\mathbf{F})=0$，$\\operatorname{rot}(\\operatorname{grad}u)=\\mathbf{0}$。",
      ],
      tips: [
        "易错提醒：格林公式三前提——闭曲线、正向、$P,Q$ 在 $D$ 内无奇点；不闭合就补线（常补坐标轴上的线段）再用公式并减去补线部分，有奇点（如 $\\frac{-y}{x^2+y^2},\\frac{x}{x^2+y^2}$）就挖去小圆再用公式。",
        "易错提醒：高斯公式要求闭曲面且取外侧，补面时补的那块也按外侧算、最后减掉；斯托克斯公式的 $\\Gamma$ 方向与 $\\Sigma$ 法向量必须满足右手法则，否则差一个负号。",
      ],
    },
    {
      id: "f-8-6",
      num: "8.6",
      title: "方向导数与梯度",
      tag: "必背",
      brief: "方向导数 $\\frac{\\partial f}{\\partial l}=\\operatorname{grad}f\\cdot\\mathbf{e}_l$，沿梯度方向取最大值 $|\\operatorname{grad}f|$，梯度垂直于等值面。",
      formulas: [
        "\\frac{\\partial f}{\\partial l}=f_x\\cos\\alpha+f_y\\cos\\beta+f_z\\cos\\gamma=\\operatorname{grad}f\\cdot\\mathbf{e}_l,\\qquad \\operatorname{grad}f=(f_x,f_y,f_z)",
        "\\left.\\frac{\\partial f}{\\partial l}\\right|_{\\max}=|\\operatorname{grad}f|\\ (\\text{沿梯度方向}),\\qquad \\left.\\frac{\\partial f}{\\partial l}\\right|_{\\min}=-|\\operatorname{grad}f|\\ (\\text{沿负梯度方向})",
      ],
      notes: [
        "$(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)$ 为方向 $l$ 的单位方向余弦；二元情形 $\\frac{\\partial f}{\\partial l}=f_x\\cos\\alpha+f_y\\sin\\alpha$。梯度垂直于等值面（等值线），指向函数值增大的一侧。计算公式要求 $f$ 在该点可微。",
      ],
      tips: [
        "易错提醒：方向必须先单位化——给定向量 $(1,2)$ 时要先除以 $\\sqrt5$ 再代入；仅偏导存在不能保证方向导数计算公式成立。",
      ],
    },
    {
      id: "f-8-7",
      num: "8.7",
      title: "多元微分学的几何应用",
      tag: "必背",
      brief: "空间曲线的切线与法平面、曲面的切平面与法线，核心是求出切向量 / 法向量。",
      formulas: [
        "\\begin{aligned} &\\textbf{空间曲线 }\\mathbf{r}(t)=(x(t),y(t),z(t))\\text{ 在 }t_0\\text{ 处：}\\\\[4pt] &\\quad\\text{切线：}\\ \\frac{x-x_0}{x'(t_0)}=\\frac{y-y_0}{y'(t_0)}=\\frac{z-z_0}{z'(t_0)}\\\\[4pt] &\\quad\\text{法平面：}\\ x'(t_0)(x-x_0)+y'(t_0)(y-y_0)+z'(t_0)(z-z_0)=0 \\end{aligned}",
        "\\begin{aligned} &\\textbf{曲面 }F(x,y,z)=0\\text{ 在 }M_0\\text{ 处，}\\mathbf{n}=(F_x,F_y,F_z)\\big|_{M_0}:\\\\[4pt] &\\quad\\text{切平面：}\\ F_x(x-x_0)+F_y(y-y_0)+F_z(z-z_0)=0\\\\[4pt] &\\quad\\text{法线：}\\ \\frac{x-x_0}{F_x}=\\frac{y-y_0}{F_y}=\\frac{z-z_0}{F_z} \\end{aligned}",
        "\\textbf{特殊情形 }z=f(x,y):\\ \\mathbf{n}=(f_x,f_y,-1),\\quad z-z_0=f_x(x-x_0)+f_y(y-y_0)",
      ],
      notes: [
        "曲线由两曲面交线给出时，切向量为 $\\mathbf{n}_1\\times\\mathbf{n}_2$；对称式中某分母为 $0$ 时理解为对应分子为 $0$（如 $x'(t_0)=0$ 表示 $x=x_0$）。",
      ],
      tips: [
      ],
    },
    {
      id: "f-8-8",
      num: "8.8",
      title: "重积分直角坐标计算与换元法",
      tag: "必背",
      brief: "二重积分 X/Y 型区域化累次积分，三重积分投影法与截面法，一般换元乘雅可比行列式的绝对值。",
      formulas: [
        "\\begin{aligned} &\\textbf{X 型区域：}\\ \\iint_D f\\,d\\sigma=\\int_a^b dx\\int_{y_1(x)}^{y_2(x)}f(x,y)\\,dy\\\\[6pt] &\\textbf{Y 型区域：}\\ \\iint_D f\\,d\\sigma=\\int_c^d dy\\int_{x_1(y)}^{x_2(y)}f(x,y)\\,dx \\end{aligned}",
        "\\begin{aligned} &\\textbf{三重积分投影法（先一后二）：}\\ \\iiint_\\Omega f\\,dV=\\iint_{D_{xy}}dx\\,dy\\int_{z_1(x,y)}^{z_2(x,y)}f(x,y,z)\\,dz\\\\[6pt] &\\textbf{截面法（先二后一）：}\\ \\iiint_\\Omega f\\,dV=\\int_c^d dz\\iint_{D_z}f(x,y,z)\\,dx\\,dy \\end{aligned}",
        "\\textbf{一般换元：}\\ \\iint_D f(x,y)\\,dx\\,dy=\\iint_{D'}f\\big(x(u,v),y(u,v)\\big)\\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|du\\,dv,\\quad J=\\frac{\\partial(x,y)}{\\partial(u,v)}=\\begin{vmatrix}x_u&x_v\\\\ y_u&y_v\\end{vmatrix}",
      ],
      notes: [
        "三重积分换元乘 $\\left|\\dfrac{\\partial(x,y,z)}{\\partial(u,v,w)}\\right|$；极坐标、柱坐标、球坐标的体积元素见 §8.4。截面法适合截面积易求或被积函数只含 $z$ 的情形。",
      ],
      tips: [
      ],
    },
    {
      id: "f-8-9",
      num: "8.9",
      title: "重积分的对称性化简",
      tag: "必背",
      brief: "奇偶对称性可使积分减半或为零，轮换对称性可交换变量，先查对称性再动手计算。",
      formulas: [
        "\\begin{aligned} &D\\ \\text{关于 }y\\ \\text{轴对称：}\\ f(-x,y)=-f(x,y)\\ \\Rightarrow\\ \\iint_D f\\,d\\sigma=0;\\quad f(-x,y)=f(x,y)\\ \\Rightarrow\\ \\iint_D f\\,d\\sigma=2\\iint_{D_{x\\ge 0}}f\\,d\\sigma\\\\[6pt] &D\\ \\text{关于 }y=x\\ \\text{对称（轮换对称）：}\\ \\iint_D f(x,y)\\,d\\sigma=\\iint_D f(y,x)\\,d\\sigma \\end{aligned}",
      ],
      notes: [
        "三重积分同理：关于 $xOy$ 面对称看被积函数关于 $z$ 的奇偶性，其余坐标面类推；$\\Omega$ 关于变量轮换不变时 $\\iiint_\\Omega f(x,y,z)\\,dV=\\iiint_\\Omega f(y,z,x)\\,dV$。常用技巧：轮换对称时 $\\iint_D x\\,d\\sigma=\\iint_D y\\,d\\sigma=\\frac12\\iint_D(x+y)\\,d\\sigma$。",
      ],
      tips: [
        "易错提醒：必须区域对称与被积函数奇偶性同时满足才能化简，只有其一不行。",
      ],
    },
    {
      id: "f-8-10",
      num: "8.10",
      title: "重积分的几何与物理应用",
      brief: "面积、体积、曲面面积、质量、质心与转动惯量的重积分表达式。",
      formulas: [
        "\\begin{aligned} &\\textbf{面积：}\\ A=\\iint_D d\\sigma \\qquad \\textbf{体积：}\\ V=\\iint_D z(x,y)\\,dx\\,dy=\\iiint_\\Omega dV\\\\[6pt] &\\textbf{曲面面积：}\\ A=\\iint_D\\sqrt{1+z_x^2+z_y^2}\\,dx\\,dy \\end{aligned}",
        "\\begin{aligned} &\\textbf{质量：}\\ m=\\iint_D\\rho(x,y)\\,d\\sigma \\qquad \\textbf{质心：}\\ \\bar x=\\frac{1}{m}\\iint_D x\\rho\\,d\\sigma,\\quad \\bar y=\\frac{1}{m}\\iint_D y\\rho\\,d\\sigma\\\\[6pt] &\\textbf{转动惯量（绕 }z\\text{ 轴）：}\\ I_z=\\iint_D(x^2+y^2)\\rho\\,d\\sigma \\end{aligned}",
      ],
      notes: [
        "均匀薄片 $\\rho$ 为常数时质心即形心；空间物体把 $d\\sigma$ 换成 $dV$，如 $I_z=\\iiint_\\Omega(x^2+y^2)\\rho\\,dV$。",
      ],
      tips: [
      ],
    },
    {
      id: "f-8-11",
      num: "8.11",
      title: "曲线积分的计算与两类关系",
      tag: "必背",
      brief: "第二类曲线积分参数化后化为定积分（方向决定上下限），两类曲线积分用单位切向量互相转化。",
      formulas: [
        "\\textbf{第二类（参数化）：}\\ \\int_L P\\,dx+Q\\,dy+R\\,dz=\\int_\\alpha^\\beta\\big(Px'(t)+Qy'(t)+Rz'(t)\\big)\\,dt",
        "\\textbf{两类关系：}\\ \\int_L P\\,dx+Q\\,dy=\\int_L\\big(P\\cos\\alpha+Q\\cos\\beta\\big)\\,ds\\quad((\\cos\\alpha,\\cos\\beta)\\ \\text{为 }L\\ \\text{定向的单位切向量})",
        "\\textbf{第一类弧长元素：}\\ y=y(x):\\ ds=\\sqrt{1+y'^2}\\,dx;\\qquad r=r(\\theta):\\ ds=\\sqrt{r^2+r'^2}\\,d\\theta;\\qquad \\text{空间曲线：}\\ ds=\\sqrt{x'^2+y'^2+z'^2}\\,dt",
      ],
      notes: [
        "第二类参数化时下限 $\\alpha$ 对应起点、上限 $\\beta$ 对应终点，允许 $\\alpha>\\beta$；第一类积分恒取 $\\alpha<\\beta$（弧长递增），与方向无关：$\\int_{L_{AB}}=\\int_{L_{BA}}$。",
      ],
      tips: [
        "易错提醒：第二类曲线/曲面积分与方向（侧）有关，反向变号；第一类无关——别混。",
      ],
    },
    {
      id: "f-8-12",
      num: "8.12",
      title: "曲线积分与路径无关",
      tag: "必背",
      brief: "单连通区域内四条件等价：路径无关、闭曲线积分为零、$P_y=Q_x$、存在原函数 $u$；折线法求 $u$。",
      formulas: [
        "\\textbf{四等价条件（}D\\ \\text{单连通，}P,Q\\ \\text{有一阶连续偏导）：}\\ \\begin{aligned} &(1)\\ \\int_L P\\,dx+Q\\,dy\\ \\text{与路径无关};\\quad (2)\\ \\oint_L P\\,dx+Q\\,dy=0;\\\\ &(3)\\ \\frac{\\partial P}{\\partial y}=\\frac{\\partial Q}{\\partial x};\\quad (4)\\ P\\,dx+Q\\,dy=du \\end{aligned}",
        "u(x,y)=\\int_{x_0}^{x}P(x,y_0)\\,dx+\\int_{y_0}^{y}Q(x,y)\\,dy\\quad(\\text{先水平再竖直的折线路径})",
      ],
      notes: [
        "路径无关时 $\\displaystyle\\int_{A}^{B}P\\,dx+Q\\,dy=u(B)-u(A)$（类似牛顿–莱布尼茨公式）。若 $D$ 非单连通（有洞），$P_y=Q_x$ 不能推出路径无关，如 $P=\\frac{-y}{x^2+y^2},\\ Q=\\frac{x}{x^2+y^2}$ 绕原点一周积分为 $2\\pi$。",
      ],
      tips: [
        "易错提醒：“单连通”前提不可少；含奇点时挖去小圆再用格林公式，绕闭曲线的积分等于绕小圆的积分（未必为 $0$）。",
      ],
    },
    {
      id: "f-8-13",
      num: "8.13",
      title: "曲面积分的计算与两类关系",
      tag: "必背",
      brief: "第一类投影带 $dS=\\sqrt{1+z_x^2+z_y^2}\\,dxdy$；第二类投影按侧定正负号，两类用单位法向量转化。",
      formulas: [
        "\\textbf{第一类（对面积）：}\\ \\iint_\\Sigma f\\,dS=\\iint_{D_{xy}}f\\big(x,y,z(x,y)\\big)\\sqrt{1+z_x^2+z_y^2}\\,dx\\,dy",
        "\\textbf{第二类（投影法）：}\\ \\iint_\\Sigma R\\,dx\\,dy=\\pm\\iint_{D_{xy}}R\\big(x,y,z(x,y)\\big)\\,dx\\,dy\\quad(\\text{上侧取 }+,\\ \\text{下侧取 }-)",
        "\\textbf{两类关系：}\\ \\iint_\\Sigma P\\,dy\\,dz+Q\\,dz\\,dx+R\\,dx\\,dy=\\iint_\\Sigma\\big(P\\cos\\alpha+Q\\cos\\beta+R\\cos\\gamma\\big)\\,dS",
      ],
      notes: [
        "$(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)$ 为所选侧的单位法向量；$dy\\,dz$ 项投到 $yOz$ 面看前/后侧（前 + 后 −），$dz\\,dx$ 项投到 $zOx$ 面看右/左侧（右 + 左 −）。第一类与侧无关；投影到哪个坐标面取决于曲面以哪个变量为函数显式给出。",
      ],
      tips: [
        "易错提醒：曲面垂直于投影面时（如柱面投到 $xOy$ 面）投影面积为零，该积分项为 $0$，要单独处理；第二类投影定号别漏正负。",
      ],
    },
    ],
  },
  {
    id: "topic-9",
    number: 9,
    title: "向量代数与空间解析几何",
    groups: [
    {
      id: "f-9-1",
      num: "9.1",
      title: "向量的基本运算",
      brief: "数量积、向量积、混合积的坐标公式与几何意义（面积、体积、共面判定）。",
      formulas: [
        "\\begin{aligned} &\\textbf{数量积：}\\ \\mathbf{a}\\cdot\\mathbf{b}=|\\mathbf{a}||\\mathbf{b}|\\cos\\theta=a_xb_x+a_yb_y+a_zb_z\\\\[4pt] &\\textbf{向量积：}\\ \\mathbf{a}\\times\\mathbf{b}=\\begin{vmatrix}\\mathbf{i}&\\mathbf{j}&\\mathbf{k}\\\\ a_x&a_y&a_z\\\\ b_x&b_y&b_z\\end{vmatrix},\\quad |\\mathbf{a}\\times\\mathbf{b}|=|\\mathbf{a}||\\mathbf{b}|\\sin\\theta\\\\[4pt] &\\textbf{混合积：}\\ [\\mathbf{a}\\,\\mathbf{b}\\,\\mathbf{c}]=(\\mathbf{a}\\times\\mathbf{b})\\cdot\\mathbf{c}= \\begin{vmatrix}a_x&a_y&a_z\\\\ b_x&b_y&b_z\\\\ c_x&c_y&c_z\\end{vmatrix} \\end{aligned}",
      ],
      notes: [
        "拉格朗日恒等式：$|\\mathbf{a}\\times\\mathbf{b}|^2=|\\mathbf{a}|^2|\\mathbf{b}|^2-(\\mathbf{a}\\cdot\\mathbf{b})^2$。",
      ],
      tips: [
        "几何意义：向量积的模 = 以 a、b 为邻边的平行四边形面积；混合积的绝对值 = 平行六面体体积，$[\\mathbf{a}\\,\\mathbf{b}\\,\\mathbf{c}]=0 \\Leftrightarrow$ 三向量共面。",
        "位置关系判据：$\\mathbf{a}\\perp\\mathbf{b}\\Leftrightarrow\\mathbf{a}\\cdot\\mathbf{b}=0$；$\\mathbf{a}\\parallel\\mathbf{b}\\Leftrightarrow\\mathbf{a}\\times\\mathbf{b}=\\mathbf{0}\\Leftrightarrow$ 对应坐标成比例。",
      ],
    },
    {
      id: "f-9-2",
      num: "9.2",
      title: "方向角与投影",
      brief: "方向余弦及其平方和为 1，向量在另一向量方向上的投影公式。",
      formulas: [
        "\\cos\\alpha=\\frac{a_x}{|\\mathbf{a}|},\\ \\cos\\beta=\\frac{a_y}{|\\mathbf{a}|},\\ \\cos\\gamma=\\frac{a_z}{|\\mathbf{a}|} \\qquad \\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma=1",
        "\\mathrm{Prj}_{\\mathbf{a}}\\mathbf{b}=|\\mathbf{b}|\\cos\\theta=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{a}|}",
      ],
      notes: [
      ],
      tips: [
      ],
    },
    {
      id: "f-9-3",
      num: "9.3",
      title: "平面方程",
      brief: "点法式、一般式、截距式平面方程，点到平面距离与两平面夹角公式。",
      formulas: [
        "\\begin{aligned} &\\textbf{点法式：}\\ A(x-x_0)+B(y-y_0)+C(z-z_0)=0,\\quad \\mathbf{n}=(A,B,C)\\\\ &\\textbf{一般式：}\\ Ax+By+Cz+D=0 \\qquad \\textbf{截距式：}\\ \\frac{x}{a}+\\frac{y}{b}+\\frac{z}{c}=1\\\\[4pt] &\\textbf{点到平面距离：}\\ d=\\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}\\\\[4pt] &\\textbf{两平面夹角：}\\ \\cos\\theta=\\frac{|A_1A_2+B_1B_2+C_1C_2|}{\\sqrt{A_1^2+B_1^2+C_1^2}\\sqrt{A_2^2+B_2^2+C_2^2}} \\end{aligned}",
      ],
      notes: [
        "两平面平行：$\\dfrac{A_1}{A_2}=\\dfrac{B_1}{B_2}=\\dfrac{C_1}{C_2}$；两平面垂直：$A_1A_2+B_1B_2+C_1C_2=0$。",
      ],
      tips: [
      ],
    },
    {
      id: "f-9-4",
      num: "9.4",
      title: "直线方程",
      brief: "对称式、参数式、一般式直线方程，点到直线距离与两直线夹角公式。",
      formulas: [
        "\\begin{aligned} &\\textbf{对称式（点向式）：}\\ \\frac{x-x_0}{m}=\\frac{y-y_0}{n}=\\frac{z-z_0}{p},\\quad \\mathbf{s}=(m,n,p)\\\\ &\\textbf{参数式：}\\ x=x_0+mt,\\ y=y_0+nt,\\ z=z_0+pt\\\\ &\\textbf{一般式：}\\ \\begin{cases}A_1x+B_1y+C_1z+D_1=0\\\\ A_2x+B_2y+C_2z+D_2=0\\end{cases} \\qquad \\mathbf{s}=\\mathbf{n_1}\\times\\mathbf{n_2} \\end{aligned}",
      ],
      notes: [
      ],
      tips: [
        "点到直线距离：$d=\\dfrac{|\\overrightarrow{M_0M_1}\\times\\mathbf{s}|}{|\\mathbf{s}|}$（两向量叉积模除以方向向量模）；两直线夹角用 $\\cos\\theta=\\dfrac{|\\mathbf{s_1}\\cdot\\mathbf{s_2}|}{|\\mathbf{s_1}||\\mathbf{s_2}|}$。",
      ],
    },
    {
      id: "f-9-5",
      num: "9.5",
      title: "旋转曲面与柱面",
      brief: "坐标面曲线绕轴旋转所得曲面方程，以及母线平行于坐标轴的柱面特征。",
      formulas: [
        "\\textbf{旋转面：}\\ yOz\\text{ 面上曲线 } f(y,z)=0 \\ \\xrightarrow{\\ \\text{绕 } z\\ \\text{轴旋转}\\ }\\ f\\!\\left(\\pm\\sqrt{x^2+y^2},\\,z\\right)=0",
        "\\textbf{母线平行于 } z \\text{ 轴的柱面：方程中缺 } z \\text{（如 } x^2+y^2=R^2 \\text{）}",
      ],
      notes: [
        "绕 $y$ 轴旋转：$f\\!\\left(y,\\pm\\sqrt{x^2+z^2}\\right)=0$。空间曲线在 $xOy$ 面的投影：从两曲面方程消去 $z$ 得投影柱面 $F(x,y)=0$，再与 $z=0$ 联立。",
      ],
      tips: [
      ],
    },
    {
      id: "f-9-6",
      num: "9.6",
      title: "二次曲面标准方程",
      tag: "必背",
      brief: "椭球面、单 / 双叶双曲面、椭圆 / 双曲抛物面、二次锥面等标准方程，须熟记图形特征。",
      formulas: [
        "\\begin{aligned} &\\textbf{椭球面：}\\ \\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1 &&\\textbf{单叶双曲面：}\\ \\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=1\\\\[4pt] &\\textbf{双叶双曲面：}\\ \\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=-1 &&\\textbf{椭圆抛物面：}\\ z=\\frac{x^2}{2p}+\\frac{y^2}{2q}\\\\[4pt] &\\textbf{双曲抛物面（鞍面）：}\\ z=\\frac{y^2}{2q}-\\frac{x^2}{2p} &&\\textbf{二次锥面：}\\ \\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=0 \\end{aligned}",
      ],
      notes: [
      ],
      tips: [
      ],
    },
    {
      id: "f-9-7",
      num: "9.7",
      title: "线面夹角与异面直线距离",
      tag: "必背",
      brief: "线面角用 $\\sin\\varphi=\\frac{|\\mathbf{s}\\cdot\\mathbf{n}|}{|\\mathbf{s}||\\mathbf{n}|}$，异面直线距离用混合积，线面位置关系由 $\\mathbf{s}$ 与 $\\mathbf{n}$ 判定。",
      formulas: [
        "\\textbf{线面夹角：}\\ \\sin\\varphi=\\frac{|\\mathbf{s}\\cdot\\mathbf{n}|}{|\\mathbf{s}||\\mathbf{n}|}=\\frac{|Am+Bn+Cp|}{\\sqrt{A^2+B^2+C^2}\\sqrt{m^2+n^2+p^2}}",
        "\\textbf{两异面直线距离：}\\ d=\\frac{\\big|\\overrightarrow{M_1M_2}\\cdot(\\mathbf{s_1}\\times\\mathbf{s_2})\\big|}{|\\mathbf{s_1}\\times\\mathbf{s_2}|}\\quad(M_1,M_2\\ \\text{为两直线上任取点})",
        "\\begin{aligned} &\\textbf{线面平行：}\\ \\mathbf{s}\\cdot\\mathbf{n}=0\\ (\\text{且直线不在平面内});\\qquad \\textbf{线面垂直：}\\ \\mathbf{s}\\parallel\\mathbf{n}\\ \\Leftrightarrow\\ (m,n,p)=k(A,B,C)\\ (k\\ne0)\\\\[4pt] &\\textbf{线线垂直：}\\ \\mathbf{s_1}\\cdot\\mathbf{s_2}=0;\\qquad \\textbf{线线平行：}\\ \\mathbf{s_1}\\parallel\\mathbf{s_2} \\end{aligned}",
      ],
      notes: [
        "线面角 $\\varphi\\in[0,\\frac\\pi2]$ 是 $\\mathbf{s}$ 与法向量所在直线的非钝夹角的余角，故公式用 $\\sin$。若 $\\mathbf{s_1}\\times\\mathbf{s_2}=\\mathbf{0}$，两直线平行或重合，距离公式不适用，改用点到直线距离（见 §9.4）。",
      ],
      tips: [
      ],
    },
    ],
  },
  {
    id: "topic-10",
    number: 10,
    title: "线性代数",
    groups: [
    {
      id: "f-10-1",
      num: "10.1",
      title: "行列式",
      brief: "行列式性质、展开定理、三角行列式、范德蒙德行列式与分块行列式公式。",
      formulas: [
        "\\begin{aligned} &\\textbf{性质：}\\ |A^{T}|=|A|;\\quad |kA|=k^{n}|A|;\\quad |AB|=|A||B|;\\quad |A^{-1}|=\\frac{1}{|A|};\\quad |A^{*}|=|A|^{\\,n-1}\\\\[4pt] &\\textbf{展开定理：}\\ |A|=\\sum_{j=1}^{n}(-1)^{i+j}a_{ij}M_{ij} \\qquad \\textbf{上（下）三角行列式：}\\ |A|=\\prod_{i=1}^{n}a_{ii}\\\\[4pt] &\\textbf{范德蒙德：}\\ \\begin{vmatrix}1&1&\\cdots&1\\\\ x_1&x_2&\\cdots&x_n\\\\ \\vdots&&&\\vdots\\\\ x_1^{n-1}&x_2^{n-1}&\\cdots&x_n^{n-1}\\end{vmatrix} =\\prod_{1\\le i\\lt j\\le n}(x_j-x_i)\\\\[4pt] &\\textbf{分块：}\\ \\begin{vmatrix}A&O\\\\ C&B\\end{vmatrix}=\\begin{vmatrix}A&C\\\\ O&B\\end{vmatrix}=|A||B|;\\qquad \\begin{vmatrix}O&A\\\\ B&O\\end{vmatrix}=(-1)^{mn}|A||B| \\end{aligned}",
      ],
      notes: [
      ],
      tips: [
        "初等变换影响：交换两行变号；某行乘 k 行列式乘 k；某行倍加到另一行不变——化三角法求行列式的依据。",
      ],
    },
    {
      id: "f-10-2",
      num: "10.2",
      title: "矩阵运算与逆矩阵",
      brief: "矩阵运算律、伴随矩阵、二阶快求逆、初等变换求逆与秩的相关公式。",
      formulas: [
        "\\begin{aligned} &\\textbf{注意：}\\ \\text{矩阵乘法一般不可交换};\\quad (AB)^{T}=B^{T}A^{T};\\quad (AB)^{-1}=B^{-1}A^{-1};\\quad (A^{T})^{-1}=(A^{-1})^{T}\\\\[4pt] &\\textbf{伴随矩阵：}\\ AA^{*}=A^{*}A=|A|E;\\quad A^{*}=|A|A^{-1};\\quad (A^{*})^{-1}=\\frac{A}{|A|};\\quad (A^{*})^{*}=|A|^{n-2}A\\\\[4pt] &\\textbf{二阶快求逆：}\\ \\begin{bmatrix}a&b\\\\ c&d\\end{bmatrix}^{-1}=\\frac{1}{ad-bc}\\begin{bmatrix}d&-b\\\\ -c&a\\end{bmatrix} \\qquad \\textbf{求逆法：}\\ [A\\,|\\,E]\\xrightarrow{\\text{初等行变换}}[E\\,|\\,A^{-1}] \\end{aligned}",
        "\\textbf{秩公式：}\\ r(A^{T})=r(A);\\quad r(AB)\\le\\min\\{r(A),r(B)\\};\\quad AB=O\\Rightarrow r(A)+r(B)\\le n;\\quad r(A+B)\\le r(A)+r(B)",
      ],
      notes: [
      ],
      tips: [
      ],
    },
    {
      id: "f-10-3",
      num: "10.3",
      title: "线性方程组解的判别",
      brief: "齐次 / 非齐次方程组解的判别表、基础解系与通解结构，以及克拉默法则。",
      formulas: [
        "\\begin{array}{|c|c|c|} \\hline & \\textbf{齐次 } A\\mathbf{x}=\\mathbf{0} & \\textbf{非齐次 } A\\mathbf{x}=\\mathbf{b}\\\\ \\hline \\text{唯一解} & r(A)=n\\ (\\text{仅零解}) & r(A)=r(A\\,|\\,\\mathbf{b})=n\\\\ \\hline \\text{无穷多解} & r(A)\\lt n & r(A)=r(A\\,|\\,\\mathbf{b})\\lt n\\\\ \\hline \\text{无解} & \\text{不存在} & r(A)\\lt r(A\\,|\\,\\mathbf{b})\\\\ \\hline \\end{array}",
        "\\textbf{基础解系含 } n-r(A) \\text{ 个向量};\\quad \\textbf{通解 } \\mathbf{x}=k_1\\xi_1+\\cdots+k_{n-r}\\xi_{n-r} \\ (+\\ \\eta^{*} \\text{ 非齐次特解})",
      ],
      notes: [
      ],
      tips: [
        "克拉默法则：$x_i=\\dfrac{D_i}{D}$（D 为系数行列式，D_i 为换第 i 列后的行列式），仅适用于方阵且 D≠0。",
      ],
    },
    {
      id: "f-10-4",
      num: "10.4",
      title: "向量组与正交化",
      brief: "线性相关判定、施密特正交化与单位化、正交矩阵的性质。",
      formulas: [
        "\\begin{aligned} &\\textbf{线性相关} \\Leftrightarrow \\text{向量组秩} \\lt \\text{向量个数} \\Leftrightarrow \\text{对应齐次方程组有非零解}\\\\ &\\textbf{施密特正交化：}\\ \\mathbf\\beta_k=\\mathbf\\alpha_k-\\sum_{i=1}^{k-1}\\frac{(\\mathbf\\alpha_k,\\mathbf\\beta_i)}{(\\mathbf\\beta_i,\\mathbf\\beta_i)}\\mathbf\\beta_i, \\qquad \\textbf{单位化：}\\ \\mathbf{e}=\\frac{\\mathbf\\beta}{|\\mathbf\\beta|}\\\\[4pt] &\\textbf{正交矩阵：}\\ A^{T}A=E \\Leftrightarrow \\text{列（行）向量组为标准正交组};\\quad |A|=\\pm1 \\end{aligned}",
      ],
      notes: [
      ],
      tips: [
      ],
    },
    {
      id: "f-10-5",
      num: "10.5",
      title: "特征值与相似对角化",
      brief: "特征方程、迹与行列式验算、推导特征值、可对角化条件与实对称矩阵性质。",
      formulas: [
        "\\begin{aligned} &\\textbf{定义：}\\ A\\mathbf\\xi=\\lambda\\mathbf\\xi\\ (\\mathbf\\xi\\ne\\mathbf{0});\\qquad \\textbf{特征方程：}\\ |\\lambda E-A|=0\\\\[4pt] &\\textbf{两大验算：}\\ \\sum_{i}\\lambda_i=\\mathrm{tr}(A);\\qquad \\prod_{i}\\lambda_i=|A|\\\\[4pt] &\\textbf{推导特征值：}\\ A^{k}\\to\\lambda^{k};\\quad A^{-1}\\to\\frac{1}{\\lambda};\\quad A^{*}\\to\\frac{|A|}{\\lambda}\\ (\\lambda\\neq 0);\\quad f(A)\\to f(\\lambda);\\quad P^{-1}AP\\to \\text{特征值不变}\\\\[4pt] &\\textbf{可对角化} \\Leftrightarrow \\text{n 个线性无关特征向量} \\Leftrightarrow \\text{每个 } k_i\\text{ 重根有 } k_i \\text{ 个无关特征向量}\\\\[4pt] &\\textbf{实对称矩阵：} \\text{必可正交对角化；不同特征值的特征向量自动正交} \\end{aligned}",
        "A=P\\Lambda P^{-1}\\ \\Rightarrow\\ A^{n}=P\\Lambda^{n}P^{-1};\\qquad |A|=\\lambda_1\\lambda_2\\cdots\\lambda_n",
      ],
      notes: [
      ],
      tips: [
      ],
    },
    {
      id: "f-10-6",
      num: "10.6",
      title: "二次型与正定判别",
      brief: "二次型矩阵表示、正交变换法六步、惯性定理与正定的等价判别条件。",
      formulas: [
        "\\begin{aligned} &\\textbf{矩阵表示：}\\ f=\\mathbf{x}^{T}A\\mathbf{x},\\quad A \\textbf{ 必须对称} \\ \\left(\\text{非对称先取 } \\tfrac{A+A^{T}}{2}\\right)\\\\[4pt] &\\textbf{正交变换法六步：}\\ \\text{写对称矩阵} \\to \\text{求特征值} \\to \\text{求特征向量} \\to \\text{重根施密特正交化} \\to \\text{单位化} \\to \\text{写出 } Q,\\ f=\\sum\\lambda_i y_i^2\\\\[4pt] &\\textbf{惯性定理：} \\text{正、负惯性指数（正/负平方项个数）是规范形不变量}\\\\[4pt] &\\textbf{正定} \\Leftrightarrow \\text{特征值全为正} \\Leftrightarrow \\text{顺序主子式全} \\gt 0 \\Leftrightarrow \\text{正惯性指数} = n \\Leftrightarrow A=R^{T}R\\ (\\text{$R$ 列满秩，方阵时可逆})\\\\[4pt] &\\textbf{必要条件：} a_{ii}\\gt 0,\\ |A|\\gt 0\\ (\\text{可用于快速排除}) \\end{aligned}",
      ],
      notes: [
      ],
      tips: [
        "考场流程：化二次型先验算 $\\sum\\lambda_i=\\mathrm{tr}(A)$、$\\prod\\lambda_i=|A|$；Q 的列向量顺序必须与标准形中特征值顺序一一对应——这是最常见的失分点。",
      ],
    },
    ],
  },
]

export const FORMULA_GROUPS: FormulaGroup[] = FORMULA_TOPICS.flatMap((t) => t.groups)

export const FORMULA_STATS = {
  topics: FORMULA_TOPICS.length,
  groups: FORMULA_GROUPS.length,
  formulas: FORMULA_GROUPS.reduce((n, g) => n + g.formulas.length, 0),
}
