// 北京大学版《高等数学》第 3 章「积分计算与应用」· 跨教材精选
// 取材：同济大学《高等数学》第七版 第 4 章（不定积分）、第 5 章（定积分）、第 6 章（定积分的应用）；
//       大连理工大学《高等数学》课件 第 3 章（一元函数积分学及其应用）。
// 本文件小节属于北大版，题源只标 TJ / DUT。

import type { CrossProblem } from '../crossProblems'
import { DUT, TJ } from './sources'

export const PKU_CH3_CROSS: CrossProblem[] = [
  // ===== pk-3-1 不定积分的换元法 =====
  {
    id: 'xp-pk-3-1-1', sectionId: 'pk-3-1', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '$\\int \\dfrac{dx}{\\sqrt{9-x^{2}}}=$',
    options: ['$\\dfrac{1}{3}\\arcsin\\dfrac{x}{3}+C$', '$\\arcsin\\dfrac{x}{3}+C$', '$\\ln\\left|x+\\sqrt{9-x^{2}}\\right|+C$', '$-\\dfrac{1}{\\sqrt{9-x^{2}}}+C$'], correct: 'B',
    hint: [
      '令 $x=3\\sin t$，则 $dx=3\\cos t\\,dt$，$\\sqrt{9-x^{2}}=3\\cos t$。',
      '化简后得 $\\int dt=t+C$，再回代 $t=\\arcsin\\dfrac{x}{3}$。',
    ],
    answer: [
      '令 $x=3\\sin t$（$-\\frac{\\pi}{2}<t<\\frac{\\pi}{2}$），则 $dx=3\\cos t\\,dt$，$\\sqrt{9-x^{2}}=3\\cos t$。',
      '原式 $=\\int\\dfrac{3\\cos t\\,dt}{3\\cos t}=\\int dt=t+C=\\arcsin\\dfrac{x}{3}+C$。选 B。',
    ],
  },
  {
    id: 'xp-pk-3-1-2', sectionId: 'pk-3-1', type: 'solution', source: DUT, difficulty: 'advanced', answerLabel: '详解',
    stem: '求不定积分 $\\int\\dfrac{dx}{x^{2}-a^{2}}$（$a>0$）。',
    hint: [
      '分母分解为 $(x-a)(x+a)$，用部分分式拆成两个一次分式之和。',
      '待定系数：设 $\\dfrac{1}{(x-a)(x+a)}=\\dfrac{A}{x-a}+\\dfrac{B}{x+a}$，通分后比较分子或代入根快速求解。',
    ],
    answer: [
      '$\\dfrac{1}{x^{2}-a^{2}}=\\dfrac{1}{(x-a)(x+a)}=\\dfrac{1}{2a}\\left(\\dfrac{1}{x-a}-\\dfrac{1}{x+a}\\right)$，因为 $\\dfrac{1}{x-a}-\\dfrac{1}{x+a}=\\dfrac{(x+a)-(x-a)}{x^{2}-a^{2}}=\\dfrac{2a}{x^{2}-a^{2}}$。',
      '逐项积分：$\\dfrac{1}{2a}\\left(\\ln|x-a|-\\ln|x+a|\\right)+C=\\dfrac{1}{2a}\\ln\\left|\\dfrac{x-a}{x+a}\\right|+C$。',
      '验算：对结果求导得 $\\dfrac{1}{2a}\\cdot\\dfrac{2a}{x^{2}-a^{2}}=\\dfrac{1}{x^{2}-a^{2}}$，与被积函数一致。',
    ],
  },
  {
    id: 'xp-pk-3-1-3', sectionId: 'pk-3-1', type: 'blank', source: TJ, difficulty: 'intermediate',
    stem: '$\\int\\dfrac{x\\,dx}{1+x^{2}}=\\dfrac{1}{2}\\ln(1+x^{2})+C$，故 $\\int_0^1\\dfrac{x\\,dx}{1+x^{2}}=$ ____。',
    correct: '(1/2)*ln(2)', accept: ['1/2*ln(2)', 'ln(2)/2', 'ln2/2', '0.3466'], answerLatex: '$\\dfrac{1}{2}\\ln 2$',
    hint: [
      '凑微分：$x\\,dx=\\dfrac{1}{2}d(x^{2})=\\dfrac{1}{2}d(1+x^{2})$，被积式化为 $\\dfrac{1}{2}\\cdot\\dfrac{d(1+x^{2})}{1+x^{2}}$。',
      '用牛顿-莱布尼兹公式：先写出原函数 $\\dfrac{1}{2}\\ln(1+x^{2})$，再代入上下限作差。',
    ],
    answer: [
      '由题面已给原函数 $F(x)=\\dfrac{1}{2}\\ln(1+x^{2})$，定积分 $=F(1)-F(0)$。',
      '$F(1)=\\dfrac{1}{2}\\ln(1+1)=\\dfrac{1}{2}\\ln 2$，$F(0)=\\dfrac{1}{2}\\ln 1=0$。',
      '故 $\\int_0^1\\dfrac{x\\,dx}{1+x^{2}}=\\dfrac{1}{2}\\ln 2$。',
    ],
  },

  // ===== pk-3-2 不定积分的分部积分法 =====
  {
    id: 'xp-pk-3-2-1', sectionId: 'pk-3-2', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '$\\int x e^{2x}\\,dx=$',
    options: ['$xe^{2x}-\\dfrac{1}{2}e^{2x}+C$', '$\\dfrac{1}{2}xe^{2x}+\\dfrac{1}{4}e^{2x}+C$', '$\\dfrac{1}{2}xe^{2x}-\\dfrac{1}{4}e^{2x}+C$', '$xe^{2x}-e^{2x}+C$'], correct: 'C',
    hint: [
      '按「反对幂指三」顺序，幂函数 $x$ 排在前，取 $u=x$，$dv=e^{2x}dx$。',
      '分部积分公式：$\\int u\\,dv=uv-\\int v\\,du$；注意 $v=\\int e^{2x}dx=\\dfrac{1}{2}e^{2x}$。',
    ],
    answer: [
      '取 $u=x$，$dv=e^{2x}dx$，则 $du=dx$，$v=\\dfrac{1}{2}e^{2x}$。',
      '$\\int xe^{2x}dx=\\dfrac{1}{2}xe^{2x}-\\int\\dfrac{1}{2}e^{2x}dx=\\dfrac{1}{2}xe^{2x}-\\dfrac{1}{4}e^{2x}+C$。',
      '验算：对结果求导得 $\\dfrac{1}{2}e^{2x}+xe^{2x}-\\dfrac{1}{2}e^{2x}=xe^{2x}$，与被积函数一致。选 C。',
    ],
  },
  {
    id: 'xp-pk-3-2-2', sectionId: 'pk-3-2', type: 'judge', source: DUT, difficulty: 'intermediate',
    stem: '判断：$\\int e^{x}\\sin x\\,dx=\\dfrac{e^{x}(\\sin x-\\cos x)}{2}+C$。',
    options: ['正确', '错误'], correct: 'A',
    hint: [
      '循环型分部：连续两次分部后等式两边出现同一个积分，移项合并即可解出。',
      '第一次取 $u=\\sin x$、$dv=e^{x}dx$；第二次仍保持类型一致，取 $u=\\cos x$、$dv=e^{x}dx$。',
    ],
    answer: [
      '令 $I=\\int e^{x}\\sin x\\,dx$。第一次分部：取 $u=\\sin x$，$dv=e^{x}dx$，则 $du=\\cos x\\,dx$，$v=e^{x}$。',
      '$I=e^{x}\\sin x-\\int e^{x}\\cos x\\,dx$。对 $\\int e^{x}\\cos x\\,dx$ 再分部：取 $u=\\cos x$，$dv=e^{x}dx$，得 $\\int e^{x}\\cos x\\,dx=e^{x}\\cos x+\\int e^{x}\\sin x\\,dx=e^{x}\\cos x+I$。',
      '代回：$I=e^{x}\\sin x-(e^{x}\\cos x+I)$，即 $2I=e^{x}(\\sin x-\\cos x)$，故 $I=\\dfrac{e^{x}(\\sin x-\\cos x)}{2}+C$。判断为「正确」。',
    ],
  },
  {
    id: 'xp-pk-3-2-3', sectionId: 'pk-3-2', type: 'solution', source: TJ, difficulty: 'advanced', answerLabel: '详解',
    stem: '求不定积分 $\\int x^{2}\\ln x\\,dx$。',
    hint: [
      '按「反对幂指三」，对数函数排在幂函数之前，取 $u=\\ln x$，$dv=x^{2}dx$。',
      '分部后新积分 $\\int v\\,du$ 中 $v=\\dfrac{x^{3}}{3}$，$du=\\dfrac{dx}{x}$，化为多项式积分。',
    ],
    answer: [
      '取 $u=\\ln x$，$dv=x^{2}dx$，则 $du=\\dfrac{dx}{x}$，$v=\\dfrac{x^{3}}{3}$。',
      '$\\int x^{2}\\ln x\\,dx=\\dfrac{x^{3}}{3}\\ln x-\\int\\dfrac{x^{3}}{3}\\cdot\\dfrac{1}{x}dx=\\dfrac{x^{3}}{3}\\ln x-\\dfrac{1}{3}\\int x^{2}dx$。',
      '$=\\dfrac{x^{3}}{3}\\ln x-\\dfrac{1}{3}\\cdot\\dfrac{x^{3}}{3}+C=\\dfrac{x^{3}}{3}\\ln x-\\dfrac{x^{3}}{9}+C$。',
      '验算：对结果求导得 $x^{2}\\ln x+\\dfrac{x^{3}}{3}\\cdot\\dfrac{1}{x}-\\dfrac{x^{2}}{3}=x^{2}\\ln x+\\dfrac{x^{2}}{3}-\\dfrac{x^{2}}{3}=x^{2}\\ln x$，正确。',
    ],
  },

  // ===== pk-3-3 有理式的不定积分与有理化方法 =====
  {
    id: 'xp-pk-3-3-1', sectionId: 'pk-3-3', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '$\\int\\dfrac{dx}{x^{2}+4x+5}=$',
    options: ['$\\arctan(x+2)+C$', '$\\dfrac{1}{2}\\arctan\\dfrac{x+2}{2}+C$', '$\\ln(x^{2}+4x+5)+C$', '$\\dfrac{1}{x+2}+C$'], correct: 'A',
    hint: [
      '分母配方：$x^{2}+4x+5=(x+2)^{2}+1$，令 $u=x+2$ 化为标准型 $\\int\\dfrac{du}{u^{2}+1}$。',
      '基本公式：$\\int\\dfrac{du}{u^{2}+1}=\\arctan u+C$。',
    ],
    answer: [
      '分母配方：$x^{2}+4x+5=(x+2)^{2}+1$。令 $u=x+2$，则 $du=dx$。',
      '原式 $=\\int\\dfrac{du}{u^{2}+1}=\\arctan u+C=\\arctan(x+2)+C$。',
      '验算：$\\left[\\arctan(x+2)\\right]^{\\prime}=\\dfrac{1}{1+(x+2)^{2}}=\\dfrac{1}{x^{2}+4x+5}$，与被积函数一致。选 A。',
    ],
  },
  {
    id: 'xp-pk-3-3-2', sectionId: 'pk-3-3', type: 'solution', source: DUT, difficulty: 'advanced', answerLabel: '详解',
    stem: '求不定积分 $\\int\\dfrac{dx}{\\sin x+\\cos x}$。',
    hint: [
      '辅助角公式：$\\sin x+\\cos x=\\sqrt{2}\\cos\\left(x-\\dfrac{\\pi}{4}\\right)$，把和化为单一三角函数。',
      '再用基本积分 $\\int\\sec u\\,du=\\ln|\\sec u+\\tan u|+C$。',
    ],
    answer: [
      '由辅助角公式：$\\sin x+\\cos x=\\sqrt{2}\\left(\\dfrac{1}{\\sqrt{2}}\\sin x+\\dfrac{1}{\\sqrt{2}}\\cos x\\right)=\\sqrt{2}\\cos\\left(x-\\dfrac{\\pi}{4}\\right)$。',
      '原式 $=\\dfrac{1}{\\sqrt{2}}\\int\\sec\\left(x-\\dfrac{\\pi}{4}\\right)dx=\\dfrac{1}{\\sqrt{2}}\\ln\\left|\\sec\\left(x-\\dfrac{\\pi}{4}\\right)+\\tan\\left(x-\\dfrac{\\pi}{4}\\right)\\right|+C$。',
      '验算：对结果求导得 $\\dfrac{1}{\\sqrt{2}}\\cdot\\dfrac{\\sec\\left(x-\\frac{\\pi}{4}\\right)\\tan\\left(x-\\frac{\\pi}{4}\\right)+\\sec^{2}\\left(x-\\frac{\\pi}{4}\\right)}{\\sec\\left(x-\\frac{\\pi}{4}\\right)+\\tan\\left(x-\\frac{\\pi}{4}\\right)}=\\dfrac{1}{\\sqrt{2}}\\sec\\left(x-\\dfrac{\\pi}{4}\\right)=\\dfrac{1}{\\sin x+\\cos x}$，正确。',
    ],
  },
  {
    id: 'xp-pk-3-3-3', sectionId: 'pk-3-3', type: 'judge', source: TJ, difficulty: 'intermediate',
    stem: '判断：万能代换 $t=\\tan\\dfrac{x}{2}$ 可将任意三角有理式 $R(\\sin x,\\cos x)$ 化为 $t$ 的有理函数积分。',
    options: ['正确', '错误'], correct: 'A',
    hint: [
      '万能代换公式：$\\sin x=\\dfrac{2t}{1+t^{2}}$，$\\cos x=\\dfrac{1-t^{2}}{1+t^{2}}$，$dx=\\dfrac{2\\,dt}{1+t^{2}}$。',
      '代入后 $R(\\sin x,\\cos x)dx$ 成为关于 $t$ 的有理式乘以 $\\dfrac{2\\,dt}{1+t^{2}}$，整体仍为有理函数。',
    ],
    answer: [
      '万能代换确实将 $\\sin x$、$\\cos x$ 全部用 $t$ 的有理式表示，且 $dx=\\dfrac{2\\,dt}{1+t^{2}}$ 也是有理式，故整个被积表达式化为 $t$ 的有理函数。',
      '这是「保底」方法：虽然计算可能繁琐，但理论上总能将有理三角式化为有理函数积分。判断为「正确」。',
    ],
  },

  // ===== pk-3-4 定积分的分部积分法与换元法 =====
  {
    id: 'xp-pk-3-4-1', sectionId: 'pk-3-4', type: 'choice', source: TJ, difficulty: 'advanced',
    stem: '$\\int_{-1}^{1}\\left(x^{3}+x\\cos x+x^{2}\\right)dx=$',
    options: ['$0$', '$\\dfrac{4}{3}$', '$\\dfrac{2}{3}$', '$2$'], correct: 'C',
    hint: [
      '对称区间 $[-1,1]$ 上先判奇偶：奇函数积分为 $0$，偶函数等于半区间的 $2$ 倍。',
      '$x^{3}$ 为奇、$\\cos x$ 为偶，乘积 $x\\cos x$ 为奇；$x^{2}$ 为偶。',
    ],
    answer: [
      '$x^{3}$ 是奇函数，$\\int_{-1}^{1}x^{3}dx=0$；$x\\cos x$ 是奇 $\\times$ 偶 $=$ 奇，$\\int_{-1}^{1}x\\cos x\\,dx=0$。',
      '$x^{2}$ 是偶函数，$\\int_{-1}^{1}x^{2}dx=2\\int_0^{1}x^{2}dx=2\\cdot\\dfrac{1}{3}=\\dfrac{2}{3}$。',
      '三项相加得 $\\dfrac{2}{3}$。选 C。',
    ],
  },
  {
    id: 'xp-pk-3-4-2', sectionId: 'pk-3-4', type: 'solution', source: DUT, difficulty: 'intermediate', answerLabel: '详解',
    stem: '计算定积分 $\\int_0^{\\frac{\\pi}{2}}x\\sin x\\,dx$。',
    hint: [
      '定积分分部公式：$\\int_a^{b}u\\,dv=[uv]_a^{b}-\\int_a^{b}v\\,du$。',
      '取 $u=x$、$dv=\\sin x\\,dx$，则 $du=dx$、$v=-\\cos x$；边界项 $[uv]_a^{b}$ 直接代入上下限算出数值。',
    ],
    answer: [
      '取 $u=x$，$dv=\\sin x\\,dx$，则 $du=dx$，$v=-\\cos x$。',
      '$\\int_0^{\\frac{\\pi}{2}}x\\sin x\\,dx=\\left[-x\\cos x\\right]_0^{\\frac{\\pi}{2}}-\\int_0^{\\frac{\\pi}{2}}(-\\cos x)dx=\\left(-\\dfrac{\\pi}{2}\\cdot 0+0\\cdot 1\\right)+\\int_0^{\\frac{\\pi}{2}}\\cos x\\,dx$。',
      '$=0+\\left[\\sin x\\right]_0^{\\frac{\\pi}{2}}=\\sin\\dfrac{\\pi}{2}-\\sin 0=1-0=1$。',
      '数值校验：被积函数在 $[0,\\frac{\\pi}{2}]$ 上非负且最大值约 $1$，积分值 $1$ 合理。',
    ],
  },
  {
    id: 'xp-pk-3-4-3', sectionId: 'pk-3-4', type: 'judge', source: TJ, difficulty: 'intermediate',
    stem: '判断：定积分换元时，若令 $x=\\varphi(t)$，只需更换被积表达式，不必更换积分上下限。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '定积分换元定理要求同时换限：$\\int_a^{b}f(x)dx=\\int_{\\alpha}^{\\beta}f(\\varphi(t))\\varphi^{\\prime}(t)dt$，其中 $\\varphi(\\alpha)=a$、$\\varphi(\\beta)=b$。',
      '不换限会导致代入错误的上下限，得到完全错误的数值。',
    ],
    answer: [
      '定积分换元的核心规则是「换元必换限」：新变量 $t$ 的上下限必须由 $\\varphi(\\alpha)=a$、$\\varphi(\\beta)=b$ 确定。',
      '反例：$\\int_0^{4}\\dfrac{dx}{1+\\sqrt{x}}$，若令 $t=\\sqrt{x}$ 但不换限仍写 $\\int_0^{4}$，会得到错误答案；正确做法是 $x=0\\to t=0$、$x=4\\to t=2$，积分变为 $\\int_0^{2}\\dfrac{2t}{1+t}dt$。故判断为「错误」。',
    ],
  },

  // ===== pk-3-5 定积分的若干应用 =====
  {
    id: 'xp-pk-3-5-1', sectionId: 'pk-3-5', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '由曲线 $y=x^{2}$ 与直线 $y=2x$ 所围平面图形的面积为',
    options: ['$\\dfrac{8}{3}$', '$\\dfrac{2}{3}$', '$4$', '$\\dfrac{4}{3}$'], correct: 'D',
    hint: [
      '先求交点定积分区间：解 $x^{2}=2x$ 得 $x=0$ 与 $x=2$。',
      '在区间内取测试点判断上下关系：$x=1$ 时 $2x=2>x^{2}=1$，直线在抛物线上方，面积微元为「上减下」。',
    ],
    answer: [
      '交点为 $x=0$ 与 $x=2$；在 $[0,2]$ 内直线 $y=2x$ 在抛物线 $y=x^{2}$ 上方。',
      '面积 $A=\\int_0^{2}(2x-x^{2})dx=\\left[x^{2}-\\dfrac{x^{3}}{3}\\right]_0^{2}=4-\\dfrac{8}{3}=\\dfrac{4}{3}$。',
      '校验：$\\int_0^{2}2x\\,dx=4$，$\\int_0^{2}x^{2}dx=\\dfrac{8}{3}$，两者之差正是 $\\dfrac{4}{3}$。选 D。',
    ],
  },
  {
    id: 'xp-pk-3-5-2', sectionId: 'pk-3-5', type: 'solution', source: DUT, difficulty: 'advanced', answerLabel: '详解',
    stem: '某立体的底是 $y=\\sin x$（$0\\le x\\le\\pi$）与 $x$ 轴围成的图形，垂直于 $x$ 轴的截面都是正方形，求该立体的体积。',
    hint: [
      '截面面积已知的立体用 $V=\\int_a^{b}A(x)\\,dx$；这里截面边长为 $\\sin x$，故 $A(x)=\\sin^{2}x$。',
      '用降幂公式 $\\sin^{2}x=\\dfrac{1-\\cos 2x}{2}$ 积分；注意 $\\int_0^{\\pi}\\cos 2x\\,dx=0$。',
    ],
    answer: [
      '在 $[0,\\pi]$ 上 $\\sin x\\ge 0$，正方形截面边长为 $\\sin x$，面积 $A(x)=\\sin^{2}x$。',
      '$V=\\int_0^{\\pi}\\sin^{2}x\\,dx=\\dfrac{1}{2}\\int_0^{\\pi}(1-\\cos 2x)\\,dx=\\dfrac{1}{2}\\left[x-\\dfrac{\\sin 2x}{2}\\right]_0^{\\pi}$。',
      '$=\\dfrac{1}{2}\\left(\\pi-0\\right)=\\dfrac{\\pi}{2}$。量纲校验：底面积 $\\int_0^{\\pi}\\sin x\\,dx=2$，平均高度约 $\\dfrac{\\pi}{4}$，体积 $\\approx 2\\times\\dfrac{\\pi}{4}=\\dfrac{\\pi}{2}$，合理。',
    ],
  },
  {
    id: 'xp-pk-3-5-3', sectionId: 'pk-3-5', type: 'solution', source: TJ, difficulty: 'basic', answerLabel: '详解',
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
]
