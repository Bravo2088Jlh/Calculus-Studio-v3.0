// 同济大学版《高等数学》第 2 章「导数与微分」· 跨教材精选
// 取材：大连理工大学《高等数学》第 2 章（导数的概念、求导法则、相关变化率、函数的微分、高阶导数与高阶微分、隐函数与参数方程求导）；
//       北京大学《高等数学》第 2 章（导数、复合函数与反函数的导数、无穷小量与微分、一阶微分的形式不变性、微分与近似计算、高阶导数与高阶微分）。
// 本文件小节属于同济版，题源只标 DUT / PK，共 5 小节 × 3 题 = 15 题。

import type { CrossProblem } from '../crossProblems'
import { DUT, PK } from './sources'

export const TJ_CH2_CROSS: CrossProblem[] = [
  // ===== tj-2-1 导数的概念 =====
  {
    id: 'xp-tj-2-1-1', sectionId: 'tj-2-1', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '设 $f(x)=\\begin{cases}x^{2},&x<0,\\\\2x+1,&x\\ge 0,\\end{cases}$，则 $f(x)$ 在 $x=0$ 处',
    options: [
      '连续且可导，且 $f\'(0)=2$',
      '不连续，因而不可导',
      '连续但不可导',
      '左、右导数都存在且相等',
    ], correct: 'B',
    hint: [
      '分界点处不能把 $x=0$ 代进某一侧的求导公式，要先比较 $\\lim\\limits_{x\\to 0^{-}}f(x)$、$\\lim\\limits_{x\\to 0^{+}}f(x)$ 与 $f(0)$ 是否相等。',
      '再回到定义，把差商 $\\dfrac{f(0+\\Delta x)-f(0)}{\\Delta x}$ 在 $\\Delta x\\to 0^{-}$ 与 $\\Delta x\\to 0^{+}$ 两个过程中分别取极限。',
    ],
    answer: [
      '$f(0)=1$，而 $\\lim\\limits_{x\\to 0^{-}}x^{2}=0\\ne 1=f(0)$，函数在 $x=0$ 处已经不连续，因此必不可导。',
      '左导数按定义是 $\\lim\\limits_{\\Delta x\\to 0^{-}}\\dfrac{(\\Delta x)^{2}-1}{\\Delta x}=\\lim\\limits_{\\Delta x\\to 0^{-}}\\left(\\Delta x-\\dfrac{1}{\\Delta x}\\right)=+\\infty$，并不存在，并非把 $x=0$ 代入 $(x^{2})\'=2x$ 所得的 $0$——分界点必须用含 $f(0)$ 的定义式算。选 B。',
    ],
  },
  {
    id: 'xp-tj-2-1-2', sectionId: 'tj-2-1', type: 'blank', source: PK, difficulty: 'advanced',
    stem: '若函数 $f(x)=\\begin{cases}ax+b,&x<3,\\\\x^{2},&x\\ge 3\\end{cases}$ 在 $x=3$ 处可导，则 $a+b=$ ____。',
    correct: '-3', accept: ['-3.0', '6-9'], answerLatex: '$-3$',
    hint: [
      '可导必先连续：由 $\\lim\\limits_{x\\to 3^{-}}(ax+b)=f(3)$ 得到关于 $a,b$ 的第一个方程。',
      '左、右导数都写成 $\\lim\\limits_{x\\to 3^{\\pm}}\\dfrac{f(x)-f(3)}{x-3}$；右端可直接约分，左端要把 $f(3)$ 用第一个方程替换成 $3a+b$ 才能提出因子 $x-3$。',
    ],
    answer: [
      '连续性给出 $3a+b=3^{2}=9$。',
      '右导数 $f\'_+(3)=\\lim\\limits_{x\\to 3^{+}}\\dfrac{x^{2}-9}{x-3}=\\lim\\limits_{x\\to 3^{+}}(x+2)=6$；左导数利用 $3a+b=9$ 得 $f\'_-(3)=\\lim\\limits_{x\\to 3^{-}}\\dfrac{(ax+b)-9}{x-3}=\\lim\\limits_{x\\to 3^{-}}\\dfrac{a(x-3)}{x-3}=a$。',
      '可导要求 $a=6$，再回代 $3a+b=9$ 得 $b=-9$，故 $a+b=-3$。',
    ],
  },
  {
    id: 'xp-tj-2-1-3', sectionId: 'tj-2-1', type: 'judge', source: PK, difficulty: 'basic',
    stem: '判断：若 $f(x)$ 在点 $x_0$ 处的左导数 $f\'_-(x_0)$ 与右导数 $f\'_+(x_0)$ 都存在，则 $f(x)$ 在 $x_0$ 处必可导。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '可导的定义是双侧差商极限 $\\lim\\limits_{\\Delta x\\to 0}\\dfrac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$ 存在，想想它与两个单侧极限的关系。',
      '拿 $f(x)=|x|$ 在 $x_0=0$ 处试验，分别算 $\\Delta x\\to 0^{+}$ 与 $\\Delta x\\to 0^{-}$ 的差商极限。',
    ],
    answer: [
      '$f(x)=|x|$ 在 $x=0$ 处，$f\'_+(0)=\\lim\\limits_{\\Delta x\\to 0^{+}}\\dfrac{|\\Delta x|}{\\Delta x}=1$，$f\'_-(0)=\\lim\\limits_{\\Delta x\\to 0^{-}}\\dfrac{-\\Delta x}{\\Delta x}=-1$，两个单侧导数确实都存在。',
      '但二者不相等，双侧差商极限不存在，故 $f$ 在尖点 $x=0$ 处不可导（曲线在该点没有唯一切线）。可导的充要条件是左、右导数存在并且相等，题面缺了「相等」这一条，判断为「错误」。',
    ],
  },

  // ===== tj-2-2 函数的求导法则 =====
  {
    id: 'xp-tj-2-2-1', sectionId: 'tj-2-2', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '函数 $y=\\ln(\\cos 2x)$ 的导数是',
    options: [
      '$-\\tan 2x$',
      '$-2\\cot 2x$',
      '$2\\tan 2x$',
      '$-2\\tan 2x$',
    ], correct: 'D',
    hint: [
      '这是「外层 $\\ln u$、中层 $\\cos v$、最内层 $v=2x$」的复合，按链式法则由外向内逐层求导再相乘。',
      '三个因子依次是 $\\dfrac{1}{u}$、$-\\sin v$、$2$，最内层那个常数因子最容易漏。',
    ],
    answer: [
      '$y\'=\\dfrac{1}{\\cos 2x}\\cdot(-\\sin 2x)\\cdot 2=-\\dfrac{2\\sin 2x}{\\cos 2x}$。',
      '化简得 $y\'=-2\\tan 2x$；漏乘最内层的 $2$ 会落到选项 A，忘记 $(\\cos v)\'=-\\sin v$ 的负号会落到选项 C，把 $\\sin$、$\\cos$ 的导数互换则会落到选项 B。选 D。',
    ],
  },
  {
    id: 'xp-tj-2-2-2', sectionId: 'tj-2-2', type: 'blank', source: PK, difficulty: 'intermediate',
    stem: '曲线 $y=x^{x}$（$x>0$）在点 $x=1$ 处切线的斜率为 ____。',
    correct: '1', accept: ['1.0', '1+ln1'], answerLatex: '$1$',
    hint: [
      '幂指函数既不是幂函数也不是指数函数，先两边取对数 $\\ln y=x\\ln x$（或改写成 $y=e^{x\\ln x}$）再求导。',
      '求导后左端是 $\\dfrac{y\'}{y}$，右端用乘积法则；解出 $y\'$ 再代 $x=1$，注意 $\\ln 1=0$。',
    ],
    answer: [
      '取对数得 $\\ln y=x\\ln x$，两边对 $x$ 求导：$\\dfrac{y\'}{y}=\\ln x+1$，故 $y\'=x^{x}(\\ln x+1)$。',
      '代入 $x=1$：$k=y\'\\big|_{x=1}=1^{1}(\\ln 1+1)=1$，相应切线方程为 $y-1=x-1$，即 $y=x$。',
    ],
  },
  {
    id: 'xp-tj-2-2-3', sectionId: 'tj-2-2', type: 'solution', source: DUT, difficulty: 'advanced', answerLabel: '详解',
    stem: '求 $y=\\sin 2x\\cdot\\sin^{2}x$ 的导数，并把结果写成一个三角函数乘积的形式。',
    hint: [
      '先用积的法则分成两项：$(\\sin 2x)\'\\sin^{2}x+\\sin 2x\\,(\\sin^{2}x)\'$，两个括号里都还要用链式法则。',
      '两项可提出公因子 $2\\sin x$，剩下的 $\\cos 2x\\sin x+\\sin 2x\\cos x$ 用两角和的正弦公式合并。',
    ],
    answer: [
      '$(\\sin 2x)\'=2\\cos 2x$，$(\\sin^{2}x)\'=2\\sin x\\cos x$，故 $y\'=2\\cos 2x\\sin^{2}x+\\sin 2x\\cdot 2\\sin x\\cos x$。',
      '两项都含因子 $2\\sin x$，提出得 $y\'=2\\sin x\\left(\\cos 2x\\sin x+\\sin 2x\\cos x\\right)$。',
      '括号内取 $A=2x$、$B=x$，由 $\\sin(A+B)=\\sin A\\cos B+\\cos A\\sin B$ 合并为 $\\sin 3x$，于是 $y\'=2\\sin x\\sin 3x$。',
      '校验：积化和差给 $2\\sin x\\sin 3x=\\cos 2x-\\cos 4x$；另一方面 $y=\\dfrac{1}{2}\\sin 2x-\\dfrac{1}{4}\\sin 4x$，逐项求导也得 $\\cos 2x-\\cos 4x$，两法一致。',
    ],
  },

  // ===== tj-2-3 高阶导数 =====
  {
    id: 'xp-tj-2-3-1', sectionId: 'tj-2-3', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '设 $f(x)=\\cos x$，则 $f^{(2026)}(0)=$',
    options: [
      '$1$',
      '$0$',
      '$-1$',
      '$2026$',
    ], correct: 'C',
    hint: [
      '$\\cos x$ 逐次求导依次为 $-\\sin x$、$-\\cos x$、$\\sin x$、$\\cos x$，每 $4$ 阶循环一次。',
      '也可套用 $f^{(n)}(x)=\\cos\\left(x+\\dfrac{n\\pi}{2}\\right)$，先把阶数 $2026$ 除以 $4$ 看余数。',
    ],
    answer: [
      '$2026=4\\times 506+2$，与二阶导数同相位：$f^{(2026)}(x)=\\cos\\left(x+\\dfrac{2026\\pi}{2}\\right)=\\cos(x+1013\\pi)=-\\cos x$。',
      '代入 $x=0$ 得 $f^{(2026)}(0)=-1$。',
      '误把 $2026$ 当成 $4$ 的倍数会得到 $1$；误以为它是奇数阶（导数为 $\\pm\\sin x$）会得到 $0$。选 C。',
    ],
  },
  {
    id: 'xp-tj-2-3-2', sectionId: 'tj-2-3', type: 'solution', source: PK, difficulty: 'advanced', answerLabel: '详解',
    stem: '设 $y=x^{2}\\cos x$，用莱布尼茨公式求 $y^{(5)}$。',
    hint: [
      '莱布尼茨公式 $(uv)^{(n)}=\\sum\\limits_{k=0}^{n}\\binom{n}{k}u^{(n-k)}v^{(k)}$，把多项式取作 $u=x^{2}$，因为 $u$ 的三阶及以上导数恒为零，展开式只剩三项。',
      '$v=\\cos x$ 的各阶导数用 $v^{(k)}=\\cos\\left(x+\\dfrac{k\\pi}{2}\\right)$，依次写出 $k=5,4,3$ 三个值。',
    ],
    answer: [
      '取 $u=x^{2}$、$v=\\cos x$，则 $u\'=2x$、$u\'\'=2$、$u^{(k)}\\equiv 0$（$k\\ge 3$），故 $(uv)^{(5)}=\\binom{5}{0}x^{2}v^{(5)}+\\binom{5}{1}(2x)v^{(4)}+\\binom{5}{2}\\cdot 2\\cdot v^{(3)}$。',
      '相位公式给 $v^{(5)}=\\cos\\left(x+\\dfrac{5\\pi}{2}\\right)=-\\sin x$，$v^{(4)}=\\cos(x+2\\pi)=\\cos x$，$v^{(3)}=\\cos\\left(x+\\dfrac{3\\pi}{2}\\right)=\\sin x$。',
      '代入得 $y^{(5)}=-x^{2}\\sin x+10x\\cos x+20\\sin x=(20-x^{2})\\sin x+10x\\cos x$。',
      '校验：$x=0$ 处 $y=x^{2}\\cos x=x^{2}-\\dfrac{x^{4}}{2}+\\cdots$ 不含 $x^{5}$ 项，故应有 $y^{(5)}(0)=0$，上式代入 $x=0$ 正是 $0$。',
    ],
  },
  {
    id: 'xp-tj-2-3-3', sectionId: 'tj-2-3', type: 'judge', source: DUT, difficulty: 'advanced',
    stem: '判断：高阶微分与一阶微分一样具有形式不变性，即不论 $u$ 是自变量还是中间变量，$y=\\sin u$ 的二阶微分都可写成 $d^{2}y=-\\sin u\\,du^{2}$。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '一阶微分 $dy=\\cos u\\,du$ 的形式确实与 $u$ 的身份无关，这是「形式不变性」成立的那一阶。',
      '求二阶微分要对 $dy=\\cos u\\,du$ 再取一次微分，此时 $du$ 本身也是变量，需用乘积微分法则 $d(wv)=v\\,dw+w\\,dv$。',
    ],
    answer: [
      '$u$ 为自变量时 $d^{2}y=(\\sin u)\'\'\\,du^{2}=-\\sin u\\,du^{2}$；但 $u=\\varphi(x)$ 是中间变量时 $d^{2}u\\ne 0$。',
      '对 $dy=\\cos u\\,du$ 再取微分：$d^{2}y=d(\\cos u)\\cdot du+\\cos u\\cdot d^{2}u=-\\sin u\\,du^{2}+\\cos u\\,d^{2}u$，比自变量情形多出第二项。',
      '例如 $y=\\sin x^{2}$：按上式（$u=x^{2}$、$du=2x\\,dx$、$d^{2}u=2\\,dx^{2}$）得 $d^{2}y=\\left(2\\cos x^{2}-4x^{2}\\sin x^{2}\\right)dx^{2}$，与题面公式给出的 $-4x^{2}\\sin x^{2}\\,dx^{2}$ 不符。高阶微分不具形式不变性，判断为「错误」。',
    ],
  },

  // ===== tj-2-4 隐函数及参数方程求导 · 相关变化率 =====
  {
    id: 'xp-tj-2-4-1', sectionId: 'tj-2-4', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '一汽球从离开观察员 $200\\,\\mathrm{m}$ 处的地面铅直上升，上升速率为 $120\\,\\mathrm{m/min}$。当气球高度为 $200\\,\\mathrm{m}$ 时，观察员视线仰角 $\\alpha$ 的增加率为',
    options: [
      '$0.30\\,\\mathrm{rad/min}$',
      '$0.60\\,\\mathrm{rad/min}$',
      '$0.15\\,\\mathrm{rad/min}$',
      '$1.20\\,\\mathrm{rad/min}$',
    ], correct: 'A',
    hint: [
      '设上升 $t$ 分钟后高度为 $h$，先把几何关系写成 $\\tan\\alpha=\\dfrac{h}{200}$。',
      '两边对 $t$ 求导，左端是复合函数：$\\dfrac{d}{dt}\\tan\\alpha=\\sec^{2}\\alpha\\cdot\\dfrac{d\\alpha}{dt}$；数值要等求导完成后才代入。',
    ],
    answer: [
      '对 $\\tan\\alpha=\\dfrac{h}{200}$ 关于 $t$ 求导：$\\sec^{2}\\alpha\\cdot\\dfrac{d\\alpha}{dt}=\\dfrac{1}{200}\\cdot\\dfrac{dh}{dt}=\\dfrac{120}{200}=0.6$。',
      '所求时刻 $h=200$，故 $\\tan\\alpha=1$，$\\sec^{2}\\alpha=1+\\tan^{2}\\alpha=2$。',
      '于是 $\\dfrac{d\\alpha}{dt}=\\dfrac{0.6}{2}=0.30\\ \\mathrm{rad/min}$；若漏掉因子 $\\sec^{2}\\alpha$ 就会误得 $0.60$。选 A。',
    ],
  },
  {
    id: 'xp-tj-2-4-2', sectionId: 'tj-2-4', type: 'blank', source: PK, difficulty: 'intermediate',
    stem: '设 $y=y(x)$ 由参数方程 $x=\\ln\\left(1+t^{2}\\right)$，$y=t-\\arctan t$（$t>0$）确定，则曲线在 $t=1$ 对应点处的切线斜率为 ____。',
    correct: '1/2', accept: ['0.5', '2/4'], answerLatex: '$\\dfrac{1}{2}$',
    hint: [
      '参数方程求导用 $\\dfrac{dy}{dx}=\\dfrac{\\mathrm{d}y/\\mathrm{d}t}{\\mathrm{d}x/\\mathrm{d}t}$，先把 $x$、$y$ 各自对 $t$ 求导，不要直接对 $x$ 动手。',
      '$\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}=\\dfrac{2t}{1+t^{2}}$，$\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}=1-\\dfrac{1}{1+t^{2}}$，两式分母相同，相除时会被约掉。',
    ],
    answer: [
      '$\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}=1-\\dfrac{1}{1+t^{2}}=\\dfrac{t^{2}}{1+t^{2}}$，$\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}=\\dfrac{2t}{1+t^{2}}$（$t>0$ 时不为零）。',
      '故 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=\\dfrac{t^{2}/(1+t^{2})}{2t/(1+t^{2})}=\\dfrac{t}{2}$。',
      '代入 $t=1$ 得切线斜率 $k=\\dfrac{1}{2}$，对应点为 $\\left(\\ln 2,\\ 1-\\dfrac{\\pi}{4}\\right)$。',
    ],
  },
  {
    id: 'xp-tj-2-4-3', sectionId: 'tj-2-4', type: 'solution', source: DUT, difficulty: 'advanced', answerLabel: '详解',
    stem: '设 $y=y(x)$ 由方程 $x^{2}-xy+y^{2}=3$ 确定，求 $y\'$，并求 $y\'\'$ 在点 $(1,2)$ 处的值。',
    hint: [
      '两边对 $x$ 求导：$xy$ 用乘积法则，含 $y$ 的项都要再乘一个 $y\'$；解出 $y\'$ 后不必整理成显式函数，可先把点的坐标代入求 $y\'(1)$。',
      '求二阶导推荐对「一次求导后得到的等式」再求导一次（$y\'$ 也要按乘积、复合处理），最后统一代入数值，比对分式硬用商法则省力得多。',
    ],
    answer: [
      '两边求导：$2x-y-xy\' +2yy\'=0$，合并含 $y\'$ 的项得 $y\'(2y-x)=y-2x$，即 $y\'=\\dfrac{y-2x}{2y-x}$。',
      '点 $(1,2)$ 满足原方程（$1-2+4=3$），代入一阶结果：$y\'=\\dfrac{2-2}{4-1}=0$。',
      '对 $2x-y-xy\' +2yy\'=0$ 再对 $x$ 求导：$2-y\'-\\left(y\' +xy\'\'\\right)+2\\left(y\'\\right)^{2}+2yy\'\'=0$，即 $2-2y\' +2\\left(y\'\\right)^{2}-xy\'\' +2yy\'\'=0$。',
      '代入 $x=1$、$y=2$、$y\'=0$：$2-0+0-y\'\' +4y\'\'=0$，即 $2+3y\'\'=0$，故 $y\'\'\\big|_{(1,2)}=-\\dfrac{2}{3}$。',
      '校验：该点处曲线上支可显化为 $y=\\dfrac{x+\\sqrt{12-3x^{2}}}{2}$，直接求二阶导并在 $x=1$ 处取值同样得 $-\\dfrac{2}{3}$。',
    ],
  },

  // ===== tj-2-5 函数的微分 =====
  {
    id: 'xp-tj-2-5-1', sectionId: 'tj-2-5', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '函数 $y=x^{3}$，当 $x$ 由 $2$ 改变到 $2.01$ 时，函数的增量 $\\Delta y$ 与微分 $dy$ 分别为',
    options: [
      '$\\Delta y=0.12$，$dy=0.120601$',
      '$\\Delta y=0.120601$，$dy=0.12$',
      '$\\Delta y=dy=0.12$',
      '$\\Delta y=0.120601$，$dy=0.06$',
    ], correct: 'B',
    hint: [
      '微分只取增量的线性主部：$dy=f\'(x)\\,dx$，其中自变量的微分 $dx=\\Delta x=2.01-2$。',
      '$\\Delta y$ 是真实的函数值之差 $(2.01)^{3}-2^{3}$，要把立方算出来（或按 $(x+\\Delta x)^{3}-x^{3}$ 展开），它与 $dy$ 一般并不相等。',
    ],
    answer: [
      '$dy=3x^{2}\\,dx=3\\times 2^{2}\\times 0.01=0.12$。',
      '$\\Delta y=(2.01)^{3}-2^{3}=8.120601-8=0.120601$；用 $(x+\\Delta x)^{3}-x^{3}=3x^{2}\\Delta x+3x(\\Delta x)^{2}+(\\Delta x)^{3}$ 展开同样得 $0.12+0.0006+0.000001$。',
      '多出的 $0.000601$ 正是 $o(\\Delta x)$ 那部分高阶小量：微分是切线方向的增量，不是曲线上的增量（把两者位置互换会误选 A，把 $(x^{3})\'=3x^{2}$ 误记成 $3x$ 则得 $3\\times 2\\times 0.01=0.06$，即选项 D）。选 B。',
    ],
  },
  {
    id: 'xp-tj-2-5-2', sectionId: 'tj-2-5', type: 'blank', source: PK, difficulty: 'intermediate',
    stem: '用微分（线性近似）计算 $\\sqrt{4.1}$ 的近似值为 ____。',
    correct: '2.025', accept: ['2.0250', '2+0.25*0.1'], answerLatex: '$2.025$',
    hint: [
      '取 $f(x)=\\sqrt{x}$，在函数值好算的 $x_0=4$ 处展开，此时 $\\Delta x=4.1-4$。',
      '套用 $f(x_0+\\Delta x)\\approx f(x_0)+f\'(x_0)\\Delta x$，其中 $f\'(x)=\\dfrac{1}{2\\sqrt{x}}$。',
    ],
    answer: [
      '$f(4)=2$，$f\'(4)=\\dfrac{1}{2\\sqrt{4}}=\\dfrac{1}{4}=0.25$，$\\Delta x=0.1$。',
      '$\\sqrt{4.1}\\approx 2+0.25\\times 0.1=2.025$。',
      '与真值 $\\sqrt{4.1}\\approx 2.02485$ 比较，误差约 $1.5\\times 10^{-4}$，来源于被舍去的 $\\dfrac{f\'\'(\\xi)}{2}(\\Delta x)^{2}$ 项，量级合理。',
    ],
  },
  {
    id: 'xp-tj-2-5-3', sectionId: 'tj-2-5', type: 'solution', source: DUT, difficulty: 'intermediate', answerLabel: '详解',
    stem: '测得一球体的半径为 $R=6.0\\ \\mathrm{cm}$，测量的绝对误差限为 $\\delta_R=0.05\\ \\mathrm{cm}$。用 $V=\\dfrac{4}{3}\\pi R^{3}$ 计算体积，试估计体积的绝对误差限与相对误差限。',
    hint: [
      '绝对误差限用微分作近似：$\\delta_V\\approx\\left|V\'(R)\\right|\\delta_R$，先对 $R$ 求导。',
      '相对误差限是 $\\dfrac{\\delta_V}{V}$，把 $V=\\dfrac{4}{3}\\pi R^{3}$ 代入后 $\\pi$ 与 $R$ 的幂次会约掉一部分，得到一个只含 $\\dfrac{\\delta_R}{R}$ 的简洁表达式。',
    ],
    answer: [
      '$V\'(R)=4\\pi R^{2}$，故绝对误差限 $\\delta_V\\approx 4\\pi R^{2}\\delta_R=4\\pi\\times 6.0^{2}\\times 0.05=7.2\\pi\\approx 22.6\\ \\mathrm{cm}^{3}$。',
      '相对误差限 $\\dfrac{\\delta_V}{V}=\\dfrac{4\\pi R^{2}\\delta_R}{\\dfrac{4}{3}\\pi R^{3}}=3\\cdot\\dfrac{\\delta_R}{R}=3\\times\\dfrac{0.05}{6.0}=0.025$，即 $2.5\\%$。',
      '数值校验：$V=\\dfrac{4}{3}\\pi(6.0)^{3}=288\\pi\\approx 904.8\\ \\mathrm{cm}^{3}$，而 $\\dfrac{7.2\\pi}{288\\pi}=0.025$ 与上式一致。',
      '结论：体积的相对误差是半径相对误差的 $3$ 倍，这是 $R^{3}$ 带来的放大效应；若计算的是球面积 $4\\pi R^{2}$，放大倍数只有 $2$。',
    ],
  },
]
