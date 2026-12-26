import type { Exercise } from '../types'

const s11: Exercise[] = [
  { id: 'q-tj-1-1-b1', sectionId: 'tj-1-1', difficulty: 'basic', kind: 'choice', stem: '确定一个函数的两个要素是', options: ['自变量与因变量', '定义域与值域', '定义域与对应规则', '值域与对应规则'], answer: 'C', analysis: ['定义域与对应规则确定后，值域随之确定，故两要素为定义域与对应规则。'], source: '课程例题改编' },
  { id: 'q-tj-1-1-b2', sectionId: 'tj-1-1', difficulty: 'basic', kind: 'blank', stem: '$f(x)=\\sqrt{x-1}$ 的定义域为 $x\\ge$____', answer: '1', answerLatex: '1', analysis: ['需 $x-1\\ge 0$，即 $x\\ge 1$。'], source: '课程例题改编' },
  { id: 'q-tj-1-1-i1', sectionId: 'tj-1-1', difficulty: 'intermediate', kind: 'choice', stem: '$f(x)=\\ln x^2$ 与 $g(x)=2\\ln x$', options: ['定义域不同', '对应规则不同', '值域不同', '是同一函数'], answer: 'A', analysis: ['$f$ 定义域 $x\\ne 0$，$g$ 定义域 $x>0$，定义域不同。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-1-i2', sectionId: 'tj-1-1', difficulty: 'intermediate', kind: 'blank', stem: '$f(x)=\\dfrac{1}{x-2}$ 的定义域为 $x\\ne$____', answer: '2', answerLatex: '2', analysis: ['分母不为零，$x\\ne 2$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-1-i3', sectionId: 'tj-1-1', difficulty: 'intermediate', kind: 'choice', stem: '奇函数的图像关于', options: ['原点对称', '$y$ 轴对称', '直线 $y=x$ 对称', '$x$ 轴对称'], answer: 'A', analysis: ['奇函数满足 $f(-x)=-f(x)$，图像关于原点对称。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-1-i4', sectionId: 'tj-1-1', difficulty: 'intermediate', kind: 'blank', stem: '$f(x)=x^2-1$，则 $f(2)=$', answer: '3', answerLatex: '3', analysis: ['$f(2)=4-1=3$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-1-a1', sectionId: 'tj-1-1', difficulty: 'advanced', kind: 'choice', stem: '设 $f(x)$ 的定义域为 $[0,1]$，则 $f(x^2)$ 的定义域为', options: ['$[0,+\\infty)$', '$[-1,1]$', '$[0,1]$', '$\\mathbb{R}$'], answer: 'B', analysis: ['需 $x^2\\in[0,1]$，即 $|x|\\le 1$，定义域 $[-1,1]$。'], source: '考研真题改编' },
  { id: 'q-tj-1-1-a2', sectionId: 'tj-1-1', difficulty: 'advanced', kind: 'proof', stem: '证明：定义在对称区间上的任意函数 $f(x)$ 都可表示为一个偶函数与一个奇函数之和。', hint: ['构造 $g(x)=\\dfrac{f(x)+f(-x)}{2}$，$h(x)=\\dfrac{f(x)-f(-x)}{2}$。', '验证 $g$ 偶、$h$ 奇且 $f=g+h$。'], solution: ['令 $g(x)=\\dfrac{f(x)+f(-x)}{2}$，$h(x)=\\dfrac{f(x)-f(-x)}{2}$。', '$g(-x)=\\dfrac{f(-x)+f(x)}{2}=g(x)$，故 $g$ 为偶函数。', '$h(-x)=\\dfrac{f(-x)-f(x)}{2}=-h(x)$，故 $h$ 为奇函数。', '又 $g(x)+h(x)=f(x)$，分解成立。'], analysis: ['偶部与奇部的构造是函数分解的标准方法。'], source: '数学分析经典' },
]

const s12: Exercise[] = [
  { id: 'q-tj-1-2-b1', sectionId: 'tj-1-2', difficulty: 'basic', kind: 'choice', stem: '数列极限 $\\varepsilon\\text{-}N$ 定义中，$N$ 依赖于', options: ['首项', '$n$', '公差', '$\\varepsilon$'], answer: 'D', analysis: ['对任意 $\\varepsilon>0$ 存在相应的 $N$，$N$ 随 $\\varepsilon$ 而定。'], source: '课程例题改编' },
  { id: 'q-tj-1-2-b2', sectionId: 'tj-1-2', difficulty: 'basic', kind: 'blank', stem: '$\\lim\\limits_{n\\to\\infty}\\dfrac{1}{n}=$', answer: '0', answerLatex: '0', analysis: ['$\\dfrac{1}{n}\\to 0$。'], source: '课程例题改编' },
  { id: 'q-tj-1-2-i1', sectionId: 'tj-1-2', difficulty: 'intermediate', kind: 'choice', stem: '收敛数列必定', options: ['有界', '单调', '各项为正', '为整数列'], answer: 'A', analysis: ['收敛数列必有界（但未必单调）。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-2-i2', sectionId: 'tj-1-2', difficulty: 'intermediate', kind: 'choice', stem: '单调有界数列', options: ['必发散', '不一定收敛', '必为常数列', '必收敛'], answer: 'D', analysis: ['单调有界准则：单调有界数列必收敛。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-2-i3', sectionId: 'tj-1-2', difficulty: 'intermediate', kind: 'choice', stem: '$\\lim\\limits_{n\\to\\infty}\\dfrac{2n+1}{3n-1}$ 等于', options: ['$1$', '$0$', '$\\dfrac{3}{2}$', '$\\dfrac{2}{3}$'], answer: 'D', answerLatex: '\\dfrac{2}{3}', analysis: ['分子分母同除 $n$，极限为 $\\dfrac{2}{3}$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-2-i4', sectionId: 'tj-1-2', difficulty: 'intermediate', kind: 'choice', stem: '数列 $\\{(-1)^n\\}$', options: ['趋于 $0$', '发散', '单调', '收敛'], answer: 'B', analysis: ['在 $-1$ 与 $1$ 间振荡，无极限，发散。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-2-a1', sectionId: 'tj-1-2', difficulty: 'advanced', kind: 'proof', stem: '证明：收敛数列的极限唯一。', hint: ['反证：设 $x_n\\to a$ 且 $x_n\\to b$，$a\\ne b$。', '取 $\\varepsilon=\\dfrac{|a-b|}{2}$，用三角不等式导出矛盾。'], solution: ['设 $x_n\\to a$ 且 $x_n\\to b$，若 $a\\ne b$，取 $\\varepsilon=\\dfrac{|a-b|}{2}>0$。', '存在 $N_1$，$n>N_1$ 时 $|x_n-a|<\\varepsilon$；存在 $N_2$，$n>N_2$ 时 $|x_n-b|<\\varepsilon$。', '取 $n>\\max(N_1,N_2)$，则 $|a-b|\\le|x_n-a|+|x_n-b|<2\\varepsilon=|a-b|$，矛盾。', '故 $a=b$，极限唯一。'], analysis: ['唯一性证明是 ε-N 语言与三角不等式的典型应用。'], source: '数学分析经典' },
  { id: 'q-tj-1-2-a2', sectionId: 'tj-1-2', difficulty: 'advanced', kind: 'blank', stem: '$\\lim\\limits_{n\\to\\infty}(\\sqrt{n+1}-\\sqrt{n})=$', answer: '0', answerLatex: '0', analysis: ['有理化得 $\\dfrac{1}{\\sqrt{n+1}+\\sqrt{n}}\\to 0$。'], source: '考研真题改编' },
]

const s13: Exercise[] = [
  { id: 'q-tj-1-3-b1', sectionId: 'tj-1-3', difficulty: 'basic', kind: 'choice', stem: '$\\lim\\limits_{x\\to x_0}f(x)=A$ 的 $\\varepsilon\\text{-}\\delta$ 定义中 $\\delta$ 依赖于', options: ['仅 $x_0$', '$x$', '仅 $A$', '$\\varepsilon$'], answer: 'D', analysis: ['对任意 $\\varepsilon>0$ 存在相应 $\\delta>0$。'], source: '课程例题改编' },
  { id: 'q-tj-1-3-b2', sectionId: 'tj-1-3', difficulty: 'basic', kind: 'blank', stem: '$\\lim\\limits_{x\\to 2}(3x-1)=$', answer: '5', answerLatex: '5', analysis: ['代入 $x=2$ 得 $5$。'], source: '课程例题改编' },
  { id: 'q-tj-1-3-i1', sectionId: 'tj-1-3', difficulty: 'intermediate', kind: 'choice', stem: '$\\lim\\limits_{x\\to x_0}f(x)$ 存在的充要条件是', options: ['右极限存在', '左、右极限存在且相等', '左极限存在', '函数连续'], answer: 'B', analysis: ['函数极限存在当且仅当左、右极限存在且相等。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-3-i2', sectionId: 'tj-1-3', difficulty: 'intermediate', kind: 'blank', stem: '$\\lim\\limits_{x\\to\\infty}\\dfrac{1}{x}=$', answer: '0', answerLatex: '0', analysis: ['$\\dfrac{1}{x}\\to 0$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-3-i3', sectionId: 'tj-1-3', difficulty: 'intermediate', kind: 'choice', stem: '$\\lim\\limits_{x\\to 0}\\dfrac{|x|}{x}$', options: ['$-1$', '不存在', '$0$', '$1$'], answer: 'B', analysis: ['左极限 $-1$、右极限 $1$，不相等，极限不存在。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-3-i4', sectionId: 'tj-1-3', difficulty: 'intermediate', kind: 'blank', stem: '$\\lim\\limits_{x\\to 1}\\dfrac{x^2-1}{x-1}=$', answer: '2', answerLatex: '2', analysis: ['约分得 $x+1\\to 2$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-3-a1', sectionId: 'tj-1-3', difficulty: 'advanced', kind: 'choice', stem: '设 $\\lim\\limits_{x\\to x_0}f(x)=A>0$，则在 $x_0$ 的某去心邻域内', options: ['$f(x)>0$', '$f(x)=0$', '符号不定', '$f(x)<0$'], answer: 'A', analysis: ['极限的局部保号性。'], source: '考研真题改编' },
  { id: 'q-tj-1-3-a2', sectionId: 'tj-1-3', difficulty: 'advanced', kind: 'blank', stem: '$\\lim\\limits_{x\\to 0}x\\sin\\dfrac{1}{x}=$', answer: '0', answerLatex: '0', analysis: ['无穷小 $x$ 乘以有界量 $\\sin(1/x)$ 仍为无穷小。'], source: '考研真题改编' },
]

const s14: Exercise[] = [
  { id: 'q-tj-1-4-b1', sectionId: 'tj-1-4', difficulty: 'basic', kind: 'choice', stem: '无穷小是指', options: ['数 $0$', '以 $0$ 为极限的变量', '很小的数', '负数'], answer: 'B', analysis: ['无穷小是极限为 $0$ 的变量，不是「很小的数」。'], source: '课程例题改编' },
  { id: 'q-tj-1-4-b2', sectionId: 'tj-1-4', difficulty: 'basic', kind: 'blank', stem: '当 $x\\to 0$ 时 $x^2$ 是无穷小，其极限为', answer: '0', answerLatex: '0', analysis: ['无穷小的极限为 $0$。'], source: '课程例题改编' },
  { id: 'q-tj-1-4-i1', sectionId: 'tj-1-4', difficulty: 'intermediate', kind: 'choice', stem: '无穷小与有界函数的乘积', options: ['是常数', '仍是无穷小', '不定', '是无穷大'], answer: 'B', analysis: ['无穷小×有界量仍为无穷小。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-4-i2', sectionId: 'tj-1-4', difficulty: 'intermediate', kind: 'choice', stem: '当 $x\\to 0$ 时 $\\dfrac{1}{x}$ 是', options: ['无穷大', '有界量', '常数', '无穷小'], answer: 'A', analysis: ['$\\dfrac{1}{x}\\to\\infty$，为无穷大。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-4-i3', sectionId: 'tj-1-4', difficulty: 'intermediate', kind: 'blank', stem: '有限个无穷小之和仍是____（填「无穷小」或「无穷大」）', answer: '无穷小', accept: ['无穷小量'], analysis: ['有限个无穷小之和仍为无穷小。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-4-i4', sectionId: 'tj-1-4', difficulty: 'intermediate', kind: 'choice', stem: '非零无穷大的倒数是', options: ['无穷小', '无意义', '无穷大', '常数'], answer: 'A', analysis: ['无穷大与无穷小互为倒数关系。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-4-a1', sectionId: 'tj-1-4', difficulty: 'advanced', kind: 'choice', stem: '当 $x\\to 0$ 时，下列为无穷大的是', options: ['$\\sin x$', '$x$', '$x^2$', '$\\dfrac{1}{x^2}$'], answer: 'D', analysis: ['$\\dfrac{1}{x^2}\\to+\\infty$，其余趋于 $0$。'], source: '考研真题改编' },
  { id: 'q-tj-1-4-a2', sectionId: 'tj-1-4', difficulty: 'advanced', kind: 'blank', stem: '$x\\to 0$ 时 $x\\sin\\dfrac{1}{x}$ 是无穷小，因为 $\\sin\\dfrac{1}{x}$ 是____（填「有界」或「无界」）函数', answer: '有界', accept: ['有界函数'], analysis: ['$|\\sin(1/x)|\\le 1$ 有界，无穷小乘有界量仍无穷小。'], source: '考研真题改编' },
]

const s15: Exercise[] = [
  { id: 'q-tj-1-5-b1', sectionId: 'tj-1-5', difficulty: 'basic', kind: 'choice', stem: '若 $\\lim f$ 与 $\\lim g$ 都存在，则 $\\lim[f+g]=$', options: ['不确定', '$\\lim f+\\lim g$', '$\\lim f-\\lim g$', '$\\lim f\\cdot\\lim g$'], answer: 'B', analysis: ['极限的加法法则。'], source: '课程例题改编' },
  { id: 'q-tj-1-5-b2', sectionId: 'tj-1-5', difficulty: 'basic', kind: 'blank', stem: '$\\lim\\limits_{x\\to 1}(x^2+2x)=$', answer: '3', answerLatex: '3', analysis: ['代入 $x=1$：$1+2=3$。'], source: '课程例题改编' },
  { id: 'q-tj-1-5-i1', sectionId: 'tj-1-5', difficulty: 'intermediate', kind: 'choice', stem: '极限四则运算法则的前提是', options: ['函数可导', '函数连续', '函数有界', '各部分极限存在'], answer: 'D', analysis: ['四则运算法则要求各极限存在（除法还要求分母极限非零）。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-5-i2', sectionId: 'tj-1-5', difficulty: 'intermediate', kind: 'blank', stem: '$\\lim\\limits_{x\\to 2}\\dfrac{x^2-4}{x-2}=$', answer: '4', answerLatex: '4', analysis: ['约分得 $x+2\\to 4$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-5-i3', sectionId: 'tj-1-5', difficulty: 'intermediate', kind: 'choice', stem: '$\\lim\\limits_{x\\to\\infty}\\dfrac{3x^2+1}{2x^2-5}=$', options: ['$\\dfrac{2}{3}$', '$0$', '$\\dfrac{3}{2}$', '$\\infty$'], answer: 'C', analysis: ['同阶多项式之比，极限为首项系数比 $\\dfrac{3}{2}$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-5-i4', sectionId: 'tj-1-5', difficulty: 'intermediate', kind: 'blank', stem: '$\\lim\\limits_{x\\to\\infty}\\dfrac{2x+1}{x-3}=$', answer: '2', answerLatex: '2', analysis: ['同除 $x$，极限为 $2$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-5-a1', sectionId: 'tj-1-5', difficulty: 'advanced', kind: 'choice', stem: '$\\lim\\limits_{x\\to\\infty}\\dfrac{x^2+1}{x+1}=$', options: ['$2$', '$1$', '$\\infty$', '$0$'], answer: 'C', analysis: ['分子次数高于分母，极限为 $\\infty$。'], source: '考研真题改编' },
  { id: 'q-tj-1-5-a2', sectionId: 'tj-1-5', difficulty: 'advanced', kind: 'choice', stem: '$\\lim\\limits_{x\\to 0}\\dfrac{\\sin 3x}{\\sin 2x}$ 等于', options: ['$\\dfrac{2}{3}$', '$1$', '$0$', '$\\dfrac{3}{2}$'], answer: 'D', answerLatex: '\\dfrac{3}{2}', analysis: ['等价无穷小 $\\sin 3x\\sim 3x$，$\\sin 2x\\sim 2x$，比值 $\\dfrac{3}{2}$。'], source: '考研真题改编' },
]

const s16: Exercise[] = [
  { id: 'q-tj-1-6-b1', sectionId: 'tj-1-6', difficulty: 'basic', kind: 'choice', stem: '第一个重要极限 $\\lim\\limits_{x\\to 0}\\dfrac{\\sin x}{x}=$', options: ['$1$', '$\\infty$', '$0$', '$e$'], answer: 'A', analysis: ['第一个重要极限值为 $1$。'], source: '课程例题改编' },
  { id: 'q-tj-1-6-b2', sectionId: 'tj-1-6', difficulty: 'basic', kind: 'blank', stem: '$\\lim\\limits_{x\\to\\infty}\\left(1+\\dfrac{1}{x}\\right)^x=$____（填字母）', answer: 'e', accept: [], answerLatex: 'e', analysis: ['第二个重要极限值为 $e$。'], source: '课程例题改编' },
  { id: 'q-tj-1-6-i1', sectionId: 'tj-1-6', difficulty: 'intermediate', kind: 'choice', stem: '夹逼准则要求', options: ['$f$ 单调', '$f$ 有界', '$g\\le f\\le h$ 且 $\\lim g=\\lim h$', '$f$ 连续'], answer: 'C', analysis: ['两侧函数极限相等时，中间函数极限存在且等于该值。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-6-i2', sectionId: 'tj-1-6', difficulty: 'intermediate', kind: 'blank', stem: '$\\lim\\limits_{x\\to 0}\\dfrac{\\sin 5x}{x}=$', answer: '5', answerLatex: '5', analysis: ['$\\dfrac{\\sin 5x}{x}=5\\cdot\\dfrac{\\sin 5x}{5x}\\to 5$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-6-i3', sectionId: 'tj-1-6', difficulty: 'intermediate', kind: 'choice', stem: '$\\lim\\limits_{x\\to 0}(1+x)^{1/x}=$', options: ['$1$', '$\\infty$', '$e$', '$0$'], answer: 'C', analysis: ['第二个重要极限的等价形式。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-6-i4', sectionId: 'tj-1-6', difficulty: 'intermediate', kind: 'blank', stem: '$\\lim\\limits_{x\\to 0}\\dfrac{\\tan x}{x}=$', answer: '1', answerLatex: '1', analysis: ['$\\dfrac{\\tan x}{x}=\\dfrac{\\sin x}{x}\\cdot\\dfrac{1}{\\cos x}\\to 1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-6-a1', sectionId: 'tj-1-6', difficulty: 'advanced', kind: 'choice', stem: '$\\lim\\limits_{x\\to\\infty}\\left(1+\\dfrac{2}{x}\\right)^x=$', options: ['$e^2$', '$e$', '$1$', '$2e$'], answer: 'A', analysis: ['$\\left(1+\\dfrac{2}{x}\\right)^x=\\left[\\left(1+\\dfrac{2}{x}\\right)^{x/2}\\right]^2\\to e^2$。'], source: '考研真题改编' },
  { id: 'q-tj-1-6-a2', sectionId: 'tj-1-6', difficulty: 'advanced', kind: 'choice', stem: '设 $x_1=\\sqrt{2}$，$x_{n+1}=\\sqrt{2x_n}$（$n=1,2,\\cdots$），则 $\\lim\\limits_{n\\to\\infty}x_n$ 等于', options: ['$1$', '$\\sqrt{2}$', '$2$', '$4$'], answer: 'C', answerLatex: '2', analysis: ['先证有界：$0<x_n<2$，且 $x_{n+1}^2-x_n^2=2x_n-x_n^2=x_n(2-x_n)>0$，故 $\\{x_n\\}$ 单调递增且有上界 $2$。', '由单调有界准则极限存在，设极限为 $A$，则 $A=\\sqrt{2A}$，解得 $A=0$ 或 $A=2$；因 $x_n\\ge\\sqrt{2}$，故 $A=2$。'], source: '考研真题结构变式 · 原创' },
]

const s17: Exercise[] = [
  { id: 'q-tj-1-7-b1', sectionId: 'tj-1-7', difficulty: 'basic', kind: 'choice', stem: '$x\\to 0$ 时 $\\sin x$ 与 $x$ 是', options: ['低阶无穷小', '同阶但不等价', '等价无穷小', '高阶无穷小'], answer: 'C', analysis: ['$\\lim\\dfrac{\\sin x}{x}=1$，故等价。'], source: '课程例题改编' },
  { id: 'q-tj-1-7-b2', sectionId: 'tj-1-7', difficulty: 'basic', kind: 'blank', stem: '$x\\to 0$ 时 $1-\\cos x\\sim\\dfrac{x^2}{2}$，故 $1-\\cos x$ 是 $x$ 的____阶无穷小（填数字）', answer: '2', answerLatex: '2', analysis: ['与 $x^2$ 同阶，故为 $2$ 阶。'], source: '课程例题改编' },
  { id: 'q-tj-1-7-i1', sectionId: 'tj-1-7', difficulty: 'intermediate', kind: 'choice', stem: '$x\\to 0$ 时 $\\tan x-x$ 是 $x$ 的', options: ['高阶无穷小', '低阶无穷小', '同阶无穷小', '等价无穷小'], answer: 'A', analysis: ['$\\tan x-x\\sim\\dfrac{x^3}{3}$，是比 $x$ 高阶的无穷小。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-7-i2', sectionId: 'tj-1-7', difficulty: 'intermediate', kind: 'blank', stem: '$x\\to 0$ 时 $\\ln(1+x)$ 等价于____', answer: 'x', accept: [], answerLatex: 'x', analysis: ['常用等价无穷小 $\\ln(1+x)\\sim x$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-7-i3', sectionId: 'tj-1-7', difficulty: 'intermediate', kind: 'choice', stem: '等价无穷小替换通常适用于', options: ['仅常数', '加减项', '乘除因子', '任意位置'], answer: 'C', analysis: ['等价替换一般只用于乘除因子，加减需谨慎。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-7-i4', sectionId: 'tj-1-7', difficulty: 'intermediate', kind: 'blank', stem: '$x\\to 0$ 时 $e^x-1$ 等价于____', answer: 'x', accept: [], answerLatex: 'x', analysis: ['常用等价无穷小 $e^x-1\\sim x$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-7-a1', sectionId: 'tj-1-7', difficulty: 'advanced', kind: 'choice', stem: '$\\lim\\limits_{x\\to 0}\\dfrac{\\tan x-\\sin x}{x^3}=$', options: ['$\\dfrac{1}{2}$', '$1$', '$\\dfrac{1}{3}$', '$0$'], answer: 'A', analysis: ['$\\tan x-\\sin x=\\sin x\\cdot\\dfrac{1-\\cos x}{\\cos x}\\sim x\\cdot\\dfrac{x^2}{2}=\\dfrac{x^3}{2}$，极限 $\\dfrac{1}{2}$。'], source: '考研真题改编' },
  { id: 'q-tj-1-7-a2', sectionId: 'tj-1-7', difficulty: 'advanced', kind: 'choice', stem: '$x\\to 0$ 时 $(1+x)^a-1$ 的等价无穷小是', options: ['$\\dfrac{x}{a}$', '$ax$', '$a+x$', '$x^a$'], answer: 'B', answerLatex: 'ax', analysis: ['常用等价无穷小 $(1+x)^a-1\\sim ax$。'], source: '考研真题改编' },
]

const s18: Exercise[] = [
  { id: 'q-tj-1-8-b1', sectionId: 'tj-1-8', difficulty: 'basic', kind: 'choice', stem: '$f$ 在 $x_0$ 连续要求 $\\lim\\limits_{x\\to x_0}f(x)=$', options: ['$0$', '$f\'(x_0)$', '$\\infty$', '$f(x_0)$'], answer: 'D', analysis: ['连续定义：极限值等于函数值。'], source: '课程例题改编' },
  { id: 'q-tj-1-8-b2', sectionId: 'tj-1-8', difficulty: 'basic', kind: 'blank', stem: '$f(x)=x^2$ 在 $x=1$ 连续，则 $\\lim\\limits_{x\\to 1}f(x)=$', answer: '1', answerLatex: '1', analysis: ['连续故极限等于 $f(1)=1$。'], source: '课程例题改编' },
  { id: 'q-tj-1-8-i1', sectionId: 'tj-1-8', difficulty: 'intermediate', kind: 'choice', stem: '第一类间断点的特征是', options: ['左、右极限都存在', '为振荡间断', '为无穷间断', '至少一个单侧极限不存在'], answer: 'A', analysis: ['第一类间断点：左右极限均存在（可去或跳跃）。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-8-i2', sectionId: 'tj-1-8', difficulty: 'intermediate', kind: 'choice', stem: '$f(x)=\\dfrac{\\sin x}{x}$ 在 $x=0$ 处（未定义）是', options: ['连续点', '可去间断点', '跳跃间断点', '无穷间断点'], answer: 'B', analysis: ['$\\lim\\limits_{x\\to 0}\\dfrac{\\sin x}{x}=1$ 存在但 $f(0)$ 无定义，为可去间断点。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-8-i3', sectionId: 'tj-1-8', difficulty: 'intermediate', kind: 'blank', stem: '$f(x)=\\dfrac{1}{x}$ 在 $x=0$ 是第____类间断点（填「一」或「二」）', answer: '二', accept: ['2', '二类'], analysis: ['$x=0$ 为无穷间断点，属第二类。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-8-i4', sectionId: 'tj-1-8', difficulty: 'intermediate', kind: 'choice', stem: '跳跃间断点满足', options: ['左右极限存在但不相等', '极限为无穷', '左右极限不存在', '左右极限相等'], answer: 'A', analysis: ['跳跃间断点：左右极限存在但不等。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-8-a1', sectionId: 'tj-1-8', difficulty: 'advanced', kind: 'choice', stem: '$f(x)=\\begin{cases}x,&x<0\\\\x+1,&x\\ge 0\\end{cases}$ 在 $x=0$ 处', options: ['跳跃间断', '可去间断', '连续', '无穷间断'], answer: 'A', analysis: ['左极限 $0$、右极限 $1$，存在但不等，为跳跃间断。'], source: '考研真题改编' },
  { id: 'q-tj-1-8-a2', sectionId: 'tj-1-8', difficulty: 'advanced', kind: 'blank', stem: '$f(x)=\\dfrac{x^2-1}{x-1}$ 在 $x=1$ 为可去间断，补充定义 $f(1)=$____ 使其连续', answer: '2', answerLatex: '2', analysis: ['$\\lim\\limits_{x\\to 1}(x+1)=2$，令 $f(1)=2$ 即连续。'], source: '考研真题改编' },
]

const s19: Exercise[] = [
  { id: 'q-tj-1-9-b1', sectionId: 'tj-1-9', difficulty: 'basic', kind: 'choice', stem: '初等函数在其定义区间内', options: ['有界', '连续', '单调', '可导'], answer: 'B', analysis: ['初等函数在定义区间内必连续。'], source: '课程例题改编' },
  { id: 'q-tj-1-9-b2', sectionId: 'tj-1-9', difficulty: 'basic', kind: 'blank', stem: '$\\lim\\limits_{x\\to 0}e^x=$', answer: '1', answerLatex: '1', analysis: ['$e^x$ 连续，代入得 $e^0=1$。'], source: '课程例题改编' },
  { id: 'q-tj-1-9-i1', sectionId: 'tj-1-9', difficulty: 'intermediate', kind: 'choice', stem: '连续函数的复合函数', options: ['必间断', '仍连续', '必可导', '不一定连续'], answer: 'B', analysis: ['连续函数的复合仍连续。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-9-i2', sectionId: 'tj-1-9', difficulty: 'intermediate', kind: 'blank', stem: '$\\lim\\limits_{x\\to\\pi/2}\\sin x=$', answer: '1', answerLatex: '1', analysis: ['$\\sin x$ 连续，$\\sin\\dfrac{\\pi}{2}=1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-9-i3', sectionId: 'tj-1-9', difficulty: 'intermediate', kind: 'choice', stem: '两个连续函数之和', options: ['连续', '必可导', '间断', '不一定连续'], answer: 'A', analysis: ['连续函数的和仍连续。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-9-i4', sectionId: 'tj-1-9', difficulty: 'intermediate', kind: 'blank', stem: '$\\lim\\limits_{x\\to 1}(x^2+1)=$', answer: '2', answerLatex: '2', analysis: ['多项式连续，代入得 $2$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-9-a1', sectionId: 'tj-1-9', difficulty: 'advanced', kind: 'choice', stem: '利用连续性，$\\lim\\limits_{x\\to 0}(1+x)^{1/x}=$', options: ['$0$', '$e$', '$\\infty$', '$1$'], answer: 'B', analysis: ['第二个重要极限，值为 $e$。'], source: '考研真题改编' },
  { id: 'q-tj-1-9-a2', sectionId: 'tj-1-9', difficulty: 'advanced', kind: 'blank', stem: '$\\lim\\limits_{x\\to 0}\\cos(\\sin x)=$', answer: '1', answerLatex: '1', analysis: ['复合连续，$\\cos(\\sin 0)=\\cos 0=1$。'], source: '考研真题改编' },
]

const s110: Exercise[] = [
  { id: 'q-tj-1-10-b1', sectionId: 'tj-1-10', difficulty: 'basic', kind: 'choice', stem: '闭区间上的连续函数必有', options: ['最大值与最小值', '周期', '零点', '导数'], answer: 'A', analysis: ['最值定理：闭区间连续函数必取得最大、最小值。', '连续函数未必有零点（如 $f(x)\\equiv1$），也未必可导。'], source: '课程例题改编' },
  { id: 'q-tj-1-10-b2', sectionId: 'tj-1-10', difficulty: 'basic', kind: 'blank', stem: '零点定理：若 $f(a)f(b)<0$，则 $(a,b)$ 内至少有____个零点', answer: '1', answerLatex: '1', analysis: ['零点定理保证至少一个零点。'], source: '课程例题改编' },
  { id: 'q-tj-1-10-i1', sectionId: 'tj-1-10', difficulty: 'intermediate', kind: 'choice', stem: '介值定理说明连续函数能取到', options: ['仅最小值', '最大值与最小值之间的一切值', '仅最大值', '任意实数'], answer: 'B', analysis: ['介值定理：取到最值之间的所有中间值。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-10-i2', sectionId: 'tj-1-10', difficulty: 'intermediate', kind: 'choice', stem: '闭区间上的连续函数必', options: ['可导', '有界', '单调', '无界'], answer: 'B', analysis: ['有界性定理：闭区间连续函数必有界。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-10-i3', sectionId: 'tj-1-10', difficulty: 'intermediate', kind: 'blank', stem: '$f(x)=x-1$ 在 $[0,2]$ 上，$f(0)=-1,\\ f(2)=1$，其零点 $x=$', answer: '1', answerLatex: '1', analysis: ['$x-1=0$ 得 $x=1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-10-i4', sectionId: 'tj-1-10', difficulty: 'intermediate', kind: 'choice', stem: '闭区间上的连续函数', options: ['必单调', '必可导', '必一致连续', '不一定一致连续'], answer: 'C', analysis: ['Cantor 定理：闭区间连续函数必一致连续。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-1-10-a1', sectionId: 'tj-1-10', difficulty: 'advanced', kind: 'proof', stem: '用零点定理证明：方程 $x^3-4x^2+1=0$ 在 $(0,1)$ 内至少有一个实根。', hint: ['令 $f(x)=x^3-4x^2+1$，计算 $f(0)$ 与 $f(1)$。', '验证 $f(0)f(1)<0$ 且 $f$ 连续。'], solution: ['令 $f(x)=x^3-4x^2+1$，$f$ 在 $[0,1]$ 连续。', '$f(0)=1>0$，$f(1)=1-4+1=-2<0$，故 $f(0)f(1)<0$。', '由零点定理，存在 $\\xi\\in(0,1)$ 使 $f(\\xi)=0$，即方程在 $(0,1)$ 内至少有一实根。'], analysis: ['零点定理是证明方程根存在性的基本工具。'], source: '考研真题改编' },
  { id: 'q-tj-1-10-a2', sectionId: 'tj-1-10', difficulty: 'advanced', kind: 'choice', stem: '$f$ 在 $[a,b]$ 连续，$f(a)<0,\\ f(b)>0$，则', options: ['恒负', '无零点', '恒正', '$(a,b)$ 内存在零点'], answer: 'D', analysis: ['端点异号，由零点定理存在零点。'], source: '考研真题改编' },
]

export const ch1: Exercise[] = [...s11, ...s12, ...s13, ...s14, ...s15, ...s16, ...s17, ...s18, ...s19, ...s110]