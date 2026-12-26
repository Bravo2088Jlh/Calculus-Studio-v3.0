// 大连理工大学版《高等数学》第 2 章「一元函数微分学及其应用」· 跨教材精选
// 取材：同济大学《高等数学》第七版 第 2 章（导数与微分）、第 3 章（微分中值定理与导数应用）；
//       北京大学《高等数学》第 2 章（微分学）、第 4 章（微分学的应用）。
// 本文件小节属于大工版，题源只标 TJ / PK，共 11 小节 × 3 题 = 33 题。

import type { CrossProblem } from '../crossProblems'
import { PK, TJ } from './sources'

export const DUT_CH2_CROSS: CrossProblem[] = [
  // ===== dut-2-1 导数的概念 =====
  {
    id: 'xp-dut-2-1-1', sectionId: 'dut-2-1', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '设 $f(x)$ 在点 $x_0$ 处可导，则 $\\lim_{\\Delta x\\to 0}\\dfrac{f(x_0-\\Delta x)-f(x_0)}{\\Delta x}=$',
    options: ['$f\'(x_0)$', '$-f\'(x_0)$', '$2f\'(x_0)$', '$\\dfrac{f\'(x_0)}{2}$'], correct: 'B',
    hint: [
      '导数定义是 $f\'(x_0)=\\lim_{h\\to 0}\\dfrac{f(x_0+h)-f(x_0)}{h}$，想办法把分子里的 $x_0-\\Delta x$ 变成 $x_0+h$。',
      '令 $h=-\\Delta x$，则分母 $\\Delta x=-h$，且 $h\\to 0$ 与 $\\Delta x\\to 0$ 是同一过程。',
    ],
    answer: [
      '取 $h=-\\Delta x$，原式 $=\\lim_{h\\to 0}\\dfrac{f(x_0+h)-f(x_0)}{-h}=-\\lim_{h\\to 0}\\dfrac{f(x_0+h)-f(x_0)}{h}$。',
      '由可导假设后一极限就是 $f\'(x_0)$，故所求极限为 $-f\'(x_0)$，选 B。',
    ],
  },
  {
    id: 'xp-dut-2-1-2', sectionId: 'dut-2-1', type: 'blank', source: PK, difficulty: 'intermediate',
    stem: '曲线 $y=\\dfrac{1}{x}$ 在点 $\\left(\\dfrac{1}{2},\\,2\\right)$ 处切线的斜率为 ____。',
    correct: '-4', accept: ['(-4)', '-4.0'], answerLatex: '-4',
    hint: [
      '切线斜率就是该点的导数值；先把 $\\dfrac{1}{x}$ 写成幂函数 $x^{-1}$ 再套 $(x^{a})\'=ax^{a-1}$。',
      '求导后把切点横坐标 $x=\\dfrac{1}{2}$ 代入，注意结果是负数（曲线在该处下降）。',
    ],
    answer: [
      '$y=x^{-1}$，故 $y\'=-x^{-2}=-\\dfrac{1}{x^{2}}$。',
      '代入 $x=\\dfrac{1}{2}$：$k=y\'\\big|_{x=1/2}=-\\dfrac{1}{(1/2)^{2}}=-4$。',
      '相应切线方程为 $y-2=-4\\left(x-\\dfrac{1}{2}\\right)$，即 $4x+y-4=0$。',
    ],
  },
  {
    id: 'xp-dut-2-1-3', sectionId: 'dut-2-1', type: 'judge', source: TJ, difficulty: 'basic',
    stem: '判断：若函数 $f(x)$ 在点 $x_0$ 处连续，则 $f(x)$ 在 $x_0$ 处必可导。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '可导的充要条件是左、右导数都存在且相等：$f\'_-(x_0)=f\'_+(x_0)$。',
      '用 $f(x)=|x|$ 在 $x_0=0$ 处作试验，分别计算 $\\Delta x\\to 0^{+}$ 与 $\\Delta x\\to 0^{-}$ 的差商极限。',
    ],
    answer: [
      '$f(x)=|x|$ 在 $x=0$ 处连续，但差商 $\\dfrac{|0+\\Delta x|-0}{\\Delta x}=\\dfrac{|\\Delta x|}{\\Delta x}$ 当 $\\Delta x\\to 0^{+}$ 时为 $1$、当 $\\Delta x\\to 0^{-}$ 时为 $-1$。',
      '左、右导数不相等，故 $|x|$ 在尖点 $x=0$ 处不可导；「可导必连续」成立，反过来不成立。故判断为「错误」。',
    ],
  },

  // ===== dut-2-2 求导法则 =====
  {
    id: 'xp-dut-2-2-1', sectionId: 'dut-2-2', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '函数 $y=\\dfrac{\\ln x}{x^{2}}$（$x>0$）的导数是',
    options: ['$\\dfrac{2\\ln x-1}{x^{3}}$', '$\\dfrac{1-2\\ln x}{x^{2}}$', '$\\dfrac{1-2\\ln x}{x^{3}}$', '$\\dfrac{1+\\ln x}{x^{3}}$'], correct: 'C',
    hint: [
      '商法则 $\\left(\\dfrac{u}{v}\\right)\'=\\dfrac{u\'v-uv\'}{v^{2}}$，这里 $u=\\ln x$、$v=x^{2}$，注意分子是「先导后不导」的顺序。',
      '$\\dfrac{1}{x}\\cdot x^{2}=x$，分子可提出公因子 $x$ 与分母 $x^{4}$ 约简。',
    ],
    answer: [
      '$y\'=\\dfrac{\\dfrac{1}{x}\\cdot x^{2}-\\ln x\\cdot 2x}{(x^{2})^{2}}=\\dfrac{x-2x\\ln x}{x^{4}}$。',
      '分子分母同除 $x$（$x>0$）：$y\'=\\dfrac{1-2\\ln x}{x^{3}}$，选 C。',
    ],
  },
  {
    id: 'xp-dut-2-2-2', sectionId: 'dut-2-2', type: 'blank', source: PK, difficulty: 'advanced',
    stem: '设 $f(x)=x^{5}+2x+1$，则 $\\left(f^{-1}\\right)\'(4)=$ ____。',
    correct: '1/7', accept: ['(1)/(7)'], answerLatex: '1/7',
    hint: [
      '反函数求导法则：$\\left(f^{-1}\\right)\'(y_0)=\\dfrac{1}{f\'(x_0)}$，其中 $f(x_0)=y_0$，不必先求反函数表达式。',
      '先猜整数根解 $x^{5}+2x+1=4$；由 $f\'(x)=5x^{4}+2>0$ 知 $f$ 严格单调，这样的 $x_0$ 唯一。',
    ],
    answer: [
      '$f(x)=4$ 即 $x^{5}+2x-3=0$，$x=1$ 为其根；又 $f\'(x)=5x^{4}+2>0$，$f$ 严格增加，根唯一，故 $f^{-1}(4)=1$。',
      '$f\'(1)=5+2=7$，由反函数求导法则 $\\left(f^{-1}\\right)\'(4)=\\dfrac{1}{f\'(1)}=\\dfrac{1}{7}$。',
    ],
  },
  {
    id: 'xp-dut-2-2-3', sectionId: 'dut-2-2', type: 'solution', source: PK, difficulty: 'advanced',
    stem: '用对数求导法求幂指函数 $y=x^{\\sin x}$（$x>0$）的导数 $y\'$。',
    hint: [
      '取对数把「底数与指数都含 $x$」的式子化为乘积：$\\ln y=\\sin x\\cdot\\ln x$。',
      '左端是复合函数，$\\dfrac{d}{dx}\\ln y=\\dfrac{y\'}{y}$；右端用乘积法则。',
    ],
    answer: [
      '两边取对数：$\\ln y=\\sin x\\ln x$。',
      '对 $x$ 求导：$\\dfrac{y\'}{y}=\\cos x\\ln x+\\sin x\\cdot\\dfrac{1}{x}$。',
      '乘回 $y=x^{\\sin x}$：$y\'=x^{\\sin x}\\left(\\cos x\\ln x+\\dfrac{\\sin x}{x}\\right)$。',
      '自检：$x=\\dfrac{\\pi}{2}$ 时 $y\'=\\dfrac{\\pi}{2}\\left(0+\\dfrac{2}{\\pi}\\right)=1$，与该点数值差分一致。',
    ],
    answerLabel: '详解',
  },

  // ===== dut-2-3 相关变化率 =====
  {
    id: 'xp-dut-2-3-1', sectionId: 'dut-2-3', type: 'choice', source: TJ, difficulty: 'advanced',
    stem: '长 $13\\,\\mathrm{m}$ 的梯子斜靠在铅直墙上，底端距墙 $5\\,\\mathrm{m}$（顶端离地 $12\\,\\mathrm{m}$）。若底端以 $2\\,\\mathrm{m/s}$ 沿地面向外滑开，则此刻顶端下滑的速度大小为',
    options: ['$\\dfrac{12}{5}\\,\\mathrm{m/s}$', '$\\dfrac{5}{6}\\,\\mathrm{m/s}$', '$\\dfrac{6}{5}\\,\\mathrm{m/s}$', '$\\dfrac{5}{12}\\,\\mathrm{m/s}$'], correct: 'B',
    hint: [
      '设时刻 $t$ 时底端距墙 $x$、顶端高 $y$，几何约束为 $x^{2}+y^{2}=13^{2}$。',
      '两边对 $t$ 求导并用链式法则：$\\dfrac{d}{dt}x^{2}=2x\\dfrac{dx}{dt}$，$\\dfrac{d}{dt}y^{2}=2y\\dfrac{dy}{dt}$。',
    ],
    answer: [
      '$x^{2}+y^{2}=169$ 对 $t$ 求导得 $2x\\dot{x}+2y\\dot{y}=0$，即 $\\dot{y}=-\\dfrac{x}{y}\\dot{x}$。',
      '代入 $x=5,\\;y=12,\\;\\dot{x}=2$：$\\dot{y}=-\\dfrac{5}{12}\\times 2=-\\dfrac{5}{6}$。',
      '负号表示顶端高度在减小，下滑速度大小为 $\\dfrac{5}{6}\\,\\mathrm{m/s}$，选 B。',
    ],
  },
  {
    id: 'xp-dut-2-3-2', sectionId: 'dut-2-3', type: 'solution', source: TJ, difficulty: 'intermediate',
    stem: '球形气球充气后半径以恒定速率 $2\\,\\mathrm{cm/s}$ 增大。求半径 $r=5\\,\\mathrm{cm}$ 时体积的增加速率。',
    hint: [
      '球体积 $V=\\dfrac{4}{3}\\pi r^{3}$，其中 $r$ 是 $t$ 的函数，把等式两边对 $t$ 求导。',
      '链式法则：$\\dfrac{dV}{dt}=\\dfrac{dV}{dr}\\cdot\\dfrac{dr}{dt}$，而 $\\dfrac{dV}{dr}=4\\pi r^{2}$。',
    ],
    answer: [
      '$\\dfrac{dV}{dr}=4\\pi r^{2}$，故 $\\dfrac{dV}{dt}=4\\pi r^{2}\\cdot\\dfrac{dr}{dt}$。',
      '代入 $r=5,\\;\\dfrac{dr}{dt}=2$：$\\dfrac{dV}{dt}=4\\pi\\times 25\\times 2=200\\pi\\approx 6.28\\times 10^{2}\\,\\mathrm{cm^{3}/s}$。',
      '结论依赖 $r^{2}$：半径越大，维持同样的膨胀速率就需要越快的气流。',
    ],
    answerLabel: '详解',
  },
  {
    id: 'xp-dut-2-3-3', sectionId: 'dut-2-3', type: 'judge', source: TJ, difficulty: 'basic',
    stem: '判断：设 $x=x(t)$ 与 $y=y(t)$ 都可导，则把 $xy=1$ 两边对 $t$ 求导可得 $x\\dfrac{dy}{dt}+y\\dfrac{dx}{dt}=0$。',
    options: ['正确', '错误'], correct: 'A',
    hint: [
      '$x$ 与 $y$ 都是 $t$ 的函数，乘积法则形式不变，只是每个因子还要带上它对 $t$ 的导数。',
      '可取一组特殊解 $x=t,\\;y=\\dfrac{1}{t}$ 代入检验，看等式是否恒成立。',
    ],
    answer: [
      '$\\dfrac{d}{dt}(xy)=\\dfrac{dx}{dt}y+x\\dfrac{dy}{dt}$，而右端常数 $1$ 的导数为 $0$，故 $x\\dfrac{dy}{dt}+y\\dfrac{dx}{dt}=0$ 成立。',
      '验证：$x=t,\\;y=\\dfrac{1}{t}$ 时 $\\dot{x}=1,\\;\\dot{y}=-\\dfrac{1}{t^{2}}$，$x\\dot{y}+y\\dot{x}=-\\dfrac{1}{t}+\\dfrac{1}{t}=0$。故判断为「正确」。',
    ],
  },

  // ===== dut-2-4 函数的微分 =====
  {
    id: 'xp-dut-2-4-1', sectionId: 'dut-2-4', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '函数 $y=\\sin^{2}x$ 的微分 $dy$ 等于',
    options: ['$2\\sin x\\,\\mathrm dx$', '$\\cos 2x\\,\\mathrm dx$', '$2\\sin x\\cos^{2}x\\,\\mathrm dx$', '$\\sin 2x\\,\\mathrm dx$'], correct: 'D',
    hint: [
      '微分与导数的关系是 $dy=y\'\\,\\mathrm dx$；先对 $y=(\\sin x)^{2}$ 用链式法则，外层是平方。',
      '所得 $y\'$ 含两个因子之积，可先用倍角公式合并，再与选项对照。',
    ],
    answer: [
      '$y\'=2\\sin x\\cdot(\\sin x)\'=2\\sin x\\cos x$。',
      '故 $dy=2\\sin x\\cos x\\,\\mathrm dx=\\sin 2x\\,\\mathrm dx$，选 D。',
    ],
  },
  {
    id: 'xp-dut-2-4-2', sectionId: 'dut-2-4', type: 'blank', source: TJ, difficulty: 'intermediate',
    stem: '用微分作近似计算：$\\sqrt{1.04}\\approx$ ____（结果保留两位小数）。',
    correct: '1.02', accept: ['1.0198', '1.020'], answerLatex: '1.02',
    hint: [
      '取 $f(x)=\\sqrt{x}$、$x_0=1$、$\\Delta x=0.04$，用近似公式 $f(x_0+\\Delta x)\\approx f(x_0)+f\'(x_0)\\Delta x$。',
      '$f\'(x)=\\dfrac{1}{2\\sqrt{x}}$ 在 $x_0=1$ 处很好算，增量 $dy$ 是一个很整齐的小数。',
    ],
    answer: [
      '$f(1)=1$，$f\'(1)=\\dfrac{1}{2}$，故 $dy=\\dfrac{1}{2}\\times 0.04=0.02$。',
      '$\\sqrt{1.04}\\approx 1+0.02=1.02$（真值 $1.0198\\cdots$，误差约 $2\\times 10^{-3}$，确比 $\\Delta x$ 高阶）。',
    ],
  },
  {
    id: 'xp-dut-2-4-3', sectionId: 'dut-2-4', type: 'solution', source: TJ, difficulty: 'intermediate',
    stem: '设 $y=x^{3}-x$，$x$ 由 $2$ 变到 $2.01$。求改变量 $\\Delta y$ 与微分 $dy$，并说明两者的关系。',
    hint: [
      '$\\Delta y=f(x+\\Delta x)-f(x)$ 是精确改变量，$dy=f\'(x)\\,\\mathrm dx$ 是线性主部，此处 $\\Delta x=\\mathrm dx=0.01$。',
      '把 $(2+\\Delta x)^{3}$ 完全展开，就能看清 $\\Delta y$ 比 $dy$ 多出哪些项。',
    ],
    answer: [
      '$f(2)=8-2=6$；$f(2.01)=2.01^{3}-2.01=8.120601-2.01=6.110601$，故 $\\Delta y=0.110601$。',
      '$y\'=3x^{2}-1$，$y\'\\big|_{x=2}=11$，故 $dy=11\\times 0.01=0.11$。',
      '$\\Delta y-dy=0.000601$，正是展开式中的 $3x(\\Delta x)^{2}+(\\Delta x)^{3}=6\\times 10^{-4}+10^{-6}$，它是比 $\\Delta x$ 高阶的无穷小。',
      '结论：可微时 $\\Delta y=dy+o(\\Delta x)$，$dy$ 是 $\\Delta y$ 的线性主部，用 $0.11$ 代替 $0.110601$ 误差不到千分之一。',
    ],
    answerLabel: '详解',
  },

  // ===== dut-2-5 高阶导数与高阶微分 =====
  {
    id: 'xp-dut-2-5-1', sectionId: 'dut-2-5', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '设 $y=\\sin 2x$，则它的五阶导数 $y^{(5)}$ 为',
    options: ['$-32\\cos 2x$', '$32\\sin 2x$', '$32\\cos 2x$', '$16\\cos 2x$'], correct: 'C',
    hint: [
      '规律：$(\\sin ax)^{(n)}=a^{n}\\sin\\left(ax+\\dfrac{n\\pi}{2}\\right)$，每求一次导系数乘 $a$、相位加 $\\dfrac{\\pi}{2}$。',
      '这里 $a=2$、$n=5$，注意 $\\dfrac{5\\pi}{2}$ 与 $\\dfrac{\\pi}{2}$ 是终边相同的角。',
    ],
    answer: [
      '$y^{(5)}=2^{5}\\sin\\left(2x+\\dfrac{5\\pi}{2}\\right)=32\\sin\\left(2x+\\dfrac{5\\pi}{2}\\right)$。',
      '因 $\\dfrac{5\\pi}{2}=2\\pi+\\dfrac{\\pi}{2}$，所以 $\\sin\\left(2x+\\dfrac{5\\pi}{2}\\right)=\\sin\\left(2x+\\dfrac{\\pi}{2}\\right)=\\cos 2x$。',
      '故 $y^{(5)}=32\\cos 2x$，选 C。',
    ],
  },
  {
    id: 'xp-dut-2-5-2', sectionId: 'dut-2-5', type: 'blank', source: PK, difficulty: 'intermediate',
    stem: '设 $y=x^{4}$，若四阶微分写成 $\\mathrm d^{4}y=k\\,\\mathrm dx^{4}$，则常数 $k=$ ____。',
    correct: '24', accept: ['4!', '4*3*2*1'], answerLatex: '24',
    hint: [
      '$x$ 为自变量时 $\\mathrm d^{n}y=y^{(n)}\\,\\mathrm dx^{n}$，所以只要求四阶导数在任意点的值。',
      '逐次求导：$x^{4}$ 每求一次导，系数依次乘 $4,3,2,1$，次数每次减一。',
    ],
    answer: [
      '$y\'=4x^{3}$，$y\'\'=12x^{2}$，$y^{(3)}=24x$，$y^{(4)}=24$。',
      '故 $\\mathrm d^{4}y=24\\,\\mathrm dx^{4}$，即 $k=24=4!$（注意四阶导数已是常数，与 $x$ 无关）。',
    ],
  },
  {
    id: 'xp-dut-2-5-3', sectionId: 'dut-2-5', type: 'solution', source: PK, difficulty: 'advanced',
    stem: '用 Leibniz 公式求 $y=x^{2}\\cos x$ 的五阶导数 $y^{(5)}$。',
    hint: [
      'Leibniz 公式：$(uv)^{(n)}=\\sum\\limits_{k=0}^{n}\\binom{n}{k}u^{(n-k)}v^{(k)}$。',
      '把多项式因子放在 $v$ 上：$v=x^{2}$ 的三阶及以上导数为 $0$，求和只剩 $k=0,1,2$ 三项。',
    ],
    answer: [
      '取 $u=\\cos x$、$v=x^{2}$，则 $v\'=2x$、$v\'\'=2$、$v^{(k)}=0\\;(k\\ge 3)$。',
      '$u^{(5)}=\\cos\\left(x+\\dfrac{5\\pi}{2}\\right)=-\\sin x$，$u^{(4)}=\\cos x$，$u^{(3)}=\\sin x$。',
      '$y^{(5)}=\\binom{5}{0}u^{(5)}v+\\binom{5}{1}u^{(4)}v\'+\\binom{5}{2}u^{(3)}v\'\'=-x^{2}\\sin x+10x\\cos x+20\\sin x$。',
      '即 $y^{(5)}=10x\\cos x+(20-x^{2})\\sin x$。',
    ],
    answerLabel: '详解',
  },

  // ===== dut-2-6 隐函数及由参数方程所确定的函数的求导法则 =====
  {
    id: 'xp-dut-2-6-1', sectionId: 'dut-2-6', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '由方程 $x^{2}+xy+y^{2}=1$ 所确定的隐函数，其导数 $y\'$ 为',
    options: ['$-\\dfrac{2x+y}{x+2y}$', '$-\\dfrac{x+2y}{2x+y}$', '$\\dfrac{2x+y}{x+2y}$', '$-\\dfrac{2x+y}{2y}$'], correct: 'A',
    hint: [
      '把 $y$ 视为 $x$ 的函数，方程两边对 $x$ 求导：含 $y$ 的项每求一次导都要乘上 $y\'$。',
      '$xy$ 用乘积法则得 $y+xy\'$，$y^{2}$ 用链式法则得 $2yy\'$；再把含 $y\'$ 的项归到一边解出 $y\'$。',
    ],
    answer: [
      '两边对 $x$ 求导：$2x+\\left(y+xy\'\\right)+2yy\'=0$。',
      '合并含 $y\'$ 的项：$(x+2y)y\'=-(2x+y)$。',
      '故 $y\'=-\\dfrac{2x+y}{x+2y}$（在 $x+2y\\ne 0$ 处），选 A。',
    ],
  },
  {
    id: 'xp-dut-2-6-2', sectionId: 'dut-2-6', type: 'blank', source: PK, difficulty: 'intermediate',
    stem: '设参数方程 $x=\\ln(1+t^{2}),\\;y=t-\\arctan t$，则 $t=6$ 处 $\\dfrac{dy}{dx}=$ ____。',
    correct: '3', accept: ['3.0', '（3）'], answerLatex: '3',
    hint: [
      '参数方程求导：$\\dfrac{dy}{dx}=\\dfrac{\\psi\'(t)}{\\varphi\'(t)}$，先分别对 $t$ 求导。',
      '$\\varphi\'(t)=\\dfrac{2t}{1+t^{2}}$，而 $\\psi\'(t)=1-\\dfrac{1}{1+t^{2}}$ 通分后与 $\\varphi\'(t)$ 有公共分母，可以整体约掉。',
    ],
    answer: [
      '$\\varphi\'(t)=\\dfrac{2t}{1+t^{2}}$，$\\psi\'(t)=\\dfrac{1+t^{2}-1}{1+t^{2}}=\\dfrac{t^{2}}{1+t^{2}}$。',
      '故 $\\dfrac{dy}{dx}=\\dfrac{t^{2}/(1+t^{2})}{2t/(1+t^{2})}=\\dfrac{t}{2}$（$t\\ne 0$）。',
      '代入 $t=6$ 得 $\\dfrac{dy}{dx}=3$。',
    ],
  },
  {
    id: 'xp-dut-2-6-3', sectionId: 'dut-2-6', type: 'judge', source: TJ, difficulty: 'intermediate',
    stem: '判断：由参数方程 $x=\\varphi(t),\\;y=\\psi(t)$ 确定的函数，二阶导数恒有 $\\dfrac{d^{2}y}{dx^{2}}=\\dfrac{\\psi\'\'(t)}{\\varphi\'\'(t)}$。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '二阶导数是「对一阶导数 $\\dfrac{\\psi\'(t)}{\\varphi\'(t)}$ 这个 $t$ 的函数再求一次 $\\dfrac{1}{\\varphi\'(t)}\\dfrac{d}{dt}$」。',
      '用 $x=t^{2},\\;y=t^{3}$ 在 $t=1$ 处分别按两种算法各算一次，比较数值。',
    ],
    answer: [
      '正确公式为 $\\dfrac{d^{2}y}{dx^{2}}=\\dfrac{\\dfrac{d}{dt}\\left(\\dfrac{\\psi\'(t)}{\\varphi\'(t)}\\right)}{\\varphi\'(t)}$，分母是 $\\varphi\'(t)$ 而非 $\\varphi\'\'(t)$。',
      '反例：$x=t^{2},\\;y=t^{3}$ 时 $\\dfrac{dy}{dx}=\\dfrac{3t}{2}$，$\\dfrac{d^{2}y}{dx^{2}}=\\dfrac{3/2}{2t}=\\dfrac{3}{4t}$，在 $t=1$ 处为 $\\dfrac{3}{4}$；而 $\\dfrac{\\psi\'\'(1)}{\\varphi\'\'(1)}=\\dfrac{6}{2}=3$。故判断为「错误」。',
    ],
  },

  // ===== dut-2-7 微分中值定理 =====
  {
    id: 'xp-dut-2-7-1', sectionId: 'dut-2-7', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '函数 $f(x)=x^{2}$ 在区间 $[1,4]$ 上满足 Lagrange 中值定理结论的 $\\xi$ 等于',
    options: ['$1$', '$2$', '$\\dfrac{5}{2}$', '$4$'], correct: 'C',
    hint: [
      '定理断言存在 $\\xi\\in(1,4)$ 使 $f\'(\\xi)=\\dfrac{f(4)-f(1)}{4-1}$，先算右端的平均变化率。',
      '$f\'(x)=2x$，解一次方程即可；解出的点必须落在开区间内，端点不合要求。',
    ],
    answer: [
      '$\\dfrac{f(4)-f(1)}{4-1}=\\dfrac{16-1}{3}=5$。',
      '令 $f\'(\\xi)=2\\xi=5$，得 $\\xi=\\dfrac{5}{2}$，且 $\\dfrac{5}{2}\\in(1,4)$。',
      '$1$ 与 $4$ 是端点不属于开区间，$2$ 是区间 $[1,3]$ 情形的结果，故选 C。',
    ],
  },
  {
    id: 'xp-dut-2-7-2', sectionId: 'dut-2-7', type: 'proof', source: TJ, difficulty: 'intermediate',
    stem: '证明：对任意实数 $a,b$，都有 $|\\arctan a-\\arctan b|\\le |a-b|$。',
    hint: [
      '把 $\\arctan a-\\arctan b$ 看作 $f(t)=\\arctan t$ 在以 $a,b$ 为端点的区间上的增量，用 Lagrange 中值定理把它写成 $f\'(\\xi)(a-b)$。',
      '关键估计：$f\'(t)=\\dfrac{1}{1+t^{2}}$ 满足 $0<\\dfrac{1}{1+t^{2}}\\le 1$。',
    ],
    answer: [
      '当 $a=b$ 时两端皆为 $0$，不等式显然成立；下设 $a\\ne b$。',
      '取 $f(t)=\\arctan t$，它在 $a$ 与 $b$ 之间的闭区间上连续、开区间内可导，由 Lagrange 中值定理，存在介于 $a,b$ 之间的 $\\xi$，使 $\\arctan a-\\arctan b=f\'(\\xi)(a-b)=\\dfrac{a-b}{1+\\xi^{2}}$。',
      '因 $\\xi^{2}\\ge 0$，故 $0<\\dfrac{1}{1+\\xi^{2}}\\le 1$。',
      '两边取绝对值：$|\\arctan a-\\arctan b|=\\dfrac{1}{1+\\xi^{2}}\\,|a-b|\\le |a-b|$，证毕。',
    ],
    answerLabel: '证明',
  },
  {
    id: 'xp-dut-2-7-3', sectionId: 'dut-2-7', type: 'judge', source: TJ, difficulty: 'basic',
    stem: '判断：只要 $f(x)$ 在闭区间 $[a,b]$ 上连续，就必存在 $\\xi\\in(a,b)$ 使得 $f\'(\\xi)=0$。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      'Rolle 定理有三个条件：闭区间连续、开区间可导、两端点函数值相等，缺一不可。',
      '用 $f(x)=x$ 在 $[0,1]$ 上检验；再想想若函数在区间内有尖点，$f\'(\\xi)$ 是否一定有意义。',
    ],
    answer: [
      '$f(x)=x$ 在 $[0,1]$ 上连续，但 $f\'(x)\\equiv 1$，无论如何取 $\\xi$ 都不可能使 $f\'(\\xi)=0$。',
      '单靠连续性甚至不能保证导数存在（如 $f(x)=|x|$ 在 $x=0$ 处），此时 $f\'(\\xi)$ 可能无意义。故判断为「错误」。',
    ],
  },

  // ===== dut-2-8 利用导数求极限——L'Hospital 法则 =====
  {
    id: 'xp-dut-2-8-1', sectionId: 'dut-2-8', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '$\\lim_{x\\to 0}\\dfrac{e^{2x}-1-2x}{x^{2}}=$',
    options: ['$1$', '$\\dfrac{1}{2}$', '$0$', '$2$'], correct: 'D',
    hint: [
      '分子分母都趋于 $0$，是 $\\dfrac{0}{0}$ 型；分子求一次导后在 $x=0$ 处仍为 $0$，所以要连用法则两次。',
      '分子 $e^{2x}-1-2x$ 对 $x$ 求导得 $2e^{2x}-2$，再求导得 $4e^{2x}$；分母依次得 $2x$ 与 $2$。',
    ],
    answer: [
      '第一次：$\\lim\\limits_{x\\to 0}\\dfrac{e^{2x}-1-2x}{x^{2}}=\\lim\\limits_{x\\to 0}\\dfrac{2e^{2x}-2}{2x}$，仍是 $\\dfrac{0}{0}$。',
      '第二次：$=\\lim\\limits_{x\\to 0}\\dfrac{4e^{2x}}{2}=2$。',
      '故极限为 $2$，选 D。',
    ],
  },
  {
    id: 'xp-dut-2-8-2', sectionId: 'dut-2-8', type: 'blank', source: PK, difficulty: 'intermediate',
    stem: '$\\lim_{x\\to 0}\\dfrac{x-\\ln(1+x)}{x^{2}}=$ ____。',
    correct: '1/2', accept: ['(1)/(2)', '0.5'], answerLatex: '1/2',
    hint: [
      '$\\dfrac{0}{0}$ 型，先用一次洛必达法则，分子化为 $1-\\dfrac{1}{1+x}$。',
      '把 $1-\\dfrac{1}{1+x}$ 通分成 $\\dfrac{x}{1+x}$ 后，与分母 $2x$ 的公因子 $x$ 可直接约去，不必再用法则。',
    ],
    answer: [
      '一次洛必达：$\\lim\\limits_{x\\to 0}\\dfrac{1-\\dfrac{1}{1+x}}{2x}=\\lim\\limits_{x\\to 0}\\dfrac{\\dfrac{x}{1+x}}{2x}$。',
      '约去 $x$：$=\\lim\\limits_{x\\to 0}\\dfrac{1}{2(1+x)}=\\dfrac{1}{2}$。',
    ],
  },
  {
    id: 'xp-dut-2-8-3', sectionId: 'dut-2-8', type: 'solution', source: TJ, difficulty: 'advanced',
    stem: '求极限 $\\lim_{x\\to 0}\\left(\\dfrac{1}{\\sin^{2}x}-\\dfrac{1}{x^{2}}\\right)$。',
    hint: [
      '这是 $\\infty-\\infty$ 型，先通分化为 $\\dfrac{0}{0}$ 型：$\\dfrac{x^{2}-\\sin^{2}x}{x^{2}\\sin^{2}x}$。',
      '分母用等价无穷小 $\\sin^{2}x\\sim x^{2}$ 换成 $x^{4}$；分子把 $\\sin x$ 展开到 $x^{3}$ 项再平方。',
    ],
    answer: [
      '通分：原式 $=\\lim\\limits_{x\\to 0}\\dfrac{x^{2}-\\sin^{2}x}{x^{2}\\sin^{2}x}$，且 $x^{2}\\sin^{2}x\\sim x^{4}$。',
      '$\\sin x=x-\\dfrac{x^{3}}{6}+o(x^{3})$，故 $\\sin^{2}x=x^{2}-\\dfrac{x^{4}}{3}+o(x^{4})$，于是分子 $=\\dfrac{x^{4}}{3}+o(x^{4})$。',
      '因此原式 $=\\lim\\limits_{x\\to 0}\\dfrac{\\dfrac{x^{4}}{3}+o(x^{4})}{x^{4}}=\\dfrac{1}{3}$。',
      '注：若对通分后的式子硬用洛必达法则需连用四次，展开法显然更省力求。',
    ],
    answerLabel: '详解',
  },

  // ===== dut-2-9 Taylor 公式——用多项式逼近函数 =====
  {
    id: 'xp-dut-2-9-1', sectionId: 'dut-2-9', type: 'choice', source: TJ, difficulty: 'basic',
    stem: '$f(x)=\\ln(1+x)$ 的带 Peano 余项的三阶 Maclaurin 公式是',
    options: ['$x-\\dfrac{x^{2}}{2}+\\dfrac{x^{3}}{3}+o(x^{3})$', '$x-\\dfrac{x^{2}}{2}-\\dfrac{x^{3}}{3}+o(x^{3})$', '$x+\\dfrac{x^{2}}{2}+\\dfrac{x^{3}}{3}+o(x^{3})$', '$x-\\dfrac{x^{2}}{2}+\\dfrac{x^{3}}{6}+o(x^{3})$'], correct: 'A',
    hint: [
      '$\\ln(1+x)$ 的展开式系数规律为 $(-1)^{n-1}\\dfrac{x^{n}}{n}$：一次项为正、符号交替、分母是 $n$ 而不是 $n!$。',
      '也可逐阶求导验证：$f^{(n)}(x)=(-1)^{n-1}\\dfrac{(n-1)!}{(1+x)^{n}}$，在 $x=0$ 处取值后再除以 $n!$。',
    ],
    answer: [
      '$f(0)=0$，$f\'(0)=1$，$f\'\'(0)=-1$，$f^{(3)}(0)=2$。',
      '代入 $f(x)=f(0)+f\'(0)x+\\dfrac{f\'\'(0)}{2!}x^{2}+\\dfrac{f^{(3)}(0)}{3!}x^{3}+o(x^{3})$，得 $x-\\dfrac{x^{2}}{2}+\\dfrac{2}{6}x^{3}+o(x^{3})$。',
      '即 $\\ln(1+x)=x-\\dfrac{x^{2}}{2}+\\dfrac{x^{3}}{3}+o(x^{3})$，选 A（选项 D 把 $\\dfrac{1}{3}$ 误写成 $\\dfrac{1}{3!}$）。',
    ],
  },
  {
    id: 'xp-dut-2-9-2', sectionId: 'dut-2-9', type: 'blank', source: PK, difficulty: 'advanced',
    stem: '$f(x)=\\dfrac{1}{3-x}$ 的 Maclaurin 展开式中 $x^{2}$ 项的系数为 ____（用分数表示）。',
    correct: '1/27', accept: ['(1)/(27)'], answerLatex: '1/27',
    hint: [
      '先提常数化成几何级数标准形：$\\dfrac{1}{3-x}=\\dfrac{1}{3}\\cdot\\dfrac{1}{1-\\dfrac{x}{3}}$。',
      '代入 $\\dfrac{1}{1-u}=1+u+u^{2}+o(u^{2})\\;(u\\to 0)$，取 $u=\\dfrac{x}{3}$，展开后记得再乘最外面的 $\\dfrac{1}{3}$。',
    ],
    answer: [
      '$\\dfrac{1}{3-x}=\\dfrac{1}{3}\\left(1+\\dfrac{x}{3}+\\dfrac{x^{2}}{9}+o(x^{2})\\right)$。',
      '即 $\\dfrac{1}{3}+\\dfrac{x}{9}+\\dfrac{x^{2}}{27}+o(x^{2})$，故 $x^{2}$ 项系数为 $\\dfrac{1}{27}$。',
      '由展开式的唯一性还可读出 $f^{(2)}(0)=2!\\cdot\\dfrac{1}{27}=\\dfrac{2}{27}$。',
    ],
  },
  {
    id: 'xp-dut-2-9-3', sectionId: 'dut-2-9', type: 'solution', source: PK, difficulty: 'advanced',
    stem: '用 Taylor 公式求极限 $\\lim_{x\\to 0}\\dfrac{e^{x}-1-x-\\dfrac{x}{2}\\sin x}{\\sin x-x\\cos x}$。',
    hint: [
      '先看分母的最低次幂：$\\sin x-x\\cos x$ 的展开从 $x^{3}$ 开始，故分子分母都展开到 $x^{3}$（其余记为 $o(x^{3})$）。',
      '$\\dfrac{x}{2}\\sin x$ 中 $\\sin x$ 只需保留第一项，因为它前面已乘了一个 $x$。',
    ],
    answer: [
      '分子：$e^{x}-1-x=\\dfrac{x^{2}}{2}+\\dfrac{x^{3}}{6}+o(x^{3})$，$\\dfrac{x}{2}\\sin x=\\dfrac{x}{2}\\big(x+o(x^{2})\\big)=\\dfrac{x^{2}}{2}+o(x^{3})$，相减得 $\\dfrac{x^{3}}{6}+o(x^{3})$。',
      '分母：$\\sin x=x-\\dfrac{x^{3}}{6}+o(x^{3})$，$x\\cos x=x-\\dfrac{x^{3}}{2}+o(x^{3})$，相减得 $\\dfrac{x^{3}}{3}+o(x^{3})$。',
      '故原式 $=\\lim\\limits_{x\\to 0}\\dfrac{\\dfrac{1}{6}x^{3}+o(x^{3})}{\\dfrac{1}{3}x^{3}+o(x^{3})}=\\dfrac{1/6}{1/3}=\\dfrac{1}{2}$。',
      '要点：展开必须「上下同阶」，少展开一项就会把非零极限算成 $0$ 或算错。',
    ],
    answerLabel: '详解',
  },

  // ===== dut-2-10 利用导数研究函数的性态 =====
  {
    id: 'xp-dut-2-10-1', sectionId: 'dut-2-10', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '曲线 $y=\\dfrac{x^{2}}{x-1}$ 的斜渐近线方程为',
    options: ['$y=x-1$', '$y=x+1$', '$y=x$', '$y=2x+1$'], correct: 'B',
    hint: [
      '斜渐近线 $y=kx+b$ 由 $k=\\lim\\limits_{x\\to\\infty}\\dfrac{f(x)}{x}$、$b=\\lim\\limits_{x\\to\\infty}\\big(f(x)-kx\\big)$ 确定。',
      '算 $b$ 时先通分：$\\dfrac{x^{2}}{x-1}-x=\\dfrac{x^{2}-x(x-1)}{x-1}$，分子会降成一次式。',
    ],
    answer: [
      '$k=\\lim\\limits_{x\\to\\infty}\\dfrac{x^{2}}{x(x-1)}=\\lim\\limits_{x\\to\\infty}\\dfrac{x}{x-1}=1$。',
      '$b=\\lim\\limits_{x\\to\\infty}\\left(\\dfrac{x^{2}}{x-1}-x\\right)=\\lim\\limits_{x\\to\\infty}\\dfrac{x}{x-1}=1$。',
      '故斜渐近线为 $y=x+1$，选 B（该曲线另有铅直渐近线 $x=1$）。',
    ],
  },
  {
    id: 'xp-dut-2-10-2', sectionId: 'dut-2-10', type: 'solution', source: PK, difficulty: 'intermediate',
    stem: '求函数 $f(x)=x^{3}-6x^{2}-15x+4$ 的极大值与极小值。',
    hint: [
      '先求 $f\'(x)=3x^{2}-12x-15$ 并因式分解，解出全部驻点。',
      '再用第二充分条件：看 $f\'\'(x)=6x-12$ 在各驻点处的符号，负为极大、正为极小。',
    ],
    answer: [
      '$f\'(x)=3x^{2}-12x-15=3(x-5)(x+1)$，驻点 $x=-1$ 与 $x=5$。',
      '$x<-1$ 时 $f\'>0$，$-1<x<5$ 时 $f\'<0$，$x>5$ 时 $f\'>0$：$x=-1$ 处由增转减为极大值点，$x=5$ 处由减转增为极小值点。',
      '校验：$f\'\'(-1)=-18<0$、$f\'\'(5)=18>0$，与第一充分条件结论一致。',
      '极大值 $f(-1)=-1-6+15+4=12$；极小值 $f(5)=125-150-75+4=-96$。',
    ],
    answerLabel: '详解',
  },
  {
    id: 'xp-dut-2-10-3', sectionId: 'dut-2-10', type: 'proof', source: PK, difficulty: 'intermediate',
    stem: '证明：当 $x>0$ 时，$\\ln(1+x)<x$。',
    hint: [
      '构造辅助函数把不等式转化为函数的符号问题：令 $g(x)=x-\\ln(1+x)$，只需证 $x>0$ 时 $g(x)>0$。',
      '求导得 $g\'(x)=\\dfrac{x}{1+x}$，在 $x>0$ 上定号；再结合 $g(0)=0$ 与单调性判别法。',
    ],
    answer: [
      '设 $g(x)=x-\\ln(1+x)$，它在 $[0,+\\infty)$ 上连续，在 $(0,+\\infty)$ 内可导。',
      '$g\'(x)=1-\\dfrac{1}{1+x}=\\dfrac{x}{1+x}$，当 $x>0$ 时分子分母皆正，故 $g\'(x)>0$。',
      '由中值定理推论知 $g$ 在 $[0,+\\infty)$ 上严格单调增加，于是 $x>0$ 时 $g(x)>g(0)=0-\\ln 1=0$。',
      '即 $x-\\ln(1+x)>0$，故 $\\ln(1+x)<x$，证毕。',
    ],
    answerLabel: '证明',
  },

  // ===== dut-2-11 平面曲线的曲率 =====
  {
    id: 'xp-dut-2-11-1', sectionId: 'dut-2-11', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '抛物线 $y=x^{2}$ 在顶点 $\\left(0,\\,0\\right)$ 处的曲率半径为',
    options: ['$\\dfrac{1}{2}$', '$2$', '$1$', '$\\dfrac{1}{4}$'], correct: 'A',
    hint: [
      '$K=\\dfrac{|y\'\'|}{\\left(1+y\'^{2}\\right)^{3/2}}$，而曲率半径是曲率的倒数 $\\rho=\\dfrac{1}{K}$。',
      '这里 $y\'=2x$、$y\'\'=2$，代入 $x=0$ 后分母恰好为 $1$。',
    ],
    answer: [
      '$x=0$ 处 $y\'=0$、$y\'\'=2$，故 $K=\\dfrac{2}{(1+0)^{3/2}}=2$。',
      '曲率半径 $\\rho=\\dfrac{1}{K}=\\dfrac{1}{2}$，选 A（选 B 是把曲率本身当成了曲率半径）。',
    ],
  },
  {
    id: 'xp-dut-2-11-2', sectionId: 'dut-2-11', type: 'blank', source: TJ, difficulty: 'intermediate',
    stem: '曲线 $y=x^{3}$ 在原点处的曲率 $K=$ ____。',
    correct: '0', accept: ['0.0'], answerLatex: '0',
    hint: [
      '$y\'=3x^{2}$，$y\'\'=6x$，二者在 $x=0$ 处的值都要代入公式 $K=\\dfrac{|y\'\'|}{(1+y\'^{2})^{3/2}}$。',
      '分子取自二阶导数的绝对值，它在拐点处恰好消失。',
    ],
    answer: [
      '$x=0$ 处 $y\'=0$ 且 $y\'\'=0$，故 $K=\\dfrac{|0|}{(1+0)^{3/2}}=0$。',
      '原点是 $y=x^{3}$ 的拐点，两侧弯曲方向相反，此处曲线瞬时「像直线一样直」，曲率为 $0$。',
    ],
  },
  {
    id: 'xp-dut-2-11-3', sectionId: 'dut-2-11', type: 'solution', source: TJ, difficulty: 'advanced',
    stem: '求曲线 $y=\\ln x$ 在点 $\\left(1,\\,0\\right)$ 处的曲率、曲率半径，并写出曲率中心的坐标。',
    hint: [
      '先算 $y\'=\\dfrac{1}{x}$ 与 $y\'\'=-\\dfrac{1}{x^{2}}$ 在 $x=1$ 处的值，再代入 $K=\\dfrac{|y\'\'|}{(1+y\'^{2})^{3/2}}$。',
      '$2^{3/2}=2\\sqrt{2}$，故 $K$ 可有理化为 $\\dfrac{\\sqrt{2}}{4}$；曲率中心公式为 $\\left(x-\\dfrac{y\'(1+y\'^{2})}{y\'\'},\\;y+\\dfrac{1+y\'^{2}}{y\'\'}\\right)$。',
    ],
    answer: [
      '$x=1$ 处 $y\'=1$、$y\'\'=-1$，故 $K=\\dfrac{1}{(1+1)^{3/2}}=\\dfrac{1}{2\\sqrt{2}}=\\dfrac{\\sqrt{2}}{4}\\approx 0.354$。',
      '曲率半径 $\\rho=\\dfrac{1}{K}=2\\sqrt{2}$。',
      '曲率中心：$\\xi=1-\\dfrac{1\\times(1+1)}{-1}=3$，$\\eta=0+\\dfrac{1+1}{-1}=-2$，即 $\\left(3,\\,-2\\right)$，位于曲线凹的一侧。',
      '检验：$\\sqrt{(3-1)^{2}+(-2-0)^{2}}=\\sqrt{8}=2\\sqrt{2}=\\rho$，与曲率半径一致。',
    ],
    answerLabel: '详解',
  },
]
