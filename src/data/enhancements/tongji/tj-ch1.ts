import type { SectionEnhancementMap } from '../types'

export const tjCh1: SectionEnhancementMap = {
  'tj-1-1': {
    cards: [
      {
        id: 'tc-tj-1-1-x1',
        sectionId: 'tj-1-1',
        kind: 'method',
        title: '求函数定义域与判断同一函数',
        brief: '定义域由各运算的合法条件联立确定；判断两函数相同只看定义域与对应法则。',
        body: [
          '求定义域时把每一处运算的合法条件列出再取交集：分式要求分母非零；偶次根式要求被开方数非负；对数要求真数为正、底数大于零且不等于 $1$；反正弦、反余弦要求自变量落在 $[-1,1]$；正切要求 $x\\neq\\frac{\\pi}{2}+k\\pi$。',
          '化简只能在原定义域内进行。$y=\\frac{x^2-1}{x-1}$ 的定义域是 $x\\neq1$，不能先约分成 $y=x+1$ 就认为定义域是全体实数；约分会扩大定义域，是把定义域求错的典型原因。',
          '判断两个函数是否相同，先比定义域，再比化简后的对应法则，与自变量用什么字母无关。$y=\\ln x^2$ 的定义域是 $x\\neq0$，$y=2\\ln x$ 的定义域是 $x>0$，二者不是同一个函数。'
        ],
        tips: [
          '约分、有理化等变形都可能扩大定义域，答案必须回到原式核对约束。',
          '定义域要写成集合或区间；多个条件混合时用数轴取交集最不易出错。'
        ],
        exampleIds: ['te-tj-1-1-x1'],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-1-x2',
        sectionId: 'tj-1-1',
        kind: 'theorem',
        title: '有界性的判定与无界的证明',
        brief: '有界等价于既有上界又有下界；极限存在只给出局部有界，不保证区间上整体有界。',
        body: [
          '$f$ 在区间 $I$ 上有界，等价于存在 $M>0$ 使 $|f(x)|\\le M$ 对一切 $x\\in I$ 成立，也等价于 $f$ 在 $I$ 上既有上界又有下界。有界的界不必最小，只要能找到一个就够了。',
          '要区分局部有界与整体有界。函数在 $x_0$ 的极限存在只保证在 $x_0$ 的某个去心邻域内有界；要推广到整个区间，必须另有条件，例如函数在闭区间上连续。$f(x)=\\frac{1}{x}$ 在 $(0,1]$ 上每点都局部有界，但在 $(0,1]$ 上无界。',
          '证明无界的标准做法：对任意 $M>0$，在区间内找出一点 $x$ 使 $|f(x)|>M$。例如 $f(x)=x\\sin x$ 在 $(0,+\\infty)$ 上，取 $x=2k\\pi+\\frac{\\pi}{2}$ 得 $f(x)=x$，只要 $k$ 足够大就能超过任何 $M$，故无界。'
        ],
        formulas: [
          'f\\text{ 在 }I\\text{ 上有界}\\iff \\exists M>0,\\ \\forall x\\in I:\\ |f(x)|\\le M'
        ],
        tips: [
          '有界性与区间绑定：同一个函数在小邻域内有界，在大区间上可能无界。',
          '证明无界要给出满足要求的具体点，不能只举例说明"看起来很大"。'
        ],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-1-x3',
        sectionId: 'tj-1-1',
        kind: 'formula',
        title: '基本初等函数的定义域与值域要点',
        brief: '五类基本初等函数的定义域、值域与单调性，是求反函数与解不等式的依据。',
        body: [
          '幂函数 $y=x^a$ 的定义域随指数变化：$a$ 为正整数时是 $\\mathbb{R}$；$a=\\frac{1}{2}$ 时是 $[0,+\\infty)$；$a=-1$ 时是 $x\\neq0$。指数函数 $y=a^x$（$a>0$，$a\\neq1$）的定义域是 $\\mathbb{R}$，值域是 $(0,+\\infty)$，且恒过点 $(0,1)$。',
          '对数函数 $y=\\log_a x$ 与同底指数函数互为反函数，定义域是 $(0,+\\infty)$，值域是 $\\mathbb{R}$，恒过点 $(1,0)$；底数大于 $1$ 时递增，小于 $1$ 时递减。',
          '$\\arcsin x$ 与 $\\arccos x$ 的定义域都是 $[-1,1]$，值域分别是 $\\left[-\\frac{\\pi}{2},\\frac{\\pi}{2}\\right]$ 与 $[0,\\pi]$；$\\arctan x$ 的定义域是 $\\mathbb{R}$，值域是 $\\left(-\\frac{\\pi}{2},\\frac{\\pi}{2}\\right)$。'
        ],
        formulas: [
          'a^x:\\ \\mathbb{R}\\to(0,+\\infty),\\qquad \\log_a x:\\ (0,+\\infty)\\to\\mathbb{R}'
        ],
        tips: [
          '$\\arcsin x+\\arccos x=\\frac{\\pi}{2}$ 恒成立，可用来检验反三角函数的取值是否落在正确范围。'
        ],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-1-x4',
        sectionId: 'tj-1-1',
        kind: 'method',
        title: '函数关系的建立与分段函数',
        brief: '建模三步：设变量、找等量关系、定定义域；分段函数是一个函数，不是几个函数。',
        body: [
          '建立函数关系分三步：设自变量与因变量；用几何或物理中的等量关系写出等式；解出因变量并注明定义域。定义域要由实际背景限定，不能只看解析式，例如长度、时间都要求非负。',
          '分段函数在定义域的不同部分用不同式子表示，它仍然是一个函数。求函数值、作复合、求反函数时，都要先判断自变量落在哪一段，再使用对应的解析式。',
          '符号函数 $\\operatorname{sgn}x$ 与取整函数 $[x]$ 都是分段函数，且不是初等函数。处理取整问题时，基本不等式 $[x]\\le x<[x]+1$ 是放缩的主要工具。'
        ],
        tips: [
          '分界点归属必须在各段中写清楚，否则定义域会出现重复或遗漏。',
          '分段函数求反函数要逐段求，再把各段值域拼接成反函数的定义域。'
        ],
        exampleIds: ['te-tj-1-1-x2'],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-1-1-x1',
        sectionId: 'tj-1-1',
        label: '例 3',
        problem: '求函数 $y=\\sqrt{4-x^{2}}+\\arcsin\\dfrac{x-1}{2}$ 的定义域。',
        approach: [
          '先分别写出偶次根式与反正弦两处运算的合法条件。',
          '把两个不等式解成区间后取交集，并核对端点是否可取。'
        ],
        solution: [
          '根式要求被开方数非负：$4-x^{2}\\ge 0$，即 $-2\\le x\\le 2$。',
          '反正弦要求自变量落在 $[-1,1]$：$-1\\le\\dfrac{x-1}{2}\\le 1$，三边同乘 $2$ 得 $-2\\le x-1\\le 2$，即 $-1\\le x\\le 3$。',
          '两个区间取交集：$[-2,2]\\cap[-1,3]=[-1,2]$。',
          '端点 $x=-1$ 与 $x=2$ 处两式都有意义（根号内分别为 $3$ 与 $0$，反正弦自变量分别为 $-1$ 与 $\\frac{1}{2}$），故端点可取。'
        ],
        answer: '定义域为 $[-1,2]$。',
        keyMethod: '把各运算的合法条件联立，用数轴取交集',
        commonError: '解 $-1\\le\\dfrac{x-1}{2}\\le1$ 时忘记三边同乘 $2$，直接把答案写成 $[-1,1]$。',
        knowledgePoints: ['求函数定义域与判断同一函数', '基本初等函数的定义域与值域要点'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-1-1-x2',
        sectionId: 'tj-1-1',
        label: '例 4',
        problem: '设 $f(x)=\\dfrac{x}{1+x}$，求 $f[f(x)]$ 的表达式与定义域，并求 $f^{-1}(x)$。',
        approach: [
          '先明确 $f$ 自身的定义域，再把 $f(x)$ 整体代入外层。',
          '复合后要求外层分母不为零，得到新的限制条件。',
          '由 $y=\\dfrac{x}{1+x}$ 解出 $x$，交换字母得反函数及其定义域。'
        ],
        solution: [
          '$f$ 的定义域为 $x\\neq-1$。',
          '整体代入：$f[f(x)]=\\dfrac{\\dfrac{x}{1+x}}{1+\\dfrac{x}{1+x}}=\\dfrac{\\dfrac{x}{1+x}}{\\dfrac{1+2x}{1+x}}=\\dfrac{x}{1+2x}$。',
          '复合函数要求内层有意义且外层分母非零：$x\\neq-1$ 且 $1+2x\\neq0$，即定义域为 $\\left\\{x\\mid x\\neq-1,\\ x\\neq-\\dfrac{1}{2}\\right\\}$。',
          '求反函数：由 $y=\\dfrac{x}{1+x}$ 得 $y+yx=x$，即 $x(1-y)=y$，故 $x=\\dfrac{y}{1-y}$，其中 $y\\neq1$。',
          '交换字母得 $f^{-1}(x)=\\dfrac{x}{1-x}$，定义域为 $x\\neq1$，恰好是 $f$ 的值域。'
        ],
        answer: '$f[f(x)]=\\dfrac{x}{1+2x}$，定义域 $x\\neq-1$ 且 $x\\neq-\\dfrac{1}{2}$；$f^{-1}(x)=\\dfrac{x}{1-x}$，定义域 $x\\neq1$。',
        keyMethod: '整体代入并逐层核对分母约束；解方程求反函数',
        commonError: '只要求内层 $x\\neq-1$，漏掉外层分母 $1+f(x)\\neq0$ 给出的 $x\\neq-\\frac{1}{2}$。',
        knowledgePoints: ['函数关系的建立与分段函数', '求函数定义域与判断同一函数'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-1-2': {
    cards: [
      {
        id: 'tc-tj-1-2-x1',
        sectionId: 'tj-1-2',
        kind: 'method',
        title: '定义法证明数列极限的放缩与取 N',
        brief: '三步走：作差并放大、解出 n 的范围、取整数 N 后回述定义语言。',
        body: [
          '第一步写出去心偏差 $|x_n-a|$，把它化简并放大成只含 $n$ 的简单式子；第二步令放大后的式子小于 $\\varepsilon$，解出 $n>N(\\varepsilon)$；第三步取正整数 $N$（常取整后加一），并完整复述 $\\varepsilon$-$N$ 语言。',
          '常用放缩：把分母中的常数项舍去使分式变大，如 $\\frac{1}{n^2+3}<\\frac{1}{n^2}$；分子用绝对值不等式放成 $n$ 的幂；必要时先限定 $n\\ge N_0$，使绝对值符号可以去掉。',
          '放缩方向只能是放大：放大后的量小于 $\\varepsilon$ 时，原来的量必然更小。放大后若解不出 $n$，说明估计过粗，需要保留更多项。'
        ],
        formulas: [
          '|x_n-a|\\le \\frac{C}{n}<\\varepsilon\\ \\Longrightarrow\\ n>\\frac{C}{\\varepsilon}'
        ],
        tips: [
          '$N$ 不必最小，取 $N=\\left[\\frac{C}{\\varepsilon}\\right]+1$ 最稳妥。',
          '最后必须写出"当 $n>N$ 时恒有 $|x_n-a|<\\varepsilon$"，否则只算了不等式而没有完成证明。'
        ],
        exampleIds: ['te-tj-1-2-x1', 'te-tj-1-2-x2'],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-2-x2',
        sectionId: 'tj-1-2',
        kind: 'theorem',
        title: '子列的收敛性与发散判定',
        brief: '收敛数列的任一子列收敛于同一极限；找到两个极限不同的子列即可断定原数列发散。',
        body: [
          '若数列 $\\{x_n\\}$ 收敛于 $a$，则它的任一子列都收敛于 $a$。逆否命题给出判发散的利器：只要能找出两个收敛于不同值的子列，或找出一个发散的子列，就能断定原数列发散。',
          '有界只是收敛的必要条件。$\\{(-1)^n\\}$ 有界却发散，因为奇数项子列恒为 $-1$、偶数项子列恒为 $1$，两个子列极限不同。',
          '另一个常用结论：若 $\\lim\\limits_{k\\to\\infty}x_{2k}=a$ 且 $\\lim\\limits_{k\\to\\infty}x_{2k-1}=a$，则 $\\lim\\limits_{n\\to\\infty}x_n=a$。它把奇偶分段的数列化归为两个子列处理。'
        ],
        formulas: [
          'x_n\\to a\\ \\Longrightarrow\\ x_{n_k}\\to a'
        ],
        tips: [
          '用子列判发散是单向工具：只有子列覆盖全体项且极限相同时，才能反推原数列收敛。'
        ],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-2-x3',
        sectionId: 'tj-1-2',
        kind: 'definition',
        title: '极限定义的否定形式与"改变有限项"',
        brief: '不收敛于 a 的严格表述是一个存在量词加一个全称量词；有限项不影响收敛性。',
        body: [
          '$\\lim\\limits_{n\\to\\infty}x_n=a$ 的否定是：存在 $\\varepsilon_0>0$，使对任意 $N$，都能找到 $n>N$ 满足 $|x_n-a|\\ge\\varepsilon_0$。它刻画"无论 $N$ 取多大，总有更靠后的项跑出 $\\varepsilon_0$ 邻域"。',
          '量词顺序不能颠倒。写成"存在 $\\varepsilon_0$ 和 $N$，当 $n>N$ 时 $|x_n-a|\\ge\\varepsilon_0$"就变成了"数列最终远离 $a$"，这只是发散的一种情形，不能覆盖全部发散数列。',
          '由定义还可看出：改变数列的有限项不影响它的收敛性与极限值，因为定义只关心 $n>N$ 之后的无穷多项。'
        ],
        formulas: [
          '\\lim x_n\\neq a\\iff \\exists\\varepsilon_0>0,\\ \\forall N,\\ \\exists n>N:\\ |x_n-a|\\ge\\varepsilon_0'
        ],
        tips: [
          '证明"极限不是 $a$"只需一个具体的 $\\varepsilon_0$；证明"数列发散"要对任意 $a$ 都做到，通常改用子列法或反证法。'
        ],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-2-x4',
        sectionId: 'tj-1-2',
        kind: 'formula',
        title: '常用数列极限速查',
        brief: '有理式比、等比数列与根式差的极限，是后续夹逼与四则运算的常用零件。',
        body: [
          '有理式比：$\\lim\\limits_{n\\to\\infty}\\dfrac{a_kn^k+\\cdots}{b_mn^m+\\cdots}$，当 $k=m$ 时等于 $\\dfrac{a_k}{b_m}$；当 $k<m$ 时等于 $0$；当 $k>m$ 时发散（绝对值趋于无穷）。',
          '等比数列：当 $|q|<1$ 时 $\\lim q^n=0$；当 $q=1$ 时恒为 $1$；当 $q=-1$ 或 $|q|>1$ 时发散。$|q|<1$ 的结论可由 $|q|^n$ 单调递减有下界推出。',
          '根式差先有理化或同除最高次幂：$\\lim\\limits_{n\\to\\infty}\\left(\\sqrt{n+1}-\\sqrt{n}\\right)=\\lim\\limits_{n\\to\\infty}\\dfrac{1}{\\sqrt{n+1}+\\sqrt{n}}=0$。'
        ],
        formulas: [
          '\\lim_{n\\to\\infty}\\frac{a_kn^k+\\cdots}{b_kn^k+\\cdots}=\\frac{a_k}{b_k},\\qquad \\lim_{n\\to\\infty}q^n=0\\ (|q|<1)'
        ],
        tips: [
          '$q=-1$ 时 $(-1)^n$ 发散，不能套用 $|q|<1$ 的结论。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-1-2-x1',
        sectionId: 'tj-1-2',
        label: '例 2',
        problem: '用数列极限的定义证明 $\\lim\\limits_{n\\to\\infty}\\dfrac{3n^{2}+n}{n^{2}+2}=3$。',
        approach: [
          '先作差并通分，把偏差化成只含 $n$ 的分式。',
          '限定 $n\\ge 6$ 去掉绝对值，再放大成 $\\frac{1}{n}$，最后解出 $N$。'
        ],
        solution: [
          '作差：$\\left|\\dfrac{3n^{2}+n}{n^{2}+2}-3\\right|=\\left|\\dfrac{3n^{2}+n-3n^{2}-6}{n^{2}+2}\\right|=\\dfrac{|n-6|}{n^{2}+2}$。',
          '当 $n\\ge6$ 时 $n-6\\ge0$，故 $|n-6|=n-6<n$，于是 $\\dfrac{|n-6|}{n^{2}+2}<\\dfrac{n}{n^{2}+2}<\\dfrac{n}{n^{2}}=\\dfrac{1}{n}$。',
          '任给 $\\varepsilon>0$，要使 $\\dfrac{1}{n}<\\varepsilon$，只需 $n>\\dfrac{1}{\\varepsilon}$。',
          '取 $N=\\max\\left\\{6,\\ \\left[\\dfrac{1}{\\varepsilon}\\right]+1\\right\\}$，则当 $n>N$ 时同时有 $n\\ge6$ 与 $\\dfrac{1}{n}<\\varepsilon$。',
          '于是 $\\left|\\dfrac{3n^{2}+n}{n^{2}+2}-3\\right|<\\dfrac{1}{n}<\\varepsilon$，由定义得 $\\lim\\limits_{n\\to\\infty}\\dfrac{3n^{2}+n}{n^{2}+2}=3$。'
        ],
        answer: '极限为 $3$。',
        keyMethod: '作差通分、限定 n 的范围后放大为 $\\frac{1}{n}$',
        commonError: '不限定 $n\\ge6$ 就去掉绝对值，导致 $n<6$ 时不等式方向错误。',
        knowledgePoints: ['定义法证明数列极限的放缩与取 N', '常用数列极限速查'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-1-2-x2',
        sectionId: 'tj-1-2',
        label: '例 3',
        problem: '设 $\\lim\\limits_{n\\to\\infty}x_n=a$，证明 $\\lim\\limits_{n\\to\\infty}\\dfrac{x_1+2x_2+\\cdots+nx_n}{1+2+\\cdots+n}=a$。',
        approach: [
          '先对 $a=0$ 证明，再用 $x_n-a$ 把一般情形化归为这一情形。',
          '把加权和拆成"前有限项"与"尾部"两部分，前者的权重占比趋于零，后者每项都很小。'
        ],
        solution: [
          '记 $W_n=1+2+\\cdots+n=\\dfrac{n(n+1)}{2}$，$S_n=\\sum\\limits_{k=1}^{n}kx_k$。若 $a\\neq0$，令 $y_k=x_k-a$，则 $\\sum\\limits_{k=1}^{n}ky_k=S_n-aW_n$，故只需证 $\\lim\\dfrac{S_n}{W_n}=0$ 的情形。',
          '设 $\\lim x_n=0$。任给 $\\varepsilon>0$，存在 $N_1$，当 $k>N_1$ 时 $|x_k|<\\dfrac{\\varepsilon}{2}$。',
          '固定 $N_1$，记 $C=\\sum\\limits_{k=1}^{N_1}k|x_k|$（与 $n$ 无关的常数）。当 $n>N_1$ 时，$\\dfrac{|S_n|}{W_n}\\le\\dfrac{C}{W_n}+\\dfrac{\\varepsilon}{2}\\cdot\\dfrac{\\sum_{k=N_1+1}^{n}k}{W_n}\\le\\dfrac{C}{W_n}+\\dfrac{\\varepsilon}{2}$。',
          '因 $W_n=\\dfrac{n(n+1)}{2}\\to+\\infty$，存在 $N_2>N_1$，当 $n>N_2$ 时 $\\dfrac{C}{W_n}<\\dfrac{\\varepsilon}{2}$。',
          '于是当 $n>N_2$ 时 $\\left|\\dfrac{S_n}{W_n}\\right|<\\varepsilon$，即 $\\lim\\dfrac{S_n}{W_n}=0$。',
          '对一般 $a$，$\\dfrac{\\sum kx_k}{W_n}=a+\\dfrac{\\sum ky_k}{W_n}\\to a$，结论成立。'
        ],
        answer: '极限为 $a$。',
        keyMethod: '拆分前有限项与尾部，利用权重 $W_n\\to\\infty$ 消去头部影响',
        commonError: '直接说"每一项都趋于 $a$，所以加权平均趋于 $a$"，本质是用有限个极限替换无穷多个，缺乏一致控制。',
        knowledgePoints: ['定义法证明数列极限的放缩与取 N', '子列的收敛性与发散判定'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-1-3': {
    cards: [
      {
        id: 'tc-tj-1-3-x1',
        sectionId: 'tj-1-3',
        kind: 'theorem',
        title: '局部保号性与局部有界性',
        brief: '极限严格为正（负）时函数在去心邻域内同号；极限存在则函数在该邻域内有界。',
        body: [
          '若 $\\lim\\limits_{x\\to x_0}f(x)=A>0$，取 $\\varepsilon=\\dfrac{A}{2}$，则存在 $\\delta>0$，当 $0<|x-x_0|<\\delta$ 时 $|f(x)-A|<\\dfrac{A}{2}$，从而 $f(x)>\\dfrac{A}{2}>0$；$A<0$ 时同理得 $f(x)<\\dfrac{A}{2}<0$。',
          '局部有界性：若 $\\lim\\limits_{x\\to x_0}f(x)=A$，取 $\\varepsilon=1$，则存在去心邻域使 $|f(x)|<|A|+1$。所以极限存在的函数在极限点附近一定有界。',
          '两条结论都带"局部"二字，只在 $x_0$ 的某个去心邻域内成立，不能推广到整个定义域。$\\frac{1}{x}$ 在 $x=1$ 附近有界，却在 $(0,1]$ 上无界。'
        ],
        formulas: [
          '\\lim_{x\\to x_0}f(x)=A>0\\ \\Longrightarrow\\ \\exists\\delta>0:\\ 0<|x-x_0|<\\delta\\Rightarrow f(x)>\\frac{A}{2}'
        ],
        tips: [
          '保号性要求极限严格大于零；由 $f(x)>0$ 只能推出 $A\\ge0$，等号可能成立（如 $f(x)=x^2$ 在 $x\\to0$）。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-3-x2',
        sectionId: 'tj-1-3',
        kind: 'method',
        title: 'ε-δ 证明的放缩技巧',
        brief: '先限定邻域半径把其余因子放大成常数，再取 δ 为半径与 ε/M 中的小者。',
        body: [
          '证明 $\\lim\\limits_{x\\to x_0}f(x)=A$ 时，先写出 $|f(x)-A|$ 并分解出因子 $|x-x_0|$；再限定 $|x-x_0|<1$（或其他方便的常数），把剩下的因子放大成不依赖 $x$ 的常数 $M$；最后取 $\\delta=\\min\\left\\{1,\\dfrac{\\varepsilon}{M}\\right\\}$。',
          '限定邻域半径是核心技巧：它让含 $x$ 的因子先获得上界，从而把不等式化为 $M|x-x_0|<\\varepsilon$。这一步也解释了为什么 $\\delta$ 可以取两个数中的较小者。',
          '若某些因子的有界性可直接引用（如 $|\\sin x|\\le1$、$|\\cos x|\\le1$），可省去限定步骤，直接放缩。'
        ],
        formulas: [
          '\\delta=\\min\\left\\{1,\\ \\frac{\\varepsilon}{M}\\right\\}'
        ],
        tips: [
          '$\\delta$ 必须取"小者"：取大者时半径超出限定范围，放大所用的界就不成立。',
          '证明中 $\\delta$ 只依赖于 $\\varepsilon$（以及固定的 $x_0$），不能依赖于 $x$。'
        ],
        exampleIds: ['te-tj-1-3-x2'],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-3-x3',
        sectionId: 'tj-1-3',
        kind: 'theorem',
        title: '海涅定理（归结原则）',
        brief: '函数极限存在等价于任意趋于该点的数列对应的函数值数列都收敛于同一值。',
        body: [
          '$\\lim\\limits_{x\\to x_0}f(x)=A$ 的充要条件是：对任意满足 $x_n\\to x_0$ 且 $x_n\\neq x_0$ 的数列，都有 $f(x_n)\\to A$。这把函数极限问题转化为数列极限问题。',
          '反向用法更重要：若能找到两个数列 $x_n,y_n$，都满足 $x_n\\to x_0$、$y_n\\to x_0$ 且不等于 $x_0$，但 $f(x_n)$、$f(y_n)$ 趋于不同的值，则可断定函数极限不存在。',
          '例如 $\\lim\\limits_{x\\to0}\\sin\\dfrac{1}{x}$ 不存在：取 $x_n=\\dfrac{1}{2n\\pi}$ 得 $f(x_n)=0$，取 $y_n=\\dfrac{1}{2n\\pi+\\frac{\\pi}{2}}$ 得 $f(y_n)=1$，两个数列的极限不同。'
        ],
        formulas: [
          '\\lim_{x\\to x_0}f(x)=A\\iff \\forall x_n\\to x_0\\ (x_n\\ne x_0):\\ f(x_n)\\to A'
        ],
        tips: [
          '数列必须严格避开 $x_0$ 本身，否则可能取到与极限无关的函数值。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-3-x4',
        sectionId: 'tj-1-3',
        kind: 'method',
        title: '含 e^{1/x} 与 arctan(1/x) 的左右极限',
        brief: '指数与反正切在无穷远处的两侧行为不同，含此类结构的极限必须分左右计算。',
        body: [
          '当 $x\\to0$ 时，$\\dfrac{1}{x}$ 在右侧趋于 $+\\infty$、在左侧趋于 $-\\infty$，于是 $e^{1/x}$ 在右侧趋于 $+\\infty$、在左侧趋于 $0$，两侧行为完全不同。',
          '同理 $\\arctan\\dfrac{1}{x}$ 在 $x\\to0^+$ 时趋于 $\\dfrac{\\pi}{2}$，在 $x\\to0^-$ 时趋于 $-\\dfrac{\\pi}{2}$。若再乘上有界因子或加上常数，也要先分左右再合并。',
          '一般地，出现 $|x-a|$、$[x]$、$e^{1/(x-a)}$、$\\arctan\\dfrac{1}{x-a}$ 或分段函数分界点时，都应先算左、右极限，再判断双侧极限是否存在。'
        ],
        formulas: [
          '\\lim_{x\\to0^{+}}e^{1/x}=+\\infty,\\qquad \\lim_{x\\to0^{-}}e^{1/x}=0'
        ],
        tips: [
          '左右极限都存在但不相等，只能说明双侧极限不存在，不能说"极限有两个值"。',
          '计算左极限时 $\\dfrac{1}{x}\\to-\\infty$，$e^{1/x}\\to0$，不要把 $e^{1/x}$ 当成无穷大。'
        ],
        exampleIds: ['te-tj-1-3-x1'],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-1-3-x1',
        sectionId: 'tj-1-3',
        label: '例 2',
        problem: '求 $\\lim\\limits_{x\\to+\\infty}\\left(\\sqrt{x^{2}+x}-x\\right)$。',
        approach: [
          '这是 $\\infty-\\infty$ 型，先分子有理化消去差值。',
          '化为分式后分子分母同除 $x$，注意 $x\\to+\\infty$ 时 $x>0$。'
        ],
        solution: [
          '分子有理化：$\\sqrt{x^{2}+x}-x=\\dfrac{\\left(\\sqrt{x^{2}+x}\\right)^{2}-x^{2}}{\\sqrt{x^{2}+x}+x}=\\dfrac{x}{\\sqrt{x^{2}+x}+x}$。',
          '分子分母同除 $x$（此时 $x>0$）：$\\dfrac{1}{\\sqrt{1+\\frac{1}{x}}+1}$。',
          '$x\\to+\\infty$ 时 $\\dfrac{1}{x}\\to0$，故 $\\sqrt{1+\\frac{1}{x}}\\to1$。',
          '极限为 $\\dfrac{1}{1+1}=\\dfrac{1}{2}$。'
        ],
        answer: '$\\dfrac{1}{2}$。',
        keyMethod: '根式差先有理化，再同除最高次幂',
        commonError: '同除 $x$ 后把 $\\sqrt{x^{2}+x}$ 写成 $x\\sqrt{1+\\frac{1}{x}}$ 却漏掉 $x>0$ 的说明；若 $x\\to-\\infty$ 则必须写成 $-x\\sqrt{1+\\frac{1}{x}}$。',
        knowledgePoints: ['含 e^{1/x} 与 arctan(1/x) 的左右极限', '函数极限的定义'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-1-3-x2',
        sectionId: 'tj-1-3',
        label: '例 3',
        problem: '用函数极限的 $\\varepsilon$-$\\delta$ 定义证明 $\\lim\\limits_{x\\to0}x\\sin\\dfrac{1}{x}=0$。',
        approach: [
          '先估计偏差，用正弦的有界性把 $\\left|\\sin\\frac{1}{x}\\right|$ 放大为 $1$。',
          '对任给 $\\varepsilon$ 取 $\\delta=\\varepsilon$，再按定义叙述。'
        ],
        solution: [
          '当 $x\\neq0$ 时，$\\left|x\\sin\\dfrac{1}{x}-0\\right|=|x|\\cdot\\left|\\sin\\dfrac{1}{x}\\right|$。',
          '由 $\\left|\\sin\\dfrac{1}{x}\\right|\\le1$ 得 $\\left|x\\sin\\dfrac{1}{x}\\right|\\le|x|$。',
          '任给 $\\varepsilon>0$，取 $\\delta=\\varepsilon$。',
          '当 $0<|x-0|<\\delta$ 时，$\\left|x\\sin\\dfrac{1}{x}\\right|\\le|x|<\\varepsilon$。',
          '按定义，$\\lim\\limits_{x\\to0}x\\sin\\dfrac{1}{x}=0$。函数在 $x=0$ 处没有定义不影响极限结论。'
        ],
        answer: '极限为 $0$。',
        keyMethod: '用有界因子放缩，取 $\\delta=\\varepsilon$',
        commonError: '试图用 $\\sin\\frac{1}{x}\\sim\\frac{1}{x}$ 替换，但 $x\\to0$ 时 $\\frac{1}{x}$ 并不趋于 $0$，等价无穷小在此不适用。',
        knowledgePoints: ['ε-δ 证明的放缩技巧', '局部保号性与局部有界性'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-1-4': {
    cards: [
      {
        id: 'tc-tj-1-4-x1',
        sectionId: 'tj-1-4',
        kind: 'definition',
        title: '无穷小的严格定义与过程依赖性',
        brief: '无穷小是以零为极限的变量，必须指明极限过程；唯一的常数无穷小是零。',
        body: [
          '$\\alpha(x)$ 是 $x\\to x_0$ 时的无穷小，当且仅当 $\\lim\\limits_{x\\to x_0}\\alpha(x)=0$：对任意 $\\varepsilon>0$，存在 $\\delta>0$，当 $0<|x-x_0|<\\delta$ 时 $|\\alpha(x)|<\\varepsilon$。无穷大则把"小于 $\\varepsilon$"换成"大于任意 $M$"。',
          '无穷小是变量而不是很小的数。$10^{-100}$ 是常数，不是无穷小；$\\sin x$ 在 $x\\to0$ 时是无穷小，在 $x\\to\\frac{\\pi}{2}$ 时不是。零是唯一可以作为无穷小的常数。',
          '同一个量在不同过程下身份可能不同：$\\dfrac{1}{x}$ 在 $x\\to+\\infty$ 时是无穷小，在 $x\\to0^{+}$ 时却是无穷大。因此谈无穷小必须连同极限过程一起说。'
        ],
        formulas: [
          '\\alpha\\text{ 为无穷小}\\iff \\lim\\alpha=0'
        ],
        tips: [
          '写"$f$ 是无穷小"而不写极限过程，命题没有意义。'
        ],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-4-x2',
        sectionId: 'tj-1-4',
        kind: 'theorem',
        title: '无穷大与无界：充分非必要',
        brief: '无穷大要求最终一致地超过任意 M；无界只要求存在某点超过 M，故无穷大必无界，反之不真。',
        body: [
          '$\\lim f(x)=\\infty$ 指：对任意 $M>0$，存在 $\\delta$（或 $X$），使该邻域（或无穷远之外）内的一切点都满足 $|f(x)|>M$。即 $f$ 在尾部"一致地"变大。',
          '无界只要求：对每个 $M>0$，存在某一点使 $|f(x)|>M$，这些点的位置可以随 $M$ 变化。因此无穷大必无界，无界却未必是无穷大。',
          '$f(x)=x\\sin x$ 在 $x\\to+\\infty$ 时无界，但沿 $x=k\\pi$ 有 $f=0$，不满足"最终都很大"，所以不是无穷大。记号 $\\lim f=\\infty$ 只表示发散的一种方式，此时极限并不存在，不能参与四则运算。'
        ],
        formulas: [
          '\\lim f=\\infty\\ \\Rightarrow\\ f\\text{ 无界};\\qquad f\\text{ 无界}\\ \\nRightarrow\\ \\lim f=\\infty'
        ],
        tips: [
          '$\\infty-\\infty$、$0\\cdot\\infty$、$\\frac{\\infty}{\\infty}$ 都是未定式，必须先变形再判断，不能直接套用运算律。'
        ],
        exampleIds: ['te-tj-1-4-x2'],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-4-x3',
        sectionId: 'tj-1-4',
        kind: 'method',
        title: '铅直渐近线的系统求法',
        brief: '在函数无定义或分母为零的点上，只要某一侧极限为无穷，该竖线就是铅直渐近线。',
        body: [
          '铅直渐近线只可能出现在函数无定义的点：分母零点、对数真数为零处、正切的奇点等。若 $\\lim\\limits_{x\\to x_0^{+}}f(x)=\\infty$ 或 $\\lim\\limits_{x\\to x_0^{-}}f(x)=\\infty$，则直线 $x=x_0$ 是铅直渐近线。',
          '操作步骤：先求定义域的边界点与分母零点作为候选；再对每个候选分别计算左、右极限；只要有一侧为无穷就写入结论，不要求两侧同时为无穷。',
          '例如 $y=\\ln x$ 在 $x\\to0^{+}$ 时趋于 $-\\infty$，故 $x=0$ 是铅直渐近线。这里 $x=0$ 处既没有分母、函数本身也没有定义，说明候选点不能只看分母。'
        ],
        formulas: [
          '\\lim_{x\\to x_0^{+}}f(x)=\\infty\\ \\text{或}\\ \\lim_{x\\to x_0^{-}}f(x)=\\infty\\ \\Rightarrow\\ x=x_0\\text{ 为铅直渐近线}'
        ],
        tips: [
          '候选点除分母零点外，还要检查对数真数为零处与 $\\tan x$ 的奇点。',
          '水平渐近线看 $x\\to\\infty$ 的有限极限，铅直渐近线看有限点处的无穷极限，两者不要混淆。'
        ],
        exampleIds: ['te-tj-1-4-x1'],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-4-x4',
        sectionId: 'tj-1-4',
        kind: 'method',
        title: '无穷大之比的极限与主部提取',
        brief: '有理式同除最高次幂；含根式先判断 x 的符号；多项式之差提取主部。',
        body: [
          '$\\dfrac{\\infty}{\\infty}$ 型有理式：分子分母同除以分母的最高次幂，把每一项写成 $\\dfrac{c}{x^{k}}$ 的形式后取极限。次数相等取系数比，分子次数低则极限为零，分子次数高则趋于无穷。',
          '含根式时先把根号内的最高次幂提出：$\\sqrt{4x^{2}+3x}=2|x|\\sqrt{1+\\dfrac{3}{4x}}$。当 $x\\to-\\infty$ 时 $|x|=-x$，符号处理错误是最常见的失分点。',
          '多项式之差可提取主部：$x^{3}-x^{2}=x^{3}\\left(1-\\dfrac{1}{x}\\right)\\to+\\infty$；根式之差则必须先有理化，再化为上述分式处理。'
        ],
        formulas: [
          '\\sqrt{ax^{2}+bx+c}=|x|\\sqrt{a+\\frac{b}{x}+\\frac{c}{x^{2}}}\\quad(a>0)'
        ],
        tips: [
          '$x\\to-\\infty$ 时把 $\\sqrt{x^{2}}$ 直接写成 $x$ 会得到相反符号的答案。'
        ],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-1-4-x1',
        sectionId: 'tj-1-4',
        label: '例 2',
        problem: '求 $\\lim\\limits_{x\\to1}\\left(\\dfrac{1}{x-1}-\\dfrac{2}{x^{2}-1}\\right)$。',
        approach: [
          '这是 $\\infty-\\infty$ 型，先通分化为单个分式。',
          '约去公因式 $x-1$ 后代入求值。'
        ],
        solution: [
          '通分：$\\dfrac{1}{x-1}-\\dfrac{2}{x^{2}-1}=\\dfrac{x+1-2}{(x-1)(x+1)}=\\dfrac{x-1}{(x-1)(x+1)}$。',
          '在 $x\\neq1$ 的范围内约去 $x-1$，得 $\\dfrac{1}{x+1}$。',
          '当 $x\\to1$ 时 $\\dfrac{1}{x+1}$ 是初等函数在定义区间内取值，直接代入得 $\\dfrac{1}{2}$。',
          '故原极限为 $\\dfrac{1}{2}$（原式在 $x=1$ 无定义不影响极限）。'
        ],
        answer: '$\\dfrac{1}{2}$。',
        keyMethod: '通分约分把 $\\infty-\\infty$ 转化为可代入的分式',
        commonError: '把两个分式拆开分别说"都是无穷"，误判为极限不存在；拆开后各自发散，不能使用差的运算法则。',
        knowledgePoints: ['无穷大与无界：充分非必要', '铅直渐近线的系统求法'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-1-4-x2',
        sectionId: 'tj-1-4',
        label: '例 3',
        problem: '证明 $f(x)=x\\sin x$ 在 $(0,+\\infty)$ 内无界，但当 $x\\to+\\infty$ 时 $f(x)$ 不是无穷大。',
        approach: [
          '无界：对任意 $M$ 构造一点使函数值超过 $M$。',
          '不是无穷大：构造一列趋于 $+\\infty$ 的点使函数值不趋于无穷，用定义否定。'
        ],
        solution: [
          '任给 $M>0$，取正整数 $k>M$ 与点 $x_k=2k\\pi+\\dfrac{\\pi}{2}$，则 $\\sin x_k=1$，$f(x_k)=x_k=2k\\pi+\\dfrac{\\pi}{2}>k>M$。',
          '这说明对任意 $M>0$ 都存在函数值超过 $M$ 的点，故 $f$ 在 $(0,+\\infty)$ 内无界。',
          '再取 $y_k=2k\\pi$，则 $y_k\\to+\\infty$ 且 $f(y_k)=0$。',
          '若 $\\lim\\limits_{x\\to+\\infty}f(x)=\\infty$，则存在 $X$，当 $x>X$ 时应有 $|f(x)|>1$；但取 $k$ 足够大使 $y_k>X$，却有 $f(y_k)=0<1$，矛盾。',
          '所以 $f(x)$ 当 $x\\to+\\infty$ 时不是无穷大。'
        ],
        answer: '$f$ 无界但非无穷大。',
        keyMethod: '构造单调趋于无穷的点列分别突破任意上界、否定无穷大',
        commonError: '认为"无界"与"趋于无穷大"等价；两者差在是否"最终一致地"超过每个 $M$。',
        knowledgePoints: ['无穷大与无界：充分非必要', '无穷小的严格定义与过程依赖性'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-1-5': {
    cards: [
      {
        id: 'tc-tj-1-5-x1',
        sectionId: 'tj-1-5',
        kind: 'theorem',
        title: '复合函数的极限运算法则',
        brief: '内层极限落在外层连续点时可把极限符号搬进函数内部；外层不连续则需附加"不取到极限值"的条件。',
        body: [
          '设 $\\lim\\limits_{x\\to x_0}g(x)=u_0$，$f$ 在 $u_0$ 的某去心邻域内有定义且 $\\lim\\limits_{u\\to u_0}f(u)=A$，又当 $x$ 在该去心邻域内时 $g(x)\\neq u_0$，则 $\\lim\\limits_{x\\to x_0}f(g(x))=A$。',
          '条件 $g(x)\\neq u_0$ 不能省：它保证内层函数不会取到 $u_0$，从而 $f$ 在 $u_0$ 处的函数值（可能无定义或与极限不等）不会干扰结果。若 $f$ 在 $u_0$ 连续，该条件自动满足。',
          '于是有 $\\lim\\limits_{x\\to x_0}f(g(x))=f\\left(\\lim\\limits_{x\\to x_0}g(x)\\right)$，这就是"极限符号可以进入连续函数内部"的理论依据，也是代入法的来源。'
        ],
        formulas: [
          '\\lim_{x\\to x_0}f(g(x))=f\\left(\\lim_{x\\to x_0}g(x)\\right)\\quad(f\\text{ 在 }u_0\\text{ 连续})'
        ],
        tips: [
          '外层函数在 $u_0$ 不连续时，不能把极限直接搬进去；须先检查内层是否取到 $u_0$。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-5-x2',
        sectionId: 'tj-1-5',
        kind: 'method',
        title: '有理分式与根式的最高次幂处理',
        brief: '比次数定分式极限；根式先提最高次幂再按 x 的符号脱去绝对值。',
        body: [
          '$x\\to\\infty$ 的有理式比较分子分母的次数：次数相等取最高次项系数之比；分子次数低，极限为零；分子次数高，函数发散。这个方法把 $\\frac{\\infty}{\\infty}$ 型一步定型。',
          '含根式时把根号内的最高次幂提出：$\\sqrt{ax^{2}+bx+c}=|x|\\sqrt{a+\\dfrac{b}{x}+\\dfrac{c}{x^{2}}}$（$a>0$），再根据 $x\\to+\\infty$ 或 $x\\to-\\infty$ 决定 $|x|=\\pm x$。',
          '根式差（$\\infty-\\infty$）要先有理化化为分式，再同除最高次幂。两步顺序不能颠倒：先除最高次幂会得到 $\\infty-\\infty$ 的等价形式，仍无法判断。'
        ],
        formulas: [
          '\\lim_{x\\to\\infty}\\frac{a_kx^{k}+\\cdots}{b_kx^{k}+\\cdots}=\\frac{a_k}{b_k}'
        ],
        tips: [
          '$x\\to-\\infty$ 时 $|x|=-x$，这一符号决定了根式比的最终答案。'
        ],
        exampleIds: ['te-tj-1-5-x1'],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-5-x3',
        sectionId: 'tj-1-5',
        kind: 'method',
        title: '由极限存在反求参数',
        brief: '分母趋于零而极限存在，则分子在该点必为零；约分后再令极限等于给定值。',
        body: [
          '若 $\\lim\\limits_{x\\to x_0}\\dfrac{P(x)}{Q(x)}$ 存在且 $Q(x_0)=0$，则必有 $P(x_0)=0$；否则分子趋于非零值、分母趋于零，函数发散。这是"必要条件先行"的典型用法。',
          '由 $P(x_0)=0$ 得到关于参数的第一个方程，再把 $P$ 分解出因子 $(x-x_0)$、约分，令剩余部分的极限等于题目给定值，得到第二个方程。两式联立解出参数。',
          '若给定极限为 $0$ 而 $Q(x_0)=0$，则 $P$ 在 $x_0$ 处零点的阶必须高于 $Q$，需要继续比较次数或再次约分，不能只用一个方程就下结论。'
        ],
        formulas: [
          '\\lim_{x\\to x_0}\\frac{P(x)}{Q(x)}\\text{ 存在},\\ Q(x_0)=0\\ \\Longrightarrow\\ P(x_0)=0'
        ],
        tips: [
          '只用到"极限存在"就给出参数，往往漏掉了"极限等于给定值"这第二个条件。'
        ],
        exampleIds: ['te-tj-1-5-x2'],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-5-x4',
        sectionId: 'tj-1-5',
        kind: 'corollary',
        title: '四则运算法则的适用边界',
        brief: '拆开求和、求积的前提是各部分极限都存在；未定式必须先变形再用法则。',
        body: [
          '四则运算法则的前提是"参与运算的各部分极限都存在"。$\\lim\\left[f(x)+g(x)\\right]$ 存在并不能推出 $\\lim f$、$\\lim g$ 各自存在：取 $f(x)=\\sin\\dfrac{1}{x}$、$g(x)=1-\\sin\\dfrac{1}{x}$，在 $x\\to0$ 时 $f+g\\equiv1$ 极限存在，但 $f$、$g$ 各自的极限都不存在。',
          '因此解题要先"定型"：$\\frac{0}{0}$、$\\frac{\\infty}{\\infty}$、$\\infty-\\infty$ 等未定式必须先变形（约分、有理化、同除最高次幂），非未定式才可直接代入或拆分。',
          '商的法则还要求分母极限非零。分母趋于零而分子趋于非零值时，函数发散而不是"极限不存在但有限"；这类点往往对应铅直渐近线。'
        ],
        tips: [
          '先判断类型再动笔：把未定式直接代入会得到 $\\frac{0}{0}$ 这类无意义的记号，不是答案。'
        ],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-1-5-x1',
        sectionId: 'tj-1-5',
        label: '例 3',
        problem: '求 $\\lim\\limits_{x\\to0}\\dfrac{\\sqrt[3]{1+x}-1}{x}$。',
        approach: [
          '这是 $\\frac{0}{0}$ 型，用立方差公式把分子有理化。',
          '利用 $(a-b)(a^{2}+ab+b^{2})=a^{3}-b^{3}$ 消去根号，再代入。'
        ],
        solution: [
          '令 $a=\\sqrt[3]{1+x}$，$b=1$，则 $a^{3}-b^{3}=(1+x)-1=x$。',
          '分子分母同乘 $a^{2}+ab+b^{2}$：原式 $=\\lim\\limits_{x\\to0}\\dfrac{(1+x)-1}{x\\left(a^{2}+ab+b^{2}\\right)}$。',
          '约去 $x$：原式 $=\\lim\\limits_{x\\to0}\\dfrac{1}{a^{2}+ab+b^{2}}$。',
          '当 $x\\to0$ 时 $a\\to1$，$b=1$，分母是连续函数，代入得 $1+1+1=3$。',
          '故极限为 $\\dfrac{1}{3}$。'
        ],
        answer: '$\\dfrac{1}{3}$。',
        keyMethod: '用立方差公式有理化，把根式差化为可代入的分式',
        commonError: '照搬平方差的共轭 $\\sqrt[3]{1+x}+1$，乘上去后分子仍含根号，无法约分。',
        knowledgePoints: ['有理分式与根式的最高次幂处理', '复合函数的极限运算法则'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-1-5-x2',
        sectionId: 'tj-1-5',
        label: '例 4',
        problem: '已知 $\\lim\\limits_{x\\to1}\\dfrac{x^{2}+ax+b}{x-1}=3$，求常数 $a$、$b$。',
        approach: [
          '分母趋于零而极限存在，故分子在 $x=1$ 处必须为零，得到第一个方程。',
          '把分子分解出因子 $x-1$，约分后令极限等于 $3$，得到第二个方程。'
        ],
        solution: [
          '当 $x\\to1$ 时分母 $x-1\\to0$。若分子在 $x=1$ 处不为零，则分式发散，与极限为有限值 $3$ 矛盾，故 $1+a+b=0$，即 $b=-1-a$。',
          '代入得分子 $x^{2}+ax-1-a$。由 $x=1$ 是它的零点，分解为 $(x-1)(x+1+a)$。',
          '在 $x\\neq1$ 时约分：$\\dfrac{x^{2}+ax-1-a}{x-1}=x+1+a$。',
          '令 $x\\to1$：极限为 $2+a$。由题意 $2+a=3$，得 $a=1$。',
          '于是 $b=-1-a=-2$。'
        ],
        answer: '$a=1$，$b=-2$。',
        keyMethod: '分母零点的必要条件定第一式，约分后比较极限定第二式',
        commonError: '只令分子在 $x=1$ 为零就结束，得到无穷多组解；必须再用极限值 $3$ 确定参数。',
        knowledgePoints: ['由极限存在反求参数', '四则运算法则的适用边界'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-1-6': {
    cards: [
      {
        id: 'tc-tj-1-6-x1',
        sectionId: 'tj-1-6',
        kind: 'method',
        title: '1 的无穷次幂型极限的统一处理',
        brief: '把底数写成 1 加无穷小、指数配成其倒数，或取对数化为指数上的乘积。',
        body: [
          '$1^{\\infty}$ 型：把底数写成 $1+\\square$，其中 $\\square\\to0$，再把指数配成 $\\dfrac{1}{\\square}$ 与另一因子的乘积，用 $\\lim\\limits_{\\square\\to0}(1+\\square)^{1/\\square}=e$。关键是让加上的无穷小与指数上的倒数严格互逆。',
          '更通用的写法是指数化：$u^{v}=e^{v\\ln u}$，于是 $\\lim u^{v}=\\exp\\left(\\lim v\\ln u\\right)$。当 $u\\to1$ 时 $\\ln u\\sim u-1$，可进一步写成 $\\exp\\left(\\lim v(u-1)\\right)$，把问题化为 $\\infty\\cdot0$ 再化为 $\\frac{0}{0}$。',
          '两种写法结果一致，但先算指数上的极限再取指数更不易出错，也便于书写过程。注意底数必须为正，否则幂指函数无定义。'
        ],
        formulas: [
          '\\lim u^{v}=\\exp\\left(\\lim v(u-1)\\right)\\quad(u\\to1)'
        ],
        tips: [
          '写成 $(1+\\square)^{\\frac{1}{\\square}\\cdot\\square}$ 时，指数上的两个因子必须一个是倒数、一个是原指数，配错会得到 $e$ 的错误幂次。'
        ],
        exampleIds: ['te-tj-1-6-x1'],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-6-x2',
        sectionId: 'tj-1-6',
        kind: 'theorem',
        title: '单调有界准则证递推数列',
        brief: '归纳证有界、判断单调、由准则得极限存在，最后在递推式两边取极限求值。',
        body: [
          '证递推数列收敛的标准流程：先用数学归纳法证明有界（先猜出界，例如 $0<x_n<2$）；再作差 $x_{n+1}-x_n$ 或用比值判断单调；由单调有界准则得极限 $L$ 存在；最后在递推式两边取极限解出 $L$。',
          '第四步的合法性来自：若 $x_n\\to L$ 且 $f$ 连续，则 $x_{n+1}=f(x_n)\\to f(L)$，于是 $L=f(L)$。这一步能进行的前提是极限已经存在，所以必须先完成前三步。',
          '解出的 $L$ 可能不止一个，要用有界范围剔除不合理的根；例如由 $L=\\sqrt{2L}$ 得 $L=0$ 或 $L=2$，若已知 $x_n\\ge\\sqrt{2}$，则只能取 $L=2$。'
        ],
        formulas: [
          'x_{n+1}=f(x_n),\\ x_n\\to L,\\ f\\text{ 连续}\\ \\Longrightarrow\\ L=f(L)'
        ],
        tips: [
          '只证有界不证单调，准则不能使用；此时可改用夹逼或先证子列收敛。'
        ],
        exampleIds: ['te-tj-1-6-x2'],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-6-x3',
        sectionId: 'tj-1-6',
        kind: 'method',
        title: '夹逼准则的放缩构造',
        brief: '把 n 项和夹在 n 倍最小项与 n 倍最大项之间，或统一分母使和式可求和。',
        body: [
          '处理 $n$ 项和 $S_n=\\sum\\limits_{k=1}^{n}a_k$ 时，常用"每项介于最小项与最大项之间"的放缩：$n\\cdot\\min\\le S_n\\le n\\cdot\\max$。若最值都趋于同一极限，则 $S_n$ 也趋于该极限。',
          '另一种是"统一分母"：把分母分别换成最小与最大，使和式变成可以直接求和的形式。例如 $\\sum\\limits_{k=1}^{n}\\dfrac{1}{n^{2}+k}$ 夹在 $\\dfrac{n}{n^{2}+n}$ 与 $\\dfrac{n}{n^{2}+1}$ 之间，两端都趋于 $0$。',
          '放缩必须同向且两端极限相等。只放大不缩小（或反之）无法使用夹逼；两端极限不等说明估计过粗，需要更精细地保留结构差异。'
        ],
        formulas: [
          '\\frac{n}{n^{2}+n}\\le\\sum_{k=1}^{n}\\frac{1}{n^{2}+k}\\le\\frac{n}{n^{2}+1}'
        ],
        tips: [
          '夹逼准则对数列与函数都适用，但两端的极限必须相同；否则只能得到不等式而不能得到极限值。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-6-x4',
        sectionId: 'tj-1-6',
        kind: 'formula',
        title: '第二个重要极限的变形族',
        brief: '由 (1+1/x)^x 派生的常用结论，把 1 的无穷次幂型一次定型为 e 的幂。',
        body: [
          '基本形式：$\\lim\\limits_{x\\to\\infty}\\left(1+\\dfrac{1}{x}\\right)^{x}=e$，$\\lim\\limits_{t\\to0}(1+t)^{1/t}=e$。',
          '常用推广：$\\lim\\limits_{x\\to\\infty}\\left(1+\\dfrac{a}{x}\\right)^{bx}=e^{ab}$，$\\lim\\limits_{x\\to0}(1+ax)^{b/x}=e^{ab}$。只要底数加上的量与指数上的倒数配对，幂次就是"配对后剩余的系数之积"。',
          '由它还可得到两个常用极限：$\\lim\\limits_{x\\to0}\\dfrac{\\ln(1+x)}{x}=1$ 与 $\\lim\\limits_{x\\to0}\\dfrac{e^{x}-1}{x}=1$，它们都是等价无穷小的原型。'
        ],
        formulas: [
          '\\lim_{x\\to\\infty}\\left(1+\\frac{a}{x}\\right)^{bx}=e^{ab},\\qquad \\lim_{x\\to0}\\frac{\\ln(1+x)}{x}=1'
        ],
        tips: [
          '$\\lim\\limits_{x\\to\\infty}\\left(1+\\dfrac{1}{x}\\right)^{-x}=e^{-1}$，指数符号要与底数中加上的项的正负对应。'
        ],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-1-6-x1',
        sectionId: 'tj-1-6',
        label: '例 3',
        problem: '求 $\\lim\\limits_{x\\to0}(\\cos x)^{\\frac{1}{x^{2}}}$。',
        approach: [
          '先定型：底数趋于 $1$、指数趋于无穷，属于 $1^{\\infty}$ 型。',
          '把底数写成 $1+(\\cos x-1)$，配出倒数结构后把指数上的极限单独计算。'
        ],
        solution: [
          '当 $x\\to0$ 时 $\\cos x\\to1$，$\\dfrac{1}{x^{2}}\\to+\\infty$，故为 $1^{\\infty}$ 型。',
          '改写：$(\\cos x)^{\\frac{1}{x^{2}}}=\\left[\\left(1+(\\cos x-1)\\right)^{\\frac{1}{\\cos x-1}}\\right]^{\\frac{\\cos x-1}{x^{2}}}$。',
          '因 $\\cos x-1\\to0$，方括号内趋于 $e$。',
          '再由等价无穷小 $1-\\cos x\\sim\\dfrac{x^{2}}{2}$ 得 $\\dfrac{\\cos x-1}{x^{2}}\\to-\\dfrac{1}{2}$。',
          '由指数函数的连续性，原式 $=e^{-\\frac{1}{2}}=\\dfrac{1}{\\sqrt{e}}$。'
        ],
        answer: '$e^{-\\frac{1}{2}}$，即 $\\dfrac{1}{\\sqrt{e}}$。',
        keyMethod: '凑 $(1+\\square)^{1/\\square}$ 结构，指数上单独用等价无穷小',
        commonError: '把 $\\cos x$ 直接当作 $1$ 而认为结果是 $1$；$1^{\\infty}$ 是未定式，必须保留底数的一阶偏差。',
        knowledgePoints: ['1 的无穷次幂型极限的统一处理', '第二个重要极限的变形族'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-1-6-x2',
        sectionId: 'tj-1-6',
        label: '例 4',
        problem: '设 $x_{1}=\\sqrt{2}$，$x_{n+1}=\\sqrt{2x_{n}}$（$n=1,2,\\cdots$），证明数列 $\\{x_{n}\\}$ 收敛，并求其极限。',
        approach: [
          '先用归纳法证明 $\\sqrt{2}\\le x_{n}<2$，同时得到有界性。',
          '再用比值 $\\frac{x_{n+1}}{x_{n}}=\\sqrt{\\frac{2}{x_{n}}}$ 判断单调性，最后由递推式取极限。'
        ],
        solution: [
          '有界性：$x_{1}=\\sqrt{2}\\in[\\sqrt{2},2)$。若 $\\sqrt{2}\\le x_{n}<2$，则 $2\\le2x_{n}<4$，故 $\\sqrt{2}\\le x_{n+1}<2$。由归纳法知对一切 $n$ 有 $\\sqrt{2}\\le x_{n}<2$。',
          '单调性：$\\dfrac{x_{n+1}}{x_{n}}=\\dfrac{\\sqrt{2x_{n}}}{x_{n}}=\\sqrt{\\dfrac{2}{x_{n}}}$，由 $x_{n}<2$ 得 $\\dfrac{2}{x_{n}}>1$，故 $x_{n+1}>x_{n}$，数列单调递增。',
          '由单调有界准则，$\\{x_{n}\\}$ 收敛，设 $\\lim\\limits_{n\\to\\infty}x_{n}=L$，且由 $\\sqrt{2}\\le x_{n}<2$ 得 $\\sqrt{2}\\le L\\le2$。',
          '在 $x_{n+1}=\\sqrt{2x_{n}}$ 两边取极限：由 $\\sqrt{\\ }$ 连续得 $L=\\sqrt{2L}$。',
          '两边平方得 $L^{2}=2L$，即 $L=0$ 或 $L=2$。',
          '因 $L\\ge\\sqrt{2}>0$，舍去 $L=0$，故 $L=2$。'
        ],
        answer: '数列收敛，极限为 $2$。',
        keyMethod: '归纳证有界、比值判单调、递推取极限并筛根',
        commonError: '取极限得 $L^{2}=2L$ 后直接写 $L=2$ 而不说明舍去 $L=0$ 的理由，或漏证单调性就使用准则。',
        knowledgePoints: ['单调有界准则证递推数列', '夹逼准则的放缩构造'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-1-7': {
    cards: [
      {
        id: 'tc-tj-1-7-x1',
        sectionId: 'tj-1-7',
        kind: 'theorem',
        title: '等价无穷小的充要条件',
        brief: 'α 与 β 等价当且仅当 β−α 是比 α 高阶的无穷小，这是替换合法性的根源。',
        body: [
          '在同一极限过程中且 $\\alpha\\neq0$，$\\alpha\\sim\\beta$ 当且仅当 $\\beta=\\alpha+o(\\alpha)$，也即 $\\lim\\dfrac{\\beta-\\alpha}{\\alpha}=0$。等价意味着二者"相差一个比自身高阶的无穷小"。',
          '由此可知等价关系可以传递：$\\alpha\\sim\\beta$、$\\beta\\sim\\gamma$ 时 $\\alpha\\sim\\gamma$。等价是比同阶更强的要求——同阶只要求比值极限为非零常数，等价要求该常数恰为 $1$。',
          '两个同阶无穷小之和、之差仍与它们同阶，但系数可能改变：$\\alpha\\sim\\beta$ 时 $\\alpha+\\beta\\sim2\\alpha$，并不与 $\\alpha$ 等价。若两个同阶无穷小的主部恰好抵消（如 $\\tan x-\\sin x$），则必须保留更高阶的项，这正是加减替换容易出错的原因。'
        ],
        formulas: [
          '\\alpha\\sim\\beta\\iff \\beta-\\alpha=o(\\alpha)\\iff \\lim\\frac{\\beta-\\alpha}{\\alpha}=0'
        ],
        tips: [
          '$\\alpha\\sim\\beta$ 并不是 $\\alpha=\\beta$，只能用在乘除因子或整体替换中。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-7-x2',
        sectionId: 'tj-1-7',
        kind: 'method',
        title: '加减项替换的失效与补救',
        brief: '加减中各自替换会丢失高阶信息；先提取公因式化为乘除，或改用高阶展开。',
        body: [
          '在加减式中分别替换会丢掉决定结果的高阶项。$\\lim\\limits_{x\\to0}\\dfrac{\\tan x-\\sin x}{x^{3}}$ 若把两项都换成 $x$，分子为 $0$，错误地得到极限 $0$；正确做法是先变形。',
          '补救办法一：提取公因式把加减化为乘除。$\\tan x-\\sin x=\\tan x(1-\\cos x)$，于是分子 $\\sim x\\cdot\\dfrac{x^{2}}{2}=\\dfrac{x^{3}}{2}$，极限为 $\\dfrac{1}{2}$。',
          '补救办法二：若两项同号相加、主部不抵消（如 $\\dfrac{\\tan x+\\sin x}{x}$），则可以分别替换。判断标准是替换后是否出现 $0$ 或 $\\infty-\\infty$；一旦主部抵消，就必须保留更高阶信息。'
        ],
        formulas: [
          '\\tan x-\\sin x=\\tan x\\,(1-\\cos x)\\sim x\\cdot\\frac{x^{2}}{2}=\\frac{x^{3}}{2}'
        ],
        tips: [
          '只要加减项替换后主部相互抵消，就必须改用因式分解、有理化或高阶展开。'
        ],
        exampleIds: ['te-tj-1-7-x1'],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-7-x3',
        sectionId: 'tj-1-7',
        kind: 'formula',
        title: '常用等价无穷小扩充表',
        brief: 'x 趋于零时的等价替换表，是极限计算中最常用的工具，需连同高阶差式一起掌握。',
        body: [
          '一阶等价（$x\\to0$）：$\\sin x\\sim\\tan x\\sim\\arcsin x\\sim\\arctan x\\sim\\ln(1+x)\\sim e^{x}-1\\sim x$。它们的共同点是展开后首项为 $x$。',
          '二阶与幂型：$1-\\cos x\\sim\\dfrac{x^{2}}{2}$，$(1+x)^{a}-1\\sim ax$，$\\log_a(1+x)\\sim\\dfrac{x}{\\ln a}$，$a^{x}-1\\sim x\\ln a$。',
          '高阶差式：$x-\\sin x\\sim\\dfrac{x^{3}}{6}$，$\\tan x-x\\sim\\dfrac{x^{3}}{3}$，$x-\\ln(1+x)\\sim\\dfrac{x^{2}}{2}$。这些在分子出现两个同类项相减时不可缺少。'
        ],
        formulas: [
          '(1+x)^{a}-1\\sim ax,\\qquad 1-\\cos x\\sim\\frac{x^{2}}{2},\\qquad a^{x}-1\\sim x\\ln a\\quad(x\\to0)'
        ],
        tips: [
          '使用前必须把结构化为 $\\square\\to0$：$x\\to1$ 时 $\\sin(x-1)\\sim x-1$，不能写成 $\\sim x$。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-7-x4',
        sectionId: 'tj-1-7',
        kind: 'method',
        title: '确定无穷小的阶',
        brief: '计算 α 与 x^k 之比的极限，若为非零常数则 k 就是阶数；阶数可以是任意正实数。',
        body: [
          '求 $\\alpha$ 关于 $x$ 的 $k$ 阶：计算 $\\lim\\limits_{x\\to0}\\dfrac{\\alpha}{x^{k}}$，若等于非零常数 $c$，则 $k$ 为阶数，$c x^{k}$ 是主部。做法是先估计主部，再确定指数。',
          '复合型要小心：$\\sqrt{1+\\sqrt{x}}-1$ 中令 $u=\\sqrt{x}\\to0$，由 $\\sqrt{1+u}-1\\sim\\dfrac{u}{2}$ 得 $\\alpha\\sim\\dfrac{\\sqrt{x}}{2}$，它是关于 $x$ 的 $\\dfrac{1}{2}$ 阶无穷小，不是一阶。',
          '阶数越高，趋于零越快；比较阶数必须在同一极限过程、同一基准变量下进行，否则结论没有意义。'
        ],
        formulas: [
          '\\alpha\\text{ 为 }k\\text{ 阶无穷小}\\iff \\lim_{x\\to0}\\frac{\\alpha}{x^{k}}=c\\ne0'
        ],
        tips: [
          '阶数不必是整数；出现 $\\sqrt{x}$、$\\sqrt[3]{x}$ 时答案常为分数阶。'
        ],
        exampleIds: ['te-tj-1-7-x2'],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-1-7-x1',
        sectionId: 'tj-1-7',
        label: '例 3',
        problem: '求 $\\lim\\limits_{x\\to0}\\dfrac{\\sqrt{1+x\\sin x}-1}{1-\\cos x}$。',
        approach: [
          '分子是 $\\sqrt{1+u}-1$ 的形状，用 $(1+u)^{\\frac{1}{2}}-1\\sim\\dfrac{u}{2}$ 替换。',
          '把 $u=x\\sin x$ 继续替换成 $x^{2}$，分母用 $1-\\cos x\\sim\\dfrac{x^{2}}{2}$。'
        ],
        solution: [
          '令 $u=x\\sin x$，当 $x\\to0$ 时 $u\\to0$ 且 $u\\neq0$（在 $0$ 的去心邻域内）。',
          '分子：$\\sqrt{1+u}-1\\sim\\dfrac{u}{2}=\\dfrac{x\\sin x}{2}$。',
          '再由 $\\sin x\\sim x$ 得 $x\\sin x\\sim x^{2}$，故分子 $\\sim\\dfrac{x^{2}}{2}$。',
          '分母：$1-\\cos x\\sim\\dfrac{x^{2}}{2}$。',
          '两者都是 $x^{2}$ 的同阶无穷小，原式 $=\\lim\\limits_{x\\to0}\\dfrac{x^{2}/2}{x^{2}/2}=1$。'
        ],
        answer: '$1$。',
        keyMethod: '逐层等价替换，分子分母化为同阶主部后相除',
        commonError: '把 $\\sqrt{1+x\\sin x}-1$ 直接替换成 $x\\sin x$，漏掉系数 $\\dfrac{1}{2}$，得到答案 $2$。',
        knowledgePoints: ['加减项替换的失效与补救', '常用等价无穷小扩充表'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-1-7-x2',
        sectionId: 'tj-1-7',
        label: '例 4',
        problem: '当 $x\\to0$ 时，比较 $\\alpha=\\ln(1+x^{2})$、$\\beta=1-\\cos x$、$\\gamma=x\\sin x$ 三个无穷小的阶，并指出哪些彼此等价。',
        approach: [
          '分别求出每个无穷小关于 $x$ 的主部（等价无穷小）。',
          '主部同阶时再比较系数，判断是否等价。'
        ],
        solution: [
          '对 $\\alpha$：令 $u=x^{2}\\to0$，由 $\\ln(1+u)\\sim u$ 得 $\\alpha\\sim x^{2}$，故 $\\alpha$ 是二阶无穷小。',
          '对 $\\beta$：由 $1-\\cos x\\sim\\dfrac{x^{2}}{2}$ 得 $\\beta\\sim\\dfrac{x^{2}}{2}$，也是二阶无穷小。',
          '对 $\\gamma$：由 $\\sin x\\sim x$ 得 $\\gamma=x\\sin x\\sim x^{2}$，也是二阶无穷小。',
          '比较比值：$\\dfrac{\\alpha}{\\gamma}=\\dfrac{\\ln(1+x^{2})}{x\\sin x}\\to\\dfrac{x^{2}}{x^{2}}=1$，故 $\\alpha\\sim\\gamma$。',
          '而 $\\dfrac{\\beta}{\\gamma}=\\dfrac{1-\\cos x}{x\\sin x}\\to\\dfrac{x^{2}/2}{x^{2}}=\\dfrac{1}{2}\\neq1$，故 $\\beta$ 与 $\\gamma$ 同阶但不等价，$\\beta$ 与 $\\alpha$ 也同阶不等价。'
        ],
        answer: '三者都是二阶无穷小；$\\alpha\\sim\\gamma$，$\\beta$ 与它们同阶但不等价（$\\beta\\sim\\dfrac{\\gamma}{2}$）。',
        keyMethod: '求出各自主部，用比值极限判断同阶与等价',
        commonError: '看到三者都含 $x^{2}$ 的主部就断定两两等价；等价要求比值极限为 $1$，系数 $\\dfrac{1}{2}$ 不能忽略。',
        knowledgePoints: ['常用等价无穷小扩充表', '确定无穷小的阶'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-1-8': {
    cards: [
      {
        id: 'tc-tj-1-8-x1',
        sectionId: 'tj-1-8',
        kind: 'method',
        title: '分段函数在分界点的连续性求参数',
        brief: '连续要三件事同时成立：该点有定义、双侧极限存在、极限值等于函数值。',
        body: [
          '分界点 $x_0$ 处连续需三件事同时成立：$f(x_0)$ 有定义；$\\lim\\limits_{x\\to x_0}f(x)$ 存在；极限值等于函数值。求参数时先算左、右极限，再令三者相等。',
          '左右极限相等给出一个方程，公共极限等于 $f(x_0)$ 再给出一个方程；参数多于方程时答案不唯一，应按题意说明取值范围。',
          '若某一段含 $\\dfrac{\\sin x}{x}$、$\\dfrac{e^{x}-1}{x}$、$(1+x)^{1/x}$ 等结构，要先用重要极限或等价无穷小求出这一侧的极限，再参与联立。'
        ],
        formulas: [
          '\\lim_{x\\to x_0^{-}}f(x)=\\lim_{x\\to x_0^{+}}f(x)=f(x_0)'
        ],
        tips: [
          '只验证左右极限相等而忘记与 $f(x_0)$ 比较，是分段点连续题最常见的失分点。'
        ],
        exampleIds: ['te-tj-1-8-x1'],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-8-x2',
        sectionId: 'tj-1-8',
        kind: 'method',
        title: '间断点分类的判定流程',
        brief: '找候选点、算左右极限、按是否存在与是否相等分成可去、跳跃、无穷、振荡四类。',
        body: [
          '流程：先找出无定义点与分段分界点作为候选；再对每个候选计算左、右极限；两侧极限都存在的是第一类（相等为可去间断点，不等为跳跃间断点）；至少一侧不存在或为无穷的是第二类（无穷间断点或振荡间断点）。',
          '含 $e^{1/x}$、$\\arctan\\dfrac{1}{x}$ 的候选点必须分左右计算，否则会把跳跃间断点误判为无穷间断点。例如 $\\dfrac{1}{1+e^{1/x}}$ 在 $x\\to0^{+}$ 时趋于 $0$，在 $x\\to0^{-}$ 时趋于 $1$。',
          '可去间断点可以通过重新定义该点的函数值修补成连续函数；跳跃间断点与第二类间断点不能修补。'
        ],
        formulas: [
          '\\text{第一类间断点}:\\ f(x_0^{-}),\\ f(x_0^{+})\\text{ 都存在}'
        ],
        tips: [
          '$\\sin\\dfrac{1}{x}$ 在 $x=0$ 处两侧极限都不存在，函数值在 $[-1,1]$ 内无限振荡，属于第二类振荡间断点，不是可去间断点。'
        ],
        exampleIds: ['te-tj-1-8-x2'],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-8-x3',
        sectionId: 'tj-1-8',
        kind: 'definition',
        title: '左连续、右连续与区间上的连续',
        brief: '一点连续等价于既左连续又右连续；闭区间上连续还要求两个端点单侧连续。',
        body: [
          '$f$ 在 $x_0$ 左连续指 $\\lim\\limits_{x\\to x_0^{-}}f(x)=f(x_0)$，右连续指 $\\lim\\limits_{x\\to x_0^{+}}f(x)=f(x_0)$。$f$ 在 $x_0$ 连续，当且仅当它在该点既左连续又右连续。',
          '$f$ 在开区间 $(a,b)$ 内连续指它在每一点都连续；$f$ 在闭区间 $[a,b]$ 上连续，还要求它在 $a$ 右连续、在 $b$ 左连续。端点只要求单侧连续，这一点是后面最值定理成立的前提。',
          '分段函数在分界点即使左右极限存在且相等，也要检查该点的函数值是否等于这个公共值；函数值缺失或被改动，都会破坏连续性。'
        ],
        tips: [
          '闭区间端点连续是单侧连续，按双侧连续去要求端点会得出错误结论。'
        ],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-8-x4',
        sectionId: 'tj-1-8',
        kind: 'theorem',
        title: '连续与极限存在、有定义的关系',
        brief: '连续 = 有定义 + 极限存在 + 二者相等；极限存在但无定义只是可去间断。',
        body: [
          '连续的定义可以拆成三个条件：该点有定义、极限存在、极限值等于函数值。三者缺一即间断，因此"函数在某点有极限"与"函数在该点连续"是两件不同的事。',
          '若极限存在但该点无定义，或函数值被另行指定，得到的是可去间断点；若极限不存在，则无论函数值如何都不可能连续。',
          '连续点处求极限可以直接代入函数值，这是 1.9 中代入法的直接来源；间断点处则必须回到极限的定义或运算法则。'
        ],
        tips: [
          '判断连续不能只看极限存在，还要看函数值是否恰等于极限。'
        ],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-1-8-x1',
        sectionId: 'tj-1-8',
        label: '例 2',
        problem: '设 $f(x)=\\begin{cases}\\dfrac{\\sin 2x}{x}, & x<0\\\\ a, & x=0\\\\ x^{2}+b, & x>0\\end{cases}$ 在 $x=0$ 处连续，求 $a$、$b$。',
        approach: [
          '分别求 $x\\to0^{-}$ 与 $x\\to0^{+}$ 的单侧极限。',
          '令两个单侧极限与 $f(0)$ 三者相等。'
        ],
        solution: [
          '左极限：$\\lim\\limits_{x\\to0^{-}}\\dfrac{\\sin 2x}{x}=\\lim\\limits_{x\\to0^{-}}2\\cdot\\dfrac{\\sin 2x}{2x}=2$。',
          '右极限：$\\lim\\limits_{x\\to0^{+}}\\left(x^{2}+b\\right)=b$，因为 $x^{2}+b$ 是初等函数且在 $0$ 处有定义。',
          '连续要求左右极限相等：$b=2$。',
          '又要求公共极限等于函数值：$f(0)=a=2$。',
          '故 $a=b=2$。'
        ],
        answer: '$a=2$，$b=2$。',
        keyMethod: '单侧极限分别计算，再与函数值三方相等',
        commonError: '算出左极限 $2$ 后直接写 $a=2$，漏掉右极限与 $b$ 的联系。',
        knowledgePoints: ['分段函数在分界点的连续性求参数', '连续与极限存在、有定义的关系'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-1-8-x2',
        sectionId: 'tj-1-8',
        label: '例 3',
        problem: '求 $f(x)=\\dfrac{x^{2}-1}{x^{2}-3x+2}$ 的间断点，并判断其类型。',
        approach: [
          '把分母因式分解，找出使分母为零的候选点。',
          '对每个候选点约分后计算极限，按左右极限的存在情形分类。'
        ],
        solution: [
          '分母 $x^{2}-3x+2=(x-1)(x-2)$，候选间断点为 $x=1$ 与 $x=2$，函数在这两点都无定义。',
          '在 $x=1$ 附近约分：$f(x)=\\dfrac{(x-1)(x+1)}{(x-1)(x-2)}=\\dfrac{x+1}{x-2}$（$x\\neq1$）。',
          '于是 $\\lim\\limits_{x\\to1}f(x)=\\dfrac{2}{-1}=-2$，极限存在但该点无定义，故 $x=1$ 是可去间断点（第一类）。',
          '在 $x=2$ 附近约分后 $\\dfrac{x+1}{x-2}$ 的分子趋于 $3\\neq0$，分母趋于 $0$，故 $\\lim\\limits_{x\\to2}f(x)=\\infty$，$x=2$ 是无穷间断点（第二类）。'
        ],
        answer: '$x=1$ 为可去间断点；$x=2$ 为无穷间断点（第二类）。',
        keyMethod: '因式分解约分后求极限，再按左右极限情形分类',
        commonError: '约分后把 $x=1$ 直接代入化简式得到 $-2$，就认为函数在 $x=1$ 连续，忽略了原式在该点无定义。',
        knowledgePoints: ['间断点分类的判定流程', '左连续、右连续与区间上的连续'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-1-9': {
    cards: [
      {
        id: 'tc-tj-1-9-x1',
        sectionId: 'tj-1-9',
        kind: 'definition',
        title: '定义区间与定义域的区别',
        brief: '初等函数在"定义区间"内连续；定义域不连通时，只能说在每个定义区间内连续。',
        body: [
          '定义区间指包含在定义域内的区间。初等函数在其定义区间内连续，而不是笼统地"在定义域内连续"；当定义域由若干互不相交的区间组成时，函数在每个区间内连续。',
          '例如 $y=\\sqrt{x^{2}-1}$ 的定义域是 $(-\\infty,-1]\\cup[1,+\\infty)$，它在两个区间内分别连续；$y=\\arcsin\\dfrac{1}{x}$ 的定义域是 $|x|\\ge1$，同样分成两支，且在 $x=\\pm1$ 处只是单侧连续。',
          '这一区别在讨论反函数、单调性与最值时有实际影响：不连通的定义域上，函数可能在不同分支上取到相同值，从而没有整体反函数。'
        ],
        formulas: [
          'D=\\{x\\mid x^{2}-1\\ge0\\}=(-\\infty,-1]\\cup[1,+\\infty)'
        ],
        tips: [
          '定义域不连通时不能说"在定义域上连续"，只能说在每个定义区间内连续。'
        ],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-9-x2',
        sectionId: 'tj-1-9',
        kind: 'method',
        title: '幂指函数的连续性与极限',
        brief: 'u 的 v 次幂在 u>0 时可写成 e 的 v ln u 次幂，连续性与极限都化归为指数上的乘积。',
        body: [
          '当 $u(x)>0$ 时，$u(x)^{v(x)}=e^{v(x)\\ln u(x)}$。由指数函数、对数函数与乘积的连续性可知，幂指函数在 $u>0$ 处连续；求极限时先算 $v\\ln u$ 的极限，再取指数。',
          '若底数只在部分点为正，要先确定使 $u>0$ 的区间；$u=0$ 或 $u<0$ 时幂指函数一般没有定义（指数为整数时除外），讨论连续性的范围也随之缩小。',
          '例如 $f(x)=(1+x)^{1/x}$ 在 $x\\neq0$ 且 $x>-1$ 时连续，因为底数 $1+x>0$ 且 $\\ln(1+x)$ 连续；它在 $x=0$ 处的极限为 $e$，补充定义后即成为连续函数。'
        ],
        formulas: [
          'u^{v}=e^{v\\ln u}\\quad(u>0)'
        ],
        tips: [
          '对幂指函数既不能套幂函数求导公式，也不能套指数函数公式，必须先化为 $e^{v\\ln u}$。'
        ],
        exampleIds: ['te-tj-1-9-x2'],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-9-x3',
        sectionId: 'tj-1-9',
        kind: 'theorem',
        title: '极限与连续函数可交换的条件',
        brief: '内层极限落在外层的连续点处，才可把极限符号搬进函数内部。',
        body: [
          '若 $f$ 在 $u_0$ 连续且 $\\lim\\limits_{x\\to x_0}g(x)=u_0$，则 $\\lim\\limits_{x\\to x_0}f(g(x))=f(u_0)=f\\left(\\lim\\limits_{x\\to x_0}g(x)\\right)$。这是代入法的严格依据。',
          '条件不可省。若外层在 $u_0$ 处不连续甚至无定义，直接代入可能得到无意义的记号。例如 $f(u)=\\dfrac{\\sin u}{u}$ 在 $u=0$ 无定义，求 $\\lim\\limits_{x\\to0}f(g(x))$ 时不能因为 $g(x)\\to0$ 就把 $0$ 代进去。',
          '实际操作的顺序：先求内层极限，再确认这个值落在外层函数的定义区间内；落在定义区间内就代入，落在间断点或定义域之外则必须回到极限计算本身。'
        ],
        formulas: [
          '\\lim_{x\\to x_0}f(g(x))=f\\left(\\lim_{x\\to x_0}g(x)\\right)'
        ],
        tips: [
          '内层极限恰好是外层的间断点时，代入得到的是"未定义"，不能当作答案。'
        ],
        exampleIds: ['te-tj-1-9-x1', 'te-tj-1-9-x2'],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-9-x4',
        sectionId: 'tj-1-9',
        kind: 'corollary',
        title: '逐层代入的运算顺序',
        brief: '连续函数可以拆成若干连续部分分别求值；代入必须自内向外逐层进行。',
        body: [
          '由"连续函数的和、差、积、商连续"，可以把复杂的初等函数拆成若干连续部分分别求值再合并；但商的分母在极限点为零时不能拆，函数在该点也不连续。',
          '由"复合保持连续"，多层函数可以自内向外逐层代入：$\\lim\\limits_{x\\to0}\\ln\\dfrac{\\sin x}{x}=\\ln 1=0$，依据是 $\\dfrac{\\sin x}{x}\\to1$ 且 $\\ln$ 在 $1$ 处连续。',
          '若中间某一层的极限不存在，就不能继续向外层代入，必须先处理这一层；顺序颠倒会把未定义的表达式当作中间结果。'
        ],
        tips: [
          '代入方向是自内向外；先把外层代进去再算内层，往往得到错误结论。'
        ],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-1-9-x1',
        sectionId: 'tj-1-9',
        label: '例 2',
        problem: '求 $\\lim\\limits_{x\\to1}\\dfrac{\\sqrt{x+3}-2}{x-1}$。',
        approach: [
          '代入后分子分母都为零，属于 $\\frac{0}{0}$ 型，先有理化。',
          '约去公因式 $x-1$，剩余部分是初等函数，可用连续性直接代入。'
        ],
        solution: [
          '分子分母同乘 $\\sqrt{x+3}+2$：原式 $=\\lim\\limits_{x\\to1}\\dfrac{(x+3)-4}{(x-1)\\left(\\sqrt{x+3}+2\\right)}$。',
          '整理得 $\\dfrac{x-1}{(x-1)\\left(\\sqrt{x+3}+2\\right)}$，在 $x\\neq1$ 时约去 $x-1$，得 $\\dfrac{1}{\\sqrt{x+3}+2}$。',
          '该式在 $x=1$ 处有定义且连续（分母为 $4\\neq0$），由初等函数的连续性可直接代入。',
          '极限为 $\\dfrac{1}{\\sqrt{4}+2}=\\dfrac{1}{4}$。'
        ],
        answer: '$\\dfrac{1}{4}$。',
        keyMethod: '有理化约分后利用初等函数连续性代入',
        commonError: '约分后仍然把 $x=1$ 处的原式当作无定义，不敢代入；约分后的新表达式在 $x=1$ 处连续，可以代入。',
        knowledgePoints: ['极限与连续函数可交换的条件', '逐层代入的运算顺序'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-1-9-x2',
        sectionId: 'tj-1-9',
        label: '例 3',
        problem: '设 $a>0$ 且 $a\\neq1$，求 $\\lim\\limits_{x\\to0}\\dfrac{a^{x}-1}{x}$。',
        approach: [
          '令 $u=a^{x}-1$ 把指数式化为对数式，用第二个重要极限。',
          '利用 $\\ln$ 的连续性与 $(1+u)^{1/u}\\to e$，把对数比化为 $\\ln a$。'
        ],
        solution: [
          '令 $u=a^{x}-1$，则 $a^{x}=1+u$，两边取以 $a$ 为底的对数得 $x=\\log_a(1+u)=\\dfrac{\\ln(1+u)}{\\ln a}$。',
          '由 $a^{x}$ 在 $x=0$ 连续且 $a^{0}=1$，当 $x\\to0$ 时 $u\\to0$；又 $x\\neq0$ 时 $u\\neq0$。',
          '代入：$\\dfrac{a^{x}-1}{x}=\\dfrac{u\\ln a}{\\ln(1+u)}=\\ln a\\cdot\\dfrac{u}{\\ln(1+u)}$。',
          '由 $(1+u)^{1/u}\\to e$ 及 $\\ln$ 在 $e$ 处连续，得 $\\dfrac{\\ln(1+u)}{u}=\\ln(1+u)^{1/u}\\to\\ln e=1$。',
          '故 $\\dfrac{u}{\\ln(1+u)}\\to1$，原极限为 $\\ln a$。'
        ],
        answer: '$\\ln a$。',
        keyMethod: '换元化为 $(1+u)^{1/u}$，再用对数函数连续性交换极限',
        commonError: '把 $a^{x}-1$ 直接替换成 $x$，虽然结果正确，但等价关系 $a^{x}-1\\sim x\\ln a$ 恰是本题要证的结论，循环论证。',
        knowledgePoints: ['幂指函数的连续性与极限', '极限与连续函数可交换的条件'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-1-10': {
    cards: [
      {
        id: 'tc-tj-1-10-x1',
        sectionId: 'tj-1-10',
        kind: 'theorem',
        title: '一致连续与康托定理',
        brief: '一致连续的 δ 只依赖于 ε；闭区间上的连续函数必一致连续，开区间则未必。',
        body: [
          '一致连续：对任意 $\\varepsilon>0$，存在只依赖于 $\\varepsilon$ 的 $\\delta>0$，使区间内任意两点满足 $|x_1-x_2|<\\delta$ 时都有 $|f(x_1)-f(x_2)|<\\varepsilon$。与普通连续的区别在于 $\\delta$ 不随点的位置变化。',
          '康托定理：闭区间上的连续函数必一致连续。开区间上结论不成立：$f(x)=\\dfrac{1}{x}$ 在 $(0,1)$ 上连续但不一致连续，因为越靠近 $0$，相同的自变量增量引起的函数增量越大。',
          '判定不一致连续的常用手段：取两列 $x_n,y_n$ 使 $x_n-y_n\\to0$ 但 $|f(x_n)-f(y_n)|\\ge\\varepsilon_0>0$。例如 $\\sin\\dfrac{1}{x}$ 在 $(0,1)$ 上取 $x_n=\\dfrac{1}{2n\\pi}$、$y_n=\\dfrac{1}{2n\\pi+\\frac{\\pi}{2}}$。'
        ],
        formulas: [
          '\\forall\\varepsilon>0,\\ \\exists\\delta>0,\\ |x_1-x_2|<\\delta\\Rightarrow|f(x_1)-f(x_2)|<\\varepsilon'
        ],
        tips: [
          '一致连续的 $\\delta$ 只与 $\\varepsilon$ 有关，与点的位置无关；"对每点都能找到 δ"只是普通连续。'
        ],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-10-x2',
        sectionId: 'tj-1-10',
        kind: 'method',
        title: '零点定理加单调性证根的存在与唯一',
        brief: '端点异号保证至少一根，严格单调保证至多一根，两者合起来得到唯一性。',
        body: [
          '存在性用零点定理：构造 $f$ 在 $[a,b]$ 上连续且 $f(a)f(b)<0$，则存在 $\\xi\\in(a,b)$ 使 $f(\\xi)=0$。关键是说明连续性与端点异号这两件事。',
          '唯一性再加强条件：若 $f$ 在 $[a,b]$ 上严格单调，则零点至多一个，结合存在性即得唯一。证明单调可以不求导，直接用定义比较函数值，避免使用后续章节的工具。',
          '证明中要交代"连续"的来源：多项式、有理函数、$\\cos x$ 等初等函数在其定义区间内连续，可直接引用；分段函数则需检查分界点。'
        ],
        formulas: [
          'f\\in C[a,b],\\ f(a)f(b)<0\\ \\Longrightarrow\\ \\exists\\xi\\in(a,b):\\ f(\\xi)=0'
        ],
        tips: [
          '零点定理只保证"至少一个"根，不能得出唯一；唯一性必须另行证明。'
        ],
        exampleIds: ['te-tj-1-10-x1'],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-10-x3',
        sectionId: 'tj-1-10',
        kind: 'method',
        title: '辅助函数构造法',
        brief: '把待证等式全部移到一边，将 ξ 换成 x 即得辅助函数，再对其用零点或介值定理。',
        body: [
          '要证"存在 $\\xi$ 使某等式成立"，先把等式整理成 $F(\\xi)=0$ 的形式，其中 $F$ 由已知函数拼成，再对 $F$ 使用零点定理或介值定理。',
          '常见构造：证 $f(\\xi)=\\xi$ 时取 $F(x)=f(x)-x$；证 $f(\\xi)=f\\left(\\xi+\\dfrac{1}{2}\\right)$ 时取 $F(x)=f(x)-f\\left(x+\\dfrac{1}{2}\\right)$；证 $\\xi f(\\xi)=1$ 时取 $F(x)=xf(x)-1$。',
          '构造完成后要检查 $F$ 在相应闭区间上连续，并算出端点值或两个对称点处的值，使它们异号或之和为零，才能引用定理。'
        ],
        formulas: [
          'F(x)=f(x)-f\\left(x+\\frac{1}{2}\\right),\\qquad F\\left(\\frac{1}{2}\\right)=-F(0)'
        ],
        tips: [
          '辅助函数不是凭空猜的：先把待证等式全部移到一边，再把 $\\xi$ 换成 $x$。'
        ],
        exampleIds: ['te-tj-1-10-x2'],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-1-10-x4',
        sectionId: 'tj-1-10',
        kind: 'corollary',
        title: '介值定理的常用推论',
        brief: '闭区间上连续函数取遍最小值与最大值之间的一切值，由此得到不动点等结论。',
        body: [
          '推论一（取遍值域）：闭区间上的连续函数，其值域恰为 $[m,M]$，其中 $m$、$M$ 分别为最小值与最大值。也就是说，介于最值之间的一切值都能被取到。',
          '推论二（不动点）：若 $f$ 在 $[a,b]$ 上连续且值域含于 $[a,b]$，则存在 $\\xi\\in[a,b]$ 使 $f(\\xi)=\\xi$。只需对 $F(x)=f(x)-x$ 用零点定理，注意 $F(a)\\le0$、$F(b)\\ge0$。',
          '推论三（多根判定）：若 $f$ 在 $[a,b]$ 上连续，$a<c<b$，且 $f(a)$ 与 $f(c)$ 异号、$f(c)$ 与 $f(b)$ 异号，则 $f$ 在 $(a,c)$ 与 $(c,b)$ 内各至少有一个零点，合计至少两个零点。'
        ],
        tips: [
          '介值定理的结论是"至少存在一个"，且 $\\xi$ 落在开区间内；端点恰好取到值的情形需单独讨论。'
        ],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-1-10-x1',
        sectionId: 'tj-1-10',
        label: '例 2',
        problem: '证明方程 $x=\\cos x$ 在 $\\left(0,\\dfrac{\\pi}{2}\\right)$ 内有且仅有一个实根。',
        approach: [
          '令 $F(x)=x-\\cos x$，在闭区间上用零点定理证存在性。',
          '不用导数，直接用单调性定义证明 $F$ 严格递增，从而根唯一。'
        ],
        solution: [
          '令 $F(x)=x-\\cos x$，它是初等函数，在 $\\left[0,\\dfrac{\\pi}{2}\\right]$ 上连续。',
          '$F(0)=0-1=-1<0$，$F\\left(\\dfrac{\\pi}{2}\\right)=\\dfrac{\\pi}{2}-0=\\dfrac{\\pi}{2}>0$，故 $F(0)F\\left(\\dfrac{\\pi}{2}\\right)<0$。',
          '由零点定理，存在 $\\xi\\in\\left(0,\\dfrac{\\pi}{2}\\right)$ 使 $F(\\xi)=0$，即 $\\xi=\\cos\\xi$，存在性得证。',
          '单调性：设 $0\\le x_1<x_2\\le\\dfrac{\\pi}{2}$，则 $x_2-x_1>0$；又 $\\cos x$ 在 $\\left[0,\\dfrac{\\pi}{2}\\right]$ 上单调递减，故 $\\cos x_1>\\cos x_2$，即 $-(\\cos x_2-\\cos x_1)>0$。',
          '于是 $F(x_2)-F(x_1)=(x_2-x_1)-(\\cos x_2-\\cos x_1)>0$，$F$ 在 $\\left[0,\\dfrac{\\pi}{2}\\right]$ 上严格递增。',
          '严格递增函数的零点至多一个，结合存在性知方程在 $\\left(0,\\dfrac{\\pi}{2}\\right)$ 内有且仅有一个实根。'
        ],
        answer: '方程在 $\\left(0,\\dfrac{\\pi}{2}\\right)$ 内有且仅有一个实根。',
        keyMethod: '零点定理证存在，单调性定义证唯一',
        commonError: '只用零点定理就宣称"有唯一实根"，把"至少一个"误当成"恰好一个"。',
        knowledgePoints: ['零点定理加单调性证根的存在与唯一', '最值定理与有界性定理'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-1-10-x2',
        sectionId: 'tj-1-10',
        label: '例 3',
        problem: '设 $f$ 在 $[0,1]$ 上连续且 $f(0)=f(1)$，证明存在 $\\xi\\in\\left[0,\\dfrac{1}{2}\\right]$ 使 $f(\\xi)=f\\left(\\xi+\\dfrac{1}{2}\\right)$。',
        approach: [
          '把待证等式移到一边构造辅助函数 $F(x)=f(x)-f\\left(x+\\frac{1}{2}\\right)$。',
          '计算 $F(0)$ 与 $F\\left(\\frac{1}{2}\\right)$，利用 $f(0)=f(1)$ 得到二者互为相反数。'
        ],
        solution: [
          '令 $F(x)=f(x)-f\\left(x+\\dfrac{1}{2}\\right)$，$x\\in\\left[0,\\dfrac{1}{2}\\right]$。因 $f$ 在 $[0,1]$ 上连续，$F$ 在 $\\left[0,\\dfrac{1}{2}\\right]$ 上连续。',
          '$F(0)=f(0)-f\\left(\\dfrac{1}{2}\\right)$。',
          '$F\\left(\\dfrac{1}{2}\\right)=f\\left(\\dfrac{1}{2}\\right)-f(1)=f\\left(\\dfrac{1}{2}\\right)-f(0)=-F(0)$，这里用到了 $f(0)=f(1)$。',
          '若 $F(0)=0$，则 $f(0)=f\\left(\\dfrac{1}{2}\\right)$，取 $\\xi=0$ 即可。',
          '若 $F(0)\\neq0$，则 $F(0)$ 与 $F\\left(\\dfrac{1}{2}\\right)$ 异号，由零点定理存在 $\\xi\\in\\left(0,\\dfrac{1}{2}\\right)$ 使 $F(\\xi)=0$。',
          '两种情形都得到 $f(\\xi)=f\\left(\\xi+\\dfrac{1}{2}\\right)$，结论成立。'
        ],
        answer: '存在 $\\xi\\in\\left[0,\\dfrac{1}{2}\\right]$ 使 $f(\\xi)=f\\left(\\xi+\\dfrac{1}{2}\\right)$。',
        keyMethod: '构造差函数并把端点值之和化为零，分零与非零两种情形用零点定理',
        commonError: '直接对 $f(x)$ 用介值定理，忽略了待证关系涉及两个不同点，必须构造辅助函数。',
        knowledgePoints: ['辅助函数构造法', '介值定理的常用推论'],
        source: '同济第七版·内容补强'
      }
    ]
  }
}
