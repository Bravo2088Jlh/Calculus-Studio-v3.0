// 大连理工大学版《高等数学》第 3 章「一元函数积分学及其应用」· 跨教材精选
// 取材：同济大学《高等数学》第七版 第 4 章（不定积分）、第 5 章（定积分与反常积分）、第 6 章（定积分的应用）；
//       北京大学《高等数学》第 2 章（不定积分与定积分、变上限积分、微积分基本定理）、
//       第 3 章（换元法、分部积分法、有理式积分、定积分的计算与应用）、第 11 章（广义积分及其审敛）。
// 本文件小节属于大工版，题源只标 TJ / PK，共 6 小节 × 3 题 = 18 题。

import type { CrossProblem } from '../crossProblems'
import { PK, TJ } from './sources'

export const DUT_CH3_CROSS: CrossProblem[] = [
  // ===== dut-3-1 不定积分 =====
  {
    id: 'xp-dut-3-1-1', sectionId: 'dut-3-1', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '不定积分 $\\int\\dfrac{x\\,dx}{1+x^{4}}=$',
    options: ['$\\arctan x^{2}+C$', '$\\dfrac{1}{2}\\arctan x^{2}+C$', '$\\dfrac{1}{2}\\ln\\left(1+x^{4}\\right)+C$', '$\\dfrac{1}{2}\\arctan x^{2}$'], correct: 'B',
    hint: [
      '把 $x\\,dx$ 凑成 $\\dfrac{1}{2}d\\left(x^{2}\\right)$，并把 $x^{4}$ 看成 $\\left(x^{2}\\right)^{2}$。',
      '换元后用基本公式 $\\int\\dfrac{du}{1+u^{2}}=\\arctan u+C$；不定积分的结果必须保留任意常数。',
    ],
    answer: [
      '令 $u=x^{2}$，则 $du=2x\\,dx$，原式 $=\\dfrac{1}{2}\\int\\dfrac{du}{1+u^{2}}=\\dfrac{1}{2}\\arctan u+C$。',
      '回代 $u=x^{2}$ 得 $\\dfrac{1}{2}\\arctan x^{2}+C$。验算：$\\left(\\dfrac{1}{2}\\arctan x^{2}\\right)^{\\prime}=\\dfrac{1}{2}\\cdot\\dfrac{2x}{1+x^{4}}=\\dfrac{x}{1+x^{4}}$，与被积函数一致。选 B。',
    ],
  },
  {
    id: 'xp-dut-3-1-2', sectionId: 'dut-3-1', type: 'blank', source: PK, difficulty: 'intermediate',
    stem: '已知曲线 $y=f(x)$ 上任意一点处的切线斜率为 $4x^{3}$，且曲线通过点 $(1,2)$。设 $f(x)=x^{4}+C$，则 $f(2)=$ ____。',
    correct: '17', accept: ['f(2)=17', '17.0'], answerLatex: '$17$',
    hint: [
      '切线斜率就是导数值：$f^{\\prime}(x)=4x^{3}$，两边积分得 $f(x)=x^{4}+C$。',
      '把已知点 $(1,2)$ 的坐标代入函数本身（不是代入导数）定出常数 $C$，再算 $f(2)$。',
    ],
    answer: [
      '由 $f^{\\prime}(x)=4x^{3}$ 积分得 $f(x)=\\int 4x^{3}dx=x^{4}+C$。',
      '代入 $f(1)=2$：$1+C=2$，故 $C=1$，$f(x)=x^{4}+1$。',
      '于是 $f(2)=2^{4}+1=16+1=17$。',
    ],
  },
  {
    id: 'xp-dut-3-1-3', sectionId: 'dut-3-1', type: 'solution', source: TJ, difficulty: 'intermediate', answerLabel: '详解',
    stem: '求不定积分 $\\int\\dfrac{dx}{x^{2}-4}$。',
    hint: [
      '先分解分母：$x^{2}-4=(x-2)(x+2)$，把它拆成两个一次因式分式之和。',
      '待定系数：设 $\\dfrac{1}{(x-2)(x+2)}=\\dfrac{A}{x-2}+\\dfrac{B}{x+2}$，通分后比较系数（或代入分母的根）。',
    ],
    answer: [
      '$\\dfrac{1}{(x-2)(x+2)}=\\dfrac{1}{4}\\left(\\dfrac{1}{x-2}-\\dfrac{1}{x+2}\\right)$，因为 $\\dfrac{1}{x-2}-\\dfrac{1}{x+2}=\\dfrac{(x+2)-(x-2)}{x^{2}-4}=\\dfrac{4}{x^{2}-4}$。',
      '逐项积分：$\\dfrac{1}{4}\\left(\\ln|x-2|-\\ln|x+2|\\right)+C$（两个对数各带绝对值，$C$ 合并为一个）。',
      '合并对数得 $\\int\\dfrac{dx}{x^{2}-4}=\\dfrac{1}{4}\\ln\\left|\\dfrac{x-2}{x+2}\\right|+C$（与公式 $\\dfrac{1}{2a}\\ln\\left|\\dfrac{x-a}{x+a}\\right|+C$ 在 $a=2$ 时一致）。',
    ],
  },

  // ===== dut-3-2 定积分的定义与初等性质 =====
  {
    id: 'xp-dut-3-2-1', sectionId: 'dut-3-2', type: 'choice', source: TJ, difficulty: 'basic',
    stem: '由定积分的几何意义，$\\int_{-1}^{1}\\sqrt{1-x^{2}}\\,dx=$',
    options: ['$\\dfrac{\\pi}{2}$', '$\\dfrac{\\pi}{4}$', '$\\pi$', '$2\\pi$'], correct: 'A',
    hint: [
      '$y=\\sqrt{1-x^{2}}$ 与 $x^{2}+y^{2}=1$（$y\\ge 0$）是同一个图形：单位圆的上半部分。',
      '积分区间 $[-1,1]$ 恰好覆盖整个上半圆，而 $[0,1]$ 只覆盖四分之一圆。',
    ],
    answer: [
      '在 $[-1,1]$ 上 $f(x)=\\sqrt{1-x^{2}}\\ge 0$，定积分等于上半圆盘的面积。',
      '故 $\\int_{-1}^{1}\\sqrt{1-x^{2}}\\,dx=\\dfrac{1}{2}\\pi\\cdot 1^{2}=\\dfrac{\\pi}{2}$（若只算四分之一圆会得到 $\\dfrac{\\pi}{4}$）。选 A。',
    ],
  },
  {
    id: 'xp-dut-3-2-2', sectionId: 'dut-3-2', type: 'judge', source: PK, difficulty: 'basic',
    stem: '判断：若 $f(x)$ 在闭区间 $[a,b]$ 上可积，则 $f(x)$ 在 $[a,b]$ 上必连续。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '可积的三条充分条件——连续、有界且只有有限个间断点、单调——都是充分而非必要的。',
      '可积能推出的最强结论是「有界」；试构造一个只有有限个间断点的函数来检验命题。',
    ],
    answer: [
      '可积推不出连续，只能推出有界：无界必不可积，但有界且只有有限个间断点的函数照样可积。',
      '反例：在 $[0,1]$ 上除 $x=1$ 外恒取值 $1$、在 $x=1$ 处取值 $2$ 的函数，在 $x=1$ 处间断，但有界且只有一个间断点，故可积，且 $\\int_0^1 f(x)dx=1$（改变有限个点的函数值不影响积分值）。故判断为「错误」。',
    ],
  },
  {
    id: 'xp-dut-3-2-3', sectionId: 'dut-3-2', type: 'blank', source: TJ, difficulty: 'intermediate',
    stem: '利用对称区间上的奇偶性，$\\int_{-1}^{1}\\left(x^{3}\\cos x+x^{2}\\right)dx=$ ____。',
    correct: '2/3', accept: ['0.6667'], answerLatex: '$\\dfrac{2}{3}$',
    hint: [
      '对称区间 $[-1,1]$ 上先判奇偶：奇函数的定积分为 $0$，偶函数的定积分等于 $[0,1]$ 上的 $2$ 倍。',
      '$x^{3}$ 为奇、$\\cos x$ 为偶，两者的乘积是什么奇偶性？$x^{2}$ 呢？',
    ],
    answer: [
      '奇 $\\times$ 偶 $=$ 奇，故 $x^{3}\\cos x$ 是奇函数，$\\int_{-1}^{1}x^{3}\\cos x\\,dx=0$。',
      '$x^{2}$ 是偶函数，$\\int_{-1}^{1}x^{2}dx=2\\int_0^1 x^{2}dx=2\\cdot\\dfrac{1}{3}=\\dfrac{2}{3}$。',
      '两项相加，所求积分值为 $\\dfrac{2}{3}$。',
    ],
  },

  // ===== dut-3-3 Newton-Leibniz 公式 =====
  {
    id: 'xp-dut-3-3-1', sectionId: 'dut-3-3', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '设 $\\Phi(x)=\\int_0^{x^{3}}\\cos t\\,dt$，则 $\\Phi^{\\prime}(x)=$',
    options: ['$\\cos x^{3}$', '$-3x^{2}\\sin x^{3}$', '$3x^{2}\\cos x^{3}$', '$3x^{2}\\sin x^{3}$'], correct: 'C',
    hint: [
      '把 $\\Phi$ 看成 $G(u)=\\int_0^{u}\\cos t\\,dt$ 与 $u=x^{3}$ 的复合函数，用链式法则。',
      '法则是「把上限代入被积函数，再乘上限的导数」：$\\dfrac{d}{dx}\\int_a^{\\varphi(x)}f(t)dt=f(\\varphi(x))\\varphi^{\\prime}(x)$。',
    ],
    answer: [
      '$\\dfrac{d}{dx}\\int_0^{x^{3}}\\cos t\\,dt=\\cos\\left(x^{3}\\right)\\cdot\\left(x^{3}\\right)^{\\prime}=3x^{2}\\cos x^{3}$。',
      '这里只把上限 $x^{3}$ 代入被积函数 $\\cos t$，并不对 $\\cos t$ 本身求导（求导会得到 $-\\sin$，即选项 B 的错误）。选 C。',
    ],
  },
  {
    id: 'xp-dut-3-3-2', sectionId: 'dut-3-3', type: 'judge', source: TJ, difficulty: 'intermediate',
    stem: '判断：$\\int_{-1}^{1}\\dfrac{dx}{x^{2}}=\\left[-\\dfrac{1}{x}\\right]_{-1}^{1}=-1-1=-2$。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '牛顿-莱布尼兹公式的前提：$f$ 在整个 $[a,b]$ 上连续，$F$ 是 $f$ 在该区间上的原函数。',
      '考察 $x=0$：$\\dfrac{1}{x^{2}}$ 在该点无定义且无界，须把它当作瑕积分、以 $x=0$ 为分点拆开。',
    ],
    answer: [
      '$\\dfrac{1}{x^{2}}$ 在 $x=0$ 处无定义，$-\\dfrac{1}{x}$ 也不是它在 $[-1,1]$ 上的原函数，公式条件不满足，不能整体代入上下限作差。',
      '事实上 $\\int_0^{1}\\dfrac{dx}{x^{2}}=\\lim_{\\varepsilon\\to 0^{+}}\\left[-\\dfrac{1}{x}\\right]_{\\varepsilon}^{1}=\\lim_{\\varepsilon\\to 0^{+}}\\left(\\dfrac{1}{\\varepsilon}-1\\right)=+\\infty$，该反常积分发散，原式没有值。故判断为「错误」。',
    ],
  },
  {
    id: 'xp-dut-3-3-3', sectionId: 'dut-3-3', type: 'proof', source: PK, difficulty: 'advanced', answerLabel: '证明',
    stem: '设 $f(x)$ 在 $[a,b]$ 上连续，令 $\\Phi(x)=\\int_a^{x}f(t)\\,dt$（$x\\in[a,b]$）。证明：$\\Phi(x)$ 在 $(a,b)$ 内可导且 $\\Phi^{\\prime}(x)=f(x)$。',
    hint: [
      '先用定积分对区间的可加性把两个积分合并：$\\Phi(x+\\Delta x)-\\Phi(x)=\\int_x^{x+\\Delta x}f(t)\\,dt$。',
      '再对这段「短区间上的积分」用积分中值定理，把差商写成一个函数值 $f(\\xi)$，最后令 $\\Delta x\\to 0$ 用连续性。',
    ],
    answer: [
      '设 $x$ 与 $x+\\Delta x$ 都在 $(a,b)$ 内，由对区间的可加性：$\\Phi(x+\\Delta x)-\\Phi(x)=\\int_a^{x+\\Delta x}f(t)dt-\\int_a^{x}f(t)dt=\\int_{x}^{x+\\Delta x}f(t)\\,dt$。',
      '$f$ 连续故在以 $x$、$x+\\Delta x$ 为端点的区间上满足积分中值定理，存在介于两者之间的 $\\xi$，使 $\\int_{x}^{x+\\Delta x}f(t)dt=f(\\xi)\\Delta x$，即差商 $\\dfrac{\\Phi(x+\\Delta x)-\\Phi(x)}{\\Delta x}=f(\\xi)$。',
      '因为 $\\xi$ 夹在 $x$ 与 $x+\\Delta x$ 之间，当 $\\Delta x\\to 0$ 时 $\\xi\\to x$；由 $f$ 在 $x$ 处连续，$\\lim_{\\Delta x\\to 0}f(\\xi)=f(x)$。',
      '所以 $\\Phi^{\\prime}(x)=\\lim_{\\Delta x\\to 0}\\dfrac{\\Phi(x+\\Delta x)-\\Phi(x)}{\\Delta x}=f(x)$，即 $\\Phi$ 是 $f$ 的一个原函数；连续函数必有原函数（原函数存在定理）得证。',
    ],
  },

  // ===== dut-3-4 定积分的计算 =====
  {
    id: 'xp-dut-3-4-1', sectionId: 'dut-3-4', type: 'choice', source: TJ, difficulty: 'advanced',
    stem: '$\\int_0^{4}\\dfrac{dx}{1+\\sqrt{x}}=$',
    options: ['$2-\\ln 3$', '$4+2\\ln 3$', '$8-2\\ln 5$', '$4-2\\ln 3$'], correct: 'D',
    hint: [
      '根式代换：令 $t=\\sqrt{x}$，即 $x=t^{2}$、$dx=2t\\,dt$；定积分换元必须同时把上下限换成 $t$ 的值。',
      '换元后被积式为 $\\dfrac{2t}{1+t}=2\\left(1-\\dfrac{1}{1+t}\\right)$，先做「加一减一」的变形再逐项积分。',
    ],
    answer: [
      '令 $t=\\sqrt{x}$，则 $x=t^{2}$，$dx=2t\\,dt$；$x=0$ 对应 $t=0$，$x=4$ 对应 $t=2$（若仍代 $x=4$ 就会得到选项 C 的 $8-2\\ln 5$）。',
      '原式 $=\\int_0^{2}\\dfrac{2t}{1+t}dt=2\\int_0^{2}\\left(1-\\dfrac{1}{1+t}\\right)dt=2\\left[t-\\ln(1+t)\\right]_0^{2}=2(2-\\ln 3)$。',
      '即 $4-2\\ln 3\\approx 1.81$。被积函数在 $[0,4]$ 上介于 $\\dfrac{1}{3}$ 与 $1$ 之间，积分值应落在 $\\left[\\dfrac{4}{3},\\,4\\right]$ 内，结果合理。选 D。',
    ],
  },
  {
    id: 'xp-dut-3-4-2', sectionId: 'dut-3-4', type: 'judge', source: PK, difficulty: 'intermediate',
    stem: '判断：$\\int_0^{\\frac{\\pi}{2}}\\sin^{4}x\\,dx=\\dfrac{3}{4}\\cdot\\dfrac{1}{2}=\\dfrac{3}{8}$。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '华里士递推 $I_n=\\dfrac{n-1}{n}I_{n-2}$ 要一路递到 $I_0$ 或 $I_1$ 才能停手。',
      '$n=4$ 是偶数，最后落到 $I_0=\\int_0^{\\frac{\\pi}{2}}dx=\\dfrac{\\pi}{2}$；只有奇数次才以 $I_1=1$ 收尾。',
    ],
    answer: [
      '$I_4=\\dfrac{3}{4}I_2=\\dfrac{3}{4}\\cdot\\dfrac{1}{2}I_0$，而 $I_0=\\dfrac{\\pi}{2}$，题面把 $I_0$ 误当成 $1$。',
      '正确值 $\\int_0^{\\frac{\\pi}{2}}\\sin^{4}x\\,dx=\\dfrac{3}{4}\\cdot\\dfrac{1}{2}\\cdot\\dfrac{\\pi}{2}=\\dfrac{3\\pi}{16}\\approx 0.589$（介于 $0$ 与 $\\dfrac{\\pi}{2}$ 之间且小于 $I_2=\\dfrac{\\pi}{4}\\approx 0.785$，合理）。故判断为「错误」。',
    ],
  },
  {
    id: 'xp-dut-3-4-3', sectionId: 'dut-3-4', type: 'solution', source: PK, difficulty: 'intermediate', answerLabel: '详解',
    stem: '计算定积分 $\\int_1^{2}x^{2}\\ln x\\,dx$。',
    hint: [
      '按「反对幂指三」的选取顺序，对数函数排在幂函数之前，取 $u=\\ln x$、$dv=x^{2}dx$。',
      '定积分分部公式为 $\\int_a^{b}u\\,dv=[uv]_a^{b}-\\int_a^{b}v\\,du$：边界项 $[uv]_a^{b}$ 是一个数，必须代上下限算出来。',
    ],
    answer: [
      '取 $u=\\ln x$、$dv=x^{2}dx$，则 $du=\\dfrac{dx}{x}$、$v=\\dfrac{x^{3}}{3}$。',
      '$\\int_1^{2}x^{2}\\ln x\\,dx=\\left[\\dfrac{x^{3}}{3}\\ln x\\right]_{1}^{2}-\\int_1^{2}\\dfrac{x^{3}}{3}\\cdot\\dfrac{1}{x}dx=\\left(\\dfrac{8}{3}\\ln 2-0\\right)-\\dfrac{1}{3}\\int_1^{2}x^{2}dx$。',
      '$=\\dfrac{8}{3}\\ln 2-\\dfrac{1}{3}\\cdot\\left[\\dfrac{x^{3}}{3}\\right]_{1}^{2}=\\dfrac{8}{3}\\ln 2-\\dfrac{1}{9}(8-1)=\\dfrac{8}{3}\\ln 2-\\dfrac{7}{9}$。',
      '数值约为 $1.848-0.778=1.070$，与用辛普森公式对 $x^{2}\\ln x$ 在 $[1,2]$ 上的估算一致。',
    ],
  },

  // ===== dut-3-5 微元法，定积分在几何学与物理学中的应用 =====
  {
    id: 'xp-dut-3-5-1', sectionId: 'dut-3-5', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '由抛物线 $y=x^{2}$ 与直线 $y=2x$ 所围平面图形的面积为',
    options: ['$\\dfrac{8}{3}$', '$\\dfrac{4}{3}$', '$\\dfrac{2}{3}$', '$4$'], correct: 'B',
    hint: [
      '先解交点定积分区间：$x^{2}=2x$；再在区间内取一个测试点判断哪条曲线在上方。',
      '面积微元「上减下」：$dA=(2x-x^{2})\\,dx$，然后 $A=\\int_0^{2}(2x-x^{2})\\,dx$。',
    ],
    answer: [
      '交点为 $x=0$ 与 $x=2$；在 $[0,2]$ 内取 $x=1$ 得 $2x=2>1=x^{2}$，故直线在抛物线上方。',
      '$A=\\int_0^{2}\\left(2x-x^{2}\\right)dx=\\left[x^{2}-\\dfrac{x^{3}}{3}\\right]_{0}^{2}=4-\\dfrac{8}{3}=\\dfrac{4}{3}$。',
      '校验：$\\int_0^{2}x^{2}dx=\\dfrac{8}{3}$ 与 $\\int_0^{2}2x\\,dx=4$ 分别是两条曲线下方的面积，两者之差正是 $\\dfrac{4}{3}$。选 B。',
    ],
  },
  {
    id: 'xp-dut-3-5-2', sectionId: 'dut-3-5', type: 'choice', source: PK, difficulty: 'advanced',
    stem: '某立体的底是 $y=\\sin x$（$0\\le x\\le\\pi$）与 $x$ 轴围成的图形，垂直于 $x$ 轴的截面都是正方形，则该立体的体积为',
    options: ['$\\dfrac{\\pi}{4}$', '$\\dfrac{\\sqrt{3}\\,\\pi}{8}$', '$\\dfrac{\\pi}{2}$', '$\\pi$'], correct: 'C',
    hint: [
      '截面面积已知的立体用 $V=\\int_a^{b}A(x)\\,dx$；这里截面边长为 $\\sin x$，故 $A(x)=\\sin^{2}x$。',
      '用降幂公式 $\\sin^{2}x=\\dfrac{1-\\cos 2x}{2}$ 积分；注意 $\\int_0^{\\pi}\\cos 2x\\,dx=0$。',
    ],
    answer: [
      '在 $[0,\\pi]$ 上 $\\sin x\\ge 0$，正方形截面面积 $A(x)=\\sin^{2}x$，于是 $V=\\int_0^{\\pi}\\sin^{2}x\\,dx$。',
      '$V=\\dfrac{1}{2}\\int_0^{\\pi}(1-\\cos 2x)\\,dx=\\dfrac{1}{2}\\left[x-\\dfrac{\\sin 2x}{2}\\right]_{0}^{\\pi}=\\dfrac{1}{2}\\cdot\\pi=\\dfrac{\\pi}{2}$。选 C。',
      '若把截面改成正三角形，$A(x)=\\dfrac{\\sqrt{3}}{4}\\sin^{2}x$，体积才是 $\\dfrac{\\sqrt{3}\\,\\pi}{8}$；$\\pi$ 则是漏掉降幂时的系数 $\\dfrac{1}{2}$。',
    ],
  },
  {
    id: 'xp-dut-3-5-3', sectionId: 'dut-3-5', type: 'solution', source: TJ, difficulty: 'basic', answerLabel: '详解',
    stem: '弹簧的弹力满足胡克定律 $F=kx$（$x$ 为伸长量，单位 m）。已知把弹簧从平衡位置拉长 $0.05\\,\\mathrm{m}$ 需做功 $0.1\\,\\mathrm{J}$，求把它从伸长 $0.05\\,\\mathrm{m}$ 再拉长到 $0.1\\,\\mathrm{m}$ 所做的功。',
    hint: [
      '变力做功用微元法：$dW=F(x)\\,dx=kx\\,dx$，在对应的伸长量区间上积分。',
      '先用已知的第一段功定出劲度系数 $k$，再算第二段；不能简单地把 $0.1\\,\\mathrm{J}$ 乘以 $2$（力在变化）。',
    ],
    answer: [
      '由 $W_1=\\int_0^{0.05}kx\\,dx=\\dfrac{k}{2}\\left[x^{2}\\right]_0^{0.05}=\\dfrac{k}{2}(0.05)^{2}=0.1$，解得 $k=\\dfrac{0.2}{0.0025}=80\\ \\mathrm{N/m}$。',
      '再拉长一段所做的功 $W_2=\\int_{0.05}^{0.1}80x\\,dx=40\\left[x^{2}\\right]_{0.05}^{0.1}=40\\left(0.01-0.0025\\right)=40\\times 0.0075=0.3\\ \\mathrm{J}$。',
      '校验：$W_2:W_1=\\left(0.1^{2}-0.05^{2}\\right):0.05^{2}=3:1$，与 $0.3:0.1$ 相符；伸长量越大用力越大，后一段更费力是合理的。',
    ],
  },

  // ===== dut-3-6 反常积分 =====
  {
    id: 'xp-dut-3-6-1', sectionId: 'dut-3-6', type: 'choice', source: PK, difficulty: 'advanced',
    stem: '下列反常积分中收敛的是',
    options: [
      '$\\int_0^{1}\\dfrac{dx}{\\sqrt[3]{x}}$',
      '$\\int_0^{1}\\dfrac{dx}{x^{2}}$',
      '$\\int_1^{+\\infty}\\dfrac{dx}{\\sqrt{x}}$',
      '$\\int_1^{+\\infty}\\dfrac{dx}{x}$',
    ], correct: 'A',
    hint: [
      '两把尺子方向相反：无穷区间 $\\int_1^{+\\infty}\\dfrac{dx}{x^{p}}$ 要 $p>1$ 才收敛；瑕积分 $\\int_0^{1}\\dfrac{dx}{x^{p}}$ 要 $p<1$ 才收敛。',
      '先分辨每一项属于哪一类（无穷区间还是以 $x=0$ 为瑕点），再读出对应的 $p$。',
    ],
    answer: [
      'A 以 $x=0$ 为瑕点，$p=\\dfrac{1}{3}<1$ 故收敛：$\\int_0^{1}x^{-\\frac{1}{3}}dx=\\left[\\dfrac{3}{2}x^{\\frac{2}{3}}\\right]_0^{1}=\\dfrac{3}{2}$。',
      'B 瑕点 $x=0$ 处 $p=2\\ge 1$，发散；C 为无穷区间上 $p=\\dfrac{1}{2}\\le 1$，$\\int_1^{b}x^{-\\frac{1}{2}}dx=2\\sqrt{b}-2\\to+\\infty$，发散。',
      'D 是 $p=1$ 的临界情形：$\\int_1^{b}\\dfrac{dx}{x}=\\ln b\\to+\\infty$，发散。故只有 A 收敛。选 A。',
    ],
  },
  {
    id: 'xp-dut-3-6-2', sectionId: 'dut-3-6', type: 'blank', source: TJ, difficulty: 'intermediate',
    stem: '反常积分 $\\int_1^{+\\infty}\\dfrac{dx}{x^{3}}$ 的值为 ____。',
    correct: '1/2', accept: ['0.5', '(1/2)'], answerLatex: '$\\dfrac{1}{2}$',
    hint: [
      '先算有限区间上的定积分 $\\int_1^{b}x^{-3}dx$，再令 $b\\to+\\infty$ 取极限。',
      '$\\int x^{-3}dx=\\dfrac{x^{-2}}{-2}+C$；$p=3>1$，极限应当存在（收敛值为 $\\dfrac{1}{p-1}$）。',
    ],
    answer: [
      '$\\int_1^{b}x^{-3}dx=\\left[-\\dfrac{1}{2x^{2}}\\right]_{1}^{b}=-\\dfrac{1}{2b^{2}}+\\dfrac{1}{2}$。',
      '令 $b\\to+\\infty$，$\\dfrac{1}{2b^{2}}\\to 0$，故 $\\int_1^{+\\infty}\\dfrac{dx}{x^{3}}=\\dfrac{1}{2}$，与 $p>1$ 时 $\\dfrac{1}{p-1}=\\dfrac{1}{2}$ 一致。',
    ],
  },
  {
    id: 'xp-dut-3-6-3', sectionId: 'dut-3-6', type: 'judge', source: PK, difficulty: 'intermediate',
    stem: '判断：反常积分 $\\int_{-\\infty}^{+\\infty}\\dfrac{dx}{1+x^{2}}$ 收敛，且其值为 $\\pi$。',
    options: ['正确', '错误'], correct: 'A',
    hint: [
      '双侧无穷区间必须任选一点（如 $0$）拆成两段，两段各自收敛才能相加，不能直接代两端。',
      '原函数为 $\\arctan x$，用 $\\lim\\limits_{x\\to+\\infty}\\arctan x=\\dfrac{\\pi}{2}$、$\\lim\\limits_{x\\to-\\infty}\\arctan x=-\\dfrac{\\pi}{2}$。',
    ],
    answer: [
      '$\\int_0^{+\\infty}\\dfrac{dx}{1+x^{2}}=\\lim\\limits_{b\\to+\\infty}\\left(\\arctan b-\\arctan 0\\right)=\\dfrac{\\pi}{2}$，这一段收敛。',
      '$\\int_{-\\infty}^{0}\\dfrac{dx}{1+x^{2}}=\\lim\\limits_{a\\to-\\infty}\\left(\\arctan 0-\\arctan a\\right)=0-\\left(-\\dfrac{\\pi}{2}\\right)=\\dfrac{\\pi}{2}$，也收敛。',
      '两段都收敛，故 $\\int_{-\\infty}^{+\\infty}\\dfrac{dx}{1+x^{2}}=\\dfrac{\\pi}{2}+\\dfrac{\\pi}{2}=\\pi$。判断为「正确」。',
    ],
  },
]
