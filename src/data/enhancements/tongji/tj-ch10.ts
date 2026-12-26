import type { SectionEnhancementMap } from '../types'

export const tjCh10: SectionEnhancementMap = {
  'tj-10-1': {
    cards: [
      {
        id: 'tc-tj-10-1-x1',
        sectionId: 'tj-10-1',
        kind: 'theorem',
        title: '二重积分的可积条件与性质补充',
        brief: '有界闭区域上连续必可积；另有绝对值不等式、保序性与中值定理。',
        body: [
          '可积性：有界闭区域上的连续函数必可积；分片连续（在有限条曲线上间断）的函数也可积。可积的必要条件是被积函数在区域上有界。',
          '性质补充：$\\left|\\iint_D f\\,d\\sigma\\right|\\le\\iint_D|f|\\,d\\sigma$；若 $f\\le g$，则 $\\iint_D f\\le\\iint_D g$；取 $f=1$ 得 $\\iint_D d\\sigma=S_D$。',
          '中值定理：若 $f$ 在有界闭连通区域 $D$ 上连续，则存在 $(\\xi,\\eta)\\in D$ 使 $\\iint_D f\\,d\\sigma=f(\\xi,\\eta)S_D$，其中 $S_D$ 为区域面积。'
        ],
        formulas: [
          '\\left|\\iint_D f\\,d\\sigma\\right|\\le\\iint_D|f|\\,d\\sigma,\\qquad \\iint_D f\\,d\\sigma=f(\\xi,\\eta)S_D'
        ],
        tips: [
          '中值点只保证在闭区域 $D$ 内，不一定在内部。',
          '估值定理要用被积函数在区域上的最小值与最大值，不能取边界上的值代替。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-10-1-x2',
        sectionId: 'tj-10-1',
        kind: 'method',
        title: '对称性与轮换对称性',
        brief: '区域关于 $x$ 轴对称时，$y$ 的奇函数积分为零；关于 $y=x$ 对称时可交换 $x$ 与 $y$。',
        body: [
          '若 $D$ 关于 $x$ 轴对称，且 $f(x,-y)=-f(x,y)$，则 $\\iint_D f\\,d\\sigma=0$；若 $f$ 关于 $y$ 为偶函数，则积分等于上半区域积分的两倍。关于 $y$ 轴对称时对 $x$ 同理。',
          '若 $D$ 关于直线 $y=x$ 对称，则 $\\iint_D f(x,y)\\,d\\sigma=\\iint_D f(y,x)\\,d\\sigma$，称为轮换对称性，常用来把 $x^2$ 与 $y^2$ 的积分互相替换。',
          '使用前必须同时验证两点：区域具有相应对称性，被积函数具有相应奇偶性，缺一不可。'
        ],
        formulas: [
          '\\iint_D f(x,y)\\,d\\sigma=\\iint_D f(y,x)\\,d\\sigma\\quad(D\\text{ 关于 }y=x\\text{ 对称})'
        ],
        tips: [
          '区域不对称时不能使用对称性，即使被积函数是奇函数。',
          '奇偶性要针对整个被积函数判断，不能只看其中一项。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-10-1-x3',
        sectionId: 'tj-10-1',
        kind: 'definition',
        title: '二重积分的几何与物理意义',
        brief: '$f\\ge0$ 时为曲顶柱体体积；$f$ 为面密度时为薄片质量；$f=1$ 时等于区域面积。',
        body: [
          '几何意义：当 $f(x,y)\\ge0$ 时，$\\iint_D f\\,d\\sigma$ 表示以 $D$ 为底、以 $z=f(x,y)$ 为顶的曲顶柱体体积；$f$ 变号时表示代数体积（$xy$ 面上下部分的体积之差）。',
          '物理意义：若 $f(x,y)$ 是平面薄片的面密度，则积分就是薄片的质量。其他具有可加性的平面分布量也可类似解释。',
          '取 $f\\equiv1$ 得 $\\iint_D d\\sigma=S_D$，这是用二重积分求平面图形面积的方法。'
        ],
        tips: [
          '几何意义中的「体积」是有向的，$f$ 为负的部分要取负号。',
          '物理意义可帮助建立模型，但要注意密度非负才表示质量。'
        ],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-10-1-x4',
        sectionId: 'tj-10-1',
        kind: 'method',
        title: '用中值定理与估值定理求极限',
        brief: '把二重积分写成「函数值 × 面积」，再让区域收缩到一点取极限。',
        body: [
          '典型问题：求 $\\lim_{r\\to0^+}\\frac{1}{\\pi r^2}\\iint_{x^2+y^2\\le r^2}f(x,y)\\,d\\sigma$。由中值定理，积分等于 $f(\\xi,\\eta)\\cdot\\pi r^2$，比值即 $f(\\xi,\\eta)$。',
          '当 $r\\to0$ 时，中值点 $(\\xi,\\eta)$ 到原点的距离不超过 $r$，故趋于原点；再由 $f$ 的连续性，极限为 $f(0,0)$。',
          '估值问题则先求 $f$ 在 $D$ 上的最小值 $m$ 与最大值 $M$，用 $mS_D\\le I\\le MS_D$ 给出范围。'
        ],
        formulas: [
          '\\iint_D f\\,d\\sigma=f(\\xi,\\eta)S_D'
        ],
        tips: [
          '中值定理要求 $f$ 在闭区域上连续，否则不能使用。',
          '面积必须用区域的真实面积，圆域是 $\\pi r^2$，不要写成 $2\\pi r^2$。'
        ],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-10-1-x1',
        sectionId: 'tj-10-1',
        label: '例 2',
        problem: '计算 $\\iint_D(x^3+y^3+2)\\,d\\sigma$，其中 $D:x^2+y^2\\le1$。',
        approach: [
          '观察积分区域关于两个坐标轴都对称。',
          '分别判断 $x^3$、$y^3$ 的奇偶性，利用对称性化简。',
          '常数项的积分等于常数乘区域面积。'
        ],
        solution: [
          '区域 $D$ 是单位圆盘，关于 $y$ 轴对称，也关于 $x$ 轴对称。',
          '$x^3$ 关于 $x$ 为奇函数（$(-x)^3=-x^3$），故 $\\iint_D x^3\\,d\\sigma=0$。',
          '$y^3$ 关于 $y$ 为奇函数，故 $\\iint_D y^3\\,d\\sigma=0$。',
          '常数项：$\\iint_D 2\\,d\\sigma=2S_D=2\\pi$。',
          '所以原积分 $=0+0+2\\pi=2\\pi$。'
        ],
        answer: '$2\\pi$。',
        keyMethod: '对称区域上的奇函数积分为零 + 常数积分等于面积。',
        commonError: '看到 $x^3$ 就说「三次方是奇函数」而不说明关于哪个变量对称；或把单位圆面积写成 $2\\pi$。',
        knowledgePoints: ['对称性与轮换对称性', '二重积分的几何与物理意义'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-10-1-x2',
        sectionId: 'tj-10-1',
        label: '例 3',
        problem: '设 $f$ 在包含原点的某区域上连续，证明 $\\lim_{r\\to0^+}\\dfrac{1}{\\pi r^2}\\iint_{x^2+y^2\\le r^2}f(x,y)\\,d\\sigma=f(0,0)$。',
        approach: [
          '对圆盘上的积分用二重积分中值定理。',
          '把比值化为中值点处的函数值。',
          '说明中值点随 $r\\to0$ 趋于原点，再用连续性取极限。'
        ],
        solution: [
          '记 $D_r=\\{(x,y):x^2+y^2\\le r^2\\}$，其面积为 $\\pi r^2$，且 $f$ 在 $D_r$ 上连续。',
          '由二重积分中值定理，存在 $(\\xi_r,\\eta_r)\\in D_r$，使 $\\iint_{D_r}f\\,d\\sigma=f(\\xi_r,\\eta_r)\\cdot\\pi r^2$。',
          '代入原式：$\\dfrac{1}{\\pi r^2}\\iint_{D_r}f\\,d\\sigma=f(\\xi_r,\\eta_r)$。',
          '因为 $(\\xi_r,\\eta_r)\\in D_r$，所以 $\\sqrt{\\xi_r^2+\\eta_r^2}\\le r$，当 $r\\to0^+$ 时 $(\\xi_r,\\eta_r)\\to(0,0)$。',
          '由 $f$ 在原点连续，$\\lim_{r\\to0^+}f(\\xi_r,\\eta_r)=f(0,0)$。',
          '故原极限等于 $f(0,0)$。'
        ],
        answer: '极限为 $f(0,0)$。',
        keyMethod: '二重积分中值定理 + 中值点收敛 + 连续性。',
        commonError: '把中值点当作固定的 $(0,0)$ 直接代入；或忽略说明中值点随 $r$ 变化趋于原点。',
        knowledgePoints: ['用中值定理与估值定理求极限', '二重积分的可积条件与性质补充'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-10-2': {
    cards: [
      {
        id: 'tc-tj-10-2-x1',
        sectionId: 'tj-10-2',
        kind: 'method',
        title: '交换积分次序的步骤',
        brief: '由积分限画出区域，再按另一方向重新定限；被积函数对某变量不可积时必须换序。',
        body: [
          '步骤：先由内层积分限写出区域的上下（或左右）边界，画出草图；再改为先对另一变量积分，重新写出外层与内层限。',
          '若区域不是 X 型或 Y 型，要先用平行于坐标轴的直线把它分成若干块，分别换序后相加。',
          '典型情形：$\\int_0^1dx\\int_x^1e^{y^2}dy$ 中 $e^{y^2}$ 对 $y$ 不可积，换序为 $\\int_0^1dy\\int_0^ye^{y^2}dx$ 后可算。'
        ],
        formulas: [
          '\\int_0^1dx\\int_x^1f(x,y)\\,dy=\\int_0^1dy\\int_0^yf(x,y)\\,dx'
        ],
        tips: [
          '不画图就换序，极易把上下限写反。',
          '换序后内层变量的范围可以含外层变量，外层变量必须是常数限。'
        ],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-10-2-x2',
        sectionId: 'tj-10-2',
        kind: 'method',
        title: '选择坐标系与积分次序',
        brief: '圆、环、扇形或含 $x^2+y^2$ 用极坐标；矩形、直线边界用直角坐标。',
        body: [
          '看区域形状：圆、扇形、环形优先极坐标；由直线围成的多边形用直角坐标更简单。',
          '看被积函数：含 $x^2+y^2$、$e^{x^2+y^2}$、$\\frac{1}{\\sqrt{x^2+y^2}}$ 时极坐标能化简；若某一变量单独出现且不可积（如 $e^{y^2}$），应交换积分次序。',
          '次序选择的标准是「内层积分能算出」。先积的变量若积不出来，立即换序或换坐标系。'
        ],
        tips: [
          '不要盲目使用极坐标，直角坐标能算时往往更快。',
          '极坐标要求区域能用 $\\rho$ 的上下限统一表示，否则要分块。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-10-2-x3',
        sectionId: 'tj-10-2',
        kind: 'formula',
        title: '极坐标积分限的确定',
        brief: '用从原点出发的射线扫过区域：$\\theta$ 定范围，$\\rho$ 从入口到出口。',
        body: [
          '步骤：画区域，从原点引射线，确定射线能扫到的角度范围 $[\\alpha,\\beta]$；再对固定 $\\theta$，求射线与边界的两个交点，得到 $\\rho$ 的上下限。',
          '例如圆 $x^2+y^2=2x$ 化为 $\\rho=2\\cos\\theta$，区域在其内部时 $0\\le\\rho\\le2\\cos\\theta$，$\\theta\\in\\left[-\\frac{\\pi}{2},\\frac{\\pi}{2}\\right]$。',
          '若原点在区域外部，$\\rho$ 的下限一般不是 $0$，需要由边界方程解出。心脏线 $r=a(1+\\cos\\theta)$ 一类曲线同样按射线法定限。'
        ],
        formulas: [
          'x^2+y^2=2x\\ \\Longrightarrow\\ \\rho=2\\cos\\theta'
        ],
        tips: [
          '射线必须从原点出发，否则角度范围会算错。',
          '角度范围的端点由曲线在原点处的切线或区域边界确定。'
        ],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-10-2-x4',
        sectionId: 'tj-10-2',
        kind: 'method',
        title: '分块积分与绝对值被积函数',
        brief: '被积函数含绝对值、$\\max$、$\\min$ 时，按分界线把区域分块后分别积分。',
        body: [
          '含绝对值时先令绝对值内表达式为零，得到一条分界线，把区域分成正负两块，在每块上去掉绝对值。',
          '含 $\\max$、$\\min$ 时先比较两个曲面的大小，交线就是分块边界。',
          '分块后逐块定限、逐块积分，最后相加；画图并标出每块的范围是避免遗漏的关键。'
        ],
        tips: [
          '分块边界必须写清楚，否则容易漏块或重复计算。',
          '去掉绝对值后要检查符号，不要把负值部分直接丢掉。'
        ],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-10-2-x1',
        sectionId: 'tj-10-2',
        label: '例 3',
        problem: '计算 $I=\\int_0^1dx\\int_x^1e^{y^2}\\,dy$。',
        approach: [
          '先看内层积分：$e^{y^2}$ 对 $y$ 没有初等原函数，必须交换次序。',
          '由积分限写出区域：$0\\le x\\le1$，$x\\le y\\le1$。',
          '改写成先对 $x$ 积分：$0\\le y\\le1$，$0\\le x\\le y$。'
        ],
        solution: [
          '积分区域 $D$ 由 $y=x$、$y=1$、$x=0$ 围成，即三角形 $0\\le y\\le1$，$0\\le x\\le y$。',
          '交换次序：$I=\\int_0^1dy\\int_0^ye^{y^2}\\,dx$。',
          '内层积分：$\\int_0^ye^{y^2}\\,dx=ye^{y^2}$。',
          '外层积分：$I=\\int_0^1ye^{y^2}\\,dy$。',
          '令 $u=y^2$，$du=2y\\,dy$，得 $I=\\dfrac12\\int_0^1e^u\\,du=\\dfrac12(e-1)$。',
          '故 $I=\\dfrac{e-1}{2}$。'
        ],
        answer: '$\\dfrac{e-1}{2}$。',
        keyMethod: '交换积分次序，使内层变为对 $x$ 积分。',
        commonError: '强行对 $e^{y^2}$ 求原函数；或换序后把 $x$ 的范围写成 $0\\le x\\le1$。',
        knowledgePoints: ['交换积分次序的步骤', '选择坐标系与积分次序'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-10-2-x2',
        sectionId: 'tj-10-2',
        label: '例 4',
        problem: '计算 $\\iint_D\\sqrt{x^2+y^2}\\,d\\sigma$，其中 $D:x^2+y^2\\le2x$。',
        approach: [
          '区域是圆，被积函数含 $x^2+y^2$，改用极坐标。',
          '把边界 $x^2+y^2=2x$ 化为 $\\rho=2\\cos\\theta$，确定角度范围。',
          '按 $\\rho$ 从 $0$ 到 $2\\cos\\theta$ 积分。'
        ],
        solution: [
          '配方得 $(x-1)^2+y^2\\le1$，区域是以 $(1,0)$ 为圆心、半径为 $1$ 的圆。',
          '令 $x=\\rho\\cos\\theta$、$y=\\rho\\sin\\theta$，边界方程化为 $\\rho^2=2\\rho\\cos\\theta$，即 $\\rho=2\\cos\\theta$。',
          '区域对应 $-\\dfrac{\\pi}{2}\\le\\theta\\le\\dfrac{\\pi}{2}$，$0\\le\\rho\\le2\\cos\\theta$；被积函数化为 $\\rho$，面积元素为 $\\rho\\,d\\rho\\,d\\theta$。',
          '原式 $=\\int_{-\\pi/2}^{\\pi/2}d\\theta\\int_0^{2\\cos\\theta}\\rho\\cdot\\rho\\,d\\rho$。',
          '内层积分：$\\int_0^{2\\cos\\theta}\\rho^2\\,d\\rho=\\dfrac{8}{3}\\cos^3\\theta$。',
          '原式 $=\\dfrac83\\int_{-\\pi/2}^{\\pi/2}\\cos^3\\theta\\,d\\theta=\\dfrac{16}{3}\\int_0^{\\pi/2}\\cos^3\\theta\\,d\\theta=\\dfrac{16}{3}\\cdot\\dfrac23=\\dfrac{32}{9}$。'
        ],
        answer: '$\\dfrac{32}{9}$。',
        keyMethod: '极坐标定限：$\\rho$ 从 $0$ 到 $2\\cos\\theta$，利用偶函数化简。',
        commonError: '把角度范围写成 $[0,2\\pi]$；或把面积元素写成 $d\\rho\\,d\\theta$，漏掉因子 $\\rho$。',
        knowledgePoints: ['极坐标积分限的确定', '选择坐标系与积分次序'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-10-3': {
    cards: [
      {
        id: 'tc-tj-10-3-x1',
        sectionId: 'tj-10-3',
        kind: 'method',
        title: '投影法与截面法的选择',
        brief: '投影法「先一后二」适合上下曲面简单；截面法「先二后一」适合 $f$ 只含 $z$ 或截面面积易求。',
        body: [
          '投影法：先对 $z$ 积分，$\\iiint_\\Omega f\\,dv=\\iint_{D_{xy}}d\\sigma\\int_{z_1(x,y)}^{z_2(x,y)}f\\,dz$。要求平行于 $z$ 轴的直线与区域边界至多交于两点，否则要分块。',
          '截面法：先对 $x,y$ 积分，$\\iiint_\\Omega f\\,dv=\\int_c^d dz\\iint_{D_z}f\\,d\\sigma$。当被积函数只含 $z$，或截面 $D_z$ 是圆、矩形等容易求积分的区域时特别方便。',
          '选择依据：看哪个方向穿线简单、内层积分容易算。旋转体、被积函数只含 $z$ 的情形优先截面法；一般情形优先投影法。'
        ],
        formulas: [
          '\\iiint_\\Omega f\\,dv=\\iint_{D_{xy}}d\\sigma\\int_{z_1}^{z_2}f\\,dz=\\int_c^d dz\\iint_{D_z}f\\,d\\sigma'
        ],
        tips: [
          '投影法要求每条竖线与边界至多两个交点，否则必须把投影区域分块。',
          '截面法中 $D_z$ 的边界随 $z$ 变化，不能当成固定区域。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-10-3-x2',
        sectionId: 'tj-10-3',
        kind: 'method',
        title: '柱坐标与球坐标的定限步骤',
        brief: '柱坐标看投影与高度；球坐标看射线与原点，$\\varphi$ 从正 $z$ 轴算起。',
        body: [
          '柱坐标：先把投影 $D_{xy}$ 用极坐标定限，再写 $z$ 的上下界，$dv=\\rho\\,d\\rho\\,d\\theta\\,dz$。适合圆柱、圆锥、旋转抛物面等绕 $z$ 轴对称的区域。',
          '球坐标：从原点引射线，$\\theta$ 是 $xy$ 面内的方位角，$\\varphi$ 是与正 $z$ 轴的夹角（$0\\le\\varphi\\le\\pi$），$dv=r^2\\sin\\varphi\\,dr\\,d\\varphi\\,d\\theta$。',
          '常见对应：球面 $x^2+y^2+z^2=R^2$ 对应 $r=R$；上半球对应 $0\\le\\varphi\\le\\frac{\\pi}{2}$；锥面 $z=\\sqrt{x^2+y^2}$ 对应 $\\varphi=\\frac{\\pi}{4}$。'
        ],
        formulas: [
          'z=\\sqrt{x^2+y^2}\\ \\Longrightarrow\\ \\varphi=\\frac{\\pi}{4},\\qquad x^2+y^2+z^2=R^2\\ \\Longrightarrow\\ r=R'
        ],
        tips: [
          '$\\varphi$ 与 $\\theta$ 的含义不能颠倒，$\\varphi$ 从 $z$ 轴量起。',
          '球坐标体积元中有 $r^2\\sin\\varphi$，漏掉它是最常见的错误。'
        ],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-10-3-x3',
        sectionId: 'tj-10-3',
        kind: 'method',
        title: '对称性在三重积分中的应用',
        brief: '区域关于坐标面对称时奇函数分量为零；轮换对称可把 $x^2,y^2,z^2$ 的积分互相替换。',
        body: [
          '若 $\\Omega$ 关于 $z=0$ 对称，且 $f$ 关于 $z$ 为奇函数，则 $\\iiint_\\Omega f\\,dv=0$；若 $f$ 关于 $z$ 为偶函数，则积分等于上半区域的两倍。关于其他坐标面同理。',
          '若 $\\Omega$ 关于 $x,y,z$ 具有轮换对称性（如球体、立方体），则 $\\iiint x^2\\,dv=\\iiint y^2\\,dv=\\iiint z^2\\,dv=\\frac13\\iiint(x^2+y^2+z^2)\\,dv$。',
          '常见用法：求球体上的 $\\iiint(x^2+2y^2+3z^2)\\,dv$ 时，先用轮换对称把三项统一为 $\\iiint z^2\\,dv$，再乘系数和。'
        ],
        formulas: [
          '\\iiint_\\Omega x^2\\,dv=\\iiint_\\Omega y^2\\,dv=\\iiint_\\Omega z^2\\,dv=\\frac13\\iiint_\\Omega(x^2+y^2+z^2)\\,dv'
        ],
        tips: [
          '$x^2$ 关于 $x$ 是偶函数，不能当作奇函数消去。',
          '轮换对称要求区域在交换变量后保持不变，半球体不满足关于 $z$ 的轮换。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-10-3-x4',
        sectionId: 'tj-10-3',
        kind: 'formula',
        title: '体积元素与雅可比记忆',
        brief: '柱坐标体积元含 $\\rho$，球坐标体积元含 $r^2\\sin\\varphi$，可用来验证球体积。',
        body: [
          '柱坐标变换 $(x,y,z)=(\\rho\\cos\\theta,\\rho\\sin\\theta,z)$ 的雅可比行列式为 $\\rho$，故 $dv=\\rho\\,d\\rho\\,d\\theta\\,dz$。',
          '球坐标变换的雅可比行列式为 $r^2\\sin\\varphi$，故 $dv=r^2\\sin\\varphi\\,dr\\,d\\varphi\\,d\\theta$。其中 $r^2$ 来自径向伸缩，$\\sin\\varphi$ 来自纬向弧长缩短。',
          '记忆口诀：柱坐标「多一个 $\\rho$」，球坐标「多一个 $r^2\\sin\\varphi$」。用单位球体积 $\\frac{4\\pi R^3}{3}$ 可快速校验公式。'
        ],
        formulas: [
          'dv=\\rho\\,d\\rho\\,d\\theta\\,dz\\quad(\\text{柱}),\\qquad dv=r^2\\sin\\varphi\\,dr\\,d\\varphi\\,d\\theta\\quad(\\text{球})'
        ],
        tips: [
          '柱坐标的 $\\rho$ 与球坐标的 $r$ 不是同一个量，不要混用。',
          '球坐标中 $\\varphi$ 的范围是 $[0,\\pi]$，不是 $[0,2\\pi]$。'
        ],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-10-3-x1',
        sectionId: 'tj-10-3',
        label: '例 2',
        problem: '计算 $\\iiint_\\Omega z\\,dv$，其中 $\\Omega$ 由旋转抛物面 $z=x^2+y^2$ 与平面 $z=4$ 围成。',
        approach: [
          '区域绕 $z$ 轴对称，用柱坐标。',
          '投影为圆 $x^2+y^2\\le4$，故 $0\\le\\rho\\le2$，$0\\le\\theta\\le2\\pi$。',
          '$z$ 从抛物面 $\\rho^2$ 到平面 $4$。'
        ],
        solution: [
          '用柱坐标：$x^2+y^2=\\rho^2$，$dv=\\rho\\,d\\rho\\,d\\theta\\,dz$。',
          '区域表示为 $0\\le\\theta\\le2\\pi$，$0\\le\\rho\\le2$，$\\rho^2\\le z\\le4$。',
          '原式 $=\\int_0^{2\\pi}d\\theta\\int_0^2\\rho\\,d\\rho\\int_{\\rho^2}^{4}z\\,dz$。',
          '内层积分：$\\int_{\\rho^2}^{4}z\\,dz=\\dfrac{16-\\rho^4}{2}$。',
          '原式 $=2\\pi\\int_0^2\\rho\\cdot\\dfrac{16-\\rho^4}{2}\\,d\\rho=\\pi\\int_0^2(16\\rho-\\rho^5)\\,d\\rho$。',
          '计算：$\\pi\\left[8\\rho^2-\\dfrac{\\rho^6}{6}\\right]_0^2=\\pi\\left(32-\\dfrac{64}{6}\\right)=\\pi\\cdot\\dfrac{64}{3}=\\dfrac{64\\pi}{3}$。'
        ],
        answer: '$\\dfrac{64\\pi}{3}$。',
        keyMethod: '柱坐标定限：$z$ 从 $\\rho^2$ 到 $4$，再对 $\\rho$ 积分。',
        commonError: '把 $z$ 的下限写成 $0$；或漏掉柱坐标体积元素中的 $\\rho$。',
        knowledgePoints: ['柱坐标与球坐标的定限步骤', '体积元素与雅可比记忆'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-10-3-x2',
        sectionId: 'tj-10-3',
        label: '例 3',
        problem: '计算 $\\iiint_\\Omega(x^2+2y^2+3z^2)\\,dv$，其中 $\\Omega:x^2+y^2+z^2\\le1$。',
        approach: [
          '单位球关于三个坐标具有轮换对称性，三个平方项的积分相等。',
          '把三项合并为 $6\\iiint_\\Omega z^2\\,dv$。',
          '用球坐标计算 $\\iiint_\\Omega z^2\\,dv$。'
        ],
        solution: [
          '单位球 $\\Omega$ 关于 $x,y,z$ 轮换对称，故 $\\iiint_\\Omega x^2\\,dv=\\iiint_\\Omega y^2\\,dv=\\iiint_\\Omega z^2\\,dv$。',
          '于是原式 $=(1+2+3)\\iiint_\\Omega z^2\\,dv=6\\iiint_\\Omega z^2\\,dv$。',
          '用球坐标：$z=r\\cos\\varphi$，$dv=r^2\\sin\\varphi\\,dr\\,d\\varphi\\,d\\theta$，$0\\le r\\le1$，$0\\le\\varphi\\le\\pi$，$0\\le\\theta\\le2\\pi$。',
          '$\\iiint_\\Omega z^2\\,dv=\\int_0^{2\\pi}d\\theta\\int_0^{\\pi}\\cos^2\\varphi\\sin\\varphi\\,d\\varphi\\int_0^1r^4\\,dr$。',
          '计算：$\\int_0^1r^4dr=\\dfrac15$，$\\int_0^{\\pi}\\cos^2\\varphi\\sin\\varphi\\,d\\varphi=\\dfrac23$，故 $\\iiint_\\Omega z^2\\,dv=2\\pi\\cdot\\dfrac23\\cdot\\dfrac15=\\dfrac{4\\pi}{15}$。',
          '原式 $=6\\cdot\\dfrac{4\\pi}{15}=\\dfrac{8\\pi}{5}$。'
        ],
        answer: '$\\dfrac{8\\pi}{5}$。',
        keyMethod: '轮换对称合并三项 + 球坐标计算 $\\iiint z^2\\,dv$。',
        commonError: '直接把 $x^2+2y^2+3z^2$ 的和当作 $6x^2$ 或 $6r^2$；或在球坐标中漏掉 $\\sin\\varphi$。',
        knowledgePoints: ['对称性在三重积分中的应用', '柱坐标与球坐标的定限步骤'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-10-4': {
    cards: [
      {
        id: 'tc-tj-10-4-x1',
        sectionId: 'tj-10-4',
        kind: 'formula',
        title: '曲面面积公式与投影条件',
        brief: '$S=\\iint_D\\sqrt{1+z_x^2+z_y^2}\\,d\\sigma$，要求曲面在投影区域上单值且不重叠。',
        body: [
          '设曲面由 $z=f(x,y)$ 给出，在 $D$ 上有连续偏导数，则 $S=\\iint_D\\sqrt{1+f_x^2+f_y^2}\\,d\\sigma$，其中 $D$ 是曲面在 $xy$ 面上的投影。',
          '若投影到 $yz$ 面或 $zx$ 面更方便，可改用 $S=\\iint\\sqrt{1+x_y^2+x_z^2}\\,dy\\,dz$ 等对应公式。',
          '使用前提：曲面在所选投影区域内是单值的，且不同点不投影到同一处；若出现重叠，要把曲面分片或换投影面。'
        ],
        formulas: [
          'S=\\iint_D\\sqrt{1+z_x^2+z_y^2}\\,d\\sigma'
        ],
        tips: [
          '被积函数是 $\\sqrt{1+z_x^2+z_y^2}$，不是 $1$；漏掉偏导数会把曲面当成平面。',
          '投影重叠时直接积分会重复计算，必须先分片。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-10-4-x2',
        sectionId: 'tj-10-4',
        kind: 'formula',
        title: '质心、形心与转动惯量',
        brief: '$\\bar x=\\frac{\\iint x\\rho\\,d\\sigma}{\\iint\\rho\\,d\\sigma}$；转动惯量按到轴距离的平方加权。',
        body: [
          '平面薄片（面密度 $\\rho$）的质心：$\\bar x=\\dfrac{\\iint_D x\\rho\\,d\\sigma}{\\iint_D\\rho\\,d\\sigma}$，$\\bar y=\\dfrac{\\iint_D y\\rho\\,d\\sigma}{\\iint_D\\rho\\,d\\sigma}$；均匀薄片取 $\\rho=1$ 即得形心。',
          '转动惯量：对 $x$ 轴 $I_x=\\iint_D y^2\\rho\\,d\\sigma$，对 $y$ 轴 $I_y=\\iint_D x^2\\rho\\,d\\sigma$，对原点 $I_O=\\iint_D(x^2+y^2)\\rho\\,d\\sigma$。',
          '空间立体同理：$I_z=\\iiint_\\Omega(x^2+y^2)\\rho\\,dv$，$I_x=\\iiint_\\Omega(y^2+z^2)\\rho\\,dv$，分母是总质量。'
        ],
        formulas: [
          '\\bar x=\\frac{\\iint_D x\\rho\\,d\\sigma}{\\iint_D\\rho\\,d\\sigma},\\qquad I_x=\\iint_D y^2\\rho\\,d\\sigma',
          'I_z=\\iiint_\\Omega(x^2+y^2)\\rho\\,dv'
        ],
        tips: [
          '转动惯量中是距离的平方，不能写成一次方。',
          '均匀物体的形心与密度无关，可直接令 $\\rho=1$。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-10-4-x3',
        sectionId: 'tj-10-4',
        kind: 'method',
        title: '曲面面积的计算策略',
        brief: '选投影面使被积函数简单、投影区域规则，再用对称性与极坐标化简。',
        body: [
          '第一步选投影面：比较曲面在三个坐标面上的投影，选不重叠且投影区域最简单的一个。球面、柱面往往需要分片。',
          '第二步化简被积函数：$\\sqrt{1+z_x^2+z_y^2}$ 常能整理成简单表达式（如锥面为常数 $\\sqrt2$）。',
          '第三步定限积分：投影是圆或扇形时用极坐标；曲面关于坐标面对称时可只算一半再乘 $2$。'
        ],
        tips: [
          '投影区域由曲面与另一曲面的交线决定，先求交线再定限。',
          '对称性使用前确认曲面片本身也对称。'
        ],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-10-4-x4',
        sectionId: 'tj-10-4',
        kind: 'formula',
        title: '薄片对质点的引力分量',
        brief: '引力按 $dF=k\\frac{m\\rho\\,d\\sigma}{r^2}$ 计算，分量中分母出现 $r^3$。',
        body: [
          '设薄片在 $D$ 上面密度为 $\\rho(x,y)$，质点 $P(x_0,y_0)$ 质量为 $m$，则引力在 $x$ 方向的分量为 $F_x=km\\iint_D\\dfrac{\\rho(x-x_0)}{r^3}\\,d\\sigma$，其中 $r=\\sqrt{(x-x_0)^2+(y-y_0)^2}$。',
          '引力是矢量，必须先分解再积分；$y$ 方向分量把分子换成 $y-y_0$。',
          '若薄片与质点位置具有对称性，某些方向的分量可由对称性直接判断为零，减少计算。'
        ],
        formulas: [
          'F_x=km\\iint_D\\frac{\\rho(x-x_0)}{r^3}\\,d\\sigma,\\quad r=\\sqrt{(x-x_0)^2+(y-y_0)^2}'
        ],
        tips: [
          '分量公式分母是 $r^3$（单位向量中有一个 $r$），不是 $r^2$。',
          '引力方向由坐标差决定，符号不能丢。'
        ],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-10-4-x1',
        sectionId: 'tj-10-4',
        label: '例 2',
        problem: '求锥面 $z=\\sqrt{x^2+y^2}$ 被柱面 $x^2+y^2=2x$ 所截部分的面积。',
        approach: [
          '曲面为锥面，先在 $xy$ 面上确定投影区域。',
          '计算 $z_x$、$z_y$，化简面积元素。',
          '投影是圆，用面积公式直接乘圆面积。'
        ],
        solution: [
          '曲面在 $xy$ 面上的投影为柱面内部区域 $D:x^2+y^2\\le2x$，即 $(x-1)^2+y^2\\le1$。',
          '对 $z=\\sqrt{x^2+y^2}$ 求偏导：$z_x=\\dfrac{x}{\\sqrt{x^2+y^2}}$，$z_y=\\dfrac{y}{\\sqrt{x^2+y^2}}$。',
          '计算 $1+z_x^2+z_y^2=1+\\dfrac{x^2+y^2}{x^2+y^2}=2$，故面积元素为 $\\sqrt2\\,d\\sigma$。',
          '投影区域是半径为 $1$ 的圆，面积 $S_D=\\pi$。',
          '所以 $S=\\iint_D\\sqrt2\\,d\\sigma=\\sqrt2\\cdot\\pi$。'
        ],
        answer: '$S=\\sqrt2\\,\\pi$。',
        keyMethod: '锥面面积元素为常数 $\\sqrt2\\,d\\sigma$，再乘投影面积。',
        commonError: '把面积元素写成 $d\\sigma$，忘记乘 $\\sqrt2$；或把投影面积算成 $2\\pi$。',
        knowledgePoints: ['曲面面积公式与投影条件', '曲面面积的计算策略'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-10-4-x2',
        sectionId: 'tj-10-4',
        label: '例 3',
        problem: '设 $\\Omega$ 为上半球体 $x^2+y^2+z^2\\le R^2$，$z\\ge0$，密度均匀。求其形心的 $z$ 坐标与绕 $z$ 轴的转动惯量。',
        approach: [
          '先求体积作为质量（取密度为 $1$）。',
          '用球坐标计算 $\\iiint_\\Omega z\\,dv$，除以体积得 $\\bar z$。',
          '转动惯量 $I_z=\\iiint_\\Omega(x^2+y^2)\\,dv$，在球坐标下 $x^2+y^2=r^2\\sin^2\\varphi$。'
        ],
        solution: [
          '上半球体积 $V=\\dfrac{2}{3}\\pi R^3$，取密度为 $1$ 时质量 $M=V$。',
          '用球坐标：$z=r\\cos\\varphi$，$dv=r^2\\sin\\varphi\\,dr\\,d\\varphi\\,d\\theta$，$0\\le r\\le R$，$0\\le\\varphi\\le\\dfrac{\\pi}{2}$，$0\\le\\theta\\le2\\pi$。',
          '$\\iiint_\\Omega z\\,dv=\\int_0^{2\\pi}d\\theta\\int_0^{\\pi/2}\\cos\\varphi\\sin\\varphi\\,d\\varphi\\int_0^Rr^3dr=2\\pi\\cdot\\dfrac12\\cdot\\dfrac{R^4}{4}=\\dfrac{\\pi R^4}{4}$。',
          '故 $\\bar z=\\dfrac{\\pi R^4/4}{2\\pi R^3/3}=\\dfrac{3R}{8}$。',
          '$I_z=\\iiint_\\Omega(x^2+y^2)\\,dv=\\int_0^{2\\pi}d\\theta\\int_0^{\\pi/2}\\sin^3\\varphi\\,d\\varphi\\int_0^Rr^4dr$。',
          '计算得 $I_z=2\\pi\\cdot\\dfrac23\\cdot\\dfrac{R^5}{5}=\\dfrac{4\\pi R^5}{15}$。'
        ],
        answer: '$\\bar z=\\dfrac{3R}{8}$，$I_z=\\dfrac{4\\pi R^5}{15}$（密度为 $1$ 时）。',
        keyMethod: '球坐标计算一阶矩与二阶矩，分别除以质量。',
        commonError: '把半球形心直接当成球心 $z=0$；或计算 $I_z$ 时误用 $x^2+y^2+z^2=r^2$ 代替 $r^2\\sin^2\\varphi$。',
        knowledgePoints: ['质心、形心与转动惯量'],
        source: '同济第七版·内容补强'
      }
    ]
  }
}
