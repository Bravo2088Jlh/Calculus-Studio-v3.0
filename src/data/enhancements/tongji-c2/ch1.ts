import type { SectionEnhancementMap } from '../types'

export const tjC2Ch1: SectionEnhancementMap = {
  'tj-1-1': {
    cards: [
      {
        id: 'tc-tj-1-1-c2-1',
        sectionId: 'tj-1-1',
        kind: 'method',
        title: '抽象函数定义域的传递规则',
        brief: '由 f(g(x)) 的定义域 D 只能推出 g(D) 包含于 f 的定义域，不能一般性反推外层函数的完整定义域。',
        body: [
          '设 $f(g(x))$ 的定义域为 $D$。对每个 $x\\in D$，内层值 $g(x)$ 必须落在外层定义域 $D_f$ 内，因此只能得到 $g(D)\\subseteq D_f$。这是 $D_f$ 必须覆盖的部分，一般不能确定 $D_f$ 的全部；外层函数完全可能在其外还有定义。',
          '教材中“由复合函数定义域求外层定义域”的题目通常隐含约定：$f$ 的定义域取该复合式所要求的最小范围 $g(D)$。没有这一约定时，严格结论只是 $D_f\\supseteq g(D)$。例：$f(x^{2})$ 的定义域为 $[-2,2]$，则 $x^{2}\\in[0,4]$，只能断言 $[0,4]\\subseteq D_f$；按约定才写作 $D_f=[0,4]$。',
          '注意 $f(x^{2})$ 的自然定义域必须关于原点对称，因此 $[-1,2]$ 这类不对称区间不能作为它的自然定义域。反向问题：已知 $f$ 的定义域为 $[a,b]$，求 $f(g(x))$ 的定义域，则要解不等式 $a\\le g(x)\\le b$，同时保留 $g$ 自身的定义域。',
          '常见错误是把 $f(x^{2})$ 的定义域直接当作 $f$ 的定义域而不说明隐含约定，忽略内层函数自身的定义域，或给出不对称的复合函数自然定义域。复合函数的定义域必须同时满足内层有意义、内层输出落在外层定义域内两个条件。'
        ],
        tips: [
          '口诀：由复合定外层，求内层值域；由外层定复合，解内层不等式。',
          '答案必须写成区间或集合，并检查端点是否能取到。'
        ],
        tags: ['core'],
        source: '同济第七版·C.2 深度扩充'
      }
    ],
    examples: [
      {
        id: 'te-tj-1-1-c2-1',
        sectionId: 'tj-1-1',
        label: '例 5',
        problem: '设 $f(x)=\\ln\\left(x+\\sqrt{1+x^{2}}\\right)$。证明 $f$ 是奇函数，并求其反函数。',
        approach: [
          '先由 $x+\\sqrt{1+x^{2}}>0$ 确认定义域为 $\\mathbb{R}$。',
          '利用 $\\left(\\sqrt{1+x^{2}}-x\\right)\\left(\\sqrt{1+x^{2}}+x\\right)=1$ 证明奇性。',
          '令 $y=f(x)$，解出 $x$ 时把 $e^{y}$ 看作整体，转化为二次方程。'
        ],
        solution: [
          '因为 $\\sqrt{1+x^{2}}>|x|\\ge -x$，所以 $x+\\sqrt{1+x^{2}}>0$ 对一切 $x\\in\\mathbb{R}$ 成立，定义域为 $\\mathbb{R}$。',
          '又 $f(-x)=\\ln\\left(-x+\\sqrt{1+x^{2}}\\right)=\\ln\\dfrac{1}{x+\\sqrt{1+x^{2}}}=-f(x)$，故 $f$ 为奇函数。',
          '令 $y=\\ln\\left(x+\\sqrt{1+x^{2}}\\right)$，则 $e^{y}=x+\\sqrt{1+x^{2}}$。移项得 $\\sqrt{1+x^{2}}=e^{y}-x$，两边平方并整理：$1+x^{2}=e^{2y}-2xe^{y}+x^{2}$，即 $x=\\dfrac{e^{2y}-1}{2e^{y}}=\\dfrac{e^{y}-e^{-y}}{2}$。',
          '交换 $x$、$y$ 得反函数 $y=\\dfrac{e^{x}-e^{-x}}{2}$，定义域为 $\\mathbb{R}$，值域为 $\\mathbb{R}$。'
        ],
        answer: '$f$ 为奇函数；反函数为 $f^{-1}(x)=\\dfrac{e^{x}-e^{-x}}{2}$（$x\\in\\mathbb{R}$）。',
        keyMethod: '利用共轭式化倒数证明奇性，解指数方程时把 $e^{y}$ 视为整体',
        commonError: '平方后忘记说明 $e^{y}-x>0$，或把反函数的定义域误写成 $(0,+\\infty)$。',
        knowledgePoints: ['反函数、复合函数与初等函数', '抽象函数定义域的传递规则'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-1-2': {
    examples: [
      {
        id: 'te-tj-1-2-c2-1',
        sectionId: 'tj-1-2',
        label: '例 4',
        problem: '用数列极限的定义证明 $\\lim\\limits_{n\\to\\infty}\\left(\\sqrt{n+1}-\\sqrt{n}\\right)=0$。',
        approach: [
          '先对 $\\sqrt{n+1}-\\sqrt{n}$ 分子有理化，把它放大成一个只含 $n$ 的简单表达式。',
          '解不等式 $\\dfrac{1}{\\sqrt{n}}<\\varepsilon$ 求出 $N$。'
        ],
        solution: [
          '对任意 $\\varepsilon>0$，当 $n\\ge1$ 时，$0<\\sqrt{n+1}-\\sqrt{n}=\\dfrac{1}{\\sqrt{n+1}+\\sqrt{n}}<\\dfrac{1}{\\sqrt{n}}$。',
          '要使 $\\dfrac{1}{\\sqrt{n}}<\\varepsilon$，只需 $n>\\dfrac{1}{\\varepsilon^{2}}$。取 $N=\\left[\\dfrac{1}{\\varepsilon^{2}}\\right]+1$。',
          '则当 $n>N$ 时，有 $\\left|\\left(\\sqrt{n+1}-\\sqrt{n}\\right)-0\\right|<\\dfrac{1}{\\sqrt{n}}<\\varepsilon$，故极限为 $0$。'
        ],
        answer: '$\\lim\\limits_{n\\to\\infty}\\left(\\sqrt{n+1}-\\sqrt{n}\\right)=0$。',
        keyMethod: '分子有理化后放大，再解不等式确定 $N$',
        commonError: '有理化后把分母 $\\sqrt{n+1}+\\sqrt{n}$ 误放大为 $2\\sqrt{n+1}$ 或直接省略，导致 $N$ 的估计不严格。',
        knowledgePoints: ['数列极限的定义', '定义法证明数列极限的放缩与取 N'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-1-3': {
    examples: [
      {
        id: 'te-tj-1-3-c2-1',
        sectionId: 'tj-1-3',
        label: '例 4',
        problem: '用函数极限的 $\\varepsilon$-$\\delta$ 定义证明 $\\lim\\limits_{x\\to1}(2x+1)=3$。',
        approach: [
          '从 $|f(x)-A|<\\varepsilon$ 出发，提取出 $|x-1|$。',
          '反解出 $|x-1|$ 与 $\\varepsilon$ 的关系，取 $\\delta$。'
        ],
        solution: [
          '对任意 $\\varepsilon>0$，要使 $|(2x+1)-3|=2|x-1|<\\varepsilon$，只需 $|x-1|<\\dfrac{\\varepsilon}{2}$。',
          '取 $\\delta=\\dfrac{\\varepsilon}{2}$。当 $0<|x-1|<\\delta$ 时，有 $|(2x+1)-3|=2|x-1|<2\\delta=\\varepsilon$。',
          '按定义，$\\lim\\limits_{x\\to1}(2x+1)=3$。'
        ],
        answer: '极限为 $3$，证明如上。',
        keyMethod: '先放缩成 $|x-x_0|$ 的常数倍，再取 $\\delta=\\varepsilon/k$',
        commonError: '把 $\\delta$ 取成 $\\varepsilon$，导致 $2|x-1|<2\\varepsilon$，不满足定义中的 $\\varepsilon$。',
        knowledgePoints: ['函数极限的定义', '$\\varepsilon$-$\\delta$ 证明的放缩技巧'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-1-4': {
    cards: [
      {
        id: 'tc-tj-1-4-c2-1',
        sectionId: 'tj-1-4',
        kind: 'formula',
        title: '无穷小与无穷大的换算及运算禁区',
        brief: '同一过程中 $\\alpha\\to0$（$\\alpha\\neq0$）与 $1/\\alpha\\to\\infty$ 互为充要条件；但无穷小的商、无穷大的差不能直接套运算法则。',
        body: [
          '设 $\\alpha(x)$ 在同一极限过程中不为零，则 $\\alpha(x)\\to0\\iff\\dfrac{1}{\\alpha(x)}\\to\\infty$。这一换算把无穷大问题转化为无穷小问题，是求极限时常用的变形依据。',
          '无穷大与无穷小相乘、相除，以及两个无穷大相减，结果都不确定。$x\\sin\\dfrac1x$（$x\\to0$）是无穷小乘有界量，仍为无穷小；而 $x\\cdot\\dfrac1x=1$ 说明 $0\\cdot\\infty$ 型必须具体计算。$\\sqrt{x^{2}+x}-x$（$x\\to+\\infty$）是 $\\infty-\\infty$ 型，需有理化后才能定值。',
          '无穷大必无界，但无界不一定是无穷大。$f(x)=x\\sin x$ 在 $(0,+\\infty)$ 无界，却存在趋于零的点列使 $f$ 不趋于 $\\infty$。判断渐近线时，应回到 $f(x)\\to\\infty$ 的定义，不能只凭“无界”下结论。'
        ],
        formulas: [
          '\\alpha\\to0\\ (\\alpha\\ne0)\\iff\\frac1\\alpha\\to\\infty',
          '0\\cdot\\infty,\\quad \\infty-\\infty,\\quad \\frac{\\infty}{\\infty},\\quad \\frac00\\ \\text{均为未定式}'
        ],
        tips: [
          '看到 $\\infty-\\infty$ 先有理化或通分，看到 $0\\cdot\\infty$ 先化成商式。',
          '“无界”只否定有界性，不保证沿所有方向都趋于无穷。'
        ],
        tags: ['difficult'],
        source: '同济第七版·C.2 深度扩充'
      }
    ],
    examples: [
      {
        id: 'te-tj-1-4-c2-1',
        sectionId: 'tj-1-4',
        label: '例 4',
        problem: '求曲线 $y=\\dfrac{2x^{2}+x}{x^{2}-1}$ 的所有渐近线。',
        approach: [
          '先找使分母为零的点，判断是否为铅直渐近线。',
          '再比较 $x\\to\\pm\\infty$ 时分子与分母的次数，判断水平或斜渐近线。'
        ],
        solution: [
          '分母 $x^{2}-1=(x-1)(x+1)$，在 $x=\\pm1$ 处为零，而分子在 $x=1$ 时为 $3$、在 $x=-1$ 时为 $1$，均不为零，故 $x=1$ 与 $x=-1$ 都是铅直渐近线。',
          '当 $x\\to\\pm\\infty$ 时，$y=\\dfrac{2+x^{-1}}{1-x^{-2}}\\to2$，故 $y=2$ 是水平渐近线。',
          '由于分子与分母次数相同，不存在斜渐近线（水平渐近线已覆盖两端）。'
        ],
        answer: '铅直渐近线 $x=1$、$x=-1$；水平渐近线 $y=2$。',
        keyMethod: '先看分母零点定铅直渐近线，再比较最高次项定水平或斜渐近线',
        commonError: '只求出水平渐近线而漏掉两条铅直渐近线，或把 $x=\\pm1$ 误判为可去间断点。',
        knowledgePoints: ['无穷小与极限的关系及渐近线', '铅直渐近线的系统求法'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-1-5': {
    examples: [
      {
        id: 'te-tj-1-5-c2-1',
        sectionId: 'tj-1-5',
        label: '例 5',
        problem: '求 $\\lim\\limits_{n\\to\\infty}\\dfrac{1+2+\\cdots+n}{n^{2}}$。',
        approach: [
          '先用等差数列求和公式把分子化成关于 $n$ 的多项式。',
          '再按有理分式的最高次幂比较求极限。'
        ],
        solution: [
          '$1+2+\\cdots+n=\\dfrac{n(n+1)}{2}$，故原式 $=\\lim\\limits_{n\\to\\infty}\\dfrac{n(n+1)}{2n^{2}}=\\lim\\limits_{n\\to\\infty}\\dfrac{1+\\frac1n}{2}=\\dfrac12$。',
          '这里分子、分母都趋于无穷，但约去 $n^{2}$ 后即可用四则运算法则。'
        ],
        answer: '$\\dfrac12$。',
        keyMethod: '先求和化简，再比较最高次幂',
        commonError: '把 $n$ 项和的极限误当成 $n$ 项极限之和，逐项拆开后得到 $0+0+\\cdots$。',
        knowledgePoints: ['极限的四则运算法则', '有理分式与根式的最高次幂处理'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-1-6': {
    examples: [
      {
        id: 'te-tj-1-6-c2-1',
        sectionId: 'tj-1-6',
        label: '例 5',
        problem: '求下列极限：（1）$\\lim\\limits_{x\\to\\infty}\\left(1-\\dfrac1x\\right)^{x}$；（2）$\\lim\\limits_{x\\to0}(1+2x)^{\\frac1x}$。',
        approach: [
          '两题都化为 $(1+u)^{1/u}$ 的标准形，再用第二个重要极限。',
          '（1）中令 $u=-\\dfrac1x$；（2）中令 $u=2x$。'
        ],
        solution: [
          '（1）令 $u=-\\dfrac1x$，则 $x=-\\dfrac1u$，当 $x\\to\\infty$ 时 $u\\to0$。原式 $=\\lim\\limits_{u\\to0}(1+u)^{-1/u}=\\left[\\lim\\limits_{u\\to0}(1+u)^{1/u}\\right]^{-1}=e^{-1}$。',
          '（2）$(1+2x)^{\\frac1x}=\\left[(1+2x)^{\\frac1{2x}}\\right]^{2}$。令 $u=2x\\to0$，方括号内趋于 $e$，故原式 $=e^{2}$。',
          '两题最后一步都用了指数函数的连续性：底数趋于 $e$、指数趋于常数时，可直接把极限移到指数上。'
        ],
        answer: '（1）$e^{-1}$；（2）$e^{2}$。',
        keyMethod: '配凑成 $(1+u)^{1/u}$ 的标准形，再用幂的运算法则',
        commonError: '（1）中漏掉负号得到 $e$；（2）中把指数 $\\frac1x$ 与 $2x$ 的倍数关系配错，得到 $e$ 而非 $e^{2}$。',
        knowledgePoints: ['两个重要极限', '第二个重要极限的变形族', '1 的无穷次幂型极限的统一处理'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-1-7': {
    examples: [
      {
        id: 'te-tj-1-7-c2-1',
        sectionId: 'tj-1-7',
        label: '例 5',
        problem: '求 $\\lim\\limits_{x\\to0}\\dfrac{\\tan x-\\sin x}{x^{3}}$。',
        approach: [
          '先提取公因子 $\\tan x$，把差化成乘积。',
          '再分别用 $\\tan x\\sim x$ 与 $1-\\cos x\\sim\\dfrac{x^{2}}2$。'
        ],
        solution: [
          '$\\tan x-\\sin x=\\tan x-\\tan x\\cos x=\\tan x(1-\\cos x)$。',
          '当 $x\\to0$ 时，$\\tan x\\sim x$，$1-\\cos x\\sim\\dfrac{x^{2}}2$，故原式 $=\\lim\\limits_{x\\to0}\\dfrac{\\tan x(1-\\cos x)}{x^{3}}=\\lim\\limits_{x\\to0}\\dfrac{x\\cdot\\frac{x^{2}}2}{x^{3}}=\\dfrac12$。',
          '这里先化成乘积再用等价替换是合法的；若一开始就把 $\\tan x$、$\\sin x$ 都换成 $x$，会错误地得到 $0$。'
        ],
        answer: '$\\dfrac12$。',
        keyMethod: '提取公因子化差为积，再在乘积因子中作等价替换',
        commonError: '在加减法中直接替换 $\\tan x\\sim x$、$\\sin x\\sim x$，得到 $0$；正确做法是先因式分解。',
        knowledgePoints: ['等价无穷小替换定理', '加减项替换的失效与补救'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-1-8': {
    examples: [
      {
        id: 'te-tj-1-8-c2-1',
        sectionId: 'tj-1-8',
        label: '例 4',
        problem: '求函数 $f(x)=\\dfrac{x^{2}-x}{|x-1|}$ 的间断点，并判断其类型。',
        approach: [
          '先找使分母为零的点，再分别求左右极限。',
          '去掉绝对值时要按 $x<1$ 与 $x>1$ 分段。'
        ],
        solution: [
          '分母 $|x-1|$ 在 $x=1$ 处为零，$f$ 在 $x=1$ 处无定义，故 $x=1$ 是间断点；其余点处 $f$ 为初等函数，连续。',
          '当 $x<1$ 时，$|x-1|=1-x$，$f(x)=\\dfrac{x(x-1)}{1-x}=-x$，故 $f(1^{-})=-1$。',
          '当 $x>1$ 时，$|x-1|=x-1$，$f(x)=x$，故 $f(1^{+})=1$。',
          '左右极限都存在但不相等，故 $x=1$ 是跳跃间断点。'
        ],
        answer: '$x=1$ 为跳跃间断点。',
        keyMethod: '按绝对值内符号分段求左右极限，再按分类标准判断',
        commonError: '约去 $x-1$ 时不区分左右，误得 $f(x)=x$，从而把间断点误判为可去间断点。',
        knowledgePoints: ['间断点及其分类', '间断点分类的判定流程'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-1-9': {
    examples: [
      {
        id: 'te-tj-1-9-c2-1',
        sectionId: 'tj-1-9',
        label: '例 4',
        problem: '求 $\\lim\\limits_{x\\to0}(1+\\tan x)^{\\frac1{\\sin x}}$。',
        approach: [
          '这是 $1^{\\infty}$ 型，先取对数把幂指型化为乘积型。',
          '利用 $\\ln(1+u)\\sim u$ 与 $\\tan x\\sim\\sin x$ 化简。'
        ],
        solution: [
          '设 $L=\\lim\\limits_{x\\to0}(1+\\tan x)^{\\frac1{\\sin x}}$。由对数函数的连续性，$\\ln L=\\lim\\limits_{x\\to0}\\dfrac{\\ln(1+\\tan x)}{\\sin x}$（先设 $L>0$，最后由结果验证）。',
          '当 $x\\to0$ 时，$\\tan x\\to0$，故 $\\ln(1+\\tan x)\\sim\\tan x$，于是 $\\ln L=\\lim\\limits_{x\\to0}\\dfrac{\\tan x}{\\sin x}=\\lim\\limits_{x\\to0}\\dfrac1{\\cos x}=1$。',
          '所以 $L=e^{1}=e$。'
        ],
        answer: '$e$。',
        keyMethod: '取对数化为 $\\frac{0}{0}$ 型，再用等价无穷小',
        commonError: '直接把底数 $1+\\tan x$ 当成 $1$，得出 $1^{\\infty}=1$ 的错误结论。',
        knowledgePoints: ['幂指函数的连续性与极限', '1 的无穷次幂型极限的统一处理'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-1-10': {
    cards: [
      {
        id: 'tc-tj-1-10-c2-1',
        sectionId: 'tj-1-10',
        kind: 'theorem',
        title: '闭区间连续性质条件的反例集',
        brief: '最值、介值、一致连续等结论都依赖“闭区间”与“连续”两个条件，去掉任何一个结论都可能失效。',
        body: [
          '最值定理要求闭区间上连续。$f(x)=x$ 在开区间 $(0,1)$ 上连续却取不到最大值与最小值；$f(x)=\\dfrac1x$ 在 $(0,1]$ 上连续但无界，更没有最大值。说明“闭”不可去掉；$f(x)=\\operatorname{sgn}x$ 在 $[-1,1]$ 上有界但不连续，也取不到某些中间值，说明“连续”不可去掉。',
          '零点定理只保证至少一个零点，不保证唯一；唯一性需要另加单调性等条件。$f(x)=x^{2}-1$ 在 $[-2,2]$ 上连续且 $f(-2)>0>f(2)$ 不成立（两端同号），但它在 $(-2,2)$ 内仍有两个零点，说明零点定理是充分条件而非必要条件。',
          '一致连续在闭区间上由康托定理保证；在开区间上不一定成立。$f(x)=\\dfrac1x$ 在 $(0,1)$ 上连续但非一致连续：取 $x_n=\\dfrac1n$、$y_n=\\dfrac1{n+1}$，两点距离趋于零而函数值之差恒为 $1$。'
        ],
        formulas: [
          'f\\in C[a,b]\\Rightarrow \\exists\\,M,m,\\ \\exists\\,\\xi,\\eta:\\ f(\\xi)=M,\\ f(\\eta)=m',
          'f\\in C[a,b],\\ f(a)f(b)<0\\Rightarrow\\exists\\,\\xi\\in(a,b):\\ f(\\xi)=0'
        ],
        tips: [
          '做证明题前先逐条核对：闭区间？有界？连续？缺一条就可能需要另找方法。',
          '举反例时优先用 $1/x$、$x$、$\\operatorname{sgn}x$ 这三个标准模型。'
        ],
        tags: ['core', 'difficult'],
        source: '同济第七版·C.2 深度扩充'
      }
    ],
    examples: [
      {
        id: 'te-tj-1-10-c2-1',
        sectionId: 'tj-1-10',
        label: '例 4',
        problem: '设 $0<a<1$，$b>0$。证明方程 $x=a\\sin x+b$ 有且仅有一个正根。',
        approach: [
          '令 $F(x)=x-a\\sin x-b$，先用零点定理证明存在性。',
          '再用 $|\\sin x_2-\\sin x_1|\\le|x_2-x_1|$ 证明 $F$ 严格递增，从而根唯一。'
        ],
        solution: [
          '$F(x)=x-a\\sin x-b$ 在 $\\mathbb{R}$ 上连续，且 $F(0)=-b<0$，$F(a+b)=a(1-\\sin(a+b))\\ge0$，故存在 $x_0\\in(0,a+b]$ 使 $F(x_0)=0$，即方程有正根。',
          '设 $x_2>x_1\\ge0$，则 $F(x_2)-F(x_1)=(x_2-x_1)-a(\\sin x_2-\\sin x_1)$。由 $|\\sin x_2-\\sin x_1|\\le|x_2-x_1|=x_2-x_1$，得 $F(x_2)-F(x_1)\\ge(1-a)(x_2-x_1)>0$。',
          '所以 $F$ 在 $[0,+\\infty)$ 上严格递增，零点至多一个。结合 $F(0)<0$ 与存在性，正根有且仅有一个。'
        ],
        answer: '方程有且仅有一个正根。',
        keyMethod: '零点定理证存在，利用正弦的利普希茨估计证严格单调',
        commonError: '只用零点定理就断言“有且仅有一个”，漏掉唯一性证明；或在 $F(a+b)=0$ 的边界情形未说明根仍为正。',
        knowledgePoints: ['零点定理与介值定理', '零点定理加单调性证根的存在与唯一', '闭区间连续性质条件的反例集'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  }
}
