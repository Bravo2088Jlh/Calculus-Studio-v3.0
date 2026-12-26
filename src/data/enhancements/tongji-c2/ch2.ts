import type { SectionEnhancementMap } from '../types'

export const tjC2Ch2: SectionEnhancementMap = {
  'tj-2-1': {
    cards: [
      {
        id: 'tc-tj-2-1-c2-1',
        sectionId: 'tj-2-1',
        kind: 'theorem',
        title: '单侧导数与可导的充要条件',
        brief: '$f^{\\prime}(x_0)$ 存在的充要条件是左右导数都存在且相等；分段函数在分界点必须分别求左右导数。',
        body: [
          '左导数 $f^{\\prime}_{-}(x_0)=\\lim\\limits_{h\\to0^{-}}\\dfrac{f(x_0+h)-f(x_0)}h$，右导数 $f^{\\prime}_{+}(x_0)=\\lim\\limits_{h\\to0^{+}}\\dfrac{f(x_0+h)-f(x_0)}h$。$f^{\\prime}(x_0)$ 存在 $\\iff$ 两者都存在且相等。',
          '分段函数在分界点处，两侧解析式不同，必须用定义分别计算左右导数，不能把两侧导函数在分界点的值直接拿来比较。例如 $f(x)=|x|$ 在 $0$ 处左导数为 $-1$、右导数为 $1$，故不可导。',
          '左右导数都存在但不相等，函数在该点仍连续，只是图象出现“尖角”；若差商趋于无穷（如 $\\sqrt[3]{x}$ 在 $0$ 处），函数连续但导数不存在，图象有铅直切线。'
        ],
        formulas: [
          'f^{\\prime}(x_0)\\ \\text{存在}\\iff f^{\\prime}_{-}(x_0)=f^{\\prime}_{+}(x_0)',
          'f^{\\prime}_{\\pm}(x_0)=\\lim_{h\\to0^{\\pm}}\\frac{f(x_0+h)-f(x_0)}h'
        ],
        tips: [
          '先确认分界点处函数值 $f(x_0)$ 由哪一段定义，再写差商。',
          '左右导数都存在且相等，才可写 $f^{\\prime}(x_0)$；只验证一侧是常见失分点。'
        ],
        tags: ['core'],
        source: '同济第七版·C.2 深度扩充'
      }
    ],
    examples: [
      {
        id: 'te-tj-2-1-c2-1',
        sectionId: 'tj-2-1',
        label: '例 5',
        problem: '讨论 $f(x)=\\sqrt[3]{x}$ 在 $x=0$ 处的连续性与可导性。',
        approach: [
          '连续性直接用极限 $\\lim\\limits_{x\\to0}\\sqrt[3]{x}=0=f(0)$ 判断。',
          '可导性用导数定义，考察差商 $\\dfrac{f(h)-f(0)}h$ 当 $h\\to0$ 时的行为。'
        ],
        solution: [
          '$f(0)=0$，且 $\\lim\\limits_{x\\to0}\\sqrt[3]{x}=0$，故 $f$ 在 $x=0$ 处连续。',
          '差商 $\\dfrac{f(h)-f(0)}h=\\dfrac{\\sqrt[3]{h}}h=h^{-\\frac23}$。当 $h\\to0$ 时 $h^{-\\frac23}\\to+\\infty$，差商极限不存在（也不是有限数）。',
          '因此 $f$ 在 $x=0$ 处不可导；曲线在原点有铅直切线 $x=0$。'
        ],
        answer: '在 $x=0$ 处连续但不可导，有铅直切线。',
        keyMethod: '用导数定义考察差商，注意“差商趋于无穷”也属于导数不存在',
        commonError: '由 $f^{\\prime}(x)=\\dfrac13x^{-\\frac23}$ 在 $0$ 处无定义，直接说“函数不连续”，混淆了连续与可导。',
        knowledgePoints: ['导数的定义', '可导与连续的关系', '连续但不可导的三种典型形态', '单侧导数与可导的充要条件'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-2-2': {
    examples: [
      {
        id: 'te-tj-2-2-c2-1',
        sectionId: 'tj-2-2',
        label: '例 4',
        problem: '求 $y=\\dfrac{1+\\sqrt x}{1-\\sqrt x}$ 的导数（$x>0$，$x\\neq1$）。',
        approach: [
          '把 $\\sqrt x$ 看作中间变量，先用商的求导法则。',
          '分子求导时注意 $(\\sqrt x)^{\\prime}=\\dfrac1{2\\sqrt x}$。'
        ],
        solution: [
          '$y^{\\prime}=\\dfrac{\\left(\\dfrac1{2\\sqrt x}\\right)(1-\\sqrt x)-(1+\\sqrt x)\\left(-\\dfrac1{2\\sqrt x}\\right)}{(1-\\sqrt x)^{2}}$。',
          '分子合并：$\\dfrac{(1-\\sqrt x)+(1+\\sqrt x)}{2\\sqrt x}=\\dfrac{2}{2\\sqrt x}=\\dfrac1{\\sqrt x}$。',
          '故 $y^{\\prime}=\\dfrac1{\\sqrt x\\,(1-\\sqrt x)^{2}}$，定义域为 $x>0$ 且 $x\\neq1$。'
        ],
        answer: '$y^{\\prime}=\\dfrac1{\\sqrt x\\,(1-\\sqrt x)^{2}}$（$x>0$，$x\\neq1$）。',
        keyMethod: '商的求导法则与链式法则结合，先合并分子再化简',
        commonError: '对分母 $1-\\sqrt x$ 求导时漏掉负号，导致分子只剩一项。',
        knowledgePoints: ['导数的四则运算与反函数求导', '复合函数求导法则（链式法则）'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-2-3': {
    examples: [
      {
        id: 'te-tj-2-3-c2-1',
        sectionId: 'tj-2-3',
        label: '例 4',
        problem: '求 $y=\\dfrac{x}{1-x}$ 的 $n$ 阶导数 $y^{(n)}$（$n\\ge1$）。',
        approach: [
          '先做多项式除法，把假分式化成常数加真分式。',
          '再利用 $\\left(\\dfrac1{1-x}\\right)^{(n)}=\\dfrac{n!}{(1-x)^{n+1}}$。'
        ],
        solution: [
          '$y=\\dfrac{x}{1-x}=-1+\\dfrac1{1-x}$。',
          '对 $\\dfrac1{1-x}$ 逐次求导：$\\left(\\dfrac1{1-x}\\right)^{\\prime}=\\dfrac1{(1-x)^{2}}$，$\\left(\\dfrac1{1-x}\\right)^{\\prime\\prime}=\\dfrac{2}{(1-x)^{3}}$，归纳得 $\\left(\\dfrac1{1-x}\\right)^{(n)}=\\dfrac{n!}{(1-x)^{n+1}}$。',
          '常数 $-1$ 的一阶及以上导数均为零，故 $y^{(n)}=\\dfrac{n!}{(1-x)^{n+1}}$（$n\\ge1$）。'
        ],
        answer: '$y^{(n)}=\\dfrac{n!}{(1-x)^{n+1}}$（$n\\ge1$）。',
        keyMethod: '先拆分分式，再用基本分式的 $n$ 阶导数公式',
        commonError: '忘记常数项求导后消失，或把分母指数写成 $n$ 而不是 $n+1$。',
        knowledgePoints: ['分式函数的 n 阶导数', '常用 n 阶导数速查'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-2-4': {
    cards: [
      {
        id: 'tc-tj-2-4-c2-1',
        sectionId: 'tj-2-4',
        kind: 'theorem',
        title: '隐函数存在定理与求导条件',
        brief: '由 $F(x,y)=0$ 能在局部确定可导的 $y=y(x)$，除 $F$ 连续可偏导外，关键条件是 $F_y\\neq0$。',
        body: [
          '设 $F(x,y)$ 在点 $(x_0,y_0)$ 的某邻域内有连续偏导数，$F(x_0,y_0)=0$，且 $F_y(x_0,y_0)\\neq0$。则在 $x_0$ 的某邻域内存在唯一的连续可导函数 $y=y(x)$，满足 $y(x_0)=y_0$ 与 $F(x,y(x))=0$，且 $y^{\\prime}=-\\dfrac{F_x}{F_y}$。',
          '$F_y\\neq0$ 不能省。方程 $x^{2}+y^{2}=0$ 在原点附近只确定一个点，不能确定函数；方程 $y^{2}=x$ 在原点处 $F_y=2y=0$，虽然整体可解出 $y=\\pm\\sqrt x$，但在原点附近不存在唯一的可导隐函数。',
          '对 $F(x,y,z)=0$ 确定 $z=z(x,y)$ 的情形，条件是 $F_z\\neq0$，且 $z_x=-\\dfrac{F_x}{F_z}$，$z_y=-\\dfrac{F_y}{F_z}$。求导时把另一变量视为常数，不能与全微分混淆。'
        ],
        formulas: [
          'F_y\\ne0:\\quad y^{\\prime}=-\\frac{F_x}{F_y}',
          'F_z\\ne0:\\quad z_x=-\\frac{F_x}{F_z},\\quad z_y=-\\frac{F_y}{F_z}'
        ],
        tips: [
          '套公式前先确认偏导数连续且分母不为零。',
          '求二阶导时，$F_x,F_y$ 仍是 $x,y$ 的函数，要把 $y=y(x)$ 再代入求导。'
        ],
        tags: ['core', 'difficult'],
        source: '同济第七版·C.2 深度扩充'
      }
    ],
    examples: [
      {
        id: 'te-tj-2-4-c2-1',
        sectionId: 'tj-2-4',
        label: '例 5',
        problem: '设曲线由参数方程 $x=t-t^{2}$，$y=t^{2}-t^{3}$ 给出。求 $t=1$ 处的切线方程与二阶导数 $\\dfrac{d^{2}y}{dx^{2}}$。',
        approach: [
          '先算 $\\dfrac{dx}{dt}$、$\\dfrac{dy}{dt}$，再用 $\\dfrac{dy}{dx}=\\dfrac{dy/dt}{dx/dt}$。',
          '二阶导数用 $\\dfrac{d^{2}y}{dx^{2}}=\\dfrac{d}{dt}\\left(\\dfrac{dy}{dx}\\right)\\Big/\\dfrac{dx}{dt}$，不要忘记再除以 $\\dfrac{dx}{dt}$。'
        ],
        solution: [
          '$\\dfrac{dx}{dt}=1-2t$，$\\dfrac{dy}{dt}=2t-3t^{2}$，故 $\\dfrac{dy}{dx}=\\dfrac{2t-3t^{2}}{1-2t}$。',
          '$t=1$ 时，$x=0$，$y=0$，$\\dfrac{dy}{dx}=\\dfrac{2-3}{1-2}=1$，切线方程为 $y=x$。',
          '对 $\\dfrac{dy}{dx}$ 关于 $t$ 求导：$\\dfrac{d}{dt}\\left(\\dfrac{2t-3t^{2}}{1-2t}\\right)=\\dfrac{(2-6t)(1-2t)+2(2t-3t^{2})}{(1-2t)^{2}}=\\dfrac{2-6t+6t^{2}}{(1-2t)^{2}}$。',
          '$t=1$ 时该值为 $\\dfrac{2-6+6}{1}=2$；再除以 $\\dfrac{dx}{dt}\\big|_{t=1}=-1$，得 $\\dfrac{d^{2}y}{dx^{2}}=-2$。'
        ],
        answer: '切线 $y=x$；$\\dfrac{d^{2}y}{dx^{2}}\\big|_{t=1}=-2$。',
        keyMethod: '参数方程一阶导数看比值，二阶导数还要再除以 $dx/dt$',
        commonError: '把 $\\dfrac{d}{dt}\\left(\\dfrac{dy}{dx}\\right)$ 直接当作 $\\dfrac{d^{2}y}{dx^{2}}$，漏除 $\\dfrac{dx}{dt}$。',
        knowledgePoints: ['参数方程求导与相关变化率', '参数方程的二阶导数', '隐函数存在定理与求导条件'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-2-5': {
    examples: [
      {
        id: 'te-tj-2-5-c2-1',
        sectionId: 'tj-2-5',
        label: '例 4',
        problem: '利用微分计算 $\\ln 1.02$ 的近似值，并估计绝对误差。',
        approach: [
          '取 $f(x)=\\ln x$，$x_0=1$，$\\Delta x=0.02$。',
          '用 $f(x_0+\\Delta x)\\approx f(x_0)+f^{\\prime}(x_0)\\Delta x$ 计算，误差主项为 $\\dfrac12f^{\\prime\\prime}(x_0)(\\Delta x)^{2}$。'
        ],
        solution: [
          '$f(1)=0$，$f^{\\prime}(x)=\\dfrac1x$，$f^{\\prime}(1)=1$，故 $\\ln1.02\\approx0+1\\times0.02=0.02$。',
          '$f^{\\prime\\prime}(x)=-\\dfrac1{x^{2}}$，在 $x=1$ 附近 $|f^{\\prime\\prime}(\\xi)|\\approx1$，故误差约为 $\\dfrac12(0.02)^{2}=2\\times10^{-4}$。',
          '实际 $\\ln1.02\\approx0.019803$，与近似值 $0.02$ 相差约 $1.97\\times10^{-4}$，与估计一致。'
        ],
        answer: '$\\ln1.02\\approx0.02$，绝对误差约 $2\\times10^{-4}$。',
        keyMethod: '一阶线性近似，误差用二阶导数乘 $\\frac12(\\Delta x)^2$ 估计',
        commonError: '把 $\\Delta x$ 的符号丢掉（如计算 $\\ln0.98$ 时仍加 $0.02$），或把误差阶误写成 $O(\\Delta x)$。',
        knowledgePoints: ['微分法则与近似计算', '误差估计与近似计算', '可微的充要条件与线性主部唯一'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  }
}
