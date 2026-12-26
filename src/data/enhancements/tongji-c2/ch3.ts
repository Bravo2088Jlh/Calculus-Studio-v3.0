import type { SectionEnhancementMap } from '../types'

export const tjC2Ch3: SectionEnhancementMap = {
  'tj-3-1': {
    examples: [
      {
        id: 'te-tj-3-1-c2-1',
        sectionId: 'tj-3-1',
        label: '例 4',
        problem: '证明：对任意实数 $a,b$，有 $|\\arctan a-\\arctan b|\\le|a-b|$。',
        approach: [
          '$a=b$ 时显然成立；$a\\neq b$ 时在两端点之间使用拉格朗日中值定理。',
          '利用 $(\\arctan x)^{\\prime}=\\dfrac1{1+x^{2}}\\le1$ 放大。'
        ],
        solution: [
          '若 $a=b$，不等式显然成立。若 $a\\neq b$，不妨设 $a<b$。令 $f(x)=\\arctan x$，它在 $[a,b]$ 上连续、在 $(a,b)$ 内可导。',
          '由拉格朗日中值定理，存在 $\\xi\\in(a,b)$ 使 $\\arctan b-\\arctan a=\\dfrac{b-a}{1+\\xi^{2}}$。',
          '因为 $0<\\dfrac1{1+\\xi^{2}}\\le1$，所以 $|\\arctan b-\\arctan a|=\\dfrac{|b-a|}{1+\\xi^{2}}\\le|b-a|$。$a>b$ 时交换 $a,b$ 同理。'
        ],
        answer: '$|\\arctan a-\\arctan b|\\le|a-b|$。',
        keyMethod: '对差商型不等式使用拉格朗日中值定理，再用导数有界放大',
        commonError: '不讨论 $a=b$ 的情形；或把 $\\xi$ 误写成端点，直接用 $\\arctan$ 的单调性而得不到定量估计。',
        knowledgePoints: ['拉格朗日中值定理', '导数符号、常数与增量估计'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-3-2': {
    examples: [
      {
        id: 'te-tj-3-2-c2-1',
        sectionId: 'tj-3-2',
        label: '例 5',
        problem: '求 $\\lim\\limits_{x\\to0}\\dfrac{\\tan x-x}{x^{3}}$。',
        approach: [
          '分子、分母都趋于零，符合 $\\dfrac00$ 型，先尝试洛必达法则。',
          '求导后出现 $\\tan^{2}x$，可再用一次洛必达或等价无穷小。'
        ],
        solution: [
          '原式为 $\\dfrac00$ 型。由洛必达法则，原式 $=\\lim\\limits_{x\\to0}\\dfrac{\\sec^{2}x-1}{3x^{2}}=\\lim\\limits_{x\\to0}\\dfrac{\\tan^{2}x}{3x^{2}}$。',
          '再用 $\\tan x\\sim x$，得 $\\lim\\limits_{x\\to0}\\dfrac{x^{2}}{3x^{2}}=\\dfrac13$。',
          '也可继续洛必达：$\\lim\\limits_{x\\to0}\\dfrac{2\\tan x\\sec^{2}x}{6x}=\\lim\\limits_{x\\to0}\\dfrac{\\sec^{2}x}{3}\\cdot\\dfrac{\\tan x}{x}=\\dfrac13$。'
        ],
        answer: '$\\dfrac13$。',
        keyMethod: '洛必达一次后及时用等价无穷小化简，避免高阶求导',
        commonError: '把 $\\sec^{2}x-1$ 误写成 $\\tan x$（漏平方），导致极限算成 $0$。',
        knowledgePoints: ['洛必达法则', '未定式化简的优先次序'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-3-3': {
    examples: [
      {
        id: 'te-tj-3-3-c2-1',
        sectionId: 'tj-3-3',
        label: '例 4',
        problem: '求 $\\lim\\limits_{x\\to0}\\dfrac{e^{x}\\sin x-x(1+x)}{x^{3}}$。',
        approach: [
          '分子是“乘积减多项式”，用麦克劳林展开到 $x^{3}$，使低阶项完全抵消。',
          '$e^{x}$ 展开到 $x^{3}$，$\\sin x$ 展开到 $x^{3}$，相乘后只保留不超过 $x^{3}$ 的项。'
        ],
        solution: [
          '$e^{x}=1+x+\\dfrac{x^{2}}2+\\dfrac{x^{3}}6+o(x^{3})$，$\\sin x=x-\\dfrac{x^{3}}6+o(x^{3})$。',
          '$e^{x}\\sin x=x+x^{2}+\\left(\\dfrac12-\\dfrac16\\right)x^{3}+o(x^{3})=x+x^{2}+\\dfrac{x^{3}}3+o(x^{3})$。',
          '于是 $e^{x}\\sin x-x(1+x)=\\dfrac{x^{3}}3+o(x^{3})$，原式 $=\\lim\\limits_{x\\to0}\\dfrac{\\frac{x^{3}}3+o(x^{3})}{x^{3}}=\\dfrac13$。'
        ],
        answer: '$\\dfrac13$。',
        keyMethod: '乘积型函数展开到首个不被抵消的幂次，再比较系数',
        commonError: '$\\sin x$ 只展开到 $x$，得到 $e^{x}\\sin x\\approx x+x^{2}+x^{3}/2$，从而把极限误算成 $1/2$。',
        knowledgePoints: ['泰勒中值定理', '常用麦克劳林展开式', '求极限时展开到几阶'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-3-4': {
    cards: [
      {
        id: 'tc-tj-3-4-c2-1',
        sectionId: 'tj-3-4',
        kind: 'method',
        title: '拐点判定的三处易错',
        brief: '$f^{\\prime\\prime}=0$ 只是候选条件；二阶导数不存在的点也要检查；拐点是曲线上的点而非横坐标。',
        body: [
          '拐点的必要条件是二阶导数在两侧变号，而不是 $f^{\\prime\\prime}(x_0)=0$。$f(x)=x^{4}$ 在 $0$ 处 $f^{\\prime\\prime}(0)=0$，但 $f^{\\prime\\prime}=12x^{2}\\ge0$ 不变号，故 $0$ 不是拐点。',
          '二阶导数不存在的点也可能是拐点。$f(x)=\\sqrt[3]{x}$ 在 $0$ 处 $f^{\\prime\\prime}$ 不存在，但 $f^{\\prime\\prime}(x)=-\\dfrac2{9x^{5/3}}$ 在 $x<0$ 为正、$x>0$ 为负，两侧变号，故 $(0,0)$ 是拐点。',
          '拐点是曲线上的点 $(x_0,f(x_0))$，答题时不能只写 $x=x_0$。另外，凹凸性按同济教材约定：$f^{\\prime\\prime}<0$ 为凸，$f^{\\prime\\prime}>0$ 为凹，与部分教材相反，判断题要按题目所用约定作答。'
        ],
        tips: [
          '先列 $f^{\\prime\\prime}=0$ 与 $f^{\\prime\\prime}$ 不存在的点，再用两侧符号表判定。',
          '写拐点必须带纵坐标；写凹凸区间只写横坐标范围。'
        ],
        tags: ['difficult'],
        source: '同济第七版·C.2 深度扩充'
      }
    ],
    examples: [
      {
        id: 'te-tj-3-4-c2-1',
        sectionId: 'tj-3-4',
        label: '例 4',
        problem: '利用曲线的凹凸性证明：当 $x>0$ 时，$\\ln x\\le x-1$，并指出等号成立的条件。',
        approach: [
          '$\\ln x$ 在 $(0,+\\infty)$ 上二阶导数恒负，曲线为凸。',
          '凸曲线位于其任一点切线的下方；取切点 $x=1$ 写出切线。'
        ],
        solution: [
          '令 $f(x)=\\ln x$，则 $f^{\\prime}(x)=\\dfrac1x$，$f^{\\prime\\prime}(x)=-\\dfrac1{x^{2}}<0$，故 $f$ 在 $(0,+\\infty)$ 上是凸函数。',
          '$x=1$ 处 $f(1)=0$，$f^{\\prime}(1)=1$，切线为 $y=x-1$。由于凸曲线的图象不在切线上方，故 $\\ln x\\le x-1$。',
          '令 $g(x)=x-1-\\ln x$，则 $g^{\\prime}(x)=1-\\dfrac1x$，$g$ 在 $(0,1)$ 递减、在 $(1,+\\infty)$ 递增，$g(1)=0$ 为最小值，故等号仅在 $x=1$ 成立。'
        ],
        answer: '$\\ln x\\le x-1$（$x>0$），等号仅当 $x=1$。',
        keyMethod: '凸函数的切线在图象上方，再用单调性验证等号',
        commonError: '只由 $f^{\\prime\\prime}<0$ 断言“函数在切线下方”却不说明切点，或漏掉等号条件。',
        knowledgePoints: ['凹凸性与拐点', '凹凸性的切线不等式', '利用单调性证明不等式', '拐点判定的三处易错'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-3-5': {
    examples: [
      {
        id: 'te-tj-3-5-c2-1',
        sectionId: 'tj-3-5',
        label: '例 4',
        problem: '要制造一个带盖的圆柱形铁桶，容积为 $V$，问底面半径与高各为多少时用料最省？',
        approach: [
          '设底面半径为 $r$，由 $V=\\pi r^{2}h$ 解出 $h$，把表面积表示成 $r$ 的一元函数。',
          '求驻点并用实际意义判断最小值。'
        ],
        solution: [
          '设底面半径为 $r$，高为 $h$，则 $h=\\dfrac{V}{\\pi r^{2}}$。表面积 $S=2\\pi r^{2}+2\\pi rh=2\\pi r^{2}+\\dfrac{2V}{r}$（$r>0$）。',
          '$S^{\\prime}(r)=4\\pi r-\\dfrac{2V}{r^{2}}$，令 $S^{\\prime}=0$ 得 $r^{3}=\\dfrac{V}{2\\pi}$，即 $r=\\sqrt[3]{\\dfrac{V}{2\\pi}}$。',
          '此时 $h=\\dfrac{V}{\\pi r^{2}}=2r$。由于 $S^{\\prime\\prime}(r)=4\\pi+\\dfrac{4V}{r^{3}}>0$，该驻点为极小值点；实际问题中用料必有最小值，故也是最小值点。'
        ],
        answer: '底面半径 $r=\\sqrt[3]{\\dfrac{V}{2\\pi}}$，高 $h=2r$ 时用料最省。',
        keyMethod: '用一个约束消去一个变量，把目标函数化为一元函数后求驻点',
        commonError: '把“带盖”漏掉，写成 $S=\\pi r^{2}+2\\pi rh$，得到 $h=r$ 的错误结论。',
        knowledgePoints: ['闭区间上最值的求法', '应用题：目标函数与唯一驻点'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-3-6': {
    examples: [
      {
        id: 'te-tj-3-6-c2-1',
        sectionId: 'tj-3-6',
        label: '例 4',
        problem: '讨论函数 $y=xe^{-x}$ 的单调区间、极值、凹凸区间、拐点与渐近线，并描绘其图形。',
        approach: [
          '按“定义域—导数—二阶导数—渐近线—列表作图”的顺序进行。',
          '注意 $x\\to+\\infty$ 与 $x\\to-\\infty$ 时函数行为不同。'
        ],
        solution: [
          '定义域为 $\\mathbb{R}$。$y^{\\prime}=e^{-x}(1-x)$，$y^{\\prime\\prime}=e^{-x}(x-2)$。',
          '$y^{\\prime}>0$ 当 $x<1$，$y^{\\prime}<0$ 当 $x>1$，故在 $(-\\infty,1)$ 递增、在 $(1,+\\infty)$ 递减，极大值 $y(1)=e^{-1}$。',
          '$y^{\\prime\\prime}<0$ 当 $x<2$，$y^{\\prime\\prime}>0$ 当 $x>2$，故在 $(-\\infty,2)$ 上凸、在 $(2,+\\infty)$ 上凹，拐点 $\\left(2,\\dfrac2{e^{2}}\\right)$。',
          '当 $x\\to+\\infty$ 时 $y\\to0$，故 $y=0$ 是水平渐近线；当 $x\\to-\\infty$ 时 $y\\to-\\infty$，无铅直渐近线，也无斜渐近线。'
        ],
        answer: '增区间 $(-\\infty,1)$，减区间 $(1,+\\infty)$；极大值 $e^{-1}$；凸区间 $(-\\infty,2)$，凹区间 $(2,+\\infty)$；拐点 $\\left(2,\\dfrac2{e^{2}}\\right)$；水平渐近线 $y=0$。',
        keyMethod: '用一阶导数定单调与极值，用二阶导数定凹凸与拐点，最后补渐近线',
        commonError: '把拐点写成 $x=2$；或误认为 $x\\to-\\infty$ 时也有水平渐近线 $y=0$。',
        knowledgePoints: ['函数作图的一般步骤', '列表法：单调性与凹凸性的组合分析', '渐近线的求法'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-3-7': {
    examples: [
      {
        id: 'te-tj-3-7-c2-1',
        sectionId: 'tj-3-7',
        label: '例 4',
        problem: '求曲线 $y=x^{2}$ 在点 $(1,1)$ 处的曲率、曲率半径与曲率中心。',
        approach: [
          '用 $K=\\dfrac{|y^{\\prime\\prime}|}{(1+y^{\\prime2})^{3/2}}$ 求曲率，曲率半径 $R=\\dfrac1K$。',
          '曲率中心在曲线凹侧的法线上，用公式 $(x_0-\\dfrac{y^{\\prime}(1+y^{\\prime2})}{y^{\\prime\\prime}},\\ y_0+\\dfrac{1+y^{\\prime2}}{y^{\\prime\\prime}})$。'
        ],
        solution: [
          '$y^{\\prime}=2x$，$y^{\\prime\\prime}=2$。在 $x=1$ 处 $y^{\\prime}=2$，$y^{\\prime\\prime}=2$。',
          '$K=\\dfrac{2}{(1+4)^{3/2}}=\\dfrac2{5\\sqrt5}$，曲率半径 $R=\\dfrac{5\\sqrt5}{2}$。',
          '曲率中心横坐标 $x_c=1-\\dfrac{2\\cdot5}{2}=-4$，纵坐标 $y_c=1+\\dfrac{5}{2}=\\dfrac72$。',
          '核验：$(-4,\\frac72)$ 到 $(1,1)$ 的距离为 $\\sqrt{25+\\frac{25}{4}}=\\dfrac{5\\sqrt5}{2}=R$，且中心位于 $y^{\\prime\\prime}>0$ 的凹侧。'
        ],
        answer: '$K=\\dfrac2{5\\sqrt5}$，$R=\\dfrac{5\\sqrt5}{2}$，曲率中心 $\\left(-4,\\dfrac72\\right)$。',
        keyMethod: '先算一、二阶导数，再套曲率与曲率中心公式',
        commonError: '曲率中心横坐标公式中漏掉负号，得到 $(6,7/2)$；或把曲率写成曲率半径。',
        knowledgePoints: ['曲率与曲率半径', '曲率圆、曲率中心与密切关系'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-3-8': {
    cards: [
      {
        id: 'tc-tj-3-8-c2-1',
        sectionId: 'tj-3-8',
        kind: 'method',
        title: '二分法与牛顿法的选用',
        brief: '二分法只要求连续与端点异号，必收敛但线性收敛；牛顿法收敛快，但依赖初值与 $f^{\\prime}\\neq0$。',
        body: [
          '二分法：若 $f\\in C[a,b]$ 且 $f(a)f(b)<0$，每次取中点并保留异号子区间，误差按 $\\dfrac{b-a}{2^{n}}$ 递减。它无条件收敛，但不能求偶重根，也无法直接推广到高维。',
          '牛顿法：$x_{n+1}=x_n-\\dfrac{f(x_n)}{f^{\\prime}(x_n)}$，在单根附近局部平方收敛。若初值离根太远、$f^{\\prime}(x_n)\\approx0$ 或迭代进入循环，则可能发散。使用前应先用二分法把根隔离在足够小的区间内。',
          '停机准则应同时考虑 $|x_{n+1}-x_n|$ 与 $|f(x_{n+1})|$。只控制步长可能因 $f$ 很平而误停；只控制函数值可能因缩放而误判。题目给出误差限时，二分法可按区间长度直接估算迭代次数。'
        ],
        formulas: [
          '\\text{二分法误差}:\\ |x_n-x^{*}|\\le\\frac{b-a}{2^{n}}',
          'x_{n+1}=x_n-\\frac{f(x_n)}{f^{\\prime}(x_n)}'
        ],
        tips: [
          '题目说“保证误差不超过 $\\varepsilon$”优先用二分法；说“迭代两次”通常用牛顿法。',
          '牛顿法迭代前先检查 $f^{\\prime}(x_n)$ 是否接近零，避免除零或巨大步长。'
        ],
        tags: ['core'],
        source: '同济第七版·C.2 深度扩充'
      }
    ],
    examples: [
      {
        id: 'te-tj-3-8-c2-1',
        sectionId: 'tj-3-8',
        label: '例 4',
        problem: '用牛顿法求方程 $x^{3}-2x-5=0$ 在 $[2,3]$ 内的近似根，取初值 $x_0=2$，迭代一次，并说明迭代格式。',
        approach: [
          '令 $f(x)=x^{3}-2x-5$，写出牛顿迭代公式。',
          '代入 $x_0=2$ 计算 $f(x_0)$ 与 $f^{\\prime}(x_0)$。'
        ],
        solution: [
          '$f^{\\prime}(x)=3x^{2}-2$，牛顿迭代格式为 $x_{n+1}=x_n-\\dfrac{x_n^{3}-2x_n-5}{3x_n^{2}-2}$。',
          '$f(2)=8-4-5=-1$，$f^{\\prime}(2)=12-2=10$，故 $x_1=2-\\dfrac{-1}{10}=2.1$。',
          '又 $f(2.1)=9.261-4.2-5=0.061$，$f^{\\prime}(2.1)=11.23$，可继续得 $x_2\\approx2.09457$，已接近真实根 $2.09455\\ldots$。'
        ],
        answer: '$x_1=2.1$，迭代格式 $x_{n+1}=x_n-\\dfrac{x_n^{3}-2x_n-5}{3x_n^{2}-2}$。',
        keyMethod: '牛顿迭代 $x_{n+1}=x_n-f(x_n)/f^{\\prime}(x_n)$',
        commonError: '把迭代公式写成 $x_{n+1}=x_n+\\dfrac{f(x_n)}{f^{\\prime}(x_n)}$，符号弄反导致迭代远离根。',
        knowledgePoints: ['二分法与切线法', '牛顿迭代公式的几何推导', '切线法的收敛条件与收敛速度', '二分法与牛顿法的选用'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  }
}
