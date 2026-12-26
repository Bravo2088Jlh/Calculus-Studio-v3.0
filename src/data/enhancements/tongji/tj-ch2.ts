import type { SectionEnhancementMap } from '../types'

export const tjCh2: SectionEnhancementMap = {
  'tj-2-1': {
    cards: [
      {
        id: 'tc-tj-2-1-x1',
        sectionId: 'tj-2-1',
        kind: 'method',
        title: '凑导数定义求极限',
        brief: '形如两点函数值之差的极限，加减同一项拆成两个差商，再乘回增量系数。',
        body: [
          '已知 $f^{\\prime}(x_0)$ 时，求 $\\lim\\limits_{h\\to0}\\dfrac{f(x_0+ah)-f(x_0+bh)}{h}$：在分子中加一项减一项 $f(x_0)$，拆成两个差商，分别乘以 $\\dfrac{ah}{h}$ 与 $\\dfrac{bh}{h}$，结果为 $(a-b)f^{\\prime}(x_0)$。',
          '成立的前提是 $f$ 在 $x_0$ 处可导，且当 $h\\to0$ 时 $ah$、$bh$ 都趋于零，从而两个差商都趋于 $f^{\\prime}(x_0)$。这一步不能换成等价无穷小或洛必达，因为题目通常只给一点可导。',
          '若题目只给 $f$ 在 $x_0$ 连续，则这类极限可能不存在，不能凭空写成 $f^{\\prime}(x_0)$；此时要回到差商本身或考虑用反例。'
        ],
        formulas: [
          '\\lim_{h\\to0}\\frac{f(x_0+ah)-f(x_0+bh)}{h}=(a-b)f^{\\prime}(x_0)'
        ],
        tips: [
          '分子的两个增量必须都趋于零；若写成 $f(x_0+ah)-f(x_0)$ 而分母是 $h$，还要乘上 $a$ 才等于 $af^{\\prime}(x_0)$。'
        ],
        exampleIds: ['te-tj-2-1-x1'],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-2-1-x2',
        sectionId: 'tj-2-1',
        kind: 'theorem',
        title: '连续但不可导的三种典型形态',
        brief: '尖点、垂直切线与振荡，是连续不可导的三类代表，判断方法各不相同。',
        body: [
          '尖点：左右导数都存在但不等，如 $|x|$ 在 $0$ 处，左导数为 $-1$、右导数为 $1$。这类情形用单侧导数判断即可。',
          '垂直切线：差商趋于无穷，如 $\\sqrt[3]{x}$ 在 $0$ 处，$\\dfrac{\\sqrt[3]{h}-0}{h}=h^{-\\frac{2}{3}}\\to+\\infty$。此时曲线有垂直切线，但导数不存在，注意"切线存在"与"可导"不是一回事。',
          '振荡：差商极限不存在，如 $x\\sin\\dfrac{1}{x}$ 在 $0$ 处（补充定义函数值为 $0$），$\\dfrac{f(h)-f(0)}{h}=\\sin\\dfrac{1}{h}$ 在 $h\\to0$ 时振荡。这类必须回到差商极限，不能只看图形。'
        ],
        formulas: [
          '\\lim_{h\\to0}\\frac{|h|-0}{h}=\\pm1,\\qquad \\lim_{h\\to0}\\frac{\\sqrt[3]{h}}{h}=+\\infty'
        ],
        tips: [
          '绝对值、根式、分段点与振荡因子是判断可导性的四个高发位置，遇到时优先用定义检验。'
        ],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-2-1-x3',
        sectionId: 'tj-2-1',
        kind: 'formula',
        title: '切线、法线与过点的切线',
        brief: '切线斜率是导数值，法线斜率是负倒数；求过外部点的切线须先设切点。',
        body: [
          '曲线 $y=f(x)$ 在点 $(x_0,f(x_0))$ 处的切线为 $y-f(x_0)=f^{\\prime}(x_0)(x-x_0)$；当 $f^{\\prime}(x_0)\\neq0$ 时法线为 $y-f(x_0)=-\\dfrac{1}{f^{\\prime}(x_0)}(x-x_0)$。',
          '若 $f^{\\prime}(x_0)=0$，切线为水平线 $y=f(x_0)$，法线为竖直线 $x=x_0$；若 $f$ 在该点不可导但差商趋于无穷，则只有竖直线 $x=x_0$ 可作为切线。',
          '求"过某点 $P$（不在曲线上）的切线"时，设切点为 $(t,f(t))$，写出切线方程后把 $P$ 的坐标代入解出 $t$。方程关于 $t$ 可能有多个根，对应多条切线，不能只取一个。'
        ],
        formulas: [
          'y-f(x_0)=f^{\\prime}(x_0)(x-x_0),\\qquad y-f(x_0)=-\\frac{1}{f^{\\prime}(x_0)}(x-x_0)'
        ],
        tips: [
          '求"过点"的切线时，题目给的点不一定是切点；直接把它代入 $f^{\\prime}$ 是最常见的错误。'
        ],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-2-1-x4',
        sectionId: 'tj-2-1',
        kind: 'definition',
        title: '导函数与导数的区别',
        brief: '一点导数是数，区间上的导函数是函数；可导并不保证导函数连续或有界。',
        body: [
          '$f^{\\prime}(x_0)$ 是一个数，$f^{\\prime}(x)$ 是一个函数，二者通过"在 $x_0$ 处取值"联系。只有当 $f$ 在区间内每一点可导时，才得到定义在该区间上的导函数 $f^{\\prime}$。',
          '导函数本身未必连续。$f(x)=x^{2}\\sin\\dfrac{1}{x}$（$x\\neq0$）、$f(0)=0$ 在每一点都可导，但 $f^{\\prime}(x)=2x\\sin\\dfrac{1}{x}-\\cos\\dfrac{1}{x}$ 在 $x\\to0$ 时没有极限，故 $f^{\\prime}$ 在 $0$ 处不连续。',
          '类似地，导函数存在也不保证它在该点附近有界。因此不能对 $f^{\\prime}$ 随意使用连续函数的性质（如最值定理、介值定理），除非另有说明。'
        ],
        tips: [
          '$f^{\\prime}(x_0)$ 存在只说明该点差商极限存在，与 $f^{\\prime}$ 在该点是否连续无关。'
        ],
        exampleIds: ['te-tj-2-1-x2'],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-2-1-x1',
        sectionId: 'tj-2-1',
        label: '例 3',
        problem: '设 $f^{\\prime}(x_0)=2$，求 $\\lim\\limits_{h\\to0}\\dfrac{f(x_0+3h)-f(x_0-h)}{h}$。',
        approach: [
          '在分子中加减 $f(x_0)$，拆成两个可以配成差商的结构。',
          '分别把增量配成 $3h$ 与 $-h$，再用 $f^{\\prime}(x_0)$ 表示。'
        ],
        solution: [
          '加减同一项：$f(x_0+3h)-f(x_0-h)=\\left[f(x_0+3h)-f(x_0)\\right]-\\left[f(x_0-h)-f(x_0)\\right]$。',
          '第一个方括号除以 $3h$ 再乘 $3h$：$\\left[f(x_0+3h)-f(x_0)\\right]=3h\\cdot\\dfrac{f(x_0+3h)-f(x_0)}{3h}$。',
          '第二个方括号同理：$\\left[f(x_0-h)-f(x_0)\\right]=(-h)\\cdot\\dfrac{f(x_0-h)-f(x_0)}{-h}$。',
          '当 $h\\to0$ 时 $3h\\to0$、$-h\\to0$，两个差商都趋于 $f^{\\prime}(x_0)=2$，故分子等于 $3h\\cdot2-(-h)\\cdot2=8h$ 再加高阶项。',
          '于是原式 $=\\lim\\limits_{h\\to0}\\dfrac{8h+o(h)}{h}=8$。'
        ],
        answer: '$8$。',
        keyMethod: '加减同一项拆成两个差商，系数差为 $(3-(-1))f^{\\prime}(x_0)$',
        commonError: '直接写 $(3-1)f^{\\prime}(x_0)=4$，把 $f(x_0-h)$ 的增量系数当成 $1$ 而忽略负号。',
        knowledgePoints: ['凑导数定义求极限', '导函数与导数的区别'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-2-1-x2',
        sectionId: 'tj-2-1',
        label: '例 4',
        problem: '设 $f(x)=x^{2}\\sin\\dfrac{1}{x}$（$x\\neq0$），$f(0)=0$。证明 $f$ 在 $x=0$ 处可导且 $f^{\\prime}(0)=0$，但 $f^{\\prime}(x)$ 在 $x=0$ 处不连续。',
        approach: [
          '用导数定义计算 $x=0$ 处的差商，借助正弦的有界性求极限。',
          '在 $x\\neq0$ 处用乘积与链式法则求 $f^{\\prime}(x)$，再看 $x\\to0$ 时的极限。'
        ],
        solution: [
          '在 $x=0$ 处用定义：$\\dfrac{f(h)-f(0)}{h}=\\dfrac{h^{2}\\sin\\frac{1}{h}}{h}=h\\sin\\dfrac{1}{h}$。',
          '由 $\\left|h\\sin\\dfrac{1}{h}\\right|\\le|h|\\to0$ 得 $f^{\\prime}(0)=\\lim\\limits_{h\\to0}h\\sin\\dfrac{1}{h}=0$，故 $f$ 在 $0$ 处可导。',
          '当 $x\\neq0$ 时，$f^{\\prime}(x)=2x\\sin\\dfrac{1}{x}+x^{2}\\cos\\dfrac{1}{x}\\cdot\\left(-\\dfrac{1}{x^{2}}\\right)=2x\\sin\\dfrac{1}{x}-\\cos\\dfrac{1}{x}$。',
          '考察 $x\\to0$ 时的极限：$2x\\sin\\dfrac{1}{x}\\to0$，而 $\\cos\\dfrac{1}{x}$ 在 $x\\to0$ 时振荡（取 $x_n=\\dfrac{1}{2n\\pi}$ 得 $\\cos\\dfrac{1}{x_n}=1$，取 $y_n=\\dfrac{1}{(2n+1)\\pi}$ 得 $\\cos\\dfrac{1}{y_n}=-1$）。',
          '故 $\\lim\\limits_{x\\to0}f^{\\prime}(x)$ 不存在，而 $f^{\\prime}(0)=0$，所以 $f^{\\prime}$ 在 $x=0$ 处不连续。'
        ],
        answer: '$f^{\\prime}(0)=0$，但 $f^{\\prime}$ 在 $0$ 处不连续。',
        keyMethod: '定义算特殊点导数，公式算一般点导数，再用海涅定理说明极限不存在',
        commonError: '看到 $f$ 处处可导就断言 $f^{\\prime}$ 连续；本题正是"可导不必导函数连续"的标准反例。',
        knowledgePoints: ['导函数与导数的区别', '连续但不可导的三种典型形态'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-2-2': {
    cards: [
      {
        id: 'tc-tj-2-2-x1',
        sectionId: 'tj-2-2',
        kind: 'formula',
        title: '基本求导公式总表',
        brief: '幂、指、对、三角、反三角与双曲函数的导数，是复合求导的零件库。',
        body: [
          '幂与指对：$(x^{a})^{\\prime}=ax^{a-1}$，$(a^{x})^{\\prime}=a^{x}\\ln a$，$(e^{x})^{\\prime}=e^{x}$，$(\\ln x)^{\\prime}=\\dfrac{1}{x}$，$(\\log_a x)^{\\prime}=\\dfrac{1}{x\\ln a}$。',
          '三角：$(\\sin x)^{\\prime}=\\cos x$，$(\\cos x)^{\\prime}=-\\sin x$，$(\\tan x)^{\\prime}=\\sec^{2}x$，$(\\cot x)^{\\prime}=-\\csc^{2}x$，$(\\sec x)^{\\prime}=\\sec x\\tan x$，$(\\csc x)^{\\prime}=-\\csc x\\cot x$。',
          '反三角：$(\\arcsin x)^{\\prime}=\\dfrac{1}{\\sqrt{1-x^{2}}}$，$(\\arccos x)^{\\prime}=-\\dfrac{1}{\\sqrt{1-x^{2}}}$，$(\\arctan x)^{\\prime}=\\dfrac{1}{1+x^{2}}$，$(\\operatorname{arccot}x)^{\\prime}=-\\dfrac{1}{1+x^{2}}$。'
        ],
        formulas: [
          '(\\tan x)^{\\prime}=\\sec^{2}x,\\qquad (\\arcsin x)^{\\prime}=\\frac{1}{\\sqrt{1-x^{2}}},\\qquad (\\arctan x)^{\\prime}=\\frac{1}{1+x^{2}}'
        ],
        tips: [
          '反三角函数的导数符号容易记反：$\\arcsin$ 与 $\\arctan$ 为正，$\\arccos$ 与 $\\operatorname{arccot}$ 为负。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-2-2-x2',
        sectionId: 'tj-2-2',
        kind: 'method',
        title: '多层复合的逐层求导',
        brief: '由外向内逐层求导并相乘，层数与乘积因子数必须一致；能先化简就先化简。',
        body: [
          '由外向内逐层求导：$y=\\ln\\sin(x^{2})$ 的导数为 $\\dfrac{1}{\\sin(x^{2})}\\cdot\\cos(x^{2})\\cdot2x$。每穿过一层函数，就乘上该层内函数的导数。',
          '含根式与分式时先化简可以减少层次：$y=\\sqrt{\\dfrac{1-x}{1+x}}$ 可先取对数变成 $\\dfrac{1}{2}\\left[\\ln(1-x)-\\ln(1+x)\\right]$ 再求导，或先平方后用隐函数求导。',
          '多层复合最容易漏乘最内层的导数。写清中间变量 $u,v$，逐层记录"对谁求导"，能有效避免漏项与混用。'
        ],
        formulas: [
          '\\left(\\ln\\sin(x^{2})\\right)^{\\prime}=\\frac{\\cos(x^{2})}{\\sin(x^{2})}\\cdot2x'
        ],
        tips: [
          '每穿过一层就乘一个内层导数，层数与因子个数必须相同。'
        ],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-2-2-x3',
        sectionId: 'tj-2-2',
        kind: 'theorem',
        title: '反函数求导的条件辨析',
        brief: '原函数单调可导且导数非零，反函数才可导；导数非零这一条不可省。',
        body: [
          '反函数求导法则：若 $x=\\varphi(y)$ 在区间上单调、可导且 $\\varphi^{\\prime}(y)\\neq0$，则反函数 $y=f(x)$ 可导，且 $f^{\\prime}(x)=\\dfrac{1}{\\varphi^{\\prime}(y)}$。单调、可导、导数非零三个条件缺一不可。',
          '$\\varphi^{\\prime}(y)=0$ 时结论失效：$y=x^{3}$ 在 $0$ 处导数为 $0$，其反函数 $y=\\sqrt[3]{x}$ 在 $0$ 处不可导（差商 $h^{-\\frac{2}{3}}$ 趋于无穷）。这说明"导数非零"保证反函数有有限导数。',
          '求反函数在某点的导数时，应先由 $x_0=\\varphi(y_0)$ 确定对应的 $y_0$，再算 $\\dfrac{1}{\\varphi^{\\prime}(y_0)}$；直接对反函数的表达式硬求导往往更繁琐且易错。'
        ],
        formulas: [
          'f^{\\prime}(x)=\\frac{1}{\\varphi^{\\prime}(y)},\\qquad \\varphi^{\\prime}(y)\\ne0'
        ],
        tips: [
          '$f^{\\prime}(x_0)$ 中的 $x_0$ 要先换成 $y_0$ 再代入原函数的导数，不能把 $x_0$ 直接代入 $\\varphi^{\\prime}$。'
        ],
        exampleIds: ['te-tj-2-2-x2'],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-2-2-x4',
        sectionId: 'tj-2-2',
        kind: 'method',
        title: '分段函数求导函数',
        brief: '非分界点用公式，分界点用定义算左右导数，再把结果并入对应段。',
        body: [
          '非分界点用求导公式逐段求；分界点必须用定义计算左、右导数，二者存在且相等才可导。',
          '求出分界点的导数后，要把它写进对应段的导函数表达式中：左导数归左段、右导数归右段，否则导函数在该点会缺失。',
          '常见情形：$|x|$ 在 $0$ 处不可导；若分界点两侧的表达式相同（如两段都是 $x^{2}$），则由公式算出的值与定义结果一致，但仍建议用定义验证，避免两侧表达式在分界点附近不一致。'
        ],
        formulas: [
          'f_{\\pm}^{\\prime}(x_0)=\\lim_{h\\to0^{\\pm}}\\frac{f(x_0+h)-f(x_0)}{h}'
        ],
        tips: [
          '先证可导再写导函数：左右导数不相等时，导函数在该点不存在，不能硬写成分段形式。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-2-2-x1',
        sectionId: 'tj-2-2',
        label: '例 2',
        problem: '求 $y=\\ln\\left(x+\\sqrt{1+x^{2}}\\right)$ 的导数。',
        approach: [
          '外层是对数、内层是根式与多项式之和，用链式法则逐层求导。',
          '把括号内导数通分，观察与分母的约分关系。'
        ],
        solution: [
          '设 $u=x+\\sqrt{1+x^{2}}$，则 $y=\\ln u$。',
          '由链式法则：$y^{\\prime}=\\dfrac{1}{u}\\cdot u^{\\prime}=\\dfrac{1}{x+\\sqrt{1+x^{2}}}\\left(1+\\dfrac{x}{\\sqrt{1+x^{2}}}\\right)$。',
          '括号内通分：$1+\\dfrac{x}{\\sqrt{1+x^{2}}}=\\dfrac{\\sqrt{1+x^{2}}+x}{\\sqrt{1+x^{2}}}$。',
          '与前面的分母约去 $x+\\sqrt{1+x^{2}}$，得 $y^{\\prime}=\\dfrac{1}{\\sqrt{1+x^{2}}}$。'
        ],
        answer: '$y^{\\prime}=\\dfrac{1}{\\sqrt{1+x^{2}}}$。',
        keyMethod: '链式法则加通分约分，识别"分子恰为分母导数"的结构',
        commonError: '对 $\\sqrt{1+x^{2}}$ 求导时漏掉内层因子，写成 $\\dfrac{1}{2\\sqrt{1+x^{2}}}$ 而不是 $\\dfrac{x}{\\sqrt{1+x^{2}}}$。',
        knowledgePoints: ['多层复合的逐层求导', '基本求导公式总表'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-2-2-x2',
        sectionId: 'tj-2-2',
        label: '例 3',
        problem: '用反函数求导法则证明 $(\\arcsin x)^{\\prime}=\\dfrac{1}{\\sqrt{1-x^{2}}}$，$-1<x<1$。',
        approach: [
          '把 $y=\\arcsin x$ 改写成 $x=\\sin y$，并注明 $y$ 的取值范围。',
          '验证单调与导数非零，再用 $f^{\\prime}(x)=\\dfrac{1}{\\varphi^{\\prime}(y)}$，最后用 $\\cos y>0$ 脱去绝对值。'
        ],
        solution: [
          '设 $y=\\arcsin x$，则 $x=\\sin y$，其中 $y\\in\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)$，$x\\in(-1,1)$。',
          '$x=\\sin y$ 在 $\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)$ 上严格单调且可导，$\\dfrac{dx}{dy}=\\cos y$。',
          '当 $y\\in\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)$ 时 $\\cos y>0$，故 $\\dfrac{dx}{dy}\\neq0$，满足反函数求导的条件。',
          '由反函数求导法则：$\\dfrac{dy}{dx}=\\dfrac{1}{\\cos y}$。',
          '由 $\\sin y=x$ 与 $\\cos y>0$ 得 $\\cos y=\\sqrt{1-\\sin^{2}y}=\\sqrt{1-x^{2}}$。',
          '所以 $(\\arcsin x)^{\\prime}=\\dfrac{1}{\\sqrt{1-x^{2}}}$，$x\\in(-1,1)$；在端点 $x=\\pm1$ 处差商无界，导数不存在。'
        ],
        answer: '$(\\arcsin x)^{\\prime}=\\dfrac{1}{\\sqrt{1-x^{2}}}$，$-1<x<1$。',
        keyMethod: '反函数求导公式，配合三角函数在不同象限的符号',
        commonError: '把 $\\cos y$ 写成 $\\pm\\sqrt{1-x^{2}}$ 后不说明取正号的依据；本题中 $y\\in\\left(-\\frac{\\pi}{2},\\frac{\\pi}{2}\\right)$ 保证 $\\cos y>0$。',
        knowledgePoints: ['反函数求导的条件辨析', '基本求导公式总表'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-2-3': {
    cards: [
      {
        id: 'tc-tj-2-3-x1',
        sectionId: 'tj-2-3',
        kind: 'formula',
        title: '分式函数的 n 阶导数',
        brief: '一次因式的倒数有统一公式；真分式先拆成部分分式再逐项套用。',
        body: [
          '$\\left(\\dfrac{1}{x+a}\\right)^{(n)}=\\dfrac{(-1)^{n}n!}{(x+a)^{n+1}}$，更一般地 $\\left(\\dfrac{1}{ax+b}\\right)^{(n)}=\\dfrac{(-1)^{n}n!a^{n}}{(ax+b)^{n+1}}$。',
          '真分式先拆成部分分式再逐项用上式：$\\dfrac{1}{x^{2}-a^{2}}=\\dfrac{1}{2a}\\left(\\dfrac{1}{x-a}-\\dfrac{1}{x+a}\\right)$，拆开后每项都能直接写 $n$ 阶导数。',
          '对数型：$\\left(\\ln(ax+b)\\right)^{(n)}=\\dfrac{(-1)^{n-1}(n-1)!a^{n}}{(ax+b)^{n}}$（$n\\ge1$），可由 $\\ln(ax+b)$ 求一次导得 $\\dfrac{a}{ax+b}$ 后套用上式推出。'
        ],
        formulas: [
          '\\left(\\frac{1}{x+a}\\right)^{(n)}=\\frac{(-1)^{n}n!}{(x+a)^{n+1}}'
        ],
        tips: [
          '拆项时系数 $\\dfrac{1}{2a}$ 不要漏，它会影响每一项的系数与最终结果。'
        ],
        exampleIds: ['te-tj-2-3-x2'],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-2-3-x2',
        sectionId: 'tj-2-3',
        kind: 'method',
        title: '归纳、猜测与证明的完整流程',
        brief: '先求前三阶找规律，写出通式猜测，再用数学归纳法证明。',
        body: [
          '求 $n$ 阶导数的通用流程：先算出 $y^{\\prime}$、$y^{\\prime\\prime}$、$y^{\\prime\\prime\\prime}$，观察系数、符号与幂次的规律，写出 $y^{(n)}$ 的猜测式，再用数学归纳法证明。',
          '归纳步骤：验证 $n=1$ 时公式成立；假设 $n=k$ 时公式成立，对 $y^{(k)}$ 再求一次导，验证所得形式与 $n=k+1$ 时的公式一致。',
          '符号规律常用 $(-1)^{n}$ 或 $(-1)^{n-1}$ 表示。写前几阶时必须保留符号，否则归纳假设与目标形式无法对齐，证明会断裂。'
        ],
        formulas: [
          'y^{(n)}=(-1)^{n}\\,\\frac{n!}{(x+a)^{n+1}}'
        ],
        tips: [
          '只写猜测不证归纳是常见失分；题目要求"求 $n$ 阶导数"时应给出经证明的通式。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-2-3-x3',
        sectionId: 'tj-2-3',
        kind: 'formula',
        title: '莱布尼茨公式的降维用法',
        brief: '把多项式因子取作 u，其高阶导数为零，求和自动截断为有限项。',
        body: [
          '莱布尼茨公式：$(uv)^{(n)}=\\sum\\limits_{k=0}^{n}\\binom{n}{k}u^{(n-k)}v^{(k)}$。当其中一个因子是多项式时，它的高阶导数很快为零，求和只剩前面几项。',
          '例如求 $(x^{2}e^{2x})^{(n)}$，取 $u=x^{2}$，只需 $k=0,1,2$ 三项：$x^{2}\\left(e^{2x}\\right)^{(n)}+n\\cdot2x\\left(e^{2x}\\right)^{(n-1)}+\\dfrac{n(n-1)}{2}\\cdot2\\left(e^{2x}\\right)^{(n-2)}$。',
          '若两个因子都不是多项式，强行使用莱布尼茨公式不会简化计算；此时应先用三角恒等式合并，或先拆项再求导。'
        ],
        formulas: [
          '(uv)^{(n)}=\\sum_{k=0}^{n}\\binom{n}{k}u^{(n-k)}v^{(k)}'
        ],
        tips: [
          '求和指标不要写反：让多项式因子的导数阶数递增，项数才在其次数之后截断。'
        ],
        exampleIds: ['te-tj-2-3-x1'],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-2-3-x4',
        sectionId: 'tj-2-3',
        kind: 'formula',
        title: '常用 n 阶导数速查',
        brief: '指数、正弦、余弦、幂与对数的 n 阶导数通式，是归纳与莱布尼茨计算的零件。',
        body: [
          '指数：$\\left(e^{ax}\\right)^{(n)}=a^{n}e^{ax}$。三角：$(\\sin ax)^{(n)}=a^{n}\\sin\\left(ax+\\dfrac{n\\pi}{2}\\right)$，$(\\cos ax)^{(n)}=a^{n}\\cos\\left(ax+\\dfrac{n\\pi}{2}\\right)$。',
          '幂：$(x^{m})^{(n)}=m(m-1)\\cdots(m-n+1)x^{m-n}$（$n\\le m$），当 $n>m$ 时为零。',
          '对数：$\\left(\\ln(1+x)\\right)^{(n)}=\\dfrac{(-1)^{n-1}(n-1)!}{(1+x)^{n}}$（$n\\ge1$）。'
        ],
        formulas: [
          '(\\sin ax)^{(n)}=a^{n}\\sin\\left(ax+\\frac{n\\pi}{2}\\right)'
        ],
        tips: [
          '三角函数的 $n$ 阶导数是"相位平移 $\\dfrac{n\\pi}{2}$"，不是"乘以 $n$"，也不是"平移 $n\\pi$"。'
        ],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-2-3-x1',
        sectionId: 'tj-2-3',
        label: '例 2',
        problem: '求 $y=x^{2}e^{2x}$ 的 $n$ 阶导数 $y^{(n)}$。',
        approach: [
          '取多项式 $u=x^{2}$，其 $3$ 阶及以上导数为零，用莱布尼茨公式只需三项。',
          '把 $\\left(e^{2x}\\right)^{(k)}=2^{k}e^{2x}$ 代入，整理并提取公因式。'
        ],
        solution: [
          '取 $u=x^{2}$，$v=e^{2x}$，则 $u^{\\prime}=2x$，$u^{\\prime\\prime}=2$，$u^{(k)}=0$（$k\\ge3$）；$v^{(k)}=2^{k}e^{2x}$。',
          '由莱布尼茨公式，只有 $k=0,1,2$ 三项非零：$y^{(n)}=x^{2}\\cdot2^{n}e^{2x}+n\\cdot2x\\cdot2^{n-1}e^{2x}+\\dfrac{n(n-1)}{2}\\cdot2\\cdot2^{n-2}e^{2x}$。',
          '化简前两项：$2^{n}x^{2}e^{2x}+n2^{n}xe^{2x}$；第三项系数为 $n(n-1)2^{n-2}$。',
          '提取公因式 $2^{n-2}e^{2x}$：$y^{(n)}=2^{n-2}e^{2x}\\left[4x^{2}+4nx+n(n-1)\\right]$。',
          '用 $n=1$ 检验：$2^{-1}e^{2x}\\left(4x^{2}+4x\\right)=e^{2x}\\left(2x^{2}+2x\\right)$，与直接求导结果一致。'
        ],
        answer: '$y^{(n)}=2^{n-2}e^{2x}\\left[4x^{2}+4nx+n(n-1)\\right]$。',
        keyMethod: '莱布尼茨公式配合多项式高阶导数为零的截断性质',
        commonError: '漏掉 $k=2$ 的常数项，只写前两项；或把 $\\left(e^{2x}\\right)^{(n-k)}$ 写成 $e^{2x}$ 而漏掉因子 $2^{n-k}$。',
        knowledgePoints: ['莱布尼茨公式的降维用法', '常用 n 阶导数速查'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-2-3-x2',
        sectionId: 'tj-2-3',
        label: '例 3',
        problem: '求 $y=\\dfrac{1}{x^{2}-1}$ 的 $n$ 阶导数 $y^{(n)}$。',
        approach: [
          '先把真分式拆成两个一次因式倒数之差。',
          '对每一项套用 $\\left(\\dfrac{1}{x+a}\\right)^{(n)}$ 的公式，合并同类项。'
        ],
        solution: [
          '部分分式分解：$\\dfrac{1}{x^{2}-1}=\\dfrac{1}{2}\\left(\\dfrac{1}{x-1}-\\dfrac{1}{x+1}\\right)$。',
          '由公式 $\\left(\\dfrac{1}{x+a}\\right)^{(n)}=\\dfrac{(-1)^{n}n!}{(x+a)^{n+1}}$，分别取 $a=-1$ 与 $a=1$。',
          '得 $\\left(\\dfrac{1}{x-1}\\right)^{(n)}=\\dfrac{(-1)^{n}n!}{(x-1)^{n+1}}$，$\\left(\\dfrac{1}{x+1}\\right)^{(n)}=\\dfrac{(-1)^{n}n!}{(x+1)^{n+1}}$。',
          '两式相减并乘以 $\\dfrac{1}{2}$：$y^{(n)}=\\dfrac{(-1)^{n}n!}{2}\\left[\\dfrac{1}{(x-1)^{n+1}}-\\dfrac{1}{(x+1)^{n+1}}\\right]$。',
          '$n=1$ 时公式给出 $-\\dfrac{1}{2}\\left[\\dfrac{1}{(x-1)^{2}}-\\dfrac{1}{(x+1)^{2}}\\right]$，与直接求导 $y^{\\prime}=-\\dfrac{1}{2}\\left[\\dfrac{1}{(x-1)^{2}}-\\dfrac{1}{(x+1)^{2}}\\right]$ 一致。'
        ],
        answer: '$y^{(n)}=\\dfrac{(-1)^{n}n!}{2}\\left[\\dfrac{1}{(x-1)^{n+1}}-\\dfrac{1}{(x+1)^{n+1}}\\right]$。',
        keyMethod: '部分分式拆项后逐项使用一次因式倒数的 n 阶导数公式',
        commonError: '拆项时漏掉系数 $\\dfrac{1}{2}$；或把 $\\dfrac{1}{x+1}$ 的导数符号写成正号。',
        knowledgePoints: ['分式函数的 n 阶导数', '归纳、猜测与证明的完整流程'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-2-4': {
    cards: [
      {
        id: 'tc-tj-2-4-x1',
        sectionId: 'tj-2-4',
        kind: 'method',
        title: '隐函数求二阶导数',
        brief: '先对方程求导解出一阶导数，再对一阶导数的表达式求导并把旧结果代回。',
        body: [
          '一阶导数：方程两边对 $x$ 求导，凡含 $y$ 的项都要乘 $y^{\\prime}$（把 $y$ 视为 $x$ 的函数），然后解出 $y^{\\prime}=\\dfrac{\\cdots}{\\cdots}$。',
          '二阶导数：对 $y^{\\prime}$ 的表达式再对 $x$ 求导。此时 $y$ 与 $y^{\\prime}$ 都随 $x$ 变化，求导后把一阶导数的旧结果整体代回，最终只保留 $x$ 与 $y$。',
          '也可以对一阶方程再求一次导，直接得到含 $y^{\\prime\\prime}$ 的方程；两种做法等价。要点是不要漏掉 $y^{\\prime}$ 项在求导时产生的 $y^{\\prime\\prime}$。'
        ],
        formulas: [
          'y^{\\prime\\prime}=\\frac{d}{dx}\\left(\\frac{\\cdots}{\\cdots}\\right)\\Big|_{y^{\\prime}=\\text{一阶结果}}'
        ],
        tips: [
          '求二阶导数时必须把 $y^{\\prime}$ 的旧表达式代回，否则答案里会残留 $y^{\\prime}$。',
          '代入具体点时，先在第一阶段求出该点的 $y^{\\prime}$，再代入第二阶段，顺序不能反。'
        ],
        exampleIds: ['te-tj-2-4-x1'],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-2-4-x2',
        sectionId: 'tj-2-4',
        kind: 'formula',
        title: '参数方程的二阶导数',
        brief: '二阶导是对 x 求导：先对 t 求导，再除以 dx/dt，不能写成两个二阶导数之比。',
        body: [
          '一阶导数：$\\dfrac{dy}{dx}=\\dfrac{\\psi^{\\prime}(t)}{\\varphi^{\\prime}(t)}$，要求 $\\varphi^{\\prime}(t)\\neq0$。',
          '二阶导数：$\\dfrac{d^{2}y}{dx^{2}}=\\dfrac{d}{dt}\\left(\\dfrac{\\psi^{\\prime}(t)}{\\varphi^{\\prime}(t)}\\right)\\cdot\\dfrac{1}{\\varphi^{\\prime}(t)}=\\dfrac{\\psi^{\\prime\\prime}(t)\\varphi^{\\prime}(t)-\\psi^{\\prime}(t)\\varphi^{\\prime\\prime}(t)}{\\left[\\varphi^{\\prime}(t)\\right]^{3}}$。',
          '不能写成 $\\dfrac{\\psi^{\\prime\\prime}(t)}{\\varphi^{\\prime\\prime}(t)}$：二阶导数是"对 $x$ 求导"，而 $\\psi^{\\prime\\prime}$ 只是对 $t$ 求导的结果，中间还要除以 $\\varphi^{\\prime}(t)$。'
        ],
        formulas: [
          '\\frac{d^{2}y}{dx^{2}}=\\frac{\\psi^{\\prime\\prime}(t)\\varphi^{\\prime}(t)-\\psi^{\\prime}(t)\\varphi^{\\prime\\prime}(t)}{\\left[\\varphi^{\\prime}(t)\\right]^{3}}'
        ],
        tips: [
          '每一步对 $t$ 求导后都要再除一次 $\\varphi^{\\prime}(t)$，忘记这一步是参数方程二阶导的典型错误。'
        ],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-2-4-x3',
        sectionId: 'tj-2-4',
        kind: 'method',
        title: '幂指函数与多因子积的对数求导',
        brief: '两边取对数把乘除幂化为加减乘，再求导并乘以 y 本身。',
        body: [
          '对数求导法：两边取绝对值后再取对数，得 $\\ln|y|=\\cdots$；对 $x$ 求导得 $\\dfrac{y^{\\prime}}{y}=\\cdots$；最后 $y^{\\prime}=y\\cdot\\cdots$。',
          '适用对象：幂指函数 $u(x)^{v(x)}$、多因子乘除、含根式的复杂分式。取对数把乘变加、除变减、幂变系数，把繁琐的乘积法则化为简单求和。',
          '例：$y=x^{\\sin x}$（$x>0$）。取对数得 $\\ln y=\\sin x\\ln x$，求导得 $\\dfrac{y^{\\prime}}{y}=\\cos x\\ln x+\\dfrac{\\sin x}{x}$，故 $y^{\\prime}=x^{\\sin x}\\left(\\cos x\\ln x+\\dfrac{\\sin x}{x}\\right)$。'
        ],
        formulas: [
          'y=u^{v}\\ (u>0):\\quad y^{\\prime}=u^{v}\\left(v^{\\prime}\\ln u+\\frac{vu^{\\prime}}{u}\\right)'
        ],
        tips: [
          '取对数前要保证 $y>0$；若 $y$ 可能为负，先取 $|y|$ 求导，再按分段讨论符号。'
        ],
        exampleIds: ['te-tj-2-4-x2'],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-2-4-x4',
        sectionId: 'tj-2-4',
        kind: 'method',
        title: '相关变化率的四步建模',
        brief: '设变量、找关系式、对时间求导、再代数值，顺序不能颠倒。',
        body: [
          '步骤：① 画图并设出所有随时间变化的量；② 找出它们之间的几何或物理关系式；③ 两边对时间 $t$ 求导，用链式法则把各量的变化率联系起来；④ 代入已知数值，求出未知的变化率。',
          '关键是"先建立关系式再求导"。把某个量在某一时刻的瞬时值提前代入，会把它当作常数，求导后变化率消失，这是相关变化率题目的头号错误。',
          '常见模型：梯子下滑、圆锥注水、球体膨胀、两点距离变化。单位要统一，结果的正负号要结合"增大"或"减小"作文字说明。'
        ],
        formulas: [
          '\\frac{dV}{dt}=\\frac{dV}{dr}\\cdot\\frac{dr}{dt}'
        ],
        tips: [
          '关系式中的每个变量都是 $t$ 的函数，求导时每个变量都要乘上自己的变化率，不能只对一个变量求导。'
        ],
        exampleIds: ['te-tj-2-4-x2'],
        tags: ['core'],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-2-4-x1',
        sectionId: 'tj-2-4',
        label: '例 3',
        problem: '设 $y=y(x)$ 由方程 $x^{2}+xy+y^{2}=3$ 确定，求曲线在点 $(1,1)$ 处的 $y^{\\prime}$ 与 $y^{\\prime\\prime}$。',
        approach: [
          '方程两边对 $x$ 求导，解出 $y^{\\prime}$ 后代入点 $(1,1)$。',
          '对一阶方程再求一次导，得到含 $y^{\\prime\\prime}$ 的方程，再代入已知值。'
        ],
        solution: [
          '两边对 $x$ 求导（$y$ 是 $x$ 的函数）：$2x+y+xy^{\\prime}+2yy^{\\prime}=0$。',
          '代入 $x=1$、$y=1$：$2+1+y^{\\prime}+2y^{\\prime}=0$，即 $3+3y^{\\prime}=0$，得 $y^{\\prime}=-1$。',
          '对 $2x+y+xy^{\\prime}+2yy^{\\prime}=0$ 再对 $x$ 求导：$2+y^{\\prime}+y^{\\prime}+xy^{\\prime\\prime}+2\\left(y^{\\prime}\\right)^{2}+2yy^{\\prime\\prime}=0$。',
          '代入 $x=1$、$y=1$、$y^{\\prime}=-1$：$2-1-1+y^{\\prime\\prime}+2+2y^{\\prime\\prime}=0$。',
          '即 $2+3y^{\\prime\\prime}=0$，得 $y^{\\prime\\prime}=-\\dfrac{2}{3}$。'
        ],
        answer: '$y^{\\prime}=-1$，$y^{\\prime\\prime}=-\\dfrac{2}{3}$。',
        keyMethod: '隐函数逐次求导，先求一阶再代入求二阶',
        commonError: '对 $xy$ 求导时只写 $y$ 或只写 $xy^{\\prime}$；正确结果是 $y+xy^{\\prime}$。',
        knowledgePoints: ['隐函数求二阶导数', '参数方程的二阶导数'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-2-4-x2',
        sectionId: 'tj-2-4',
        label: '例 4',
        problem: '一质点沿曲线 $y=x^{2}$ 运动，其横坐标 $x$ 以 $3\\ \\mathrm{cm/s}$ 的速率增大。当 $x=2$ 时，求质点到原点距离的增长速率（单位 $\\mathrm{cm/s}$）。',
        approach: [
          '设距离 $s=\\sqrt{x^{2}+y^{2}}$，用 $y=x^{2}$ 消去 $y$，把 $s$ 写成 $x$ 的函数。',
          '两边对 $t$ 求导，用链式法则联系 $\\dfrac{ds}{dt}$ 与 $\\dfrac{dx}{dt}$，最后代入 $x=2$。'
        ],
        solution: [
          '设质点到原点的距离为 $s=\\sqrt{x^{2}+y^{2}}$，代入 $y=x^{2}$ 得 $s=\\sqrt{x^{2}+x^{4}}=x\\sqrt{1+x^{2}}$（此时 $x>0$）。',
          '对 $x$ 求导：$\\dfrac{ds}{dx}=\\sqrt{1+x^{2}}+x\\cdot\\dfrac{x}{\\sqrt{1+x^{2}}}=\\dfrac{1+2x^{2}}{\\sqrt{1+x^{2}}}$。',
          '对 $t$ 求导：$\\dfrac{ds}{dt}=\\dfrac{ds}{dx}\\cdot\\dfrac{dx}{dt}$。',
          '当 $x=2$ 时 $\\dfrac{ds}{dx}=\\dfrac{1+8}{\\sqrt{5}}=\\dfrac{9}{\\sqrt{5}}$，又 $\\dfrac{dx}{dt}=3$。',
          '故 $\\dfrac{ds}{dt}=\\dfrac{9}{\\sqrt{5}}\\times3=\\dfrac{27}{\\sqrt{5}}=\\dfrac{27\\sqrt{5}}{5}\\approx12.07$（$\\mathrm{cm/s}$）。'
        ],
        answer: '$\\dfrac{27\\sqrt{5}}{5}\\ \\mathrm{cm/s}$，约为 $12.07\\ \\mathrm{cm/s}$。',
        keyMethod: '先消元建立距离与 x 的关系式，再用链式法则对 t 求导',
        commonError: '先把 $x=2$ 代入得 $s=2\\sqrt{5}$ 再求导，此时 $s$ 成了常数，变化率为零。',
        knowledgePoints: ['相关变化率的四步建模', '隐函数求二阶导数'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-2-5': {
    cards: [
      {
        id: 'tc-tj-2-5-x1',
        sectionId: 'tj-2-5',
        kind: 'theorem',
        title: '可微的充要条件与线性主部唯一',
        brief: '一元函数可微与可导等价，且线性主部的系数必为导数值。',
        body: [
          '$f$ 在 $x_0$ 可微，指存在与 $\\Delta x$ 无关的常数 $A$，使 $\\Delta y=A\\Delta x+o(\\Delta x)$。可以证明这样的 $A$ 若存在则唯一，且 $A=f^{\\prime}(x_0)$，故一元函数可微与可导等价。',
          '于是 $dy=f^{\\prime}(x_0)\\Delta x=f^{\\prime}(x_0)dx$，其中自变量微分规定为 $dx=\\Delta x$。',
          '$dy$ 是 $\\Delta x$ 的线性函数，而 $\\Delta y$ 一般不是；二者之差是比 $\\Delta x$ 高阶的无穷小，这正是"以直代曲"的精确含义。'
        ],
        formulas: [
          '\\Delta y=A\\Delta x+o(\\Delta x)\\iff A=f^{\\prime}(x_0)'
        ],
        tips: [
          '$dy$ 与 $\\Delta y$ 只在 $\\Delta x\\to0$ 时近似相等；$\\Delta x$ 较大时误差不可忽略。'
        ],
        exampleIds: ['te-tj-2-5-x2'],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-2-5-x2',
        sectionId: 'tj-2-5',
        kind: 'formula',
        title: '一阶微分形式不变性',
        brief: '无论 u 是自变量还是中间变量，一阶微分都写成 f 的导数乘 du。',
        body: [
          '一阶微分形式不变性：只要 $y=f(u)$ 可微，无论 $u$ 是自变量还是中间变量，都有 $dy=f^{\\prime}(u)\\,du$。',
          '由此求复合函数的微分不必区分层次：$y=\\sin(x^{2})$ 直接写 $dy=\\cos(x^{2})\\,d(x^{2})=\\cos(x^{2})\\cdot2x\\,dx$。',
          '该性质是换元积分法的理论基础：$\\int f(\\varphi(x))\\varphi^{\\prime}(x)\\,dx=\\int f(u)\\,du$ 正是把 $\\varphi^{\\prime}(x)\\,dx$ 整体看成 $du$。'
        ],
        formulas: [
          'dy=f^{\\prime}(u)\\,du'
        ],
        tips: [
          '形式不变性只对一阶微分成立；二阶微分没有这种不变性，$d^{2}y\\neq f^{\\prime\\prime}(u)\\,du^{2}$。'
        ],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-2-5-x3',
        sectionId: 'tj-2-5',
        kind: 'method',
        title: '误差估计与近似计算',
        brief: '用 dy 近似 Δy，绝对误差约为 |dy|，相对误差为 |dy/y|。',
        body: [
          '用 $dy$ 近似 $\\Delta y$ 时，误差 $\\Delta y-dy$ 是比 $\\Delta x$ 高阶的无穷小。工程上常直接用 $|dy|$ 作为绝对误差的估计，相对误差为 $\\left|\\dfrac{dy}{y}\\right|$。',
          '近似计算：$f(x_0+\\Delta x)\\approx f(x_0)+f^{\\prime}(x_0)\\Delta x$。选择 $x_0$ 的原则是 $f(x_0)$ 与 $f^{\\prime}(x_0)$ 都容易精确计算，同时 $|\\Delta x|$ 尽量小。',
          '乘积的相对误差在一阶近似下等于各因子相对误差之和，这一规律是微分用于误差传播的典型用法。'
        ],
        formulas: [
          'f(x_0+\\Delta x)\\approx f(x_0)+f^{\\prime}(x_0)\\Delta x,\\qquad \\left|\\frac{dy}{y}\\right|=\\left|\\frac{f^{\\prime}(x_0)\\Delta x}{f(x_0)}\\right|'
        ],
        tips: [
          '近似公式给出的是函数值，不是微分；求 $f(0.98)$ 时应取 $x_0=1$、$\\Delta x=-0.02$，符号不能丢。'
        ],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-2-5-x4',
        sectionId: 'tj-2-5',
        kind: 'method',
        title: '隐函数与参数方程的微分',
        brief: '两边取微分把 dy 当未知量解出；参数方程则分别求 dx 与 dy 后相除。',
        body: [
          '隐函数 $F(x,y)=0$ 的微分：两边逐项取微分，把 $dy$ 当作未知量解出。例如 $x^{2}+y^{2}=1$ 两边微分得 $2x\\,dx+2y\\,dy=0$，故 $dy=-\\dfrac{x}{y}\\,dx$，与 $y^{\\prime}=-\\dfrac{x}{y}$ 一致。',
          '参数方程 $x=\\varphi(t)$、$y=\\psi(t)$ 的微分：$dx=\\varphi^{\\prime}(t)\\,dt$，$dy=\\psi^{\\prime}(t)\\,dt$，相除即得 $\\dfrac{dy}{dx}=\\dfrac{\\psi^{\\prime}(t)}{\\varphi^{\\prime}(t)}$。',
          '用微分求导时，只有在 $dx\\neq0$ 时才能两边相除；$dx=0$ 对应竖直切线，需要单独讨论。'
        ],
        formulas: [
          'x^{2}+y^{2}=1\\ \\Longrightarrow\\ dy=-\\frac{x}{y}\\,dx'
        ],
        tips: [
          '隐函数微分时，$d(y^{2})=2y\\,dy$ 中的 $dy$ 不能漏；它正是待求的微分。'
        ],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-2-5-x1',
        sectionId: 'tj-2-5',
        label: '例 2',
        problem: '求函数 $y=e^{2x}\\cos x$ 的微分 $dy$。',
        approach: [
          '先用乘积法则与链式法则求导函数。',
          '再乘以 $dx$ 得到微分；注意 $dy$ 是 $x$ 与 $dx$ 的表达式。'
        ],
        solution: [
          '由乘积法则：$y^{\\prime}=\\left(e^{2x}\\right)^{\\prime}\\cos x+e^{2x}\\left(\\cos x\\right)^{\\prime}$。',
          '计算各项：$\\left(e^{2x}\\right)^{\\prime}=2e^{2x}$，$\\left(\\cos x\\right)^{\\prime}=-\\sin x$。',
          '故 $y^{\\prime}=2e^{2x}\\cos x-e^{2x}\\sin x=e^{2x}\\left(2\\cos x-\\sin x\\right)$。',
          '由 $dy=y^{\\prime}\\,dx$ 得 $dy=e^{2x}\\left(2\\cos x-\\sin x\\right)dx$。'
        ],
        answer: '$dy=e^{2x}\\left(2\\cos x-\\sin x\\right)dx$。',
        keyMethod: '先求导函数再乘 dx，保持微分形式完整',
        commonError: '只写出导数 $y^{\\prime}$ 就当作微分答案，漏掉 $dx$；微分必须带 $dx$。',
        knowledgePoints: ['可微的充要条件与线性主部唯一', '一阶微分形式不变性'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-2-5-x2',
        sectionId: 'tj-2-5',
        label: '例 3',
        problem: '用微分的定义证明：若 $f$ 在 $x_0$ 处可微，则 $f$ 在 $x_0$ 处连续。',
        approach: [
          '写出可微的定义 $\\Delta y=A\\Delta x+o(\\Delta x)$。',
          '估计 $|\\Delta y|$ 的上界，令 $\\Delta x\\to0$ 得 $\\Delta y\\to0$，再按连续定义下结论。'
        ],
        solution: [
          '由 $f$ 在 $x_0$ 可微，存在常数 $A$，使 $\\Delta y=A\\Delta x+o(\\Delta x)$，即 $\\lim\\limits_{\\Delta x\\to0}\\dfrac{\\Delta y-A\\Delta x}{\\Delta x}=0$。',
          '于是 $\\dfrac{|\\Delta y|}{|\\Delta x|}\\le|A|+\\left|\\dfrac{\\Delta y-A\\Delta x}{\\Delta x}\\right|$，右端在 $\\Delta x$ 充分小时有界，记为 $M$。',
          '当 $\\Delta x\\to0$ 时，$|\\Delta y|\\le M|\\Delta x|\\to0$，故 $\\lim\\limits_{\\Delta x\\to0}\\Delta y=0$。',
          '而 $\\Delta y=f(x_0+\\Delta x)-f(x_0)$，上式即 $\\lim\\limits_{x\\to x_0}f(x)=f(x_0)$。',
          '所以 $f$ 在 $x_0$ 处连续。逆命题不成立：$|x|$ 在 $0$ 处连续但不可微。'
        ],
        answer: '可微必连续；反之不成立。',
        keyMethod: '用 $o(\\Delta x)$ 语言估计增量，回到连续的定义',
        commonError: '直接说"因为可微所以连续"而不给论证；本题要求的是用微分定义完成证明。',
        knowledgePoints: ['可微的充要条件与线性主部唯一', '误差估计与近似计算'],
        source: '同济第七版·内容补强'
      }
    ]
  }
}
