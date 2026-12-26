import type { SectionEnhancementMap } from '../types'

export const tjCh5: SectionEnhancementMap = {
  'tj-5-1': {
    cards: [
      {
        id: 'tc-tj-5-1-x1',
        sectionId: 'tj-5-1',
        kind: 'theorem',
        title: '可积的必要条件与充分条件',
        brief: '可积必有界；连续、有界且只有有限个间断点、单调有界都是可积的充分条件。',
        body: [
          '必要条件：若 $f$ 在 $[a,b]$ 上可积，则 $f$ 在 $[a,b]$ 上有界。但有界只是必要条件，有界函数未必可积，例如在有理点取 $1$、无理点取 $0$ 的函数。',
          '充分条件：闭区间上连续的函数必可积；有界且只有有限个间断点的函数必可积；闭区间上单调有界的函数必可积。',
          '可积性不要求函数连续。改变函数在有限个点处的值，既不影响可积性，也不改变积分值。'
        ],
        tips: [
          '「有界」是可积的必要条件而非充分条件，不能反过来用。',
          '分段函数只要段数有限、每段连续，就仍然可积。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-5-1-x2',
        sectionId: 'tj-5-1',
        kind: 'method',
        title: '对称区间上的奇偶性简化',
        brief: '奇函数在对称区间上积分为零，偶函数等于半区间积分的两倍。',
        body: [
          '前提是积分区间关于原点对称（形如 $[-a,a]$），且 $f$ 在该区间上可积。作换元 $x=-t$ 可把负半轴上的积分转化为正半轴上的积分。',
          '若 $f$ 为奇函数，则 $\\int_{-a}^{a}f(x)\\,dx=0$；若 $f$ 为偶函数，则 $\\int_{-a}^{a}f(x)\\,dx=2\\int_0^a f(x)\\,dx$。',
          '被积函数是若干项之和时，可逐项判断奇偶；复合函数要先化简再判断，不能凭外观猜测。'
        ],
        formulas: [
          '\\int_{-a}^{a}f(x)\\,dx=\\begin{cases}0, & f\\text{ 为奇函数}\\\\ 2\\int_0^a f(x)\\,dx, & f\\text{ 为偶函数}\\end{cases}'
        ],
        tips: [
          '区间不对称时奇偶性结论不成立，不能直接套用。',
          '既非奇也非偶的函数不能拆成「一半为零」，必须正常计算。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-5-1-x3',
        sectionId: 'tj-5-1',
        kind: 'method',
        title: '用定积分定义求 $n$ 项和的极限',
        brief: '把和式凑成 $\\frac{1}{n}\\sum f\\left(\\frac{i}{n}\\right)$，其极限就是 $\\int_0^1 f(x)\\,dx$。',
        body: [
          '标准形式：$\\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{i=1}^{n}f\\left(\\frac{i}{n}\\right)=\\int_0^1 f(x)\\,dx$。一般区间 $[a,b]$ 上则写成 $\\frac{b-a}{n}\\sum f\\left(a+\\frac{i(b-a)}{n}\\right)$。',
          '变形要点：先提取公因子 $\\frac{1}{n}$，再把含 $i$ 的部分写成 $\\frac{i}{n}$ 的函数；有时需对和式先放缩，再用夹逼准则。',
          '只有能化为黎曼和的和式才能用此法；$n$ 项和不能化为 $\\frac{i}{n}$ 的函数时，应考虑夹逼或递推。'
        ],
        formulas: [
          '\\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{i=1}^{n}f\\left(\\frac{i}{n}\\right)=\\int_0^1 f(x)\\,dx'
        ],
        tips: [
          '必须把 $\\frac{1}{n}$ 与 $\\frac{i}{n}$ 配成一对，缺一不可。',
          '取左端点还是右端点作样本点不影响极限值，但和式必须配平。'
        ],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-5-1-x4',
        sectionId: 'tj-5-1',
        kind: 'theorem',
        title: '积分中值定理的改进与平均值',
        brief: '连续函数在区间上的积分等于某点的函数值乘区间长度，该函数值即平均值。',
        body: [
          '基本形式：若 $f$ 在 $[a,b]$ 上连续，则存在 $\\xi\\in[a,b]$ 使 $\\int_a^b f(x)\\,dx=f(\\xi)(b-a)$。',
          '改进：若 $f$ 在 $[a,b]$ 上连续且不恒为常数，则 $\\xi$ 可在开区间 $(a,b)$ 内取到。因为平均值严格介于最小值与最大值之间，由介值定理即可找到内部的 $\\xi$。',
          '数值 $\\bar f=\\frac{1}{b-a}\\int_a^b f(x)\\,dx$ 称为 $f$ 在 $[a,b]$ 上的平均值，几何上表示与曲边梯形等面积的矩形高度。'
        ],
        formulas: [
          '\\bar f=\\frac{1}{b-a}\\int_a^b f(x)\\,dx=f(\\xi)'
        ],
        tips: [
          '中值定理只保证存在性，不能求出 $\\xi$ 的具体位置。',
          '要得到开区间内的中值点，必须附加「不恒为常数」的条件。'
        ],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-5-1-x1',
        sectionId: 'tj-5-1',
        label: '例 3',
        problem: '求 $\\lim_{n\\to\\infty}\\dfrac{1}{n}\\left(\\sqrt{1+\\dfrac{1}{n}}+\\sqrt{1+\\dfrac{2}{n}}+\\cdots+\\sqrt{1+\\dfrac{n}{n}}\\right)$。',
        approach: [
          '把和式写成紧凑的求和符号，识别出 $\\frac{1}{n}$ 与 $\\frac{i}{n}$ 的配对。',
          '把 $\\frac{i}{n}$ 看作积分变量 $x$，则这是 $\\sqrt{1+x}$ 在 $[0,1]$ 上的黎曼和。',
          '用牛顿—莱布尼茨公式计算定积分。'
        ],
        solution: [
          '原式 $=\\lim_{n\\to\\infty}\\dfrac{1}{n}\\sum_{i=1}^{n}\\sqrt{1+\\dfrac{i}{n}}$。',
          '取 $f(x)=\\sqrt{1+x}$，则和式是 $f$ 在 $[0,1]$ 上取右端点的黎曼和。',
          '由于 $f$ 在 $[0,1]$ 上连续，黎曼和的极限等于定积分：原式 $=\\int_0^1\\sqrt{1+x}\\,dx$。',
          '求原函数：$\\int\\sqrt{1+x}\\,dx=\\dfrac{2}{3}(1+x)^{3/2}$。',
          '代入上下限：$\\left[\\dfrac{2}{3}(1+x)^{3/2}\\right]_0^1=\\dfrac{2}{3}(2\\sqrt2-1)$。'
        ],
        answer: '$\\dfrac{2}{3}(2\\sqrt2-1)$。',
        keyMethod: '黎曼和识别 + 定积分计算。',
        commonError: '把被积函数写成 $\\sqrt{x}$ 而漏掉常数 $1$；或忘记乘以区间长度 $1$ 之外的系数导致结果差一个因子。',
        knowledgePoints: ['用定积分定义求 $n$ 项和的极限'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-5-1-x2',
        sectionId: 'tj-5-1',
        label: '例 4',
        problem: '设 $f$ 在 $[0,1]$ 上连续，且 $\\int_0^1 f(x)\\,dx=0$。证明：存在 $\\xi\\in(0,1)$，使 $f(\\xi)=0$。',
        approach: [
          '先考虑 $f$ 恒为零的平凡情形。',
          '若 $f$ 在 $(0,1)$ 内变号，由介值定理直接得到零点。',
          '若 $f$ 在 $(0,1)$ 内恒正或恒负，则积分不可能为零，导出矛盾。'
        ],
        solution: [
          '若 $f$ 在 $[0,1]$ 上恒为零，则任取 $\\xi\\in(0,1)$ 均有 $f(\\xi)=0$。',
          '下面设 $f$ 不恒为零。若 $f$ 在 $(0,1)$ 内既有正值又有负值，由介值定理，必存在 $\\xi\\in(0,1)$ 使 $f(\\xi)=0$。',
          '若 $f$ 在 $(0,1)$ 内不取零且不变号，不妨设 $f(x)>0$（$x\\in(0,1)$）。',
          '由 $f$ 在闭区间 $[\\frac14,\\frac34]$ 上连续且恒正，其最小值 $m>0$，于是 $\\int_{1/4}^{3/4}f(x)\\,dx\\ge\\dfrac{m}{2}>0$。',
          '再由积分的保号性与区间可加性，$\\int_0^1 f(x)\\,dx\\ge\\int_{1/4}^{3/4}f(x)\\,dx>0$，与已知积分为零矛盾。',
          '$f$ 在 $(0,1)$ 内恒负时同理矛盾。故必存在 $\\xi\\in(0,1)$ 使 $f(\\xi)=0$。'
        ],
        answer: '存在 $\\xi\\in(0,1)$ 使 $f(\\xi)=0$。',
        keyMethod: '反证法 + 连续函数不变号 + 保号性估计积分。',
        commonError: '直接用积分中值定理只得到 $\\xi\\in[0,1]$，未排除端点；或忽略 $f$ 恒为零的平凡情形。',
        knowledgePoints: ['积分中值定理的改进与平均值'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-5-2': {
    cards: [
      {
        id: 'tc-tj-5-2-x1',
        sectionId: 'tj-5-2',
        kind: 'theorem',
        title: '变限积分的性质与求导法则',
        brief: '$f$ 连续时 $\\Phi(x)=\\int_a^x f$ 可导且 $\\Phi\'=f$；上下限都变时按复合函数求导。',
        body: [
          '若 $f$ 在 $[a,b]$ 上可积，则变上限积分 $\\Phi(x)=\\int_a^x f(t)\\,dt$ 在 $[a,b]$ 上连续；若 $f$ 连续，则 $\\Phi$ 可导且 $\\Phi\'(x)=f(x)$。',
          '一般求导公式：$\\dfrac{d}{dx}\\int_{\\psi(x)}^{\\varphi(x)}f(t)\\,dt=f(\\varphi(x))\\varphi\'(x)-f(\\psi(x))\\psi\'(x)$，下限为常数时第二项为零。',
          '被积函数中若同时含 $x$ 与 $t$，必须先通过换元或提取把 $x$ 移出被积函数，才能套用上述公式。'
        ],
        formulas: [
          '\\frac{d}{dx}\\int_a^x f(t)\\,dt=f(x),\\qquad \\frac{d}{dx}\\int_{\\psi(x)}^{\\varphi(x)}f(t)\\,dt=f(\\varphi)\\varphi\'-f(\\psi)\\psi\''
        ],
        tips: [
          '被积函数含 $x$ 时直接求导是典型错误，应先变形。',
          '变上限积分即使 $f$ 不连续也连续，但此时不一定可导。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-5-2-x2',
        sectionId: 'tj-5-2',
        kind: 'method',
        title: '含参变限积分的处理',
        brief: '把 $x$ 从被积函数中提出或换元，化为标准变限积分后再求导。',
        body: [
          '对 $\\int_0^x(x-t)f(t)\\,dt$，先拆成 $x\\int_0^x f(t)\\,dt-\\int_0^x tf(t)\\,dt$，再求导得 $\\int_0^x f(t)\\,dt$，中间两项恰好抵消。',
          '对 $\\int_0^x f(x-t)\\,dt$，令 $u=x-t$，化为 $\\int_0^x f(u)\\,du$，再求导得 $f(x)$。',
          '一般原则：通过换元把「$x$ 与 $t$ 混合」的被积函数变成「只含 $t$」的形式，这是所有含参变限积分问题的统一入口。'
        ],
        formulas: [
          '\\frac{d}{dx}\\int_0^x(x-t)f(t)\\,dt=\\int_0^x f(t)\\,dt'
        ],
        tips: [
          '拆分后求导时，$x$ 作为因子也要用乘积法则，不能只对积分求导。',
          '换元后上下限随之改变，不要沿用原来的限。'
        ],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-5-2-x3',
        sectionId: 'tj-5-2',
        kind: 'theorem',
        title: '牛顿—莱布尼茨公式的适用条件与失效',
        brief: '要求 $F$ 在整个 $[a,b]$ 上是 $f$ 的原函数；被积函数无界时公式失效。',
        body: [
          '若 $f$ 在 $[a,b]$ 上连续，$F$ 是 $f$ 在 $[a,b]$ 上的一个原函数，则 $\\int_a^b f(x)\\,dx=F(b)-F(a)$。关键是 $F\'=f$ 必须在整个闭区间上成立。',
          '反例：$\\int_{-1}^{1}\\frac{dx}{x^2}$。若误用 $F(x)=-\\frac1x$，会得到 $-2$；但 $F$ 在 $x=0$ 处无定义，不是整个区间上的原函数，该积分实际发散。',
          '分段函数的原函数要分段求出，并保证拼接后在分界点连续；否则不能直接代入公式。'
        ],
        formulas: [
          '\\int_a^b f(x)\\,dx=F(b)-F(a),\\qquad F\'(x)=f(x),\\ x\\in[a,b]'
        ],
        tips: [
          '使用前先检查被积函数在闭区间上是否连续、有界。',
          '原函数在区间内有间断点时，公式失效，应按反常积分处理。'
        ],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-5-2-x4',
        sectionId: 'tj-5-2',
        kind: 'method',
        title: '分段函数与绝对值函数的定积分',
        brief: '按零点或分段点拆开积分区间，逐段去绝对值、逐段用公式。',
        body: [
          '含绝对值时先解 $g(x)=0$，以这些点为界把区间分成若干段，在每段上确定 $g$ 的符号并去掉绝对值。',
          '分段函数则在分段点处拆分，分别求各段原函数再相加；若原函数在分界点不连续，要重新拼接。',
          '含 $\\max$、$\\min$ 的被积函数先比较大小确定表达式，同样按交点拆分。'
        ],
        formulas: [
          '\\int_0^2|x-1|\\,dx=\\int_0^1(1-x)\\,dx+\\int_1^2(x-1)\\,dx=1'
        ],
        tips: [
          '拆分点必须落在积分区间内，区间外的零点不影响拆分。',
          '逐段积分后不要漏掉任何一段，可用图形面积粗略校验。'
        ],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-5-2-x1',
        sectionId: 'tj-5-2',
        label: '例 3',
        problem: '设 $F(x)=\\int_0^x(x-t)\\sin t\\,dt$，求 $F\'(x)$。',
        approach: [
          '被积函数含 $x$，先把 $x$ 提到积分号外。',
          '拆成两项后分别求导，注意乘积法则。',
          '利用变上限积分求导公式化简。'
        ],
        solution: [
          '展开被积函数：$F(x)=x\\int_0^x\\sin t\\,dt-\\int_0^x t\\sin t\\,dt$。',
          '对第一项用乘积法则：$\\dfrac{d}{dx}\\left[x\\int_0^x\\sin t\\,dt\\right]=\\int_0^x\\sin t\\,dt+x\\sin x$。',
          '对第二项用变上限积分求导：$\\dfrac{d}{dx}\\int_0^x t\\sin t\\,dt=x\\sin x$。',
          '两式相减：$F\'(x)=\\int_0^x\\sin t\\,dt+x\\sin x-x\\sin x$。',
          '故 $F\'(x)=\\int_0^x\\sin t\\,dt=1-\\cos x$。'
        ],
        answer: '$F\'(x)=1-\\cos x$。',
        keyMethod: '拆项提取 $x$ + 乘积法则 + 变上限积分求导。',
        commonError: '直接把被积函数中的 $x$ 当作常数求导，得到 $\\int_0^x\\sin t\\,dt$ 的系数错误；或漏掉乘积法则中的 $x\\sin x$ 项。',
        knowledgePoints: ['含参变限积分的处理', '变限积分的性质与求导法则'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-5-2-x2',
        sectionId: 'tj-5-2',
        label: '例 4',
        problem: '设 $f$ 在 $[0,1]$ 上连续，证明：$\\int_0^1\\left(\\int_0^x f(t)\\,dt\\right)dx=\\int_0^1(1-t)f(t)\\,dt$。',
        approach: [
          '令 $F(x)=\\int_0^x f(t)\\,dt$，则左边是 $F$ 在 $[0,1]$ 上的积分。',
          '对 $\\int_0^1 F(x)\\,dx$ 用分部积分，取 $u=F$、$dv=dx$。',
          '利用 $F\'(x)=f(x)$ 与 $F(1)$ 的表达式化简。'
        ],
        solution: [
          '令 $F(x)=\\int_0^x f(t)\\,dt$，由变上限积分求导得 $F\'(x)=f(x)$，且 $F(0)=0$。',
          '左边 $=\\int_0^1 F(x)\\,dx$，取 $u=F(x)$、$dv=dx$，则 $du=f(x)\\,dx$、$v=x$。',
          '由分部积分公式：$\\int_0^1 F(x)\\,dx=\\bigl[xF(x)\\bigr]_0^1-\\int_0^1 xf(x)\\,dx$。',
          '边界项：$\\bigl[xF(x)\\bigr]_0^1=F(1)-0=\\int_0^1 f(t)\\,dt$。',
          '代入得左边 $=\\int_0^1 f(t)\\,dt-\\int_0^1 tf(t)\\,dt=\\int_0^1(1-t)f(t)\\,dt$，结论成立。'
        ],
        answer: '等式成立。',
        keyMethod: '变上限积分 + 分部积分，把二重积分化为单积分。',
        commonError: '分部积分时把 $u$ 与 $dv$ 选反；或边界项 $xF(x)$ 在 $x=0$ 处忘记代入。',
        knowledgePoints: ['变限积分的性质与求导法则', '含参变限积分的处理'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-5-3': {
    cards: [
      {
        id: 'tc-tj-5-3-x1',
        sectionId: 'tj-5-3',
        kind: 'theorem',
        title: '换元法的适用条件与换限规范',
        brief: '$x=\\psi(t)$ 单值、连续可导且端点对应，换元必换限，算完不必回代。',
        body: [
          '条件：$f$ 在 $[a,b]$ 上连续，$x=\\psi(t)$ 在 $[\\alpha,\\beta]$ 上单值、有连续导数，且 $\\psi(\\alpha)=a$、$\\psi(\\beta)=b$，值域不超出 $[a,b]$。',
          '满足条件时 $\\int_a^b f(x)\\,dx=\\int_\\alpha^\\beta f(\\psi(t))\\psi\'(t)\\,dt$。换元同时换限，得到的就是数值，不需要回代原变量。',
          '常用代换：含 $\\sqrt{a^2-x^2}$ 取 $x=a\\sin t$；含 $\\sqrt{x^2+a^2}$ 取 $x=a\\tan t$；分母为二次式先配方。若 $\\psi$ 不单调，应分段使用或改用其他方法。'
        ],
        formulas: [
          '\\int_a^b f(x)\\,dx=\\int_\\alpha^\\beta f(\\psi(t))\\psi\'(t)\\,dt'
        ],
        tips: [
          '忘记更换上下限是最常见的错误，换限后不能再代回 $x$。',
          '$\\psi$ 的值域必须落在 $[a,b]$ 内，否则被积函数可能无定义。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-5-3-x2',
        sectionId: 'tj-5-3',
        kind: 'formula',
        title: '区间再现公式与周期函数积分',
        brief: '$\\int_0^a f(x)\\,dx=\\int_0^a f(a-x)\\,dx$；周期函数在任意一个周期长的区间上积分相等。',
        body: [
          '区间再现公式：作代换 $x=a-t$ 得 $\\int_0^a f(x)\\,dx=\\int_0^a f(a-x)\\,dx$。它把被积函数中的 $x$ 换成 $a-x$，常用于消去因子 $x$。',
          '周期函数：若 $f$ 以 $T$ 为周期且在 $[0,T]$ 上可积，则 $\\int_a^{a+T}f(x)\\,dx=\\int_0^T f(x)\\,dx$，与起点 $a$ 无关。',
          '两者结合可得 $\\int_0^\\pi xf(\\sin x)\\,dx=\\frac{\\pi}{2}\\int_0^\\pi f(\\sin x)\\,dx$，这是处理含 $x$ 的三角积分的基本套路。'
        ],
        formulas: [
          '\\int_0^a f(x)\\,dx=\\int_0^a f(a-x)\\,dx,\\qquad \\int_a^{a+T}f(x)\\,dx=\\int_0^T f(x)\\,dx'
        ],
        tips: [
          '区间再现要求区间端点恰好是 $0$ 与 $a$，其他区间要先平移。',
          '周期性公式中的 $T$ 必须是函数的周期，不能任意取长度。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-5-3-x3',
        sectionId: 'tj-5-3',
        kind: 'method',
        title: '对称性与区间再现的配合',
        brief: '对 $\\int_0^\\pi xf(\\sin x)dx$ 用 $x\\to\\pi-x$ 再现一次，两式相加消去因子 $x$。',
        body: [
          '设 $I=\\int_0^\\pi xf(\\sin x)\\,dx$。由区间再现公式，$I=\\int_0^\\pi(\\pi-x)f(\\sin(\\pi-x))\\,dx=\\int_0^\\pi(\\pi-x)f(\\sin x)\\,dx$。',
          '两式相加：$2I=\\pi\\int_0^\\pi f(\\sin x)\\,dx$，于是 $I=\\frac{\\pi}{2}\\int_0^\\pi f(\\sin x)\\,dx$，因子 $x$ 被完全消去。',
          '同理 $\\int_0^{\\pi/2}f(\\sin x)\\,dx=\\int_0^{\\pi/2}f(\\cos x)\\,dx$，可用来把正弦型化为余弦型或反之。'
        ],
        formulas: [
          '\\int_0^\\pi xf(\\sin x)\\,dx=\\frac{\\pi}{2}\\int_0^\\pi f(\\sin x)\\,dx'
        ],
        tips: [
          '只对 $f(\\sin x)$、$f(\\cos x)$ 这类在 $x\\to\\pi-x$ 下不变的函数有效。',
          '相加后若 $x$ 没有完全消去，说明代换或区间选错了。'
        ],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-5-3-x4',
        sectionId: 'tj-5-3',
        kind: 'method',
        title: '分部积分的递推与消去技巧',
        brief: '对 $\\int\\sin^n x\\,dx$ 建立递推；对 $\\int e^x\\sin x\\,dx$ 分部两次回到自身再解方程。',
        body: [
          '递推型：$I_n=\\int_0^{\\pi/2}\\sin^n x\\,dx$ 分部一次得 $I_n=\\frac{n-1}{n}I_{n-2}$，配合 $I_0=\\frac{\\pi}{2}$、$I_1=1$ 可算任意 $n$。',
          '重现型：$\\int e^x\\sin x\\,dx$ 分部两次后右边重新出现原积分，移项解出即可；定积分情形边界项直接代入上下限。',
          '选择 $u$ 的原则仍是「反对幂指三」，但重现型要保证两次分部中 $u$ 的类型一致，否则会越算越乱。'
        ],
        formulas: [
          'I_n=\\int_0^{\\pi/2}\\sin^n x\\,dx=\\frac{n-1}{n}I_{n-2}'
        ],
        tips: [
          '递推公式必须写清初值 $I_0$、$I_1$，否则无法定值。',
          '重现型移项时注意系数，别把 $2I$ 写成 $I$。'
        ],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-5-3-x1',
        sectionId: 'tj-5-3',
        label: '例 3',
        problem: '计算 $\\int_0^{\\pi/2}e^x\\sin x\\,dx$。',
        approach: [
          '取 $u=\\sin x$、$dv=e^x dx$ 作第一次分部。',
          '对剩下的 $\\int e^x\\cos x\\,dx$ 再分部一次，使原积分重新出现。',
          '移项解出原积分，并代入上下限。'
        ],
        solution: [
          '记 $I=\\int_0^{\\pi/2}e^x\\sin x\\,dx$。第一次分部取 $u=\\sin x$、$dv=e^x dx$，得 $I=\\bigl[e^x\\sin x\\bigr]_0^{\\pi/2}-\\int_0^{\\pi/2}e^x\\cos x\\,dx$。',
          '边界项 $\\bigl[e^x\\sin x\\bigr]_0^{\\pi/2}=e^{\\pi/2}\\cdot1-1\\cdot0=e^{\\pi/2}$。',
          '第二次分部取 $u=\\cos x$、$dv=e^x dx$：$\\int_0^{\\pi/2}e^x\\cos x\\,dx=\\bigl[e^x\\cos x\\bigr]_0^{\\pi/2}+\\int_0^{\\pi/2}e^x\\sin x\\,dx$。',
          '计算边界项：$\\bigl[e^x\\cos x\\bigr]_0^{\\pi/2}=0-1=-1$，故 $\\int_0^{\\pi/2}e^x\\cos x\\,dx=-1+I$。',
          '代回得 $I=e^{\\pi/2}-(-1+I)=e^{\\pi/2}+1-I$，移项得 $2I=e^{\\pi/2}+1$。',
          '所以 $I=\\dfrac{e^{\\pi/2}+1}{2}$。'
        ],
        answer: '$\\dfrac{e^{\\pi/2}+1}{2}$。',
        keyMethod: '两次分部积分使原积分重现，移项求解。',
        commonError: '第二次分部时把 $u$ 换成 $e^x$，导致原积分无法重现；或边界项 $\\cos\\frac{\\pi}{2}=0$ 代入错误。',
        knowledgePoints: ['分部积分的递推与消去技巧'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-5-3-x2',
        sectionId: 'tj-5-3',
        label: '例 4',
        problem: '证明区间再现公式 $\\int_0^a f(x)\\,dx=\\int_0^a f(a-x)\\,dx$，并用它计算 $I=\\int_0^\\pi\\dfrac{x\\sin x}{1+\\cos^2x}\\,dx$。',
        approach: [
          '用代换 $x=a-t$ 证明区间再现公式，注意同时更换上下限。',
          '把公式用于 $I$，得到 $I=\\int_0^\\pi\\frac{(\\pi-x)\\sin x}{1+\\cos^2x}dx$。',
          '两式相加消去 $x$，再对剩下的积分作 $u=\\cos x$ 换元。'
        ],
        solution: [
          '令 $x=a-t$，则 $dx=-dt$，$x=0$ 对应 $t=a$，$x=a$ 对应 $t=0$。',
          '于是 $\\int_0^a f(x)\\,dx=\\int_a^0 f(a-t)(-dt)=\\int_0^a f(a-t)\\,dt$，即区间再现公式成立。',
          '对 $I$ 用该公式：$I=\\int_0^\\pi\\dfrac{(\\pi-x)\\sin(\\pi-x)}{1+\\cos^2(\\pi-x)}\\,dx=\\int_0^\\pi\\dfrac{(\\pi-x)\\sin x}{1+\\cos^2x}\\,dx$。',
          '两式相加：$2I=\\pi\\int_0^\\pi\\dfrac{\\sin x}{1+\\cos^2x}\\,dx$。',
          '令 $u=\\cos x$，则 $du=-\\sin x\\,dx$，$x=0$ 时 $u=1$，$x=\\pi$ 时 $u=-1$，故 $\\int_0^\\pi\\dfrac{\\sin x}{1+\\cos^2x}dx=\\int_{-1}^{1}\\dfrac{du}{1+u^2}=\\bigl[\\arctan u\\bigr]_{-1}^{1}=\\dfrac{\\pi}{2}$。',
          '因此 $2I=\\dfrac{\\pi^2}{2}$，$I=\\dfrac{\\pi^2}{4}$。'
        ],
        answer: '$I=\\dfrac{\\pi^2}{4}$。',
        keyMethod: '区间再现 + 两式相加消去 $x$ + 换元 $u=\\cos x$。',
        commonError: '把 $\\sin(\\pi-x)$ 误写成 $-\\sin x$；或换元 $u=\\cos x$ 后忘记上下限由 $1$ 到 $-1$，导致符号出错。',
        knowledgePoints: ['对称性与区间再现的配合', '区间再现公式与周期函数积分'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-5-4': {
    cards: [
      {
        id: 'tc-tj-5-4-x1',
        sectionId: 'tj-5-4',
        kind: 'definition',
        title: '瑕点识别与混合型反常积分的拆分',
        brief: '区间内有多个瑕点或既有无穷限又有瑕点时，必须拆成若干反常积分，全部收敛才收敛。',
        body: [
          '瑕点是被积函数趋于无穷的点，常见于分母零点、对数在零处、根式在端点处。先找出区间内全部瑕点，再决定拆分方式。',
          '每个子积分只能含一个奇点：$\\int_a^b f=\\int_a^c f+\\int_c^b f$，当且仅当右边两个积分都收敛时左边才收敛，任一发散则整体发散。',
          '既有无穷限又有瑕点的积分（混合型）必须先拆开再分别取极限；拆分点可任意选取，但每个子积分要独立判断。'
        ],
        formulas: [
          '\\int_a^b f(x)\\,dx=\\int_a^c f(x)\\,dx+\\int_c^b f(x)\\,dx\\quad(\\text{两者都收敛才收敛})'
        ],
        tips: [
          '不能跨过瑕点直接使用牛顿—莱布尼茨公式，否则会得到错误数值。',
          '拆分后两个积分一正一负并不表示可以「相消」，必须各自收敛。'
        ],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-5-4-x2',
        sectionId: 'tj-5-4',
        kind: 'formula',
        title: '$p$-积分的敛散性结论',
        brief: '$\\int_1^{+\\infty}\\frac{dx}{x^p}$ 在 $p>1$ 收敛；$\\int_0^1\\frac{dx}{x^p}$ 在 $p<1$ 收敛。',
        body: [
          '无穷限情形：$\\int_1^{+\\infty}\\frac{dx}{x^p}$ 当 $p>1$ 时收敛，值为 $\\frac{1}{p-1}$；当 $p\\le1$ 时发散。',
          '瑕积分情形（瑕点在 $0$）：$\\int_0^1\\frac{dx}{x^p}$ 当 $p<1$ 时收敛，值为 $\\frac{1}{1-p}$；当 $p\\ge1$ 时发散。',
          '记忆要点：无穷远处要求衰减得快（$p>1$），瑕点附近要求发散得慢（$p<1$），两个条件方向相反，不能混淆。'
        ],
        formulas: [
          '\\int_1^{+\\infty}\\frac{dx}{x^p}=\\frac{1}{p-1}\\ (p>1),\\qquad \\int_0^1\\frac{dx}{x^p}=\\frac{1}{1-p}\\ (p<1)'
        ],
        tips: [
          '两类积分的 $p$ 条件方向相反，考试中极易写反。',
          '积分下限不是 $1$ 或 $0$ 时，结论仍成立，但收敛值要重新计算。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-5-4-x3',
        sectionId: 'tj-5-4',
        kind: 'theorem',
        title: '反常积分的分部积分与换元',
        brief: '收敛前提下公式形式不变，但边界项要取极限，且必须保证各部分收敛。',
        body: [
          '分部积分：$\\int_a^{+\\infty}u\\,dv=\\bigl[uv\\bigr]_a^{+\\infty}-\\int_a^{+\\infty}v\\,du$，其中 $\\bigl[uv\\bigr]_a^{+\\infty}=\\lim_{b\\to+\\infty}u(b)v(b)-u(a)v(a)$，该极限必须存在。',
          '换元积分：作单调可导变换后，无穷限或瑕点随之改变，仍按反常积分定义处理；换元前后要同步更换限。',
          '只有当等式右端各积分都收敛时，分部积分公式才成立；对发散的积分套用公式会得到无意义的等式。'
        ],
        formulas: [
          '\\int_a^{+\\infty}u\\,dv=\\bigl[uv\\bigr]_a^{+\\infty}-\\int_a^{+\\infty}v\\,du'
        ],
        tips: [
          '边界项的极限可能不存在，此时分部积分公式不可用。',
          '换元后若出现新的瑕点，要再次拆分判断。'
        ],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-5-4-x4',
        sectionId: 'tj-5-4',
        kind: 'method',
        title: '反常积分的计算步骤',
        brief: '先找奇点定类型，再求原函数取极限，最后明确写出收敛或发散。',
        body: [
          '步骤：找出全部奇点（无穷限与瑕点）→ 按奇点拆分 → 对每个子积分求原函数 → 取相应极限 → 判断收敛并求值。',
          '常见错误：忽略瑕点直接用牛顿—莱布尼茨公式；把发散积分算出一个有限数；只写数值而不说明收敛性。',
          '书写答案时要写成「收敛于 $A$」或「发散」。若拆分后有子积分发散，整体即发散，无需再算其他部分。'
        ],
        tips: [
          '先判敛再计算，能避免大量无意义的积分运算。',
          '极限过程的写法要规范，例如 $\\lim_{b\\to+\\infty}$ 或 $\\lim_{\\varepsilon\\to0^+}$，不能直接代端点。'
        ],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-5-4-x1',
        sectionId: 'tj-5-4',
        label: '例 2',
        problem: '计算反常积分 $\\int_0^{+\\infty}\\dfrac{dx}{x^2+2x+2}$。',
        approach: [
          '先确认被积函数在 $[0,+\\infty)$ 上连续且有界，只含无穷限奇点。',
          '分母配方为 $(x+1)^2+1$，用反正切求原函数。',
          '按定义取上限趋于无穷的极限。'
        ],
        solution: [
          '被积函数在 $[0,+\\infty)$ 上连续，只有无穷限奇点，按定义 $\\int_0^{+\\infty}\\dfrac{dx}{x^2+2x+2}=\\lim_{b\\to+\\infty}\\int_0^b\\dfrac{dx}{(x+1)^2+1}$。',
          '求原函数：$\\int\\dfrac{dx}{(x+1)^2+1}=\\arctan(x+1)$。',
          '代入上下限：$\\int_0^b\\dfrac{dx}{(x+1)^2+1}=\\arctan(b+1)-\\arctan1$。',
          '取极限：$\\lim_{b\\to+\\infty}\\arctan(b+1)=\\dfrac{\\pi}{2}$，而 $\\arctan1=\\dfrac{\\pi}{4}$。',
          '故原积分 $=\\dfrac{\\pi}{2}-\\dfrac{\\pi}{4}=\\dfrac{\\pi}{4}$。'
        ],
        answer: '收敛，值为 $\\dfrac{\\pi}{4}$。',
        keyMethod: '配方 + 反正切原函数 + 取极限。',
        commonError: '配方时把常数项写成 $1$ 以外的数；或直接把上限代入 $\\arctan(+\\infty)$ 而不写极限过程。',
        knowledgePoints: ['反常积分的计算步骤'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-5-4-x2',
        sectionId: 'tj-5-4',
        label: '例 3',
        problem: '判断反常积分 $\\int_0^{+\\infty}\\dfrac{dx}{\\sqrt{x}(1+x)}$ 的敛散性，若收敛求其值。',
        approach: [
          '先识别奇点：$x\\to0^+$ 时被积函数趋于无穷，同时上限为无穷，属于混合型。',
          '在 $x=1$ 处拆成两个积分，分别判断。',
          '作代换 $t=\\sqrt x$，把两个积分统一化为反正切型。'
        ],
        solution: [
          '被积函数在 $x=0$ 附近无界，且积分上限为 $+\\infty$，故拆为 $\\int_0^1+\\int_1^{+\\infty}$。',
          '令 $t=\\sqrt x$，则 $x=t^2$，$dx=2t\\,dt$，且 $\\dfrac{dx}{\\sqrt x(1+x)}=\\dfrac{2t\\,dt}{t(1+t^2)}=\\dfrac{2\\,dt}{1+t^2}$。',
          '当 $x:0\\to1$ 时 $t:0\\to1$，故 $\\int_0^1\\dfrac{dx}{\\sqrt x(1+x)}=\\int_0^1\\dfrac{2\\,dt}{1+t^2}=\\bigl[2\\arctan t\\bigr]_0^1=\\dfrac{\\pi}{2}$。',
          '当 $x:1\\to+\\infty$ 时 $t:1\\to+\\infty$，故 $\\int_1^{+\\infty}\\dfrac{dx}{\\sqrt x(1+x)}=\\lim_{b\\to+\\infty}\\bigl[2\\arctan t\\bigr]_1^b=\\pi-\\dfrac{\\pi}{2}=\\dfrac{\\pi}{2}$。',
          '两个子积分都收敛，故原积分收敛。',
          '总值为 $\\dfrac{\\pi}{2}+\\dfrac{\\pi}{2}=\\pi$。'
        ],
        answer: '收敛，值为 $\\pi$。',
        keyMethod: '混合型先拆分，再用 $t=\\sqrt x$ 化为标准反正切积分。',
        commonError: '不拆分直接换元，把瑕点和无穷限混在一起处理；或换元后漏乘 $dx=2t\\,dt$ 中的因子。',
        knowledgePoints: ['瑕点识别与混合型反常积分的拆分', '反常积分的计算步骤'],
        source: '同济第七版·内容补强'
      }
    ]
  },
  'tj-5-5': {
    cards: [
      {
        id: 'tc-tj-5-5-x1',
        sectionId: 'tj-5-5',
        kind: 'theorem',
        title: '无穷限积分的极限审敛法',
        brief: '$\\lim x^pf(x)=l$：$p>1$ 且 $l$ 有限时收敛；$p\\le1$ 且 $l>0$ 或 $\\infty$ 时发散。',
        body: [
          '设 $f$ 在 $[a,+\\infty)$ 上非负且可积，若 $\\lim_{x\\to+\\infty}x^pf(x)=l$ 存在（有限或 $+\\infty$），则以 $\\int_1^{+\\infty}\\frac{dx}{x^p}$ 为比较基准。',
          '当 $p>1$ 且 $l$ 为有限值时积分收敛；当 $p\\le1$ 且 $l>0$（含 $l=+\\infty$）时积分发散。',
          '若 $l=0$，必须配合 $p>1$ 才能判定收敛；若极限不存在，本法失效，应改用比较审敛法或分段估计。'
        ],
        formulas: [
          '\\lim_{x\\to+\\infty}x^p f(x)=l'
        ],
        tips: [
          '$f$ 必须最终非负，变号函数不能直接套用。',
          '$p$ 要结合极限值选取：$l=0$ 时只有 $p>1$ 一侧可用。'
        ],
        tags: ['core'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-5-5-x2',
        sectionId: 'tj-5-5',
        kind: 'theorem',
        title: '瑕积分的审敛法',
        brief: '以 $\\frac{1}{(x-a)^p}$ 为基准：极限审敛时 $p<1$ 收敛，$p\\ge1$ 发散。',
        body: [
          '设 $a$ 为瑕点，$f$ 在 $(a,b]$ 上非负。若 $\\lim_{x\\to a^+}(x-a)^pf(x)=l$，则当 $p<1$ 且 $l$ 有限时积分收敛；当 $p\\ge1$ 且 $l>0$（含 $+\\infty$）时积分发散。',
          '比较审敛法：若 $0\\le f\\le g$，则 $\\int g$ 收敛推出 $\\int f$ 收敛，$\\int f$ 发散推出 $\\int g$ 发散。',
          '瑕点在右端点 $b$ 时，应改用因子 $(b-x)^p$；瑕点在区间内部时，先在瑕点处拆分再用本结论。'
        ],
        formulas: [
          '\\lim_{x\\to a^+}(x-a)^p f(x)=l'
        ],
        tips: [
          '瑕积分与无穷限积分的 $p$ 条件方向相反，切勿混用。',
          '瑕点在区间内部时必须拆分，不能直接对一个端点套公式。'
        ],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-5-5-x3',
        sectionId: 'tj-5-5',
        kind: 'theorem',
        title: '绝对收敛与条件收敛',
        brief: '$\\int|f|$ 收敛则 $\\int f$ 收敛；反之不成立，$\\int_1^{+\\infty}\\frac{\\sin x}{x}dx$ 是条件收敛的典型。',
        body: [
          '绝对收敛：若 $\\int_a^{+\\infty}|f(x)|\\,dx$ 收敛，则 $\\int_a^{+\\infty}f(x)\\,dx$ 也收敛，且 $\\left|\\int f\\right|\\le\\int|f|$。',
          '条件收敛：$\\int f$ 收敛但 $\\int|f|$ 发散。典型例子是 $\\int_1^{+\\infty}\\frac{\\sin x}{x}\\,dx$，它可由分部积分证明收敛，而绝对值积分发散。',
          '判断顺序：先看 $\\int|f|$ 是否收敛（可用比较法），若收敛则绝对收敛；若发散，还需另证原积分收敛才能断言条件收敛。'
        ],
        tips: [
          '收敛不能推出绝对收敛，两者是不同强度的概念。',
          '变号函数的审敛不能直接使用只适用于非负函数的极限审敛法。'
        ],
        tags: ['difficult'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'tc-tj-5-5-x4',
        sectionId: 'tj-5-5',
        kind: 'formula',
        title: '$\\Gamma$ 函数的性质与常用值',
        brief: '$\\Gamma(s+1)=s\\Gamma(s)$，$\\Gamma(n+1)=n!$，$\\Gamma\\left(\\frac12\\right)=\\sqrt\\pi$。',
        body: [
          '定义：$\\Gamma(s)=\\int_0^{+\\infty}x^{s-1}e^{-x}\\,dx$（$s>0$），该反常积分对一切 $s>0$ 收敛。',
          '递推性质：分部积分得 $\\Gamma(s+1)=s\\Gamma(s)$；结合 $\\Gamma(1)=1$ 得 $\\Gamma(n+1)=n!$，把阶乘推广到实数。',
          '常用值 $\\Gamma\\left(\\frac12\\right)=\\sqrt\\pi$。作代换 $x=t^2$ 可得 $\\int_0^{+\\infty}e^{-t^2}\\,dt=\\frac{\\sqrt\\pi}{2}$。'
        ],
        formulas: [
          '\\Gamma(s)=\\int_0^{+\\infty}x^{s-1}e^{-x}\\,dx,\\qquad \\Gamma(s+1)=s\\Gamma(s)',
          '\\Gamma(n+1)=n!,\\qquad \\Gamma\\left(\\frac12\\right)=\\sqrt\\pi'
        ],
        tips: [
          '定义中指数是 $s-1$ 而不是 $s$，代入时最容易错位。',
          '$\\Gamma\\left(\\frac12\\right)=\\sqrt\\pi$ 不是 $\\frac12$，也不能用阶乘公式直接算。'
        ],
        source: '同济第七版·内容补强'
      }
    ],
    examples: [
      {
        id: 'te-tj-5-5-x1',
        sectionId: 'tj-5-5',
        label: '例 2',
        problem: '判断反常积分 $\\int_1^{+\\infty}\\dfrac{x+1}{x^3+2}\\,dx$ 的敛散性。',
        approach: [
          '先确认被积函数在 $[1,+\\infty)$ 上非负且连续。',
          '用极限审敛法，把 $f$ 与 $\\frac{1}{x^p}$ 比较，取 $p=2$。',
          '计算 $x^2f(x)$ 的极限，按结论判断。'
        ],
        solution: [
          '当 $x\\ge1$ 时 $f(x)=\\dfrac{x+1}{x^3+2}>0$，满足非负条件。',
          '取 $p=2$，计算 $x^2f(x)=\\dfrac{x^2(x+1)}{x^3+2}=\\dfrac{x^3+x^2}{x^3+2}$。',
          '分子分母同除以 $x^3$：$\\lim_{x\\to+\\infty}\\dfrac{1+\\frac1x}{1+\\frac{2}{x^3}}=1$。',
          '因为 $p=2>1$ 且极限 $l=1$ 为有限正数，由极限审敛法，原积分收敛。'
        ],
        answer: '收敛。',
        keyMethod: '极限审敛法：取 $p=2$ 与 $\\frac{1}{x^2}$ 比较。',
        commonError: '取 $p=1$ 得到极限 $\\infty$，误判为发散；或忘记验证被积函数非负。',
        knowledgePoints: ['无穷限积分的极限审敛法'],
        source: '同济第七版·内容补强'
      },
      {
        id: 'te-tj-5-5-x2',
        sectionId: 'tj-5-5',
        label: '例 3',
        problem: '利用 $\\Gamma$ 函数证明 $\\int_0^{+\\infty}e^{-x^2}\\,dx=\\dfrac{\\sqrt\\pi}{2}$，并求 $\\int_0^{+\\infty}x^2e^{-x^2}\\,dx$。',
        approach: [
          '把 $\\Gamma\\left(\\frac12\\right)$ 的定义式作代换 $x=t^2$，化为 $e^{-t^2}$ 的积分。',
          '第二个积分同样作 $x^2=t$ 的代换，化为 $\\Gamma$ 函数的标准形式。',
          '用递推公式 $\\Gamma(s+1)=s\\Gamma(s)$ 计算。'
        ],
        solution: [
          '由定义 $\\Gamma\\left(\\dfrac12\\right)=\\int_0^{+\\infty}x^{-1/2}e^{-x}\\,dx$。',
          '令 $x=t^2$，则 $dx=2t\\,dt$，$x^{-1/2}=\\dfrac1t$，故 $\\Gamma\\left(\\dfrac12\\right)=2\\int_0^{+\\infty}e^{-t^2}\\,dt$。',
          '所以 $\\int_0^{+\\infty}e^{-t^2}\\,dt=\\dfrac12\\Gamma\\left(\\dfrac12\\right)=\\dfrac{\\sqrt\\pi}{2}$。',
          '对第二个积分令 $x^2=t$，则 $x=\\sqrt t$，$dx=\\dfrac{dt}{2\\sqrt t}$，$x^2e^{-x^2}dx=\\dfrac12t^{1/2}e^{-t}\\,dt$。',
          '于是 $\\int_0^{+\\infty}x^2e^{-x^2}\\,dx=\\dfrac12\\int_0^{+\\infty}t^{1/2}e^{-t}\\,dt=\\dfrac12\\Gamma\\left(\\dfrac32\\right)$。',
          '由递推公式 $\\Gamma\\left(\\dfrac32\\right)=\\dfrac12\\Gamma\\left(\\dfrac12\\right)=\\dfrac{\\sqrt\\pi}{2}$，故原积分 $=\\dfrac{\\sqrt\\pi}{4}$。'
        ],
        answer: '$\\int_0^{+\\infty}e^{-x^2}dx=\\dfrac{\\sqrt\\pi}{2}$，$\\int_0^{+\\infty}x^2e^{-x^2}dx=\\dfrac{\\sqrt\\pi}{4}$。',
        keyMethod: '换元化为 $\\Gamma$ 函数 + 递推公式。',
        commonError: '把 $\\Gamma\\left(\\frac32\\right)$ 直接当成 $\\frac32$；或换元时漏掉 $dx=\\frac{dt}{2\\sqrt t}$ 中的系数。',
        knowledgePoints: ['$\\Gamma$ 函数的性质与常用值'],
        source: '同济第七版·内容补强'
      }
    ]
  }
}
