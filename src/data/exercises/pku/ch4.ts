import type { Exercise } from '../types'

const s41: Exercise[] = [
  { id: 'q-pk-4-1-b1', sectionId: 'pk-4-1', difficulty: 'basic', kind: 'choice', stem: '罗尔定理的结论：存在 $\\xi\\in(a,b)$ 使', options: ['$f(\\xi)=1$', '$f(\\xi)=0$', '$f\'(\\xi)=0$', '$f\'(\\xi)=1$'], answer: 'C', analysis: ['罗尔定理：$f$ 在 $[a,b]$ 连续、$(a,b)$ 可导且 $f(a)=f(b)$，则存在 $\\xi$ 使 $f\'(\\xi)=0$。'], source: '课程例题改编' },
  { id: 'q-pk-4-1-b2', sectionId: 'pk-4-1', difficulty: 'basic', kind: 'choice', stem: '拉格朗日中值定理：$f(b)-f(a)=$', options: ['$b-a$', '$f(\\xi)(b-a)$', '$f\'(\\xi)$', '$f\'(\\xi)(b-a)$'], answer: 'D', analysis: ['存在 $\\xi\\in(a,b)$ 使 $f(b)-f(a)=f\'(\\xi)(b-a)$。'], source: '课程例题改编' },
  { id: 'q-pk-4-1-i1', sectionId: 'pk-4-1', difficulty: 'intermediate', kind: 'choice', stem: '罗尔定理是____的特例', options: ['泰勒公式', '拉格朗日中值定理', '牛顿-莱布尼茨公式', '介值定理'], answer: 'B', analysis: ['拉格朗日定理中令 $f(a)=f(b)$ 即得罗尔定理。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-1-i2', sectionId: 'pk-4-1', difficulty: 'intermediate', kind: 'choice', stem: '柯西中值定理涉及____个函数', options: ['$4$', '$1$', '$3$', '$2$'], answer: 'D', analysis: ['柯西定理对 $f,g$ 两个函数：$\\dfrac{f(b)-f(a)}{g(b)-g(a)}=\\dfrac{f\'(\\xi)}{g\'(\\xi)}$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-1-i3', sectionId: 'pk-4-1', difficulty: 'intermediate', kind: 'choice', stem: '拉格朗日中值定理的条件是', options: ['闭区间可导', '闭区间连续、开区间可导', '开区间连续', '任意'], answer: 'B', analysis: ['须在 $[a,b]$ 连续、$(a,b)$ 可导。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-1-i4', sectionId: 'pk-4-1', difficulty: 'intermediate', kind: 'blank', stem: '$f(x)=x^2$ 在 $[0,2]$ 上用拉格朗日中值定理，$f\'(\\xi)=$____', answer: '2', answerLatex: '2', analysis: ['$f\'(\\xi)=\\dfrac{f(2)-f(0)}{2-0}=\\dfrac{4}{2}=2$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-1-a1', sectionId: 'pk-4-1', difficulty: 'advanced', kind: 'choice', stem: '费马引理：可导函数在极值点处导数', options: ['为正', '为 $0$', '不定', '为负'], answer: 'B', analysis: ['可导函数在内点取极值，则该点导数为 $0$（极值必要条件）。'], source: '考研真题改编' },
  { id: 'q-pk-4-1-a2', sectionId: 'pk-4-1', difficulty: 'advanced', kind: 'proof', stem: '叙述并证明罗尔定理。', hint: ['条件：$f$ 在 $[a,b]$ 连续、$(a,b)$ 可导、$f(a)=f(b)$。', '由最值定理 $f$ 在 $[a,b]$ 取得最大值 $M$ 与最小值 $m$。', '若 $M=m$ 则 $f$ 为常数；否则最值之一在内部取得，用费马引理。'], solution: ['罗尔定理：设 $f$ 在 $[a,b]$ 连续，在 $(a,b)$ 可导，且 $f(a)=f(b)$，则存在 $\\xi\\in(a,b)$ 使 $f\'(\\xi)=0$。', '由闭区间连续函数最值定理，$f$ 在 $[a,b]$ 上取得最大值 $M$ 与最小值 $m$。', '若 $M=m$，则 $f$ 恒为常数，$(a,b)$ 内任一点导数均为 $0$。', '若 $M>m$，因 $f(a)=f(b)$，$M$ 与 $m$ 不可能都在端点取得，故至少有一个最值在内部某点 $\\xi\\in(a,b)$ 取得。', '$\\xi$ 是极值点且 $f$ 在 $\\xi$ 可导，由费马引理 $f\'(\\xi)=0$。', '综上，存在 $\\xi\\in(a,b)$ 使 $f\'(\\xi)=0$。'], analysis: ['罗尔定理证明的关键是最值定理 + 费马引理：端点值相等保证最值至少一个落在内部。'], source: '数学分析经典' },
]

const s42: Exercise[] = [
  { id: 'q-pk-4-2-b1', sectionId: 'pk-4-2', difficulty: 'basic', kind: 'choice', stem: '洛必达法则直接适用于____型未定式', options: ['$\\dfrac{0}{0}$ 或 $\\dfrac{\\infty}{\\infty}$', '$0\\cdot\\infty$', '任意', '$1^{\\infty}$ 直接'], answer: 'A', analysis: ['洛必达法则直接处理 $\\dfrac{0}{0}$、$\\dfrac{\\infty}{\\infty}$，其余型须先转化。'], source: '课程例题改编' },
  { id: 'q-pk-4-2-b2', sectionId: 'pk-4-2', difficulty: 'basic', kind: 'blank', stem: '用洛必达法则 $\\lim\\limits_{x\\to0}\\dfrac{\\sin x}{x}=$____', answer: '1', answerLatex: '1', analysis: ['$\\dfrac{0}{0}$ 型，分子分母分别求导得 $\\dfrac{\\cos x}{1}\\to1$。'], source: '课程例题改编' },
  { id: 'q-pk-4-2-i1', sectionId: 'pk-4-2', difficulty: 'intermediate', kind: 'choice', stem: '$0\\cdot\\infty$ 型应先化为', options: ['直接洛必达', '$\\dfrac{0}{0}$ 或 $\\dfrac{\\infty}{\\infty}$', '$\\infty-\\infty$', '$0+0$'], answer: 'B', analysis: ['把乘积改写为商（一个因子取倒数移到分母），化为基本未定式。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-2-i2', sectionId: 'pk-4-2', difficulty: 'intermediate', kind: 'choice', stem: '洛必达法则是对____求导', options: ['乘积', '分子分母分别', '整个商', '整体'], answer: 'B', analysis: ['$\\lim\\dfrac{f}{g}=\\lim\\dfrac{f\'}{g\'}$，分子分母各自求导（不是商的求导）。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-2-i3', sectionId: 'pk-4-2', difficulty: 'intermediate', kind: 'blank', stem: '$\\lim\\limits_{x\\to0}\\dfrac{e^x-1}{x}=$____', answer: '1', answerLatex: '1', analysis: ['$\\dfrac{0}{0}$ 型，洛必达得 $\\dfrac{e^x}{1}\\to1$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-2-i4', sectionId: 'pk-4-2', difficulty: 'intermediate', kind: 'choice', stem: '$1^{\\infty}$ 型应先取____化为指数形式', options: ['根号', '平方', '对数', '倒数'], answer: 'C', analysis: ['令 $y=u^v$，取对数 $\\ln y=v\\ln u$ 化为 $0\\cdot\\infty$，再转基本型。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-2-a1', sectionId: 'pk-4-2', difficulty: 'advanced', kind: 'choice', stem: '$\\lim\\limits_{x\\to\\infty}\\dfrac{x}{e^x}=$', options: ['$1$', '$e$', '$\\infty$', '$0$'], answer: 'D', analysis: ['$\\dfrac{\\infty}{\\infty}$ 型，洛必达得 $\\dfrac{1}{e^x}\\to0$（指数增长快于幂）。'], source: '考研真题改编' },
  { id: 'q-pk-4-2-a2', sectionId: 'pk-4-2', difficulty: 'advanced', kind: 'choice', stem: '若 $\\lim\\limits_{x\\to0}\\dfrac{\\sqrt{1+ax^2}-1}{x^2}=1$，则常数 $a$ 等于', options: ['$1$', '$2$', '$4$', '$\\dfrac{1}{2}$'], answer: 'B', answerLatex: '2', analysis: ['分子有理化：$\\dfrac{\\sqrt{1+ax^2}-1}{x^2}=\\dfrac{a}{\\sqrt{1+ax^2}+1}$。', '令 $x\\to0$，得 $\\dfrac{a}{2}=1$，故 $a=2$。'], source: '考研真题结构变式 · 原创' },
]

const s43: Exercise[] = [
  { id: 'q-pk-4-3-b1', sectionId: 'pk-4-3', difficulty: 'basic', kind: 'choice', stem: '泰勒公式用____逼近函数', options: ['指数函数', '三角函数', '多项式', '对数函数'], answer: 'C', analysis: ['泰勒公式以多项式（泰勒多项式）局部逼近函数。'], source: '课程例题改编' },
  { id: 'q-pk-4-3-b2', sectionId: 'pk-4-3', difficulty: 'basic', kind: 'blank', stem: '$e^x$ 在 $x=0$ 处展开的常数项为____', answer: '1', answerLatex: '1', analysis: ['常数项 $f(0)=e^0=1$。'], source: '课程例题改编' },
  { id: 'q-pk-4-3-i1', sectionId: 'pk-4-3', difficulty: 'intermediate', kind: 'choice', stem: '麦克劳林公式是____的泰勒公式', options: ['$x_0=1$', '$x_0=0$', '任意点', '$x_0=\\infty$'], answer: 'B', analysis: ['麦克劳林公式即在 $x_0=0$ 处展开的泰勒公式。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-3-i2', sectionId: 'pk-4-3', difficulty: 'intermediate', kind: 'choice', stem: '泰勒系数 $a_n=$', options: ['$n!$', '$\\dfrac{f(x_0)}{n}$', '$f^{(n)}(x_0)$', '$\\dfrac{f^{(n)}(x_0)}{n!}$'], answer: 'D', analysis: ['$a_n=\\dfrac{f^{(n)}(x_0)}{n!}$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-3-i3', sectionId: 'pk-4-3', difficulty: 'intermediate', kind: 'blank', stem: '$\\sin x$ 麦克劳林展开中 $x$ 项的系数为____', answer: '1', answerLatex: '1', analysis: ['$\\sin x=x-\\dfrac{x^3}{3!}+\\cdots$，$x$ 项系数 $1$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-3-i4', sectionId: 'pk-4-3', difficulty: 'intermediate', kind: 'choice', stem: '佩亚诺余项是', options: ['常数', '$0$', '具体表达式', '$o((x-x_0)^n)$'], answer: 'D', analysis: ['佩亚诺余项 $R_n=o((x-x_0)^n)$，是定性的高阶无穷小。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-3-a1', sectionId: 'pk-4-3', difficulty: 'advanced', kind: 'choice', stem: '$\\cos x$ 展开中 $x^2$ 项的系数为', options: ['$1$', '$-\\dfrac{1}{2}$', '$\\dfrac{1}{2}$', '$-1$'], answer: 'B', analysis: ['$\\cos x=1-\\dfrac{x^2}{2!}+\\cdots$，$x^2$ 项系数 $-\\dfrac{1}{2}$。'], source: '考研真题改编' },
  { id: 'q-pk-4-3-a2', sectionId: 'pk-4-3', difficulty: 'advanced', kind: 'choice', stem: '$e^x$ 展开中 $x^3$ 项的系数为', options: ['$\\dfrac{1}{6}$', '$\\dfrac{1}{24}$', '$\\dfrac{1}{3}$', '$\\dfrac{1}{2}$'], answer: 'A', answerLatex: '\\dfrac{1}{6}', analysis: ['$x^3$ 项系数 $\\dfrac{1}{3!}=\\dfrac{1}{6}$。'], source: '考研真题改编' },
]

const s44: Exercise[] = [
  { id: 'q-pk-4-4-b1', sectionId: 'pk-4-4', difficulty: 'basic', kind: 'choice', stem: '拉格朗日余项含有____阶导数', options: ['$n$', '$n-1$', '$n+1$', '$1$'], answer: 'C', analysis: ['$R_n=\\dfrac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1}$，含 $n+1$ 阶导数。'], source: '课程例题改编' },
  { id: 'q-pk-4-4-b2', sectionId: 'pk-4-4', difficulty: 'basic', kind: 'choice', stem: '拉格朗日余项 $R_n=$', options: ['$f^{(n)}(\\xi)$', '$0$', '$o((x-x_0)^n)$', '$\\dfrac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1}$'], answer: 'D', analysis: ['拉格朗日余项是含 $n+1$ 阶导数的定量表达式。'], source: '课程例题改编' },
  { id: 'q-pk-4-4-i1', sectionId: 'pk-4-4', difficulty: 'intermediate', kind: 'choice', stem: '拉格朗日余项中的 $\\xi$ 位于', options: ['$x_0$ 与 $x$ 之间', '$x$', '任意位置', '$x_0$'], answer: 'A', analysis: ['$\\xi$ 介于展开点 $x_0$ 与 $x$ 之间。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-4-i2', sectionId: 'pk-4-4', difficulty: 'intermediate', kind: 'choice', stem: '带拉格朗日余项的泰勒公式可用于估计', options: ['导数', '积分', '误差', '极限'], answer: 'C', analysis: ['拉格朗日余项给出误差的定量上界，便于近似计算的误差估计。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-4-i3', sectionId: 'pk-4-4', difficulty: 'intermediate', kind: 'choice', stem: '$n=0$ 时带拉格朗日余项的泰勒公式即', options: ['泰勒定理', '柯西定理', '拉格朗日中值定理', '罗尔定理'], answer: 'C', analysis: ['$n=0$：$f(x)=f(x_0)+f\'(\\xi)(x-x_0)$，正是拉格朗日中值定理。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-4-i4', sectionId: 'pk-4-4', difficulty: 'intermediate', kind: 'blank', stem: '$e^x$ 展开到 $1$ 次，拉格朗日余项含____阶导数', answer: '2', answerLatex: '2', analysis: ['$n=1$，余项含 $n+1=2$ 阶导数。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-4-a1', sectionId: 'pk-4-4', difficulty: 'advanced', kind: 'choice', stem: '佩亚诺余项与拉格朗日余项的区别是', options: ['无关', '相同', '前者定量', '前者定性、后者定量'], answer: 'D', analysis: ['佩亚诺余项 $o((x-x_0)^n)$ 只说明高阶（定性）；拉格朗日余项给出具体表达式（定量）。'], source: '考研真题改编' },
  { id: 'q-pk-4-4-a2', sectionId: 'pk-4-4', difficulty: 'advanced', kind: 'blank', stem: '$e^x$ 在 $0$ 展开到 $2$ 次的拉格朗日余项为 $\\dfrac{e^{\\xi}x^3}{u}$，其中 $u=$____', answer: '6', answerLatex: '6', analysis: ['$n=2$，余项 $\\dfrac{e^{\\xi}}{3!}x^3=\\dfrac{e^{\\xi}x^3}{6}$，故 $u=3!=6$。'], source: '考研真题改编' },
]

const s45: Exercise[] = [
  { id: 'q-pk-4-5-b1', sectionId: 'pk-4-5', difficulty: 'basic', kind: 'choice', stem: '可导函数取极值的必要条件是', options: ['$f=0$', '$f\'=0$', '$f\'>0$', '$f\'\'=0$'], answer: 'B', analysis: ['可导函数极值点处导数为 $0$（费马引理）。'], source: '课程例题改编' },
  { id: 'q-pk-4-5-b2', sectionId: 'pk-4-5', difficulty: 'basic', kind: 'blank', stem: '$f=x^2$ 的极小值点 $x=$____', answer: '0', answerLatex: '0', analysis: ['$f\'=2x=0$ 得 $x=0$，$f\'\'=2>0$ 为极小。'], source: '课程例题改编' },
  { id: 'q-pk-4-5-i1', sectionId: 'pk-4-5', difficulty: 'intermediate', kind: 'choice', stem: '$f\'=0$ 且 $f\'\'>0$，则该点为', options: ['非极值点', '拐点', '极大值点', '极小值点'], answer: 'D', analysis: ['二阶判别：$f\'\'>0$ 曲线下凸，驻点为极小值。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-5-i2', sectionId: 'pk-4-5', difficulty: 'intermediate', kind: 'choice', stem: '$f\'=0$ 且 $f\'\'<0$，则该点为', options: ['非极值点', '极大值点', '拐点', '极小值点'], answer: 'B', analysis: ['$f\'\'<0$ 曲线上凸，驻点为极大值。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-5-i3', sectionId: 'pk-4-5', difficulty: 'intermediate', kind: 'choice', stem: '驻点____极值点', options: ['不是', '必是', '未必是', '等价于'], answer: 'C', analysis: ['驻点（$f\'=0$）未必是极值点，如 $x^3$ 在 $0$。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-5-i4', sectionId: 'pk-4-5', difficulty: 'intermediate', kind: 'blank', stem: '$f=x^3$ 在 $x=0$ 处____极值（一个汉字）', answer: '无', accept: ['没有'], analysis: ['$f\'=3x^2$ 在 $0$ 为 $0$，但 $f\'$ 在 $0$ 两侧同号（均正），故无极值。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-5-a1', sectionId: 'pk-4-5', difficulty: 'advanced', kind: 'choice', stem: '极值的第一充分条件用____判别', options: ['极限', '$f\'$ 在该点左右是否变号', '$f$ 值', '$f\'\'$'], answer: 'B', analysis: ['第一充分条件：$f\'$ 左正右负为极大，左负右正为极小，不变号则非极值。'], source: '考研真题改编' },
  { id: 'q-pk-4-5-a2', sectionId: 'pk-4-5', difficulty: 'advanced', kind: 'blank', stem: '$f=x^2-2x$ 的极小值点 $x=$____', answer: '1', answerLatex: '1', analysis: ['$f\'=2x-2=0$ 得 $x=1$，$f\'\'=2>0$ 为极小。'], source: '考研真题改编' },
]

const s46: Exercise[] = [
  { id: 'q-pk-4-6-b1', sectionId: 'pk-4-6', difficulty: 'basic', kind: 'choice', stem: '$f\'\'>0$ 时曲线是', options: ['不定', '直线', '凹的（向上凹）', '凸的（向上凸，切线在曲线上方）'], answer: 'C', analysis: ['$f\'\'>0$ 曲线凹（凹弧，切线在曲线下方）。'], source: '课程例题改编' },
  { id: 'q-pk-4-6-b2', sectionId: 'pk-4-6', difficulty: 'basic', kind: 'choice', stem: '拐点是____改变的点', options: ['单调性', '凹凸性', '连续性', '可导性'], answer: 'B', analysis: ['拐点是曲线凹凸性发生改变的点。'], source: '课程例题改编' },
  { id: 'q-pk-4-6-i1', sectionId: 'pk-4-6', difficulty: 'intermediate', kind: 'choice', stem: '$f\'\'<0$ 时曲线是', options: ['凹的（向上凹，切线在曲线下方）', '凸的（向上凸）', '不定', '直线'], answer: 'B', analysis: ['$f\'\'<0$ 曲线凸（凸弧，切线在曲线上方）。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-6-i2', sectionId: 'pk-4-6', difficulty: 'intermediate', kind: 'choice', stem: '拐点处 $f\'\'$', options: ['必为 $1$', '必为正', '必为负', '为 $0$ 或不存在'], answer: 'D', analysis: ['拐点处二阶导数为 $0$ 或不存在（必要条件）。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-6-i3', sectionId: 'pk-4-6', difficulty: 'intermediate', kind: 'blank', stem: '$f=x^3$ 的拐点横坐标 $x=$____', answer: '0', answerLatex: '0', analysis: ['$f\'\'=6x=0$ 得 $x=0$，两侧凹凸性改变，是拐点。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-6-i4', sectionId: 'pk-4-6', difficulty: 'intermediate', kind: 'choice', stem: '水平渐近线由____确定', options: ['积分', '$x\\to0$', '导数', '$x\\to\\infty$ 时的极限'], answer: 'D', analysis: ['若 $\\lim\\limits_{x\\to\\infty}f(x)=b$，则 $y=b$ 为水平渐近线。'], source: '课后习题·期末模拟' },
  { id: 'q-pk-4-6-a1', sectionId: 'pk-4-6', difficulty: 'advanced', kind: 'choice', stem: '函数作图的一般步骤不含', options: ['凹凸性与拐点', '确定定义域', '求积分', '单调性与极值'], answer: 'C', analysis: ['作图步骤：定义域、奇偶周期、单调极值、凹凸拐点、渐近线、描点；不含求积分。'], source: '考研真题改编' },
  { id: 'q-pk-4-6-a2', sectionId: 'pk-4-6', difficulty: 'advanced', kind: 'blank', stem: '$f=x^3$ 在 $x=0$ 处是____点（一个汉字）', answer: '拐', accept: ['拐点'], analysis: ['$f\'\'=6x$ 在 $0$ 两侧变号，凹凸性改变，故 $(0,0)$ 是拐点。'], source: '考研真题改编' },
]

export const ch4: Exercise[] = [...s41, ...s42, ...s43, ...s44, ...s45, ...s46]