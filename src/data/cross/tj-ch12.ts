// 同济大学版《高等数学》第 12 章「无穷级数」· 跨教材精选
// 取材：大连理工大学《高等数学》课件 第 10 章（常数项级数、正项级数审敛法、交错级数、函数项级数与幂级数、麦克劳林展开、三角级数）；
//       北京大学《高等数学》第 10 章（柯西收敛原理、正项/任意项级数、函数项/幂级数、泰勒级数）、第 12 章（傅里叶级数、收敛性、贝塞尔不等式与帕塞瓦尔等式）。
// 本文件小节属于同济版，题源只标 DUT / PK，共 5 小节 × 3 题 = 15 题。

import type { CrossProblem } from '../crossProblems'
import { DUT, PK } from './sources'

export const TJ_CH12_CROSS: CrossProblem[] = [
  // ===== tj-12-1 常数项级数的概念与性质 =====
  {
    id: 'xp-tj-12-1-1', sectionId: 'tj-12-1', type: 'choice', source: DUT, difficulty: 'basic',
    stem: '级数 $\\sum_{n=1}^{\\infty}\\dfrac{2}{3^{n}}$ 的和为',
    options: ['$\\dfrac{1}{3}$', '$\\dfrac{3}{2}$', '$1$', '$\\dfrac{1}{2}$'], correct: 'C',
    hint: [
      '这是首项 $a=\\dfrac{2}{3}$、公比 $q=\\dfrac{1}{3}$ 的几何级数。',
      '几何级数 $\\sum aq^{n-1}$ 当 $|q|<1$ 时收敛于 $\\dfrac{a}{1-q}$。',
    ],
    answer: [
      '原式可写成 $\\sum_{n=1}^{\\infty}\\dfrac{2}{3}\\cdot\\left(\\dfrac{1}{3}\\right)^{n-1}$，首项 $a=\\dfrac{2}{3}$，公比 $q=\\dfrac{1}{3}$。',
      '因 $|q|=\\dfrac{1}{3}<1$，故级数收敛，和为 $\\dfrac{a}{1-q}=\\dfrac{2/3}{1-1/3}=\\dfrac{2/3}{2/3}=1$。选 C。',
    ],
  },
  {
    id: 'xp-tj-12-1-2', sectionId: 'tj-12-1', type: 'judge', source: PK, difficulty: 'basic',
    stem: '判断：若级数 $\\sum u_n$ 收敛，则必有 $\\lim_{n\\to\\infty}u_n=0$；反之，若 $\\lim_{n\\to\\infty}u_n=0$，则级数 $\\sum u_n$ 必收敛。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '收敛的必要条件是通项趋于零，但这不是充分条件。',
      '调和级数 $\\sum\\dfrac{1}{n}$ 是经典的反例：通项趋于零但级数发散。',
    ],
    answer: [
      '前半句正确：若 $\\sum u_n$ 收敛，则部分和数列 $\\{S_n\\}$ 有极限 $S$，而 $u_n=S_n-S_{n-1}\\to S-S=0$。',
      '后半句错误：调和级数 $\\sum\\dfrac{1}{n}$ 的通项 $\\dfrac{1}{n}\\to 0$，但该级数发散（可用分组放缩或积分判别法证明）。',
      '因此命题整体不成立。判断为「错误」。',
    ],
  },
  {
    id: 'xp-tj-12-1-3', sectionId: 'tj-12-1', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '级数 $\\sum_{n=1}^{\\infty}\\ln\\left(1+\\dfrac{1}{n}\\right)$',
    options: ['收敛于 $\\ln 2$', '收敛于 $1$', '收敛于 $0$', '发散'], correct: 'D',
    hint: [
      '利用对数性质把通项裂项：$\\ln\\left(1+\\dfrac{1}{n}\\right)=\\ln(n+1)-\\ln n$。',
      '写出部分和 $S_n$，观察是否为裂项相消结构，再看 $n\\to\\infty$ 时的极限。',
    ],
    answer: [
      '通项 $u_n=\\ln\\left(1+\\dfrac{1}{n}\\right)=\\ln\\dfrac{n+1}{n}=\\ln(n+1)-\\ln n$。',
      '部分和 $S_n=(\\ln 2-\\ln 1)+(\\ln 3-\\ln 2)+\\cdots+(\\ln(n+1)-\\ln n)=\\ln(n+1)$。',
      '因为 $\\lim_{n\\to\\infty}\\ln(n+1)=+\\infty$，所以该级数发散。选 D。',
    ],
  },

  // ===== tj-12-2 常数项级数的审敛法 =====
  {
    id: 'xp-tj-12-2-1', sectionId: 'tj-12-2', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '级数 $\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n}}{\\sqrt{n}}$ 是',
    options: ['条件收敛', '绝对收敛', '发散', '无法判定'], correct: 'A',
    hint: [
      '先看绝对值级数 $\\sum\\dfrac{1}{\\sqrt{n}}$，这是 $p=\\dfrac{1}{2}<1$ 的 p-级数，发散。',
      '原级数为交错级数，用莱布尼茨判别法：$\\dfrac{1}{\\sqrt{n}}$ 单调递减趋于零。',
    ],
    answer: [
      '绝对值级数 $\\sum\\dfrac{1}{\\sqrt{n}}$ 是 $p=\\dfrac{1}{2}$ 的 p-级数，因 $p<1$ 而发散，故非绝对收敛。',
      '原级数是交错级数，$u_n=\\dfrac{1}{\\sqrt{n}}$ 单调递减且 $\\lim_{n\\to\\infty}u_n=0$，由莱布尼茨判别法知其收敛。',
      '综上，该级数条件收敛。选 A。',
    ],
  },
  {
    id: 'xp-tj-12-2-2', sectionId: 'tj-12-2', type: 'judge', source: DUT, difficulty: 'intermediate',
    stem: '判断：若正项级数 $\\sum u_n$ 满足 $\\lim_{n\\to\\infty}\\dfrac{u_{n+1}}{u_n}=1$，则该级数一定发散。',
    options: ['正确', '错误'], correct: 'B',
    hint: [
      '比值判别法在极限为 1 时失效，不能据此下结论。',
      '举两个例子对照：$\\sum\\dfrac{1}{n^2}$ 与 $\\sum\\dfrac{1}{n}$ 的比值极限都是 1，但前者收敛后者发散。',
    ],
    answer: [
      '比值判别法规定：$\\rho<1$ 时收敛，$\\rho>1$ 时发散，$\\rho=1$ 时失效（可能收敛也可能发散）。',
      '例如 $\\sum\\dfrac{1}{n^2}$：$\\lim\\dfrac{u_{n+1}}{u_n}=\\lim\\dfrac{n^2}{(n+1)^2}=1$，但该级数收敛（$p=2>1$ 的 p-级数）。',
      '又如调和级数 $\\sum\\dfrac{1}{n}$：比值极限也是 1，但该级数发散。故命题不成立。判断为「错误」。',
    ],
  },
  {
    id: 'xp-tj-12-2-3', sectionId: 'tj-12-2', type: 'choice', source: DUT, difficulty: 'advanced',
    stem: '级数 $\\sum_{n=1}^{\\infty}\\dfrac{n!}{n^{n}}$',
    options: ['敛散性无法判定', '发散', '条件收敛', '绝对收敛'], correct: 'D',
    hint: [
      '含阶乘与 $n$ 次幂，优先考虑比值判别法。',
      '计算 $\\lim\\dfrac{u_{n+1}}{u_n}$ 时注意化简，并用到重要极限 $\\lim_{n\\to\\infty}\\left(1+\\dfrac{1}{n}\\right)^n=e$。',
    ],
    answer: [
      '令 $u_n=\\dfrac{n!}{n^n}$，则 $\\dfrac{u_{n+1}}{u_n}=\\dfrac{(n+1)!}{(n+1)^{n+1}}\\cdot\\dfrac{n^n}{n!}=\\dfrac{n^n}{(n+1)^n}=\\dfrac{1}{\\left(1+\\dfrac{1}{n}\\right)^n}$。',
      '因为 $\\lim_{n\\to\\infty}\\left(1+\\dfrac{1}{n}\\right)^n=e$，所以 $\\lim_{n\\to\\infty}\\dfrac{u_{n+1}}{u_n}=\\dfrac{1}{e}<1$。',
      '由比值判别法知该正项级数收敛，即绝对收敛。选 D。',
    ],
  },

  // ===== tj-12-3 幂级数 =====
  {
    id: 'xp-tj-12-3-1', sectionId: 'tj-12-3', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '幂级数 $\\sum_{n=1}^{\\infty}\\dfrac{3^{n}}{\\sqrt{n}}x^{n}$ 的收敛半径为',
    options: ['$3$', '$\\dfrac{1}{\\sqrt{3}}$', '$\\dfrac{1}{3}$', '$\\sqrt{3}$'], correct: 'C',
    hint: [
      '系数 $a_n=\\dfrac{3^n}{\\sqrt{n}}$，用比值法求 $\\rho=\\lim\\left|\\dfrac{a_{n+1}}{a_n}\\right|$。',
      '收敛半径 $R=\\dfrac{1}{\\rho}$。',
    ],
    answer: [
      '$\\rho=\\lim_{n\\to\\infty}\\left|\\dfrac{a_{n+1}}{a_n}\\right|=\\lim_{n\\to\\infty}\\dfrac{3^{n+1}/\\sqrt{n+1}}{3^n/\\sqrt{n}}=\\lim_{n\\to\\infty}3\\cdot\\sqrt{\\dfrac{n}{n+1}}=3$。',
      '故收敛半径 $R=\\dfrac{1}{\\rho}=\\dfrac{1}{3}$。选 C。',
    ],
  },
  {
    id: 'xp-tj-12-3-2', sectionId: 'tj-12-3', type: 'blank', source: DUT, difficulty: 'intermediate',
    stem: '幂级数 $\\sum_{n=1}^{\\infty}\\dfrac{x^{n}}{n}$ 的收敛域为 ____（用区间表示）。',
    correct: '[-1,1)', accept: [], answerLatex: '$[-1,1)$',
    hint: [
      '先求收敛半径：$a_n=\\dfrac{1}{n}$，$R=\\lim\\dfrac{a_n}{a_{n+1}}$。',
      '再单独讨论端点 $x=1$（调和级数）和 $x=-1$（交错调和级数）。',
    ],
    answer: [
      '$a_n=\\dfrac{1}{n}$，$R=\\lim_{n\\to\\infty}\\dfrac{a_n}{a_{n+1}}=\\lim_{n\\to\\infty}\\dfrac{n+1}{n}=1$。',
      '端点 $x=1$：$\\sum\\dfrac{1}{n}$ 是调和级数，发散。',
      '端点 $x=-1$：$\\sum\\dfrac{(-1)^n}{n}$ 是交错调和级数，由莱布尼茨判别法知其收敛。',
      '故收敛域为 $[-1,1)$。',
    ],
  },
  {
    id: 'xp-tj-12-3-3', sectionId: 'tj-12-3', type: 'choice', source: PK, difficulty: 'advanced',
    stem: '幂级数 $\\sum_{n=1}^{\\infty}\\dfrac{x^{n}}{n}$ 在收敛域 $[-1,1)$ 内的和函数为',
    options: ['$-\\ln(1-x)$', '$\\ln(1+x)$', '$\\dfrac{1}{1-x}$', '$\\ln(1-x)$'], correct: 'A',
    hint: [
      '设和函数为 $S(x)$，对其逐项求导可消去分母中的 $n$，得到几何级数。',
      '再对结果积分，并利用 $S(0)=0$ 确定积分常数。',
    ],
    answer: [
      '设 $S(x)=\\sum_{n=1}^{\\infty}\\dfrac{x^n}{n}$，逐项求导得 $S^{\\prime}(x)=\\sum_{n=1}^{\\infty}x^{n-1}=\\dfrac{1}{1-x}$（$|x|<1$）。',
      '积分得 $S(x)=-\\ln(1-x)+C$，由 $S(0)=0$ 得 $C=0$，故 $S(x)=-\\ln(1-x)$。选 A。',
    ],
  },

  // ===== tj-12-4 函数展开成幂级数 =====
  {
    id: 'xp-tj-12-4-1', sectionId: 'tj-12-4', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '函数 $f(x)=\\dfrac{1}{1+x^{2}}$ 在 $x=0$ 处的幂级数展开式为',
    options: [
      '$\\sum_{n=0}^{\\infty}x^{2n}$，收敛域 $(-1,1)$',
      '$\\sum_{n=0}^{\\infty}(-1)^{n}x^{2n}$，收敛域 $(-1,1)$',
      '$\\sum_{n=0}^{\\infty}(-1)^{n}x^{n}$，收敛域 $(-1,1)$',
      '$\\sum_{n=1}^{\\infty}(-1)^{n}x^{2n}$，收敛域 $(-1,1)$',
    ], correct: 'B',
    hint: [
      '利用已知展开式 $\\dfrac{1}{1-t}=\\sum_{n=0}^{\\infty}t^{n}$（$|t|<1$）。',
      '令 $t=-x^{2}$，代入并注意收敛条件变为 $|-x^2|<1$ 即 $|x|<1$。',
    ],
    answer: [
      '由 $\\dfrac{1}{1-t}=\\sum_{n=0}^{\\infty}t^{n}$（$|t|<1$），令 $t=-x^{2}$，得 $\\dfrac{1}{1+x^{2}}=\\sum_{n=0}^{\\infty}(-x^{2})^{n}=\\sum_{n=0}^{\\infty}(-1)^{n}x^{2n}$。',
      '收敛条件 $|-x^{2}|<1$ 即 $|x|<1$，故收敛域为 $(-1,1)$。选 B。',
    ],
  },
  {
    id: 'xp-tj-12-4-2', sectionId: 'tj-12-4', type: 'solution', source: DUT, difficulty: 'intermediate', answerLabel: '详解',
    stem: '将函数 $f(x)=\\ln(1+x)$ 展开为 $x$ 的幂级数（写到含 $x^4$ 项），并指出收敛域。',
    hint: [
      '先对 $f(x)$ 求导得 $f^{\\prime}(x)=\\dfrac{1}{1+x}$，再利用几何级数展开到 $x^3$ 项。',
      '逐项积分还原 $f(x)$，并由 $f(0)=0$ 确定积分常数。',
      '最后检验端点 $x=1$ 和 $x=-1$ 的敛散性以确定收敛域。',
    ],
    answer: [
      '$f^{\\prime}(x)=\\dfrac{1}{1+x}=\\sum_{n=0}^{\\infty}(-1)^{n}x^{n}=1-x+x^{2}-x^{3}+\\cdots$（$|x|<1$）。',
      '逐项积分：$\\ln(1+x)=\\int_0^x(1-t+t^{2}-t^{3}+\\cdots)dt=x-\\dfrac{x^{2}}{2}+\\dfrac{x^{3}}{3}-\\dfrac{x^{4}}{4}+\\cdots=\\sum_{n=1}^{\\infty}(-1)^{n-1}\\dfrac{x^{n}}{n}$。',
      '收敛半径 $R=1$。端点 $x=1$：$\\sum\\dfrac{(-1)^{n-1}}{n}$ 为交错调和级数，收敛；$x=-1$：级数为 $-\\sum\\dfrac{1}{n}$，发散。故收敛域为 $(-1,1]$。',
    ],
  },
  {
    id: 'xp-tj-12-4-3', sectionId: 'tj-12-4', type: 'choice', source: PK, difficulty: 'advanced',
    stem: '函数 $f(x)=e^{x}$ 在 $x=0$ 处的麦克劳林展开式中，$x^{3}$ 项的系数为',
    options: ['$1$', '$\\dfrac{1}{2}$', '$\\dfrac{1}{6}$', '$\\dfrac{1}{3}$'], correct: 'C',
    hint: [
      '麦克劳林级数的一般项为 $\\dfrac{f^{(n)}(0)}{n!}x^{n}$。',
      '$e^x$ 的各阶导数均为 $e^x$，故 $f^{(n)}(0)=1$。',
    ],
    answer: [
      '$e^{x}$ 的麦克劳林展开式为 $\\sum_{n=0}^{\\infty}\\dfrac{x^{n}}{n!}=1+x+\\dfrac{x^{2}}{2!}+\\dfrac{x^{3}}{3!}+\\cdots$。',
      '$x^{3}$ 项的系数为 $\\dfrac{1}{3!}=\\dfrac{1}{6}$。选 C。',
    ],
  },

  // ===== tj-12-5 傅里叶级数 =====
  {
    id: 'xp-tj-12-5-1', sectionId: 'tj-12-5', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '设周期为 $2\\pi$ 的函数 $f(x)$ 在 $[-\\pi,\\pi)$ 上的表达式为 $f(x)=\\begin{cases}-1,&-\\pi\\le x<0\\\\1,&0\\le x<\\pi\\end{cases}$，则其傅里叶级数中',
    options: [
      '只含余弦项',
      '只含正弦项',
      '同时含有正弦项和余弦项',
      '只有常数项',
    ], correct: 'B',
    hint: [
      '先判断 $f(x)$ 的奇偶性：$f(-x)=-f(x)$ 为奇函数。',
      '奇函数的傅里叶系数 $a_n=0$（包括 $a_0$），只保留 $b_n$（正弦项）。',
    ],
    answer: [
      '易见 $f(-x)=-f(x)$，故 $f(x)$ 是奇函数。',
      '奇函数的傅里叶系数 $a_n=\\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,dx=0$（被积函数为奇函数在对称区间上积分），只含正弦项 $b_n\\sin nx$。选 B。',
    ],
  },
  {
    id: 'xp-tj-12-5-2', sectionId: 'tj-12-5', type: 'choice', source: PK, difficulty: 'advanced',
    stem: '周期为 $2\\pi$ 的函数 $f(x)=x$（$-\\pi<x<\\pi$）的傅里叶级数为',
    options: [
      '$\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n+1}}{n}\\cos nx$',
      '$2\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n+1}}{n}\\sin nx$',
      '$\\dfrac{\\pi}{2}-\\sum_{n=1}^{\\infty}\\dfrac{\\sin 2nx}{n}$',
      '$2\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n}}{n}\\sin nx$',
    ], correct: 'B',
    hint: [
      '$f(x)=x$ 是奇函数，故 $a_n=0$，只需计算 $b_n=\\dfrac{2}{\\pi}\\int_0^{\\pi}x\\sin nx\\,dx$。',
      '用分部积分法：取 $u=x$，$dv=\\sin nx\\,dx$，注意 $\\cos n\\pi=(-1)^n$。',
    ],
    answer: [
      '$f(x)=x$ 是奇函数，故 $a_n=0$。$b_n=\\dfrac{2}{\\pi}\\int_0^{\\pi}x\\sin nx\\,dx$。',
      '分部积分：$\\int_0^{\\pi}x\\sin nx\\,dx=\\left[-\\dfrac{x\\cos nx}{n}\\right]_0^{\\pi}+\\dfrac{1}{n}\\int_0^{\\pi}\\cos nx\\,dx=-\\dfrac{\\pi(-1)^n}{n}$。',
      '故 $b_n=\\dfrac{2}{\\pi}\\cdot\\left(-\\dfrac{\\pi(-1)^n}{n}\\right)=\\dfrac{2(-1)^{n+1}}{n}$，傅里叶级数为 $2\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n+1}}{n}\\sin nx$。选 B。',
    ],
  },
  {
    id: 'xp-tj-12-5-3', sectionId: 'tj-12-5', type: 'solution', source: PK, difficulty: 'intermediate', answerLabel: '详解',
    stem: '设周期为 $2\\pi$ 的函数 $f(x)$ 在 $[-\\pi,\\pi]$ 上分段连续且分段单调，证明其傅里叶级数在间断点 $x_0$ 处收敛于 $\\dfrac{1}{2}[f(x_0^{-})+f(x_0^{+})]$。',
    hint: [
      '这是狄利克雷收敛定理的核心结论，叙述定理条件并说明在间断点处的收敛值。',
      '定理要求：周期函数在一个周期内分段连续（只有有限个第一类间断点）且分段单调（只有有限个极值点）。',
      '在连续点处级数收敛于 $f(x)$，在间断点处收敛于左右极限的平均值。',
    ],
    answer: [
      '狄利克雷定理：若周期为 $2\\pi$ 的函数 $f(x)$ 在 $[-\\pi,\\pi]$ 上分段连续（只有有限个第一类间断点）且分段单调（只有有限个极值点），则其傅里叶级数在任意点 $x$ 处均收敛。',
      '在连续点 $x$ 处，级数收敛于 $f(x)$；在间断点 $x_0$ 处，级数收敛于左右极限的平均值 $\\dfrac{1}{2}[f(x_0^{-})+f(x_0^{+})]$。',
      '这是因为傅里叶级数的部分和在间断点处产生吉布斯现象，但其极限值恰好是左右极限的算术平均。该结论对工程中处理矩形波等不连续信号至关重要。',
    ],
  },
]
