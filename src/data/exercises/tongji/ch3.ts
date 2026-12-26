import type { Exercise } from '../types'

const s31: Exercise[] = [
  { id: 'q-tj-3-1-b1', sectionId: 'tj-3-1', difficulty: 'basic', kind: 'choice', stem: 'Rolle 定理要求 $f(a)=f(b)$，且', options: ['闭区间连续、开区间可导', '仅连续', '处处可导', '开区间连续'], answer: 'A', analysis: ['Rolle 三条件：$[a,b]$ 连续、$(a,b)$ 可导、$f(a)=f(b)$。'], source: '课程例题改编' },
  { id: 'q-tj-3-1-b2', sectionId: 'tj-3-1', difficulty: 'basic', kind: 'blank', stem: '$f(x)=x^2$ 在 $[0,2]$ 上用 Lagrange 定理，$\\dfrac{f(2)-f(0)}{2-0}=$', answer: '2', answerLatex: '2', analysis: ['$\\dfrac{4-0}{2}=2$。'], source: '课程例题改编' },
  { id: 'q-tj-3-1-i1', sectionId: 'tj-3-1', difficulty: 'intermediate', kind: 'choice', stem: 'Lagrange 中值定理的结论是', options: ['$f\'\'(\\xi)=0$', '$f\'(\\xi)=\\dfrac{f(b)-f(a)}{b-a}$', '$f(\\xi)=0$', '$f\'(\\xi)=0$'], answer: 'B', analysis: ['存在 $\\xi\\in(a,b)$ 使 $f\'(\\xi)=\\dfrac{f(b)-f(a)}{b-a}$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-1-i2', sectionId: 'tj-3-1', difficulty: 'intermediate', kind: 'choice', stem: 'Rolle 定理是 Lagrange 定理的', options: ['逆定理', '特例', '无关', '推广'], answer: 'B', analysis: ['$f(a)=f(b)$ 时 Lagrange 结论化为 $f\'(\\xi)=0$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-1-i3', sectionId: 'tj-3-1', difficulty: 'intermediate', kind: 'blank', stem: '$f(x)=x^2$ 在 $[1,3]$ 上满足 $f\'(\\xi)=\\dfrac{f(3)-f(1)}{3-1}$ 的 $\\xi=$', answer: '2', answerLatex: '2', analysis: ['右端 $=4$，$2\\xi=4$，$\\xi=2$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-1-i4', sectionId: 'tj-3-1', difficulty: 'intermediate', kind: 'choice', stem: 'Cauchy 中值定理涉及', options: ['三个函数', '一个函数', '两个函数', '四个函数'], answer: 'C', analysis: ['Cauchy 定理对两个函数给出比值关系。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-1-a1', sectionId: 'tj-3-1', difficulty: 'advanced', kind: 'proof', stem: '设 $f$ 在 $[a,b]$ 连续、$(a,b)$ 可导且 $f(a)=f(b)=0$。证明：对任意实数 $k$，存在 $\\xi\\in(a,b)$ 使 $f\'(\\xi)=kf(\\xi)$。', hint: ['构造 $F(x)=e^{-kx}f(x)$。', '验证 $F(a)=F(b)=0$，用 Rolle 定理。'], solution: ['令 $F(x)=e^{-kx}f(x)$，则 $F(a)=F(b)=0$，且 $F$ 满足 Rolle 条件。', '存在 $\\xi\\in(a,b)$ 使 $F\'(\\xi)=0$。', '$F\'(x)=e^{-kx}(f\'(x)-kf(x))$，$e^{-k\\xi}\\ne 0$，故 $f\'(\\xi)=kf(\\xi)$。'], analysis: ['乘积分因子构造辅助函数是中值等式证明的常用技巧。'], source: '考研真题改编' },
  { id: 'q-tj-3-1-a2', sectionId: 'tj-3-1', difficulty: 'advanced', kind: 'choice', stem: '设 $f$ 在 $[0,1]$ 可导，$f(0)=0,\\ f(1)=1$，则存在 $\\xi\\in(0,1)$ 使 $f\'(\\xi)=$', options: ['$1$', '$2$', '$\\dfrac{1}{2}$', '$0$'], answer: 'A', analysis: ['Lagrange：$f\'(\\xi)=\\dfrac{1-0}{1-0}=1$。'], source: '考研真题改编' },
]

const s32: Exercise[] = [
  { id: 'q-tj-3-2-b1', sectionId: 'tj-3-2', difficulty: 'basic', kind: 'choice', stem: '洛必达法则直接适用于', options: ['$\\dfrac{0}{0}$ 或 $\\dfrac{\\infty}{\\infty}$ 型', '$\\dfrac{1}{0}$ 型', '任意极限', '$0\\cdot\\infty$ 型'], answer: 'A', analysis: ['用于 $0/0$ 与 $\\infty/\\infty$ 未定式。'], source: '课程例题改编' },
  { id: 'q-tj-3-2-b2', sectionId: 'tj-3-2', difficulty: 'basic', kind: 'blank', stem: '用洛必达法则求 $\\lim\\limits_{x\\to 0}\\dfrac{\\sin x}{x}=$', answer: '1', answerLatex: '1', analysis: ['$\\dfrac{\\cos x}{1}\\to 1$。'], source: '课程例题改编' },
  { id: 'q-tj-3-2-i1', sectionId: 'tj-3-2', difficulty: 'intermediate', kind: 'choice', stem: '$\\lim\\limits_{x\\to 0}\\dfrac{e^x-1}{x}=$', options: ['$e$', '$1$', '$\\infty$', '$0$'], answer: 'B', analysis: ['洛必达：$\\dfrac{e^x}{1}\\to 1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-2-i2', sectionId: 'tj-3-2', difficulty: 'intermediate', kind: 'choice', stem: '$\\lim\\limits_{x\\to 0}\\dfrac{1-\\cos x}{x^2}$ 等于', options: ['$2$', '$0$', '$\\dfrac{1}{2}$', '$1$'], answer: 'C', answerLatex: '\\dfrac{1}{2}', analysis: ['两次洛必达得 $\\dfrac{1}{2}$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-2-i3', sectionId: 'tj-3-2', difficulty: 'intermediate', kind: 'choice', stem: '$\\lim\\limits_{x\\to +\\infty}\\dfrac{\\ln x}{x}=$', options: ['$\\infty$', '$0$', '$1$', '$e$'], answer: 'B', analysis: ['洛必达：$\\dfrac{1/x}{1}\\to 0$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-2-i4', sectionId: 'tj-3-2', difficulty: 'intermediate', kind: 'choice', stem: '$\\lim\\limits_{x\\to 0}\\dfrac{\\tan x-x}{x^3}$ 等于', options: ['$\\dfrac{1}{2}$', '$\\dfrac{1}{3}$', '$\\dfrac{1}{6}$', '$0$'], answer: 'B', answerLatex: '\\dfrac{1}{3}', analysis: ['洛必达：$\\dfrac{\\sec^2 x-1}{3x^2}=\\dfrac{\\tan^2 x}{3x^2}\\to\\dfrac{1}{3}$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-2-a1', sectionId: 'tj-3-2', difficulty: 'advanced', kind: 'choice', stem: '$\\lim\\limits_{x\\to 0}\\left(\\dfrac{1}{x}-\\dfrac{1}{e^x-1}\\right)=$', options: ['$0$', '$\\dfrac{1}{2}$', '$1$', '$-\\dfrac{1}{2}$'], answer: 'B', analysis: ['通分 $\\dfrac{e^x-1-x}{x(e^x-1)}\\sim\\dfrac{x^2/2}{x^2}=\\dfrac{1}{2}$。'], source: '考研真题改编' },
  { id: 'q-tj-3-2-a2', sectionId: 'tj-3-2', difficulty: 'advanced', kind: 'blank', stem: '$\\lim\\limits_{x\\to 0^+}x^x=$', answer: '1', answerLatex: '1', analysis: ['$x^x=e^{x\\ln x}\\to e^0=1$。'], source: '考研真题改编' },
]

const s33: Exercise[] = [
  { id: 'q-tj-3-3-b1', sectionId: 'tj-3-3', difficulty: 'basic', kind: 'choice', stem: '$e^x$ 在 $x=0$ 处 Taylor 展开的前三项为', options: ['$1+\\dfrac{x^2}{2}$', '$1+x+x^2$', '$x+\\dfrac{x^2}{2}$', '$1+x+\\dfrac{x^2}{2}$'], answer: 'D', analysis: ['$e^x=1+x+\\dfrac{x^2}{2!}+\\cdots$。'], source: '课程例题改编' },
  { id: 'q-tj-3-3-b2', sectionId: 'tj-3-3', difficulty: 'basic', kind: 'choice', stem: '$\\sin x$ 展开中 $x^3$ 项系数为', options: ['$-\\dfrac{1}{6}$', '$\\dfrac{1}{6}$', '$-\\dfrac{1}{3}$', '$\\dfrac{1}{3}$'], answer: 'A', answerLatex: '-\\dfrac{1}{6}', analysis: ['$\\sin x=x-\\dfrac{x^3}{6}+\\cdots$。'], source: '课程例题改编' },
  { id: 'q-tj-3-3-i1', sectionId: 'tj-3-3', difficulty: 'intermediate', kind: 'choice', stem: '$\\cos x$ 的 Maclaurin 展开', options: ['含全部次项', '只有常数项', '只含奇次项', '只含偶次项'], answer: 'D', analysis: ['$\\cos x$ 为偶函数，只含偶次幂。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-3-i2', sectionId: 'tj-3-3', difficulty: 'intermediate', kind: 'choice', stem: '$\\ln(1+x)$ 展开中 $x^2$ 项系数为', options: ['$-\\dfrac{1}{3}$', '$-1$', '$-\\dfrac{1}{2}$', '$\\dfrac{1}{2}$'], answer: 'C', answerLatex: '-\\dfrac{1}{2}', analysis: ['$\\ln(1+x)=x-\\dfrac{x^2}{2}+\\cdots$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-3-i3', sectionId: 'tj-3-3', difficulty: 'intermediate', kind: 'choice', stem: '$\\dfrac{1}{1-x}$ 在 $|x|<1$ 的展开为', options: ['$1-x+x^2-\\cdots$', '$x+x^2+\\cdots$', '$1+x+x^2+\\cdots$', '$1+x^2+\\cdots$'], answer: 'C', analysis: ['几何级数 $\\sum_{n\\ge 0}x^n$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-3-i4', sectionId: 'tj-3-3', difficulty: 'intermediate', kind: 'choice', stem: '$e^x$ 展开中 $x^2$ 项系数为', options: ['$1$', '$2$', '$\\dfrac{1}{4}$', '$\\dfrac{1}{2}$'], answer: 'D', answerLatex: '\\dfrac{1}{2}', analysis: ['$\\dfrac{1}{2!}=\\dfrac{1}{2}$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-3-a1', sectionId: 'tj-3-3', difficulty: 'advanced', kind: 'choice', stem: '$\\lim\\limits_{x\\to 0}\\dfrac{\\cos x-1+x^2/2}{x^4}=$', options: ['$\\dfrac{1}{24}$', '$0$', '$-\\dfrac{1}{24}$', '$\\dfrac{1}{12}$'], answer: 'A', analysis: ['$\\cos x=1-\\dfrac{x^2}{2}+\\dfrac{x^4}{24}+o(x^4)$，极限 $\\dfrac{1}{24}$。'], source: '考研真题改编' },
  { id: 'q-tj-3-3-a2', sectionId: 'tj-3-3', difficulty: 'advanced', kind: 'choice', stem: '$\\lim\\limits_{x\\to 0}\\dfrac{e^x-1-x}{x^2}$ 等于', options: ['$0$', '$\\dfrac{1}{2}$', '$1$', '$\\dfrac{1}{3}$'], answer: 'B', answerLatex: '\\dfrac{1}{2}', analysis: ['$e^x-1-x=\\dfrac{x^2}{2}+o(x^2)$。'], source: '考研真题改编' },
]

const s34: Exercise[] = [
  { id: 'q-tj-3-4-b1', sectionId: 'tj-3-4', difficulty: 'basic', kind: 'choice', stem: '若区间内 $f\'(x)>0$，则 $f$ 在该区间', options: ['单调减少', '单调增加', '为常数', '为凸函数'], answer: 'B', analysis: ['导数为正，函数单调增。'], source: '课程例题改编' },
  { id: 'q-tj-3-4-b2', sectionId: 'tj-3-4', difficulty: 'basic', kind: 'blank', stem: '$f(x)=x^3$ 的拐点横坐标 $x=$', answer: '0', answerLatex: '0', analysis: ['$f\'\'=6x=0$，$x=0$ 两侧凹凸改变。'], source: '课程例题改编' },
  { id: 'q-tj-3-4-i1', sectionId: 'tj-3-4', difficulty: 'intermediate', kind: 'choice', stem: '若 $f\'\'(x)>0$，则曲线在该区间是', options: ['直线', '凸的（向上凸）', '不确定', '凹的（向上凹）'], answer: 'D', analysis: ['二阶导为正，曲线凹。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-4-i2', sectionId: 'tj-3-4', difficulty: 'intermediate', kind: 'choice', stem: '拐点是曲线', options: ['导数为零的点', '间断点', '凹凸性改变的点', '函数值为零的点'], answer: 'C', analysis: ['拐点是凹凸性改变的点。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-4-i3', sectionId: 'tj-3-4', difficulty: 'intermediate', kind: 'blank', stem: '$f(x)=x^2-2x$ 的单调减区间为 $(-\\infty,$____$)$', answer: '1', answerLatex: '1', analysis: ['$f\'=2x-2<0$ 得 $x<1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-4-i4', sectionId: 'tj-3-4', difficulty: 'intermediate', kind: 'choice', stem: '若 $f\'(x)<0$，则 $f$', options: ['为常数', '单调增加', '单调减少', '为凹函数'], answer: 'C', analysis: ['导数为负，函数单调减。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-4-a1', sectionId: 'tj-3-4', difficulty: 'advanced', kind: 'choice', stem: '$f(x)=x^3-3x^2+1$ 的拐点横坐标为', options: ['$1$', '$2$', '$3$', '$0$'], answer: 'A', analysis: ['$f\'\'=6x-6=0$，$x=1$。'], source: '考研真题改编' },
  { id: 'q-tj-3-4-a2', sectionId: 'tj-3-4', difficulty: 'advanced', kind: 'blank', stem: '曲线 $y=x^4-6x^2$ 的拐点个数为', answer: '2', answerLatex: '2', analysis: ['$y\'\'=12x^2-12=0$，$x=\\pm 1$，两个拐点。'], source: '考研真题改编' },
]

const s35: Exercise[] = [
  { id: 'q-tj-3-5-b1', sectionId: 'tj-3-5', difficulty: 'basic', kind: 'choice', stem: '设 $f\'(x_0)=0$ 且 $f\'\'(x_0)<0$，则 $x_0$ 是', options: ['极大值点', '拐点', '非极值点', '极小值点'], answer: 'A', analysis: ['二阶导数判别法：$f\'=0,f\'\'<0$ 为极大。'], source: '课程例题改编' },
  { id: 'q-tj-3-5-b2', sectionId: 'tj-3-5', difficulty: 'basic', kind: 'blank', stem: '$f(x)=x^2$ 的极小值点 $x=$', answer: '0', answerLatex: '0', analysis: ['$f\'=2x=0$，$f\'\'=2>0$。'], source: '课程例题改编' },
  { id: 'q-tj-3-5-i1', sectionId: 'tj-3-5', difficulty: 'intermediate', kind: 'choice', stem: '$f(x)=x^3-3x$ 的极大值点为', options: ['$x=\\sqrt{3}$', '$x=1$', '$x=0$', '$x=-1$'], answer: 'D', analysis: ['$f\'=3x^2-3=0$，$x=-1$ 时 $f\'\'<0$ 为极大。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-5-i2', sectionId: 'tj-3-5', difficulty: 'intermediate', kind: 'blank', stem: '$f(x)=x^2-4x+3$ 的最小值为', answer: '-1', answerLatex: '-1', analysis: ['顶点 $x=2$，$f(2)=-1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-5-i3', sectionId: 'tj-3-5', difficulty: 'intermediate', kind: 'choice', stem: '可导函数的极值点处必有', options: ['$f=0$', '间断', '$f\'=0$', '$f\'\'=0$'], answer: 'C', analysis: ['Fermat 定理：可导极值点导数为零。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-5-i4', sectionId: 'tj-3-5', difficulty: 'intermediate', kind: 'blank', stem: '$f(x)=x+\\dfrac{1}{x}\\ (x>0)$ 的最小值为', answer: '2', answerLatex: '2', analysis: ['均值不等式，$x=1$ 时取最小值 $2$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-5-a1', sectionId: 'tj-3-5', difficulty: 'advanced', kind: 'choice', stem: '设 $f\'(x_0)=0$ 且 $f\'\'(x_0)=0$，则 $x_0$', options: ['需进一步判断', '必非极值点', '必为极值点', '必为拐点'], answer: 'A', analysis: ['二阶判别法失效，需用一阶导数符号变化等进一步判断（如 $x^3$ 与 $x^4$ 在 $0$）。'], source: '考研真题改编' },
  { id: 'q-tj-3-5-a2', sectionId: 'tj-3-5', difficulty: 'advanced', kind: 'proof', stem: '证明：当 $x>0$ 时，$e^x>1+x$。', hint: ['令 $g(x)=e^x-1-x$，考察 $g(0)$ 与 $g\'(x)$。', '证明 $g$ 在 $x>0$ 单调增。'], solution: ['令 $g(x)=e^x-1-x$，$g(0)=0$，$g\'(x)=e^x-1$。', '$x>0$ 时 $g\'(x)>0$，$g$ 单调增。', '故 $g(x)>g(0)=0$，即 $e^x>1+x$。'], analysis: ['构造差函数用单调性证不等式。'], source: '考研真题改编' },
]

const s36: Exercise[] = [
  { id: 'q-tj-3-6-b1', sectionId: 'tj-3-6', difficulty: 'basic', kind: 'choice', stem: '水平渐近线由____确定', options: ['$f\'=0$', '$x\\to\\infty$ 时的极限', '$f\'\'=0$', '零点'], answer: 'B', analysis: ['若 $\\lim\\limits_{x\\to\\infty}f(x)=b$，则 $y=b$ 为水平渐近线。'], source: '课程例题改编' },
  { id: 'q-tj-3-6-b2', sectionId: 'tj-3-6', difficulty: 'basic', kind: 'blank', stem: '曲线 $y=\\dfrac{1}{x}$ 的水平渐近线为 $y=$', answer: '0', answerLatex: '0', analysis: ['$\\lim\\limits_{x\\to\\infty}\\dfrac{1}{x}=0$。'], source: '课程例题改编' },
  { id: 'q-tj-3-6-i1', sectionId: 'tj-3-6', difficulty: 'intermediate', kind: 'choice', stem: '垂直渐近线通常出现在', options: ['导数为零处', '零点处', '二阶导为零处', '函数值趋于无穷处'], answer: 'D', analysis: ['$\\lim\\limits_{x\\to x_0}f(x)=\\infty$ 时 $x=x_0$ 为垂直渐近线。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-6-i2', sectionId: 'tj-3-6', difficulty: 'intermediate', kind: 'blank', stem: '曲线 $y=\\dfrac{1}{x-1}$ 的垂直渐近线为 $x=$', answer: '1', answerLatex: '1', analysis: ['$x\\to 1$ 时 $y\\to\\infty$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-6-i3', sectionId: 'tj-3-6', difficulty: 'intermediate', kind: 'choice', stem: '斜渐近线 $y=kx+b$ 中 $k=$', options: ['$\\lim\\limits_{x\\to\\infty}f(x)$', '$0$', '$f\'(0)$', '$\\lim\\limits_{x\\to\\infty}\\dfrac{f(x)}{x}$'], answer: 'D', analysis: ['$k=\\lim\\dfrac{f(x)}{x}$，$b=\\lim[f(x)-kx]$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-6-i4', sectionId: 'tj-3-6', difficulty: 'intermediate', kind: 'blank', stem: '曲线 $y=\\dfrac{x^2+1}{x}$ 的斜渐近线斜率 $k=$', answer: '1', answerLatex: '1', analysis: ['$\\dfrac{f(x)}{x}=\\dfrac{x^2+1}{x^2}\\to 1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-6-a1', sectionId: 'tj-3-6', difficulty: 'advanced', kind: 'choice', stem: '曲线 $y=x+\\dfrac{1}{x}$ 的斜渐近线为', options: ['$y=1$', '$y=x$', '无', '$y=0$'], answer: 'B', analysis: ['$k=1$，$b=\\lim(f-x)=\\lim\\dfrac{1}{x}=0$，斜渐近线 $y=x$。'], source: '考研真题改编' },
  { id: 'q-tj-3-6-a2', sectionId: 'tj-3-6', difficulty: 'advanced', kind: 'blank', stem: '曲线 $y=\\dfrac{2x^2+1}{x+1}$ 的斜渐近线斜率 $k=$', answer: '2', answerLatex: '2', analysis: ['$\\dfrac{f(x)}{x}=\\dfrac{2x^2+1}{x^2+x}\\to 2$。'], source: '考研真题改编' },
]

const s37: Exercise[] = [
  { id: 'q-tj-3-7-b1', sectionId: 'tj-3-7', difficulty: 'basic', kind: 'choice', stem: '曲率描述曲线的', options: ['长度', '弯曲程度', '面积', '斜率'], answer: 'B', analysis: ['曲率刻画弯曲程度。'], source: '课程例题改编' },
  { id: 'q-tj-3-7-b2', sectionId: 'tj-3-7', difficulty: 'basic', kind: 'blank', stem: '直线的曲率为', answer: '0', answerLatex: '0', analysis: ['直线不弯曲，曲率为 $0$。'], source: '课程例题改编' },
  { id: 'q-tj-3-7-i1', sectionId: 'tj-3-7', difficulty: 'intermediate', kind: 'choice', stem: '半径为 $R$ 的圆的曲率为', options: ['$\\dfrac{1}{R^2}$', '$R$', '$R^2$', '$\\dfrac{1}{R}$'], answer: 'D', analysis: ['圆曲率 $K=\\dfrac{1}{R}$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-7-i2', sectionId: 'tj-3-7', difficulty: 'intermediate', kind: 'blank', stem: '$y=x^2$ 在 $x=0$ 处的曲率 $K=$', answer: '2', answerLatex: '2', analysis: ['$y\'=0,y\'\'=2$，$K=\\dfrac{2}{1}=2$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-7-i3', sectionId: 'tj-3-7', difficulty: 'intermediate', kind: 'choice', stem: '曲率半径 $\\rho=$', options: ['$\\dfrac{1}{K}$', '$\\dfrac{1}{K^2}$', '$K^2$', '$K$'], answer: 'A', analysis: ['$\\rho=\\dfrac{1}{K}$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-7-i4', sectionId: 'tj-3-7', difficulty: 'intermediate', kind: 'choice', stem: '$y=x^2$ 在 $x=0$ 处的曲率半径 $\\rho$ 等于', options: ['$2$', '$\\dfrac{1}{4}$', '$\\dfrac{1}{2}$', '$1$'], answer: 'C', answerLatex: '\\dfrac{1}{2}', analysis: ['$K=2$，$\\rho=\\dfrac{1}{2}$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-7-a1', sectionId: 'tj-3-7', difficulty: 'advanced', kind: 'blank', stem: '$y=\\sin x$ 在 $x=\\dfrac{\\pi}{2}$ 处的曲率 $K=$', answer: '1', answerLatex: '1', analysis: ['$y\'=0,y\'\'=-1$，$K=1$。'], source: '考研真题改编' },
  { id: 'q-tj-3-7-a2', sectionId: 'tj-3-7', difficulty: 'advanced', kind: 'choice', stem: '曲率越大，曲线在该点', options: ['越平直', '越长', '越弯曲', '越短'], answer: 'C', analysis: ['曲率越大弯曲越剧烈。'], source: '考研真题改编' },
]

const s38: Exercise[] = [
  { id: 'q-tj-3-8-b1', sectionId: 'tj-3-8', difficulty: 'basic', kind: 'choice', stem: '二分法求根的依据是', options: ['中值定理', '零点定理', '泰勒公式', '洛必达法则'], answer: 'B', analysis: ['二分法利用连续函数端点异号必有零点。'], source: '课程例题改编' },
  { id: 'q-tj-3-8-b2', sectionId: 'tj-3-8', difficulty: 'basic', kind: 'choice', stem: '二分法每次将含根区间长度缩小为原来的', options: ['$\\dfrac{1}{4}$', '$\\dfrac{1}{3}$', '$\\dfrac{1}{2}$', '$\\dfrac{2}{3}$'], answer: 'C', answerLatex: '\\dfrac{1}{2}', analysis: ['每次取中点，区间减半。'], source: '课程例题改编' },
  { id: 'q-tj-3-8-i1', sectionId: 'tj-3-8', difficulty: 'intermediate', kind: 'choice', stem: 'Newton 切线法迭代公式 $x_{n+1}=$', options: ['$f(x_n)$', '$x_n f\'(x_n)$', '$x_n+\\dfrac{f(x_n)}{f\'(x_n)}$', '$x_n-\\dfrac{f(x_n)}{f\'(x_n)}$'], answer: 'D', analysis: ['切线法：$x_{n+1}=x_n-\\dfrac{f(x_n)}{f\'(x_n)}$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-8-i2', sectionId: 'tj-3-8', difficulty: 'intermediate', kind: 'choice', stem: 'Newton 法在单根附近的收敛速度为', options: ['平方收敛', '不收敛', '线性收敛', '对数收敛'], answer: 'A', analysis: ['单根附近 Newton 法二阶（平方）收敛。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-8-i3', sectionId: 'tj-3-8', difficulty: 'intermediate', kind: 'blank', stem: '用 Newton 法求 $\\sqrt{2}$，取 $f(x)=x^2-2$，迭代式 $x_{n+1}=\\dfrac{1}{2}\\!\\left(x_n+\\dfrac{2}{x_n}\\right)$ 中分母为____（填数字）', answer: '2', answerLatex: '2', analysis: ['$x-\\dfrac{x^2-2}{2x}=\\dfrac{x^2+2}{2x}=\\dfrac{1}{2}(x+\\dfrac{2}{x})$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-8-i4', sectionId: 'tj-3-8', difficulty: 'intermediate', kind: 'choice', stem: '二分法要求 $f$ 在 $[a,b]$', options: ['单调', '可导', '恒正', '连续且 $f(a)f(b)<0$'], answer: 'D', analysis: ['连续且端点异号是二分法前提。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-3-8-a1', sectionId: 'tj-3-8', difficulty: 'advanced', kind: 'choice', stem: 'Newton 法在某步 $f\'(x_n)=0$ 时', options: ['仍收敛', '迭代失败', '无影响', '加速收敛'], answer: 'B', analysis: ['分母为零，切线水平，无法求下一迭代点。'], source: '考研真题改编' },
  { id: 'q-tj-3-8-a2', sectionId: 'tj-3-8', difficulty: 'advanced', kind: 'blank', stem: '$f(x)=x^2-2$，取 $x_0=1$，Newton 法一步得 $x_1=$____（填小数）', answer: '1.5', accept: [], answerLatex: '1.5', analysis: ['$x_1=1-\\dfrac{1-2}{2}=1.5$。'], source: '考研真题改编' },
]

export const ch3: Exercise[] = [...s31, ...s32, ...s33, ...s34, ...s35, ...s36, ...s37, ...s38]