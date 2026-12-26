// 同济大学版《高等数学》第 4 章「不定积分」· 跨教材精选
// 取材：大连理工大学《高等数学》3.1 不定积分（原函数存在定理、基本积分表与线性性质、两类换元、分部积分、有理函数积分）；
//       北京大学《高等数学》2.7 不定积分、3.1 不定积分的换元法、3.2 不定积分的分部积分法、3.3 有理式的不定积分与有理化方法。
// 本文件小节属于同济版，题源只标 DUT / PK，共 4 小节 × 3 题 = 12 题。

import type { CrossProblem } from '../crossProblems'
import { DUT, PK } from './sources'

export const TJ_CH4_CROSS: CrossProblem[] = [
  // ===== tj-4-1 不定积分的概念与性质 =====
  {
    id: 'xp-tj-4-1-1', sectionId: 'tj-4-1', type: 'choice', source: PK, difficulty: 'basic',
    stem: '设 $f(x)$ 在区间 $I$ 上连续，则下列等式在 $I$ 上恒成立的是',
    options: [
      '$\\dfrac{d}{dx}\\displaystyle\\int f(x)\\,dx=f\'(x)$',
      '$\\displaystyle\\int f\'(x)\\,dx=f(x)$',
      '$\\displaystyle\\int df(x)=f(x)+C$',
      '$\\dfrac{d}{dx}\\displaystyle\\int f(x)\\,dx=f(x)+C$',
    ], correct: 'C',
    hint: [
      '分清两种运算顺序：先积后导 $\\dfrac{d}{dx}\\displaystyle\\int f(x)dx$，与先导后积 $\\displaystyle\\int f\'(x)dx$，两者结果差一个任意常数。',
      '记号约定：$\\displaystyle\\int f(x)\\,dx$ 表示的是「一族」函数 $F(x)+C$，凡是把不定积分写成一个具体函数的等式都要怀疑。',
    ],
    answer: [
      '$\\displaystyle\\int f(x)\\,dx$ 是 $f$ 的全体原函数 $F(x)+C$，对它再求导时任意常数被一起消掉，故 $\\dfrac{d}{dx}\\displaystyle\\int f(x)\\,dx=f(x)$，既不是 $f\'(x)$ 也不是 $f(x)+C$，A、D 都不对。',
      'B 中 $\\displaystyle\\int f\'(x)\\,dx$ 是 $f\'$ 的原函数族，应写成 $f(x)+C$，漏去 $+C$ 就把不定积分降级成了一个函数。',
      'C 中 $\\displaystyle\\int df(x)=\\displaystyle\\int f\'(x)\\,dx=f(x)+C$ 成立：微分号与积分号先微后积还原被积表达式并添上任意常数。选 C。',
    ],
  },
  {
    id: 'xp-tj-4-1-2', sectionId: 'tj-4-1', type: 'blank', source: DUT, difficulty: 'basic',
    stem: '计算 $\\displaystyle\\int\\left(x^{2}-\\dfrac{2}{x^{3}}\\right)dx=$ ____（结果含任意常数 $C$）。',
    correct: 'x^3/3+1/x^2+C', accept: ['x^3/3+x^(-2)+C', '(1/3)x^3+1/x^2+C'], answerLatex: '$\\dfrac{x^{3}}{3}+\\dfrac{1}{x^{2}}+C$',
    hint: [
      '先把 $\\dfrac{2}{x^{3}}$ 写成幂函数 $2x^{-3}$，再用基本积分公式 $\\displaystyle\\int x^{\\mu}dx=\\dfrac{x^{\\mu+1}}{\\mu+1}+C$（$\\mu\\ne -1$）。',
      '由线性性质逐项积分，各项产生的常数合并成一个 $C$；最后对结果求导应当回到被积函数。',
    ],
    answer: [
      '$\\displaystyle\\int x^{2}dx=\\dfrac{x^{3}}{3}$；$-2\\displaystyle\\int x^{-3}dx=-2\\cdot\\dfrac{x^{-2}}{-2}=x^{-2}=\\dfrac{1}{x^{2}}$。',
      '相加并补上任意常数：原式 $=\\dfrac{x^{3}}{3}+\\dfrac{1}{x^{2}}+C$。',
      '验算：$\\left(\\dfrac{x^{3}}{3}\\right)^{\\prime}=x^{2}$，$\\left(x^{-2}\\right)^{\\prime}=-2x^{-3}=-\\dfrac{2}{x^{3}}$，两式之和恰为被积函数。',
    ],
  },
  {
    id: 'xp-tj-4-1-3', sectionId: 'tj-4-1', type: 'judge', source: DUT, difficulty: 'basic',
    stem: '判断：$e^{x^{2}}$ 在 $\\mathbb{R}$ 上连续，但它无法用初等函数写出原函数，所以 $\\displaystyle\\int e^{x^{2}}\\,dx$ 不存在。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '把两件事分开：原函数「是否存在」由原函数存在定理保证；原函数「能否写成初等函数」是另一个问题。',
      '对照课件中同类的例子，如 $\\dfrac{\\sin x}{x}$、$\\dfrac{1}{\\ln x}$ 的不定积分，并想想变上限积分 $\\displaystyle\\int_a^{x}f(t)\\,dt$ 的求导结论。',
    ],
    answer: [
      '原函数存在定理：$f$ 在区间 $I$ 上连续，则 $f$ 在 $I$ 上必有原函数。$e^{x^{2}}$ 在 $\\mathbb{R}$ 上连续，故原函数一定存在，例如 $\\Phi(x)=\\displaystyle\\int_{0}^{x}e^{t^{2}}\\,dt$ 就满足 $\\Phi\'(x)=e^{x^{2}}$。',
      '「积不出来」只是说这个原函数不是初等函数（$\\dfrac{\\sin x}{x}$、$\\dfrac{1}{\\ln x}$ 同理），不定积分作为函数族依然存在，可以用幂级数逐项积分等方式表示，判断为「错误」。',
    ],
  },

  // ===== tj-4-2 换元积分法 =====
  {
    id: 'xp-tj-4-2-1', sectionId: 'tj-4-2', type: 'judge', source: PK, difficulty: 'intermediate',
    stem: '判断：设 $F^{\\prime}(u)=f(u)$，$a\\ne 0$，则 $\\displaystyle\\int f(ax+b)\\,dx=\\dfrac{1}{a}F(ax+b)+C$。',
    options: ['正确', '错误'], correct: 'A',
    hint: [
      '验证不定积分等式最快的办法是对右端求导，看是否得到被积函数，别漏了复合函数求导的链式因子。',
      '注意 $d(ax+b)=a\\,dx$，凑微分时前面要补上系数 $\\dfrac{1}{a}$。',
    ],
    answer: [
      '右端求导：$\\dfrac{d}{dx}\\left[\\dfrac{1}{a}F(ax+b)\\right]=\\dfrac{1}{a}\\cdot F^{\\prime}(ax+b)\\cdot a=f(ax+b)$，恰为被积函数，且右端带任意常数 $C$。',
      '写成凑微分的全过程即 $\\displaystyle\\int f(ax+b)\\,dx=\\dfrac{1}{a}\\displaystyle\\int f(ax+b)\\,d(ax+b)=\\dfrac{1}{a}F(ax+b)+C$，这正是第一类换元法在 $g(x)=ax+b$ 时的标准形式。',
      '一般地 $\\displaystyle\\int f(g(x))\\,dx\\ne F(g(x))+C$，必须凑出 $g^{\\prime}(x)\\,dx$ 这个因子；本题中 $g^{\\prime}(x)=a$ 是常数，所以只需补 $\\dfrac{1}{a}$，判断为「正确」。',
    ],
  },
  {
    id: 'xp-tj-4-2-2', sectionId: 'tj-4-2', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '求 $\\displaystyle\\int\\dfrac{2x+1}{x^{2}+x+2}\\,dx$。',
    options: [
      '$\\ln\\left(x^{2}+x+2\\right)+C$',
      '$2\\ln\\left(x^{2}+x+2\\right)+C$',
      '$\\dfrac{2x+1}{\\left(x^{2}+x+2\\right)^{2}}+C$',
      '$(2x+1)\\ln\\left(x^{2}+x+2\\right)+C$',
    ], correct: 'A',
    hint: [
      '分子 $2x+1$ 恰好是分母 $x^{2}+x+2$ 的导数，把 $d\\left(x^{2}+x+2\\right)=(2x+1)\\,dx$ 凑进微分号。',
      '用 $\\displaystyle\\int\\dfrac{du}{u}=\\ln|u|+C$；配方判断 $u=x^{2}+x+2$ 能否取负值，决定绝对值是否要保留。',
    ],
    answer: [
      '令 $u=x^{2}+x+2$，则 $du=(2x+1)\\,dx$，原式 $=\\displaystyle\\int\\dfrac{du}{u}=\\ln|u|+C$。',
      '因 $x^{2}+x+2=\\left(x+\\dfrac{1}{2}\\right)^{2}+\\dfrac{7}{4}>0$ 恒成立，绝对值可省，得 $\\ln\\left(x^{2}+x+2\\right)+C$。',
      '验算：$\\left[\\ln\\left(x^{2}+x+2\\right)\\right]^{\\prime}=\\dfrac{2x+1}{x^{2}+x+2}$。选 B 把系数放大了一倍，选 C 误对分母求导（方向搞反），选 D 又把分子乘了回去。选 A。',
    ],
  },
  {
    id: 'xp-tj-4-2-3', sectionId: 'tj-4-2', type: 'solution', source: DUT, difficulty: 'intermediate',
    stem: '求 $\\displaystyle\\int\\dfrac{\\sqrt{x-1}}{x}\\,dx$（$x>1$）。',
    answerLabel: '详解',
    hint: [
      '第二类换元：令 $t=\\sqrt{x-1}$ 把无理式有理化，此时 $x=t^{2}+1$，$dx=2t\\,dt$，三处要同时替换。',
      '换元后得到 $\\dfrac{2t^{2}}{t^{2}+1}$，用 $t^{2}=(t^{2}+1)-1$ 把它拆成 $2\\left(1-\\dfrac{1}{t^{2}+1}\\right)$ 再逐项积分。',
    ],
    answer: [
      '令 $t=\\sqrt{x-1}$（$t>0$），则 $x=t^{2}+1$，$dx=2t\\,dt$，于是原式 $=\\displaystyle\\int\\dfrac{t}{t^{2}+1}\\cdot 2t\\,dt=2\\displaystyle\\int\\dfrac{t^{2}}{t^{2}+1}\\,dt$。',
      '拆项：$2\\displaystyle\\int\\dfrac{t^{2}}{t^{2}+1}\\,dt=2\\displaystyle\\int\\left(1-\\dfrac{1}{t^{2}+1}\\right)dt=2t-2\\arctan t+C$。',
      '回代 $t=\\sqrt{x-1}$：$\\displaystyle\\int\\dfrac{\\sqrt{x-1}}{x}\\,dx=2\\sqrt{x-1}-2\\arctan\\sqrt{x-1}+C$。换元法最后一步必须把中间变量写回原变量，只留 $t$ 的表达式是错的。',
      '验算：$\\left(2\\sqrt{x-1}\\right)^{\\prime}=\\dfrac{1}{\\sqrt{x-1}}$，$\\left(-2\\arctan\\sqrt{x-1}\\right)^{\\prime}=-\\dfrac{2}{1+(x-1)}\\cdot\\dfrac{1}{2\\sqrt{x-1}}=-\\dfrac{1}{x\\sqrt{x-1}}$，两式相加 $=\\dfrac{x-1}{x\\sqrt{x-1}}=\\dfrac{\\sqrt{x-1}}{x}$，与被积函数一致。',
    ],
  },

  // ===== tj-4-3 分部积分法 =====
  {
    id: 'xp-tj-4-3-1', sectionId: 'tj-4-3', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '求 $\\displaystyle\\int x\\cos x\\,dx$。',
    options: [
      '$x\\sin x-\\cos x+C$',
      '$-x\\cos x+\\sin x+C$',
      '$\\dfrac{x^{2}}{2}\\cos x+C$',
      '$x\\sin x+\\cos x+C$',
    ], correct: 'D',
    hint: [
      '按「反对幂指三」的顺序取 $u=x$、$dv=\\cos x\\,dx$，使 $\\displaystyle\\int v\\,du$ 比原积分更简单。',
      '代入 $\\displaystyle\\int u\\,dv=uv-\\displaystyle\\int v\\,du$ 后，公式自带的减号与 $\\displaystyle\\int\\sin x\\,dx$ 自身的符号会叠加，注意两次负号相乘为正。',
    ],
    answer: [
      '取 $u=x$，$dv=\\cos x\\,dx$，则 $du=dx$，$v=\\sin x$，于是 $\\displaystyle\\int x\\cos x\\,dx=x\\sin x-\\displaystyle\\int\\sin x\\,dx$。',
      '由 $\\displaystyle\\int\\sin x\\,dx=-\\cos x$ 得 $x\\sin x-(-\\cos x)+C=x\\sin x+\\cos x+C$。',
      '验算：$(x\\sin x)^{\\prime}=\\sin x+x\\cos x$，$(\\cos x)^{\\prime}=-\\sin x$，相加恰为 $x\\cos x$。选 A 是分部后符号弄反，选 B 是 $u$ 与 $dv$ 选反（对 $x$ 求导、对 $\\cos x$ 积分），选 C 未用分部积分而直接对 $x$ 积分。选 D。',
    ],
  },
  {
    id: 'xp-tj-4-3-2', sectionId: 'tj-4-3', type: 'blank', source: DUT, difficulty: 'advanced',
    stem: '设 $\\displaystyle\\int x^{2}e^{x}\\,dx=\\left(x^{2}+ax+b\\right)e^{x}+C$，则有序数对 $(a,b)=$ ____。',
    correct: '(-2,2)', accept: ['-2,2', 'a=-2,b=2'], answerLatex: '$(-2,2)$',
    hint: [
      '对右端求导：乘积法则给出 $\\left[\\left(x^{2}+ax+b\\right)e^{x}\\right]^{\\prime}=e^{x}\\left[x^{2}+(a+2)x+(a+b)\\right]$，令它等于 $x^{2}e^{x}$。',
      '比较 $x$ 的一次项系数与常数项，得到关于 $a$、$b$ 的二元一次方程组；也可以直接用两次分部积分算出答案再对照。',
    ],
    answer: [
      '求导：$\\left[\\left(x^{2}+ax+b\\right)e^{x}\\right]^{\\prime}=(2x+a)e^{x}+\\left(x^{2}+ax+b\\right)e^{x}=e^{x}\\left[x^{2}+(a+2)x+(a+b)\\right]$。',
      '与 $x^{2}e^{x}$ 比较系数：$a+2=0$ 且 $a+b=0$，解得 $a=-2$、$b=2$。',
      '与两次分部积分一致：$\\displaystyle\\int x^{2}e^{x}dx=x^{2}e^{x}-2\\displaystyle\\int xe^{x}dx=x^{2}e^{x}-2\\left(xe^{x}-e^{x}\\right)+C=\\left(x^{2}-2x+2\\right)e^{x}+C$，故 $(a,b)=(-2,2)$。',
    ],
  },
  {
    id: 'xp-tj-4-3-3', sectionId: 'tj-4-3', type: 'solution', source: PK, difficulty: 'advanced',
    stem: '求 $\\displaystyle\\int e^{2x}\\sin x\\,dx$。',
    answerLabel: '详解',
    hint: [
      '这是 $e^{ax}$ 乘三角函数的循环型：连续两次分部积分，第二次会重新出现原积分，把它移到等式左边解出。',
      '两次分部要选同一类函数当 $dv$（这里都取 $dv=e^{2x}\\,dx$，即 $v=\\dfrac{1}{2}e^{2x}$），中途更换选法就消不掉原式。',
    ],
    answer: [
      '记 $I=\\displaystyle\\int e^{2x}\\sin x\\,dx$。第一次分部：取 $u=\\sin x$、$dv=e^{2x}\\,dx$，则 $du=\\cos x\\,dx$、$v=\\dfrac{1}{2}e^{2x}$，得 $I=\\dfrac{1}{2}e^{2x}\\sin x-\\dfrac{1}{2}\\displaystyle\\int e^{2x}\\cos x\\,dx$。',
      '再对 $J=\\displaystyle\\int e^{2x}\\cos x\\,dx$ 用同样的选法（$u=\\cos x$、$dv=e^{2x}\\,dx$，$du=-\\sin x\\,dx$）：$J=\\dfrac{1}{2}e^{2x}\\cos x+\\dfrac{1}{2}\\displaystyle\\int e^{2x}\\sin x\\,dx=\\dfrac{1}{2}e^{2x}\\cos x+\\dfrac{1}{2}I$。',
      '代回：$I=\\dfrac{1}{2}e^{2x}\\sin x-\\dfrac{1}{2}\\left(\\dfrac{1}{2}e^{2x}\\cos x+\\dfrac{1}{2}I\\right)$，即 $I=\\dfrac{1}{2}e^{2x}\\sin x-\\dfrac{1}{4}e^{2x}\\cos x-\\dfrac{1}{4}I$，移项得 $\\dfrac{5}{4}I=\\dfrac{e^{2x}}{4}\\left(2\\sin x-\\cos x\\right)$。',
      '两边乘以 $\\dfrac{4}{5}$ 并补上任意常数：$I=\\dfrac{e^{2x}}{5}\\left(2\\sin x-\\cos x\\right)+C$。',
      '验算：$\\dfrac{d}{dx}\\left[\\dfrac{e^{2x}}{5}(2\\sin x-\\cos x)\\right]=\\dfrac{1}{5}\\left[2e^{2x}(2\\sin x-\\cos x)+e^{2x}(2\\cos x+\\sin x)\\right]=\\dfrac{e^{2x}}{5}\\cdot 5\\sin x=e^{2x}\\sin x$。',
    ],
  },

  // ===== tj-4-4 有理函数的积分 =====
  {
    id: 'xp-tj-4-4-1', sectionId: 'tj-4-4', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '有理式 $\\dfrac{5x-1}{(x+1)(x-2)}$ 的部分分式分解是',
    options: [
      '$\\dfrac{2}{x+1}+\\dfrac{3}{x-2}$',
      '$\\dfrac{3}{x+1}+\\dfrac{2}{x-2}$',
      '$\\dfrac{2}{x-1}+\\dfrac{3}{x+2}$',
      '$\\dfrac{1}{x+1}+\\dfrac{3}{x-2}$',
    ], correct: 'A',
    hint: [
      '设 $\\dfrac{5x-1}{(x+1)(x-2)}=\\dfrac{A}{x+1}+\\dfrac{B}{x-2}$，通分后比较分子：$A(x-2)+B(x+1)=5x-1$。',
      '取使分母为零的 $x$ 值（$x=-1$ 与 $x=2$）代入可直接定出 $A$、$B$，比解方程组快；分母一次因式互不相同，每项只设一个常数分子。',
    ],
    answer: [
      '代 $x=-1$：$A(-1-2)=5(-1)-1$，即 $-3A=-6$，$A=2$（此项只留下 $x+1$ 对应的系数）。',
      '代 $x=2$：$B(2+1)=5\\cdot 2-1$，即 $3B=9$，$B=3$。',
      '故分解为 $\\dfrac{2}{x+1}+\\dfrac{3}{x-2}$，通分验算 $\\dfrac{2(x-2)+3(x+1)}{(x+1)(x-2)}=\\dfrac{5x-1}{(x+1)(x-2)}$ 成立。选 B 是 $A$、$B$ 系数对调，选 C 把两个分母的根抄反，选 D 在 $x=-1$ 处算错常数。接着积分得 $\\displaystyle\\int\\dfrac{5x-1}{(x+1)(x-2)}dx=2\\ln|x+1|+3\\ln|x-2|+C$。选 A。',
    ],
  },
  {
    id: 'xp-tj-4-4-2', sectionId: 'tj-4-4', type: 'solution', source: DUT, difficulty: 'advanced',
    stem: '求 $\\displaystyle\\int\\dfrac{x^{2}+2}{(x-1)(x+2)}\\,dx$。',
    answerLabel: '详解',
    hint: [
      '分子与分母同次，先做多项式除法把假分式写成「多项式 $+$ 真分式」，余项次数必须低于分母。',
      '分母已分解成两个不同一次因式之积，真分式部分设 $\\dfrac{A}{x-1}+\\dfrac{B}{x+2}$，代根定系数后逐项积分。',
    ],
    answer: [
      '展开分母 $(x-1)(x+2)=x^{2}+x-2$，做除法：$\\dfrac{x^{2}+2}{x^{2}+x-2}=1+\\dfrac{(x^{2}+2)-(x^{2}+x-2)}{x^{2}+x-2}=1+\\dfrac{4-x}{(x-1)(x+2)}$。',
      '设 $\\dfrac{4-x}{(x-1)(x+2)}=\\dfrac{A}{x-1}+\\dfrac{B}{x+2}$，即 $A(x+2)+B(x-1)=4-x$。代 $x=1$ 得 $3A=3$，$A=1$；代 $x=-2$ 得 $-3B=6$，$B=-2$（验算 $A+B=-1$、$2A-B=4$ 与分子 $-x+4$ 的系数吻合）。',
      '逐项积分：$\\displaystyle\\int 1\\,dx+\\displaystyle\\int\\dfrac{dx}{x-1}-2\\displaystyle\\int\\dfrac{dx}{x+2}=x+\\ln|x-1|-2\\ln|x+2|+C=x+\\ln\\dfrac{|x-1|}{(x+2)^{2}}+C$。',
      '验算：$1+\\dfrac{1}{x-1}-\\dfrac{2}{x+2}=\\dfrac{(x-1)(x+2)+(x+2)-2(x-1)}{(x-1)(x+2)}=\\dfrac{x^{2}+2}{(x-1)(x+2)}$，与被积函数一致；漏掉长除法、直接对 $\\dfrac{x^{2}+2}{(x-1)(x+2)}$ 设部分分式是最常见的错误。',
    ],
  },
  {
    id: 'xp-tj-4-4-3', sectionId: 'tj-4-4', type: 'choice', source: PK, difficulty: 'advanced',
    stem: '令 $t=\\tan\\dfrac{x}{2}$ 作万能代换，不定积分 $\\displaystyle\\int\\dfrac{dx}{\\sin x}$ 化成关于 $t$ 的积分是',
    options: [
      '$\\displaystyle\\int\\dfrac{2\\,dt}{1+t^{2}}$',
      '$\\displaystyle\\int\\dfrac{dt}{t}$',
      '$\\displaystyle\\int\\dfrac{dt}{t\\left(1+t^{2}\\right)}$',
      '$\\displaystyle\\int\\dfrac{\\left(1+t^{2}\\right)dt}{t}$',
    ], correct: 'B',
    hint: [
      '万能代换三件套：$\\sin x=\\dfrac{2t}{1+t^{2}}$、$\\cos x=\\dfrac{1-t^{2}}{1+t^{2}}$、$dx=\\dfrac{2\\,dt}{1+t^{2}}$。',
      '$\\sin x$ 与 $dx$ 必须同时替换再约分；只换其一（或把 $\\dfrac{2\\,dt}{1+t^{2}}$ 的分子分母颠倒）都会出错。',
    ],
    answer: [
      '同时代入：$\\displaystyle\\int\\dfrac{dx}{\\sin x}=\\displaystyle\\int\\dfrac{1}{\\frac{2t}{1+t^{2}}}\\cdot\\dfrac{2\\,dt}{1+t^{2}}$。',
      '分子分母约去 $2$ 与 $1+t^{2}$，得 $\\displaystyle\\int\\dfrac{dt}{t}=\\ln|t|+C=\\ln\\left|\\tan\\dfrac{x}{2}\\right|+C$，最后一步把 $t$ 回代为 $x$ 的函数。',
      '验算：$\\dfrac{d}{dx}\\ln\\left|\\tan\\dfrac{x}{2}\\right|=\\dfrac{1}{\\tan\\frac{x}{2}}\\cdot\\dfrac{1}{2}\\sec^{2}\\dfrac{x}{2}=\\dfrac{1}{2\\sin\\frac{x}{2}\\cos\\frac{x}{2}}=\\dfrac{1}{\\sin x}$。选 A 只替换了 $dx$ 而漏去 $\\sin x$，选 C 少约掉因子 $1+t^{2}$，选 D 把 $dx$ 的替换式分子分母颠倒。选 B。',
    ],
  },
]
