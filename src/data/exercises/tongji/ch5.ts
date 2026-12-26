import type { Exercise } from '../types'

const s51: Exercise[] = [
  { id: 'q-tj-5-1-b1', sectionId: 'tj-5-1', difficulty: 'basic', kind: 'choice', stem: '当 $f(x)\\ge 0$ 时，$\\int_a^b f(x)\\,dx$ 的几何意义是', options: ['曲边梯形面积', '体积', '弧长', '切线斜率'], answer: 'A', analysis: ['非负函数定积分等于曲边梯形面积。'], source: '课程例题改编' },
  { id: 'q-tj-5-1-b2', sectionId: 'tj-5-1', difficulty: 'basic', kind: 'choice', stem: '$\\int_a^b 1\\,dx$ 等于', options: ['$1$', '$a-b$', '$b-a$', '$ab$'], answer: 'C', answerLatex: 'b-a', analysis: ['等于区间长度 $b-a$。'], source: '课程例题改编' },
  { id: 'q-tj-5-1-i1', sectionId: 'tj-5-1', difficulty: 'intermediate', kind: 'choice', stem: '$\\int_a^b f(x)\\,dx+\\int_b^c f(x)\\,dx=$', options: ['$\\int_a^c f(x)\\,dx$', '$\\int_a^b f(x)\\,dx$', '$\\int_b^c f(x)\\,dx$', '$0$'], answer: 'A', analysis: ['区间可加性。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-5-1-i2', sectionId: 'tj-5-1', difficulty: 'intermediate', kind: 'choice', stem: '$\\int_0^1 x\\,dx$ 等于', options: ['$2$', '$1$', '$\\dfrac{1}{2}$', '$\\dfrac{1}{3}$'], answer: 'C', answerLatex: '\\dfrac{1}{2}', analysis: ['三角形面积 $\\dfrac{1}{2}$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-5-1-i3', sectionId: 'tj-5-1', difficulty: 'intermediate', kind: 'choice', stem: '若 $f(x)\\ge 0$ 且 $a<b$，则 $\\int_a^b f(x)\\,dx$', options: ['符号不定', '$=0$', '$\\le 0$', '$\\ge 0$'], answer: 'D', analysis: ['保号性。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-5-1-i4', sectionId: 'tj-5-1', difficulty: 'intermediate', kind: 'blank', stem: '$\\int_{-1}^1 x^3\\,dx=$', answer: '0', answerLatex: '0', analysis: ['奇函数对称区间积分为 $0$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-5-1-a1', sectionId: 'tj-5-1', difficulty: 'advanced', kind: 'choice', stem: '积分中值定理：存在 $\\xi\\in[a,b]$ 使 $\\int_a^b f(x)\\,dx=$', options: ['$f(\\xi)(b-a)$', '$f(\\xi)$', '$0$', '$f\'(\\xi)(b-a)$'], answer: 'A', analysis: ['连续函数积分等于某点函数值乘区间长。'], source: '考研真题改编' },
  { id: 'q-tj-5-1-a2', sectionId: 'tj-5-1', difficulty: 'advanced', kind: 'choice', stem: '$\\int_{-2}^2 (x^3+x^2)\\,dx$ 等于', options: ['$\\dfrac{8}{3}$', '$0$', '$\\dfrac{16}{3}$', '$\\dfrac{32}{3}$'], answer: 'C', answerLatex: '\\dfrac{16}{3}', analysis: ['奇部为 $0$，偶部 $2\\int_0^2 x^2 dx=\\dfrac{16}{3}$。'], source: '考研真题改编' },
]

const s52: Exercise[] = [
  { id: 'q-tj-5-2-b1', sectionId: 'tj-5-2', difficulty: 'basic', kind: 'choice', stem: 'Newton-Leibniz 公式 $\\int_a^b f(x)\\,dx=$（$F\'=f$）', options: ['$F(b)-F(a)$', '$f(b)-f(a)$', '$F(b)+F(a)$', '$F(a)-F(b)$'], answer: 'A', analysis: ['微积分基本定理。'], source: '课程例题改编' },
  { id: 'q-tj-5-2-b2', sectionId: 'tj-5-2', difficulty: 'basic', kind: 'blank', stem: '$\\int_0^1 2x\\,dx=$', answer: '1', answerLatex: '1', analysis: ['$[x^2]_0^1=1$。'], source: '课程例题改编' },
  { id: 'q-tj-5-2-i1', sectionId: 'tj-5-2', difficulty: 'intermediate', kind: 'choice', stem: '$\\dfrac{d}{dx}\\int_0^x \\sin t\\,dt=$', options: ['$\\sin x+C$', '$-\\cos x$', '$\\sin x$', '$\\cos x$'], answer: 'C', analysis: ['变上限积分求导得被积函数。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-5-2-i2', sectionId: 'tj-5-2', difficulty: 'intermediate', kind: 'blank', stem: '$\\int_1^e \\dfrac{1}{x}\\,dx=$', answer: '1', answerLatex: '1', analysis: ['$[\\ln x]_1^e=1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-5-2-i3', sectionId: 'tj-5-2', difficulty: 'intermediate', kind: 'choice', stem: '$\\dfrac{d}{dx}\\int_0^{x^2} f(t)\\,dt=$', options: ['$f(x^2)$', '$f(x^2)\\cdot 2x$', '$f(x)$', '$2x f(x)$'], answer: 'B', analysis: ['复合上限求导。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-5-2-i4', sectionId: 'tj-5-2', difficulty: 'intermediate', kind: 'blank', stem: '$\\int_0^{\\pi/2}\\cos x\\,dx=$', answer: '1', answerLatex: '1', analysis: ['$[\\sin x]_0^{\\pi/2}=1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-5-2-a1', sectionId: 'tj-5-2', difficulty: 'advanced', kind: 'choice', stem: '$\\dfrac{d}{dx}\\int_x^{x^2} f(t)\\,dt=$', options: ['$f(x^2)\\cdot 2x$', '$f(x^2)\\cdot 2x-f(x)$', '$f(x)$', '$f(x^2)-f(x)$'], answer: 'B', analysis: ['上下限均含 $x$，分别求导相减。'], source: '考研真题改编' },
  { id: 'q-tj-5-2-a2', sectionId: 'tj-5-2', difficulty: 'advanced', kind: 'blank', stem: '设 $F(x)=\\int_0^x e^{t^2}\\,dt$，则 $F\'(0)=$', answer: '1', answerLatex: '1', analysis: ['$F\'(x)=e^{x^2}$，$F\'(0)=1$。'], source: '考研真题改编' },
]

const s53: Exercise[] = [
  { id: 'q-tj-5-3-b1', sectionId: 'tj-5-3', difficulty: 'basic', kind: 'choice', stem: '定积分换元积分时须', options: ['换元同时换积分限', '只换限', '都不变', '只换元不换限'], answer: 'A', analysis: ['定积分换元后积分限相应改变。'], source: '课程例题改编' },
  { id: 'q-tj-5-3-b2', sectionId: 'tj-5-3', difficulty: 'basic', kind: 'choice', stem: '$\\int_0^1 x^2\\,dx$ 等于', options: ['$1$', '$\\dfrac{1}{3}$', '$\\dfrac{1}{2}$', '$\\dfrac{2}{3}$'], answer: 'B', answerLatex: '\\dfrac{1}{3}', analysis: ['$[x^3/3]_0^1=\\dfrac{1}{3}$。'], source: '课程例题改编' },
  { id: 'q-tj-5-3-i1', sectionId: 'tj-5-3', difficulty: 'intermediate', kind: 'blank', stem: '$\\int_0^{\\pi/2}\\sin x\\,dx=$', answer: '1', answerLatex: '1', analysis: ['$[-\\cos x]_0^{\\pi/2}=1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-5-3-i2', sectionId: 'tj-5-3', difficulty: 'intermediate', kind: 'choice', stem: '$f$ 为奇函数，则 $\\int_{-a}^a f(x)\\,dx=$', options: ['$0$', '$2\\int_0^a f(x)\\,dx$', '不定', '$\\int_0^a f(x)\\,dx$'], answer: 'A', analysis: ['奇函数对称区间积分为 $0$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-5-3-i3', sectionId: 'tj-5-3', difficulty: 'intermediate', kind: 'blank', stem: '$\\int_0^1 xe^x\\,dx=$', answer: '1', answerLatex: '1', analysis: ['分部积分：$[xe^x-e^x]_0^1=1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-5-3-i4', sectionId: 'tj-5-3', difficulty: 'intermediate', kind: 'choice', stem: '$f$ 为偶函数，则 $\\int_{-a}^a f(x)\\,dx=$', options: ['$\\int_0^a f(x)\\,dx$', '$4\\int_0^a f(x)\\,dx$', '$2\\int_0^a f(x)\\,dx$', '$0$'], answer: 'C', analysis: ['偶函数对称区间积分为半区间 $2$ 倍。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-5-3-a1', sectionId: 'tj-5-3', difficulty: 'advanced', kind: 'choice', stem: '定积分 $\\int_0^{\\pi} x\\sin x\\,dx$ 的值为', options: ['$2\\pi$', '$\\pi$', '$0$', '$\\dfrac{\\pi}{2}$'], answer: 'B', analysis: ['分部积分：$\\int_0^{\\pi} x\\sin x\\,dx=[-x\\cos x+\\sin x]_0^{\\pi}$。', '上限 $\\pi$ 代入得 $-\\pi\\cos\\pi+\\sin\\pi=\\pi$，下限 $0$ 代入得 $0$，故值为 $\\pi$。'], source: '考研真题改编' },
  { id: 'q-tj-5-3-a2', sectionId: 'tj-5-3', difficulty: 'advanced', kind: 'choice', stem: '$\\int_0^1\\sqrt{1-x^2}\\,dx=$', options: ['$\\pi$', '$\\dfrac{\\pi}{4}$', '$\\dfrac{\\pi}{2}$', '$\\dfrac{1}{2}$'], answer: 'B', analysis: ['单位圆第一象限面积 $\\dfrac{\\pi}{4}$。'], source: '考研真题改编' },
]

const s54: Exercise[] = [
  { id: 'q-tj-5-4-b1', sectionId: 'tj-5-4', difficulty: 'basic', kind: 'choice', stem: '$\\int_1^{+\\infty} f(x)\\,dx$ 定义为', options: ['$\\lim\\limits_{b\\to+\\infty}\\int_1^b f(x)\\,dx$', '直接代入 $\\infty$', '$0$', '$f(+\\infty)$'], answer: 'A', analysis: ['无穷限反常积分用极限定义。'], source: '课程例题改编' },
  { id: 'q-tj-5-4-b2', sectionId: 'tj-5-4', difficulty: 'basic', kind: 'blank', stem: '$\\int_1^{+\\infty}\\dfrac{1}{x^2}\\,dx=$', answer: '1', answerLatex: '1', analysis: ['$[-1/x]_1^{+\\infty}=1$。'], source: '课程例题改编' },
  { id: 'q-tj-5-4-i1', sectionId: 'tj-5-4', difficulty: 'intermediate', kind: 'choice', stem: '$\\int_1^{+\\infty}\\dfrac{1}{x^p}\\,dx$ 收敛当且仅当', options: ['$p>0$', '$p<1$', '$p=1$', '$p>1$'], answer: 'D', analysis: ['无穷限 $p$-积分：$p>1$ 收敛。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-5-4-i2', sectionId: 'tj-5-4', difficulty: 'intermediate', kind: 'blank', stem: '$\\int_0^{+\\infty} e^{-x}\\,dx=$', answer: '1', answerLatex: '1', analysis: ['$[-e^{-x}]_0^{+\\infty}=1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-5-4-i3', sectionId: 'tj-5-4', difficulty: 'intermediate', kind: 'choice', stem: '瑕积分 $\\int_0^1\\dfrac{1}{x^p}\\,dx$（瑕点 $0$）收敛当且仅当', options: ['$p=1$', '$p<1$', '$p>1$', '$p<0$'], answer: 'B', analysis: ['瑕积分 $p<1$ 收敛。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-5-4-i4', sectionId: 'tj-5-4', difficulty: 'intermediate', kind: 'blank', stem: '$\\int_0^1\\dfrac{1}{\\sqrt{x}}\\,dx=$', answer: '2', answerLatex: '2', analysis: ['$[2\\sqrt{x}]_0^1=2$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-5-4-a1', sectionId: 'tj-5-4', difficulty: 'advanced', kind: 'choice', stem: 'Gauss 积分 $\\int_0^{+\\infty} e^{-x^2}\\,dx=$', options: ['$\\sqrt{\\pi}$', '$1$', '$\\dfrac{\\sqrt{\\pi}}{2}$', '$\\dfrac{\\pi}{2}$'], answer: 'C', analysis: ['Gauss 积分值为 $\\dfrac{\\sqrt{\\pi}}{2}$。'], source: '考研真题改编' },
  { id: 'q-tj-5-4-a2', sectionId: 'tj-5-4', difficulty: 'advanced', kind: 'blank', stem: '$\\int_0^1 \\ln x\\,dx=$', answer: '-1', answerLatex: '-1', analysis: ['分部积分：$[x\\ln x-x]_0^1=-1$。'], source: '考研真题改编' },
]

const s55: Exercise[] = [
  { id: 'q-tj-5-5-b1', sectionId: 'tj-5-5', difficulty: 'basic', kind: 'choice', stem: '$\\Gamma$ 函数定义为 $\\Gamma(s)=$', options: ['$\\int_0^{+\\infty} e^{-x}\\,dx$', '$s!$', '$\\int_0^{+\\infty} x^{s-1}e^{-x}\\,dx$', '$\\int_0^1 x^s\\,dx$'], answer: 'C', analysis: ['$\\Gamma(s)=\\int_0^{+\\infty}x^{s-1}e^{-x}dx\\ (s>0)$。'], source: '课程例题改编' },
  { id: 'q-tj-5-5-b2', sectionId: 'tj-5-5', difficulty: 'basic', kind: 'blank', stem: '$\\Gamma(1)=$', answer: '1', answerLatex: '1', analysis: ['$\\Gamma(1)=\\int_0^{+\\infty}e^{-x}dx=1$。'], source: '课程例题改编' },
  { id: 'q-tj-5-5-i1', sectionId: 'tj-5-5', difficulty: 'intermediate', kind: 'choice', stem: '$\\Gamma(s+1)=$', options: ['$s!$', '$(s+1)\\Gamma(s)$', '$s\\Gamma(s)$', '$\\Gamma(s)$'], answer: 'C', analysis: ['递推公式 $\\Gamma(s+1)=s\\Gamma(s)$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-5-5-i2', sectionId: 'tj-5-5', difficulty: 'intermediate', kind: 'choice', stem: '$\\Gamma(n+1)$ 等于', options: ['$\\Gamma(n)$', '$(n+1)!$', '$n$', '$n!$'], answer: 'D', answerLatex: 'n!', analysis: ['$\\Gamma(n+1)=n!$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-5-5-i3', sectionId: 'tj-5-5', difficulty: 'intermediate', kind: 'choice', stem: '比较审敛法用于判断', options: ['函数值', '反常积分的敛散性', '导数', '换元'], answer: 'B', analysis: ['比较审敛法判别反常积分敛散性。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-5-5-i4', sectionId: 'tj-5-5', difficulty: 'intermediate', kind: 'blank', stem: '$\\Gamma(3)=$', answer: '2', answerLatex: '2', analysis: ['$\\Gamma(3)=2!=2$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-5-5-a1', sectionId: 'tj-5-5', difficulty: 'advanced', kind: 'choice', stem: '$\\Gamma\\!\\left(\\dfrac{1}{2}\\right)=$', options: ['$\\sqrt{\\pi}$', '$\\pi$', '$1$', '$2\\sqrt{\\pi}$'], answer: 'A', analysis: ['著名结果 $\\Gamma(1/2)=\\sqrt{\\pi}$。'], source: '考研真题改编' },
  { id: 'q-tj-5-5-a2', sectionId: 'tj-5-5', difficulty: 'advanced', kind: 'blank', stem: '$\\int_0^{+\\infty} xe^{-x}\\,dx=$（即 $\\Gamma(2)$）', answer: '1', answerLatex: '1', analysis: ['$\\Gamma(2)=1!=1$。'], source: '考研真题改编' },
]

export const ch5: Exercise[] = [...s51, ...s52, ...s53, ...s54, ...s55]