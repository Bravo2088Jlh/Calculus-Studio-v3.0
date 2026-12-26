import type { SectionEnhancementMap } from '../types'

export const tjC2Ch7: SectionEnhancementMap = {
  'tj-7-1': {
    examples: [
      {
        id: 'te-tj-7-1-c2-1',
        sectionId: 'tj-7-1',
        label: '例 4',
        problem: '验证 $y=e^{-x}+x-1$ 是微分方程 $y^{\\prime}+y=x$ 的解，并求满足 $y(0)=0$ 的特解。',
        approach: ['把 $y$ 及其导数代入方程左端，验证恒等于右端。', '先写出一阶线性齐次方程的通解结构，再由初值定常数。'],
        solution: [
          '$y^{\\prime}=-e^{-x}+1$，故 $y^{\\prime}+y=(-e^{-x}+1)+(e^{-x}+x-1)=x$，所以 $y=e^{-x}+x-1$ 是解。',
          '对应齐次方程 $y^{\\prime}+y=0$ 的通解为 $Ce^{-x}$，非齐次方程的通解为 $y=Ce^{-x}+x-1$。',
          '由 $y(0)=C-1=0$ 得 $C=1$，故所求特解为 $y=e^{-x}+x-1$。'
        ],
        answer: '$y=e^{-x}+x-1$。',
        keyMethod: '代入验证 + 齐次通解加非齐次特解',
        commonError: '只验证了 $y$ 满足方程就断言它是满足初值的解，忘记用 $y(0)=0$ 确定常数。',
        knowledgePoints: ['微分方程的基本概念', '线性与非线性微分方程的分类', '初值问题解的存在唯一性'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-7-2': {
    examples: [
      {
        id: 'te-tj-7-2-c2-1',
        sectionId: 'tj-7-2',
        label: '例 4',
        problem: '求微分方程 $y^{\\prime}=e^{x-y}$ 的通解。',
        approach: ['右端可写成 $e^{x}\\cdot e^{-y}$，变量可分离。', '分离后两边积分，再解出 $y$。'],
        solution: [
          '将方程写成 $\\dfrac{dy}{dx}=e^{x}e^{-y}$，分离变量得 $e^{y}\\,dy=e^{x}\\,dx$。',
          '两边积分：$e^{y}=e^{x}+C$。',
          '取对数得 $y=\\ln(e^{x}+C)$，其中 $C$ 为任意常数；定义域取 $e^{x}+C>0$ 的区间。'
        ],
        answer: '$y=\\ln(e^{x}+C)$（$C$ 为任意常数，定义域使 $e^{x}+C>0$）。',
        keyMethod: '分离变量后两边积分，再解出显式解',
        commonError: '把 $e^{x-y}$ 误写成 $e^{x}-e^{y}$ 后无法分离；或积分后漏掉常数 $C$。',
        knowledgePoints: ['分离变量法', '可分离变量方程的判别', '常数解、绝对值与通解的规范写法'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-7-3': {
    examples: [
      {
        id: 'te-tj-7-3-c2-1',
        sectionId: 'tj-7-3',
        label: '例 4',
        problem: '求微分方程 $y^{\\prime}=\\dfrac{y}{x}+\\dfrac{x}{y}$ 的通解。',
        approach: ['右端是 $y/x$ 的函数，作代换 $u=y/x$。', '化为关于 $u$ 的可分离方程。'],
        solution: [
          '令 $u=\\dfrac{y}{x}$，则 $y=xu$，$y^{\\prime}=u+xu^{\\prime}$。代入得 $u+xu^{\\prime}=u+\\dfrac1u$。',
          '化简得 $xu^{\\prime}=\\dfrac1u$，分离变量：$u\\,du=\\dfrac{dx}{x}$。',
          '积分得 $\\dfrac{u^{2}}{2}=\\ln|x|+C$，即 $u^{2}=2\\ln|x|+2C$。',
          '回代 $u=y/x$：$\\dfrac{y^{2}}{x^{2}}=2\\ln|x|+C_1$，即 $y^{2}=2x^{2}(\\ln|x|+C_1)$。'
        ],
        answer: '$y^{2}=2x^{2}(\\ln|x|+C)$（$x\\ne0$，$y\\ne0$）。',
        keyMethod: '齐次代换 $u=y/x$ 化为可分离方程',
        commonError: '$y=xu$ 求导时漏掉 $xu^{\\prime}$ 项，只写 $y^{\\prime}=u$。',
        knowledgePoints: ['齐次方程的代换解法', '齐次方程的定义与判别', '齐次方程求解步骤与易错点'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-7-4': {
    examples: [
      {
        id: 'te-tj-7-4-c2-1',
        sectionId: 'tj-7-4',
        label: '例 4',
        problem: '求微分方程 $y^{\\prime}-\\dfrac{y}{x}=x^{2}$（$x>0$）的通解。',
        approach: ['标准形式 $y^{\\prime}+P(x)y=Q(x)$，其中 $P=-1/x$，$Q=x^{2}$。', '求积分因子 $\\mu=e^{\\int P\\,dx}$，把左端凑成 $(\\mu y)^{\\prime}$。'],
        solution: [
          '$\\displaystyle\\int P\\,dx=-\\ln x$，积分因子 $\\mu=e^{-\\ln x}=\\dfrac1x$。',
          '方程两边乘 $\\dfrac1x$：$\\dfrac{y^{\\prime}}{x}-\\dfrac{y}{x^{2}}=x$，即 $\\left(\\dfrac{y}{x}\\right)^{\\prime}=x$。',
          '积分得 $\\dfrac{y}{x}=\\dfrac{x^{2}}{2}+C$，故 $y=\\dfrac{x^{3}}{2}+Cx$。'
        ],
        answer: '$y=\\dfrac{x^{3}}{2}+Cx$（$x>0$）。',
        keyMethod: '积分因子法：$\\mu=e^{\\int P dx}=1/x$',
        commonError: '积分因子取成 $x$ 而非 $1/x$；或把 $\\int x\\,dx$ 写成 $x^{2}$ 漏掉系数 $\\frac12$。',
        knowledgePoints: ['一阶线性方程的通解公式', '常数变易法与积分因子', '一阶线性方程解的结构'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-7-5': {
    examples: [
      {
        id: 'te-tj-7-5-c2-1',
        sectionId: 'tj-7-5',
        label: '例 4',
        problem: '求微分方程 $y^{\\prime\\prime}=\\dfrac1x$（$x>0$）的通解。',
        approach: ['属于 $y^{(n)}=f(x)$ 型，逐次积分。', '每积分一次增加一个任意常数。'],
        solution: [
          '对 $x$ 积分一次：$y^{\\prime}=\\ln x+C_1$。',
          '再积分：$y=\\displaystyle\\int\\ln x\\,dx+C_1x+C_2=x\\ln x-x+C_1x+C_2$。',
          '所以通解为 $y=x\\ln x-x+C_1x+C_2$，含两个任意常数，与二阶方程相符。'
        ],
        answer: '$y=x\\ln x-x+C_1x+C_2$。',
        keyMethod: '$y^{(n)}=f(x)$ 型逐次积分，积分 $n$ 次得 $n$ 个常数',
        commonError: '把 $\\int\\ln x\\,dx$ 写成 $\\dfrac1x$；或只积分一次就当作通解，常数个数不足。',
        knowledgePoints: ['$y^{(n)}=f(x)$ 型逐次积分', '三类可降阶方程', '降阶三型的判别与适用边界'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-7-6': {
    examples: [
      {
        id: 'te-tj-7-6-c2-1',
        sectionId: 'tj-7-6',
        label: '例 4',
        problem: '验证 $e^{x}$、$xe^{x}$、$x^{2}e^{x}$ 都是方程 $y^{\\prime\\prime\\prime}-3y^{\\prime\\prime}+3y^{\\prime}-y=0$ 的解，并写出其通解。',
        approach: ['把方程写成算子形式 $(D-1)^{3}y=0$，逐个验证。', '三个解线性无关，构成三阶方程的基础解系。'],
        solution: [
          '记 $D=\\dfrac{d}{dx}$，方程即 $(D-1)^{3}y=0$。',
          '$(D-1)e^{x}=0$；$(D-1)(xe^{x})=e^{x}+xe^{x}-xe^{x}=e^{x}$，再作用一次 $(D-1)$ 得 0，故 $xe^{x}$ 是解。',
          '$(D-1)(x^{2}e^{x})=(2x+x^{2})e^{x}-x^{2}e^{x}=2xe^{x}$，再作用两次 $(D-1)$ 依次得 $2e^{x}$、0，故 $x^{2}e^{x}$ 也是解。',
          '三解之比 $\\dfrac{xe^{x}}{e^{x}}=x$、$\\dfrac{x^{2}e^{x}}{e^{x}}=x^{2}$ 都不是常数，线性无关，故通解为 $y=(C_1+C_2x+C_3x^{2})e^{x}$。'
        ],
        answer: '$y=(C_1+C_2x+C_3x^{2})e^{x}$。',
        keyMethod: '算子分解 $(D-1)^{3}$ 验证解，按线性无关解的结构写通解',
        commonError: '只找到 $e^{x}$ 一个解就写 $y=Ce^{x}$，遗漏重根对应的 $xe^{x}$、$x^{2}e^{x}$。',
        knowledgePoints: ['齐次方程的解空间与基础解系', '线性微分方程解的结构', '函数组的线性相关与线性无关'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-7-7': {
    examples: [
      {
        id: 'te-tj-7-7-c2-1',
        sectionId: 'tj-7-7',
        label: '例 4',
        problem: '求方程 $y^{(4)}-y=0$ 的通解。',
        approach: ['写特征方程 $r^{4}-1=0$ 并因式分解。', '四个特征根对应四项通解。'],
        solution: [
          '特征方程为 $r^{4}-1=0$，即 $(r^{2}-1)(r^{2}+1)=0$。',
          '特征根为 $r=1,-1,i,-i$，其中 $\\pm i$ 是一对共轭复根。',
          '实根 $1,-1$ 对应 $e^{x},e^{-x}$；复根 $\\pm i$ 对应 $\\cos x,\\sin x$。',
          '故通解为 $y=C_1e^{x}+C_2e^{-x}+C_3\\cos x+C_4\\sin x$。'
        ],
        answer: '$y=C_1e^{x}+C_2e^{-x}+C_3\\cos x+C_4\\sin x$。',
        keyMethod: '特征方程因式分解，实根与共轭复根分别写解',
        commonError: '把 $r^{4}-1$ 的根只写成 $r=\\pm1$，遗漏 $\\pm i$；或复根只写 $e^{ix}$ 一项。',
        knowledgePoints: ['特征方程法', '特征根与通解的对应定理', '共轭复根与欧拉公式'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-7-8': {
    cards: [
      {
        id: 'tc-tj-7-8-c2-1',
        sectionId: 'tj-7-8',
        kind: 'method',
        title: '共振：右端指数恰为特征根时的升次',
        brief: '当 $f(x)=P_m(x)e^{\\lambda x}$ 中的 $\\lambda$ 是特征方程的 $k$ 重根时，特解设为 $x^{k}Q_m(x)e^{\\lambda x}$，$Q_m$ 与 $P_m$ 同次。',
        body: [
          '设特解 $y^{*}=x^{k}Q_m(x)e^{\\lambda x}$，其中 $Q_m$ 是与 $P_m$ 同次的待定多项式，$k$ 是 $\\lambda$ 作为特征根的重数（不是根时 $k=0$）。$k$ 的作用正是在“共振”时补上被齐次解吸收掉的低次项。',
          '例如 $y^{\\prime\\prime}-3y^{\\prime}+2y=e^{x}$：$\\lambda=1$ 是单根，故设 $y^{*}=Axe^{x}$。代入得 $-Ae^{x}=e^{x}$，$A=-1$，即 $y^{*}=-xe^{x}$。若仍设 $Ae^{x}$，代入左端为 0，无法匹配右端。',
          '再如 $y^{\\prime\\prime}-4y^{\\prime}+4y=e^{2x}$：$\\lambda=2$ 是二重根，故设 $y^{*}=Ax^{2}e^{2x}$。由 $(D-2)^{2}y^{*}=2Ae^{2x}=e^{2x}$ 得 $A=\\dfrac12$。',
          '判断共振只看“指数上的 $\\lambda$”是否为特征根，与 $P_m(x)$ 无关；若右端是 $x e^{\\lambda x}$ 且 $\\lambda$ 为 $k$ 重根，仍设 $x^{k}(ax+b)e^{\\lambda x}$。'
        ],
        formulas: [
          'k=\\#\\{\\lambda\\text{ 作为特征根的重数}\\};\\qquad y^{*}=x^{k}Q_m(x)e^{\\lambda x}'
        ],
        tips: [
          '先解特征方程、标出每个特征根的重数，再对照右端的 $\\lambda$ 定 $k$。',
          '代入后比较同类项系数，若出现矛盾（如 $0=e^{\\lambda x}$）说明 $k$ 取小了。'
        ],
        tags: ['core', 'difficult', 'exam-high'],
        source: '同济第七版·C.2 深度扩充'
      }
    ],
    examples: [
      {
        id: 'te-tj-7-8-c2-1',
        sectionId: 'tj-7-8',
        label: '例 4',
        problem: '求方程 $y^{\\prime\\prime}-4y^{\\prime}+4y=xe^{2x}$ 的通解。',
        approach: ['先求齐次方程的通解：特征根 $r=2$ 为二重根。', '右端 $\\lambda=2$ 与特征根重合，特解需升次到 $x^{2}(Ax+B)e^{2x}$。'],
        solution: [
          '齐次方程 $y^{\\prime\\prime}-4y^{\\prime}+4y=0$ 的特征方程为 $(r-2)^{2}=0$，故 $y_h=(C_1+C_2x)e^{2x}$。',
          '因 $\\lambda=2$ 是二重根，设 $y^{*}=x^{2}(Ax+B)e^{2x}=(Ax^{3}+Bx^{2})e^{2x}$。',
          '记 $D=\\dfrac{d}{dx}$，左端为 $(D-2)^{2}y^{*}$。$(D-2)y^{*}=(3Ax^{2}+2Bx)e^{2x}$，再作用一次得 $(6Ax+2B)e^{2x}$。',
          '令 $(6Ax+2B)e^{2x}=xe^{2x}$，比较系数得 $6A=1$，$2B=0$，即 $A=\\dfrac16$，$B=0$。',
          '故 $y^{*}=\\dfrac{x^{3}}{6}e^{2x}$，通解为 $y=(C_1+C_2x)e^{2x}+\\dfrac{x^{3}}{6}e^{2x}$。'
        ],
        answer: '$y=(C_1+C_2x)e^{2x}+\\dfrac{x^{3}}{6}e^{2x}$。',
        keyMethod: '二重共振设 $x^{2}(Ax+B)e^{2x}$，用算子 $(D-2)^{2}$ 快速代入',
        commonError: '仍设 $y^{*}=(Ax+B)e^{2x}$，代入后左端为 0，误判“无解”；应升到 $x^{2}$ 次。',
        knowledgePoints: ['指数多项式型右端的特解设法', '待定系数法求特解', '待定系数法的易错点辨析', '共振：右端指数恰为特征根时的升次'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-7-9': {
    examples: [
      {
        id: 'te-tj-7-9-c2-1',
        sectionId: 'tj-7-9',
        label: '例 4',
        problem: '求欧拉方程 $x^{2}y^{\\prime\\prime}-2xy^{\\prime}+2y=x^{3}$（$x>0$）的通解。',
        approach: ['令 $x=e^{t}$，把欧拉方程化为常系数方程。', '先求齐次通解，再对右端 $e^{3t}$ 设特解。'],
        solution: [
          '令 $x=e^{t}$，记 $D=\\dfrac{d}{dt}$，则 $xy^{\\prime}=Dy$，$x^{2}y^{\\prime\\prime}=D(D-1)y$。',
          '方程化为 $D(D-1)y-2Dy+2y=e^{3t}$，即 $(D^{2}-3D+2)y=e^{3t}$。',
          '特征方程 $r^{2}-3r+2=(r-1)(r-2)=0$，齐次通解 $y_h=C_1e^{t}+C_2e^{2t}=C_1x+C_2x^{2}$。',
          '右端 $e^{3t}$ 对应 $\\lambda=3$ 不是特征根，设 $y^{*}=Ae^{3t}$，代入得 $(9-9+2)Ae^{3t}=e^{3t}$，$A=\\dfrac12$。',
          '回代 $e^{t}=x$：$y=C_1x+C_2x^{2}+\\dfrac{x^{3}}{2}$。'
        ],
        answer: '$y=C_1x+C_2x^{2}+\\dfrac{x^{3}}{2}$（$x>0$）。',
        keyMethod: '代换 $x=e^{t}$ 化为常系数方程，求特解后回代',
        commonError: '$x^{2}y^{\\prime\\prime}$ 化为 $D(D-1)y$ 时漏掉 $-Dy$ 项，导致特征方程错误。',
        knowledgePoints: ['欧拉方程的代换解法', '欧拉方程的算子化公式', '非齐次欧拉方程与右端转换'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-7-10': {
    examples: [
      {
        id: 'te-tj-7-10-c2-1',
        sectionId: 'tj-7-10',
        label: '例 4',
        problem: '求方程组 $\\dfrac{dx}{dt}=y$，$\\dfrac{dy}{dt}=-4x$ 的通解。',
        approach: ['对第一个方程求导，把 $y^{\\prime}$ 用第二个方程消去。', '得到关于 $x$ 的二阶常系数方程。'],
        solution: [
          '由 $x^{\\prime}=y$ 得 $x^{\\prime\\prime}=y^{\\prime}=-4x$，即 $x^{\\prime\\prime}+4x=0$。',
          '特征根 $\\pm2i$，故 $x=C_1\\cos2t+C_2\\sin2t$。',
          '再由 $y=x^{\\prime}$ 得 $y=-2C_1\\sin2t+2C_2\\cos2t$。',
          '通解含两个任意常数，与一阶方程组两个未知函数相符。'
        ],
        answer: '$x=C_1\\cos2t+C_2\\sin2t$，$y=-2C_1\\sin2t+2C_2\\cos2t$。',
        keyMethod: '消元法：$x^{\\prime\\prime}=y^{\\prime}$ 化为二阶方程',
        commonError: '求出 $x$ 后忘记用 $y=x^{\\prime}$ 回代求 $y$，只给出半个解。',
        knowledgePoints: ['方程组的消元解法', '消元法的标准步骤', '通解常数个数与初值问题'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-7-11': {
    examples: [
      {
        id: 'te-tj-7-11-c2-1',
        sectionId: 'tj-7-11',
        label: '例 4',
        problem: '用幂级数法求初值问题 $y^{\\prime\\prime}+xy=0$，$y(0)=1$，$y^{\\prime}(0)=0$ 的解的前几个非零项。',
        approach: ['设 $y=\\sum_{n=0}^{\\infty}a_nx^{n}$，由初值得 $a_0=1$，$a_1=0$。', '代入方程，对齐同次幂，建立递推关系。'],
        solution: [
          '设 $y=\\sum_{n=0}^{\\infty}a_nx^{n}$，则 $y^{\\prime\\prime}=\\sum_{n=0}^{\\infty}(n+2)(n+1)a_{n+2}x^{n}$，$xy=\\sum_{n=0}^{\\infty}a_nx^{n+1}$。',
          '比较 $x^{n}$ 的系数：$(n+2)(n+1)a_{n+2}+a_{n-1}=0$（约定 $a_{-1}=0$）。',
          '由 $a_0=1$，$a_1=0$：$n=0$ 得 $a_2=0$；$n=1$ 得 $6a_3+a_0=0$，$a_3=-\\dfrac16$；$n=2$ 得 $12a_4+a_1=0$，$a_4=0$；$n=3$ 得 $20a_5+a_2=0$，$a_5=0$；$n=4$ 得 $30a_6+a_3=0$，$a_6=\\dfrac1{180}$。',
          '故 $y=1-\\dfrac{x^{3}}{6}+\\dfrac{x^{6}}{180}-\\cdots$。'
        ],
        answer: '$y=1-\\dfrac{x^{3}}{6}+\\dfrac{x^{6}}{180}-\\cdots$。',
        keyMethod: '幂级数代入、同次幂对齐、由初值逐项递推',
        commonError: '$xy$ 的幂次看成 $x^{n}$ 而非 $x^{n+1}$，导致递推式下标错位；或忘记 $a_0=1$ 使递推无法启动。',
        knowledgePoints: ['幂级数解法', '幂级数代入与同次幂对齐', '递推求解与子列分离'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  }
}
