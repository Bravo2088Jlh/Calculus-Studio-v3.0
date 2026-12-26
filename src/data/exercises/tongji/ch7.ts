import type { Exercise } from '../types'

const s71: Exercise[] = [
  { id: 'q-tj-7-1-b1', sectionId: 'tj-7-1', difficulty: 'basic', kind: 'choice', stem: '微分方程的「阶」是指', options: ['自变量个数', '未知函数的次数', '最高阶导数的阶数', '方程的个数'], answer: 'C', analysis: ['阶由最高阶导数决定。'], source: '课程例题改编' },
  { id: 'q-tj-7-1-b2', sectionId: 'tj-7-1', difficulty: 'basic', kind: 'choice', stem: '$y\'=2x$ 的通解为', options: ['$\\dfrac{x^2}{2}+C$', '$2x^2+C$', '$x^2$', '$x^2+C$'], answer: 'D', answerLatex: 'x^2+C', analysis: ['积分得 $y=x^2+C$。'], source: '课程例题改编' },
  { id: 'q-tj-7-1-i1', sectionId: 'tj-7-1', difficulty: 'intermediate', kind: 'choice', stem: '$y\'\'+y=0$ 的阶为', options: ['$2$', '$0$', '$1$', '$3$'], answer: 'A', analysis: ['最高阶导数 $y\'\'$，二阶。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-1-i2', sectionId: 'tj-7-1', difficulty: 'intermediate', kind: 'choice', stem: '$n$ 阶微分方程通解中独立任意常数个数为', options: ['$1$', '$n+1$', '$0$', '$n$'], answer: 'D', analysis: ['通解含 $n$ 个独立任意常数。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-1-i3', sectionId: 'tj-7-1', difficulty: 'intermediate', kind: 'choice', stem: '$y\'=y$ 满足 $y(0)=1$ 的特解为', options: ['$e^{x+1}$', '$e^x$', '$x+1$', '$e^{-x}$'], answer: 'B', answerLatex: 'e^x', analysis: ['$y=Ce^x$，$C=1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-1-i4', sectionId: 'tj-7-1', difficulty: 'intermediate', kind: 'choice', stem: '初值问题是指', options: ['仅初始条件', '仅微分方程', '边值问题', '微分方程附加初始条件'], answer: 'D', analysis: ['方程 + 初始条件确定特解。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-1-a1', sectionId: 'tj-7-1', difficulty: 'advanced', kind: 'choice', stem: '方程 $y\'=y^{2/3}$ 的解 $y=0$ 是', options: ['通解', '含于通解的特解', '不是解', '奇解'], answer: 'D', analysis: ['分离变量得通解 $y=\\left(\\dfrac{x}{3}+C\\right)^3$，不含 $y=0$。', '在 $y=0$ 上每一点解的唯一性失效（$y\\equiv0$ 与 $y=(x/3)^3$ 都过原点），故 $y=0$ 是奇解。'], source: '考研真题改编' },
  { id: 'q-tj-7-1-a2', sectionId: 'tj-7-1', difficulty: 'advanced', kind: 'blank', stem: '$y=Ce^x$ 是 $y\'=y$ 的通解，满足 $y(0)=2$ 的 $C=$', answer: '2', answerLatex: '2', analysis: ['$y(0)=C=2$。'], source: '考研真题改编' },
]

const s72: Exercise[] = [
  { id: 'q-tj-7-2-b1', sectionId: 'tj-7-2', difficulty: 'basic', kind: 'choice', stem: '可分离变量方程形如', options: ['$y\'=x+y$', '$\\dfrac{dy}{dx}=f(x)g(y)$', '$y\'+P(x)y=Q(x)$', '$y\'\'=f(x)$'], answer: 'B', analysis: ['右端为 $x$ 函数与 $y$ 函数之积。'], source: '课程例题改编' },
  { id: 'q-tj-7-2-b2', sectionId: 'tj-7-2', difficulty: 'basic', kind: 'choice', stem: '$y\'=3x^2$ 的通解为', options: ['$x^3+C$', '$3x^3+C$', '$\\dfrac{x^3}{3}+C$', '$x^3$'], answer: 'A', answerLatex: 'x^3+C', analysis: ['积分得 $y=x^3+C$。'], source: '课程例题改编' },
  { id: 'q-tj-7-2-i1', sectionId: 'tj-7-2', difficulty: 'intermediate', kind: 'choice', stem: '$y\'=y$ 的通解为', options: ['$y=e^x+C$', '$y=Ce^x$', '$y=Cx$', '$y=Ce^{-x}$'], answer: 'B', analysis: ['分离变量积分得 $y=Ce^x$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-2-i2', sectionId: 'tj-7-2', difficulty: 'intermediate', kind: 'blank', stem: '$y\'=2y$，$y(0)=1$，则 $y(\\ln 2)=$', answer: '4', answerLatex: '4', analysis: ['$y=e^{2x}$，$y(\\ln 2)=4$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-2-i3', sectionId: 'tj-7-2', difficulty: 'intermediate', kind: 'choice', stem: '分离变量后两边', options: ['求导', '取极限', '积分', '换元'], answer: 'C', analysis: ['分离后两边积分。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-2-i4', sectionId: 'tj-7-2', difficulty: 'intermediate', kind: 'choice', stem: '$y\'=\\dfrac{x}{y}$ 分离变量积分后得（$C$ 为任意常数）', options: ['$\\dfrac{x^2}{2}+C$', '$x^2$', '$x^2+C$', '$2x^2+C$'], answer: 'C', answerLatex: 'x^2+C', analysis: ['$y\\,dy=x\\,dx$，积分得 $y^2=x^2+C$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-2-a1', sectionId: 'tj-7-2', difficulty: 'advanced', kind: 'choice', stem: '$y\'+\\dfrac{y}{x}=0$ 的通解为', options: ['$y=Ce^x$', '$y=Cx$', '$y=\\dfrac{C}{x^2}$', '$y=\\dfrac{C}{x}$'], answer: 'D', analysis: ['分离变量得 $y=\\dfrac{C}{x}$。'], source: '考研真题改编' },
  { id: 'q-tj-7-2-a2', sectionId: 'tj-7-2', difficulty: 'advanced', kind: 'blank', stem: '$\\dfrac{dy}{dx}=y^2$，$y(0)=1$，则 $y\\!\\left(\\dfrac{1}{2}\\right)=$', answer: '2', answerLatex: '2', analysis: ['分离积分 $-\\dfrac{1}{y}=x+C$，由 $y(0)=1$ 得 $C=-1$，$y=\\dfrac{1}{1-x}$，$y(1/2)=2$。'], source: '考研真题改编' },
]

const s73: Exercise[] = [
  { id: 'q-tj-7-3-b1', sectionId: 'tj-7-3', difficulty: 'basic', kind: 'choice', stem: '齐次方程形如', options: ['$y\'=f(x)g(y)$', '$y\'\'=f(x)$', '$y\'+P(x)y=Q(x)$', '$y\'=f\\!\\left(\\dfrac{y}{x}\\right)$'], answer: 'D', analysis: ['右端为 $y/x$ 的函数。'], source: '课程例题改编' },
  { id: 'q-tj-7-3-b2', sectionId: 'tj-7-3', difficulty: 'basic', kind: 'choice', stem: '解齐次方程令 $u$ 等于', options: ['$\\dfrac{x}{y}$', '$y-x$', '$\\dfrac{y}{x}$', '$xy$'], answer: 'C', answerLatex: '\\dfrac{y}{x}', analysis: ['令 $u=\\dfrac{y}{x}$。'], source: '课程例题改编' },
  { id: 'q-tj-7-3-i1', sectionId: 'tj-7-3', difficulty: 'intermediate', kind: 'choice', stem: '令 $u=\\dfrac{y}{x}$，则 $y\'=$', options: ['$u+xu\'$', '$u\'$', '$u$', '$xu\'$'], answer: 'A', analysis: ['$y=ux$，$y\'=u+xu\'$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-3-i2', sectionId: 'tj-7-3', difficulty: 'intermediate', kind: 'choice', stem: '$y\'=\\dfrac{x+y}{x}=1+\\dfrac{y}{x}$ 是', options: ['不可解方程', '非线性方程', '二阶方程', '齐次方程'], answer: 'D', analysis: ['右端为 $y/x$ 的函数，是齐次方程。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-3-i3', sectionId: 'tj-7-3', difficulty: 'intermediate', kind: 'choice', stem: '$y\'=\\dfrac{y}{x}$ 的通解为（$C$ 为任意常数）', options: ['$Cx$', '$Cx^2$', '$\\dfrac{C}{x}$', '$x+C$'], answer: 'A', answerLatex: 'Cx', analysis: ['分离变量得 $y=Cx$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-3-i4', sectionId: 'tj-7-3', difficulty: 'intermediate', kind: 'choice', stem: '齐次方程通过代换化为', options: ['线性方程', 'Bernoulli 方程', '二阶方程', '可分离变量方程'], answer: 'D', analysis: ['令 $u=y/x$ 后化为可分离变量方程。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-3-a1', sectionId: 'tj-7-3', difficulty: 'advanced', kind: 'choice', stem: '$y\'=\\dfrac{y^2+x^2}{xy}$ 令 $u=\\dfrac{y}{x}$ 化简后得', options: ['$xu\'=u$', '$u\'=u$', '$u\'=1$', '$xu\'=\\dfrac{1}{u}$'], answer: 'D', analysis: ['$y\'=u+\\dfrac{1}{u}=u+xu\'$，故 $xu\'=\\dfrac{1}{u}$。'], source: '考研真题改编' },
  { id: 'q-tj-7-3-a2', sectionId: 'tj-7-3', difficulty: 'advanced', kind: 'blank', stem: '$y\'=\\dfrac{y}{x}$，$y(1)=2$，则 $y(3)=$', answer: '6', answerLatex: '6', analysis: ['$y=Cx$，$C=2$，$y(3)=6$。'], source: '考研真题改编' },
]

const s74: Exercise[] = [
  { id: 'q-tj-7-4-b1', sectionId: 'tj-7-4', difficulty: 'basic', kind: 'choice', stem: '一阶线性微分方程标准形为', options: ['$y\'=y^2$', '$y\'=f(x)g(y)$', '$y\'\'+y=0$', '$y\'+P(x)y=Q(x)$'], answer: 'D', analysis: ['未知函数及导数均为一次。'], source: '课程例题改编' },
  { id: 'q-tj-7-4-b2', sectionId: 'tj-7-4', difficulty: 'basic', kind: 'blank', stem: '$y\'+y=0$ 的通解 $y=Ce^{-x}$，若 $y(0)=3$ 则 $C=$', answer: '3', answerLatex: '3', analysis: ['$y(0)=C=3$。'], source: '课程例题改编' },
  { id: 'q-tj-7-4-i1', sectionId: 'tj-7-4', difficulty: 'intermediate', kind: 'choice', stem: '$y\'+P(x)y=Q(x)$ 的通解公式为', options: ['$Ce^{\\int P\\,dx}$', '$e^{\\int P\\,dx}$', '$e^{-\\int P\\,dx}\\!\\left[\\int Q e^{\\int P\\,dx}\\,dx+C\\right]$', '$\\int Q\\,dx+C$'], answer: 'C', analysis: ['常数变易法公式。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-4-i2', sectionId: 'tj-7-4', difficulty: 'intermediate', kind: 'choice', stem: '常数变易法把齐次通解中的常数 $C$ 换成', options: ['$C(x)$', '$0$', '另一常数', '$x$'], answer: 'A', analysis: ['把 $C$ 变为待定函数 $C(x)$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-4-i3', sectionId: 'tj-7-4', difficulty: 'intermediate', kind: 'blank', stem: '$y\'-y=e^x$，$y(0)=0$，则 $y(1)=$____（可填 e）', answer: 'e', accept: [], answerLatex: 'e', analysis: ['$(ye^{-x})\'=1$，$y=xe^x$，$y(1)=e$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-4-i4', sectionId: 'tj-7-4', difficulty: 'intermediate', kind: 'choice', stem: '$Q(x)=0$ 时方程为', options: ['非线性', '非齐次', '齐次', '二阶'], answer: 'C', analysis: ['右端为零即齐次线性方程。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-4-a1', sectionId: 'tj-7-4', difficulty: 'advanced', kind: 'choice', stem: 'Bernoulli 方程 $y\'+P(x)y=Q(x)y^n$ 通过代换____化为一阶线性', options: ['$z=y^{1-n}$', '$z=y\'$', '$z=y^n$', '$z=\\ln y$'], answer: 'A', analysis: ['令 $z=y^{1-n}$。'], source: '考研真题改编' },
  { id: 'q-tj-7-4-a2', sectionId: 'tj-7-4', difficulty: 'advanced', kind: 'proof', stem: '用常数变易法推导一阶线性方程 $y\'+P(x)y=Q(x)$ 的通解公式。', hint: ['先求齐次通解 $y=Ce^{-\\int P\\,dx}$。', '把 $C$ 换成 $C(x)$ 代入非齐次方程。'], solution: ['齐次通解 $y=Ce^{-\\int P\\,dx}$。', '设 $y=C(x)e^{-\\int P\\,dx}$，代入得 $C\'(x)e^{-\\int P\\,dx}=Q(x)$。', '$C\'(x)=Q(x)e^{\\int P\\,dx}$，积分得 $C(x)=\\int Qe^{\\int P\\,dx}dx+C_1$。', '代回得 $y=e^{-\\int P\\,dx}\\!\\left[\\int Qe^{\\int P\\,dx}dx+C_1\\right]$。'], analysis: ['常数变易法是求一阶线性非齐次通解的标准方法。'], source: '数学分析经典' },
]

const s75: Exercise[] = [
  { id: 'q-tj-7-5-b1', sectionId: 'tj-7-5', difficulty: 'basic', kind: 'choice', stem: '$y\'\'=f(x)$ 型通过____求解', options: ['特征方程', '极坐标换元', '逐次积分', '分离变量'], answer: 'C', analysis: ['直接积分两次。'], source: '课程例题改编' },
  { id: 'q-tj-7-5-b2', sectionId: 'tj-7-5', difficulty: 'basic', kind: 'blank', stem: '$y\'\'=f(x)$ 积分两次，通解含____个任意常数', answer: '2', answerLatex: '2', analysis: ['二阶方程通解含 $2$ 个常数。'], source: '课程例题改编' },
  { id: 'q-tj-7-5-i1', sectionId: 'tj-7-5', difficulty: 'intermediate', kind: 'choice', stem: '$y\'\'=f(x,y\')$ 型（缺 $y$）令', options: ['$p=y\'\'$', '$p=y\'$', '$p=y$', '$u=\\dfrac{y}{x}$'], answer: 'B', analysis: ['令 $p=y\'$ 降为一阶。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-5-i2', sectionId: 'tj-7-5', difficulty: 'intermediate', kind: 'choice', stem: '$y\'\'=f(y,y\')$ 型（缺 $x$）令 $p=y\'$，则 $y\'\'=$', options: ['$\\dfrac{dp}{dx}$', '$p$', '$p\'$', '$p\\dfrac{dp}{dy}$'], answer: 'D', analysis: ['$y\'\'=\\dfrac{dp}{dx}=\\dfrac{dp}{dy}\\cdot\\dfrac{dy}{dx}=p\\dfrac{dp}{dy}$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-5-i3', sectionId: 'tj-7-5', difficulty: 'intermediate', kind: 'choice', stem: '$y\'\'=2x$，$y\'(0)=0,\\ y(0)=0$，则 $y(1)$ 等于', options: ['$\\dfrac{1}{2}$', '$1$', '$\\dfrac{2}{3}$', '$\\dfrac{1}{3}$'], answer: 'D', answerLatex: '\\dfrac{1}{3}', analysis: ['$y\'=x^2$，$y=\\dfrac{x^3}{3}$，$y(1)=\\dfrac{1}{3}$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-5-i4', sectionId: 'tj-7-5', difficulty: 'intermediate', kind: 'choice', stem: '$y\'\'=y\'$ 令 $p=y\'$ 化为', options: ['$p=y$', '$p\'\'=p$', '$p\'=y$', '$p\'=p$'], answer: 'D', analysis: ['$y\'\'=p\'$，方程化为 $p\'=p$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-5-a1', sectionId: 'tj-7-5', difficulty: 'advanced', kind: 'choice', stem: '$y\'\'=1+y\'^2$ 令 $p=y\'$，分离变量得 $\\dfrac{dp}{1+p^2}=$', options: ['$dx$', '$dy$', '$dp$', '$p\\,dx$'], answer: 'A', analysis: ['$p\'=1+p^2$，即 $\\dfrac{dp}{1+p^2}=dx$。'], source: '考研真题改编' },
  { id: 'q-tj-7-5-a2', sectionId: 'tj-7-5', difficulty: 'advanced', kind: 'blank', stem: '$y\'\'=6x$，$y\'(0)=1,\\ y(0)=0$，则 $y(1)=$', answer: '2', answerLatex: '2', analysis: ['$y\'=3x^2+1$，$y=x^3+x$，$y(1)=2$。'], source: '考研真题改编' },
]

const s76: Exercise[] = [
  { id: 'q-tj-7-6-b1', sectionId: 'tj-7-6', difficulty: 'basic', kind: 'choice', stem: '非齐次线性方程的通解等于', options: ['两个特解之和', '齐次通解 + 一个特解', '一个特解', '齐次通解'], answer: 'B', analysis: ['解的结构 $y=Y+y^*$。'], source: '课程例题改编' },
  { id: 'q-tj-7-6-b2', sectionId: 'tj-7-6', difficulty: 'basic', kind: 'blank', stem: '二阶齐次线性方程通解含____个独立任意常数', answer: '2', answerLatex: '2', analysis: ['二阶通解含 $2$ 个独立常数。'], source: '课程例题改编' },
  { id: 'q-tj-7-6-i1', sectionId: 'tj-7-6', difficulty: 'intermediate', kind: 'choice', stem: '齐次线性方程的解满足叠加原理，即', options: ['仅单个解', '解的线性组合仍是解', '解的积是解', '解的商是解'], answer: 'B', analysis: ['齐次线性方程解的线性组合仍是解。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-6-i2', sectionId: 'tj-7-6', difficulty: 'intermediate', kind: 'choice', stem: '$y_1,y_2$ 线性无关是指', options: ['$\\dfrac{y_1}{y_2}$ 非常数', '二者成比例', '二者相等', '$\\dfrac{y_1}{y_2}$ 为常数'], answer: 'A', analysis: ['比值非常数即线性无关。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-6-i3', sectionId: 'tj-7-6', difficulty: 'intermediate', kind: 'choice', stem: 'Wronskian $W(y_1,y_2)=$', options: ['$y_1+y_2$', '$y_1y_2$', '$y_1\'y_2\'$', '$y_1y_2\'-y_1\'y_2$'], answer: 'D', analysis: ['$W=y_1y_2\'-y_1\'y_2$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-6-i4', sectionId: 'tj-7-6', difficulty: 'intermediate', kind: 'blank', stem: '若 $y_1,y_2$ 是齐次线性方程的解，则 $y_1+y_2$ 是____（填「解」或「非解」）', answer: '解', accept: ['是解'], analysis: ['由叠加原理仍是解。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-6-a1', sectionId: 'tj-7-6', difficulty: 'advanced', kind: 'proof', stem: '设 $y_1,y_2$ 是二阶齐次线性方程的两个线性无关解。证明：通解为 $y=C_1y_1+C_2y_2$。', hint: ['叠加原理说明它是解。', '由 $W\\ne 0$ 与存在唯一性说明任意解可如此表示。'], solution: ['由叠加原理 $C_1y_1+C_2y_2$ 是解。', '线性无关故 $W=y_1y_2\'-y_1\'y_2\\ne 0$。', '对任意解的初值，关于 $C_1,C_2$ 的线性方程组因 $W\\ne 0$ 有唯一解。', '由存在唯一性，任意解都可表为 $C_1y_1+C_2y_2$，故为通解。'], analysis: ['解的结构定理依赖叠加原理与存在唯一性。'], source: '数学分析经典' },
  { id: 'q-tj-7-6-a2', sectionId: 'tj-7-6', difficulty: 'advanced', kind: 'choice', stem: '非齐次线性方程两个特解之差是', options: ['常数', '$0$', '对应齐次方程的解', '非齐次方程的解'], answer: 'C', analysis: ['$L(y_1^*-y_2^*)=f-f=0$，故为齐次解。'], source: '考研真题改编' },
]

const s77: Exercise[] = [
  { id: 'q-tj-7-7-b1', sectionId: 'tj-7-7', difficulty: 'basic', kind: 'choice', stem: '$y\'\'+py\'+qy=0$ 用____求解', options: ['特征方程', '分部积分', '分离变量', '换元'], answer: 'A', analysis: ['设 $y=e^{rx}$ 得特征方程。'], source: '课程例题改编' },
  { id: 'q-tj-7-7-b2', sectionId: 'tj-7-7', difficulty: 'basic', kind: 'blank', stem: '$y\'\'-3y\'+2y=0$ 的特征根为 $1$ 和____', answer: '2', answerLatex: '2', analysis: ['$r^2-3r+2=(r-1)(r-2)$。'], source: '课程例题改编' },
  { id: 'q-tj-7-7-i1', sectionId: 'tj-7-7', difficulty: 'intermediate', kind: 'choice', stem: '$y\'\'-3y\'+2y=0$ 的通解为', options: ['$C_1e^x+C_2e^{2x}$', '$(C_1+C_2x)e^x$', '$C_1e^{-x}+C_2e^{-2x}$', '$C_1\\cos x+C_2\\sin x$'], answer: 'A', analysis: ['相异实根 $1,2$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-7-i2', sectionId: 'tj-7-7', difficulty: 'intermediate', kind: 'choice', stem: '$y\'\'+y=0$ 的通解为', options: ['$C_1+C_2x$', '$C_1\\cos x+C_2\\sin x$', '$(C_1+C_2x)e^x$', '$C_1e^x+C_2e^{-x}$'], answer: 'B', analysis: ['特征根 $\\pm i$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-7-i3', sectionId: 'tj-7-7', difficulty: 'intermediate', kind: 'choice', stem: '特征方程有二重实根 $r$，对应通解部分为', options: ['$(C_1+C_2x)e^{rx}$', '$C_1e^{rx}+C_2e^{-rx}$', '$C_1\\cos rx+C_2\\sin rx$', '$C_1e^{rx}$'], answer: 'A', analysis: ['重根乘 $x$ 补足。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-7-i4', sectionId: 'tj-7-7', difficulty: 'intermediate', kind: 'blank', stem: '$y\'\'-2y\'+y=0$ 的特征重根 $r=$', answer: '1', answerLatex: '1', analysis: ['$(r-1)^2=0$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-7-a1', sectionId: 'tj-7-7', difficulty: 'advanced', kind: 'choice', stem: '特征根为 $\\alpha\\pm\\beta i$，对应实值通解部分为', options: ['$e^{\\beta x}$', '$e^{\\alpha x}(C_1\\cos\\beta x+C_2\\sin\\beta x)$', '$\\cos\\beta x$', '$e^{\\alpha x}$'], answer: 'B', analysis: ['共轭复根对应形式。'], source: '考研真题改编' },
  { id: 'q-tj-7-7-a2', sectionId: 'tj-7-7', difficulty: 'advanced', kind: 'choice', stem: '$y\'\'+4y=0$ 的通解含 $\\cos 2x$ 和', options: ['$\\sin 2x$', '$\\sinh 2x$', '$\\sin x$', '$\\cos x$'], answer: 'A', answerLatex: '\\sin 2x', analysis: ['特征根 $\\pm 2i$。'], source: '考研真题改编' },
]

const s78: Exercise[] = [
  { id: 'q-tj-7-8-b1', sectionId: 'tj-7-8', difficulty: 'basic', kind: 'choice', stem: '非齐次项 $f(x)=e^{\\lambda x}P_m(x)$，特解设 $x^k e^{\\lambda x}Q_m(x)$，$k$ 为', options: ['$1$', '$\\lambda$ 作为特征根的重数', '$m$', '$0$'], answer: 'B', analysis: ['$k$ 取 $\\lambda$ 的特征根重数。'], source: '课程例题改编' },
  { id: 'q-tj-7-8-b2', sectionId: 'tj-7-8', difficulty: 'basic', kind: 'blank', stem: '$y\'\'+y=1$ 的一个特解 $y^*=$', answer: '1', answerLatex: '1', analysis: ['常数 $y^*=1$ 满足。'], source: '课程例题改编' },
  { id: 'q-tj-7-8-i1', sectionId: 'tj-7-8', difficulty: 'intermediate', kind: 'choice', stem: '$y\'\'-y=e^x$，$\\lambda=1$ 是单特征根，特解应设', options: ['$Axe^x$', '$A\\cos x$', '$Ax^2e^x$', '$Ae^x$'], answer: 'A', analysis: ['单根 $k=1$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-8-i2', sectionId: 'tj-7-8', difficulty: 'intermediate', kind: 'choice', stem: '非齐次项含 $\\sin x$ 型，特解通常含', options: ['$e^x$', '仅 $\\sin x$', '$\\cos x$ 与 $\\sin x$', '仅 $\\cos x$'], answer: 'C', analysis: ['三角型非齐次项特解含正弦余弦组合。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-8-i3', sectionId: 'tj-7-8', difficulty: 'intermediate', kind: 'choice', stem: '$y\'\'-2y\'+y=e^x$，$\\lambda=1$ 二重根，设特解 $Ax^2e^x$，则 $A$ 等于', options: ['$\\dfrac{1}{2}$', '$1$', '$2$', '$\\dfrac{1}{4}$'], answer: 'A', answerLatex: '\\dfrac{1}{2}', analysis: ['代入得 $2Ae^x=e^x$，$A=\\dfrac{1}{2}$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-8-i4', sectionId: 'tj-7-8', difficulty: 'intermediate', kind: 'choice', stem: '非齐次线性方程通解等于', options: ['特解', '两特解之和', '齐次通解', '齐次通解 + 特解'], answer: 'D', analysis: ['解的结构。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-8-a1', sectionId: 'tj-7-8', difficulty: 'advanced', kind: 'choice', stem: '$y\'\'+y=x$ 的一个特解为', options: ['$x^2$', '$1$', '$x+1$', '$x$'], answer: 'D', analysis: ['$y^*=x$：$0+x=x$ 成立。'], source: '考研真题改编' },
  { id: 'q-tj-7-8-a2', sectionId: 'tj-7-8', difficulty: 'advanced', kind: 'blank', stem: '$y\'\'-y=2$ 的一个特解 $y^*=$', answer: '-2', answerLatex: '-2', analysis: ['$y^*=-2$：$0-(-2)=2$ 成立。'], source: '考研真题改编' },
]

const s79: Exercise[] = [
  { id: 'q-tj-7-9-b1', sectionId: 'tj-7-9', difficulty: 'basic', kind: 'choice', stem: 'Euler 方程 $x^2y\'\'+axy\'+by=0$ 通过代换____化为常系数', options: ['$x=e^t$', '$y=e^t$', '$x=\\ln t$', '$x=t^2$'], answer: 'A', analysis: ['令 $x=e^t$（$t=\\ln x$）。'], source: '课程例题改编' },
  { id: 'q-tj-7-9-b2', sectionId: 'tj-7-9', difficulty: 'basic', kind: 'blank', stem: 'Euler 方程令 $x=e^t$ 后化为____系数线性方程（填「常」或「变」）', answer: '常', accept: ['常系数'], analysis: ['化为常系数线性方程。'], source: '课程例题改编' },
  { id: 'q-tj-7-9-i1', sectionId: 'tj-7-9', difficulty: 'intermediate', kind: 'choice', stem: '令 $t=\\ln x$，则 $xy\'=$', options: ['$x\\dfrac{dy}{dt}$', '$t\\dfrac{dy}{dt}$', '$\\dfrac{dy}{dx}$', '$\\dfrac{dy}{dt}$'], answer: 'D', analysis: ['$xy\'=\\dfrac{dy}{dt}$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-9-i2', sectionId: 'tj-7-9', difficulty: 'intermediate', kind: 'choice', stem: '令 $t=\\ln x$，则 $x^2y\'\'=$', options: ['$t\\dfrac{d^2y}{dt^2}$', '$\\dfrac{dy}{dt}$', '$\\dfrac{d^2y}{dt^2}$', '$\\dfrac{d^2y}{dt^2}-\\dfrac{dy}{dt}$'], answer: 'D', analysis: ['$x^2y\'\'=\\dfrac{d^2y}{dt^2}-\\dfrac{dy}{dt}$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-9-i3', sectionId: 'tj-7-9', difficulty: 'intermediate', kind: 'blank', stem: 'Euler 方程 $x^2y\'\'-xy\'=0$ 令 $x=e^t$ 化为 $\\dfrac{d^2y}{dt^2}-k\\dfrac{dy}{dt}=0$，$k=$____（填数字）', answer: '2', answerLatex: '2', analysis: ['$(y_{tt}-y_t)-y_t=0$，即 $y_{tt}-2y_t=0$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-9-i4', sectionId: 'tj-7-9', difficulty: 'intermediate', kind: 'choice', stem: 'Euler 方程是____系数线性方程', options: ['常', '非', '非线性', '变'], answer: 'D', analysis: ['Euler 方程系数含 $x$ 的幂，是变系数。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-9-a1', sectionId: 'tj-7-9', difficulty: 'advanced', kind: 'choice', stem: '$x^2y\'\'+xy\'-y=0$ 令 $x=e^t$ 化为', options: ['$\\dfrac{d^2y}{dt^2}-y=0$', '$\\dfrac{dy}{dt}-y=0$', '$\\dfrac{d^2y}{dt^2}-2\\dfrac{dy}{dt}=0$', '$\\dfrac{d^2y}{dt^2}+y=0$'], answer: 'A', analysis: ['$(y_{tt}-y_t)+y_t-y=y_{tt}-y=0$。'], source: '考研真题改编' },
  { id: 'q-tj-7-9-a2', sectionId: 'tj-7-9', difficulty: 'advanced', kind: 'blank', stem: '方程 $x^2y\'\'-xy\'=0$ 的一个解为 $x^2$，另一个线性无关解为常数____', answer: '1', answerLatex: '1', analysis: ['化为 $y_{tt}-2y_t=0$，特征根 $0,2$，解为 $C_1+C_2x^2$。'], source: '考研真题改编' },
]

const s710: Exercise[] = [
  { id: 'q-tj-7-10-b1', sectionId: 'tj-7-10', difficulty: 'basic', kind: 'choice', stem: '常系数线性微分方程组常用____消元', options: ['算子（消元）法', '分部积分', '分离变量', '极坐标'], answer: 'A', analysis: ['用微分算子消元化为单个高阶方程。'], source: '课程例题改编' },
  { id: 'q-tj-7-10-b2', sectionId: 'tj-7-10', difficulty: 'basic', kind: 'blank', stem: '方程组 $\\dfrac{dx}{dt}=y,\\ \\dfrac{dy}{dt}=-x$ 消去 $y$ 得 $x\'\'+kx=0$，$k=$____（填数字）', answer: '1', answerLatex: '1', analysis: ['$x\'\'=y\'=-x$，即 $x\'\'+x=0$。'], source: '课程例题改编' },
  { id: 'q-tj-7-10-i1', sectionId: 'tj-7-10', difficulty: 'intermediate', kind: 'choice', stem: '$\\dfrac{dx}{dt}=y,\\ \\dfrac{dy}{dt}=-x$ 的解 $x(t)$ 含', options: ['$t$', '常数', '$e^t$', '$\\cos t$ 与 $\\sin t$'], answer: 'D', analysis: ['$x\'\'+x=0$，解为 $C_1\\cos t+C_2\\sin t$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-10-i2', sectionId: 'tj-7-10', difficulty: 'intermediate', kind: 'choice', stem: '方程组通解中独立任意常数个数等于', options: ['$1$', '$0$', '各方程阶数之和', '方程个数'], answer: 'C', analysis: ['等于方程组总阶数。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-10-i3', sectionId: 'tj-7-10', difficulty: 'intermediate', kind: 'blank', stem: '$\\dfrac{dx}{dt}=2x$，$x(0)=1$，则 $x(\\ln 2)=$', answer: '4', answerLatex: '4', analysis: ['$x=e^{2t}$，$x(\\ln 2)=4$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-10-i4', sectionId: 'tj-7-10', difficulty: 'intermediate', kind: 'choice', stem: '消元法把方程组化为', options: ['一阶方程', '积分方程', '单个高阶方程', '代数方程'], answer: 'C', analysis: ['消去其余未知函数得单个高阶方程。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-10-a1', sectionId: 'tj-7-10', difficulty: 'advanced', kind: 'choice', stem: '$\\dfrac{dx}{dt}=y,\\ \\dfrac{dy}{dt}=x$ 消去 $y$ 得', options: ['$x\'=x$', '$x\'\'-x=0$', '$x\'\'=0$', '$x\'\'+x=0$'], answer: 'B', analysis: ['$x\'\'=y\'=x$，即 $x\'\'-x=0$。'], source: '考研真题改编' },
  { id: 'q-tj-7-10-a2', sectionId: 'tj-7-10', difficulty: 'advanced', kind: 'blank', stem: '$\\dfrac{dx}{dt}=y,\\ \\dfrac{dy}{dt}=-x$，$x(0)=1,\\ y(0)=0$，则 $x\\!\\left(\\dfrac{\\pi}{2}\\right)=$', answer: '0', answerLatex: '0', analysis: ['$x=\\cos t$，$x(\\pi/2)=0$。'], source: '考研真题改编' },
]

const s711: Exercise[] = [
  { id: 'q-tj-7-11-b1', sectionId: 'tj-7-11', difficulty: 'basic', kind: 'choice', stem: '幂级数解法设 $y=$', options: ['$e^x$', '$\\sum_{n\\ge 0}a_n x^n$', '$\\sin x$', '有限多项式'], answer: 'B', analysis: ['设解为幂级数 $\\sum a_n x^n$。'], source: '课程例题改编' },
  { id: 'q-tj-7-11-b2', sectionId: 'tj-7-11', difficulty: 'basic', kind: 'blank', stem: '设 $y=\\sum a_n x^n$，则 $y\'=\\sum$____$a_n x^{n-1}$（填字母）', answer: 'n', accept: [], answerLatex: 'n', analysis: ['逐项求导得系数 $n$。'], source: '课程例题改编' },
  { id: 'q-tj-7-11-i1', sectionId: 'tj-7-11', difficulty: 'intermediate', kind: 'choice', stem: '幂级数解法常用于', options: ['非线性方程', '仅常系数方程', '代数方程', '变系数线性方程'], answer: 'D', analysis: ['尤其适用于变系数线性方程。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-11-i2', sectionId: 'tj-7-11', difficulty: 'intermediate', kind: 'choice', stem: '代入方程后通过比较____确定系数', options: ['常数项', '任意项', '同次幂系数', '最高次项'], answer: 'C', analysis: ['比较同次幂系数得递推关系。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-11-i3', sectionId: 'tj-7-11', difficulty: 'intermediate', kind: 'blank', stem: '$y\'=y$ 设 $y=\\sum a_n x^n$，递推 $a_n=\\dfrac{a_{n-1}}{k}$，$k=$____（填字母）', answer: 'n', accept: [], answerLatex: 'n', analysis: ['$na_n=a_{n-1}$，故 $a_n=a_{n-1}/n$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-11-i4', sectionId: 'tj-7-11', difficulty: 'intermediate', kind: 'choice', stem: '$y\'=y$，$a_0=1$ 的幂级数解是', options: ['$e^x$', '$\\sin x$', '$\\dfrac{1}{1-x}$', '$\\cos x$'], answer: 'A', analysis: ['$a_n=1/n!$，即 $e^x$。'], source: '课后习题·期末模拟' },
  { id: 'q-tj-7-11-a1', sectionId: 'tj-7-11', difficulty: 'advanced', kind: 'choice', stem: '$y\'\'+y=0$，$a_0=1,a_1=0$ 的幂级数解为', options: ['$\\sin x$', '$e^x$', '$\\cos x$', '$e^{-x}$'], answer: 'C', analysis: ['偶次项 $a_{2k}=(-1)^k/(2k)!$，奇次项为 $0$，即 $\\cos x$。'], source: '考研真题改编' },
  { id: 'q-tj-7-11-a2', sectionId: 'tj-7-11', difficulty: 'advanced', kind: 'choice', stem: '$y\'=y$，$a_0=1$，则 $a_2$ 等于', options: ['$1$', '$\\dfrac{1}{2}$', '$\\dfrac{1}{4}$', '$2$'], answer: 'B', answerLatex: '\\dfrac{1}{2}', analysis: ['$a_1=1$，$a_2=a_1/2=\\dfrac{1}{2}$。'], source: '考研真题改编' },
]

export const ch7: Exercise[] = [...s71, ...s72, ...s73, ...s74, ...s75, ...s76, ...s77, ...s78, ...s79, ...s710, ...s711]