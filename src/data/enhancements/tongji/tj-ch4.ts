import type { SectionEnhancementMap } from '../types'

export const tjCh4: SectionEnhancementMap = {
  'tj-4-1': {
    cards: [
      {
        id: 'tc-tj-4-1-x1',
        sectionId: 'tj-4-1',
        kind: 'theorem',
        title: '原函数存在性与间断点的限制',
        brief: '连续函数必有原函数；含第一类间断点的函数在含该点的区间上一定没有原函数。',
        body: [
          '原函数存在定理：区间上的连续函数一定有原函数。但反过来，存在原函数的函数未必连续，例如含振荡间断的函数也可能有原函数。',
          '若 $f$ 在区间内含第一类间断点（可去或跳跃），则 $f$ 在该区间上没有原函数。理由：导函数不能有第一类间断点——若 $F^{\\prime}=f$，用拉格朗日中值定理可推出 $f$ 在每点都有"介值性"，与跳跃或可去间断矛盾。',
          '因此"分段函数一定有原函数"是错的：符号函数 $\\operatorname{sgn}x$ 在 $x=0$ 处跳跃，它在包含 $0$ 的区间上没有原函数。判断是否存在原函数，先看有没有第一类间断点。'
        ],
        formulas: [
          'f\\in C(I)\\ \\Longrightarrow\\ \\exists F:\\ F^{\\prime}(x)=f(x)\\ (x\\in I)'
        ],
        tips: [
          '连续只是原函数存在的充分条件，不是必要条件；但出现跳跃或可去间断时，原函数一定不存在。'
        ],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-4-1-x2',
        sectionId: 'tj-4-1',
        kind: 'formula',
        title: '线性性质与拆项技巧',
        brief: '积分可逐项进行；三角降次与代数拆项是把被积式化为基本积分表的关键。',
        body: [
          '线性性质：$\\int\\left[k_1f(x)+k_2g(x)\\right]dx=k_1\\int f(x)\\,dx+k_2\\int g(x)\\,dx$，其中 $k_1,k_2$ 为常数。它允许把和式拆开逐项积分。',
          '三角降次：$\\sin^{2}x=\\dfrac{1-\\cos2x}{2}$，$\\cos^{2}x=\\dfrac{1+\\cos2x}{2}$，$\\sin x\\cos x=\\dfrac{\\sin2x}{2}$。遇到偶次幂的三角函数，先降次再积分。',
          '代数拆项：$\\dfrac{x^{2}}{1+x^{2}}=1-\\dfrac{1}{1+x^{2}}$，$\\dfrac{1}{x(x+1)}=\\dfrac{1}{x}-\\dfrac{1}{x+1}$。把分子凑成分母的倍数或差，是化为基本积分表的常用手段。'
        ],
        formulas: [
          '\\sin^{2}x=\\frac{1-\\cos2x}{2},\\qquad \\frac{x^{2}}{1+x^{2}}=1-\\frac{1}{1+x^{2}}'
        ],
        tips: [
          '线性性质只对常数系数成立；$\\int f(x)g(x)\\,dx\\neq\\int f\\,dx\\cdot\\int g\\,dx$，乘积必须另行处理。'
        ],
        exampleIds: ['te-tj-4-1-x1'],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-4-1-x3',
        sectionId: 'tj-4-1',
        kind: 'definition',
        title: '原函数族与分段常数',
        brief: '同一区间上任意两个原函数相差常数；定义域不连通时各区间常数可以不同。',
        body: [
          '同一区间上，$f$ 的任意两个原函数之差为常数，因此全体原函数为 $F(x)+C$。若定义域分成互不相交的区间，则每个区间上可以取各自独立的常数，不能用一个 $C$ 概括。',
          '例如 $f(x)=\\dfrac{1}{x}$ 在 $(-\\infty,0)$ 与 $(0,+\\infty)$ 上的原函数分别是 $\\ln(-x)+C_1$ 与 $\\ln x+C_2$，两个常数可以不同，因此写作 $\\ln|x|+C$ 只是形式上的简写。',
          '初始条件 $F(x_0)=y_0$ 用于确定常数：先求出通解，再代入；分段情形只确定 $x_0$ 所在区间的那一个常数，其余常数仍自由。'
        ],
        formulas: [
          '\\int f(x)\\,dx=F(x)+C,\\qquad F^{\\prime}(x)=f(x)'
        ],
        tips: [
          '定义域不连通时，"任意常数 $C$"应理解为"各区间上分别取常数"。'
        ],
        exampleIds: ['te-tj-4-1-x2'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-4-1-x4',
        sectionId: 'tj-4-1',
        kind: 'method',
        title: '由已知原函数或积分曲线求特解',
        brief: '已知一个原函数就掌握全部原函数；过定点或给定初值即可定出常数。',
        body: [
          '若已知 $F$ 是 $f$ 的一个原函数，则 $\\int f(x)\\,dx=F(x)+C$；若还知道积分曲线过点 $(x_0,y_0)$，代入得 $C=y_0-F(x_0)$，特解随之确定。',
          '检验积分结果：对结果求导应回到被积函数。含 $\\ln|\\cdot|$、$\\arctan$、$\\arcsin$ 的结果，求导时注意链式因子与符号。',
          '要区分 $F$ 与 $f$：题目说"$F$ 是 $f$ 的原函数"意味着 $F^{\\prime}=f$，而 $\\int f=F+C$；$\\int F\\,dx$ 是另一个积分，不能混用。'
        ],
        formulas: [
          '\\int f(x)\\,dx=F(x)+C,\\qquad F^{\\prime}(x)=f(x)'
        ],
        tips: [
          '把"$F$ 是 $f$ 的原函数"误读成"$f$ 是 $F$ 的原函数"，会导致整个计算反向。'
        ],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-4-1-x1',
        sectionId: 'tj-4-1',
        label: '例 2',
        problem: '求 $\\int\\left(\\dfrac{1}{x^{2}}+\\cos x-2^{x}\\right)dx$。',
        approach: [
          '用线性性质把积分拆成三项。',
          '逐项套用基本积分表，最后统一加一个任意常数。'
        ],
        solution: [
          '由线性性质：原式 $=\\int x^{-2}\\,dx+\\int\\cos x\\,dx-\\int2^{x}\\,dx$。',
          '第一项：$\\int x^{-2}\\,dx=\\dfrac{x^{-1}}{-1}+C_1=-\\dfrac{1}{x}+C_1$。',
          '第二项：$\\int\\cos x\\,dx=\\sin x+C_2$。',
          '第三项：$\\int2^{x}\\,dx=\\dfrac{2^{x}}{\\ln2}+C_3$。',
          '合并并把三个常数并为 $C$：原式 $=-\\dfrac{1}{x}+\\sin x-\\dfrac{2^{x}}{\\ln2}+C$。'
        ],
        answer: '$-\\dfrac{1}{x}+\\sin x-\\dfrac{2^{x}}{\\ln2}+C$。',
        keyMethod: '线性拆分后逐项查基本积分表',
        commonError: '把 $\\int2^{x}dx$ 写成 $\\dfrac{2^{x}}{\\ln2}$ 时漏掉分母，或误写成 $2^{x}\\ln2$。',
        knowledgePoints: ['线性性质与拆项技巧', '原函数族与分段常数'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-4-1-x2',
        sectionId: 'tj-4-1',
        label: '例 3',
        problem: '设 $f(x)=\\begin{cases}x^{2}, & x<1\\\\ x, & x\\ge1\\end{cases}$，求满足 $F(0)=0$ 且在 $(-\\infty,+\\infty)$ 上连续可导、$F^{\\prime}(x)=f(x)$ 的原函数 $F$。',
        approach: [
          '分段求出各自的原函数，各带一个常数。',
          '用 $F(0)=0$ 定左段常数，用 $x=1$ 处的连续性定右段常数，最后验证可导性。'
        ],
        solution: [
          '当 $x<1$ 时，$F(x)=\\dfrac{x^{3}}{3}+C_1$；当 $x\\ge1$ 时，$F(x)=\\dfrac{x^{2}}{2}+C_2$。',
          '由 $F(0)=0$ 且 $0<1$，得 $C_1=0$，即左段为 $\\dfrac{x^{3}}{3}$。',
          '连续性要求 $\\lim\\limits_{x\\to1^{-}}F(x)=F(1)$：$\\dfrac{1}{3}=\\dfrac{1}{2}+C_2$，故 $C_2=-\\dfrac{1}{6}$。',
          '验证可导：左导数 $\\left.\\left(\\dfrac{x^{3}}{3}\\right)^{\\prime}\\right|_{x=1}=1$，右导数 $\\left.\\left(\\dfrac{x^{2}}{2}-\\dfrac{1}{6}\\right)^{\\prime}\\right|_{x=1}=1$，二者相等，故 $F^{\\prime}(1)=1=f(1)$。',
          '在其余点 $F^{\\prime}=f$ 由各段求导直接成立。'
        ],
        answer: '$F(x)=\\begin{cases}\\dfrac{x^{3}}{3}, & x<1\\\\ \\dfrac{x^{2}}{2}-\\dfrac{1}{6}, & x\\ge1\\end{cases}$。',
        keyMethod: '分段积分后用连续性拼接常数，再验证分界点可导',
        commonError: '两个分段各配一个任意常数就结束，导致 $F$ 在 $x=1$ 处间断，$F$ 不可导，更不是 $f$ 的原函数。',
        knowledgePoints: ['原函数族与分段常数', '原函数存在性与间断点的限制'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-4-2': {
    cards: [
      {
        id: 'tc-tj-4-2-x1',
        sectionId: 'tj-4-2',
        kind: 'formula',
        title: '常见凑微分清单',
        brief: '把被积式中的一部分写成某个函数的微分，是凑微分法的全部要点。',
        body: [
          '幂与指对：$x^{a}\\,dx=\\dfrac{1}{a+1}d\\left(x^{a+1}\\right)$，$\\dfrac{dx}{x}=d(\\ln|x|)$，$e^{x}\\,dx=d(e^{x})$，$a^{x}\\,dx=\\dfrac{1}{\\ln a}d\\left(a^{x}\\right)$。',
          '三角：$\\cos x\\,dx=d(\\sin x)$，$\\sin x\\,dx=-d(\\cos x)$，$\\sec^{2}x\\,dx=d(\\tan x)$，$\\dfrac{dx}{1+x^{2}}=d(\\arctan x)$，$\\dfrac{dx}{\\sqrt{1-x^{2}}}=d(\\arcsin x)$。',
          '其他：$\\dfrac{dx}{x^{2}}=-d\\left(\\dfrac{1}{x}\\right)$，$\\dfrac{dx}{\\sqrt{x}}=2d(\\sqrt{x})$，$\\dfrac{dx}{x\\ln x}=d(\\ln|\\ln x|)$。'
        ],
        formulas: [
          '\\int f(\\varphi(x))\\varphi^{\\prime}(x)\\,dx=\\left.\\int f(u)\\,du\\right|_{u=\\varphi(x)}'
        ],
        tips: [
          '凑微分前先看被积式中是否已有内层函数的导数因子；没有则需要乘一个常数把它配出来。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-4-2-x2',
        sectionId: 'tj-4-2',
        kind: 'method',
        title: '配方法处理二次式',
        brief: '把二次三项式配成平方加常数，再按常数符号选反正切或对数公式。',
        body: [
          '含 $x^{2}+px+q$ 的积分先配方：$x^{2}+px+q=\\left(x+\\dfrac{p}{2}\\right)^{2}+\\left(q-\\dfrac{p^{2}}{4}\\right)$，令 $u=x+\\dfrac{p}{2}$ 化为标准形。',
          '若剩余常数 $a^{2}=q-\\dfrac{p^{2}}{4}>0$：$\\int\\dfrac{dx}{u^{2}+a^{2}}=\\dfrac{1}{a}\\arctan\\dfrac{u}{a}+C$；$\\int\\dfrac{dx}{\\sqrt{u^{2}+a^{2}}}=\\ln\\left|u+\\sqrt{u^{2}+a^{2}}\\right|+C$。',
          '若剩余常数为负，即 $q-\\dfrac{p^{2}}{4}=-a^{2}$，则二次式可分解为两个一次因式，改用部分分式或 $\\dfrac{1}{2a}\\ln\\left|\\dfrac{u-a}{u+a}\\right|+C$。'
        ],
        formulas: [
          '\\int\\frac{dx}{x^{2}+px+q}=\\frac{1}{a}\\arctan\\frac{x+\\frac{p}{2}}{a}+C\\quad\\left(a^{2}=q-\\frac{p^{2}}{4}>0\\right)'
        ],
        tips: [
          '配方时常数项是 $q-\\dfrac{p^{2}}{4}$，不是 $q$；漏掉 $\\dfrac{p^{2}}{4}$ 会使 $a$ 的取值错误。'
        ],
        exampleIds: ['te-tj-4-2-x1'],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-4-2-x3',
        sectionId: 'tj-4-2',
        kind: 'method',
        title: '第二类换元的回代与辅助三角形',
        brief: '三角代换求出 t 的原函数后必须回代，可借直角三角形读出各三角函数值。',
        body: [
          '三角代换求出关于 $t$ 的原函数后必须回代为 $x$。方法有三种：由代换式解出 $t$；直接用三角恒等式；画辅助直角三角形读出各三角函数值。',
          '如 $x=a\\sin t$ 时 $\\sin t=\\dfrac{x}{a}$，$\\cos t=\\dfrac{\\sqrt{a^{2}-x^{2}}}{a}$，$\\tan t=\\dfrac{x}{\\sqrt{a^{2}-x^{2}}}$，符号由 $t$ 的取值范围确定。',
          '根式代换 $t=\\sqrt[n]{ax+b}$ 则直接反解 $x=\\dfrac{t^{n}-b}{a}$，回代更简单；但要保留定义域限制（如 $t\\ge0$），否则会引入不属于原式的分支。'
        ],
        formulas: [
          'x=a\\sin t:\\quad \\cos t=\\frac{\\sqrt{a^{2}-x^{2}}}{a},\\qquad t=\\arcsin\\frac{x}{a}'
        ],
        tips: [
          '回代后的结果应只含 $x$；若还残留 $t$，说明回代没有完成。'
        ],
        exampleIds: ['te-tj-4-2-x2'],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-4-2-x4',
        sectionId: 'tj-4-2',
        kind: 'method',
        title: '常见三角积分与降次',
        brief: '偶次幂降次、奇次幂拆出一个因子凑微分；sec 与 csc 的积分有固定对数式。',
        body: [
          '$\\int\\sin^{2}x\\,dx$、$\\int\\cos^{2}x\\,dx$ 用半角公式降次；$\\int\\sin^{3}x\\,dx$ 拆出一个 $\\sin x$，把 $\\sin^{2}x=1-\\cos^{2}x$ 化为 $\\cos x$ 的多项式，再令 $u=\\cos x$。',
          '基本结果：$\\int\\tan x\\,dx=-\\ln|\\cos x|+C$，$\\int\\cot x\\,dx=\\ln|\\sin x|+C$，$\\int\\sec x\\,dx=\\ln|\\sec x+\\tan x|+C$，$\\int\\csc x\\,dx=\\ln|\\csc x-\\cot x|+C$。',
          '$\\int\\dfrac{dx}{\\sin x\\cos x}$ 可利用 $\\sin^{2}x+\\cos^{2}x=1$ 拆成 $\\tan x+\\cot x$ 分别积分，避免使用万能代换。'
        ],
        formulas: [
          '\\int\\tan x\\,dx=-\\ln|\\cos x|+C,\\qquad \\int\\sec x\\,dx=\\ln|\\sec x+\\tan x|+C'
        ],
        tips: [
          '$\\int\\sec x\\,dx$ 的对数里是 $\\sec x+\\tan x$，$\\int\\csc x\\,dx$ 是 $\\csc x-\\cot x$，两者的加减号不要混。'
        ],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-4-2-x1',
        sectionId: 'tj-4-2',
        label: '例 3',
        problem: '求 $\\int\\dfrac{dx}{x^{2}+4x+9}$。',
        approach: [
          '分母配方写成平方加常数。',
          '令 $u=x+2$，套用 $\\int\\dfrac{du}{u^{2}+a^{2}}$ 的公式。'
        ],
        solution: [
          '配方：$x^{2}+4x+9=\\left(x+2\\right)^{2}+5$，其中 $a=\\sqrt{5}$。',
          '令 $u=x+2$，则 $du=dx$，积分为 $\\int\\dfrac{du}{u^{2}+5}$。',
          '由公式 $\\int\\dfrac{du}{u^{2}+a^{2}}=\\dfrac{1}{a}\\arctan\\dfrac{u}{a}+C$，得 $\\dfrac{1}{\\sqrt{5}}\\arctan\\dfrac{u}{\\sqrt{5}}+C$。',
          '回代 $u=x+2$：$\\dfrac{1}{\\sqrt{5}}\\arctan\\dfrac{x+2}{\\sqrt{5}}+C$。'
        ],
        answer: '$\\dfrac{1}{\\sqrt{5}}\\arctan\\dfrac{x+2}{\\sqrt{5}}+C$。',
        keyMethod: '配方后化为标准反正切积分',
        commonError: '配方后把常数写成 $9$ 或 $4$，得到错误的 $a$；正确常数是 $9-\\dfrac{4^{2}}{4}=9-4=5$。',
        knowledgePoints: ['配方法处理二次式', '常见凑微分清单'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-4-2-x2',
        sectionId: 'tj-4-2',
        label: '例 4',
        problem: '求 $\\int\\dfrac{dx}{\\sqrt{x^{2}+a^{2}}}$（$a>0$）。',
        approach: [
          '令 $x=a\\tan t$ 消去根号，注意 $t$ 的取值范围。',
          '积分得到 $\\sec t$ 的积分后，用辅助三角形回代。'
        ],
        solution: [
          '令 $x=a\\tan t$，$t\\in\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)$，则 $dx=a\\sec^{2}t\\,dt$。',
          '此时 $\\sqrt{x^{2}+a^{2}}=\\sqrt{a^{2}\\tan^{2}t+a^{2}}=a\\sec t$（因 $\\sec t>0$）。',
          '代入：$\\int\\dfrac{a\\sec^{2}t}{a\\sec t}\\,dt=\\int\\sec t\\,dt=\\ln|\\sec t+\\tan t|+C$。',
          '回代：$\\tan t=\\dfrac{x}{a}$，$\\sec t=\\dfrac{\\sqrt{x^{2}+a^{2}}}{a}$。',
          '故原式 $=\\ln\\left|\\dfrac{\\sqrt{x^{2}+a^{2}}+x}{a}\\right|+C=\\ln\\left|x+\\sqrt{x^{2}+a^{2}}\\right|+C^{\\ast}$，其中常数项 $-\\ln a$ 已并入 $C^{\\ast}$。'
        ],
        answer: '$\\ln\\left|x+\\sqrt{x^{2}+a^{2}}\\right|+C$。',
        keyMethod: '正切代换消根号，再用辅助三角形回代',
        commonError: '写成 $\\sqrt{a^{2}\\sec^{2}t}=a\\sec t$ 却不说明 $\\sec t>0$；若 $t$ 的取值范围选错，需带绝对值。',
        knowledgePoints: ['第二类换元的回代与辅助三角形', '常见三角积分与降次'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-4-3': {
    cards: [
      {
        id: 'tc-tj-4-3-x1',
        sectionId: 'tj-4-3',
        kind: 'method',
        title: '分部积分的降次策略',
        brief: '多项式乘超越函数时取多项式作 u，每分部一次次数降一。',
        body: [
          '$\\int x^{n}e^{ax}\\,dx$、$\\int x^{n}\\sin ax\\,dx$、$\\int x^{n}\\cos ax\\,dx$：取 $u=x^{n}$、$dv$ 为超越部分，每分部一次多项式的次数降一，共分部 $n$ 次即可化为基本积分。',
          '$\\int x^{n}\\ln x\\,dx$、$\\int x^{n}\\arctan x\\,dx$：反过来取 $u=\\ln x$ 或 $u=\\arctan x$、$dv=x^{n}dx$，一次分部就把对数或反三角化为有理式。',
          '选取原则可概括为"反对幂指三"：反三角、对数、幂、指数、三角依次优先作 $u$。越靠前求导后越简化，越靠后越容易积分。'
        ],
        formulas: [
          '\\int x^{n}e^{ax}\\,dx=\\frac{x^{n}e^{ax}}{a}-\\frac{n}{a}\\int x^{n-1}e^{ax}\\,dx'
        ],
        tips: [
          '每分部一次都要检查新积分是否比原积分简单；若变复杂，说明 $u$ 与 $dv$ 选反了。'
        ],
        exampleIds: ['te-tj-4-3-x1'],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-4-3-x2',
        sectionId: 'tj-4-3',
        kind: 'formula',
        title: '循环型积分',
        brief: '指数乘三角的积分分部两次后回到自身，移项解方程即可求出。',
        body: [
          '$\\int e^{ax}\\sin bx\\,dx$ 与 $\\int e^{ax}\\cos bx\\,dx$：连续分部两次，原积分重新出现，移项解出。两次分部中 $u$ 必须取同一类函数（都取指数或都取三角），否则会回到起点。',
          '结果：$\\int e^{ax}\\sin bx\\,dx=\\dfrac{e^{ax}\\left(a\\sin bx-b\\cos bx\\right)}{a^{2}+b^{2}}+C$，$\\int e^{ax}\\cos bx\\,dx=\\dfrac{e^{ax}\\left(a\\cos bx+b\\sin bx\\right)}{a^{2}+b^{2}}+C$。',
          '$\\int\\sec^{3}x\\,dx=\\dfrac{1}{2}\\left(\\sec x\\tan x+\\ln|\\sec x+\\tan x|\\right)+C$ 也是循环型，需先写成 $\\sec x\\cdot\\sec^{2}x$ 再分部。'
        ],
        formulas: [
          '\\int e^{ax}\\sin bx\\,dx=\\frac{e^{ax}\\left(a\\sin bx-b\\cos bx\\right)}{a^{2}+b^{2}}+C'
        ],
        tips: [
          '移项时把积分当作未知量解方程，最后仍要加常数 $C$；两次分部若换了 $u$ 的类别，会得到 $I=-I$ 的恒等式。'
        ],
        exampleIds: ['te-tj-4-3-x2'],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-4-3-x3',
        sectionId: 'tj-4-3',
        kind: 'formula',
        title: '单因子分部：对数与反三角',
        brief: '被积函数看似只有一项时，把 dx 当作 dv，一次分部即可消去对数或反三角。',
        body: [
          '$\\int\\ln x\\,dx=x\\ln x-x+C$：取 $u=\\ln x$、$dv=dx$，则 $du=\\dfrac{dx}{x}$、$v=x$，分部后化为 $\\int1\\,dx$。',
          '$\\int\\arctan x\\,dx=x\\arctan x-\\dfrac{1}{2}\\ln(1+x^{2})+C$，$\\int\\arcsin x\\,dx=x\\arcsin x+\\sqrt{1-x^{2}}+C$，都是同一思路。',
          '规律：被积函数"看不出是乘积"时，可把 $dx$ 当作 $dv$；分部一次通常就把对数或反三角求导消掉，剩下有理或根式积分。'
        ],
        formulas: [
          '\\int\\ln x\\,dx=x\\ln x-x+C,\\qquad \\int\\arctan x\\,dx=x\\arctan x-\\frac{1}{2}\\ln(1+x^{2})+C'
        ],
        tips: [
          '单因子分部后剩下的积分要能直接积出；若仍含对数或反三角，说明 $u$ 与 $dv$ 选反了。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-4-3-x4',
        sectionId: 'tj-4-3',
        kind: 'method',
        title: '多次分部与递推',
        brief: '高次幂需要多次分部；分部还可得递推公式，把高次积分化为低次。',
        body: [
          '求 $\\int x^{2}\\sin x\\,dx$ 需要分部两次：第一次降为 $\\int x\\cos x\\,dx$，第二次降为 $\\int\\sin x\\,dx$。每次都要把 $u$ 取为幂函数，保持降次方向不变。',
          '递推型：记 $I_n=\\int\\sin^{n}x\\,dx$，分部可得 $I_n=\\dfrac{n-1}{n}I_{n-2}-\\dfrac{\\sin^{n-1}x\\cos x}{n}$，它把 $n$ 次幂化为 $n-2$ 次幂，配合 $I_0=x+C$、$I_1=-\\cos x+C$ 可逐步求出。',
          '分部后若积分比原积分更复杂，应立即回头调整 $u$ 与 $dv$ 的选择，而不是继续硬算。'
        ],
        formulas: [
          'I_n=\\int\\sin^{n}x\\,dx=\\frac{n-1}{n}I_{n-2}-\\frac{\\sin^{n-1}x\\cos x}{n}'
        ],
        tips: [
          '多次分部时每一步的 $u$ 应保持同一类函数，否则降次方向被打断。'
        ],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-4-3-x1',
        sectionId: 'tj-4-3',
        label: '例 2',
        problem: '求 $\\int x\\arctan x\\,dx$。',
        approach: [
          '按"反对幂指三"，反三角优先作 $u$，幂函数凑进 $dv$。',
          '分部后出现 $\\dfrac{x^{2}}{1+x^{2}}$，用代数和 $\\dfrac{x^{2}}{1+x^{2}}=1-\\dfrac{1}{1+x^{2}}$ 拆开。'
        ],
        solution: [
          '取 $u=\\arctan x$，$dv=x\\,dx$，则 $du=\\dfrac{dx}{1+x^{2}}$，$v=\\dfrac{x^{2}}{2}$。',
          '分部：$\\int x\\arctan x\\,dx=\\dfrac{x^{2}}{2}\\arctan x-\\dfrac{1}{2}\\int\\dfrac{x^{2}}{1+x^{2}}\\,dx$。',
          '拆项：$\\dfrac{x^{2}}{1+x^{2}}=1-\\dfrac{1}{1+x^{2}}$，故 $\\int\\dfrac{x^{2}}{1+x^{2}}\\,dx=x-\\arctan x+C_1$。',
          '代回：原式 $=\\dfrac{x^{2}}{2}\\arctan x-\\dfrac{1}{2}\\left(x-\\arctan x\\right)+C$。',
          '合并同类项：原式 $=\\dfrac{x^{2}+1}{2}\\arctan x-\\dfrac{x}{2}+C$。'
        ],
        answer: '$\\dfrac{x^{2}+1}{2}\\arctan x-\\dfrac{x}{2}+C$。',
        keyMethod: '反三角作 u 分部，再用代数拆项化有理积分',
        commonError: '把 $v$ 取成 $x^{2}$ 而漏掉 $\\dfrac{1}{2}$，导致分部后系数错误。',
        knowledgePoints: ['分部积分的降次策略', '单因子分部：对数与反三角'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-4-3-x2',
        sectionId: 'tj-4-3',
        label: '例 3',
        problem: '求 $I=\\int e^{x}\\sin x\\,dx$。',
        approach: [
          '两次分部，$u$ 都取三角函数，保持同一类别。',
          '第二次分部后原积分重新出现，移项解出 $I$。'
        ],
        solution: [
          '第一次取 $u=\\sin x$，$dv=e^{x}dx$，则 $du=\\cos x\\,dx$，$v=e^{x}$，得 $I=e^{x}\\sin x-\\int e^{x}\\cos x\\,dx$。',
          '记 $J=\\int e^{x}\\cos x\\,dx$，再分部：取 $u=\\cos x$，$dv=e^{x}dx$，得 $J=e^{x}\\cos x+\\int e^{x}\\sin x\\,dx=e^{x}\\cos x+I$。',
          '代回：$I=e^{x}\\sin x-\\left(e^{x}\\cos x+I\\right)$。',
          '移项：$2I=e^{x}\\left(\\sin x-\\cos x\\right)$。',
          '故 $I=\\dfrac{e^{x}\\left(\\sin x-\\cos x\\right)}{2}+C$。',
          '检验：对结果求导得 $\\dfrac{e^{x}}{2}\\left(\\sin x-\\cos x+\\cos x+\\sin x\\right)=e^{x}\\sin x$，正确。'
        ],
        answer: '$\\dfrac{e^{x}\\left(\\sin x-\\cos x\\right)}{2}+C$。',
        keyMethod: '两次同类别分部后移项解方程',
        commonError: '第二次分部把 $u$ 换成指数函数，导致 $I$ 被消掉得到恒等式；两次必须取同一类 $u$。',
        knowledgePoints: ['循环型积分', '单因子分部：对数与反三角'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-4-4': {
    cards: [
      {
        id: 'tc-tj-4-4-x1',
        sectionId: 'tj-4-4',
        kind: 'method',
        title: '部分分式的待定系数法',
        brief: '按分母因式写出分解形式，再用赋值法或比较系数求常数。',
        body: [
          '分解形式由分母的因式决定：单一次因式 $(x-a)$ 对应 $\\dfrac{A}{x-a}$；$k$ 重一次因式对应 $\\dfrac{A_1}{x-a}+\\cdots+\\dfrac{A_k}{(x-a)^{k}}$；不可约二次因式 $x^{2}+px+q$ 对应 $\\dfrac{Bx+C}{x^{2}+px+q}$，若它还是 $k$ 重，则每一项都要配一个。',
          '待定系数有两种做法：通分后比较同次幂系数列方程组；或代入特殊值（尤其是各因式的根）快速求出部分常数。后者计算量小，通常先用它。',
          '若分子次数不低于分母，先做多项式除法，把假分式化为多项式加真分式，再对真分式分解。'
        ],
        formulas: [
          '\\frac{P(x)}{(x-a)(x-b)}=\\frac{A}{x-a}+\\frac{B}{x-b}'
        ],
        tips: [
          '分解形式的项数要与分母因式的重数一一对应；漏写重因式的低次项会导致方程组无解。'
        ],
        exampleIds: ['te-tj-4-4-x1'],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-4-4-x2',
        sectionId: 'tj-4-4',
        kind: 'formula',
        title: '有理函数积分的三种基本形式',
        brief: '一次因式、重一次因式、不可约二次因式，对应的原函数分别是对数、幂与反正切。',
        body: [
          '单次因式：$\\int\\dfrac{A}{x-a}\\,dx=A\\ln|x-a|+C$；$k$ 重因式：$\\int\\dfrac{A}{(x-a)^{k}}\\,dx=\\dfrac{A}{(1-k)(x-a)^{k-1}}+C$（$k\\ge2$）。',
          '二次因式：$\\int\\dfrac{Bx+C}{x^{2}+px+q}\\,dx$ 先把分子拆成"分母导数的倍数 + 常数"，前者积出对数，后者配方后用反正切。',
          '例：$\\dfrac{2x+3}{x^{2}+2x+5}=\\dfrac{(2x+2)+1}{x^{2}+2x+5}$，后者配方为 $(x+1)^{2}+4$，积分得 $\\ln(x^{2}+2x+5)+\\dfrac{1}{2}\\arctan\\dfrac{x+1}{2}+C$。'
        ],
        formulas: [
          '\\int\\frac{2x+p}{x^{2}+px+q}\\,dx=\\ln\\left(x^{2}+px+q\\right)+C'
        ],
        tips: [
          '配方后的分母是 $(x+\\frac{p}{2})^{2}+\\left(q-\\frac{p^{2}}{4}\\right)$，反正切里的常数是 $\\sqrt{q-\\frac{p^{2}}{4}}$。'
        ],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-4-4-x3',
        sectionId: 'tj-4-4',
        kind: 'method',
        title: '万能代换与三角有理式',
        brief: '令 t 等于 tan 二分之 x，把三角有理式化为有理函数；但应优先考虑更简单的凑微分。',
        body: [
          '三角有理式 $R(\\sin x,\\cos x)$ 可用万能代换 $t=\\tan\\dfrac{x}{2}$ 化为有理函数：$\\sin x=\\dfrac{2t}{1+t^{2}}$，$\\cos x=\\dfrac{1-t^{2}}{1+t^{2}}$，$dx=\\dfrac{2\\,dt}{1+t^{2}}$。',
          '万能代换一定能成功，但计算量大。若被积式关于 $\\sin x$ 为奇函数（只含 $\\sin x$ 的奇次幂），改用 $u=\\cos x$；关于 $\\cos x$ 为奇函数则令 $u=\\sin x$，往往更快。',
          '计算完成后要回代 $t=\\tan\\dfrac{x}{2}$，并注明结果成立的范围（排除使 $\\tan\\dfrac{x}{2}$ 无定义的点）。'
        ],
        formulas: [
          't=\\tan\\frac{x}{2}:\\quad \\sin x=\\frac{2t}{1+t^{2}},\\quad \\cos x=\\frac{1-t^{2}}{1+t^{2}},\\quad dx=\\frac{2\\,dt}{1+t^{2}}'
        ],
        tips: [
          '万能代换后分母常出现 $(1+t)^{2}$ 这类重因式，分解时不要漏掉重数对应的低次项。'
        ],
        exampleIds: ['te-tj-4-4-x2'],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-4-4-x4',
        sectionId: 'tj-4-4',
        kind: 'method',
        title: '简单无理函数的代换',
        brief: '令根号整体为新变量，把无理积分化为有理函数积分，再回代。',
        body: [
          '含 $\\sqrt[n]{ax+b}$：令 $t=\\sqrt[n]{ax+b}$，则 $x=\\dfrac{t^{n}-b}{a}$，$dx=\\dfrac{n}{a}t^{n-1}dt$，积分化为 $t$ 的有理函数。',
          '含 $\\sqrt{\\dfrac{ax+b}{cx+d}}$：直接令整个根式为 $t$，平方后解出 $x$，可同时消去分子分母两个根式。',
          '含 $\\sqrt{a^{2}-x^{2}}$、$\\sqrt{x^{2}\\pm a^{2}}$ 时用三角代换更自然。选择的标准是"换元后不再出现根号"，否则说明代换选得不合适。'
        ],
        formulas: [
          't=\\sqrt[n]{ax+b}:\\quad x=\\frac{t^{n}-b}{a},\\quad dx=\\frac{n}{a}t^{n-1}dt'
        ],
        tips: [
          '根式代换后要检查 $t$ 的取值范围（如 $t\\ge0$），回代时才能保证与原式等价。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-4-4-x1',
        sectionId: 'tj-4-4',
        label: '例 2',
        problem: '求 $\\int\\dfrac{x^{2}+1}{x(x-1)^{2}}\\,dx$。',
        approach: [
          '分母有单因式 $x$ 与二重因式 $(x-1)^{2}$，按重数写出三项分解。',
          '用赋值法求两个常数、比较最高次系数求第三个，再逐项积分。'
        ],
        solution: [
          '设 $\\dfrac{x^{2}+1}{x(x-1)^{2}}=\\dfrac{A}{x}+\\dfrac{B}{x-1}+\\dfrac{C}{(x-1)^{2}}$。',
          '去分母：$x^{2}+1=A(x-1)^{2}+Bx(x-1)+Cx$。',
          '令 $x=0$：$1=A\\cdot1$，得 $A=1$。',
          '令 $x=1$：$2=C\\cdot1$，得 $C=2$。',
          '比较 $x^{2}$ 的系数：$1=A+B$，故 $B=0$。',
          '逐项积分：$\\int\\dfrac{dx}{x}+2\\int\\dfrac{dx}{(x-1)^{2}}=\\ln|x|-\\dfrac{2}{x-1}+C$。'
        ],
        answer: '$\\ln|x|-\\dfrac{2}{x-1}+C$。',
        keyMethod: '按重数写部分分式，赋值法与比较系数结合',
        commonError: '分解时只写 $\\dfrac{B}{x-1}$ 而漏掉 $\\dfrac{C}{(x-1)^{2}}$，导致 $x=1$ 处无法赋值、结果缺少重因式项。',
        knowledgePoints: ['部分分式的待定系数法', '有理函数积分的三种基本形式'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-4-4-x2',
        sectionId: 'tj-4-4',
        label: '例 3',
        problem: '求 $\\int\\dfrac{dx}{1+\\sin x}$。',
        approach: [
          '用万能代换把三角有理式化为有理函数。',
          '化简后发现分母是完全平方，直接用幂函数公式积分并回代。'
        ],
        solution: [
          '令 $t=\\tan\\dfrac{x}{2}$，则 $\\sin x=\\dfrac{2t}{1+t^{2}}$，$dx=\\dfrac{2\\,dt}{1+t^{2}}$。',
          '分母：$1+\\sin x=1+\\dfrac{2t}{1+t^{2}}=\\dfrac{1+2t+t^{2}}{1+t^{2}}=\\dfrac{(1+t)^{2}}{1+t^{2}}$。',
          '代入：$\\int\\dfrac{2\\,dt}{1+t^{2}}\\cdot\\dfrac{1+t^{2}}{(1+t)^{2}}=\\int\\dfrac{2\\,dt}{(1+t)^{2}}$。',
          '积分：$\\int2(1+t)^{-2}\\,dt=-\\dfrac{2}{1+t}+C$。',
          '回代 $t=\\tan\\dfrac{x}{2}$，并化简：$\\dfrac{2}{1+t}=\\dfrac{2\\cos\\frac{x}{2}}{\\cos\\frac{x}{2}+\\sin\\frac{x}{2}}$，故原式 $=-\\dfrac{2\\cos\\frac{x}{2}}{\\cos\\frac{x}{2}+\\sin\\frac{x}{2}}+C$。',
          '该结果在 $1+\\sin x\\neq0$（即 $x\\neq-\\dfrac{\\pi}{2}+2k\\pi$）的区间上成立，与积分的存在范围一致。'
        ],
        answer: '$-\\dfrac{2\\cos\\frac{x}{2}}{\\cos\\frac{x}{2}+\\sin\\frac{x}{2}}+C$。',
        keyMethod: '万能代换化有理函数，完全平方后直接积分',
        commonError: '代换后把 $dx$ 写成 $\\dfrac{dt}{1+t^{2}}$，漏掉因子 $2$，导致结果整体差一个倍数。',
        knowledgePoints: ['万能代换与三角有理式', '有理函数积分的三种基本形式'],
        source: '同济第七版·内容补强'
      }
    ]
  }
}
