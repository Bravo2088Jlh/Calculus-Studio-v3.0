import type { Exercise } from '../types'
import { blank, choice, proof, solution } from '../upgradeBuilders'

const s71: Exercise[] = [
  blank('q-tj-7-1-b2-v2', 'tj-7-1', 'intermediate', String.raw`求满足 $y\,''(x)=2x$、$y(0)=1$、$y\,'(0)=0$ 的函数 $y(x)$。`,
    String.raw`x^3/3+1`, String.raw`\dfrac{x^3}{3}+1`, [String.raw`1+x^3/3`, String.raw`x^3/3+1`],
    [String.raw`积分一次得 $y\,'(x)=x^2+C_1$，由 $y\,'(0)=0$ 得 $C_1=0$。`, String.raw`再积分得 $y(x)=\dfrac{x^3}{3}+C_2$，由 $y(0)=1$ 得 $C_2=1$。`, String.raw`故 $y(x)=\dfrac{x^3}{3}+1$；代回得 $y\,''=2x$、$y(0)=1$、$y\,'(0)=0$，条件全部满足。`]),
  choice('q-tj-7-1-a1-v2', 'tj-7-1', 'exam', String.raw`方程 $y\,'=3y^{2/3}$ 的通解为 $y=(x+C)^3$。解 $y\equiv0$ 与通解的关系是`,
    [String.raw`包含在通解中，取 $C=0$`, String.raw`与通解相同`, String.raw`不是方程的解`, String.raw`是奇解，不含于通解`], 'D',
    [String.raw`$y\equiv0$ 代入方程两边均为零，是解。`, String.raw`但 $(x+C)^3$ 恒不恒等于零，因此通解不含它。`, String.raw`在原点，$y\equiv0$ 与 $y=x^3$ 都满足 $y(0)=0$，初值解不唯一，故 $y\equiv0$ 是奇解。`]),
  proof('q-tj-7-1-nonunique-c112-a', 'tj-7-1', 'advanced', String.raw`证明初值问题 $y\,'=2\sqrt{|y|}$、$y(0)=0$ 在 $\mathbb R$ 上至少有两个不同的解。`,
    [String.raw`检验零解。`, String.raw`构造 $x\le0$ 时为零、$x\ge0$ 时为 $x^2$ 的分段解，并在接点处验证可导。`],
    [String.raw`$y_1\equiv0$ 代入原方程两边均为零。`, String.raw`构造 $y_2(x)=\begin{cases}0,&x\le0,\\x^2,&x\ge0.\end{cases}$ 在 $x=0$ 处可导且 $y_2\,'(0)=0$。`, String.raw`当 $x<0$ 时 $y_2\,'=0=2\sqrt{|y_2|}$；当 $x>0$ 时 $y_2\,'=2x=2\sqrt{x^2}$。`, String.raw`故 $y_2$ 也是全直线上的解，且 $y_1\ne y_2$，解不唯一。`],
    [String.raw`右端关于 $y$ 不满足 Lipschitz 条件，不能套用唯一性定理；分段构造还必须在接点处验证可导性。`]),
]

const s72: Exercise[] = [
  blank('q-tj-7-2-b2-v2', 'tj-7-2', 'intermediate', String.raw`求方程 $y\,'=6x^2$ 满足 $y(1)=2$ 的特解。`,
    String.raw`2x^3`, String.raw`2x^3`, [String.raw`y=2x^3`],
    [String.raw`积分得 $y=2x^3+C$。`, String.raw`由 $y(1)=2$ 得 $2+C=2$，所以 $C=0$。`, String.raw`故特解为 $y=2x^3$，代回可验证导数 $6x^2$ 与初值均正确。`]),
  choice('q-tj-7-2-i1-v2', 'tj-7-2', 'exam', String.raw`设 $y\,'=ay$、$y(0)=1$、$y(1)=2$。求参数 $a$ 及相应的 $y(x)$。`,
    [String.raw`$a=2,\ y=2^x$`, String.raw`$a=\ln2,\ y=2^x$`, String.raw`$a=\ln2,\ y=e^{2x}$`, String.raw`$a=-\ln2,\ y=2^{-x}$`], 'B',
    [String.raw`初值 $y(0)=1$ 给出通解中的常数为 $1$，故 $y=e^{ax}$。`, String.raw`由 $e^a=2$ 得 $a=\ln2$，从而 $y=e^{x\ln2}=2^x$。`, String.raw`若 $a$ 已规定为实数，实数指数保证 $e^a$ 严格递增，因此解唯一。`]),
  choice('q-tj-7-2-a1-v2', 'tj-7-2', 'advanced', String.raw`求初值问题 $y\,'=\dfrac{y}{x}$、$y(1)=1$ 的解的最大存在区间。`,
    [String.raw`$(-\infty,0)\cup(0,+\infty)$`, String.raw`$(-\infty,+\infty)$`, String.raw`$(0,+\infty)$`, String.raw`$[0,+\infty)$`], 'C',
    [String.raw`在 $x\ne0$ 时分离变量得 $y=Cx$。`, String.raw`由 $y(1)=1$ 得 $C=1$，故 $y=x$。`, String.raw`原方程在 $x=0$ 处无定义，因此包含初值点 $1$ 的最大连续区间是 $(0,+\infty)$，不能跨越 $0$。`]),
  solution('q-tj-7-2-blowup-c112-a', 'tj-7-2', 'exam', String.raw`求初值问题 $y\,'=y^2$、$y(0)=1$ 的最大存在区间，并说明区间右端点处解的行为。`,
    [String.raw`先分离变量，注意解在初始点附近为正。`, String.raw`由所得表达式确定分母为零的位置。`],
    [String.raw`分离变量得 $-\dfrac1y=x+C$。由 $y(0)=1$ 得 $C=-1$，所以 $y=\dfrac1{1-x}$。`, String.raw`该表达式在 $x\ne1$ 时满足微分方程，且 $y(0)=1$。`, String.raw`当 $x\to1^-$ 时 $y\to+\infty$，解不能在 $x=1$ 处继续。故最大存在区间为 $(-\infty,1)$。`],
    [String.raw`区间左端可无限延伸，右端有限；不能因为公式在 $x>1$ 也有定义，就把 $(1,+\infty)$ 并入最大区间。`]),
]

const s73: Exercise[] = [
  solution('q-tj-7-3-homogeneous-ivp-c112-a', 'tj-7-3', 'exam', String.raw`求方程 $y\,'=\dfrac yx+\left(\dfrac yx\right)^2$ 满足 $y(1)=1$ 的特解，并指出其可用区间。`,
    [String.raw`令 $u=y/x$，把方程化为可分离变量方程。`, String.raw`用 $u(1)=1$ 确定常数，注意反正切的主值范围。`],
    [String.raw`令 $u=y/x$，得 $u+xu\,'=u+u^2$，故 $u\,'=u^2/x$，即 $\dfrac{du}{u^2}=\dfrac{dx}{x}$。`, String.raw`积分得 $-\dfrac1u=\ln|x|+C$。由 $u(1)=1$ 得 $C=-1$，所以 $\dfrac1u=1-\ln x$，即 $u=\dfrac1{1-\ln x}$。`, String.raw`因此 $y=\dfrac{x}{1-\ln x}$。由 $1-\ln x>0$ 得可用区间 $(0,e)$；$x=e$ 时分母为零，解发散。`],
    [String.raw`初值 $x=1>0$ 确定 $|x|=x$；若误用 $\ln|x|$ 而不保留区间限制，会漏掉 $x=e$ 这一奇点。`]),
  proof('q-tj-7-3-singular-zero-c112-a', 'tj-7-3', 'exam', String.raw`设 $y$ 在包含 $0$ 的开区间 $I$ 上连续可导，$y(0)=0$，且对 $x\in I\setminus\{0\}$ 满足 $xy\,'(x)=y(x)$。证明存在常数 $C$，使 $y(x)=Cx$ 在 $I$ 上成立。`,
    [String.raw`分别在 $x<0$ 与 $x>0$ 上考察 $\left(\dfrac yx\right)\,'$。`, String.raw`利用 $y$ 在 $0$ 处可导确定接点处两常数满足的关系。`],
    [String.raw`当 $x\ne0$ 时，$\left(\dfrac yx\right)\,'=\dfrac{xy\,'-y}{x^2}=0$，故在 $I\cap(-\infty,0)$ 与 $I\cap(0,\infty)$ 上分别有 $y=C_-x$ 与 $y=C_+x$。`, String.raw`由连续性，$\lim\limits_{x\to0^+}C_+x=y(0)=0$ 不限制 $C_+$；左端同理。`, String.raw`在 $x=0$ 处，$\dfrac{y(h)-y(0)}h$ 在 $h>0$ 时等于 $C_+$，在 $h<0$ 时等于 $C_-$。可导要求 $C_-=C_+$。记共同常数为 $C$，即得 $y(x)=Cx$ 在 $I$ 上成立。`],
    [String.raw`如果只要求连续而不可导，则 $C_-$ 与 $C_+$ 可以不同；题目中的可导性是连接两侧解的关键。`]),
]

const s74: Exercise[] = [
  choice('q-tj-7-4-i3-v2', 'tj-7-4', 'intermediate', String.raw`求 $y\,'+y=x$、$y(0)=0$ 的特解，并计算 $y(1)$。`,
    [String.raw`$y=x-1-e^{-x},\ y(1)=1-e^{-1}$`, String.raw`$y=x-1+e^x,\ y(1)=e$`, String.raw`$y=x+1+e^{-x},\ y(1)=1+e^{-1}$`, String.raw`$y=x-1+e^{-x},\ y(1)=\dfrac1e$`], 'D',
    [String.raw`积分因子为 $e^x$，故 $(e^xy)\,'=xe^x$。`, String.raw`积分得 $e^xy=(x-1)e^x+C$，即 $y=x-1+Ce^{-x}$。`, String.raw`由 $y(0)=0$ 得 $C=1$，所以 $y(1)=1-1+e^{-1}=1/e$。`]),
  solution('q-tj-7-4-a1-v2', 'tj-7-4', 'exam', String.raw`求 Bernoulli 方程 $xy\,'-y=x^2y^2$ 满足 $y(1)=1$ 的特解。`,
    [String.raw`先除以 $x$ 化成标准形，再令 $u=1/y$。`, String.raw`用初值确定积分常数，并检查 $y=0$ 是否被遗漏。`],
    [String.raw`在 $x>0$ 且 $y\ne0$ 时，方程化为 $y\,'-\dfrac yx=xy^2$。令 $u=y^{-1}$，则 $u\,'=-y^{-2}y\,'$，代入得 $u\,'+\dfrac ux=-x$。`, String.raw`乘以 $x$ 得 $(xu)\,'=-x^2$，积分得 $xu=-\dfrac{x^3}{3}+C$。`, String.raw`初值给出 $u(1)=1$，故 $C=\dfrac43$。于是 $u=\dfrac{4-x^3}{3x}$，$y=\dfrac{3x}{4-x^3}$。`, String.raw`该解在 $0<x<\sqrt[3]4$ 上满足 $y\ne0$ 与原方程，且 $y(1)=1$；$y=0$ 不满足初值。`],
    [String.raw`初值点 $x=1$ 所在最大区间是 $(0,\sqrt[3]4)$，右端解趋于 $+\infty$，左端趋于 $0$ 但不能包含 $x=0$。`]),
  proof('q-tj-7-4-integrating-factor-c112-a', 'tj-7-4', 'advanced', String.raw`设 $P,Q$ 在区间 $I$ 上连续。证明一阶线性方程 $y\,'+P(x)y=Q(x)$ 乘以积分因子 $\mu(x)=e^{\int_{x_0}^xP(t)\,dt}$ 后，可化为 $(\mu y)\,'=\mu Q$。`,
    [String.raw`对 $\mu$ 求导，利用变上限积分求导公式。`, String.raw`展开 $(\mu y)\,'$ 并与原方程比较。`],
    [String.raw`由定义 $\mu(x)>0$ 且 $\mu\,'(x)=P(x)\mu(x)$，$\mu(x_0)=1$。`, String.raw`$(\mu y)\,'=\mu y\,'+\mu\,'y=\mu(y\,'+Py)$。`, String.raw`原方程左端等于 $Q$，故 $(\mu y)\,'=\mu Q$。因 $\mu$ 非零，这一步变形不丢失解，也不引入额外解。`],
    [String.raw`积分因子只需满足 $\mu\,'=P\mu$，乘上非零常数不影响结果；取 $\mu(x_0)=1$ 只是规范化。`]),
]

const s75: Exercise[] = [
  { ...solution('q-tj-7-5-a1-v2', 'tj-7-5', 'advanced', String.raw`求方程 $y\,''=1+y\,'^2$ 满足 $y(0)=0$、$y\,'(0)=0$ 的特解，并确定其最大存在区间。`,
    [String.raw`方程缺 $y$，令 $p=y\,'$（看作 $x$ 的函数），则 $y\,''=\dfrac{dp}{dx}$。`, String.raw`分离变量求 $p$，再积分求 $y$，注意正切函数的奇点。`],
    [String.raw`令 $p=y\,'$，得 $\dfrac{dp}{dx}=1+p^2$，即 $\dfrac{dp}{1+p^2}=dx$。`, String.raw`积分得 $\arctan p=x+C$。由 $p(0)=0$ 得 $C=0$，故 $p=\tan x$。`, String.raw`再积分得 $y=-\ln|\cos x|+C_2$，由 $y(0)=0$ 得 $C_2=0$。`, String.raw`在 $(-\pi/2,\pi/2)$ 内 $\cos x>0$，故 $y=-\ln\cos x$。当 $x\to(\pi/2)^-$ 时 $y\to+\infty$，所以最大存在区间为 $(-\pi/2,\pi/2)$。`],
    [String.raw`也可直接检验 $y\,''=\sec^2x=1+\tan^2x=1+y\,'^2$；若越过正切奇点，解不在该点有限。`]),
  erratum: String.raw`【C.1.3 勘误】原提示与解答首步把缺项类型和导数写错：方程 $y''=1+y'^2$ 缺的是 $y$ 而不是 $x$，应令 $p=y'$ 为 $x$ 的函数，$y''=\dfrac{dp}{dx}$；原文写成 $y'=p\dfrac{dp}{dx}$、$p\dfrac{dp}{dx}=1+p^2$，与后文 $\arctan p=x+C$ 不自洽。结果 $y=-\ln\cos x$、最大存在区间 $(-\pi/2,\pi/2)$ 不变。` },
  { ...proof('q-tj-7-5-reduction-c112-a', 'tj-7-5', 'exam', String.raw`设 $y_1(x)$ 是 $y\,''+P(x)y\,''+Q(x)y=0$ 在区间 $I$ 上的一个非零解，其中 $P,Q$ 连续。证明 $y_2(x)=y_1(x)\int_{x_0}^x\dfrac{e^{-\int_{x_0}^tP(s)\,ds}}{y_1(t)^2}\,dt$ 也是该方程的解。`,
    [String.raw`记 $W=y_1y_2\,''-y_1\,'y_2\,'$，利用 Abel 公式计算 $W$。`, String.raw`再验证 $y_2$ 对应的 Wronskian 非零，或用降阶公式回代。`],
    [String.raw`对 $y_1$ 求导可得 $W\,'+PW=0$，故 $W(x)=C e^{-\int_{x_0}^xP(s)\,ds}$。`, String.raw`令 $u=y_2/y_1$，则 $u\,'=\dfrac{e^{-\int_{x_0}^xP(s)\,ds}}{y_1^2}$，且 $u\,''+2\dfrac{y_1\,'}{y_1}u\,'=0$。`, String.raw`直接计算 $L[y_2]/y_1$ 得 $u\,''+(2y_1\,'/y_1+P)u\,'=0$，故 $y_2$ 是解。`, String.raw`又 $W(y_1,y_2)=y_1y_2\,'-y_1\,'y_2=y_1^2u\,'=e^{-\int_{x_0}^xP(s)\,ds}\ne0$，所以 $y_2$ 与 $y_1$ 线性无关。`],
    [String.raw`$y_1\ne0$ 保证商与积分有意义；该构造同时给出一个线性无关解，因此也提供通解。`]),
  hidden: true,
  supersededBy: 'q-tj-7-5-reduction-c112-a-v3',
  erratum: String.raw`【C.1.3 勘误】原题与解答有三处错误：(1) 二阶线性方程应为 $y''+P(x)y'+Q(x)y=0$，原文误把 $P(x)y'$ 写成 $P(x)y''$；(2) Wronskian 应为 $W=y_1y_2'-y_1'y_2$，原文多写了一个撇号；(3) 由 $y_2=y_1u$ 代入化出的降阶方程是 $u''+\left(2\dfrac{y_1'}{y_1}+P\right)u'=0$，原文漏掉了 $P$。结论（$y_2$ 是解且与 $y_1$ 线性无关）不变。正确修正版见 q-tj-7-5-reduction-c112-a-v3。` },
  { ...proof('q-tj-7-5-reduction-c112-a-v3', 'tj-7-5', 'intermediate', String.raw`设 $y_1(x)$ 是 $y\,''+P(x)y\,'+Q(x)y=0$ 在区间 $I$ 上的一个非零解，其中 $P,Q$ 连续。证明 $y_2(x)=y_1(x)\int_{x_0}^x\dfrac{e^{-\int_{x_0}^tP(s)\,ds}}{y_1(t)^2}\,dt$ 也是该方程的解，且与 $y_1$ 线性无关。`,
    [String.raw`记 $W=y_1y_2\,'-y_1\,'y_2$，利用 Abel 公式（$W\,'+PW=0$）求 $W$。`, String.raw`令 $u=y_2/y_1$，把 $W$ 与 $u\,'$ 联系起来，再回代验证。`],
    [String.raw`因 $y_1,y_2$ 都是解，$W\,'=y_1y_2\,''-y_1\,'\,'y_2=-PW$，故 $W(x)=Ce^{-\int_{x_0}^xP(s)\,ds}$。`, String.raw`令 $u=y_2/y_1$，则 $W=y_1^2u\,'$，故 $u\,'=\dfrac{W}{y_1^2}=\dfrac{e^{-\int_{x_0}^xP(s)\,ds}}{y_1^2}$，恰为降阶公式的被积函数。`, String.raw`代入计算得 $L[y_2]=y_1\left[u\,'\,'+\left(2\dfrac{y_1\,'}{y_1}+P\right)u\,'\right]=\dfrac1{y_1}\left[(y_1^2u\,')\,'+Py_1^2u\,'\right]=\dfrac1{y_1}(W\,'+PW)=0$，故 $y_2$ 是解。`, String.raw`又 $W(y_1,y_2)=y_1^2u\,'=e^{-\int_{x_0}^xP(s)\,ds}\ne0$，所以 $y_2$ 与 $y_1$ 线性无关。`],
    [String.raw`$y_1\ne0$ 保证商与积分有意义；该构造同时给出一个线性无关解，因此也提供通解。`]), revision: 3 },
]

const s76: Exercise[] = [
  { ...proof('q-tj-7-6-a1-v2', 'tj-7-6', 'exam', String.raw`设 $y_1,y_2$ 是方程 $y\,''+P(x)y\,''+Q(x)y=0$ 在区间 $I$ 上的两个解，其中 $P,Q$ 连续。证明 $y_1,y_2$ 线性无关当且仅当 $W(y_1,y_2)(x)\not\equiv0$；并说明为何只需考察一个固定点。`,
    [String.raw`先证 Wronskian 满足 Abel 方程 $W\,'+PW=0$。`, String.raw`用初值线性方程组证明 $W$ 在某点为零会导致两解线性相关。`],
    [String.raw`由叠加原理，$W=y_1y_2\,''-y_1\,'y_2$ 满足 $W\,'+PW=0$，故 $W(x)=W(x_0)e^{-\int_{x_0}^xP(t)\,dt}$。`, String.raw`指数因子非零，所以 $W$ 要么恒为零，要么处处非零。`, String.raw`若 $W(x_0)=0$，则存在不全为零的 $c_1,c_2$ 使 $c_1y_1(x_0)+c_2y_2(x_0)=0$ 且 $c_1y_1\,'(x_0)+c_2y_2\,'(x_0)=0$。`, String.raw`由常数组合仍是解及存在唯一性，该组合在 $I$ 上恒为零，故 $y_1,y_2$ 线性相关。反之，若线性相关，显然 $W\equiv0$。`],
    [String.raw`“Wronskian 恒为零则线性相关”对任意可微函数并不成立，但对同一线性方程的解，由 Abel 公式可得此结论。`]),
  erratum: String.raw`【C.1.3 勘误】原题与解答各有一处笔误：二阶线性方程应为 $y''+P(x)y'+Q(x)y=0$（原文误写为 $P(x)y''$）；Wronskian 应为 $W=y_1y_2'-y_1'y_2$（原文 $y_1y_2''$ 多了一个撇号）。结论不变。正确修正版见 q-tj-7-6-a1-v3。` },
  { ...proof('q-tj-7-6-a1-v3', 'tj-7-6', 'intermediate', String.raw`设 $y_1,y_2$ 是方程 $y\,''+P(x)y\,'+Q(x)y=0$ 在区间 $I$ 上的两个解，其中 $P,Q$ 连续。证明 $y_1,y_2$ 线性无关当且仅当 $W(y_1,y_2)(x)\not\equiv0$；并说明为何只需考察一个固定点。`,
    [String.raw`先证 Wronskian 满足 Abel 方程 $W\,'+PW=0$。`, String.raw`用初值线性方程组证明 $W$ 在某点为零会导致两解线性相关。`],
    [String.raw`由 $y_1,y_2$ 都是解可得 $W=y_1y_2\,'-y_1\,'y_2$ 满足 $W\,'=-PW$，故 $W(x)=W(x_0)e^{-\int_{x_0}^xP(t)\,dt}$。`, String.raw`指数因子非零，所以 $W$ 要么恒为零，要么处处非零。`, String.raw`若 $W(x_0)=0$，则存在不全为零的 $c_1,c_2$ 使 $c_1y_1(x_0)+c_2y_2(x_0)=0$ 且 $c_1y_1\,'(x_0)+c_2y_2\,'(x_0)=0$。`, String.raw`由常数组合仍是解及存在唯一性，该组合在 $I$ 上恒为零，故 $y_1,y_2$ 线性相关。反之，若线性相关，显然 $W\equiv0$。`],
    [String.raw`“Wronskian 恒为零则线性相关”对任意可微函数并不成立，但对同一线性方程的解，由 Abel 公式可得此结论。`]), revision: 3 },
  proof('q-tj-7-6-a2-v2', 'tj-7-6', 'advanced', String.raw`设 $y^*$ 是非齐次线性方程 $L[y]=f$ 的一个特解，$Y=C_1y_1+C_2y_2$ 是对应齐次方程的通解。证明非齐次方程的通解为 $y=Y+y^*$。`,
    [String.raw`先由线性验证 $Y+y^*$ 是非齐次解。`, String.raw`再证明任一非齐次解 $y$ 与 $y^*$ 的差是对应齐次解。`],
    [String.raw`$L[Y+y^*]=L[Y]+L[y^*]=0+f$，故它是非齐次解。`, String.raw`对任意非齐次解 $y$，令 $z=y-y^*$，则 $L[z]=L[y]-L[y^*]=f-f=0$。`, String.raw`因此 $z$ 是对应齐次解，可写成 $Y$，从而 $y=Y+y^*$。`, String.raw`反之 $Y$ 中的两个独立任意常数不能被初值条件全部消去，否则不能表示所有特解。`],
    [String.raw`非齐次通解不是两个特解之和；一个特解加上齐次通解才覆盖全部解。`]),
]

const s77: Exercise[] = [
  { ...choice('q-tj-7-7-b2-v2', 'tj-7-7', 'exam', String.raw`设 $a$ 为实常数，求方程 $y\,''-2ay\,''+(a^2-1)y=0$ 的通解。`,
    [String.raw`$y=e^{ax}(C_1e^x+C_2e^{-x})$`, String.raw`$y=e^{ax}(C_1+C_2x)$`, String.raw`$y=C_1e^x+C_2e^{-x}$`, String.raw`$y=e^{-ax}(C_1e^x+C_2e^{-x})$`], 'A',
    [String.raw`特征方程为 $r^2-2ar+a^2-1=0$，即 $(r-a)^2=1$。`, String.raw`两特征根为 $r_1=a+1,r_2=a-1$，恒为相异实根。`, String.raw`故通解为 $y=C_1e^{(a+1)x}+C_2e^{(a-1)x}$，等价于 $e^{ax}(C_1e^x+C_2e^{-x})$。`]),
  erratum: String.raw`【C.1.3 勘误】原题方程误写为 $y''-2ay''+(a^2-1)y=0$，与解答所用的特征方程 $r^2-2ar+a^2-1=0$ 不符；正确方程为 $y''-2ay'+(a^2-1)y=0$。选项 A 不变。正确修正版见 q-tj-7-7-b2-v3。` },
  { ...choice('q-tj-7-7-b2-v3', 'tj-7-7', 'exam', String.raw`设 $a$ 为实常数，求方程 $y\,''-2ay\,'+(a^2-1)y=0$ 的通解。`,
    [String.raw`$y=e^{ax}(C_1e^x+C_2e^{-x})$`, String.raw`$y=e^{ax}(C_1+C_2x)$`, String.raw`$y=C_1e^x+C_2e^{-x}$`, String.raw`$y=e^{-ax}(C_1e^x+C_2e^{-x})$`], 'A',
    [String.raw`特征方程为 $r^2-2ar+a^2-1=0$，即 $(r-a)^2=1$。`, String.raw`两特征根为 $r_1=a+1,r_2=a-1$，恒为相异实根（与 $a$ 无关）。`, String.raw`故通解为 $y=C_1e^{(a+1)x}+C_2e^{(a-1)x}$，等价于 $e^{ax}(C_1e^x+C_2e^{-x})$。`]), revision: 3 },
  { ...choice('q-tj-7-7-i1-v2', 'tj-7-7', 'intermediate', String.raw`求 $y\,''-3y\,''+2y=0$ 满足 $y(0)=1$、$y\,'(0)=0$ 的特解。`,
    [String.raw`$e^x+e^{2x}$`, String.raw`$2e^x+e^{2x}$`, String.raw`$2e^x-e^{2x}$`, String.raw`$e^x-2e^{2x}$`], 'C',
    [String.raw`特征根为 $1,2$，故 $y=C_1e^x+C_2e^{2x}$。`, String.raw`初值得 $C_1+C_2=1$ 且 $C_1+2C_2=0$。`, String.raw`解得 $C_2=-1,C_1=2$，故 $y=2e^x-e^{2x}$。`]),
  erratum: String.raw`【C.1.3 勘误】原题方程误写为 $y''-3y''+2y=0$（把 $y'$ 写成 $y''$），与解答中的特征根 $1,2$ 不符；正确方程为 $y''-3y'+2y=0$。选项 C 不变。正确修正版见 q-tj-7-7-i1-v3。` },
  { ...choice('q-tj-7-7-i1-v3', 'tj-7-7', 'intermediate', String.raw`求 $y\,''-3y\,'+2y=0$ 满足 $y(0)=1$、$y\,'(0)=0$ 的特解。`,
    [String.raw`$e^x+e^{2x}$`, String.raw`$2e^x+e^{2x}$`, String.raw`$2e^x-e^{2x}$`, String.raw`$e^x-2e^{2x}$`], 'C',
    [String.raw`特征方程 $r^2-3r+2=0$ 的根为 $1,2$，故 $y=C_1e^x+C_2e^{2x}$。`, String.raw`初值得 $C_1+C_2=1$ 且 $C_1+2C_2=0$。`, String.raw`解得 $C_2=-1,C_1=2$，故 $y=2e^x-e^{2x}$。`]), revision: 3 },
  { ...choice('q-tj-7-7-a1-v2', 'tj-7-7', 'exam', String.raw`设 $\alpha,\beta$ 为实常数且 $\beta>0$。方程 $y\,''+2\alpha y\,''+(\alpha^2+\beta^2)y=0$ 的通解为`,
    [String.raw`$e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$`, String.raw`$e^{-\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$`, String.raw`$C_1e^{\alpha x}+C_2e^{-\alpha x}$`, String.raw`$C_1\cos\alpha x+C_2\sin\alpha x$`], 'B',
    [String.raw`特征方程为 $r^2+2\alpha r+\alpha^2+\beta^2=0$，即 $(r+\alpha)^2+\beta^2=0$。`, String.raw`故 $r=-\alpha\pm\beta i$，对应实值通解 $e^{-\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$。`, String.raw`$\beta>0$ 保证两特征根不同且解中的两个实任意常数独立。`]),
  erratum: String.raw`【C.1.3 勘误】原题方程误写为 $y''+2\alpha y''+(\alpha^2+\beta^2)y=0$，与解答所用特征方程 $r^2+2\alpha r+\alpha^2+\beta^2=0$ 不符；正确方程为 $y''+2\alpha y'+(\alpha^2+\beta^2)y=0$。选项 B 不变。正确修正版见 q-tj-7-7-a1-v3。` },
  { ...choice('q-tj-7-7-a1-v3', 'tj-7-7', 'exam', String.raw`设 $\alpha,\beta$ 为实常数且 $\beta>0$。方程 $y\,''+2\alpha y\,'+(\alpha^2+\beta^2)y=0$ 的通解为`,
    [String.raw`$e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$`, String.raw`$e^{-\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$`, String.raw`$C_1e^{\alpha x}+C_2e^{-\alpha x}$`, String.raw`$C_1\cos\alpha x+C_2\sin\alpha x$`], 'B',
    [String.raw`特征方程为 $r^2+2\alpha r+\alpha^2+\beta^2=0$，即 $(r+\alpha)^2+\beta^2=0$。`, String.raw`故 $r=-\alpha\pm\beta i$，对应实值通解 $e^{-\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$。`, String.raw`$\beta>0$ 保证两特征根不同且解中的两个实任意常数独立；$\alpha=0$ 时退化为 $C_1\cos\beta x+C_2\sin\beta x$。`]), revision: 3 },
]

const s78: Exercise[] = [
  choice('q-tj-7-8-i1-v2', 'tj-7-8', 'intermediate', String.raw`方程 $y\,''+y=\cos x$ 的一个特解应设为（$A$ 为待定常数）`,
    [String.raw`$A\cos x$`, String.raw`$Ax\sin x$`, String.raw`$Ax^2\cos x$`, String.raw`$A\sin x$`], 'B',
    [String.raw`非齐次项为 $e^{0x}\cos x$，$\lambda=0$ 不是特征根，但 $\pm i$ 是单特征根，对应共振因子 $k=1$。`, String.raw`故特解应设为 $x(A_1\cos x+A_2\sin x)$ 的一般形式；由于右端只有余弦，可检验 $Ax\sin x$ 足够。`, String.raw`代入得 $y\,''+y=2A\cos x$，比较系数得 $A=1/2$。`]),
  { ...choice('q-tj-7-8-a1-v2', 'tj-7-8', 'advanced', String.raw`求 $y\,''-2y\,''+y=e^x$ 的通解。`,
    [String.raw`$y=(C_1+C_2x)e^x+\dfrac12x^2$`, String.raw`$y=(C_1+C_2x+\dfrac12x^2)e^x$`, String.raw`$y=(C_1+C_2x+\dfrac12x^2)e^{-x}$`, String.raw`$y=(C_1+C_2x+x^2)e^x$`], 'B',
    [String.raw`特征方程为 $(r-1)^2=0$，齐次通解 $Y=(C_1+C_2x)e^x$。`, String.raw`$1$ 是二重特征根，设 $y^*=Ax^2e^x$。代入得 $y^*\,''-2y^*\,''+y^*=2Ae^x$。`, String.raw`故 $A=1/2$，通解为 $(C_1+C_2x+\dfrac12x^2)e^x$。`]),
  erratum: String.raw`【C.1.3 勘误】原题方程误写为 $y''-2y''+y=e^x$（应为 $y''-2y'+y=e^x$），解答中的特征方程 $(r-1)^2=0$ 与验算 $y^{*\prime\prime}-2y^{*\prime}+y^*=2Ae^x$ 均按正确方程进行。选项 B 不变。正确修正版见 q-tj-7-8-a1-v3。` },
  { ...choice('q-tj-7-8-a1-v3', 'tj-7-8', 'advanced', String.raw`求 $y\,''-2y\,'+y=e^x$ 的通解。`,
    [String.raw`$y=(C_1+C_2x)e^x+\dfrac12x^2$`, String.raw`$y=(C_1+C_2x+\dfrac12x^2)e^x$`, String.raw`$y=(C_1+C_2x+\dfrac12x^2)e^{-x}$`, String.raw`$y=(C_1+C_2x+x^2)e^x$`], 'B',
    [String.raw`特征方程为 $(r-1)^2=0$，齐次通解 $Y=(C_1+C_2x)e^x$。`, String.raw`$1$ 是二重特征根，故设 $y^*=Ax^2e^x$。计算得 $y^*\,'=A(2x+x^2)e^x$、$y^*\,'\,'=A(2+4x+x^2)e^x$，代入得 $y^*\,'\,'-2y^*\,'+y^*=2Ae^x$。`, String.raw`比较系数得 $A=1/2$，通解为 $(C_1+C_2x+\dfrac12x^2)e^x$。`]), revision: 3 },
  solution('q-tj-7-8-resonance-c112-a', 'tj-7-8', 'exam', String.raw`求方程 $y\,''+y=x+\cos x$ 的通解，并验证所得特解。`,
    [String.raw`分别对 $x$ 与 $\cos x$ 设特解，再利用叠加原理。`, String.raw`$\cos x$ 对应共振，需要乘 $x$。`],
    [String.raw`齐次通解为 $C_1\cos x+C_2\sin x$。对 $x$ 设 $y_1^*=Ax+B$，代入得 $Ax+B=x$，故 $A=1,B=0$。`, String.raw`对 $\cos x$，设 $y_2^*=x(C\cos x+D\sin x)$。代入计算得 $y_2^*\,''+y_2^*=-2C\sin x+2D\cos x$。`, String.raw`比较系数得 $C=0,D=1/2$，故 $y_2^*=\dfrac x2\sin x$。`, String.raw`因此通解为 $y=C_1\cos x+C_2\sin x+x+\dfrac x2\sin x$。验证 $\left(\dfrac x2\sin x\right)\,''+\dfrac x2\sin x=\cos x$。`],
    [String.raw`非齐次项含共振余弦，仅设常数倍 $\cos x$ 会得到零而无法匹配右端。`]),
  { ...proof('q-tj-7-8-shift-c112-a', 'tj-7-8', 'exam', String.raw`设 $p,q,\lambda$ 为实常数。作代换 $y=e^{\lambda x}u$，证明方程 $y\,''+py\,''+qy=e^{\lambda x}P_m(x)$ 化为 $u\,''+(2\lambda+p)u\,'+(\lambda^2+p\lambda+q)u=P_m(x)$。`,
    [String.raw`令 $D=d/dx$，把左端写成 $[(D+\lambda)^2+p(D+\lambda)+q]y$。`, String.raw`利用 $De^{\lambda x}u=e^{\lambda x}(D+\lambda)u$，再除以非零因子 $e^{\lambda x}$。`],
    [String.raw`令 $D=d/dx$，则 $y\,'=e^{\lambda x}(u\,'+\lambda u)$，$y\,''=e^{\lambda x}(u\,'' +2\lambda u\,'+\lambda^2u)$。`, String.raw`代入并提取公共因子 $e^{\lambda x}$，约去这个非零因子，得 $u\,''+2\lambda u\,'+\lambda^2u+p(u\,'+\lambda u)+qu=P_m$。`, String.raw`合并同类项即得 $u\,''+(2\lambda+p)u\,'+(\lambda^2+p\lambda+q)u=P_m$。`],
    [String.raw`$e^{\lambda x}$ 对一切实数 $x$ 非零，故代换等价；该式清楚显示特征多项式的平移如何产生特解中的共振乘子。`]),
  hidden: true,
  supersededBy: 'q-tj-7-8-shift-c112-a-v3',
  erratum: String.raw`【C.1.3 勘误】原题与解答各有一处笔误：方程应为 $y''+py'+qy=e^{\lambda x}P_m(x)$（原文误写 $py''$），结论应为 $u''+(2\lambda+p)u'+(\lambda^2+p\lambda+q)u=P_m(x)$（原文 $u'$ 少一个撇号）。推导方向与结论不变。正确修正版见 q-tj-7-8-shift-c112-a-v3。` },
  { ...proof('q-tj-7-8-shift-c112-a-v3', 'tj-7-8', 'exam', String.raw`设 $p,q,\lambda$ 为实常数。作代换 $y=e^{\lambda x}u$，证明方程 $y\,''+py\,'+qy=e^{\lambda x}P_m(x)$ 化为 $u\,''+(2\lambda+p)u\,'+(\lambda^2+p\lambda+q)u=P_m(x)$。`,
    [String.raw`令 $D=d/dx$，把左端写成 $[(D+\lambda)^2+p(D+\lambda)+q]u$。`, String.raw`利用 $De^{\lambda x}u=e^{\lambda x}(D+\lambda)u$，再除以非零因子 $e^{\lambda x}$。`],
    [String.raw`令 $D=d/dx$，则 $y\,'=e^{\lambda x}(u\,'+\lambda u)$，$y\,''=e^{\lambda x}(u\,''+2\lambda u\,'+\lambda^2u)$。`, String.raw`代入并提取公共因子 $e^{\lambda x}$，约去这个非零因子，得 $u\,''+2\lambda u\,'+\lambda^2u+p(u\,'+\lambda u)+qu=P_m$。`, String.raw`合并同类项即得 $u\,''+(2\lambda+p)u\,'+(\lambda^2+p\lambda+q)u=P_m$。`],
    [String.raw`$e^{\lambda x}$ 对一切实数 $x$ 非零，故代换等价；该式清楚显示特征多项式的平移如何产生特解中的共振乘子（$\lambda$ 为单根时 $2\lambda+p\ne0$，为二重根时 $\lambda^2+p\lambda+q=0$ 而一次项系数变为 $p+2\lambda$）。`]), revision: 3 },
]

const s79: Exercise[] = [
  choice('q-tj-7-9-b1-v2', 'tj-7-9', 'advanced', String.raw`在 Euler 方程中令 $x=e^t$（$t=\ln x$）化为常系数方程时，必须注意`,
    [String.raw`该代换只在 $x>0$ 时直接适用；$x<0$ 时可令 $t=\ln|x|$ 并保留 $x$ 的符号`, String.raw`该代换对 $x\ne0$ 都直接给出 $t=\ln x$`, String.raw`必须同时有 $y>0$`, String.raw`该代换只适用于 $x=1$`], 'A',
    [String.raw`实数对数要求 $x>0$，故 $x=e^t$ 直接适用于正半轴。`, String.raw`$x<0$ 时取 $t=\ln|x|$，仍有 $dt/dx=1/x$，可完成同样的导数计算，最后代回 $x=-e^t$。`, String.raw`代换不要求 $y>0$；$x=0$ 则是方程可能的奇点，不能直接取对数。`]),
  choice('q-tj-7-9-i1-v2', 'tj-7-9', 'advanced', String.raw`令 $t=\ln x$（$x>0$），则 $x^2y\,''$ 用 $y_t,y_{tt}$ 表示为`,
    [String.raw`$y_{tt}+y_t$`, String.raw`$y_{tt}$`, String.raw`$y_{tt}-2y_t$`, String.raw`$y_{tt}-y_t$`], 'D',
    [String.raw`$xy\,'=y_t$，且 $x\dfrac{d}{dx}=\dfrac{d}{dt}$。`, String.raw`$x^2y\,''=x\dfrac{d}{dx}(xy\,')-xy\,'=x\dfrac{d}{dt}y_t-y_t$。`, String.raw`故 $x^2y\,''=y_{tt}-y_t$。`]),
  { ...proof('q-tj-7-9-a1-v2', 'tj-7-9', 'advanced', String.raw`求 Euler 方程 $x^2y\,''-3xy\,''+3y=0$ 在 $x>0$ 上的通解。`,
    [String.raw`令 $t=\ln x$，把两个导数项全部换成 $t$ 的导数。`, String.raw`解所得常系数方程，再代回 $t=\ln x$。`],
    [String.raw`由 $x^2y\,''=y_{tt}-y_t$、$xy\,'=y_t$，原方程化为 $y_{tt}-4y_t+3y=0$。`, String.raw`特征方程 $r^2-4r+3=0$ 的根为 $1,3$，故 $y(t)=C_1e^t+C_2e^{3t}$。`, String.raw`代回得 $y(x)=C_1x+C_2x^3$（$x>0$）。`, String.raw`在 $x<0$ 上，同一组函数 $C_1x+C_2x^3$ 也满足原方程，可作为另一区间的通解。`],
    [String.raw`$x=0$ 是奇点，正负半轴上的通解常数可以不同，不能在跨越零的区间上强行合并为同一个二参数公式。`]),
  erratum: String.raw`【C.1.3 勘误】原题方程误写为 $x^2y''-3xy''+3y=0$（应为 $x^2y''-3xy'+3y=0$），解答按 $xy'=y_t$ 化为 $y_{tt}-4y_t+3y=0$ 是正确方程的结果；通解 $y=C_1x+C_2x^3$ 不变。正确修正版见 q-tj-7-9-a1-v3。` },
  { ...proof('q-tj-7-9-a1-v3', 'tj-7-9', 'advanced', String.raw`求 Euler 方程 $x^2y\,''-3xy\,'+3y=0$ 在 $x>0$ 上的通解。`,
    [String.raw`令 $t=\ln x$，把两个导数项全部换成 $t$ 的导数。`, String.raw`解所得常系数方程，再代回 $t=\ln x$。`],
    [String.raw`由 $x^2y\,''=y_{tt}-y_t$、$xy\,'=y_t$，原方程化为 $(y_{tt}-y_t)-3y_t+3y=0$，即 $y_{tt}-4y_t+3y=0$。`, String.raw`特征方程 $r^2-4r+3=0$ 的根为 $1,3$，故 $y(t)=C_1e^t+C_2e^{3t}$。`, String.raw`代回得 $y(x)=C_1x+C_2x^3$（$x>0$）。`, String.raw`在 $x<0$ 上，同一组函数 $C_1x+C_2x^3$ 也满足原方程，可作为另一区间的通解。`],
    [String.raw`$x=0$ 是奇点，正负半轴上的通解常数可以不同，不能在跨越零的区间上强行合并为同一个二参数公式。`]), revision: 3 },
]

const s710: Exercise[] = [
  choice('q-tj-7-10-a1-v2', 'tj-7-10', 'intermediate', String.raw`设 $\omega>0$，方程组 $\dfrac{dx}{dt}=y,\ \dfrac{dy}{dt}=-\omega^2x$ 满足 $x(0)=1,y(0)=0$ 的解为`,
    [String.raw`$x=\cos\omega t,\ y=-\omega\sin\omega t$`, String.raw`$x=\cos\omega t,\ y=\omega\sin\omega t$`, String.raw`$x=\sin\omega t,\ y=-\omega\cos\omega t$`, String.raw`$x=\cos\omega t,\ y=-\sin\omega t$`], 'A',
    [String.raw`消去 $y$ 得 $x\,''+\omega^2x=0$，通解为 $x=C_1\cos\omega t+C_2\sin\omega t$。`, String.raw`初值给出 $C_1=1,C_2=0$，故 $x=\cos\omega t$。`, String.raw`由 $y=x\,'$ 得 $y=-\omega\sin\omega t$，代回第二式可验证 $y\,'=-\omega^2\cos\omega t=-\omega^2x$。`]),
  solution('q-tj-7-10-hyperbolic-c112-a', 'tj-7-10', 'exam', String.raw`求方程组 $\dfrac{dx}{dt}=ay,\ \dfrac{dy}{dt}=ax$ 满足 $x(0)=1,y(0)=0$ 的解（$a>0$）。`,
    [String.raw`消去 $y$ 得 $x\,''-a^2x=0$。`, String.raw`用 $y=x\,'/a$ 回代，并验证初值。`],
    [String.raw`$x\,''=ay\,'=a^2x$，故 $x\,''-a^2x=0$，通解 $x=C_1e^{at}+C_2e^{-at}$。`, String.raw`初值给 $C_1+C_2=1$，且 $y(0)=x\,'(0)/a=0$ 给 $C_1-C_2=0$。`, String.raw`所以 $x=\cosh at,\ y=\sinh at$。检验 $x\,'=a\sinh at=ay$，$y\,'=a\cosh at=ax$。`],
    [String.raw`不能直接使用三角函数的解；$a>0$ 时特征根为相异实根 $\pm a$。`]),
]

const s711: Exercise[] = [
  blank('q-tj-7-11-b2-v2', 'tj-7-11', 'advanced', String.raw`方程 $(1-x)y\,'+y=0$ 的幂级数解设为 $y=\sum_{n=0}^{+\infty}a_nx^n$，且 $a_0=1$。则 $(a_1,a_2)=$`,
    String.raw`(-1,0)`, String.raw`(-1,0)`, ['(-1,0)', '-1,0', '(-1;0)', 'a1=-1,a2=0'],
    [String.raw`代入得 $\sum_{n\ge0}(n+1)a_{n+1}x^n+\sum_{n\ge0}(1-n)a_nx^n=0$。`, String.raw`比较系数得 $(n+1)a_{n+1}+(1-n)a_n=0$，即 $a_{n+1}=\dfrac{n-1}{n+1}a_n$。`, String.raw`$n=0$ 时 $a_1=-a_0=-1$；$n=1$ 时 $a_2=0$。事实上解为 $y=1-x$。`]),
  { ...proof('q-tj-7-11-i1-v2', 'tj-7-11', 'advanced', String.raw`设方程 $y\,''+xy\,'+y=0$ 的幂级数解为 $y=\sum_{n=0}^{+\infty}a_nx^n$。证明系数满足 $(n+2)(n+1)a_{n+2}+a_n=0$（$n\ge0$），并求 $a_2,a_3,a_4$。`,
    [String.raw`分别写出 $y\,'$、$y\,''$ 的幂级数并移位下标。`, String.raw`比较 $x^n$ 的系数。`],
    [String.raw`$y\,'=\sum_{n\ge0}(n+1)a_{n+1}x^n$，$y\,''=\sum_{n\ge0}(n+2)(n+1)a_{n+2}x^n$，$xy\,'=\sum_{n\ge1}na_nx^n$。`, String.raw`故 $\sum_{n\ge0}(n+2)(n+1)a_{n+2}x^n+\sum_{n\ge0}[(n+1)a_{n+1}+a_n]x^n=0$，比较系数即得递推式。`, String.raw`于是 $a_2=-a_0/2,\ a_3=-a_1/6,\ a_4=-a_2/12=a_0/24$。`],
    [String.raw`$xy\,'$ 从 $n=1$ 开始，合并时 $n=0$ 项自然为零；递推把 $a_{n+2}$ 用 $a_n$ 表示，偶、奇子列分别确定。`]),
  erratum: String.raw`【C.1.3 勘误】原题递推式与解答均多算了一个因子：把 $xy'+y=\sum_{n\ge0}(n+1)a_nx^n$ 代入并约去 $n+1$，正确递推为 $(n+2)a_{n+2}+a_n=0$（原文写成 $(n+2)(n+1)a_{n+2}+a_n=0$），故 $a_3=-a_1/3$、$a_4=-a_2/4=a_0/8$（原文 $-a_1/6$、$a_0/24$）。检验：取 $a_0=1,a_1=0$ 得 $y=1-\frac{x^2}2+\frac{x^4}8-\cdots=e^{-x^2/2}$，它确实满足 $y''+xy'+y=0$。正确修正版见 q-tj-7-11-i1-v3。` },
  { ...proof('q-tj-7-11-i1-v3', 'tj-7-11', 'advanced', String.raw`设方程 $y\,''+xy\,'+y=0$ 的幂级数解为 $y=\sum_{n=0}^{+\infty}a_nx^n$。证明系数满足 $(n+2)a_{n+2}+a_n=0$（$n\ge0$），并求 $a_2,a_3,a_4$。`,
    [String.raw`分别写出 $y\,'$、$y\,''$ 的幂级数并移位下标。`, String.raw`把 $xy\,'+y$ 合成一个和式，再比较 $x^n$ 的系数。`],
    [String.raw`$y\,'=\sum_{n\ge0}(n+1)a_{n+1}x^n$，$y\,''=\sum_{n\ge0}(n+2)(n+1)a_{n+2}x^n$，$xy\,'=\sum_{n\ge1}na_nx^n$。`, String.raw`$xy\,'+y=\sum_{n\ge0}(n+1)a_nx^n$。代入得 $\sum_{n\ge0}(n+2)(n+1)a_{n+2}x^n+\sum_{n\ge0}(n+1)a_nx^n=0$，约去 $n+1\ne0$ 即得 $(n+2)a_{n+2}+a_n=0$。`, String.raw`于是 $a_2=-\dfrac{a_0}{2},\ a_3=-\dfrac{a_1}{3},\ a_4=-\dfrac{a_2}{4}=\dfrac{a_0}{8}$。`],
    [String.raw`合并时 $n=0$ 项也不缺；递推把 $a_{n+2}$ 用 $a_n$ 表示，偶、奇子列分别确定。取 $a_0=1,a_1=0$ 得 $y=1-\dfrac{x^2}2+\dfrac{x^4}8-\cdots=e^{-x^2/2}$，代回原方程可验证。`]), revision: 3 },
]

export const upgrades: Exercise[] = [...s71, ...s72, ...s73, ...s74, ...s75, ...s76, ...s77, ...s78, ...s79, ...s710, ...s711]
