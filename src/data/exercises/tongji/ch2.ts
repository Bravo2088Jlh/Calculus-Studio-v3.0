import type { Exercise } from '../types'

const s21: Exercise[] = [
  { id: 'q-tj-2-1-b1', sectionId: 'tj-2-1', difficulty: 'basic', kind: 'choice', stem: '$f\'(x_0)$ 的几何意义是曲线在该点的', options: ['面积', '法线斜率', '曲率', '切线斜率'], answer: 'D', analysis: ['导数等于切线斜率。'], source: '课程例题改编' },
  { id: 'q-tj-2-1-b2', sectionId: 'tj-2-1', difficulty: 'basic', kind: 'blank', stem: '$f(x)=x^2$，则 $f\'(2)=$', answer: '4', answerLatex: '4', analysis: ['$f\'(x)=2x$，$f\'(2)=4$。'], source: '课程例题改编' },
  { id: 'q-tj-2-1-i1', sectionId: 'tj-2-1', difficulty: 'intermediate', kind: 'choice', stem: '$f(x)=|x|$ 在 $x=0$ 处', options: ['可导', '连续但不可导', '不连续', '极限不存在'], answer: 'B', analysis: ['左导数 $-1$、右导数 $1$ 不等，连续但不可导。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-2-1-i2', sectionId: 'tj-2-1', difficulty: 'intermediate', kind: 'blank', stem: '$f(x)=\\sin x$，则 $f\'(0)=$', answer: '1', answerLatex: '1', analysis: ['$f\'(x)=\\cos x$，$f\'(0)=1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-2-1-i3', sectionId: 'tj-2-1', difficulty: 'intermediate', kind: 'choice', stem: '关于可导与连续，正确的是', options: ['二者等价', '连续必可导', '可导必连续', '二者无关'], answer: 'C', analysis: ['可导必连续，但连续未必可导。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-2-1-i4', sectionId: 'tj-2-1', difficulty: 'intermediate', kind: 'blank', stem: '曲线 $y=x^3$ 在 $x=1$ 处的切线斜率为', answer: '3', answerLatex: '3', analysis: ['$y\'=3x^2$，$x=1$ 时为 $3$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-2-1-a1', sectionId: 'tj-2-1', difficulty: 'advanced', kind: 'choice', stem: '设 $f(x)=x|x|$，则 $f\'(0)=$', options: ['$0$', '$1$', '不存在', '$-1$'], answer: 'A', analysis: ['$\\dfrac{f(h)}{h}=|h|\\to 0$，故 $f\'(0)=0$。'], source: '考研真题改编' },
  { id: 'q-tj-2-1-a2', sectionId: 'tj-2-1', difficulty: 'advanced', kind: 'blank', stem: '设 $f\'(x_0)=3$，则 $\\lim\\limits_{h\\to 0}\\dfrac{f(x_0+2h)-f(x_0)}{h}=$', answer: '6', answerLatex: '6', analysis: ['该极限 $=2f\'(x_0)=6$。'], source: '考研真题改编' },
]

const s22: Exercise[] = [
  { id: 'q-tj-2-2-b1', sectionId: 'tj-2-2', difficulty: 'basic', kind: 'choice', stem: '$(x^4)\'=$', options: ['$x^3$', '$4x^3$', '$4x$', '$\\dfrac{x^4}{4}$'], answer: 'B', analysis: ['$(x^n)\'=nx^{n-1}$。'], source: '课程例题改编' },
  { id: 'q-tj-2-2-b2', sectionId: 'tj-2-2', difficulty: 'basic', kind: 'choice', stem: '$(\\cos x)\'$ 等于', options: ['$\\sin x$', '$\\cos x$', '$-\\cos x$', '$-\\sin x$'], answer: 'D', answerLatex: '-\\sin x', analysis: ['$(\\cos x)\'=-\\sin x$。'], source: '课程例题改编' },
  { id: 'q-tj-2-2-i1', sectionId: 'tj-2-2', difficulty: 'intermediate', kind: 'choice', stem: '$(xe^x)\'=$', options: ['$xe^x+1$', '$e^x$', '$(x+1)e^x$', '$xe^x$'], answer: 'C', analysis: ['乘法法则：$e^x+xe^x=(x+1)e^x$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-2-2-i2', sectionId: 'tj-2-2', difficulty: 'intermediate', kind: 'blank', stem: '设 $y=e^{3x}$，则 $y\'(0)=$', answer: '3', answerLatex: '3', analysis: ['$y\'=3e^{3x}$，$y\'(0)=3$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-2-2-i3', sectionId: 'tj-2-2', difficulty: 'intermediate', kind: 'choice', stem: '$\\left(\\dfrac{\\sin x}{x}\\right)\'=$', options: ['$\\dfrac{\\cos x}{x}$', '$\\dfrac{\\sin x}{x^2}$', '$\\dfrac{\\sin x-x\\cos x}{x^2}$', '$\\dfrac{x\\cos x-\\sin x}{x^2}$'], answer: 'D', analysis: ['除法法则：$\\dfrac{x\\cos x-\\sin x}{x^2}$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-2-2-i4', sectionId: 'tj-2-2', difficulty: 'intermediate', kind: 'blank', stem: '设 $y=\\ln(2x)$，则 $y\'(1)=$', answer: '1', answerLatex: '1', analysis: ['$y\'=\\dfrac{1}{x}$，$y\'(1)=1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-2-2-a1', sectionId: 'tj-2-2', difficulty: 'advanced', kind: 'choice', stem: '设 $y=f(x^2)$，$f$ 可导，则 $y\'=$', options: ['$f\'(2x)$', '$2x f\'(x^2)$', '$f\'(x^2)$', '$2x f(x^2)$'], answer: 'B', analysis: ['链式法则：$y\'=f\'(x^2)\\cdot 2x$。'], source: '考研真题改编' },
  { id: 'q-tj-2-2-a2', sectionId: 'tj-2-2', difficulty: 'advanced', kind: 'blank', stem: '设 $y=x^x\\ (x>0)$，则 $y\'(1)=$', answer: '1', answerLatex: '1', analysis: ['$y\'=x^x(\\ln x+1)$，$y\'(1)=1$。'], source: '考研真题改编' },
]

const s23: Exercise[] = [
  { id: 'q-tj-2-3-b1', sectionId: 'tj-2-3', difficulty: 'basic', kind: 'choice', stem: '$(e^x)\'\'=$', options: ['$xe^x$', '$-e^x$', '$0$', '$e^x$'], answer: 'D', analysis: ['$e^x$ 各阶导数均为 $e^x$。'], source: '课程例题改编' },
  { id: 'q-tj-2-3-b2', sectionId: 'tj-2-3', difficulty: 'basic', kind: 'choice', stem: '$y=x^4$，则 $y\'\'$ 等于', options: ['$4x^3$', '$12x^2$', '$24x$', '$12x$'], answer: 'B', answerLatex: '12x^2', analysis: ['$y\'=4x^3$，$y\'\'=12x^2$。'], source: '课程例题改编' },
  { id: 'q-tj-2-3-i1', sectionId: 'tj-2-3', difficulty: 'intermediate', kind: 'choice', stem: '$(\\sin x)\'\'\'=$', options: ['$\\cos x$', '$-\\sin x$', '$-\\cos x$', '$\\sin x$'], answer: 'C', analysis: ['$\\sin x\\to\\cos x\\to-\\sin x\\to-\\cos x$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-2-3-i2', sectionId: 'tj-2-3', difficulty: 'intermediate', kind: 'blank', stem: '$y=x^3$，则 $y\'\'\'=$', answer: '6', answerLatex: '6', analysis: ['$y\'=3x^2$，$y\'\'=6x$，$y\'\'\'=6$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-2-3-i3', sectionId: 'tj-2-3', difficulty: 'intermediate', kind: 'choice', stem: '$(uv)\'\'=$', options: ['$u\'\'v+2u\'v\'+uv\'\'$', '$u\'\'v+uv\'\'$', '$u\'\'v\'\'$', '$2u\'v\'$'], answer: 'A', analysis: ['莱布尼茨公式。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-2-3-i4', sectionId: 'tj-2-3', difficulty: 'intermediate', kind: 'blank', stem: '$y=\\cos x$，则 $y\'\'(0)=$', answer: '-1', answerLatex: '-1', analysis: ['$y\'\'=-\\cos x$，$y\'\'(0)=-1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-2-3-a1', sectionId: 'tj-2-3', difficulty: 'advanced', kind: 'choice', stem: '$y=\\sin x$ 的 $n$ 阶导数为', options: ['$\\sin\\!\\left(x+\\dfrac{n\\pi}{2}\\right)$', '$\\cos\\!\\left(x+\\dfrac{n\\pi}{2}\\right)$', '$\\sin(x+n\\pi)$', '$(-1)^n\\sin x$'], answer: 'A', analysis: ['每求导一次相位加 $\\pi/2$。'], source: '考研真题改编' },
  { id: 'q-tj-2-3-a2', sectionId: 'tj-2-3', difficulty: 'advanced', kind: 'choice', stem: '$y=\\dfrac{1}{1-x}$，则 $y^{(n)}(0)$ 等于', options: ['$n!$', '$\\dfrac{1}{n!}$', '$n$', '$(n-1)!$'], answer: 'A', answerLatex: 'n!', analysis: ['$y=\\sum_{k\\ge 0}x^k$，$y^{(n)}(0)=n!$。'], source: '考研真题改编' },
]

const s24: Exercise[] = [
  { id: 'q-tj-2-4-b1', sectionId: 'tj-2-4', difficulty: 'basic', kind: 'choice', stem: '隐函数求导通常', options: ['两边积分', '方程两边对 $x$ 求导', '取对数', '换元'], answer: 'B', analysis: ['把 $y$ 视为 $x$ 的函数，两边对 $x$ 求导。'], source: '课程例题改编' },
  { id: 'q-tj-2-4-b2', sectionId: 'tj-2-4', difficulty: 'basic', kind: 'choice', stem: '由 $x^2+y^2=1$ 确定的隐函数，$y\'$ 等于', options: ['$-\\dfrac{x}{y}$', '$\\dfrac{x}{y}$', '$-\\dfrac{y}{x}$', '$\\dfrac{y}{x}$'], answer: 'A', answerLatex: '-\\dfrac{x}{y}', analysis: ['$2x+2yy\'=0$，$y\'=-\\dfrac{x}{y}$。'], source: '课程例题改编' },
  { id: 'q-tj-2-4-i1', sectionId: 'tj-2-4', difficulty: 'intermediate', kind: 'choice', stem: '参数方程 $x=t,\\ y=t^3$，则 $\\dfrac{dy}{dx}$ 等于', options: ['$t^2$', '$t^3$', '$3t^2$', '$3t$'], answer: 'C', answerLatex: '3t^2', analysis: ['$\\dfrac{dy}{dx}=\\dfrac{3t^2}{1}=3t^2$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-2-4-i2', sectionId: 'tj-2-4', difficulty: 'intermediate', kind: 'choice', stem: '参数方程 $x=\\cos t,\\ y=\\sin t$，则 $\\dfrac{dy}{dx}=$', options: ['$-\\cot t$', '$-\\tan t$', '$\\cot t$', '$\\tan t$'], answer: 'A', analysis: ['$\\dfrac{\\cos t}{-\\sin t}=-\\cot t$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-2-4-i3', sectionId: 'tj-2-4', difficulty: 'intermediate', kind: 'blank', stem: '由 $xy=1$ 确定的隐函数在 $(1,1)$ 处 $y\'=$', answer: '-1', answerLatex: '-1', analysis: ['$y\'=-\\dfrac{y}{x}=-1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-2-4-i4', sectionId: 'tj-2-4', difficulty: 'intermediate', kind: 'choice', stem: '圆面积 $S=\\pi r^2$，则 $\\dfrac{dS}{dt}=$', options: ['$\\pi r^2\\dfrac{dr}{dt}$', '$2\\pi r\\dfrac{dr}{dt}$', '$2\\pi\\dfrac{dr}{dt}$', '$\\pi r\\dfrac{dr}{dt}$'], answer: 'B', analysis: ['对 $t$ 求导：$\\dfrac{dS}{dt}=2\\pi r\\dfrac{dr}{dt}$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-2-4-a1', sectionId: 'tj-2-4', difficulty: 'advanced', kind: 'choice', stem: '参数方程 $x=t^2,\\ y=t^3$，则 $\\dfrac{d^2y}{dx^2}$ 在 $t=1$ 处的值为', options: ['$\\dfrac{1}{2}$', '$\\dfrac{3}{4}$', '$\\dfrac{4}{3}$', '$\\dfrac{3}{2}$'], answer: 'B', answerLatex: '\\dfrac{3}{4}', analysis: ['$\\dfrac{dy}{dx}=\\dfrac{3t}{2}$，$\\dfrac{d^2y}{dx^2}=\\dfrac{3}{4t}$，$t=1$ 时为 $\\dfrac{3}{4}$。'], source: '考研真题改编' },
  { id: 'q-tj-2-4-a2', sectionId: 'tj-2-4', difficulty: 'advanced', kind: 'choice', stem: '长 $5$ 的梯子靠墙，底端距墙 $3$（顶端高 $4$），底端以 $1$ 远离墙，顶端下滑速度大小为', options: ['$\\dfrac{5}{3}$', '$\\dfrac{4}{3}$', '$\\dfrac{3}{4}$', '$1$'], answer: 'C', analysis: ['$x^2+y^2=25$，$\\dot y=-\\dfrac{x}{y}\\dot x=-\\dfrac{3}{4}$，大小 $\\dfrac{3}{4}$。'], source: '考研真题改编' },
]

const s25: Exercise[] = [
  { id: 'q-tj-2-5-b1', sectionId: 'tj-2-5', difficulty: 'basic', kind: 'choice', stem: '微分 $dy=$', options: ['$\\Delta y$', '$f\'(x)\\,dx$', '$f\'(x)$', '$f(x)\\,dx$'], answer: 'B', analysis: ['微分定义 $dy=f\'(x)\\,dx$。'], source: '课程例题改编' },
  { id: 'q-tj-2-5-b2', sectionId: 'tj-2-5', difficulty: 'basic', kind: 'choice', stem: '$y=x^3$，则 $dy$ 等于', options: ['$x^3$', '$x^2$', '$3x$', '$3x^2$'], answer: 'D', answerLatex: '3x^2', analysis: ['$dy=3x^2\\,dx$。'], source: '课程例题改编' },
  { id: 'q-tj-2-5-i1', sectionId: 'tj-2-5', difficulty: 'intermediate', kind: 'blank', stem: '$y=\\cos x$ 在 $x=0$ 处 $dy=$____$\\,dx$（填数字）', answer: '0', answerLatex: '0', analysis: ['$y\'=-\\sin x$，在 $0$ 处为 $0$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-2-5-i2', sectionId: 'tj-2-5', difficulty: 'intermediate', kind: 'choice', stem: '增量 $\\Delta y$ 与微分 $dy$ 的关系是', options: ['$dy=\\Delta y$', '$\\Delta y-dy$ 是与 $\\Delta x$ 同阶的无穷小', '$\\Delta y=dy+o(\\Delta x)$', '无关'], answer: 'C', analysis: ['$dy$ 是 $\\Delta y$ 的线性主部，$\\Delta y-dy=o(\\Delta x)$ 是高阶无穷小。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-2-5-i3', sectionId: 'tj-2-5', difficulty: 'intermediate', kind: 'blank', stem: '用微分近似 $(1.01)^2\\approx$____（保留两位小数）', answer: '1.02', accept: [], answerLatex: '1.02', analysis: ['$(1+x)^2\\approx 1+2x$，$x=0.01$ 得 $1.02$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-2-5-i4', sectionId: 'tj-2-5', difficulty: 'intermediate', kind: 'choice', stem: '一阶微分形式不变性是指', options: ['微分不可复合', '$dy$ 恒为 $0$', '$dy=f\'(u)\\,du$ 无论 $u$ 是否为自变量', '$dy=\\Delta y$'], answer: 'C', analysis: ['一阶微分形式不因 $u$ 的角色而改变。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-2-5-a1', sectionId: 'tj-2-5', difficulty: 'advanced', kind: 'blank', stem: '设 $f\'(x_0)=3$，$\\Delta x=0.2$，则 $dy=$', answer: '0.6', answerLatex: '0.6', analysis: ['$dy=f\'(x_0)\\Delta x=3\\times 0.2=0.6$。'], source: '考研真题改编' },
  { id: 'q-tj-2-5-a2', sectionId: 'tj-2-5', difficulty: 'advanced', kind: 'choice', stem: '一元函数可微与可导的关系是', options: ['等价', '可微⇒可导，反之不然', '无关', '可导⇒可微，反之不然'], answer: 'A', analysis: ['一元函数中可微与可导等价。'], source: '考研真题改编' },
]

export const ch2: Exercise[] = [...s21, ...s22, ...s23, ...s24, ...s25]