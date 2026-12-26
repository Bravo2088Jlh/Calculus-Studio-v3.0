import type { SectionEnhancementMap } from '../types'

export const tjCh9: SectionEnhancementMap = {
  "tj-9-1": {
    cards: [
      {
        id: "tc-tj-9-1-x1",
        sectionId: "tj-9-1",
        kind: "definition",
        title: "平面点集：邻域、聚点与区域",
        brief: "内点、聚点、开区域、有界闭区域是描述多元极限与连续的语言；极限只要求该点是聚点。",
        body: [
          "以 $P_0$ 为心、$\\delta$ 为半径的开圆盘称为 $P_0$ 的 $\\delta$ 邻域，去掉圆心后称去心邻域。若 $P_0$ 的某个邻域整个含于 $E$，则 $P_0$ 是 $E$ 的内点；若 $P_0$ 的任一去心邻域都含有 $E$ 中的点，则 $P_0$ 是 $E$ 的聚点。",
          "全由内点组成的集合是开集；连通的开集称为开区域（简称区域），区域连同其边界称为闭区域；既能被某个圆盘包含又是闭区域的，称为有界闭区域。",
          "要点：聚点可以属于 $E$ 也可以不属于 $E$，因此二重极限只要求 $(x_0,y_0)$ 是定义域的聚点，函数在该点处可以没有定义，这与一元极限完全一致。"
        ],
        tips: [
          "边界点也可以是聚点，不要把聚点等同于内点。",
          "有界闭区域是多元整体性质（最值、一致连续）的必要前提，不能省略。"
        ],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-1-x2",
        sectionId: "tj-9-1",
        kind: "theorem",
        title: "重极限的性质与累次极限的区别",
        brief: "重极限有唯一性、局部有界性与保号性；两个累次极限相等也不能保证重极限存在。",
        body: [
          "若 $\\lim_{(x,y)\\to(x_0,y_0)}f(x,y)=A$ 存在，则 $A$ 唯一，$f$ 在 $P_0$ 的某去心邻域内有界，且当 $A>0$ 时该邻域内 $f>0$；四则运算法则与一元情形相同。",
          "累次极限 $\\lim_{x\\to x_0}\\lim_{y\\to y_0}f$ 与 $\\lim_{y\\to y_0}\\lim_{x\\to x_0}f$ 是两次一元极限，与重极限不是一回事：重极限存在能推出两累次极限存在且等于它，反之不成立。",
          "例如 $f=\\frac{x^2-y^2}{x^2+y^2}$ 在原点，两种次序分别得 $1$ 与 $-1$，据此即可断定重极限不存在；即使两累次极限相等，仍须用夹逼或路径法另行验证。"
        ],
        formulas: [
          "\\lim_{x\\to0}\\lim_{y\\to0}\\frac{x^2-y^2}{x^2+y^2}=1,\\qquad \\lim_{y\\to0}\\lim_{x\\to0}\\frac{x^2-y^2}{x^2+y^2}=-1"
        ],
        tips: [
          "累次极限存在且相等推不出重极限存在；重极限存在则两个累次极限必存在且相等。"
        ],
        tags: ["difficult"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-1-x3",
        sectionId: "tj-9-1",
        kind: "method",
        title: "二重极限的计算：夹逼与极坐标",
        brief: "极坐标化为一元估计，或用 $|xy|\\le\\frac{x^2+y^2}{2}$ 等不等式把式子放大成只含 $\\rho$ 的量。",
        body: [
          "极坐标法：令 $x=\\rho\\cos\\theta$，$y=\\rho\\sin\\theta$。若化得的表达式能被只含 $\\rho$ 的量一致控制且该量趋于 $0$，则极限为 $0$；只对固定 $\\theta$ 求极限不算数。",
          "夹逼法：常用 $|xy|\\le\\frac{x^2+y^2}{2}$、$|x|\\le\\rho$、$|\\sin t|\\le|t|$、$1-\\cos t\\le\\frac{t^2}{2}$，把待求式放大成 $\\rho$ 的函数，再用一元夹逼。",
          "等价无穷小仍然可用，但须整体代换：如 $t=x^2+y^2\\to0$ 时 $\\frac{1-\\cos(x^2+y^2)}{(x^2+y^2)^2}\\to\\frac12$，因为 $1-\\cos t\\sim\\frac{t^2}{2}$。"
        ],
        formulas: [
          "|xy|\\le\\frac{x^2+y^2}{2},\\qquad 1-\\cos t\\sim\\frac{t^2}{2}\\ (t\\to0)"
        ],
        tips: [
          "极坐标代换后必须对 $\\theta$ 一致估计，否则只能说明沿各射线极限相同，不足以断定极限存在。"
        ],
        tags: ["core"],
        exampleIds: ["te-tj-9-1-x1"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-1-x4",
        sectionId: "tj-9-1",
        kind: "theorem",
        title: "有界闭区域上连续函数的整体性质",
        brief: "在有界闭区域上连续的函数必有界、取到最大最小值；连通时有介值性，且必一致连续。",
        body: [
          "最值定理：若 $f$ 在有界闭区域 $D$ 上连续，则 $f$ 在 $D$ 上必取到最大值 $M$ 与最小值 $m$；有界性定理是它的直接推论。",
          "介值定理：若 $f$ 在连通闭区域 $D$ 上连续，$m\\le\\mu\\le M$，则存在 $P\\in D$ 使 $f(P)=\\mu$。特别地，若 $f(P_1)f(P_2)<0$，则 $D$ 内必有零点。",
          "一致连续性定理：有界闭区域上的连续函数必一致连续。三条结论形式与闭区间上一元函数相同，但 \"有界\" 与 \"闭\" 缺一不可。"
        ],
        tips: [
          "去掉有界或闭的条件结论会失效，如 $f=\\frac{1}{x^2+y^2}$ 在开圆盘 $0<x^2+y^2<1$ 上连续却无界。"
        ],
        tags: ["core"],
        source: "同济第七版·内容补强"
      }
    ],
    examples: [
      {
        id: "te-tj-9-1-x1",
        sectionId: "tj-9-1",
        label: "例 2",
        problem: "计算 $\\lim_{(x,y)\\to(0,0)}\\dfrac{\\sqrt{1+x^2+y^2}-1}{x^2+y^2}$。",
        approach: [
          "先观察结构：分子是 $\\sqrt{1+t}-1$ 型，其中 $t=x^2+y^2\\to0$。",
          "根式优先有理化，或直接用等价无穷小 $(1+t)^{1/2}-1\\sim\\frac{t}{2}$。",
          "化简后得到只依赖 $t$ 的表达式，再取一元极限。"
        ],
        solution: [
          "记 $t=x^2+y^2$，则当 $(x,y)\\to(0,0)$ 时 $t\\to0^+$，原式化为 $\\lim_{t\\to0}\\dfrac{\\sqrt{1+t}-1}{t}$。",
          "分子有理化：$\\dfrac{\\sqrt{1+t}-1}{t}=\\dfrac{(\\sqrt{1+t}-1)(\\sqrt{1+t}+1)}{t(\\sqrt{1+t}+1)}=\\dfrac{t}{t(\\sqrt{1+t}+1)}=\\dfrac{1}{\\sqrt{1+t}+1}$。",
          "当 $t\\to0$ 时 $\\sqrt{1+t}\\to1$，故极限为 $\\dfrac{1}{1+1}=\\dfrac12$。",
          "也可用等价无穷小：$(1+t)^{1/2}-1\\sim\\frac{t}{2}$，故原式 $\\sim\\frac{t}{2t}=\\frac12$，结论一致。",
          "由于结果只通过 $t=x^2+y^2$ 依赖点，与趋近路径无关，故二重极限存在且为 $\\frac12$。"
        ],
        answer: "$\\dfrac12$。",
        keyMethod: "根式有理化与等价无穷小；把二元问题化为只含 $t=x^2+y^2$ 的一元极限。",
        commonError: "直接对分子分母同除以 $t$ 而分母被算成 $1$；或忘记 $t$ 是从正侧趋于 $0$，在开方时丢掉 $\\sqrt{1+t}>0$ 的符号。",
        knowledgePoints: ["二重极限的计算：夹逼与极坐标"],
        source: "同济第七版·内容补强"
      },
      {
        id: "te-tj-9-1-x2",
        sectionId: "tj-9-1",
        label: "例 3",
        problem: "讨论 $f(x,y)=\\dfrac{x^2y}{x^4+y^2}$（$(x,y)\\neq(0,0)$）在 $(0,0)$ 处的二重极限是否存在，并说明：若只沿过原点的直线趋近会得到什么结论。",
        approach: [
          "先用过原点的直线族 $y=kx$ 试探，看是否都给出同一值。",
          "直线族一致时不能收兵，改用弯曲路径（如抛物线 $y=kx^2$）继续检验。",
          "找到两条给出不同极限的路径，即可断定极限不存在。"
        ],
        solution: [
          "沿直线 $y=kx$（$k\\neq0$）：$f(x,kx)=\\dfrac{kx^3}{x^4+k^2x^2}=\\dfrac{kx}{x^2+k^2}\\to0$（$x\\to0$）。",
          "沿坐标轴：$f(x,0)=0$，$f(0,y)=0$。故沿一切过原点的直线，极限都是 $0$。",
          "改沿抛物线 $y=kx^2$（$k\\neq0$）：$f(x,kx^2)=\\dfrac{kx^4}{x^4+k^2x^4}=\\dfrac{k}{1+k^2}$，与 $x$ 无关。",
          "取 $k=1$ 得 $\\frac12$，取 $k=-1$ 得 $-\\frac12$，两条路径的极限不相等。",
          "故 $\\lim_{(x,y)\\to(0,0)}\\dfrac{x^2y}{x^4+y^2}$ 不存在。",
          "结论：沿任意直线趋近得到同一值只是极限存在的必要迹象，不是充分条件；直线只是一部分路径，必须再试弯曲路径。"
        ],
        answer: "极限不存在；沿所有直线极限均为 $0$，但沿 $y=kx^2$ 得 $\\frac{k}{1+k^2}$，与 $k$ 有关。",
        keyMethod: "路径法否定二重极限：先用直线族探路，再用抛物线族给出反例。",
        commonError: "看到 $y=kx$ 时结果与 $k$ 无关就断言极限为 $0$；实际上 $y=kx$ 上 $f\\to0$ 是因为分子含 $x^3$，并不能控制全部方向。",
        knowledgePoints: ["二重极限的计算：夹逼与极坐标", "重极限的性质与累次极限的区别"],
        source: "同济第七版·内容补强"
      }
    ]
  },
  "tj-9-2": {
    cards: [
      {
        id: "tc-tj-9-2-x1",
        sectionId: "tj-9-2",
        kind: "method",
        title: "偏导数的计算：先代后求与分段点用定义",
        brief: "求某点偏导可先代入另一变量化成一元函数再求导；分段函数在分界点必须回到定义。",
        body: [
          "先代后求：$f_x(x_0,y_0)=\\left.\\dfrac{d}{dx}f(x,y_0)\\right|_{x=x_0}$。先令 $y=y_0$ 得一函数，再求导并代 $x=x_0$，通常比先求 $f_x(x,y)$ 再代点更快。",
          "分段函数、含绝对值或 $\\sqrt{x^2+y^2}$ 的式子在分界点（常为原点）处，$f_x$ 的表达式往往无意义，必须用定义 $f_x(x_0,y_0)=\\lim_{\\Delta x\\to0}\\dfrac{f(x_0+\\Delta x,y_0)-f(x_0,y_0)}{\\Delta x}$。",
          "常用观察：若 $f(x,y_0)$ 恒等于常数，则 $f_x(x_0,y_0)=0$。许多分界点处的偏导正是由此迅速得到的。"
        ],
        tips: [
          "不能把 $f_x(x,y)$ 的表达式直接代 $x=y=0$（常无定义），分界点一律用定义。"
        ],
        tags: ["core"],
        exampleIds: ["te-tj-9-2-x1"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-2-x2",
        sectionId: "tj-9-2",
        kind: "theorem",
        title: "偏导存在与连续无关",
        brief: "偏导只反映沿两条坐标方向的变化；偏导存在既推不出连续，也推不出可微。",
        body: [
          "反例：$f(x,y)=\\dfrac{xy}{x^2+y^2}$（原点处补 $0$）。由定义算得 $f_x(0,0)=f_y(0,0)=0$，但沿 $y=x$ 有 $f\\to\\frac12$，故 $f$ 在原点不连续。",
          "原因：$f_x(x_0,y_0)$ 只用到 $f$ 在直线 $y=y_0$ 上的值，$f_y$ 只用到 $x=x_0$ 上的值，两条线上的信息不足以控制整个邻域的行为。",
          "几何意义：$f_x(x_0,y_0)$ 是曲面被平面 $y=y_0$ 截得的曲线在该点的切线斜率（沿 $x$ 方向的变化率），$f_y$ 同理，二者合起来并不决定曲面是否光滑。"
        ],
        formulas: [
          "f_x(0,0)=\\lim_{\\Delta x\\to0}\\frac{f(\\Delta x,0)-f(0,0)}{\\Delta x}=0"
        ],
        tips: [
          "一元中可导蕴涵连续，多元中偏导存在既不含连续也不含可微，这是本章反复出现的陷阱。"
        ],
        tags: ["difficult"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-2-x3",
        sectionId: "tj-9-2",
        kind: "formula",
        title: "高阶偏导的记号与求导次序",
        brief: "$f_{xy}$ 与 $\\frac{\\partial^2 z}{\\partial x\\partial y}$ 都表示先对 $x$ 后对 $y$；分母自右向左读。",
        body: [
          "约定 $f_{xy}=(f_x)_y$，即先对 $x$ 求偏导、再对 $y$ 求；而 $\\dfrac{\\partial^2 z}{\\partial x\\partial y}=\\dfrac{\\partial}{\\partial y}\\left(\\dfrac{\\partial z}{\\partial x}\\right)$，分母从右往左读。两者一致，但与 $f_{yx}$ 的次序相反。",
          "二元函数共有 $f_{xx},f_{xy},f_{yx},f_{yy}$ 四个二阶偏导；当混合偏导连续时 $f_{xy}=f_{yx}$，独立个数降为三个。",
          "实务上可挑选计算量小的次序：先对次数高、结构简单的变量求导，往往能减少重复整理；只要混合偏导连续，交换次序不影响结果。"
        ],
        formulas: [
          "f_{xy}=(f_x)_y=\\frac{\\partial^2 z}{\\partial x\\partial y},\\qquad f_{yx}=(f_y)_x=\\frac{\\partial^2 z}{\\partial y\\partial x}"
        ],
        tips: [
          "$f_{xy}$ 与 $f_{yx}$ 次序相反；写 $\\frac{\\partial^2 z}{\\partial x\\partial y}$ 时务必自右向左读。"
        ],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-2-x4",
        sectionId: "tj-9-2",
        kind: "corollary",
        title: "混合偏导相等的条件不可省",
        brief: "只有混合偏导连续才有 $f_{xy}=f_{yx}$；仅二阶偏导存在时不成立，存在皮亚诺反例。",
        body: [
          "定理：若 $f_{xy}$ 与 $f_{yx}$ 在区域 $D$ 内连续，则在 $D$ 内 $f_{xy}=f_{yx}$。条件要求的是混合偏导连续，而不是仅仅二阶偏导存在。",
          "反例（皮亚诺）：$f(x,y)=xy\\dfrac{x^2-y^2}{x^2+y^2}$（原点补 $0$），按定义算得 $f_{xy}(0,0)=-1$、$f_{yx}(0,0)=1$，二者不等，原因正是 $f_{xy}$ 在原点不连续。",
          "实用推论：由初等函数经四则与复合得到的函数，在其定义区域内混合偏导连续，可以放心交换次序；对分段函数在分界点则必须先验证连续性。"
        ],
        formulas: [
          "f(x,y)=xy\\frac{x^2-y^2}{x^2+y^2}\\ \\Rightarrow\\ f_{xy}(0,0)=-1,\\quad f_{yx}(0,0)=1"
        ],
        tips: [
          "二阶偏导存在推不出 $f_{xy}=f_{yx}$；出现分段函数时要特别警惕。"
        ],
        tags: ["difficult"],
        source: "同济第七版·内容补强"
      }
    ],
    examples: [
      {
        id: "te-tj-9-2-x1",
        sectionId: "tj-9-2",
        label: "例 2",
        problem: "设 $f(x,y)=(x^2+y^2)\\sin\\dfrac{1}{\\sqrt{x^2+y^2}}$（$(x,y)\\neq(0,0)$），$f(0,0)=0$。求 $f_x(0,0)$、$f_y(0,0)$，并讨论 $f_x$ 在原点处是否连续。",
        approach: [
          "分界点处的偏导只能用定义，先把 $y=0$ 代入再对 $x$ 求一元极限。",
          "在 $(x,y)\\neq(0,0)$ 处用乘积法则与链式法则求 $f_x$ 的表达式，记 $r=\\sqrt{x^2+y^2}$ 化简。",
          "判断 $f_x$ 的连续性要看二重极限 $\\lim_{(x,y)\\to(0,0)}f_x$ 是否存在，可沿特殊路径否定。"
        ],
        solution: [
          "由定义：$f_x(0,0)=\\lim_{h\\to0}\\dfrac{f(h,0)-f(0,0)}{h}=\\lim_{h\\to0}\\dfrac{h^2\\sin\\frac{1}{|h|}}{h}=\\lim_{h\\to0}h\\sin\\dfrac{1}{|h|}=0$（有界量乘无穷小）。",
          "同理 $f_y(0,0)=0$。",
          "当 $(x,y)\\neq(0,0)$ 时，记 $r=\\sqrt{x^2+y^2}$，则 $\\dfrac{\\partial}{\\partial x}\\left(r^2\\sin\\dfrac1r\\right)=2x\\sin\\dfrac1r+r^2\\cos\\dfrac1r\\cdot\\left(-\\dfrac{x}{r^3}\\right)$，即 $f_x=2x\\sin\\dfrac1r-\\dfrac{x}{r}\\cos\\dfrac1r$。",
          "沿 $y=0$、$x\\to0^+$ 考察：$f_x(x,0)=2x\\sin\\dfrac1x-\\cos\\dfrac1x$。",
          "其中 $2x\\sin\\frac1x\\to0$，而 $\\cos\\frac1x$ 在 $-1$ 与 $1$ 之间振荡没有极限，故 $f_x(x,0)$ 无极限。",
          "所以 $\\lim_{(x,y)\\to(0,0)}f_x(x,y)$ 不存在，$f_x$ 在原点不连续，尽管 $f_x(0,0)$ 本身存在。"
        ],
        answer: "$f_x(0,0)=f_y(0,0)=0$；$f_x$ 在原点不连续。",
        keyMethod: "分界点用定义求偏导；偏导的连续性归结为二重极限，用路径法否定。",
        commonError: "把 $f_x$ 表达式中振荡的 $\\cos\\frac1x$ 视为趋于零；或误用 $f_x$ 的表达式在 $(0,0)$ 处求值而得到无意义的结论。",
        knowledgePoints: ["偏导数的计算：先代后求与分段点用定义", "偏导存在与连续无关"],
        source: "同济第七版·内容补强"
      },
      {
        id: "te-tj-9-2-x2",
        sectionId: "tj-9-2",
        label: "例 3",
        problem: "设 $u=\\dfrac{1}{\\sqrt{x^2+y^2+z^2}}$，验证 $u_{xx}+u_{yy}+u_{zz}=0$（$x^2+y^2+z^2\\neq0$）。",
        approach: [
          "记 $r=\\sqrt{x^2+y^2+z^2}$，则 $u=r^{-1}$，把三个变量统一为 $r$ 处理。",
          "先用链式法则求 $u_x$，注意 $\\frac{\\partial r}{\\partial x}=\\frac{x}{r}$。",
          "对 $u_x=-xr^{-3}$ 再用乘积与链式法则求 $u_{xx}$，其余两个分量用对称性写出。"
        ],
        solution: [
          "记 $r=\\sqrt{x^2+y^2+z^2}>0$，$u=r^{-1}$，且 $\\dfrac{\\partial r}{\\partial x}=\\dfrac{x}{r}$。",
          "一阶偏导：$u_x=-r^{-2}\\cdot\\dfrac{\\partial r}{\\partial x}=-r^{-2}\\cdot\\dfrac{x}{r}=-\\dfrac{x}{r^3}$。",
          "二阶偏导：$u_{xx}=-\\dfrac{\\partial}{\\partial x}\\left(xr^{-3}\\right)=-r^{-3}-x\\cdot\\left(-3r^{-4}\\right)\\cdot\\dfrac{x}{r}=-\\dfrac{1}{r^3}+\\dfrac{3x^2}{r^5}$。",
          "由三个变量的对称性，直接写出 $u_{yy}=-\\dfrac{1}{r^3}+\\dfrac{3y^2}{r^5}$，$u_{zz}=-\\dfrac{1}{r^3}+\\dfrac{3z^2}{r^5}$。",
          "三式相加：$u_{xx}+u_{yy}+u_{zz}=-\\dfrac{3}{r^3}+\\dfrac{3(x^2+y^2+z^2)}{r^5}=-\\dfrac{3}{r^3}+\\dfrac{3r^2}{r^5}$。",
          "因 $r^2=x^2+y^2+z^2$，末式 $=-\\dfrac{3}{r^3}+\\dfrac{3}{r^3}=0$，故原式成立。"
        ],
        answer: "$u_{xx}+u_{yy}+u_{zz}=-\\dfrac{3}{r^3}+\\dfrac{3r^2}{r^5}=0$，验证成立。",
        keyMethod: "以 $r$ 为中间变量用链式法则；利用变量对称性只算一个分量。",
        commonError: "求 $u_{xx}$ 时把 $-xr^{-3}$ 中的 $x$ 当常数而漏掉第二个 $f^{\\prime}$ 项；或漏乘 $\\frac{\\partial r}{\\partial x}$。",
        knowledgePoints: ["偏导数的计算：先代后求与分段点用定义", "高阶偏导的记号与求导次序"],
        source: "同济第七版·内容补强"
      }
    ]
  },
  "tj-9-3": {
    cards: [
      {
        id: "tc-tj-9-3-x1",
        sectionId: "tj-9-3",
        kind: "definition",
        title: "全微分的定义与切平面逼近",
        brief: "可微指增量等于线性主部加 $o(\\rho)$；几何上就是用切平面（线性函数）代替曲面。",
        body: [
          "若 $\\Delta z=f(x_0+\\Delta x,y_0+\\Delta y)-f(x_0,y_0)$ 可写成 $A\\Delta x+B\\Delta y+o(\\rho)$，其中 $\\rho=\\sqrt{\\Delta x^2+\\Delta y^2}$，则称 $f$ 在该点可微，$dz=A\\Delta x+B\\Delta y$；此时必有 $A=f_x$、$B=f_y$。",
          "\"以平代曲\"：切平面 $z-z_0=f_x\\Delta x+f_y\\Delta y$ 是曲面在该点的最佳线性逼近。余项必须以两点间距离 $\\rho$ 为尺度，写成 $o(\\Delta x)+o(\\Delta y)$ 或 $o(|\\Delta x|)$ 都不能表达可微。",
          "近似公式 $f(x_0+\\Delta x,y_0+\\Delta y)\\approx f(x_0,y_0)+f_x\\Delta x+f_y\\Delta y$，当 $|\\Delta x|,|\\Delta y|$ 很小时误差是 $\\rho$ 的高阶无穷小。"
        ],
        formulas: [
          "\\Delta z=f_x\\Delta x+f_y\\Delta y+o(\\rho),\\qquad \\rho=\\sqrt{\\Delta x^2+\\Delta y^2}"
        ],
        tips: [
          "余项必须是 $o(\\rho)$，即比两点距离更高阶，而不是比单个增量更高阶。"
        ],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-3-x2",
        sectionId: "tj-9-3",
        kind: "theorem",
        title: "可微的充分条件与偏导连续并非必要",
        brief: "偏导连续是可微的充分条件而非必要条件，存在可微但偏导在该点不连续的函数。",
        body: [
          "充分条件：若 $f_x,f_y$ 在点 $P_0$ 的某邻域内存在且在 $P_0$ 处连续，则 $f$ 在 $P_0$ 可微。证明思路是把 $\\Delta z$ 拆成沿 $x$、沿 $y$ 的两段一元增量，各用拉格朗日中值定理。",
          "该条件不是必要的：$f(x,y)=(x^2+y^2)\\sin\\dfrac{1}{x^2+y^2}$（原点补 $0$）在原点可微，因为 $|\\Delta z|\\le\\rho^2=o(\\rho)$，$dz=0$。",
          "但它的偏导 $f_x=2x\\sin\\dfrac{1}{x^2+y^2}-\\dfrac{2x}{x^2+y^2}\\cos\\dfrac{1}{x^2+y^2}$ 在原点没有极限，即在原点不连续。"
        ],
        formulas: [
          "f_x=2x\\sin\\frac{1}{x^2+y^2}-\\frac{2x}{x^2+y^2}\\cos\\frac{1}{x^2+y^2}"
        ],
        tips: [
          "\"可微必偏导连续\"是错误命题；正确链条只有 偏导连续 $\\Rightarrow$ 可微 $\\Rightarrow$ 连续且偏导存在。"
        ],
        tags: ["difficult"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-3-x3",
        sectionId: "tj-9-3",
        kind: "method",
        title: "判定可微的三步法",
        brief: "求出偏导后检验 $\\dfrac{\\Delta z-f_x\\Delta x-f_y\\Delta y}{\\rho}\\to0$；不趋于零即不可微。",
        body: [
          "第一步：求 $f_x(P_0)$、$f_y(P_0)$，分界点用定义。只要有一个偏导不存在，立即不可微。",
          "第二步：写出 $\\Delta z-f_x\\Delta x-f_y\\Delta y$ 并除以 $\\rho$，考察 $(\\Delta x,\\Delta y)\\to(0,0)$ 的极限。极限为 $0$ 则可微；找一条路径使比值不趋于 $0$ 即可否定。",
          "第三步：常用估计 $|hk|\\le\\frac{h^2+k^2}{2}=\\frac{\\rho^2}{2}$ 把分子压成 $\\rho$ 的高阶项。如 $f=\\frac{xy}{x^2+y^2}$ 在原点两个偏导均为 $0$，但沿 $h=k$ 比值等于 $\\frac12$，故不可微。"
        ],
        formulas: [
          "\\lim_{\\rho\\to0}\\frac{\\Delta z-f_x\\Delta x-f_y\\Delta y}{\\rho}=0\\iff f\\ \\text{在}\\ P_0\\ \\text{可微}"
        ],
        tips: [
          "偏导能算出来不等于可微，这一步检验不能跳过；$h=k$ 与 $h=-k$ 是最常用的两条否定路径。"
        ],
        tags: ["core"],
        exampleIds: ["te-tj-9-3-x2"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-3-x4",
        sectionId: "tj-9-3",
        kind: "formula",
        title: "全微分在近似计算与误差估计中的应用",
        brief: "用 $dz$ 代替 $\\Delta z$ 作近似；误差限取各偏导绝对值与自变量误差限乘积之和。",
        body: [
          "近似计算：$f(x_0+\\Delta x,y_0+\\Delta y)\\approx f(x_0,y_0)+f_x\\Delta x+f_y\\Delta y$。选点时要求 $f$ 及其偏导在 $(x_0,y_0)$ 处易算，而 $|\\Delta x|,|\\Delta y|$ 很小。",
          "误差估计：若 $x,y$ 的绝对误差限分别为 $\\delta_x,\\delta_y$，则 $z=f(x,y)$ 的绝对误差限 $\\delta_z\\le|f_x|\\delta_x+|f_y|\\delta_y$，相对误差限为 $\\delta_z/|z|$。这里按最坏情形相加，不能相互抵消。",
          "特例：$z=xy$ 时 $dz=y\\,dx+x\\,dy$，两边除以 $xy$ 得 $\\frac{dz}{z}=\\frac{dx}{x}+\\frac{dy}{y}$，故乘积的相对误差限约为两因子相对误差限之和。"
        ],
        formulas: [
          "\\delta_z\\le|f_x|\\delta_x+|f_y|\\delta_y"
        ],
        tips: [
          "误差限要用绝对值相加（最坏情形）；符号相反的误差不会自动抵消。"
        ],
        exampleIds: ["te-tj-9-3-x1"],
        source: "同济第七版·内容补强"
      }
    ],
    examples: [
      {
        id: "te-tj-9-3-x1",
        sectionId: "tj-9-3",
        label: "例 2",
        problem: "求 $z=\\arctan\\dfrac{y}{x}$ 在点 $(1,1)$ 处的全微分，并用它近似计算 $\\arctan\\dfrac{1.02}{0.98}$。",
        approach: [
          "先求两个偏导在 $(1,1)$ 处的值，写出 $dz=z_x\\,dx+z_y\\,dy$。",
          "把 $\\frac{1.02}{0.98}$ 看作 $\\frac{y_0+\\Delta y}{x_0+\\Delta x}$，取 $(x_0,y_0)=(1,1)$，于是 $\\Delta x=-0.02$，$\\Delta y=0.02$。",
          "用 $\\Delta z\\approx dz$ 在 $z(1,1)=\\frac{\\pi}{4}$ 上作修正。"
        ],
        solution: [
          "由链式法则：$z_x=\\dfrac{1}{1+(y/x)^2}\\cdot\\left(-\\dfrac{y}{x^2}\\right)=-\\dfrac{y}{x^2+y^2}$，$z_y=\\dfrac{1}{1+(y/x)^2}\\cdot\\dfrac1x=\\dfrac{x}{x^2+y^2}$。",
          "在 $(1,1)$ 处 $z_x=-\\dfrac12$，$z_y=\\dfrac12$，故 $dz=-\\dfrac12dx+\\dfrac12dy$。",
          "取 $x_0=1,y_0=1$，$\\Delta x=0.98-1=-0.02$，$\\Delta y=1.02-1=0.02$，且 $z(1,1)=\\arctan1=\\dfrac{\\pi}{4}$。",
          "由 $\\Delta z\\approx dz=-\\dfrac12\\Delta x+\\dfrac12\\Delta y$ 得 $\\Delta z\\approx-\\dfrac12(-0.02)+\\dfrac12(0.02)=0.01+0.01=0.02$。",
          "于是 $\\arctan\\dfrac{1.02}{0.98}\\approx\\dfrac{\\pi}{4}+0.02\\approx0.7854+0.02=0.8054$。",
          "校验：$\\dfrac{1.02}{0.98}\\approx1.0408$，$\\arctan1.0408\\approx0.8054$，与近似值一致。"
        ],
        answer: "$dz=\\dfrac12(dy-dx)$；$\\arctan\\dfrac{1.02}{0.98}\\approx0.8054$。",
        keyMethod: "全微分作线性近似：$f\\approx f_0+f_x\\Delta x+f_y\\Delta y$，关键是正确读写 $\\Delta x,\\Delta y$ 的符号。",
        commonError: "把分母 $0.98$ 对应的增量写成 $+0.02$，导致修正项符号反号；或忘记 $\\arctan1=\\frac{\\pi}{4}$ 这一基点值。",
        knowledgePoints: ["全微分在近似计算与误差估计中的应用", "全微分的定义与切平面逼近"],
        source: "同济第七版·内容补强"
      },
      {
        id: "te-tj-9-3-x2",
        sectionId: "tj-9-3",
        label: "例 3",
        problem: "设 $f(x,y)=(x^2+y^2)\\ln(x^2+y^2)$（$(x,y)\\neq(0,0)$），$f(0,0)=0$。讨论 $f$ 在原点处的连续性与可微性。",
        approach: [
          "记 $r=\\sqrt{x^2+y^2}$，把函数化为只含 $r$ 的形式，先看 $r\\to0^+$ 时的极限。",
          "用定义求 $f_x(0,0)$、$f_y(0,0)$。",
          "按三步法检验 $\\dfrac{\\Delta z-f_x\\Delta x-f_y\\Delta y}{\\rho}$ 的极限。"
        ],
        solution: [
          "记 $r=\\sqrt{x^2+y^2}$，则 $f=r^2\\ln r^2=2r^2\\ln r$。",
          "由 $\\lim_{r\\to0^+}r\\ln r=0$ 得 $f\\to0=f(0,0)$，故 $f$ 在原点连续。",
          "由定义：$f_x(0,0)=\\lim_{h\\to0}\\dfrac{h^2\\ln h^2}{h}=\\lim_{h\\to0}h\\ln h^2=0$，同理 $f_y(0,0)=0$。",
          "检验可微性：$\\dfrac{f(h,k)-0-0}{\\rho}=\\dfrac{\\rho^2\\ln\\rho^2}{\\rho}=\\rho\\ln\\rho^2\\to0$（$\\rho\\to0^+$）。",
          "故 $\\Delta z-0=o(\\rho)$，$f$ 在原点可微，且 $df=0$。",
          "补充：$f_x=2x\\ln(x^2+y^2)+2x\\to0$，偏导在原点连续，与充分条件相符。"
        ],
        answer: "$f$ 在原点连续且可微，$df=0$。",
        keyMethod: "用 $\\lim_{r\\to0}r\\ln r=0$ 控制余项，按定义验证 $\\Delta z=o(\\rho)$。",
        commonError: "看到 $\\ln(x^2+y^2)\\to-\\infty$ 就判定不可微；对数被 $\\rho^2$ 压制后余项仍是 $\\rho$ 的高阶无穷小。",
        knowledgePoints: ["判定可微的三步法", "可微的充分条件与偏导连续并非必要"],
        source: "同济第七版·内容补强"
      }
    ]
  },
  "tj-9-4": {
    cards: [
      {
        id: "tc-tj-9-4-x1",
        sectionId: "tj-9-4",
        kind: "theorem",
        title: "复合结构的分类与全导数",
        brief: "中间变量都是一元函数时用全导数；既有直接变量又有中间变量时，两路贡献必须相加。",
        body: [
          "三种结构：其一 $z=f(u,v)$，$u=u(t),v=v(t)$，则 $\\dfrac{dz}{dt}=f_u\\dfrac{du}{dt}+f_v\\dfrac{dv}{dt}$，称为全导数；其二 $u,v$ 是 $x,y$ 的函数，按分叉图求偏导。",
          "其三是混合结构：$z=f(x,y,u)$，$u=u(x,y)$，此时 $\\dfrac{\\partial z}{\\partial x}=f_x+f_u\\dfrac{\\partial u}{\\partial x}$。第一项是 $x$ 直接出现在 $f$ 中产生的（直接项），第二项是经 $u$ 传递的（间接项）。",
          "记法上要区分 $\\dfrac{dz}{dx}$ 与 $\\dfrac{\\partial z}{\\partial x}$：前者用于 $z$ 最终只依赖一个自变量的情形，如 $z=f(x,y(x))$。"
        ],
        formulas: [
          "z=f(x,y,u),\\ u=u(x,y):\\qquad \\frac{\\partial z}{\\partial x}=f_x+f_u\\frac{\\partial u}{\\partial x}"
        ],
        tips: [
          "混合结构最容易漏掉直接项 $f_x$；只要 $x$ 既直接出现又经中间变量出现，就必须两项相加。"
        ],
        tags: ["core"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-4-x2",
        sectionId: "tj-9-4",
        kind: "formula",
        title: "二阶偏导的链式展开",
        brief: "$f_u,f_v$ 仍是 $u,v$ 的函数，对它们再求导必须重走链式，并注意 $u_x$ 还要求导。",
        body: [
          "设 $z=f(u,v)$，$u=u(x,y)$，$v=v(x,y)$，$f$ 具二阶连续偏导，则 $z_x=f_uu_x+f_vv_x$。",
          "再对 $x$ 求导：$z_{xx}=f_{uu}u_x^2+2f_{uv}u_xv_x+f_{vv}v_x^2+f_uu_{xx}+f_vv_{xx}$。前一组来自对 $f_u,f_v$ 的链式分解，后两项来自 $u_x,v_x$ 自身对 $x$ 的导数。",
          "对 $y$ 求导同理，混合项系数为 $u_xv_y+u_yv_x$；当二阶偏导连续时 $f_{uv}=f_{vu}$ 可合并。"
        ],
        formulas: [
          "z_{xx}=f_{uu}u_x^2+2f_{uv}u_xv_x+f_{vv}v_x^2+f_uu_{xx}+f_vv_{xx}"
        ],
        tips: [
          "漏掉 $f_uu_{xx}+f_vv_{xx}$ 是最常见错误；把 $f_u$ 求偏导时要写成 $f_{uu}u_x+f_{uv}v_x$，$u_x$ 不能提到前面。"
        ],
        tags: ["difficult"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-4-x3",
        sectionId: "tj-9-4",
        kind: "method",
        title: "抽象复合函数的规范写法",
        brief: "用 $f_1,f_2$ 或 $f_u,f_v$ 保留中间变量身份；求导按位置而不按变量名。",
        body: [
          "写 $f_u,f_v$ 时要保持 $u,v$ 的中间变量身份，不要把 $f_u$ 改写成 $x,y$ 的显式表达式，否则二阶求导时无法判断该对谁链式。",
          "当题目只给出抽象的 $f$，中间变量又是 $x+y$、$xy$ 这类式子时，用 $f_1,f_2$ 表示对第一、第二位置求偏导，可避免与自变量 $x,y$ 混淆。",
          "计算 $\\dfrac{\\partial}{\\partial x}f_u$：$f_u$ 仍是 $(u,v)$ 的函数，故等于 $f_{uu}u_x+f_{uv}v_x$，然后再代入具体的 $u_x,v_x$。"
        ],
        tips: [
          "把 $f_u$ 当常数是致命错误；它随 $(x,y)$ 变化，还要继续链式分解。"
        ],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-4-x4",
        sectionId: "tj-9-4",
        kind: "method",
        title: "全微分形式不变性求偏导",
        brief: "对 $z=f(u,v)$ 取全微分，$dz=f_u du+f_v dv$ 与中间变量身份无关，比较系数即得偏导。",
        body: [
          "一阶全微分形式不变性：无论 $u,v$ 是自变量还是中间变量，$dz=f_u\\,du+f_v\\,dv$ 恒成立。",
          "用法：把 $du,dv$ 展开成 $dx,dy$ 的组合并整理成 $dz=A\\,dx+B\\,dy$，则 $z_x=A$、$z_y=B$。对结构复杂或由方程给出的函数尤其省事。",
          "例：$z=f(xy,x^2-y^2)$，$dz=f_1(y\\,dx+x\\,dy)+f_2(2x\\,dx-2y\\,dy)$，故 $z_x=yf_1+2xf_2$，$z_y=xf_1-2yf_2$。"
        ],
        formulas: [
          "dz=f_u\\,du+f_v\\,dv\\ \\Longrightarrow\\ z_x=f_uu_x+f_vv_x,\\quad z_y=f_uu_y+f_vv_y"
        ],
        tips: [
          "比较系数前必须把所有微分统一成同一组自变量微分；混用 $du$ 与 $dx$ 会得到错误的系数。"
        ],
        source: "同济第七版·内容补强"
      }
    ],
    examples: [
      {
        id: "te-tj-9-4-x1",
        sectionId: "tj-9-4",
        label: "例 2",
        problem: "设 $z=f(x+y,xy)$，$f$ 具二阶连续偏导，求 $z_{xx}$ 与 $z_{xy}$。",
        approach: [
          "令 $u=x+y$，$v=xy$，把 $z$ 写成 $f(u,v)$，先算 $u,v$ 的一阶、二阶偏导。",
          "写出一阶偏导 $z_x=f_1u_x+f_2v_x$，再对 $x$（或 $y$）整体求导。",
          "求 $z_{xy}$ 时注意 $yf_2$ 是乘积，$y$ 也要参与求导。"
        ],
        solution: [
          "令 $u=x+y$，$v=xy$，则 $u_x=1$，$u_y=1$，$v_x=y$，$v_y=x$，且 $u_{xx}=u_{xy}=v_{xx}=0$。",
          "$z_x=f_1\\cdot1+f_2\\cdot y=f_1+yf_2$。",
          "$z_{xx}=(f_{11}u_x+f_{12}v_x)+y(f_{21}u_x+f_{22}v_x)=f_{11}+yf_{12}+y(f_{21}+yf_{22})$。",
          "由 $f_{12}=f_{21}$（二阶连续）得 $z_{xx}=f_{11}+2yf_{12}+y^2f_{22}$。",
          "$z_{xy}=\\dfrac{\\partial}{\\partial y}(f_1+yf_2)=(f_{11}u_y+f_{12}v_y)+f_2+y(f_{21}u_y+f_{22}v_y)$。",
          "$=f_{11}+xf_{12}+f_2+y(f_{12}+xf_{22})=f_{11}+(x+y)f_{12}+xyf_{22}+f_2$。"
        ],
        answer: "$z_{xx}=f_{11}+2yf_{12}+y^2f_{22}$，$z_{xy}=f_{11}+(x+y)f_{12}+xyf_{22}+f_2$。",
        keyMethod: "一阶偏导后整体再求导，$f_1,f_2$ 仍按 $(u,v)$ 链式分解；乘积项用乘积法则。",
        commonError: "对 $yf_2$ 求 $y$ 的导时漏掉 $f_2$ 这一项；或把 $f_{12}$ 与 $f_{21}$ 当作不同量而不合并。",
        knowledgePoints: ["复合结构的分类与全导数", "二阶偏导的链式展开", "抽象复合函数的规范写法"],
        source: "同济第七版·内容补强"
      },
      {
        id: "te-tj-9-4-x2",
        sectionId: "tj-9-4",
        label: "例 3",
        problem: "设 $f$ 具二阶连续导数，$z=f(x^2+y^2)$。证明 $z_{xx}+z_{yy}=4\\big[(x^2+y^2)f^{\\prime\\prime}(x^2+y^2)+f^{\\prime}(x^2+y^2)\\big]$。",
        approach: [
          "把 $x^2+y^2$ 看作中间变量 $u$，则 $z=f(u)$ 是一元外层函数的复合。",
          "用 $z_x=f^{\\prime}(u)u_x$，再对 $x$ 求导时注意两项都要处理。",
          "算出 $z_{xx}$ 后由对称性写出 $z_{yy}$，相加。"
        ],
        solution: [
          "令 $u=x^2+y^2$，则 $u_x=2x$，$u_y=2y$，$z=f(u)$。",
          "一阶：$z_x=f^{\\prime}(u)\\cdot2x$。",
          "二阶：$z_{xx}=2f^{\\prime}(u)+2x\\cdot f^{\\prime\\prime}(u)\\cdot2x=2f^{\\prime}(u)+4x^2f^{\\prime\\prime}(u)$。",
          "由 $x,y$ 地位的对称性，直接写出 $z_{yy}=2f^{\\prime}(u)+4y^2f^{\\prime\\prime}(u)$。",
          "相加：$z_{xx}+z_{yy}=4f^{\\prime}(u)+4(x^2+y^2)f^{\\prime\\prime}(u)$。",
          "把 $u=x^2+y^2$ 代回即得所证等式。"
        ],
        answer: "$z_{xx}+z_{yy}=4f^{\\prime}(x^2+y^2)+4(x^2+y^2)f^{\\prime\\prime}(x^2+y^2)$，证毕。",
        keyMethod: "一元外层函数的链式公式 $z_{xx}=f^{\\prime\\prime}u_x^2+f^{\\prime}u_{xx}$，配合对称性省一半计算。",
        commonError: "求 $z_{xx}$ 时把 $2x$ 当常数，漏掉 $f^{\\prime\\prime}$ 项；或把 $f^{\\prime}(u)$ 写成 $f^{\\prime}(x)$，混淆了中间变量与自变量。",
        knowledgePoints: ["二阶偏导的链式展开", "抽象复合函数的规范写法"],
        source: "同济第七版·内容补强"
      }
    ]
  },
  "tj-9-5": {
    cards: [
      {
        id: "tc-tj-9-5-x1",
        sectionId: "tj-9-5",
        kind: "theorem",
        title: "隐函数存在定理与公式的来源",
        brief: "在 $F_y\\neq0$ 处方程可唯一解出 $y(x)$；导数公式由恒等式两边求导直接得到。",
        body: [
          "一元情形：若 $F(x,y)$ 在 $P_0$ 的某邻域内连续且有连续偏导，$F(P_0)=0$，$F_y(P_0)\\neq0$，则方程 $F(x,y)=0$ 在 $P_0$ 附近唯一确定连续可导的 $y=y(x)$。",
          "公式来源：把 $y=y(x)$ 代入得恒等式 $F(x,y(x))\\equiv0$，两边对 $x$ 求导得 $F_x+F_y y^{\\prime}=0$，解出 $y^{\\prime}=-F_x/F_y$。所以不必死记，现场推一遍更稳妥。",
          "二元情形：$F(x,y,z)=0$ 在 $F_z\\neq0$ 处确定 $z=z(x,y)$，$z_x=-F_x/F_z$。分母永远是\"被解出的那个变量\"的偏导。"
        ],
        formulas: [
          "y^{\\prime}=-\\frac{F_x}{F_y}\\ (F_y\\neq0),\\qquad z_x=-\\frac{F_x}{F_z}\\ (F_z\\neq0)"
        ],
        tips: [
          "存在定理的三个条件（连续可偏导、$F(P_0)=0$、$F_y(P_0)\\neq0$）缺一不可；$F_y=0$ 时可能解不出单值函数。"
        ],
        tags: ["core"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-5-x2",
        sectionId: "tj-9-5",
        kind: "theorem",
        title: "方程组确定的隐函数与雅可比行列式",
        brief: "两个方程要能解出 $u,v$，须雅可比 $J=\\frac{\\partial(F,G)}{\\partial(u,v)}\\neq0$。",
        body: [
          "设 $F(x,y,u,v)$、$G(x,y,u,v)$ 连续可偏导，$F=G=0$ 于点 $P_0$ 成立，且雅可比行列式 $J=\\dfrac{\\partial(F,G)}{\\partial(u,v)}\\neq0$，则在 $P_0$ 附近唯一确定 $u=u(x,y)$、$v=v(x,y)$。",
          "求偏导的稳妥做法：两个方程分别对 $x$ 求偏导，得到以 $u_x,v_x$ 为未知量的二元一次方程组，再用克拉默法则解出。这比背公式更不易错。",
          "行列式形式：$u_x=-\\dfrac{1}{J}\\dfrac{\\partial(F,G)}{\\partial(x,v)}$，$v_x=-\\dfrac{1}{J}\\dfrac{\\partial(F,G)}{\\partial(u,x)}$。$J=0$ 时不能保证解出，须另行讨论。"
        ],
        formulas: [
          "J=\\frac{\\partial(F,G)}{\\partial(u,v)}\\neq0,\\qquad u_x=-\\frac{1}{J}\\frac{\\partial(F,G)}{\\partial(x,v)}"
        ],
        tips: [
          "分母的雅可比必须关于被解出的变量 $(u,v)$；把 $(x,v)$ 写进分母是最常见的笔误。"
        ],
        tags: ["difficult"],
        exampleIds: ["te-tj-9-5-x2"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-5-x3",
        sectionId: "tj-9-5",
        kind: "method",
        title: "隐函数求导的三种方法及选择",
        brief: "公式法快、两边求导稳、全微分法适合结构复杂；三法结果必须一致，可互检。",
        body: [
          "公式法：把方程整理成 $F=0$，算出 $F_x,F_y,F_z$ 后代入带负号的公式。适合只有一个方程、结构较简单的情形。",
          "两边求导法：把 $z$ 看作 $x,y$ 的函数直接对 $x$ 求偏导，凡遇 $z$ 及其函数都要乘 $z_x$，再解出。适合含 $e^z$、$\\sin z$ 等项的方程。",
          "全微分法：两边取全微分整理成 $A\\,dx+B\\,dy+C\\,dz=0$，则 $z_x=-A/C$、$z_y=-B/C$。适合需要一次求多个偏导或项数较多易漏项时。"
        ],
        tips: [
          "两边求导时对 $z$ 的函数（如 $z^2$、$yz$）漏乘 $z_x$，是隐函数求导最常见的错误。"
        ],
        exampleIds: ["te-tj-9-5-x1"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-5-x4",
        sectionId: "tj-9-5",
        kind: "formula",
        title: "隐函数的二阶偏导",
        brief: "$z_x=-F_x/F_z$ 仍是 $x,y$ 的函数，再求导要用商法则并对 $F_x,F_z$ 继续链式。",
        body: [
          "求 $z_{xx}$：对 $z_x=-\\dfrac{F_x}{F_z}$ 再对 $x$ 求偏导，此时 $F_x,F_z$ 中都含 $z$，故 $\\dfrac{\\partial}{\\partial x}F_x=F_{xx}+F_{xz}z_x$，$\\dfrac{\\partial}{\\partial x}F_z=F_{zx}+F_{zz}z_x$。",
          "代入 $z_x=-F_x/F_z$ 化简，得 $z_{xx}=-\\dfrac{F_{xx}F_z^2-2F_{xz}F_xF_z+F_{zz}F_x^2}{F_z^3}$（混合偏导连续）。公式不必背，记住\"再链式\"这一步即可。",
          "实务建议：先把 $F$ 的偏导算成具体表达式、求出 $z_x$，再对这个具体表达式求导，通常比套二阶公式省力。"
        ],
        formulas: [
          "z_{xx}=-\\frac{F_{xx}F_z^2-2F_{xz}F_xF_z+F_{zz}F_x^2}{F_z^3}"
        ],
        tips: [
          "把 $F_x,F_z$ 当常数对 $x$ 求导，会漏掉所有含 $z_x$ 的项，结果必然偏小一项。"
        ],
        source: "同济第七版·内容补强"
      }
    ],
    examples: [
      {
        id: "te-tj-9-5-x1",
        sectionId: "tj-9-5",
        label: "例 2",
        problem: "设方程 $x^2+2y^2+3z^2=6$ 确定 $z=z(x,y)$，求 $\\left.\\dfrac{\\partial^2 z}{\\partial x^2}\\right|_{(1,1,1)}$。",
        approach: [
          "先确认点 $(1,1,1)$ 在曲面上（$1+2+3=6$），并确认 $F_z\\neq0$ 以保证可解出 $z$。",
          "用公式求一阶偏导 $z_x$，并算出它在 $(1,1,1)$ 处的值。",
          "对 $z_x$ 再对 $x$ 求导（商法则，$z$ 是 $x$ 的函数），也可直接对原方程连续两次求导。"
        ],
        solution: [
          "令 $F=x^2+2y^2+3z^2-6$，则 $F_x=2x$，$F_z=6z$，在 $z=1$ 处 $F_z=6\\neq0$，故可确定 $z=z(x,y)$。",
          "一阶：$z_x=-\\dfrac{F_x}{F_z}=-\\dfrac{2x}{6z}=-\\dfrac{x}{3z}$，在 $(1,1,1)$ 处 $z_x=-\\dfrac13$。",
          "二阶：把 $z_x=-\\dfrac{x}{3z}$ 再对 $x$ 求偏导，$x$ 与 $z$ 都随 $x$ 变化，用商法则得 $z_{xx}=-\\dfrac13\\cdot\\dfrac{z-xz_x}{z^2}$。",
          "代入 $z=1$、$z_x=-\\dfrac13$：$z_{xx}=-\\dfrac13\\cdot\\dfrac{1-1\\cdot(-\\frac13)}{1^2}=-\\dfrac13\\cdot\\dfrac43=-\\dfrac49$。",
          "另法校验：原方程对 $x$ 求导得 $2x+6zz_x=0$，再求导得 $2+6z_x^2+6zz_{xx}=0$。",
          "由后者 $z_{xx}=-\\dfrac{1+3z_x^2}{3z}=-\\dfrac{1+3\\cdot\\frac19}{3\\cdot1}=-\\dfrac{4/3}{3}=-\\dfrac49$，与上面一致。"
        ],
        answer: "$\\left.\\dfrac{\\partial^2 z}{\\partial x^2}\\right|_{(1,1,1)}=-\\dfrac49$。",
        keyMethod: "一阶用隐函数公式，二阶对一阶结果用商法则求导；也可对原方程连续两次求导作校验。",
        commonError: "对 $-\\dfrac{x}{3z}$ 求导时把 $z$ 当常量，得到 $-\\dfrac13$ 的错误结果，漏掉了含 $z_x$ 的一项。",
        knowledgePoints: ["隐函数的二阶偏导", "隐函数求导的三种方法及选择"],
        source: "同济第七版·内容补强"
      },
      {
        id: "te-tj-9-5-x2",
        sectionId: "tj-9-5",
        label: "例 3",
        problem: "设 $u=u(x,y)$、$v=v(x,y)$ 由方程组 $xu+yv=0$，$yu+xv=1$ 确定，求 $\\dfrac{\\partial u}{\\partial x}$ 与 $\\dfrac{\\partial v}{\\partial x}$。",
        approach: [
          "先写出 $F=xu+yv$、$G=yu+xv-1$，计算雅可比 $J=\\frac{\\partial(F,G)}{\\partial(u,v)}$，确认在 $x^2\\neq y^2$ 处可解。",
          "两个方程分别对 $x$ 求偏导（$y$ 视为常数），得到关于 $u_x,v_x$ 的线性方程组。",
          "用克拉默法则解出 $u_x,v_x$，再用显式解代回检验。"
        ],
        solution: [
          "令 $F=xu+yv$，$G=yu+xv-1$，则 $J=\\begin{vmatrix}x&y\\\\y&x\\end{vmatrix}=x^2-y^2$，当 $x^2\\neq y^2$ 时 $J\\neq0$，方程组可确定 $u,v$。",
          "第一式对 $x$ 求偏导：$u+xu_x+yv_x=0$，即 $xu_x+yv_x=-u$。",
          "第二式对 $x$ 求偏导：$yu_x+v+xv_x=0$，即 $yu_x+xv_x=-v$。",
          "由克拉默法则：$u_x=\\dfrac{\\begin{vmatrix}-u&y\\\\-v&x\\end{vmatrix}}{x^2-y^2}=\\dfrac{-ux+vy}{x^2-y^2}$。",
          "同理 $v_x=\\dfrac{\\begin{vmatrix}x&-u\\\\y&-v\\end{vmatrix}}{x^2-y^2}=\\dfrac{-vx+uy}{x^2-y^2}$。",
          "显式检验：由第一式得 $v=-\\dfrac{xu}{y}$，代入第二式解得 $u=\\dfrac{y}{y^2-x^2}$，$v=-\\dfrac{x}{y^2-x^2}$，于是 $u_x=\\dfrac{2xy}{(y^2-x^2)^2}$，$v_x=-\\dfrac{x^2+y^2}{(y^2-x^2)^2}$，与上式化简一致。"
        ],
        answer: "$\\dfrac{\\partial u}{\\partial x}=\\dfrac{2xy}{(y^2-x^2)^2}$，$\\dfrac{\\partial v}{\\partial x}=-\\dfrac{x^2+y^2}{(y^2-x^2)^2}$（$x^2\\neq y^2$）。",
        keyMethod: "对方程组两边关于 $x$ 求偏导，得到线性方程组后用克拉默法则；$u,v$ 均为 $x,y$ 的函数，求导时不可漏乘 $u_x,v_x$。",
        commonError: "把 $u,v$ 当成常数求导，得到 $u=0$ 之类的荒谬结论；或雅可比写成 $x^2+y^2$ 导致分母符号出错。",
        knowledgePoints: ["方程组确定的隐函数与雅可比行列式", "隐函数求导的三种方法及选择"],
        source: "同济第七版·内容补强"
      }
    ]
  },
  "tj-9-6": {
    cards: [
      {
        id: "tc-tj-9-6-x1",
        sectionId: "tj-9-6",
        kind: "theorem",
        title: "曲线由两曲面交线给出时的切向量",
        brief: "交线 $F=G=0$ 的切向量为 $\\nabla F\\times\\nabla G$；某分量为零时对称式要改写。",
        body: [
          "若曲线由 $F(x,y,z)=0$ 与 $G(x,y,z)=0$ 给出，且在点 $P_0$ 处两梯度不平行，则曲线在 $P_0$ 的切向量可取 $\\vec T=\\nabla F\\times\\nabla G$，即 $(F_yG_z-F_zG_y,\\ F_zG_x-F_xG_z,\\ F_xG_y-F_yG_x)$。",
          "理由：曲线的切向量同时垂直于两张曲面的法向量 $\\nabla F$ 与 $\\nabla G$，故与它们的叉积平行。",
          "写对称式时若某分量为零，不能把分母写成 $0$，应改为\"对应分子等于零，另两个分子成比例\"的方程组形式。"
        ],
        formulas: [
          "\\vec T=\\nabla F\\times\\nabla G=\\begin{vmatrix}\\vec i&\\vec j&\\vec k\\\\F_x&F_y&F_z\\\\G_x&G_y&G_z\\end{vmatrix}"
        ],
        tips: [
          "两梯度平行时叉积为零向量，该点可能是曲线奇点，不能直接用此公式求切线。"
        ],
        tags: ["core"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-6-x2",
        sectionId: "tj-9-6",
        kind: "formula",
        title: "曲面法向量的三种来源",
        brief: "隐式取 $\\nabla F$、显式取 $(f_x,f_y,-1)$、参数式取 $\\vec r_u\\times\\vec r_v$，本质相同。",
        body: [
          "隐式 $F(x,y,z)=0$：法向量 $\\vec n=(F_x,F_y,F_z)$；显式 $z=f(x,y)$ 时取 $F=f(x,y)-z$，得 $\\vec n=(f_x,f_y,-1)$，指向曲面上侧。",
          "参数式 $\\vec r(u,v)=(x(u,v),y(u,v),z(u,v))$：$\\vec n=\\vec r_u\\times\\vec r_v$，要求两切向量不平行（正则曲面片）。",
          "单位法向量 $\\vec n^0=\\vec n/|\\vec n|$，其三个分量就是方向余弦 $\\cos\\alpha,\\cos\\beta,\\cos\\gamma$。它同时出现在方向导数与第二类曲面积分中，是不同章节之间的桥梁。"
        ],
        formulas: [
          "\\vec n=(F_x,F_y,F_z),\\qquad \\vec n=(f_x,f_y,-1),\\qquad \\vec n=\\vec r_u\\times\\vec r_v"
        ],
        tips: [
          "显式曲面取 $(f_x,f_y,-1)$ 得到上侧；取其相反向量 $(-f_x,-f_y,1)$ 才是下侧，定侧时不要重复添负号。"
        ],
        exampleIds: ["te-tj-9-6-x2"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-6-x3",
        sectionId: "tj-9-6",
        kind: "method",
        title: "切线、法平面、切平面、法线的标准写法",
        brief: "曲线配切向量（切线 + 法平面），曲面配法向量（切平面 + 法线），名词与向量须一一对应。",
        body: [
          "空间曲线：切向量 $\\vec T=(x^{\\prime},y^{\\prime},z^{\\prime})$。切线写对称式 $\\dfrac{x-x_0}{x^{\\prime}}=\\dfrac{y-y_0}{y^{\\prime}}=\\dfrac{z-z_0}{z^{\\prime}}$；法平面写 $x^{\\prime}(x-x_0)+y^{\\prime}(y-y_0)+z^{\\prime}(z-z_0)=0$。",
          "曲面：法向量 $\\vec n=(F_x,F_y,F_z)$。切平面写 $F_x(x-x_0)+F_y(y-y_0)+F_z(z-z_0)=0$；法线写对称式，方向向量取 $\\vec n$。",
          "自检办法：切平面应包含曲面在该点的所有切线方向，法平面应垂直于曲线切向量。写完代回验证，可立即发现向量用错。"
        ],
        tips: [
          "曲线用切向量去写\"法\"平面、曲面用法向量去写\"切\"平面，是最典型的张冠李戴。"
        ],
        tags: ["core"],
        exampleIds: ["te-tj-9-6-x1"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-6-x4",
        sectionId: "tj-9-6",
        kind: "corollary",
        title: "曲线在曲面上、两曲面正交的判别",
        brief: "曲线落在曲面上要求切向量与法向量垂直；两曲面正交要求两法向量点积为零。",
        body: [
          "曲线 $\\Gamma$ 在点 $P$ 处落在曲面 $\\Sigma$ 上的判据是 $\\vec T\\cdot\\vec n=0$，即曲线切向量垂直于曲面法向量。",
          "两张曲面在交点处正交的判据是 $\\nabla F\\cdot\\nabla G=0$。两法向量的夹角就是两曲面的夹角，这是\"夹角\"的向量化表述。",
          "应用：已知曲线在某点的切向量，要求该点处某个曲面的切平面，可由切向量垂直关系反定法向量，进而定出曲面中的待定参数。"
        ],
        tips: [
          "\"曲线与曲面相切\"指切向量落在切平面内（点积为零），不是切向量与法向量平行。"
        ],
        source: "同济第七版·内容补强"
      }
    ],
    examples: [
      {
        id: "te-tj-9-6-x1",
        sectionId: "tj-9-6",
        label: "例 2",
        problem: "求曲线 $x=t$，$y=t^2$，$z=t^3$ 在 $t=1$ 处的切线方程与法平面方程。",
        approach: [
          "参数方程给出曲线，切向量就是导数向量 $\\vec T=(x^{\\prime},y^{\\prime},z^{\\prime})$。",
          "代入 $t=1$ 得切点与切向量，写切线的对称式。",
          "法平面以切向量为法向量，写点法式方程。"
        ],
        solution: [
          "求导：$x^{\\prime}=1$，$y^{\\prime}=2t$，$z^{\\prime}=3t^2$，在 $t=1$ 处 $\\vec T=(1,2,3)$。",
          "切点为 $(x,y,z)|_{t=1}=(1,1,1)$。",
          "切线方程：$\\dfrac{x-1}{1}=\\dfrac{y-1}{2}=\\dfrac{z-1}{3}$。",
          "法平面以 $\\vec T=(1,2,3)$ 为法向量，过 $(1,1,1)$：$1\\cdot(x-1)+2\\cdot(y-1)+3\\cdot(z-1)=0$。",
          "化简得 $x+2y+3z=6$。",
          "自检：切点满足 $1+2+3=6$，且切线方向 $(1,2,3)$ 与法平面法向量平行，说明法平面确实垂直于切线。"
        ],
        answer: "切线 $\\dfrac{x-1}{1}=\\dfrac{y-1}{2}=\\dfrac{z-1}{3}$，法平面 $x+2y+3z=6$。",
        keyMethod: "曲线的切向量取导数向量，切线用点向式、法平面用点法式。",
        commonError: "把法平面写成对称式（那是切线）；或把切点算成 $(1,2,3)$（错把切向量当坐标）。",
        knowledgePoints: ["切线、法平面、切平面、法线的标准写法"],
        source: "同济第七版·内容补强"
      },
      {
        id: "te-tj-9-6-x2",
        sectionId: "tj-9-6",
        label: "例 3",
        problem: "在曲面 $z=xy$ 上求一点，使该点处的法线垂直于平面 $x+3y+z+9=0$，并写出这条法线方程。",
        approach: [
          "先写出曲面在任意点处的法向量，用的是显式写法 $(z_x,z_y,-1)=(y,x,-1)$。",
          "把\"法线垂直于平面\"翻译为\"曲面法向量与平面法向量平行\"。",
          "比较分量求点，再用点向式写法线。"
        ],
        solution: [
          "对 $z=xy$ 有 $z_x=y$、$z_y=x$，故曲面在点 $(x,y,z)$ 处的法向量为 $\\vec n=(y,x,-1)$。",
          "平面的法向量为 $\\vec m=(1,3,1)$。法线垂直于平面即 $\\vec n\\parallel\\vec m$。",
          "设 $(y,x,-1)=k(1,3,1)$，由第三分量 $-1=k$ 得 $k=-1$，于是 $y=-1$，$x=-3$。",
          "该点在曲面上：$z=xy=(-3)\\cdot(-1)=3$，故所求点为 $(-3,-1,3)$。",
          "法线过此点、方向向量取 $(1,3,1)$：$\\dfrac{x+3}{1}=\\dfrac{y+1}{3}=\\dfrac{z-3}{1}$。",
          "检验：在 $(-3,-1,3)$ 处 $z_x=-1$、$z_y=-3$，法向量 $(-1,-3,-1)=-(1,3,1)$，确与平面法向量平行。"
        ],
        answer: "点为 $(-3,-1,3)$，法线方程 $\\dfrac{x+3}{1}=\\dfrac{y+1}{3}=\\dfrac{z-3}{1}$。",
        keyMethod: "把几何条件翻译成向量条件：法线垂直于平面等价于曲面法向量平行于平面法向量。",
        commonError: "把\"法线垂直于平面\"误读成\"法线平行于平面\"（改为法向量与平面法向量垂直），方程列错后无解或得到错误点。",
        knowledgePoints: ["曲面法向量的三种来源", "切线、法平面、切平面、法线的标准写法"],
        source: "同济第七版·内容补强"
      }
    ]
  },
  "tj-9-7": {
    cards: [
      {
        id: "tc-tj-9-7-x1",
        sectionId: "tj-9-7",
        kind: "theorem",
        title: "方向导数存在的条件与偏导的关系",
        brief: "可微是方向导数存在且公式成立的充分条件；沿坐标方向的（带符号）方向导数就是偏导。",
        body: [
          "若 $f$ 在 $P_0$ 可微，则沿任一单位方向 $\\vec l$ 的方向导数存在，且 $\\dfrac{\\partial f}{\\partial l}=f_x\\cos\\alpha+f_y\\cos\\beta$。证明只需把 $\\Delta f$ 写成 $f_x\\Delta x+f_y\\Delta y+o(\\rho)$，两边除以 $t$ 后令 $t\\to0^+$。",
          "反之不成立：方向导数存在并不能保证可微，即使沿无穷多个方向的方向导数都存在，仍可能不可微。因此套公式前应先确认可微（如偏导连续）。",
          "沿 $x$ 轴正向 $\\vec l=(1,0)$ 得方向导数等于 $f_x$；沿 $x$ 轴负向得 $-f_x$。可见方向导数带方向符号，偏导只是两个特殊方向上的值。"
        ],
        formulas: [
          "\\frac{\\partial f}{\\partial l}=f_x\\cos\\alpha+f_y\\cos\\beta,\\qquad \\vec l=(\\cos\\alpha,\\cos\\beta)"
        ],
        tips: [
          "公式以可微为前提；题目只给偏导存在时不能直接套用。"
        ],
        tags: ["core"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-7-x2",
        sectionId: "tj-9-7",
        kind: "formula",
        title: "梯度的运算性质",
        brief: "梯度是线性算子，满足乘积法则与链式法则 $\\nabla\\varphi(u)=\\varphi^{\\prime}(u)\\nabla u$。",
        body: [
          "定义 $\\operatorname{grad}f=\\nabla f=(f_x,f_y,f_z)$。基本性质：$\\nabla(\\alpha f+\\beta g)=\\alpha\\nabla f+\\beta\\nabla g$，$\\nabla(fg)=f\\nabla g+g\\nabla f$，与一元求导法则形式一致。",
          "复合性质：$\\nabla\\varphi(u)=\\varphi^{\\prime}(u)\\nabla u$。常用特例 $\\nabla(r^2)=2\\vec r$、$\\nabla\\dfrac{1}{r}=-\\dfrac{\\vec r}{r^3}$，其中 $\\vec r=(x,y,z)$、$r=|\\vec r|$。",
          "与方向导数的关系：$\\dfrac{\\partial f}{\\partial l}=\\nabla f\\cdot\\vec l=|\\nabla f|\\cos\\theta$，$\\theta$ 是 $\\vec l$ 与梯度的夹角。一切\"最值方向\"问题都由这一式展开。"
        ],
        formulas: [
          "\\nabla(fg)=f\\nabla g+g\\nabla f,\\qquad \\nabla(r^2)=2\\vec r,\\qquad \\frac{\\partial f}{\\partial l}=\\nabla f\\cdot\\vec l"
        ],
        tips: [
          "梯度是向量（有方向有模），方向导数是数量；答案中不要把两者混写。"
        ],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-7-x3",
        sectionId: "tj-9-7",
        kind: "method",
        title: "求方向导数与最值方向的规范步骤",
        brief: "三步：求梯度、把方向单位化、作点积；增长最快沿梯度，下降最快沿反梯度。",
        body: [
          "第一步求 $\\nabla f(P_0)$；第二步把给定方向向量单位化 $\\vec l^0=\\vec l/|\\vec l|$；第三步作点积 $\\nabla f\\cdot\\vec l^0$。第二步最容易漏。",
          "若问沿哪个方向增长最快，答 $\\nabla f(P_0)$ 所指方向，最大值为 $|\\nabla f(P_0)|$；求下降最快取其反向，最小值为 $-|\\nabla f(P_0)|$。",
          "若方向由两点 $A\\to B$ 给出，方向向量取 $\\overrightarrow{AB}$；若方向已用与坐标轴的夹角给出（即方向余弦），则可直接代入公式，无需再单位化。"
        ],
        tips: [
          "方向向量未单位化是本题型第一大错；用两点给出的方向时务必除以两点距离。"
        ],
        tags: ["core"],
        exampleIds: ["te-tj-9-7-x1"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-7-x4",
        sectionId: "tj-9-7",
        kind: "corollary",
        title: "梯度与等值面、曲面法向的关系",
        brief: "$\\nabla f$ 垂直于等值面 $f=C$，沿法向的方向导数等于 $\\pm|\\nabla f|$，即最大变化率。",
        body: [
          "设曲线 $\\Gamma$ 位于等值面 $f(x,y,z)=C$ 上，其切向量 $\\vec T$ 满足 $\\nabla f\\cdot\\vec T=0$，故 $\\nabla f$ 是等值面在该点的法向量。",
          "于是等值面 $f=C$ 的单位法向量为 $\\pm\\nabla f/|\\nabla f|$，沿该法向的方向导数等于 $\\pm|\\nabla f|$，这就是\"沿法向变化最快\"的定量表述。",
          "与 §9.6 呼应：曲面 $F(x,y,z)=0$ 的法向量正是 $\\nabla F$，所以梯度既能用来写切平面，也能用来求方向导数的最大值。"
        ],
        formulas: [
          "\\vec n^0=\\frac{\\nabla f}{|\\nabla f|},\\qquad \\frac{\\partial f}{\\partial n}=\\pm|\\nabla f|"
        ],
        tips: [
          "梯度垂直于等值面而不是与其相切；\"等高线切线与梯度垂直\"是同一结论的二维版本。"
        ],
        source: "同济第七版·内容补强"
      }
    ],
    examples: [
      {
        id: "te-tj-9-7-x1",
        sectionId: "tj-9-7",
        label: "例 2",
        problem: "求 $u=xyz$ 在点 $A(1,2,3)$ 处沿 $A$ 指向 $B(2,4,6)$ 方向的方向导数，并求该点处方向导数的最大值及取得最大值的方向。",
        approach: [
          "先求梯度 $\\nabla u$ 在 $A$ 点的值。",
          "求方向向量 $\\overrightarrow{AB}$ 并单位化。",
          "作点积得方向导数；最大值等于梯度的模，方向即梯度方向。"
        ],
        solution: [
          "$\\nabla u=(yz,xz,xy)$，在 $A(1,2,3)$ 处 $\\nabla u=(6,3,2)$。",
          "$\\overrightarrow{AB}=(2-1,4-2,6-3)=(1,2,3)$，$|\\overrightarrow{AB}|=\\sqrt{14}$，故 $\\vec l^0=\\dfrac{1}{\\sqrt{14}}(1,2,3)$。",
          "$\\dfrac{\\partial u}{\\partial l}=\\nabla u\\cdot\\vec l^0=\\dfrac{1}{\\sqrt{14}}(6\\cdot1+3\\cdot2+2\\cdot3)=\\dfrac{18}{\\sqrt{14}}=\\dfrac{9\\sqrt{14}}{7}$。",
          "方向导数的最大值为 $|\\nabla u|=\\sqrt{6^2+3^2+2^2}=\\sqrt{49}=7$。",
          "最大值在 $\\vec l$ 与梯度同向时取得，方向为 $(6,3,2)$，其单位向量为 $\\dfrac17(6,3,2)$。",
          "由公式 $\\frac{\\partial u}{\\partial l}=7\\cos\\theta$ 也可看出：$\\theta=0$ 时取最大值 $7$，$\\theta=\\pi$ 时取最小值 $-7$。"
        ],
        answer: "$\\dfrac{\\partial u}{\\partial l}=\\dfrac{9\\sqrt{14}}{7}$；最大值 $7$，方向为 $(6,3,2)$（单位向量 $\\dfrac17(6,3,2)$）。",
        keyMethod: "梯度与单位方向向量的点积；方向导数最大值即梯度模。",
        commonError: "忘记单位化，直接算 $(6,3,2)\\cdot(1,2,3)=18$；或用未单位化的方向报\"最大值 $18$\"。",
        knowledgePoints: ["求方向导数与最值方向的规范步骤", "梯度的运算性质"],
        source: "同济第七版·内容补强"
      },
      {
        id: "te-tj-9-7-x2",
        sectionId: "tj-9-7",
        label: "例 3",
        problem: "设 $f(x,y)$ 可微，$\\vec l$ 为单位向量。证明 $\\left|\\dfrac{\\partial f}{\\partial l}\\right|\\le|\\nabla f|$，指出等号成立的条件，并求 $f(x,y)=x^2+xy+y^2$ 在点 $(1,1)$ 处方向导数的最大值与最小值。",
        approach: [
          "把方向导数写成梯度与单位向量的点积，用夹角余弦表示。",
          "由 $|\\cos\\theta|\\le1$ 得不等式，并读出等号条件。",
          "代入具体函数，先求梯度再取模。"
        ],
        solution: [
          "由 $f$ 可微，方向导数公式成立：$\\dfrac{\\partial f}{\\partial l}=\\nabla f\\cdot\\vec l$。",
          "设 $\\theta$ 为 $\\vec l$ 与 $\\nabla f$ 的夹角，则 $\\nabla f\\cdot\\vec l=|\\nabla f||\\vec l|\\cos\\theta=|\\nabla f|\\cos\\theta$（因 $|\\vec l|=1$）。",
          "由 $|\\cos\\theta|\\le1$ 即得 $\\left|\\dfrac{\\partial f}{\\partial l}\\right|\\le|\\nabla f|$。",
          "等号成立当且仅当 $\\cos\\theta=\\pm1$，即 $\\vec l$ 与 $\\nabla f$ 同向（取 $+|\\nabla f|$）或反向（取 $-|\\nabla f|$）。",
          "对 $f=x^2+xy+y^2$：$f_x=2x+y$，$f_y=x+2y$，在 $(1,1)$ 处 $\\nabla f=(3,3)$，$|\\nabla f|=3\\sqrt2$。",
          "故最大值 $3\\sqrt2$ 在 $\\vec l=\\dfrac{1}{\\sqrt2}(1,1)$ 时取得，最小值 $-3\\sqrt2$ 在 $\\vec l=-\\dfrac{1}{\\sqrt2}(1,1)$ 时取得。"
        ],
        answer: "不等式成立，等号当 $\\vec l$ 与 $\\nabla f$ 同向或反向；最大值为 $3\\sqrt2$，最小值为 $-3\\sqrt2$。",
        keyMethod: "把方向导数写成点积，用余弦有界证明不等式并确定等号条件。",
        commonError: "只承认同向取等号，漏掉反向时 $\\frac{\\partial f}{\\partial l}=-|\\nabla f|$；或把最小值答成 $0$。",
        knowledgePoints: ["梯度的运算性质", "求方向导数与最值方向的规范步骤"],
        source: "同济第七版·内容补强"
      }
    ]
  },
  "tj-9-8": {
    cards: [
      {
        id: "tc-tj-9-8-x1",
        sectionId: "tj-9-8",
        kind: "definition",
        title: "极值的定义与可微时的必要条件",
        brief: "极值是局部概念；可微极值点必为驻点，但驻点未必是极值点，不可微点也可能取极值。",
        body: [
          "定义：若在 $P_0$ 的某邻域内恒有 $f(P)\\le f(P_0)$（或恒有 $f(P)\\ge f(P_0)$），则称 $P_0$ 为极大（小）值点。极值是局部性质，与区域上的最值不同。",
          "必要条件：若 $f$ 在 $P_0$ 可微且取极值，则 $f_x(P_0)=f_y(P_0)=0$，即 $P_0$ 为驻点。逆命题不成立，如 $z=xy$ 在原点梯度为零却是鞍点。",
          "偏导不存在的点也可能是极值点：$z=\\sqrt{x^2+y^2}$ 在原点不可微，但取极小值 $0$。因此求极值须同时检查驻点与不可微点。"
        ],
        formulas: [
          "f_x(x_0,y_0)=f_y(x_0,y_0)=0\\quad(\\text{可微极值点的必要条件})"
        ],
        tips: [
          "只解 $\\nabla f=0$ 会漏掉锥点、折痕这类不可微的极值点；而驻点还须用充分条件判别。"
        ],
        tags: ["core"],
        exampleIds: ["te-tj-9-8-x1"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-8-x2",
        sectionId: "tj-9-8",
        kind: "theorem",
        title: "$AC-B^2$ 判别的来源与 $D=0$ 的处理",
        brief: "判别式来自二阶泰勒展开的二次型：正定取极小、负定取极大、不定为鞍点，半定时失效。",
        body: [
          "在驻点 $P_0$ 处作二阶泰勒展开：$f(P_0+h)-f(P_0)=\\tfrac12(Ah^2+2Bhk+Ck^2)+o(h^2+k^2)$，其中 $A=f_{xx}$、$B=f_{xy}$、$C=f_{yy}$ 均取于 $P_0$。",
          "二次型 $Ah^2+2Bhk+Ck^2$ 的符号由 $D=AC-B^2$ 与 $A$ 决定：$D>0$ 且 $A>0$ 正定（极小）；$D>0$ 且 $A<0$ 负定（极大）；$D<0$ 不定（鞍点）。",
          "$D=0$ 时二次型半定，展开式不足以定号，判别失效，须回到定义比较 $f(P)-f(P_0)$ 的符号。如 $z=x^4+y^4$ 与 $z=x^3$ 在原点都有 $D=0$，前者取极小，后者非极值。"
        ],
        formulas: [
          "f(P_0+h)-f(P_0)=\\tfrac12\\left(Ah^2+2Bhk+Ck^2\\right)+o(h^2+k^2)"
        ],
        tips: [
          "$D=0$ 时不能一律判为\"非极值\"，必须回到定义或改用更高阶展开。"
        ],
        tags: ["difficult"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-8-x3",
        sectionId: "tj-9-8",
        kind: "method",
        title: "有界闭区域上求最值的完整流程",
        brief: "内部驻点 + 边界上的最值 + 角点与不可微点，全部代入比较才是完整答案。",
        body: [
          "第一步：求区域内部的驻点与不可微点，算出这些点的函数值。",
          "第二步：求边界上的最值。边界可用参数化降为一元函数，或用拉格朗日乘数法；边界是折线时须逐段处理并检查角点。",
          "第三步：把所有候选点的函数值列表比较，最大者为最大值、最小者为最小值。若由实际背景已知最值必在内部取得且内部驻点唯一，方可直接断定该点即最值点。"
        ],
        tips: [
          "漏检边界与角点是最常见失分点；\"唯一驻点即为最值\"只在已证最值存在时成立。"
        ],
        tags: ["core"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-9-8-x4",
        sectionId: "tj-9-8",
        kind: "corollary",
        title: "拉格朗日乘数法的必要性与最值判定",
        brief: "乘数法给出的只是必要条件；求出候选点后须比较函数值或借助实际意义定最值。",
        body: [
          "对 $f$ 在约束 $\\varphi=0$（$\\nabla\\varphi\\neq0$）下的极值，拉格朗日函数 $L=f+\\lambda\\varphi$ 的驻点只是候选点；其几何含义是 $\\nabla f$ 与 $\\nabla\\varphi$ 共线，即目标等高线与约束曲线相切。",
          "多个约束 $\\varphi=0,\\psi=0$ 时引入两个乘子 $L=f+\\lambda\\varphi+\\mu\\psi$，此时 $\\nabla f$ 落在两约束法向量张成的平面内；约束的奇点（$\\nabla\\varphi=0$）须单独检查。",
          "候选点如何定最值：若约束集是有界闭集（椭圆、球面等）且 $f$ 连续，则最值必存在，比较所有候选点的函数值即可；若是实际应用题且候选点唯一，可直接判定。"
        ],
        formulas: [
          "L=f+\\lambda\\varphi,\\qquad \\nabla f=-\\lambda\\nabla\\varphi"
        ],
        tips: [
          "求出 $\\lambda$ 后必须回代解出点的坐标，不能把 $\\lambda$ 当答案；也不要漏掉约束方程本身。"
        ],
        exampleIds: ["te-tj-9-8-x2"],
        source: "同济第七版·内容补强"
      }
    ],
    examples: [
      {
        id: "te-tj-9-8-x1",
        sectionId: "tj-9-8",
        label: "例 3",
        problem: "求 $f(x,y)=x^3+y^3-3xy$ 的极值。",
        approach: [
          "解驻点方程组 $f_x=f_y=0$，注意不要因约分丢根。",
          "在每个驻点处算出 $A,B,C$ 与 $D=AC-B^2$。",
          "按 $D$ 与 $A$ 的符号判别极小、极大或鞍点，并算出极值。"
        ],
        solution: [
          "$f_x=3x^2-3y$，$f_y=3y^2-3x$。令二者为零得 $y=x^2$，$x=y^2$。",
          "代入得 $x=x^4$，即 $x(x-1)(x^2+x+1)=0$，实根只有 $x=0$ 与 $x=1$，故驻点为 $(0,0)$ 与 $(1,1)$。",
          "$A=f_{xx}=6x$，$B=f_{xy}=-3$，$C=f_{yy}=6y$，故 $D=AC-B^2=36xy-9$。",
          "在 $(0,0)$：$D=-9<0$，二次型不定，不是极值点（鞍点）。",
          "在 $(1,1)$：$D=36-9=27>0$ 且 $A=6>0$，为正定，故取极小值。",
          "极小值 $f(1,1)=1+1-3\\cdot1\\cdot1=-1$；函数无极大值。"
        ],
        answer: "在 $(1,1)$ 处取极小值 $-1$；$(0,0)$ 为鞍点，无极大值。",
        keyMethod: "解驻点后用 $AC-B^2$ 判别；$D<0$ 直接判为鞍点，无需再算函数值。",
        commonError: "解 $x=x^4$ 时两边约去 $x$，丢掉驻点 $(0,0)$；或把 $D<0$ 误判成极大值。",
        knowledgePoints: ["极值的定义与可微时的必要条件", "$AC-B^2$ 判别的来源与 $D=0$ 的处理"],
        source: "同济第七版·内容补强"
      },
      {
        id: "te-tj-9-8-x2",
        sectionId: "tj-9-8",
        label: "例 4",
        problem: "求椭球面 $x^2+2y^2+3z^2=6$ 上的点到坐标原点的距离的最大值与最小值。",
        approach: [
          "距离 $\\sqrt{x^2+y^2+z^2}$ 与距离平方同增同减，转化为 $d^2=x^2+y^2+z^2$ 在约束下的最值。",
          "构造拉格朗日函数，令四个偏导（含对 $\\lambda$ 的）全为零。",
          "由三个方程分别讨论 $\\lambda$ 的取值，穷尽所有候选点，再比较函数值。"
        ],
        solution: [
          "设点为 $(x,y,z)$，记 $d^2=x^2+y^2+z^2$，约束为 $x^2+2y^2+3z^2=6$。",
          "构造 $L=x^2+y^2+z^2+\\lambda(x^2+2y^2+3z^2-6)$。",
          "由 $L_x=2x(1+\\lambda)=0$、$L_y=2y(1+2\\lambda)=0$、$L_z=2z(1+3\\lambda)=0$ 及约束方程联立求解。",
          "情形一：$\\lambda=-1$，则 $y=z=0$，由约束得 $x^2=6$，$d^2=6$。",
          "情形二：$\\lambda=-\\dfrac12$，则 $x=z=0$，由约束得 $2y^2=6$，即 $y^2=3$，$d^2=3$。",
          "情形三：$\\lambda=-\\dfrac13$，则 $x=y=0$，由约束得 $3z^2=6$，即 $z^2=2$，$d^2=2$。",
          "椭球面是有界闭集、$d^2$ 连续，最值必存在；比较三个候选值得 $d^2_{\\min}=2$，$d^2_{\\max}=6$。",
          "故最大距离为 $\\sqrt6$（点 $(\\pm\\sqrt6,0,0)$），最小距离为 $\\sqrt2$（点 $(0,0,\\pm\\sqrt2)$）。"
        ],
        answer: "最大距离 $\\sqrt6$，在 $(\\pm\\sqrt6,0,0)$ 处取得；最小距离 $\\sqrt2$，在 $(0,0,\\pm\\sqrt2)$ 处取得。",
        keyMethod: "把距离化为距离平方的条件极值，用乘数法解出全部候选情形，再由最值存在性比较。",
        commonError: "解 $2x(1+\\lambda)=0$ 时只取 $x=0$，忽略 $\\lambda=-1$ 这一支，从而漏掉长轴方向的候选点。",
        knowledgePoints: ["拉格朗日乘数法的必要性与最值判定", "有界闭区域上求最值的完整流程"],
        source: "同济第七版·内容补强"
      }
    ]
  }
}
