import type { SectionEnhancementMap } from '../types'

export const tjCh11: SectionEnhancementMap = {
  "tj-11-1": {
    cards: [
      {
        id: "tc-tj-11-1-x1",
        sectionId: "tj-11-1",
        kind: "definition",
        title: "第一类曲线积分的定义与性质",
        brief: "把曲线分成小弧段求和取极限；$ds>0$ 与方向无关，物理上是曲线构件的质量。",
        body: [
          "定义：把 $L$ 分成 $n$ 个小弧段，在第 $i$ 段上任取点 $(\\xi_i,\\eta_i)$，作和 $\\sum_{i=1}^{n}f(\\xi_i,\\eta_i)\\Delta s_i$；当最大弧长趋于零时若极限存在，则记为 $\\int_L f(x,y)\\,ds$。",
          "物理意义：线密度为 $f$ 的曲线构件质量 $m=\\int_L f\\,ds$；质心 $\\bar x=\\frac1m\\int_L x f\\,ds$，对 $x$ 轴的转动惯量 $I_x=\\int_L y^2f\\,ds$。",
          "性质：线性、对弧段可加、保号性（$f\\le g$ 时积分也 $\\le$）、$\\left|\\int_L f\\,ds\\right|\\le\\int_L|f|\\,ds$；特别地 $\\int_L ds$ 就是曲线弧长。"
        ],
        formulas: [
          "m=\\int_L\\rho(x,y)\\,ds,\\qquad \\int_L ds=|L|"
        ],
        tips: [
          "第一类曲线积分中 $ds>0$，改变曲线走向不影响结果；这是与第二类的根本区别。"
        ],
        tags: ["core"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-11-1-x2",
        sectionId: "tj-11-1",
        kind: "formula",
        title: "第一类曲线积分的三类参数化",
        brief: "$ds=\\sqrt{x^{\\prime2}+y^{\\prime2}}\\,dt$；显式与极坐标各有一套 $ds$，积分下限一律取小者。",
        body: [
          "参数方程 $x=x(t),y=y(t)$（$\\alpha\\le t\\le\\beta$）：$\\int_L f\\,ds=\\int_\\alpha^\\beta f(x(t),y(t))\\sqrt{x^{\\prime2}+y^{\\prime2}}\\,dt$。",
          "显式 $y=y(x)$（$a\\le x\\le b$）：$ds=\\sqrt{1+y^{\\prime2}}\\,dx$；若写成 $x=x(y)$，则 $ds=\\sqrt{1+x^{\\prime2}}\\,dy$。极坐标 $r=r(\\theta)$：$ds=\\sqrt{r^2+r^{\\prime2}}\\,d\\theta$。",
          "空间曲线 $x=x(t),y=y(t),z=z(t)$：$ds=\\sqrt{x^{\\prime2}+y^{\\prime2}+z^{\\prime2}}\\,dt$。无论曲线走向如何，积分下限都取较小的参数值。"
        ],
        formulas: [
          "ds=\\sqrt{x^{\\prime2}+y^{\\prime2}}\\,dt,\\qquad ds=\\sqrt{1+y^{\\prime2}}\\,dx,\\qquad ds=\\sqrt{r^2+r^{\\prime2}}\\,d\\theta"
        ],
        tips: [
          "下限必须小于上限；参数区间若给成从大到小，仍按小者为下限写（与第二类相反）。"
        ],
        tags: ["core"],
        exampleIds: ["te-tj-11-1-x1"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-11-1-x3",
        sectionId: "tj-11-1",
        kind: "theorem",
        title: "第一类曲线积分的对称性",
        brief: "曲线关于 $y$ 轴对称时，$x$ 的奇函数部分积分为零；关于 $x$ 轴对称时对 $y$ 同理。",
        body: [
          "若 $L$ 关于 $y$ 轴对称，则被积函数中关于 $x$ 为奇函数的部分积分为 $0$，关于 $x$ 为偶函数的部分等于在一半曲线上积分的两倍。",
          "若 $L$ 关于 $x$ 轴对称，则对 $y$ 的奇、偶函数部分有相同结论。成立的原因是 $ds$ 无方向，对称点处的弧长微元相等。",
          "例：$L$ 为圆 $x^2+y^2=a^2$ 时 $\\int_L x^3\\,ds=0$（$x^3$ 关于 $x$ 为奇）；同理 $\\int_L(x^3+y^3)\\,ds=0$，而 $\\int_L(x^2+y^2)\\,ds=a^2\\cdot2\\pi a$。"
        ],
        formulas: [
          "\\int_L x^3\\,ds=0\\quad(L\\ \\text{关于}\\ y\\ \\text{轴对称})"
        ],
        tips: [
          "先验证曲线本身的对称性再套奇偶性；$ds$ 无方向是对称性成立的前提。"
        ],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-11-1-x4",
        sectionId: "tj-11-1",
        kind: "theorem",
        title: "两类曲线积分的联系",
        brief: "$\\int_L P\\,dx+Q\\,dy=\\int_L(P\\cos\\alpha+Q\\cos\\beta)\\,ds$，方向余弦取与 $L$ 同向的单位切向量。",
        body: [
          "设有向曲线 $L$ 的单位切向量为 $\\vec\\tau^0=(\\cos\\alpha,\\cos\\beta)$（方向与 $L$ 一致），则 $dx=\\cos\\alpha\\,ds$、$dy=\\cos\\beta\\,ds$，两类曲线积分由此互化。",
          "物理上即 $\\int_L\\vec F\\cdot d\\vec r=\\int_L(\\vec F\\cdot\\vec\\tau^0)\\,ds$：变力做功等于力的切向分量对弧长的积分。",
          "区别与风险：第一类与方向无关，第二类反向变号。把第二类化为第一类时，方向余弦必须按指定方向取号；方向反过来，两个余弦同时变号，积分整体变号。"
        ],
        formulas: [
          "\\int_L P\\,dx+Q\\,dy=\\int_L\\left(P\\cos\\alpha+Q\\cos\\beta\\right)ds"
        ],
        tips: [
          "切向量方向必须与 $L$ 一致；先定方向再写 $\\cos\\alpha,\\cos\\beta$，顺序反了结果差一个负号。"
        ],
        tags: ["difficult"],
        source: "同济第七版·内容补强"
      }
    ],
    examples: [
      {
        id: "te-tj-11-1-x1",
        sectionId: "tj-11-1",
        label: "例 2",
        problem: "计算 $\\int_L\\sqrt{y}\\,ds$，其中 $L$ 是抛物线 $y=x^2$ 上从 $(0,0)$ 到 $(1,1)$ 的一段。",
        approach: [
          "选 $x$ 为参数，写出 $y=x^2$ 与 $ds$ 的表达式。",
          "先用曲线方程把被积函数 $\\sqrt y$ 化简，注意 $x$ 的取值范围决定开方的符号。",
          "化为定积分后换元计算。"
        ],
        solution: [
          "取 $x$ 为参数：$y=x^2$，$0\\le x\\le1$，$y^{\\prime}=2x$。",
          "$ds=\\sqrt{1+y^{\\prime2}}\\,dx=\\sqrt{1+4x^2}\\,dx$。",
          "在 $L$ 上 $x\\in[0,1]$，故 $\\sqrt y=\\sqrt{x^2}=x$。",
          "原式 $=\\int_0^1 x\\sqrt{1+4x^2}\\,dx$。",
          "令 $u=1+4x^2$，则 $du=8x\\,dx$，当 $x:0\\to1$ 时 $u:1\\to5$，故原式 $=\\dfrac18\\int_1^5u^{1/2}du$。",
          "$=\\dfrac18\\cdot\\dfrac23u^{3/2}\\Big|_1^5=\\dfrac{1}{12}\\left(5\\sqrt5-1\\right)$。"
        ],
        answer: "$\\dfrac{5\\sqrt5-1}{12}$。",
        keyMethod: "用曲线方程把被积函数化简（$\\sqrt y=x$），再把 $ds$ 换成 $x$ 的一元表达式作换元积分。",
        commonError: "把 $\\sqrt{x^2}$ 直接写成 $x$ 而不检查 $x$ 的符号；本题全靠 $x\\in[0,1]$ 才成立。",
        knowledgePoints: ["第一类曲线积分的三类参数化", "第一类曲线积分的定义与性质"],
        source: "同济第七版·内容补强"
      },
      {
        id: "te-tj-11-1-x2",
        sectionId: "tj-11-1",
        label: "例 3",
        problem: "一半圆弧 $L:x^2+y^2=R^2$，$y\\ge0$，线密度为常数 $\\rho_0$。求它的质心纵坐标与对 $x$ 轴的转动惯量。",
        approach: [
          "用极角参数化 $x=R\\cos t$，$y=R\\sin t$，写出 $ds=R\\,dt$。",
          "先算弧长与质量，再用 $\\bar y=\\frac1m\\int_L y\\,ds$ 求质心纵坐标。",
          "转动惯量按 $I_x=\\int_L y^2\\rho_0\\,ds$ 计算。"
        ],
        solution: [
          "参数化：$x=R\\cos t$，$y=R\\sin t$，$0\\le t\\le\\pi$，$ds=\\sqrt{R^2\\sin^2t+R^2\\cos^2t}\\,dt=R\\,dt$。",
          "弧长 $s=\\int_L ds=\\int_0^\\pi R\\,dt=\\pi R$，质量 $m=\\rho_0\\pi R$。",
          "$\\int_L y\\,ds=\\int_0^\\pi R\\sin t\\cdot R\\,dt=R^2\\left[-\\cos t\\right]_0^\\pi=R^2(1+1)=2R^2$。",
          "故 $\\bar y=\\dfrac{\\rho_0\\cdot2R^2}{\\rho_0\\pi R}=\\dfrac{2R}{\\pi}$；由关于 $y$ 轴的对称性 $\\bar x=0$。",
          "$I_x=\\int_L y^2\\rho_0\\,ds=\\rho_0\\int_0^\\pi R^2\\sin^2t\\cdot R\\,dt=\\rho_0R^3\\cdot\\dfrac{\\pi}{2}$。",
          "校验：$I_x=\\frac12mR^2=\\frac12\\cdot\\rho_0\\pi R\\cdot R^2$，与上式一致。"
        ],
        answer: "质心 $(0,\\dfrac{2R}{\\pi})$，即 $\\bar y=\\dfrac{2R}{\\pi}$；$I_x=\\dfrac{\\pi}{2}\\rho_0R^3$。",
        keyMethod: "参数化后用 $ds=R\\,dt$ 化为定积分；对称性直接给出 $\\bar x=0$。",
        commonError: "把 $ds$ 写成 $dt$ 而漏掉因子 $R$；或误把 $\\int_0^\\pi\\sin^2t\\,dt$ 算成 $0$（正确值为 $\\frac{\\pi}{2}$）。",
        knowledgePoints: ["第一类曲线积分的定义与性质", "第一类曲线积分的三类参数化"],
        source: "同济第七版·内容补强"
      }
    ]
  },
  "tj-11-2": {
    cards: [
      {
        id: "tc-tj-11-2-x1",
        sectionId: "tj-11-2",
        kind: "definition",
        title: "第二类曲线积分的定义与物理意义",
        brief: "对坐标的积分以投影 $\\Delta x_i,\\Delta y_i$ 为权重；物理上是变力沿有向曲线的功。",
        body: [
          "定义：把有向曲线 $L$ 分成小段，以各段在坐标轴上的投影 $\\Delta x_i,\\Delta y_i$ 为权重，作和 $\\sum P\\Delta x_i+\\sum Q\\Delta y_i$，极限存在时记 $\\int_L P\\,dx+Q\\,dy$。",
          "向量形式 $\\int_L\\vec F\\cdot d\\vec r$，其中 $\\vec F=(P,Q)$、$d\\vec r=(dx,dy)$，物理意义是力场沿 $L$ 从起点到终点所做的功。",
          "性质：反向变号 $\\int_{L(AB)}=-\\int_{L(BA)}$；线性；对曲线段可加（分段光滑曲线要分段积分再相加）。"
        ],
        formulas: [
          "\\int_{L(AB)}P\\,dx+Q\\,dy=-\\int_{L(BA)}P\\,dx+Q\\,dy"
        ],
        tips: [
          "权重是带符号的投影而非弧长，方向一改结果就变号，这是与第一类的本质差别。"
        ],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-11-2-x2",
        sectionId: "tj-11-2",
        kind: "formula",
        title: "第二类曲线积分的计算与投影",
        brief: "参数化后 $dx=x^{\\prime}dt$、$dy=y^{\\prime}dt$；下限对应起点、上限对应终点。",
        body: [
          "参数方程：$\\int_L P\\,dx+Q\\,dy=\\int_\\alpha^\\beta\\left[P(x(t),y(t))x^{\\prime}(t)+Q(x(t),y(t))y^{\\prime}(t)\\right]dt$，$t=\\alpha$ 对应起点，$t=\\beta$ 对应终点，不要求 $\\alpha<\\beta$。",
          "显式 $y=y(x)$：把 $dy=y^{\\prime}\\,dx$ 代入即化为对 $x$ 的定积分，下限取起点的横坐标。沿竖直线段时 $dx=0$，只剩 $Q\\,dy$ 一项。",
          "空间曲线：$\\int_\\Gamma P\\,dx+Q\\,dy+R\\,dz=\\int_\\alpha^\\beta\\left(Px^{\\prime}+Qy^{\\prime}+Rz^{\\prime}\\right)dt$，做法与平面完全相同。"
        ],
        formulas: [
          "\\int_L P\\,dx+Q\\,dy=\\int_\\alpha^\\beta\\left(Px^{\\prime}+Qy^{\\prime}\\right)dt"
        ],
        tips: [
          "上下限由起点终点决定，可以上小下大；若强行改成小者在先，必须给积分加负号。"
        ],
        tags: ["core"],
        exampleIds: ["te-tj-11-2-x1"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-11-2-x3",
        sectionId: "tj-11-2",
        kind: "corollary",
        title: "第二类曲线积分的对称性辨析",
        brief: "不能照搬第一类的奇偶结论：对称点处 $dx$ 反号，抵消与否要配对分析。",
        body: [
          "第一类中 $ds>0$，对称点处弧长微元相等，奇函数部分自动抵消；第二类中 $dx,dy$ 带符号，$x\\to-x$ 时 $dx\\to-dx$，是否抵消须具体判断。",
          "例：$L$ 为圆 $x^2+y^2=a^2$ 取逆时针，$\\oint_L x\\,dy$ 在左右两半上 $x$ 与 $dy$ 同时变号，两份贡献相同而非抵消，结果为 $\\pi a^2$，恰等于圆面积。",
          "做法：把曲线按单调段（半圆、卦限、折线段）拆分，逐段定出参数范围与符号，再相加；这是第二类积分唯一可靠的化简方式。"
        ],
        formulas: [
          "\\oint_L x\\,dy=\\pi a^2\\quad(L:x^2+y^2=a^2\\ \\text{逆时针})"
        ],
        tips: [
          "在判定两半抵消之前先检查 $dx$ 或 $dy$ 是否也变号；盲目套奇偶性是本题型高频错误。"
        ],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-11-2-x4",
        sectionId: "tj-11-2",
        kind: "method",
        title: "第二类曲线积分的计算策略",
        brief: "闭合曲线优先格林公式，路径无关时换折线，否则直接参数化——按顺序试。",
        body: [
          "一看是否闭合：若 $L$ 闭合且 $P,Q$ 在区域内无奇点，优先用格林公式把它化为二重积分（见 §11.3）。",
          "二看是否与路径无关：单连通区域内若 $P_y=Q_x$，可把路径换成最省力的折线（先水平后竖直），结果不变。",
          "三看参数化：以上都不适用时，选取使 $x^{\\prime},y^{\\prime}$ 简单的参数（圆弧用极角、抛物线用 $x$）；分段光滑曲线分段算再相加。"
        ],
        tips: [
          "用格林公式时曲线方向必须为正向（逆时针），顺时针要整体加负号。"
        ],
        tags: ["core"],
        source: "同济第七版·内容补强"
      }
    ],
    examples: [
      {
        id: "te-tj-11-2-x1",
        sectionId: "tj-11-2",
        label: "例 2",
        problem: "计算 $\\int_\\Gamma y\\,dx+z\\,dy+x\\,dz$，其中 $\\Gamma$ 为螺旋线 $x=\\cos t$，$y=\\sin t$，$z=t$ 上从 $t=0$ 到 $t=2\\pi$ 的一段。",
        approach: [
          "把三个微分都用 $dt$ 表示，全部代入化为关于 $t$ 的定积分。",
          "整理被积式，分成 $\\sin^2t$ 与 $(t+1)\\cos t$ 两部分分别积分。",
          "用周期性与分部积分求值。"
        ],
        solution: [
          "$dx=-\\sin t\\,dt$，$dy=\\cos t\\,dt$，$dz=dt$，且 $t$ 从 $0$ 到 $2\\pi$。",
          "被积式 $=y\\,dx+z\\,dy+x\\,dz=\\sin t\\cdot(-\\sin t)+t\\cos t+\\cos t\\cdot1$。",
          "即 $-\\sin^2t+(t+1)\\cos t$，故原式 $=\\int_0^{2\\pi}\\left[-\\sin^2t+(t+1)\\cos t\\right]dt$。",
          "$\\int_0^{2\\pi}\\sin^2t\\,dt=\\pi$（用 $\\sin^2t=\\frac{1-\\cos2t}{2}$）。",
          "$\\int_0^{2\\pi}(t+1)\\cos t\\,dt=\\left[(t+1)\\sin t+\\cos t\\right]_0^{2\\pi}=\\cos2\\pi-\\cos0=0$。",
          "故原式 $=-\\pi+0=-\\pi$。"
        ],
        answer: "$-\\pi$。",
        keyMethod: "空间曲线参数化后把 $dx,dy,dz$ 全换成 $dt$，化为一个定积分再分部积分。",
        commonError: "漏掉 $x\\,dz$ 项（以为 $dz=0$）；或把 $\\int_0^{2\\pi}\\sin^2t\\,dt$ 误算为 $0$。",
        knowledgePoints: ["第二类曲线积分的计算与投影", "第二类曲线积分的定义与物理意义"],
        source: "同济第七版·内容补强"
      },
      {
        id: "te-tj-11-2-x2",
        sectionId: "tj-11-2",
        label: "例 3",
        problem: "计算 $\\int_L (x^2-2xy)\\,dx+(y^2-2xy)\\,dy$，其中 $L$ 为抛物线 $y=x^2$ 上从 $(-1,1)$ 到 $(1,1)$ 的一段。",
        approach: [
          "先检验 $P_y$ 与 $Q_x$ 是否相等，判断能否换路径。",
          "不相等时只能沿给定曲线参数化，取 $x$ 为参数。",
          "化为定积分后用奇偶性简化。"
        ],
        solution: [
          "$P=x^2-2xy$，$Q=y^2-2xy$，故 $P_y=-2x$，$Q_x=-2y$，二者不恒等，积分与路径有关，必须沿 $L$ 计算。",
          "取 $x$ 为参数：$y=x^2$，$dy=2x\\,dx$，$x$ 从 $-1$ 到 $1$（起点 $(-1,1)$ 对应 $x=-1$）。",
          "被积式 $=(x^2-2x^3)+(x^4-2x^3)\\cdot2x=x^2-2x^3+2x^5-4x^4$。",
          "原式 $=\\int_{-1}^{1}\\left(x^2-2x^3-4x^4+2x^5\\right)dx$。",
          "$-2x^3$ 与 $2x^5$ 都是奇函数，在对称区间 $[-1,1]$ 上积分为零。",
          "故原式 $=\\int_{-1}^{1}(x^2-4x^4)\\,dx=2\\left(\\dfrac13-\\dfrac45\\right)=2\\cdot\\left(-\\dfrac{7}{15}\\right)=-\\dfrac{14}{15}$。"
        ],
        answer: "$-\\dfrac{14}{15}$。",
        keyMethod: "先判路径无关（此处不成立），再参数化；定积分中用奇偶性剔除奇函数项。",
        commonError: "见 $P_y$、$Q_x$ 都带系数 $-2$ 就误判相等而改走折线，结果与沿抛物线积分的值不同。",
        knowledgePoints: ["第二类曲线积分的计算与投影", "第二类曲线积分的计算策略"],
        source: "同济第七版·内容补强"
      }
    ]
  },
  "tj-11-3": {
    cards: [
      {
        id: "tc-tj-11-3-x1",
        sectionId: "tj-11-3",
        kind: "theorem",
        title: "格林公式的适用条件与复连通情形",
        brief: "要求 $P,Q$ 在闭区域上一阶偏导连续、$L$ 取正向；复连通时所有边界一并计入。",
        body: [
          "条件：$D$ 由分段光滑闭曲线围成，$P,Q$ 在 $D$ 上具一阶连续偏导，$L$ 取正向——沿 $L$ 前进时 $D$ 保持在左侧，即外边界逆时针、内边界顺时针。",
          "复连通区域（带洞）的边界由多条闭曲线组成，公式仍成立，右端为沿全部边界正向的积分之和。这正是挖洞法的理论依据。",
          "若 $P,Q$ 在 $D$ 内有奇点（偏导不连续的点），公式不能直接用；须先挖去以奇点为中心的小区域，再在剩余复连通区域上使用。"
        ],
        formulas: [
          "\\oint_L P\\,dx+Q\\,dy=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dxdy"
        ],
        tips: [
          "判正向的口诀是：沿边界走，区域在左；内边界顺时针才符合，写成逆时针就错一个负号。"
        ],
        tags: ["core"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-11-3-x2",
        sectionId: "tj-11-3",
        kind: "formula",
        title: "用格林公式求面积的三个公式",
        brief: "$A=\\frac12\\oint_L x\\,dy-y\\,dx=\\oint_L x\\,dy=-\\oint_L y\\,dx$，均要求正向闭曲线。",
        body: [
          "取 $P=-y,Q=x$ 得 $Q_x-P_y=2$，于是 $A=\\dfrac12\\oint_L x\\,dy-y\\,dx$；取 $P=0,Q=x$ 得 $A=\\oint_L x\\,dy$；取 $P=-y,Q=0$ 得 $A=-\\oint_L y\\,dx$。",
          "反向应用：若 $\\oint_L P\\,dx+Q\\,dy$ 中 $Q_x-P_y$ 恰为常数 $k$，则积分等于 $kA$，只需算面积，不必逐项积分。",
          "化简技巧：给 $P$ 添 $\\frac{\\partial\\varphi}{\\partial x}$、给 $Q$ 添 $-\\frac{\\partial\\varphi}{\\partial y}$ 不改变 $Q_x-P_y$（因 $\\varphi_{xy}=\\varphi_{yx}$），常可把被积函数改造成更易算的形式。"
        ],
        formulas: [
          "A=\\frac12\\oint_L x\\,dy-y\\,dx=\\oint_L x\\,dy=-\\oint_L y\\,dx"
        ],
        tips: [
          "三个面积公式只对正向闭曲线成立；曲线为顺时针时整体取负。"
        ],
        exampleIds: ["te-tj-11-3-x1"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-11-3-x3",
        sectionId: "tj-11-3",
        kind: "method",
        title: "补线法与挖洞法",
        brief: "非闭曲线补辅助线成闭再减回去；内部有奇点则挖去小圆，把积分转移到小圆上。",
        body: [
          "补线法：$\\int_L=\\oint_{L+\\overline{BA}}-\\int_{\\overline{BA}}$。辅助线常取坐标轴上的直线段，此时某个微分为零、积分易算；补线方向必须使整体成为正向闭曲线。",
          "挖洞法：若 $P,Q$ 在 $D$ 内某点无定义（如 $\\frac{-y}{x^2+y^2}$ 在原点），作以该点为心、$\\varepsilon$ 为半径的小圆 $l_\\varepsilon$ 并取顺时针，在去掉小圆的复连通区域上用格林公式，得 $\\oint_L=\\oint_{l_\\varepsilon}$。",
          "小圆上被积式常能化为只含 $d\\theta$ 的形式，与 $\\varepsilon$ 无关，故可直接算出结果，无须真的让 $\\varepsilon\\to0$。"
        ],
        formulas: [
          "\\oint_L P\\,dx+Q\\,dy=\\oint_{l_\\varepsilon}P\\,dx+Q\\,dy"
        ],
        tips: [
          "挖洞时小圆取顺时针（使环形区域保持在左侧）；取逆时针则两端差一个负号。"
        ],
        tags: ["difficult"],
        exampleIds: ["te-tj-11-3-x2"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-11-3-x4",
        sectionId: "tj-11-3",
        kind: "corollary",
        title: "全微分与原函数（势函数）的求法",
        brief: "单连通内 $P_y=Q_x$ 时存在 $u$ 使 $du=P\\,dx+Q\\,dy$，可用折线积分或偏积分求出。",
        body: [
          "四个等价条件（单连通、$P,Q$ 一阶连续偏导）：$P_y=Q_x$；沿任一闭曲线积分为零；积分与路径无关；$P\\,dx+Q\\,dy=du$ 是某函数的全微分。",
          "方法一（折线积分）：$u(x,y)=\\int_{x_0}^{x}P(t,y_0)\\,dt+\\int_{y_0}^{y}Q(x,t)\\,dt$，取先水平后竖直的折线，起点 $(x_0,y_0)$ 选使被积式最简单的点。",
          "方法二（偏积分）：由 $u_x=P$ 对 $x$ 积分得 $u=\\int P\\,dx+\\varphi(y)$，再对 $y$ 求偏导并令其等于 $Q$，解出 $\\varphi^{\\prime}(y)$ 后积分。"
        ],
        formulas: [
          "u(x,y)=\\int_{(x_0,y_0)}^{(x,y)}P\\,dx+Q\\,dy"
        ],
        tips: [
          "复连通区域中 $P_y=Q_x$ 也不保证路径无关（如 $\\frac{-y}{x^2+y^2}$ 绕原点的环路），必须先确认单连通。"
        ],
        tags: ["core"],
        source: "同济第七版·内容补强"
      }
    ],
    examples: [
      {
        id: "te-tj-11-3-x1",
        sectionId: "tj-11-3",
        label: "例 3",
        problem: "用格林公式计算 $\\oint_L (e^x\\sin y-y)\\,dx+(e^x\\cos y-1)\\,dy$，其中 $L$ 为圆周 $x^2+y^2=2x$ 的正向。",
        approach: [
          "写出 $P,Q$，算出 $Q_x-P_y$，看是否简化。",
          "确认 $L$ 闭合且为正向、$P,Q$ 在圆内一阶连续偏导，可用格林公式。",
          "把曲线积分化为二重积分，若被积函数为常数则只需求区域面积。"
        ],
        solution: [
          "$P=e^x\\sin y-y$，$Q=e^x\\cos y-1$。",
          "$\\dfrac{\\partial Q}{\\partial x}=e^x\\cos y$，$\\dfrac{\\partial P}{\\partial y}=e^x\\cos y-1$。",
          "故 $Q_x-P_y=1$，指数项与三角项恰好抵消。",
          "$L$ 为闭曲线取正向，$P,Q$ 在 $D$ 上具一阶连续偏导，由格林公式得原式 $=\\iint_D 1\\,dxdy=S_D$。",
          "$x^2+y^2=2x$ 即 $(x-1)^2+y^2=1$，是半径为 $1$ 的圆，面积 $S_D=\\pi$。",
          "故原式 $=\\pi$。"
        ],
        answer: "$\\pi$。",
        keyMethod: "格林公式把曲线积分化为二重积分；被积函数为常数时归结为求面积。",
        commonError: "把 $Q_x-P_y$ 算成 $e^x\\cos y-(e^x\\cos y-1)$ 后误记为 $2$；本题结果恰为 $1$，若多算一项会得 $2\\pi$。",
        knowledgePoints: ["格林公式的适用条件与复连通情形", "用格林公式求面积的三个公式"],
        source: "同济第七版·内容补强"
      },
      {
        id: "te-tj-11-3-x2",
        sectionId: "tj-11-3",
        label: "例 4",
        problem: "计算 $\\oint_L\\dfrac{x\\,dy-y\\,dx}{x^2+y^2}$，其中 $L$ 为椭圆 $\\dfrac{x^2}{4}+y^2=1$ 的正向。",
        approach: [
          "先看 $P,Q$ 在 $L$ 内部是否处处连续——原点处无定义，格林公式不能直接用。",
          "挖去以原点为心的小圆，在环形区域上用格林公式，把积分转移到小圆上。",
          "在小圆上用极角参数化，注意取顺时针。"
        ],
        solution: [
          "$P=\\dfrac{-y}{x^2+y^2}$，$Q=\\dfrac{x}{x^2+y^2}$，在原点无定义，故 $L$ 所围区域内存在奇点，不能直接对 $D$ 用格林公式。",
          "在原点外计算：$\\dfrac{\\partial P}{\\partial y}=\\dfrac{y^2-x^2}{(x^2+y^2)^2}=\\dfrac{\\partial Q}{\\partial x}$，故在去掉原点的区域内 $Q_x-P_y=0$。",
          "作小圆 $l_\\varepsilon:x^2+y^2=\\varepsilon^2$ 取顺时针，在椭圆与该小圆之间的复连通区域上用格林公式，得 $\\oint_L+\\oint_{l_\\varepsilon}=0$，即 $\\oint_L=-\\oint_{l_\\varepsilon}$。",
          "在 $l_\\varepsilon$ 上令 $x=\\varepsilon\\cos t$，$y=\\varepsilon\\sin t$，顺时针对应 $t$ 从 $2\\pi$ 降到 $0$。",
          "此时 $x\\,dy-y\\,dx=\\varepsilon^2\\cos^2t\\,dt+\\varepsilon^2\\sin^2t\\,dt=\\varepsilon^2dt$，分母 $x^2+y^2=\\varepsilon^2$，故被积式 $=dt$。",
          "故 $\\oint_{l_\\varepsilon}=\\int_{2\\pi}^{0}dt=-2\\pi$，从而 $\\oint_L=-(-2\\pi)=2\\pi$。",
          "校验：被积式在原点外等于极角微分 $d\\theta$ 的两倍？——不必，直接观察 $\\arctan\\frac yx$ 的微分为 $\\frac{x\\,dy-y\\,dx}{x^2+y^2}$，沿绕原点一周的闭路积分应等于 $2\\pi$，与结果一致。"
        ],
        answer: "$2\\pi$。",
        keyMethod: "奇点在内部时挖去小圆，在复连通区域上使用格林公式，把小圆上的积分化为 $\\int dt$。",
        commonError: "直接套格林公式得 $\\iint_D 0=0$；错误在于 $P,Q$ 在 $D$ 内原点处不满足一阶连续偏导的前提。",
        knowledgePoints: ["补线法与挖洞法", "格林公式的适用条件与复连通情形"],
        source: "同济第七版·内容补强"
      }
    ]
  },
  "tj-11-4": {
    cards: [
      {
        id: "tc-tj-11-4-x1",
        sectionId: "tj-11-4",
        kind: "definition",
        title: "第一类曲面积分的定义与性质",
        brief: "对面积元素 $dS$ 求和取极限；与曲面取哪一侧无关，物理上是曲面构件的质量。",
        body: [
          "定义：把曲面 $\\Sigma$ 任意分成 $n$ 小块，在第 $i$ 块上任取点，作和 $\\sum f(\\xi_i,\\eta_i,\\zeta_i)\\Delta S_i$；最大直径趋于零时极限存在，记为 $\\iint_\\Sigma f\\,dS$。",
          "物理意义：面密度为 $\\mu$ 的薄壳质量 $m=\\iint_\\Sigma\\mu\\,dS$；质心坐标 $\\bar z=\\frac1m\\iint_\\Sigma z\\mu\\,dS$。",
          "性质：线性、对曲面可加、保号性；与曲面的侧无关（$dS>0$），这是与第二类曲面积分的根本区别。"
        ],
        formulas: [
          "m=\\iint_\\Sigma\\mu(x,y,z)\\,dS"
        ],
        tips: [
          "同一个曲面取上侧或下侧，第一类曲面积分的值完全相同。"
        ],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-11-4-x2",
        sectionId: "tj-11-4",
        kind: "formula",
        title: "面积元素的三种表达",
        brief: "投影到 $xOy$ 面用 $\\sqrt{1+z_x^2+z_y^2}\\,dxdy$；参数式用 $|\\vec r_u\\times\\vec r_v|\\,dudv$。",
        body: [
          "$\\Sigma:z=z(x,y)$ 投影到 $xOy$ 面的区域 $D_{xy}$：$dS=\\sqrt{1+z_x^2+z_y^2}\\,dxdy$。若写成 $x=x(y,z)$ 或 $y=y(z,x)$，公式中换成相应的偏导组合。",
          "参数式 $\\vec r(u,v)$：$dS=|\\vec r_u\\times\\vec r_v|\\,dudv$。球面用经纬参数时 $dS=R^2\\sin\\varphi\\,d\\varphi d\\theta$（$\\varphi$ 为极角）。",
          "柱面 $x^2+y^2=R^2$ 用柱坐标参数化，$dS=R\\,d\\theta dz$；此时投影到 $xOy$ 面会退化为一条曲线，不能再用 $z=z(x,y)$ 的形式。"
        ],
        formulas: [
          "dS=\\sqrt{1+z_x^2+z_y^2}\\,dxdy,\\qquad dS=|\\vec r_u\\times\\vec r_v|\\,dudv"
        ],
        tips: [
          "选投影面时先看曲面能否写成单值显式；柱面、竖直平面要改用参数式，否则投影退化为曲线。"
        ],
        tags: ["core"],
        exampleIds: ["te-tj-11-4-x2"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-11-4-x3",
        sectionId: "tj-11-4",
        kind: "theorem",
        title: "第一类曲面积分的对称性",
        brief: "曲面关于 $xOy$ 面对称时，被积函数对 $z$ 的奇函数部分积分为零。",
        body: [
          "若 $\\Sigma$ 关于 $xOy$ 面对称，则 $f(x,y,z)$ 中关于 $z$ 为奇函数的部分积分为 $0$，偶函数部分等于在一半曲面上积分的两倍。",
          "同理，关于 $yOz$ 面对称时可消去对 $x$ 的奇函数部分，关于 $zOx$ 面对称时可消去对 $y$ 的奇函数部分。",
          "例：$\\Sigma$ 为球面 $x^2+y^2+z^2=a^2$，则 $\\iint_\\Sigma z\\,dS=0$、$\\iint_\\Sigma xyz\\,dS=0$，而 $\\iint_\\Sigma(x^2+y^2)\\,dS$ 可利用轮换对称性化为 $\\frac23\\iint_\\Sigma(x^2+y^2+z^2)\\,dS$。"
        ],
        formulas: [
          "\\iint_\\Sigma z\\,dS=0\\quad(\\Sigma\\ \\text{关于}\\ xOy\\ \\text{面对称})"
        ],
        tips: [
          "用对称性前提是曲面本身对称；若只是被积函数奇偶而无对称曲面，结论不成立。"
        ],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-11-4-x4",
        sectionId: "tj-11-4",
        kind: "method",
        title: "第一类曲面积分的计算与化简技巧",
        brief: "先选投影面写出 $dS$，再用曲面方程替换被积函数中的变量，往往能大幅化简。",
        body: [
          "步骤：画出曲面与投影区域 → 写出 $dS$ 的表达式 → 用曲面方程把被积函数化为投影变量的函数 → 化为二重积分。",
          "关键技巧：积分在 $\\Sigma$ 上进行，因此被积式中出现的 $z$ 可用曲面方程替换。如上半球面 $z=\\sqrt{a^2-x^2-y^2}$ 上 $z\\,dS=a\\,dxdy$（因 $dS=\\frac{a}{z}dxdy$），积分立刻变为常数乘面积。",
          "若曲面由几块拼成（如闭合曲面），须分块积分再相加；投影有重叠时要按块拆分。"
        ],
        tips: [
          "只有在曲面上才能用曲面方程替换，投影到区域后不可再替换——替换发生在化为二重积分之前。"
        ],
        tags: ["core"],
        exampleIds: ["te-tj-11-4-x1"],
        source: "同济第七版·内容补强"
      }
    ],
    examples: [
      {
        id: "te-tj-11-4-x1",
        sectionId: "tj-11-4",
        label: "例 2",
        problem: "计算 $\\iint_\\Sigma z\\,dS$，其中 $\\Sigma$ 为上半球面 $z=\\sqrt{a^2-x^2-y^2}$。",
        approach: [
          "写出 $z_x,z_y$，求 $\\sqrt{1+z_x^2+z_y^2}$，注意上半球面上 $z>0$。",
          "利用 $dS$ 与 $dxdy$ 的关系把被积函数中的 $z$ 消去。",
          "化为圆域上的二重积分或直接求面积。"
        ],
        solution: [
          "$z_x=-\\dfrac{x}{z}$，$z_y=-\\dfrac{y}{z}$（因 $z^2=a^2-x^2-y^2$），故 $1+z_x^2+z_y^2=1+\\dfrac{x^2+y^2}{z^2}=\\dfrac{z^2+x^2+y^2}{z^2}=\\dfrac{a^2}{z^2}$。",
          "于是 $dS=\\dfrac{a}{z}\\,dxdy$（$z>0$），从而 $z\\,dS=a\\,dxdy$。",
          "投影区域 $D:x^2+y^2\\le a^2$，故原式 $=\\iint_D a\\,dxdy=a\\cdot\\pi a^2$。",
          "$=\\pi a^3$。",
          "校验：用球面参数 $dS=a^2\\sin\\varphi\\,d\\varphi d\\theta$、$z=a\\cos\\varphi$，得 $\\int_0^{2\\pi}d\\theta\\int_0^{\\pi/2}a^3\\cos\\varphi\\sin\\varphi\\,d\\varphi=2\\pi a^3\\cdot\\frac12=\\pi a^3$，一致。"
        ],
        answer: "$\\pi a^3$。",
        keyMethod: "先算 $\\sqrt{1+z_x^2+z_y^2}$，发现 $dS=\\frac{a}{z}dxdy$，再用曲面方程把 $z$ 消去。",
        commonError: "在 $D$ 上算出 $\\iint\\sqrt{a^2-x^2-y^2}\\,dS$ 却忘记再乘 $\\frac{a}{z}$，或把 $1+z_x^2+z_y^2$ 算成 $\\frac{a^2}{z}$ 而漏掉平方。",
        knowledgePoints: ["第一类曲面积分的计算与化简技巧", "面积元素的三种表达"],
        source: "同济第七版·内容补强"
      },
      {
        id: "te-tj-11-4-x2",
        sectionId: "tj-11-4",
        label: "例 3",
        problem: "计算 $\\iint_\\Sigma (x+y+z)\\,dS$，其中 $\\Sigma$ 为柱面 $x^2+y^2=R^2$ 介于 $z=0$ 与 $z=H$ 之间的部分。",
        approach: [
          "柱面无法写成 $z=z(x,y)$（投影退化为圆），改用柱坐标参数化。",
          "写出 $\\vec r(\\theta,z)=(R\\cos\\theta,R\\sin\\theta,z)$ 及 $dS=R\\,d\\theta dz$。",
          "分别计算 $x+y$ 项与 $z$ 项，前者用对称性消去。"
        ],
        solution: [
          "参数化 $\\vec r(\\theta,z)=(R\\cos\\theta,R\\sin\\theta,z)$，$0\\le\\theta\\le2\\pi$，$0\\le z\\le H$，得 $dS=R\\,d\\theta dz$。",
          "原式 $=\\int_0^{2\\pi}\\int_0^H(R\\cos\\theta+R\\sin\\theta+z)R\\,dz\\,d\\theta$。",
          "其中 $\\int_0^{2\\pi}\\cos\\theta\\,d\\theta=\\int_0^{2\\pi}\\sin\\theta\\,d\\theta=0$，故 $x+y$ 项整体为零（也可由柱面关于 $yOz$、$zOx$ 面对称看出）。",
          "剩余部分 $=R\\int_0^{2\\pi}d\\theta\\int_0^H z\\,dz=R\\cdot2\\pi\\cdot\\dfrac{H^2}{2}$。",
          "$=\\pi RH^2$。",
          "若 $H=0$ 结果为零，符合几何直观（曲面退化为圆周，面积为零）。"
        ],
        answer: "$\\pi RH^2$。",
        keyMethod: "柱面用柱坐标参数化，$dS=R\\,d\\theta dz$；再利用对称性消去 $x+y$ 项。",
        commonError: "硬把柱面写成 $z=z(x,y)$ 去投影，导致 $dS$ 无法表达；或忘记 $dS$ 中的因子 $R$。",
        knowledgePoints: ["面积元素的三种表达", "第一类曲面积分的对称性"],
        source: "同济第七版·内容补强"
      }
    ]
  },
  "tj-11-5": {
    cards: [
      {
        id: "tc-tj-11-5-x1",
        sectionId: "tj-11-5",
        kind: "definition",
        title: "第二类曲面积分的定义与侧的确定",
        brief: "有向面元 $d\\vec S=(dydz,dzdx,dxdy)=\\vec n\\,dS$；投影带符号，换侧变号，物理上是流量。",
        body: [
          "定义：把有向曲面 $\\Sigma$ 分成小块，在第 $i$ 块上任取点，以该块在三个坐标面上的投影 $\\Delta S_{i,yz},\\Delta S_{i,zx},\\Delta S_{i,xy}$ 为权重作和，极限存在时记 $\\iint_\\Sigma P\\,dydz+Q\\,dzdx+R\\,dxdy$。",
          "向量形式 $\\iint_\\Sigma\\vec A\\cdot d\\vec S$，其中 $d\\vec S=(dydz,dzdx,dxdy)=\\vec n\\,dS$；物理意义是流速场 $\\vec A=(P,Q,R)$ 通过指定侧的流量。",
          "性质：换侧变号、线性、对曲面可加。侧的三种说法（上/下、前/后、右/左）分别对应单位法向量的 $z$、$x$、$y$ 分量的正负。"
        ],
        formulas: [
          "\\iint_{\\Sigma^-}\\vec A\\cdot d\\vec S=-\\iint_{\\Sigma^+}\\vec A\\cdot d\\vec S"
        ],
        tips: [
          "第二类曲面积分必须先明确侧；题目未指明侧时符号无法确定。"
        ],
        tags: ["core"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-11-5-x2",
        sectionId: "tj-11-5",
        kind: "theorem",
        title: "两类曲面积分的联系与合一投影",
        brief: "$dydz=\\cos\\alpha\\,dS$ 等三式把第二类化为第一类；子母中的侧全部集中在方向余弦。",
        body: [
          "设 $\\Sigma$ 取定侧，$(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)$ 为该侧的单位法向量，则 $dydz=\\cos\\alpha\\,dS$、$dzdx=\\cos\\beta\\,dS$、$dxdy=\\cos\\gamma\\,dS$，两类曲面积分由此互化。",
          "该式把侧的信息全部装进方向余弦：第一类与侧无关，所以定侧就等价于定三个余弦的符号。",
          "合一投影：若 $\\Sigma:z=z(x,y)$ 取上侧，则 $d\\vec S=(-z_x,-z_y,1)\\,dxdy$，于是 $\\iint_\\Sigma\\vec A\\cdot d\\vec S=\\iint_{D_{xy}}(-Pz_x-Qz_y+R)\\,dxdy$，一次二重积分即可算完。"
        ],
        formulas: [
          "\\iint_\\Sigma P\\,dydz+Q\\,dzdx+R\\,dxdy=\\iint_\\Sigma\\left(P\\cos\\alpha+Q\\cos\\beta+R\\cos\\gamma\\right)dS"
        ],
        tips: [
          "合一投影中的 $(-z_x,-z_y,1)$ 已含上侧信息；若取下侧整体变号，不要再单独给某一项加负号。"
        ],
        tags: ["difficult"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-11-5-x3",
        sectionId: "tj-11-5",
        kind: "method",
        title: "分项投影法：一投、二代、三定号",
        brief: "$R\\,dxdy$ 投 $xOy$ 面（上正下负）、$P\\,dydz$ 投 $yOz$ 面（前正后负）、$Q\\,dzdx$ 投 $zOx$ 面（右正左负）。",
        body: [
          "$\\iint_\\Sigma R\\,dxdy=\\pm\\iint_{D_{xy}}R(x,y,z(x,y))\\,dxdy$：上侧取正、下侧取负。",
          "$\\iint_\\Sigma P\\,dydz=\\pm\\iint_{D_{yz}}P(x(y,z),y,z)\\,dydz$：法向量的 $x$ 分量为正（前侧）取正、为负（后侧）取负；$\\iint_\\Sigma Q\\,dzdx$ 投到 $zOx$ 面，$y$ 分量为正（右侧）取正、为负（左侧）取负。",
          "三步口诀：一投（选投影面，要求曲面能写成单值显式）、二代（用曲面方程把被积函数化为投影变量的函数）、三定号（按侧判断正负）。曲面无法写成单值显式时必须分块。"
        ],
        formulas: [
          "\\iint_\\Sigma R\\,dxdy=\\pm\\iint_{D_{xy}}R\\left(x,y,z(x,y)\\right)dxdy"
        ],
        tips: [
          "三个分项的符号规则彼此独立，不能用一个符号统一处理；同一张曲面上各项符号可能不同。"
        ],
        exampleIds: ["te-tj-11-5-x1"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-11-5-x4",
        sectionId: "tj-11-5",
        kind: "method",
        title: "第二类曲面积分的计算策略",
        brief: "开口曲面用投影（分项或合一），闭合曲面用高斯公式，有奇点的闭曲面挖洞后再用。",
        body: [
          "开口曲面：若为 $z=z(x,y)$ 型且被积函数简单，用合一投影一次算完；若各分项的投影区域都简单（如长方体表面），用分项投影。",
          "闭合曲面：优先用高斯公式化为三重积分；若 $\\vec A$ 在内部有奇点，先挖去小球再用公式。",
          "先看对称性：曲面关于某坐标面对称、且场在该方向为奇函数时，对应分项直接为零，可省去大量计算。"
        ],
        tips: [
          "不能把 $dydz$、$dzdx$、$dxdy$ 当作互相独立的微元随意互换；它们各自对应法向量的一个分量。"
        ],
        tags: ["core"],
        source: "同济第七版·内容补强"
      }
    ],
    examples: [
      {
        id: "te-tj-11-5-x1",
        sectionId: "tj-11-5",
        label: "例 2",
        problem: "计算 $\\iint_\\Sigma z\\,dxdy$，其中 $\\Sigma$ 为锥面 $z=\\sqrt{x^2+y^2}$ 被平面 $z=1$ 截下部分的下侧。",
        approach: [
          "把曲面写成 $z=\\sqrt{x^2+y^2}$，确定投影区域。",
          "由下侧确定符号：法向量的 $z$ 分量为负，故取负号。",
          "用曲面方程把 $z$ 换成 $\\sqrt{x^2+y^2}$，再用极坐标算二重积分。"
        ],
        solution: [
          "$\\Sigma:z=\\sqrt{x^2+y^2}$，$0\\le z\\le1$，投影区域 $D_{xy}:x^2+y^2\\le1$。",
          "取下侧时法向量 $z$ 分量为负，故 $\\iint_\\Sigma z\\,dxdy=-\\iint_{D_{xy}}z(x,y)\\,dxdy$。",
          "在 $\\Sigma$ 上 $z=\\sqrt{x^2+y^2}$，于是原式 $=-\\iint_D\\sqrt{x^2+y^2}\\,dxdy$。",
          "改用极坐标：原式 $=-\\int_0^{2\\pi}d\\theta\\int_0^1r\\cdot r\\,dr$。",
          "$=-2\\pi\\cdot\\dfrac13=-\\dfrac{2\\pi}{3}$。",
          "符号检验：下侧在 $z$ 方向的外法向朝下，通量应为负值，与结果一致。"
        ],
        answer: "$-\\dfrac{2\\pi}{3}$。",
        keyMethod: "分项投影到 $xOy$ 面，由下侧取负号；再用曲面方程与极坐标化为定积分。",
        commonError: "漏掉下侧的负号而得 $\\dfrac{2\\pi}{3}$；或把投影区域误取为圆环。",
        knowledgePoints: ["分项投影法：一投、二代、三定号", "第二类曲面积分的计算策略"],
        source: "同济第七版·内容补强"
      },
      {
        id: "te-tj-11-5-x2",
        sectionId: "tj-11-5",
        label: "例 3",
        problem: "计算 $I=\\iint_\\Sigma x\\,dydz+y\\,dzdx+z\\,dxdy$，其中 $\\Sigma$ 为四面体 $x+y+z\\le1$（$x,y,z\\ge0$）的表面，取外侧。",
        approach: [
          "把闭合曲面分成四个面：三个坐标面与斜面。",
          "三个坐标面上对应分项的被积函数为零，只需算斜面。",
          "斜面用两类积分互化（或合一投影）化为第一类，再乘面积。"
        ],
        solution: [
          "记斜面 $\\Sigma_1:x+y+z=1$（$x,y,z\\ge0$），$\\Sigma$ 由 $\\Sigma_1$ 与三个坐标面组成。",
          "在平面 $x=0$ 上 $x=0$，故 $\\iint x\\,dydz=0$；同理 $y=0$、$z=0$ 两面上相应分项也为零。",
          "于是 $I$ 只由斜面 $\\Sigma_1$ 贡献。",
          "斜面取上侧（外侧），单位法向量 $\\vec n^0=\\dfrac{1}{\\sqrt3}(1,1,1)$，由两类积分互化得 $\\iint_{\\Sigma_1}=\\iint_{\\Sigma_1}(x+y+z)\\cdot\\dfrac{1}{\\sqrt3}\\,dS$。",
          "在 $\\Sigma_1$ 上 $x+y+z=1$，故 $=\\dfrac{1}{\\sqrt3}\\iint_{\\Sigma_1}dS=\\dfrac{1}{\\sqrt3}S_{\\Sigma_1}$。",
          "三顶点为 $(1,0,0),(0,1,0),(0,0,1)$，边长 $\\sqrt2$ 的正三角形，$S_{\\Sigma_1}=\\dfrac{\\sqrt3}{4}\\cdot2=\\dfrac{\\sqrt3}{2}$，故 $I=\\dfrac{1}{\\sqrt3}\\cdot\\dfrac{\\sqrt3}{2}=\\dfrac12$。",
          "校验：由高斯公式 $\\iiint_\\Omega 3\\,dv=3\\cdot\\dfrac16=\\dfrac12$（四面体体积 $\\dfrac16$），一致。"
        ],
        answer: "$\\dfrac12$。",
        keyMethod: "闭合曲面按面分块，利用坐标面上被积函数为零甩掉三项，斜面再用两类积分互化乘面积。",
        commonError: "斜面法向量漏掉 $\\dfrac{1}{\\sqrt3}$ 因子，答案会放大 $\\sqrt3$ 倍；或把斜面面积按平面直角三角形算成 $\\dfrac12$。",
        knowledgePoints: ["两类曲面积分的联系与合一投影", "第二类曲面积分的计算策略"],
        source: "同济第七版·内容补强"
      }
    ]
  },
  "tj-11-6": {
    cards: [
      {
        id: "tc-tj-11-6-x1",
        sectionId: "tj-11-6",
        kind: "theorem",
        title: "高斯公式的向量形式与奇点处理",
        brief: "高斯公式的散度形式：闭曲面积分等于内部散度的三重积分；有奇点须挖洞。",
        body: [
          "向量形式：$\\oiint_\\Sigma\\vec A\\cdot\\vec n\\,dS=\\iiint_\\Omega\\operatorname{div}\\vec A\\,dv$，其中 $\\operatorname{div}\\vec A=P_x+Q_y+R_z$。含义是区域内部源的总强度等于边界净流出的通量。",
          "条件：$\\Omega$ 为空间闭区域，$\\Sigma$ 是它的整个边界曲面并取外侧，$P,Q,R$ 在 $\\Omega$ 上具一阶连续偏导。",
          "奇点处理：若 $\\vec A$ 在 $\\Omega$ 内某点无定义，须挖去以该点为心的小球，在剩余复连通区域上使用公式，得到 $\\oiint_\\Sigma=\\oiint_{\\text{小球}}$（小球面取朝向球心的内侧）。"
        ],
        formulas: [
          "\\oiint_\\Sigma\\vec A\\cdot\\vec n\\,dS=\\iiint_\\Omega\\operatorname{div}\\vec A\\,dv"
        ],
        tips: [
          "小球面的法向量要背离球心（相对小球外部区域为外侧）；取反则结果差一个负号。"
        ],
        tags: ["core"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-11-6-x2",
        sectionId: "tj-11-6",
        kind: "method",
        title: "补面法的完整流程",
        brief: "补一块便于计算的平面成闭曲面，用高斯公式后减去补面上的积分，补面的侧要与原曲面配套。",
        body: [
          "步骤一：选补面，常取坐标面上的平面片，此时某些被积函数为零、积分易算。步骤二：为补面取合适的侧，使拼接后的闭曲面整体为外侧。",
          "步骤三：对闭曲面用高斯公式算三重积分。步骤四：减去补面上的曲面积分（补面是平面，通常化为面积计算）。",
          "方向检查：若原曲面是某立体的上侧（外法向朝上），所补的水平面应取下侧（朝下），这样整张闭合曲面才是外侧。"
        ],
        formulas: [
          "\\iint_\\Sigma=\\oiint_{\\Sigma+\\Sigma_1}-\\iint_{\\Sigma_1}"
        ],
        exampleIds: ["te-tj-11-6-x1"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-11-6-x3",
        sectionId: "tj-11-6",
        kind: "theorem",
        title: "斯托克斯公式的三种形式",
        brief: "行列式、向量、投影三种写法等价；当曲面是平面片时退化为格林公式。",
        body: [
          "行列式形式：$\\oint_\\Gamma P\\,dx+Q\\,dy+R\\,dz=\\iint_\\Sigma\\begin{vmatrix}dydz&dzdx&dxdy\\\\\\dfrac{\\partial}{\\partial x}&\\dfrac{\\partial}{\\partial y}&\\dfrac{\\partial}{\\partial z}\\\\P&Q&R\\end{vmatrix}$。",
          "向量形式：$\\oint_\\Gamma\\vec A\\cdot d\\vec r=\\iint_\\Sigma(\\nabla\\times\\vec A)\\cdot\\vec n\\,dS$，即沿闭曲线的环流量等于旋度通过所张曲面的通量。",
          "与格林公式的关系：若 $\\Sigma$ 是 $xOy$ 面上的平面片、$\\vec A=(P,Q,0)$，则旋度只有 $z$ 分量 $Q_x-P_y$，公式退化为格林公式。"
        ],
        formulas: [
          "\\oint_\\Gamma\\vec A\\cdot d\\vec r=\\iint_\\Sigma\\left(\\nabla\\times\\vec A\\right)\\cdot\\vec n\\,dS"
        ],
        tips: [
          "$\\Gamma$ 的方向与 $\\Sigma$ 的侧必须符合右手法则；方向取反则结果差一个负号。"
        ],
        tags: ["difficult"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-11-6-x4",
        sectionId: "tj-11-6",
        kind: "method",
        title: "斯托克斯公式的应用要点",
        brief: "选以 $\\Gamma$ 为边界的简单曲面（平面片最省），按右手法则定侧，化为第一类曲面积分。",
        body: [
          "选曲面：以 $\\Gamma$ 为边界的曲面不唯一，优先取平面片或柱面片，使旋度与法向量的点积好算；许多题目中旋度是常向量，被积函数随即变为常数。",
          "定侧：右手四指沿 $\\Gamma$ 的方向弯曲，拇指所指即法向量方向；若改取平面片的另一侧，结果变号。",
          "算法：先算 $\\operatorname{rot}\\vec A$，再取 $\\vec n^0$（平面片为常向量），然后求 $\\iint_\\Sigma(\\operatorname{rot}\\vec A\\cdot\\vec n^0)\\,dS$；被积函数为常数时只需乘曲面面积。"
        ],
        tips: [
          "先确认 $\\Gamma$ 的走向与题目给的方向一致，再谈右手法则；走向看错的代价就是符号全反。"
        ],
        tags: ["core"],
        exampleIds: ["te-tj-11-6-x2"],
        source: "同济第七版·内容补强"
      }
    ],
    examples: [
      {
        id: "te-tj-11-6-x1",
        sectionId: "tj-11-6",
        label: "例 2",
        problem: "计算 $I=\\iint_\\Sigma x\\,dydz+y\\,dzdx+z\\,dxdy$，其中 $\\Sigma$ 为圆柱面 $x^2+y^2=R^2$ 介于 $z=0$ 与 $z=H$ 之间部分的外侧（法向量背离 $z$ 轴）。",
        approach: [
          "柱面不闭合，补上下两个圆盘使其成为圆柱体的边界。",
          "为补面取侧：顶面朝上、底面朝下，使整体为外侧。",
          "用高斯公式算闭曲面积分，再减去顶面与底面的积分。"
        ],
        solution: [
          "补顶面 $\\Sigma_H:z=H$（$x^2+y^2\\le R^2$，取上侧）与底面 $\\Sigma_0:z=0$（取下侧），则 $\\Sigma+\\Sigma_H+\\Sigma_0$ 是圆柱体的边界曲面并取外侧。",
          "在圆柱体 $\\Omega$ 上 $P_x+Q_y+R_z=1+1+1=3$，由高斯公式 $\\oiint=3\\iiint_\\Omega dv=3\\pi R^2H$。",
          "顶面上 $z=H$、法向量 $(0,0,1)$，故 $\\iint_{\\Sigma_H}z\\,dxdy=H\\cdot\\pi R^2$（另两个分项的法向量分量为零）。",
          "底面上 $z=0$、法向量 $(0,0,-1)$，故 $\\iint_{\\Sigma_0}z\\,dxdy=-\\iint 0\\,dxdy=0$。",
          "于是 $I=3\\pi R^2H-\\pi R^2H=2\\pi R^2H$。",
          "直接验证：柱面上 $\\vec n^0=\\frac1R(x,y,0)$，$\\vec A\\cdot\\vec n^0=\\frac{x^2+y^2}{R}=R$，$dS=R\\,d\\theta dz$，故 $I=\\int_0^{2\\pi}\\int_0^HR\\cdot R\\,dz\\,d\\theta=2\\pi R^2H$，一致。"
        ],
        answer: "$2\\pi R^2H$。",
        keyMethod: "补两块圆盘成闭合曲面后用高斯公式，再减去补面上的积分。",
        commonError: "把顶面取下侧（外侧要求顶面朝上）、底面取上侧，导致减去的项符号错；或误以为顶面积分为零。",
        knowledgePoints: ["补面法的完整流程", "高斯公式的向量形式与奇点处理"],
        source: "同济第七版·内容补强"
      },
      {
        id: "te-tj-11-6-x2",
        sectionId: "tj-11-6",
        label: "例 3",
        problem: "计算 $\\oint_\\Gamma y\\,dx+z\\,dy+x\\,dz$，其中 $\\Gamma$ 是平面 $x+y+z=1$ 与三个坐标面的交线，从 $z$ 轴正向看去取逆时针方向。",
        approach: [
          "取 $\\Gamma$ 所围的三角形平面片为上侧曲面，检查右手法则是否与给定方向一致。",
          "算旋度，再用斯托克斯公式化为第一类曲面积分。",
          "被积函数为常数时，乘以三角形面积即可。"
        ],
        solution: [
          "取 $\\Sigma$ 为三角形 $x+y+z=1$（$x,y,z\\ge0$）的上侧，其边界即 $\\Gamma$，右手法则恰给出从 $z$ 轴正向看的逆时针方向。",
          "$P=y$，$Q=z$，$R=x$，故 $\\operatorname{rot}\\vec A=(R_y-Q_z,\\ P_z-R_x,\\ Q_x-P_y)=(0-1,\\ 0-1,\\ 0-1)=(-1,-1,-1)$。",
          "平面 $x+y+z=1$ 的单位法向量 $\\vec n^0=\\dfrac{1}{\\sqrt3}(1,1,1)$。",
          "于是 $\\operatorname{rot}\\vec A\\cdot\\vec n^0=\\dfrac{1}{\\sqrt3}(-1-1-1)=-\\sqrt3$。",
          "由斯托克斯公式：$\\oint_\\Gamma=\\iint_\\Sigma(-\\sqrt3)\\,dS=-\\sqrt3\\,S_\\Sigma$。",
          "三顶点 $(1,0,0),(0,1,0),(0,0,1)$，边长 $\\sqrt2$ 的正三角形，$S_\\Sigma=\\dfrac{\\sqrt3}{4}\\cdot2=\\dfrac{\\sqrt3}{2}$。",
          "故 $\\oint_\\Gamma=-\\sqrt3\\cdot\\dfrac{\\sqrt3}{2}=-\\dfrac32$。"
        ],
        answer: "$-\\dfrac32$。",
        keyMethod: "斯托克斯公式化为第一类曲面积分；旋度为常向量时只需算点积乘面积。",
        commonError: "把三角形面积按平面直角三角形算成 $\\dfrac12$，漏掉斜置因子 $\\sqrt3$；或右手法则判断反了导致符号错。",
        knowledgePoints: ["斯托克斯公式的三种形式", "斯托克斯公式的应用要点"],
        source: "同济第七版·内容补强"
      }
    ]
  },
  "tj-11-7": {
    cards: [
      {
        id: "tc-tj-11-7-x1",
        sectionId: "tj-11-7",
        kind: "definition",
        title: "数量场、向量场与场线",
        brief: "数量场给每点一个数，向量场给每点一个向量；场线处处与场向量相切。",
        body: [
          "数量场：区域上每点对应一个数值，如温度场 $u(x,y,z)$。向量场：每点对应一个向量，如流速场 $\\vec A=(P,Q,R)$。",
          "场线（向量线）：处处与 $\\vec A$ 相切的曲线，满足 $\\dfrac{dx}{P}=\\dfrac{dy}{Q}=\\dfrac{dz}{R}$，是描绘向量场几何形状的工具。",
          "梯度场：$\\vec A=\\nabla u$ 的场称为保守场（势场），$u$ 为势函数；它必满足 $\\operatorname{rot}\\vec A=\\vec 0$，且场线垂直于等值面 $u=C$。"
        ],
        formulas: [
          "\\frac{dx}{P}=\\frac{dy}{Q}=\\frac{dz}{R}\\quad(\\text{场线方程})"
        ],
        tips: [
          "梯度是数量场向量化的结果，散度与旋度是对向量场再作用一次的结果，三者层次不同。"
        ],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-11-7-x2",
        sectionId: "tj-11-7",
        kind: "formula",
        title: "散度与旋度的运算性质",
        brief: "旋度场无源、梯度场无旋；另有乘积法则与拉普拉斯算子的定义。",
        body: [
          "线性：$\\operatorname{div}(\\alpha\\vec A+\\beta\\vec B)=\\alpha\\operatorname{div}\\vec A+\\beta\\operatorname{div}\\vec B$，旋度同理。",
          "含函数的乘积法则：$\\operatorname{div}(u\\vec A)=u\\operatorname{div}\\vec A+\\nabla u\\cdot\\vec A$，$\\operatorname{rot}(u\\vec A)=u\\operatorname{rot}\\vec A+\\nabla u\\times\\vec A$。",
          "两个恒等式：$\\operatorname{div}(\\operatorname{rot}\\vec A)=0$（旋度场无源），$\\operatorname{rot}(\\operatorname{grad}u)=\\vec 0$（梯度场无旋）；拉普拉斯算子 $\\Delta u=u_{xx}+u_{yy}+u_{zz}=\\operatorname{div}(\\nabla u)$。"
        ],
        formulas: [
          "\\operatorname{div}(\\operatorname{rot}\\vec A)=0,\\qquad \\operatorname{rot}(\\operatorname{grad}u)=\\vec 0"
        ],
        tips: [
          "散度是数量、旋度是向量；写散度时不要带向量记号，两者不能相加。"
        ],
        tags: ["core"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-11-7-x3",
        sectionId: "tj-11-7",
        kind: "theorem",
        title: "无旋场、无源场与势函数",
        brief: "单连通内无旋等价于存在势函数；无源场的通量与所张曲面形状无关。",
        body: [
          "无旋场：在单连通区域内 $\\operatorname{rot}\\vec A=\\vec 0$ 的充要条件是存在 $u$ 使 $\\vec A=\\nabla u$；此时 $\\int_\\Gamma\\vec A\\cdot d\\vec r$ 与路径无关，沿闭曲线的环流量为零。",
          "无源场：$\\operatorname{div}\\vec A=0$ 时通过任一闭曲面的通量为零，通过同一闭曲线所张不同曲面的通量相等。",
          "判定顺序：先算 $\\operatorname{rot}\\vec A$ 判是否有势，再算 $\\operatorname{div}\\vec A$ 判是否有源；两者都为零的场称为调和场，其势函数满足 $\\Delta u=0$。"
        ],
        formulas: [
          "\\operatorname{rot}\\vec A=\\vec 0\\ \\Longleftrightarrow\\ \\vec A=\\nabla u\\quad(\\text{单连通区域})"
        ],
        tips: [
          "有势性的充分性依赖单连通；在挖去一点的区域内可能出现旋度为零却环路积分不为零的情形。"
        ],
        tags: ["difficult"],
        exampleIds: ["te-tj-11-7-x1"],
        source: "同济第七版·内容补强"
      },
      {
        id: "tc-tj-11-7-x4",
        sectionId: "tj-11-7",
        kind: "method",
        title: "计算散度与旋度的规范步骤",
        brief: "散度是三个同变量偏导之和；旋度按行列式展开，注意分量顺序与交叉偏导之差。",
        body: [
          "散度：$\\operatorname{div}\\vec A=P_x+Q_y+R_z$，逐项对相应变量求偏导后相加，结果为数量。",
          "旋度：$\\operatorname{rot}\\vec A=(R_y-Q_z,\\ P_z-R_x,\\ Q_x-P_y)$。可按行列式记忆：第一行 $\\vec i,\\vec j,\\vec k$，第二行是偏导算子，第三行是 $P,Q,R$。",
          "易错处：三个分量都是交叉偏导之差，且顺序固定为第一分量 $R_y-Q_z$、第二分量 $P_z-R_x$、第三分量 $Q_x-P_y$，错位即错号。"
        ],
        formulas: [
          "\\operatorname{rot}\\vec A=\\begin{vmatrix}\\vec i&\\vec j&\\vec k\\\\\\dfrac{\\partial}{\\partial x}&\\dfrac{\\partial}{\\partial y}&\\dfrac{\\partial}{\\partial z}\\\\P&Q&R\\end{vmatrix}"
        ],
        tips: [
          "求旋度前先确认 $P,Q,R$ 各自对应哪个变量方向；把 $\\partial P/\\partial z$ 写成 $\\partial P/\\partial x$ 是常见错。"
        ],
        tags: ["core"],
        source: "同济第七版·内容补强"
      }
    ],
    examples: [
      {
        id: "te-tj-11-7-x1",
        sectionId: "tj-11-7",
        label: "例 2",
        problem: "设 $\\vec A=(yz,zx,xy)$，求 $\\operatorname{div}\\vec A$ 与 $\\operatorname{rot}\\vec A$，判断它是否为保守场，若是则求势函数。",
        approach: [
          "按公式算散度与旋度，注意每个分量对谁求偏导。",
          "旋度为零且在单连通区域，可判定为保守场。",
          "用偏积分（逐次积分再比较）求势函数，并验证梯度。"
        ],
        solution: [
          "$\\operatorname{div}\\vec A=\\dfrac{\\partial(yz)}{\\partial x}+\\dfrac{\\partial(zx)}{\\partial y}+\\dfrac{\\partial(xy)}{\\partial z}=0+0+0=0$，故 $\\vec A$ 是无源场。",
          "$\\operatorname{rot}\\vec A=(R_y-Q_z,\\ P_z-R_x,\\ Q_x-P_y)=(x-x,\\ y-y,\\ z-z)=(0,0,0)$。",
          "旋度为零且区域为全空间（单连通），故 $\\vec A$ 是保守场。",
          "由 $u_x=yz$ 对 $x$ 积分得 $u=xyz+\\varphi(y,z)$；再由 $u_y=xz$ 得 $xz+\\varphi_y=xz$，故 $\\varphi_y=0$。",
          "同理由 $u_z=xy$ 得 $\\varphi_z=0$，故 $\\varphi$ 为常数，可取 $u=xyz$。",
          "校验：$\\nabla(xyz)=(yz,xz,xy)=\\vec A$；又 $\\Delta u=0+0+0=0$，说明这是调和场。"
        ],
        answer: "$\\operatorname{div}\\vec A=0$，$\\operatorname{rot}\\vec A=\\vec 0$；是保守场（同时无源），势函数 $u=xyz$。",
        keyMethod: "先由散度、旋度判定场类型，再用偏积分逐次积分并比较求势函数。",
        commonError: "把旋度分量顺序写乱；或仅凭旋度为零就断言存在势函数而不提区域单连通。",
        knowledgePoints: ["计算散度与旋度的规范步骤", "无旋场、无源场与势函数"],
        source: "同济第七版·内容补强"
      },
      {
        id: "te-tj-11-7-x2",
        sectionId: "tj-11-7",
        label: "例 3",
        problem: "设 $\\vec A=(P,Q,R)$ 具二阶连续偏导，证明 $\\operatorname{div}(\\operatorname{rot}\\vec A)=0$；并对 $\\vec A=(x^2y,\\ y^2z,\\ z^2x)$ 验证该结论。",
        approach: [
          "写出旋度的三个分量，再对它们分别求对应偏导。",
          "展开成六个二阶偏导，利用混合偏导相等两两相消。",
          "代入具体场算出旋度，再验证其散度为零。"
        ],
        solution: [
          "$\\operatorname{rot}\\vec A=(R_y-Q_z,\\ P_z-R_x,\\ Q_x-P_y)$。",
          "$\\operatorname{div}(\\operatorname{rot}\\vec A)=\\dfrac{\\partial}{\\partial x}(R_y-Q_z)+\\dfrac{\\partial}{\\partial y}(P_z-R_x)+\\dfrac{\\partial}{\\partial z}(Q_x-P_y)$。",
          "展开得 $R_{yx}-Q_{zx}+P_{zy}-R_{xy}+Q_{xz}-P_{yz}$。",
          "由二阶偏导连续，$R_{yx}=R_{xy}$、$Q_{zx}=Q_{xz}$、$P_{zy}=P_{yz}$，三对相消，故总和为零。",
          "对 $\\vec A=(x^2y,y^2z,z^2x)$：$\\operatorname{rot}\\vec A=(0-y^2,\\ 0-z^2,\\ 0-x^2)=(-y^2,-z^2,-x^2)$。",
          "$\\operatorname{div}(\\operatorname{rot}\\vec A)=0+0+0=0$，验证成立（另可算得 $\\operatorname{div}\\vec A=2xy+2yz+2zx$，一般不为零）。"
        ],
        answer: "$\\operatorname{div}(\\operatorname{rot}\\vec A)=0$ 对一般场成立；本例 $\\operatorname{rot}\\vec A=(-y^2,-z^2,-x^2)$，其散度确为 $0$。",
        keyMethod: "把散度展开成六个二阶偏导，用混合偏导相等两两相消完成证明。",
        commonError: "把旋度分量的偏导对象弄错（如把 $R_y$ 写成 $R_x$）导致无法相消；或误以为 $\\operatorname{div}\\vec A$ 也应恒为零。",
        knowledgePoints: ["散度与旋度的运算性质", "计算散度与旋度的规范步骤"],
        source: "同济第七版·内容补强"
      }
    ]
  }
}
