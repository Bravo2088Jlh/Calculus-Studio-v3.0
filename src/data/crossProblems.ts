// 跨教材精选例题：每小节精选来自国内外教材对应部分的优秀例题。
// 选择题 / 填空题：按课后习题机制重做——可作答、自动判分，答错并入错题本（见 toExercise / CROSS_EXERCISES）。
// 判断题 / 解答题 / 证明题：展示用，不作答，仅设「提示」与「查看答案」两个入口。
// 题源以「精选/改编」标注：国内（同济、北大、大工、华东师大）+ 北美主流（斯图尔特、托马斯，译名中文化）。
// 已铺满所有小节：第 1 章 + 大工 ch2–ch4 + 同济 ch2–ch12 + 北大 ch2–ch6，每节 3 题；另有大工下册 dut-7-* 精选。

import type { Exercise, ExerciseDifficulty } from './exercises/types'
import { assertUniqueVersionIds } from './exercises/versions'
import { applyCrossUpgrades } from './cross/upgradeSupport'
import { upgrades as crossUpgrades } from './cross/upgrades'
import { upgrades as crossUpgradesExtraA } from './cross/upgrades-extra-a'
import { upgrades as crossUpgradesExtraB } from './cross/upgrades-extra-b'

export type CrossProblemType = 'choice' | 'blank' | 'judge' | 'solution' | 'proof'

export interface CrossProblem {
  id: string
  sectionId: string
  type: CrossProblemType
  source: string
  stem: string
  options?: string[]
  hint: string[]
  answer: string[]
  answerLabel?: string
  /** choice：正确选项字母 A–D；blank：期望答案文本 */
  correct?: string
  /** blank：可接受的等价答案 */
  accept?: string[]
  /** 正确答案展示形式（行内公式） */
  answerLatex?: string
  /** choice / blank 的难度标签（默认进阶） */
  difficulty?: ExerciseDifficulty
  /** 题目修订号；缺省为 1。实质改题使用新 id 并递增修订号。 */
  revision?: number
  /** 历史版本保留解析，但不进入新的精选列表。 */
  hidden?: boolean
  supersededBy?: string
}

export const CROSS_TYPE_META: Record<CrossProblemType, { label: string; color: string; bg: string }> = {
  choice: { label: '选择题', color: 'rgb(var(--c-accent))', bg: 'rgb(var(--c-accent-50))' },
  blank: { label: '填空题', color: 'rgb(var(--c-ink-soft))', bg: 'rgb(var(--c-paper-sunken))' },
  judge: { label: '判断题', color: 'rgb(var(--c-warning))', bg: 'rgb(var(--c-warning-soft))' },
  solution: { label: '解答题', color: 'rgb(var(--c-success))', bg: 'rgb(var(--c-success-soft))' },
  proof: { label: '证明题', color: 'rgb(var(--c-danger))', bg: 'rgb(var(--c-danger-soft))' },
}

import { DUT, ECNU, PK, STEWART, THOMAS, TJ } from './cross/sources'

// 分章跨教材精选模块（按教材版本与章节拆分）
import { DUT_CH2_CROSS } from './cross/dut-ch2'
import { DUT_CH3_CROSS } from './cross/dut-ch3'
import { DUT_CH4_CROSS } from './cross/dut-ch4'
import { DUT_CH1_TAIL_CROSS } from './cross/dut-ch1-tail'
import { PKU_CH2_CROSS } from './cross/pku-ch2'
import { PKU_CH3_CROSS } from './cross/pku-ch3'
import { PKU_CH4_CROSS } from './cross/pku-ch4'
import { PKU_CH5_CROSS } from './cross/pku-ch5'
import { PKU_CH6_CROSS } from './cross/pku-ch6'
import { TJ_CH2_CROSS } from './cross/tj-ch2'
import { TJ_CH3_CROSS } from './cross/tj-ch3'
import { TJ_CH4_CROSS } from './cross/tj-ch4'
import { TJ_CH5_CROSS } from './cross/tj-ch5'
import { TJ_CH6_CROSS } from './cross/tj-ch6'
import { TJ_CH7_CROSS } from './cross/tj-ch7'
import { TJ_CH8_CROSS } from './cross/tj-ch8'
import { TJ_CH9_CROSS } from './cross/tj-ch9'
import { TJ_CH10_CROSS } from './cross/tj-ch10'
import { TJ_CH11_CROSS } from './cross/tj-ch11'
import { TJ_CH12_CROSS } from './cross/tj-ch12'

const CROSS_PROBLEMS_BASE: CrossProblem[] = [
  // ===== 大工 dlut · 第1章 =====
  // dut-1-1 集合与函数
  {
    id: 'xp-dut-1-1-1', sectionId: 'dut-1-1', type: 'choice', source: TJ, difficulty: 'basic',
    stem: '函数 $f(x)=\\sqrt{4-x^{2}}+\\dfrac{1}{\\sqrt{x-1}}$ 的定义域为',
    options: ['$(1,2]$', '$[1,2]$', '$(-2,2]$', '$(1,2)$'], correct: 'A',
    hint: ['偶次根式要求被开方数 $\\ge 0$，即 $4-x^{2}\\ge0$。', '分母中的根式要求严格为正，即 $x-1>0$。', '取两个条件的交集。'],
    answer: ['由 $4-x^{2}\\ge0$ 得 $-2\\le x\\le2$；由 $x-1>0$ 得 $x>1$。', '交集为 $1<x\\le2$，即 $(1,2]$。故选 A。'],
  },
  {
    id: 'xp-dut-1-1-2', sectionId: 'dut-1-1', type: 'judge', source: THOMAS,
    stem: '判断：$f(x)=x$ 与 $g(x)=(\\sqrt{x})^{2}$ 是同一函数。',
    options: ['正确', '错误'],
    hint: ['两个函数相同要求定义域与对应法则都相同。', '注意 $g(x)=(\\sqrt{x})^{2}$ 中 $\\sqrt{x}$ 要求 $x\\ge0$。'],
    answer: ['$f$ 的定义域为 $\\mathbb{R}$，而 $g$ 的定义域为 $[0,+\\infty)$，定义域不同，故不是同一函数。判断为「错误」。'],
  },
  {
    id: 'xp-dut-1-1-3', sectionId: 'dut-1-1', type: 'solution', source: PK,
    stem: '设 $f(x+1)=x^{2}-2x$，求 $f(x)$ 的解析式。',
    hint: ['令 $t=x+1$，则 $x=t-1$。', '把 $x=t-1$ 代入右端并展开化简。'],
    answer: ['令 $t=x+1$，则 $x=t-1$，', '$f(t)=(t-1)^{2}-2(t-1)=t^{2}-2t+1-2t+2=t^{2}-4t+3$。', '故 $f(x)=x^{2}-4x+3$。'],
    answerLabel: '详解',
  },
  {
    id: 'xp-dut-1-1-4', sectionId: 'dut-1-1', type: 'blank', source: STEWART, difficulty: 'basic',
    stem: '设 $f(x)=x^{2}+2x$，$g(x)=\\sqrt{x}$，则复合函数值 $(f\\circ g)(4)=$',
    correct: '8', answerLatex: '8',
    hint: ['先算内层 $g(4)=\\sqrt{4}$。', '再把结果代入外层 $f$。'],
    answer: ['$g(4)=\\sqrt{4}=2$，$f(2)=2^{2}+2\\times2=4+4=8$。故 $(f\\circ g)(4)=8$。'],
  },

  // dut-1-2 数列极限
  {
    id: 'xp-dut-1-2-1', sectionId: 'dut-1-2', type: 'blank', source: TJ, difficulty: 'basic',
    stem: '$\\displaystyle\\lim_{n\\to\\infty}\\dfrac{3n^{2}+2n}{n^{2}+1}=$',
    correct: '3', answerLatex: '3',
    hint: ['分子分母同除以 $n^{2}$。', '利用 $\\lim\\dfrac{1}{n}=0$。'],
    answer: ['分子分母同除 $n^{2}$：$\\dfrac{3+2/n}{1+1/n^{2}}\\to\\dfrac{3+0}{1+0}=3$。故极限为 $3$。'],
  },
  {
    id: 'xp-dut-1-2-2', sectionId: 'dut-1-2', type: 'proof', source: ECNU,
    stem: '用 $\\varepsilon\\text{-}N$ 定义证明：$\\displaystyle\\lim_{n\\to\\infty}\\dfrac{n}{n+1}=1$。',
    hint: ['先化简 $\\left|\\dfrac{n}{n+1}-1\\right|=\\dfrac{1}{n+1}$。', '要使 $\\dfrac{1}{n+1}<\\varepsilon$，只需 $n>\\dfrac{1}{\\varepsilon}-1$，据此取 $N$。'],
    answer: ['任给 $\\varepsilon>0$，取正整数 $N>\\dfrac{1}{\\varepsilon}-1$（如 $N=\\left[\\dfrac{1}{\\varepsilon}\\right]+1$）。', '当 $n>N$ 时，$\\left|\\dfrac{n}{n+1}-1\\right|=\\dfrac{1}{n+1}<\\dfrac{1}{n}<\\varepsilon$。', '由定义，$\\lim\\limits_{n\\to\\infty}\\dfrac{n}{n+1}=1$。'],
    answerLabel: '证明',
  },
  {
    id: 'xp-dut-1-2-3', sectionId: 'dut-1-2', type: 'choice', source: STEWART, difficulty: 'intermediate',
    stem: '数列 $a_{n}=(-1)^{n}\\dfrac{n}{n+1}$ 的敛散性为',
    options: ['收敛于 $1$', '收敛于 $-1$', '收敛于 $0$', '发散'], correct: 'D',
    hint: ['分别考察偶数项子列与奇数项子列。', '偶子列趋于 $1$，奇子列趋于 $-1$。'],
    answer: ['偶子列 $a_{2k}=\\dfrac{2k}{2k+1}\\to1$，奇子列 $a_{2k-1}=-\\dfrac{2k-1}{2k}\\to-1$，两子列极限不同，故原数列发散。选 D。'],
  },

  // dut-1-4 函数极限
  {
    id: 'xp-dut-1-4-1', sectionId: 'dut-1-4', type: 'blank', source: TJ, difficulty: 'basic',
    stem: '$\\displaystyle\\lim_{x\\to2}(3x^{2}-2x+1)=$',
    correct: '9', answerLatex: '9',
    hint: ['多项式处处连续，极限等于函数值。', '直接代入 $x=2$。'],
    answer: ['直接代入：$3\\times2^{2}-2\\times2+1=12-4+1=9$。故极限为 $9$。'],
  },
  {
    id: 'xp-dut-1-4-2', sectionId: 'dut-1-4', type: 'choice', source: THOMAS, difficulty: 'basic',
    stem: '$\\displaystyle\\lim_{x\\to\\infty}\\dfrac{2x^{2}+3}{5x^{2}-x}=$',
    options: ['$1$', '$\\dfrac{2}{5}$', '$\\dfrac{5}{2}$', '$0$'], correct: 'B',
    hint: ['分子分母同除以最高次幂 $x^{2}$。', '利用 $\\lim\\limits_{x\\to\\infty}\\dfrac{1}{x}=0$。'],
    answer: ['同除 $x^{2}$：$\\dfrac{2+3/x^{2}}{5-1/x}\\to\\dfrac{2}{5}$。选 B。'],
  },
  {
    id: 'xp-dut-1-4-3', sectionId: 'dut-1-4', type: 'proof', source: PK,
    stem: '用 $\\varepsilon\\text{-}\\delta$ 定义证明：$\\displaystyle\\lim_{x\\to1}(2x+3)=5$。',
    hint: ['先化简 $|(2x+3)-5|=2|x-1|$。', '取 $\\delta=\\dfrac{\\varepsilon}{2}$ 即可。'],
    answer: ['任给 $\\varepsilon>0$，取 $\\delta=\\dfrac{\\varepsilon}{2}$。', '当 $0<|x-1|<\\delta$ 时，$|(2x+3)-5|=2|x-1|<2\\delta=\\varepsilon$。', '由定义，$\\lim\\limits_{x\\to1}(2x+3)=5$。'],
    answerLabel: '证明',
  },
  {
    id: 'xp-dut-1-4-4', sectionId: 'dut-1-4', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '设 $f(x)$ 在 $x<0$ 时等于 $x+1$、在 $x\\ge0$ 时等于 $x^{2}$，则 $\\displaystyle\\lim_{x\\to0}f(x)$',
    options: ['等于 $1$', '等于 $0$', '不存在', '等于 $2$'], correct: 'C',
    hint: ['分别求左极限 $\\lim\\limits_{x\\to0^{-}}(x+1)$ 与右极限 $\\lim\\limits_{x\\to0^{+}}x^{2}$。', '比较两者是否相等。'],
    answer: ['左极限 $=0+1=1$，右极限 $=0^{2}=0$，左右极限不相等，故 $\\lim\\limits_{x\\to0}f(x)$ 不存在。选 C。'],
  },

  // dut-1-5 无穷小量与无穷大量
  {
    id: 'xp-dut-1-5-1', sectionId: 'dut-1-5', type: 'choice', source: TJ, difficulty: 'basic',
    stem: '当 $x\\to0$ 时，下列与 $x$ 等价的无穷小是',
    options: ['$\\sin 2x$', '$\\tan x$', '$x^{2}$', '$\\sqrt{x}$'], correct: 'B',
    hint: ['回忆等价无穷小 $\\tan x\\sim x$（$x\\to0$）。', '$\\sin 2x\\sim 2x$，与 $x$ 同阶但不等价。'],
    answer: ['$\\lim\\limits_{x\\to0}\\dfrac{\\tan x}{x}=1$，故 $\\tan x\\sim x$；而 $\\sin2x\\sim2x$、$x^{2}$ 为高阶、$\\sqrt{x}$ 为低阶，均不等价。选 B。'],
  },
  {
    id: 'xp-dut-1-5-2', sectionId: 'dut-1-5', type: 'blank', source: STEWART, difficulty: 'basic',
    stem: '$\\displaystyle\\lim_{x\\to0}\\dfrac{\\sin 3x}{x}=$',
    correct: '3', answerLatex: '3',
    hint: ['用第一个重要极限 $\\lim\\limits_{u\\to0}\\dfrac{\\sin u}{u}=1$。', '分子分母同配因子 $3$。'],
    answer: ['$\\dfrac{\\sin3x}{x}=3\\cdot\\dfrac{\\sin3x}{3x}\\to3\\times1=3$。故极限为 $3$。'],
  },
  {
    id: 'xp-dut-1-5-3', sectionId: 'dut-1-5', type: 'judge', source: ECNU,
    stem: '判断：无穷大量一定是无界变量。',
    options: ['正确', '错误'],
    hint: ['无穷大的定义：任给 $M>0$，总存在时刻，使此后恒有 $|f|>M$。', '这蕴含无界；但反之不真。'],
    answer: ['无穷大量必为无界变量，故命题正确；但无界变量未必是无穷大量，例如 $f(x)=x\\sin x$ 当 $x\\to\\infty$ 时无界却不是无穷大。判断为「正确」。'],
  },

  // dut-1-6 函数的连续性
  {
    id: 'xp-dut-1-6-1', sectionId: 'dut-1-6', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '函数 $f(x)=\\dfrac{x^{2}-1}{x^{2}-3x+2}$ 的间断点为',
    options: ['$x=1$ 与 $x=2$', '仅 $x=1$', '仅 $x=2$', '无间断点'], correct: 'A',
    hint: ['分母因式分解 $x^{2}-3x+2=(x-1)(x-2)$。', '分母为零的点即间断点。'],
    answer: ['分母 $(x-1)(x-2)=0$ 得 $x=1$ 与 $x=2$，两点均为间断点（$x=1$ 可去，$x=2$ 无穷）。选 A。'],
  },
  {
    id: 'xp-dut-1-6-2', sectionId: 'dut-1-6', type: 'blank', source: THOMAS, difficulty: 'basic',
    stem: '设 $f(x)$ 在 $x\\ne0$ 时等于 $\\dfrac{\\sin x}{x}$、在 $x=0$ 时等于 $a$。若 $f$ 在 $x=0$ 连续，则 $a=$',
    correct: '1', answerLatex: '1',
    hint: ['连续要求 $f(0)=\\lim\\limits_{x\\to0}f(x)$。', '用重要极限 $\\lim\\limits_{x\\to0}\\dfrac{\\sin x}{x}=1$。'],
    answer: ['连续需 $a=\\lim\\limits_{x\\to0}\\dfrac{\\sin x}{x}=1$，故 $a=1$。'],
  },
  {
    id: 'xp-dut-1-6-3', sectionId: 'dut-1-6', type: 'proof', source: PK,
    stem: '证明：方程 $x^{3}-3x+1=0$ 在区间 $(0,1)$ 内至少有一个实根。',
    hint: ['令 $f(x)=x^{3}-3x+1$，它在 $[0,1]$ 上连续。', '计算 $f(0)$ 与 $f(1)$ 的符号，套用零点定理。'],
    answer: ['$f(0)=1>0$，$f(1)=1-3+1=-1<0$，且 $f$ 在 $[0,1]$ 连续，$f(0)\\cdot f(1)<0$。', '由零点定理，存在 $\\xi\\in(0,1)$ 使 $f(\\xi)=0$，即原方程在 $(0,1)$ 内至少有一实根。'],
    answerLabel: '证明',
  },

  // ===== 同济 tongji · 第1章 =====
  // tj-1-1 映射与函数
  {
    id: 'xp-tj-1-1-1', sectionId: 'tj-1-1', type: 'choice', source: TJ, difficulty: 'basic',
    stem: '函数 $f(x)=\\ln(x-1)$ 的定义域为',
    options: ['$(1,+\\infty)$', '$[1,+\\infty)$', '$(0,+\\infty)$', '$(2,+\\infty)$'], correct: 'A',
    hint: ['对数要求真数严格大于零。', '即 $x-1>0$。'],
    answer: ['由 $x-1>0$ 得 $x>1$，定义域为 $(1,+\\infty)$。选 A。'],
  },
  {
    id: 'xp-tj-1-1-2', sectionId: 'tj-1-1', type: 'judge', source: DUT,
    stem: '判断：$y=\\arctan x$ 是有界函数。',
    options: ['正确', '错误'],
    hint: ['回忆 $\\arctan x$ 的值域。'],
    answer: ['$\\arctan x\\in\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)$，存在界 $\\dfrac{\\pi}{2}$，故为有界函数。判断为「正确」。'],
  },
  {
    id: 'xp-tj-1-1-3', sectionId: 'tj-1-1', type: 'solution', source: STEWART,
    stem: '已知 $f(x)=\\dfrac{x}{x+1}$，求 $f(f(x))$ 并化简。',
    hint: ['把 $f(x)$ 整体代入自身的自变量位置。', '对复合分式通分化简。'],
    answer: ['把 $f(x)$ 整体代入自变量位置：$f(f(x))=\\dfrac{f(x)}{f(x)+1}=\\dfrac{\\frac{x}{x+1}}{\\frac{x}{x+1}+1}$。', '分母通分：$\\dfrac{x}{x+1}+1=\\dfrac{x+(x+1)}{x+1}=\\dfrac{2x+1}{x+1}$。', '于是 $f(f(x))=\\dfrac{x}{x+1}\\cdot\\dfrac{x+1}{2x+1}=\\dfrac{x}{2x+1}$，定义域要求 $x\\ne-1$ 且 $x\\ne-\\dfrac{1}{2}$。'],
    answerLabel: '详解',
  },

  // tj-1-2 数列的极限
  {
    id: 'xp-tj-1-2-1', sectionId: 'tj-1-2', type: 'blank', source: TJ, difficulty: 'basic',
    stem: '$\\displaystyle\\lim_{n\\to\\infty}\\left(1+\\dfrac{1}{n}\\right)^{n}=$',
    correct: 'e', answerLatex: 'e',
    hint: ['这是第二个重要极限的标准形式。'],
    answer: ['由第二个重要极限，$\\lim\\limits_{n\\to\\infty}\\left(1+\\dfrac{1}{n}\\right)^{n}=e$。'],
  },
  {
    id: 'xp-tj-1-2-2', sectionId: 'tj-1-2', type: 'choice', source: THOMAS, difficulty: 'intermediate',
    stem: '$\\displaystyle\\lim_{n\\to\\infty}\\dfrac{n^{2}}{2^{n}}=$',
    options: ['$0$', '$1$', '$+\\infty$', '不存在'], correct: 'A',
    hint: ['指数增长远快于多项式增长。', '可用比值法或洛必达法则佐证。'],
    answer: ['指数 $2^{n}$ 的增长远快于 $n^{2}$，故 $\\dfrac{n^{2}}{2^{n}}\\to0$。选 A。'],
  },
  {
    id: 'xp-tj-1-2-3', sectionId: 'tj-1-2', type: 'judge', source: ECNU,
    stem: '判断：收敛数列必定有界。',
    options: ['正确', '错误'],
    hint: ['回忆收敛数列的有界性定理。', '有界只是收敛的必要条件。'],
    answer: ['收敛数列必有界（有界是收敛的必要条件），故判断为「正确」；但有界数列未必收敛，如 $\\{(-1)^{n}\\}$。'],
  },

  // tj-1-3 函数的极限
  {
    id: 'xp-tj-1-3-1', sectionId: 'tj-1-3', type: 'blank', source: TJ, difficulty: 'basic',
    stem: '$\\displaystyle\\lim_{x\\to0}\\dfrac{\\sin 5x}{\\sin 2x}=$',
    correct: '5/2', answerLatex: '\\dfrac{5}{2}', accept: ['2.5'],
    hint: ['分子分母各自除以 $x$。', '用等价无穷小 $\\sin kx\\sim kx$。'],
    answer: ['$\\dfrac{\\sin5x}{\\sin2x}=\\dfrac{5x}{2x}\\cdot\\dfrac{\\sin5x/(5x)}{\\sin2x/(2x)}\\to\\dfrac{5}{2}\\times1=\\dfrac{5}{2}$。'],
  },
  {
    id: 'xp-tj-1-3-2', sectionId: 'tj-1-3', type: 'choice', source: STEWART, difficulty: 'basic',
    stem: '$\\displaystyle\\lim_{x\\to\\infty}\\dfrac{x^{2}-1}{2x^{2}+3}=$',
    options: ['$\\dfrac{1}{2}$', '$1$', '$2$', '$0$'], correct: 'A',
    hint: ['分子分母同除以 $x^{2}$。'],
    answer: ['同除 $x^{2}$：$\\dfrac{1-1/x^{2}}{2+3/x^{2}}\\to\\dfrac{1}{2}$。选 A。'],
  },
  {
    id: 'xp-tj-1-3-3', sectionId: 'tj-1-3', type: 'proof', source: PK,
    stem: '用 $\\varepsilon\\text{-}\\delta$ 定义证明：$\\displaystyle\\lim_{x\\to2}x^{2}=4$。',
    hint: ['因式分解 $|x^{2}-4|=|x-2|\\,|x+2|$。', '先限制 $|x-2|<1$ 使 $|x+2|<5$，再取 $\\delta=\\min\\left(1,\\dfrac{\\varepsilon}{5}\\right)$。'],
    answer: ['任给 $\\varepsilon>0$，先限定 $|x-2|<1$，则 $1<x<3$，$|x+2|<5$。', '取 $\\delta=\\min\\left(1,\\dfrac{\\varepsilon}{5}\\right)$，当 $0<|x-2|<\\delta$ 时，$|x^{2}-4|=|x-2||x+2|<5\\delta\\le\\varepsilon$。', '由定义，$\\lim\\limits_{x\\to2}x^{2}=4$。'],
    answerLabel: '证明',
  },

  // tj-1-4 无穷小与无穷大
  {
    id: 'xp-tj-1-4-1', sectionId: 'tj-1-4', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '当 $x\\to0$ 时，$1-\\cos x$ 是 $x$ 的',
    options: ['等价无穷小', '同阶非等价无穷小', '高阶无穷小', '低阶无穷小'], correct: 'C',
    hint: ['回忆 $1-\\cos x\\sim\\dfrac{x^{2}}{2}$。', '与 $x$ 比较阶数。'],
    answer: ['$\\lim\\limits_{x\\to0}\\dfrac{1-\\cos x}{x}=\\lim\\limits_{x\\to0}\\dfrac{x^{2}/2}{x}=\\lim\\limits_{x\\to0}\\dfrac{x}{2}=0$，故 $1-\\cos x$ 是 $x$ 的高阶无穷小。选 C。'],
  },
  {
    id: 'xp-tj-1-4-2', sectionId: 'tj-1-4', type: 'choice', source: THOMAS, difficulty: 'basic',
    stem: '$\\displaystyle\\lim_{x\\to0^{+}}\\dfrac{1}{x}=$',
    options: ['$+\\infty$', '$-\\infty$', '$0$', '$1$'], correct: 'A',
    hint: ['考虑 $x$ 从正的一侧趋于 $0$ 时 $\\dfrac{1}{x}$ 的变化。'],
    answer: ['当 $x\\to0^{+}$ 时，$\\dfrac{1}{x}$ 无限增大，故极限为 $+\\infty$。选 A。'],
  },
  {
    id: 'xp-tj-1-4-3', sectionId: 'tj-1-4', type: 'judge', source: ECNU,
    stem: '判断：无穷小量与无穷大量的乘积一定是无穷大量。',
    options: ['正确', '错误'],
    hint: ['尝试构造反例。', '考虑 $x\\to\\infty$ 时 $\\dfrac{1}{x}$ 与 $x$ 的乘积。'],
    answer: ['反例：$x\\to\\infty$ 时 $\\dfrac{1}{x}$ 为无穷小、$x$ 为无穷大，但乘积 $\\dfrac{1}{x}\\cdot x=1$ 并非无穷大。故判断为「错误」。'],
  },

  // tj-1-5 极限运算法则
  {
    id: 'xp-tj-1-5-1', sectionId: 'tj-1-5', type: 'blank', source: TJ, difficulty: 'basic',
    stem: '$\\displaystyle\\lim_{x\\to1}\\dfrac{x^{2}-1}{x-1}=$',
    correct: '2', answerLatex: '2',
    hint: ['分子因式分解后约去 $x-1$。'],
    answer: ['$\\dfrac{x^{2}-1}{x-1}=x+1$（$x\\ne1$），故极限 $=1+1=2$。'],
  },
  {
    id: 'xp-tj-1-5-2', sectionId: 'tj-1-5', type: 'choice', source: DUT, difficulty: 'advanced',
    stem: '$\\displaystyle\\lim_{x\\to0}\\dfrac{\\tan x-\\sin x}{x^{3}}=$',
    options: ['$\\dfrac{1}{2}$', '$1$', '$0$', '$2$'], correct: 'A',
    hint: ['提取公因式：$\\tan x-\\sin x=\\sin x(\\sec x-1)=\\dfrac{\\sin x(1-\\cos x)}{\\cos x}$。', '再用等价无穷小替换。'],
    answer: ['$\\tan x-\\sin x=\\dfrac{\\sin x(1-\\cos x)}{\\cos x}\\sim\\dfrac{x\\cdot x^{2}/2}{1}=\\dfrac{x^{3}}{2}$，故极限 $=\\dfrac{1}{2}$。选 A。'],
  },
  {
    id: 'xp-tj-1-5-3', sectionId: 'tj-1-5', type: 'solution', source: PK,
    stem: '求 $\\displaystyle\\lim_{n\\to\\infty}\\left(\\dfrac{1}{1\\cdot2}+\\dfrac{1}{2\\cdot3}+\\cdots+\\dfrac{1}{n(n+1)}\\right)$。',
    hint: ['裂项：$\\dfrac{1}{k(k+1)}=\\dfrac{1}{k}-\\dfrac{1}{k+1}$。', '求和后相消，再取极限。'],
    answer: ['裂项相消得和 $=\\left(1-\\dfrac{1}{2}\\right)+\\left(\\dfrac{1}{2}-\\dfrac{1}{3}\\right)+\\cdots+\\left(\\dfrac{1}{n}-\\dfrac{1}{n+1}\\right)=1-\\dfrac{1}{n+1}=\\dfrac{n}{n+1}$。', '故极限 $=\\lim\\limits_{n\\to\\infty}\\dfrac{n}{n+1}=1$。'],
    answerLabel: '详解',
  },

  // tj-1-6 极限存在准则·两个重要极限
  {
    id: 'xp-tj-1-6-1', sectionId: 'tj-1-6', type: 'blank', source: TJ, difficulty: 'basic',
    stem: '$\\displaystyle\\lim_{x\\to0}\\dfrac{\\sin 2x}{x}=$',
    correct: '2', answerLatex: '2',
    hint: ['用第一个重要极限 $\\lim\\limits_{u\\to0}\\dfrac{\\sin u}{u}=1$。', '分子分母同配因子 $2$。'],
    answer: ['$\\dfrac{\\sin2x}{x}=2\\cdot\\dfrac{\\sin2x}{2x}\\to2\\times1=2$。故极限为 $2$。'],
  },
  {
    id: 'xp-tj-1-6-2', sectionId: 'tj-1-6', type: 'choice', source: STEWART, difficulty: 'intermediate',
    stem: '$\\displaystyle\\lim_{x\\to\\infty}\\left(1+\\dfrac{2}{x}\\right)^{x}=$',
    options: ['$e$', '$e^{2}$', '$1$', '$2e$'], correct: 'B',
    hint: ['凑成 $\\left(1+u\\right)^{1/u}$ 的标准形式，其中 $u=\\dfrac{2}{x}$。'],
    answer: ['$\\left(1+\\dfrac{2}{x}\\right)^{x}=\\left[\\left(1+\\dfrac{2}{x}\\right)^{x/2}\\right]^{2}\\to e^{2}$。选 B。'],
  },
  {
    id: 'xp-tj-1-6-3', sectionId: 'tj-1-6', type: 'solution', source: ECNU,
    stem: '用夹逼准则求 $\\displaystyle\\lim_{n\\to\\infty}\\left(\\dfrac{1}{\\sqrt{n^{2}+1}}+\\dfrac{1}{\\sqrt{n^{2}+2}}+\\cdots+\\dfrac{1}{\\sqrt{n^{2}+n}}\\right)$。',
    hint: ['每一项介于 $\\dfrac{1}{\\sqrt{n^{2}+n}}$ 与 $\\dfrac{1}{\\sqrt{n^{2}+1}}$ 之间。', '对 $n$ 项求和后用夹逼准则。'],
    answer: ['记和为 $S_{n}$，则 $\\dfrac{n}{\\sqrt{n^{2}+n}}\\le S_{n}\\le\\dfrac{n}{\\sqrt{n^{2}+1}}$。', '两端 $\\dfrac{n}{\\sqrt{n^{2}+k}}=\\dfrac{1}{\\sqrt{1+k/n^{2}}}\\to1$（$k=1$ 或 $n$）。', '由夹逼准则，$S_{n}\\to1$，故极限为 $1$。'],
    answerLabel: '详解',
  },

  // tj-1-7 无穷小的比较
  {
    id: 'xp-tj-1-7-1', sectionId: 'tj-1-7', type: 'choice', source: TJ, difficulty: 'basic',
    stem: '当 $x\\to0$ 时，$e^{x}-1$ 是 $x$ 的',
    options: ['等价无穷小', '高阶无穷小', '低阶无穷小', '同阶非等价无穷小'], correct: 'A',
    hint: ['回忆等价无穷小 $e^{x}-1\\sim x$。'],
    answer: ['$\\lim\\limits_{x\\to0}\\dfrac{e^{x}-1}{x}=1$，故 $e^{x}-1$ 与 $x$ 等价。选 A。'],
  },
  {
    id: 'xp-tj-1-7-2', sectionId: 'tj-1-7', type: 'blank', source: THOMAS, difficulty: 'basic',
    stem: '当 $x\\to0$ 时，$(1+x)^{1/2}-1$ 等价于 $kx$，则常数 $k=$',
    correct: '1/2', answerLatex: '\\dfrac{1}{2}', accept: ['0.5'],
    hint: ['用等价公式 $(1+x)^{\\alpha}-1\\sim\\alpha x$。', '此处 $\\alpha=\\dfrac{1}{2}$。'],
    answer: ['由 $(1+x)^{\\alpha}-1\\sim\\alpha x$，取 $\\alpha=\\dfrac{1}{2}$ 得 $(1+x)^{1/2}-1\\sim\\dfrac{x}{2}$，故 $k=\\dfrac{1}{2}$。'],
  },
  {
    id: 'xp-tj-1-7-3', sectionId: 'tj-1-7', type: 'judge', source: PK,
    stem: '判断：若同一过程中 $\\alpha\\sim\\alpha^{\\prime}$、$\\beta\\sim\\beta^{\\prime}$，则必有 $\\alpha+\\beta\\sim\\alpha^{\\prime}+\\beta^{\\prime}$。',
    options: ['正确', '错误'],
    hint: ['等价无穷小代换对加减法一般不成立。', '取 $x\\to0$，$\\alpha=\\sin x,\\beta=-x$ 试试。'],
    answer: ['反例：$x\\to0$ 时取 $\\alpha=\\sin x\\sim x=\\alpha^{\\prime}$，$\\beta=-x\\sim-x=\\beta^{\\prime}$，则 $\\alpha+\\beta=\\sin x-x\\sim-\\dfrac{x^{3}}{6}$，而 $\\alpha^{\\prime}+\\beta^{\\prime}=0$，两者不等价。故判断为「错误」。'],
  },

  // tj-1-8 函数的连续性与间断点
  {
    id: 'xp-tj-1-8-1', sectionId: 'tj-1-8', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '函数 $f(x)=\\dfrac{|x|}{x}$ 在 $x=0$ 处的间断点类型为',
    options: ['可去间断点', '跳跃间断点', '无穷间断点', '振荡间断点'], correct: 'B',
    hint: ['分别求 $x>0$ 与 $x<0$ 时的左右极限。'],
    answer: ['$\\lim\\limits_{x\\to0^{+}}\\dfrac{|x|}{x}=1$，$\\lim\\limits_{x\\to0^{-}}\\dfrac{|x|}{x}=-1$，左右极限都存在但不相等，故为跳跃间断点。选 B。'],
  },
  {
    id: 'xp-tj-1-8-2', sectionId: 'tj-1-8', type: 'blank', source: DUT, difficulty: 'intermediate',
    stem: '设 $f(x)=\\dfrac{\\sin(x^{2}-1)}{x-1}$（$x\\ne1$）。补充定义 $f(1)=$______ 可使 $f$ 在 $x=1$ 处连续。',
    correct: '2', answerLatex: '2',
    hint: ['令 $u=x^{2}-1=(x-1)(x+1)$。', '用 $\\lim\\limits_{u\\to0}\\dfrac{\\sin u}{u}=1$。'],
    answer: ['$\\dfrac{\\sin(x^{2}-1)}{x-1}=(x+1)\\cdot\\dfrac{\\sin\\big((x-1)(x+1)\\big)}{(x-1)(x+1)}\\to2\\times1=2$，故取 $f(1)=2$。'],
  },
  {
    id: 'xp-tj-1-8-3', sectionId: 'tj-1-8', type: 'judge', source: ECNU,
    stem: '判断：一切初等函数在其定义区间内都是连续的。',
    options: ['正确', '错误'],
    hint: ['回忆初等函数连续性的基本结论。'],
    answer: ['由初等函数的连续性定理，一切初等函数在其定义区间内都连续，故判断为「正确」。'],
  },

  // tj-1-9 连续函数的运算与初等函数的连续性
  {
    id: 'xp-tj-1-9-1', sectionId: 'tj-1-9', type: 'blank', source: TJ, difficulty: 'basic',
    stem: '$\\displaystyle\\lim_{x\\to0}\\ln(1+x)=$',
    correct: '0', answerLatex: '0',
    hint: ['$\\ln$ 在其定义域内连续，可直接代入。'],
    answer: ['因 $\\ln u$ 在 $u=1$ 连续，$\\lim\\limits_{x\\to0}\\ln(1+x)=\\ln1=0$。'],
  },
  {
    id: 'xp-tj-1-9-2', sectionId: 'tj-1-9', type: 'choice', source: THOMAS, difficulty: 'basic',
    stem: '$\\displaystyle\\lim_{x\\to0}\\dfrac{e^{x}-1}{x}=$',
    options: ['$1$', '$0$', '$e$', '不存在'], correct: 'A',
    hint: ['用等价无穷小 $e^{x}-1\\sim x$，或视作 $e^{x}$ 在 $x=0$ 处的导数。'],
    answer: ['该极限即 $e^{x}$ 在 $x=0$ 处的导数值 $e^{0}=1$。选 A。'],
  },
  {
    id: 'xp-tj-1-9-3', sectionId: 'tj-1-9', type: 'solution', source: STEWART,
    stem: '求 $\\displaystyle\\lim_{x\\to0}(1+x)^{1/x}$。',
    hint: ['取对数化为 $\\dfrac{\\ln(1+x)}{x}$。', '用等价无穷小 $\\ln(1+x)\\sim x$。'],
    answer: ['令 $y=(1+x)^{1/x}$，则 $\\ln y=\\dfrac{\\ln(1+x)}{x}\\to1$（$x\\to0$）。', '由指数函数连续，$y=e^{\\ln y}\\to e^{1}=e$。故极限为 $e$。'],
    answerLabel: '详解',
  },

  // tj-1-10 闭区间上连续函数的性质
  {
    id: 'xp-tj-1-10-1', sectionId: 'tj-1-10', type: 'judge', source: TJ,
    stem: '判断：闭区间上的连续函数必定取得最大值与最小值。',
    options: ['正确', '错误'],
    hint: ['回忆最值（有界性）定理的条件。'],
    answer: ['由最值定理，闭区间上的连续函数必在该区间上取得最大值与最小值，故判断为「正确」。'],
  },
  {
    id: 'xp-tj-1-10-2', sectionId: 'tj-1-10', type: 'proof', source: PK,
    stem: '证明：方程 $x=\\cos x$ 在区间 $\\left(0,\\dfrac{\\pi}{2}\\right)$ 内至少有一个实根。',
    hint: ['令 $g(x)=x-\\cos x$，它在 $\\left[0,\\dfrac{\\pi}{2}\\right]$ 上连续。', '计算 $g(0)$ 与 $g\\left(\\dfrac{\\pi}{2}\\right)$ 的符号。'],
    answer: ['令 $g(x)=x-\\cos x$，则 $g(0)=-1<0$，$g\\left(\\dfrac{\\pi}{2}\\right)=\\dfrac{\\pi}{2}>0$，且 $g$ 在 $\\left[0,\\dfrac{\\pi}{2}\\right]$ 连续。', '由零点定理，存在 $c\\in\\left(0,\\dfrac{\\pi}{2}\\right)$ 使 $g(c)=0$，即 $c=\\cos c$。'],
    answerLabel: '证明',
  },
  {
    id: 'xp-tj-1-10-3', sectionId: 'tj-1-10', type: 'choice', source: THOMAS, difficulty: 'basic',
    stem: '设 $f$ 在 $[a,b]$ 上连续，且 $f(a)<0<f(b)$。以下哪一项是零点定理关于方程 $f(x)=0$ 的直接结论',
    options: ['存在 $\\xi\\in(a,b)$ 使 $f(\\xi)=0$', '存在 $\\xi\\in(a,b)$ 使 $f(\\xi)>0$', '存在 $\\xi\\in(a,b)$ 使 $f(\\xi)<0$', '存在 $\\xi\\in(a,b)$ 使 $f^{\\prime}(\\xi)=0$'], correct: 'A',
    hint: ['这是介值定理的特例——零点定理。'],
    answer: ['由零点定理，连续函数 $f$ 在 $(a,b)$ 内必有一点 $\\xi$ 使 $f(\\xi)=0$。选 A。', '注意：B、C 所述的点也必然存在（如 $f(b)>0$ 由连续性在 $b$ 附近成立），但它们不是零点定理关于方程 $f(x)=0$ 的直接结论。'],
  },

  // ===== 北大 pku · 第1章 =====
  // pk-1-1 实数
  {
    id: 'xp-pk-1-1-1', sectionId: 'pk-1-1', type: 'judge', source: ECNU,
    stem: '判断：有理数集是完备的。',
    options: ['正确', '错误'],
    hint: ['完备性是哪一个数集的基本性质？', '有理数集中是否存在“空隙”？'],
    answer: ['有理数集不完备，例如 $\\{x\\in\\mathbb{Q}:x^{2}<2\\}$ 在 $\\mathbb{Q}$ 中无确界（对应 $\\sqrt{2}$ 的空隙）；完备性是实数集的基本性质。故判断为「错误」。'],
  },
  {
    id: 'xp-pk-1-1-2', sectionId: 'pk-1-1', type: 'solution', source: PK,
    stem: '用确界的定义证明：集合 $S=\\{x\\in\\mathbb{R}:x^{2}<2\\}$ 的上确界为 $\\sqrt{2}$。',
    hint: ['第一步证 $\\sqrt{2}$ 是上界：对任意 $x\\in S$ 比较 $x$ 与 $\\sqrt{2}$。', '第二步证最小性：对任意 $\\varepsilon>0$，找出 $x\\in S$ 使 $x>\\sqrt{2}-\\varepsilon$。'],
    answer: ['(1) 上界：若 $x\\in S$ 则 $x^{2}<2$，故 $x<\\sqrt{2}$，即 $\\sqrt{2}$ 是 $S$ 的一个上界。', '(2) 最小性：任给 $\\varepsilon>0$，取 $x=\\sqrt{2}-\\dfrac{\\varepsilon}{2}$（当 $\\varepsilon$ 较大时任取 $S$ 中元素即可），可验证 $x^{2}<2$ 即 $x\\in S$，且 $x>\\sqrt{2}-\\varepsilon$。', '综上，$\\sqrt{2}$ 是 $S$ 的最小上界，即 $\\sup S=\\sqrt{2}$。'],
    answerLabel: '详解',
  },
  {
    id: 'xp-pk-1-1-3', sectionId: 'pk-1-1', type: 'choice', source: ECNU, difficulty: 'intermediate',
    stem: '下列关于实数完备性的表述，正确的是',
    options: ['单调有界数列必收敛', '有界数列必收敛', '收敛数列必单调', '无界数列必发散到 $+\\infty$'], correct: 'A',
    hint: ['逐一判断各命题，回忆单调有界准则与反例。'],
    answer: ['A 为单调有界准则，正确；B 反例 $\\{(-1)^{n}\\}$ 有界但发散；C 收敛不必单调；D 无界未必趋于 $+\\infty$（如 $x\\sin x$）。故选 A。'],
  },

  // pk-1-2 变量与函数
  {
    id: 'xp-pk-1-2-1', sectionId: 'pk-1-2', type: 'choice', source: PK, difficulty: 'basic',
    stem: '函数 $y=\\dfrac{1}{1-x}$ 的定义域为',
    options: ['$(-\\infty,1)$', '$(1,+\\infty)$', '$(-\\infty,1)\\cup(1,+\\infty)$', '$(0,1)$'], correct: 'C',
    hint: ['分母不能为零。', '解 $1-x\\ne0$。'],
    answer: ['由 $1-x\\ne0$ 得 $x\\ne1$，定义域为 $(-\\infty,1)\\cup(1,+\\infty)$。选 C。'],
  },
  {
    id: 'xp-pk-1-2-2', sectionId: 'pk-1-2', type: 'judge', source: TJ,
    stem: '判断：两个奇函数的乘积是偶函数。',
    options: ['正确', '错误'],
    hint: ['设 $f,g$ 均为奇函数，考察 $(fg)(-x)$。'],
    answer: ['$(fg)(-x)=f(-x)g(-x)=(-f(x))(-g(x))=f(x)g(x)=(fg)(x)$，满足偶函数定义。故判断为「正确」。'],
  },
  {
    id: 'xp-pk-1-2-3', sectionId: 'pk-1-2', type: 'solution', source: STEWART,
    stem: '设 $f(x)=\\sqrt{x+1}$，求复合函数 $f\\circ f$ 的表达式及其定义域。',
    hint: ['写出 $f(f(x))=\\sqrt{\\sqrt{x+1}+1}$。', '内层要求 $x+1\\ge0$；外层根号内因内层非负而自动为正。'],
    answer: ['$f(f(x))=\\sqrt{\\sqrt{x+1}+1}$。', '需内层 $x+1\\ge0$，即 $x\\ge-1$；此时 $\\sqrt{x+1}\\ge0$，外层根号内 $\\ge1>0$ 恒成立。', '故定义域为 $[-1,+\\infty)$。'],
    answerLabel: '详解',
  },

  // pk-1-3 序列极限
  {
    id: 'xp-pk-1-3-1', sectionId: 'pk-1-3', type: 'blank', source: PK, difficulty: 'basic',
    stem: '$\\displaystyle\\lim_{n\\to\\infty}\\dfrac{2n+1}{3n-2}=$',
    correct: '2/3', answerLatex: '\\dfrac{2}{3}',
    hint: ['分子分母同除以 $n$。'],
    answer: ['同除 $n$：$\\dfrac{2+1/n}{3-2/n}\\to\\dfrac{2}{3}$。故极限为 $\\dfrac{2}{3}$。'],
  },
  {
    id: 'xp-pk-1-3-2', sectionId: 'pk-1-3', type: 'choice', source: ECNU, difficulty: 'basic',
    stem: '单调有界数列必定',
    options: ['收敛', '发散', '无界', '振荡'], correct: 'A',
    hint: ['回忆单调有界准则。'],
    answer: ['由单调有界准则，单调有界数列必收敛。选 A。'],
  },
  {
    id: 'xp-pk-1-3-3', sectionId: 'pk-1-3', type: 'proof', source: PK,
    stem: '设 $a_{1}=\\sqrt{2}$，$a_{n+1}=\\sqrt{2+a_{n}}$。证明数列 $\\{a_{n}\\}$ 收敛，并求其极限。',
    hint: ['用数学归纳法证 $\\{a_{n}\\}$ 单调递增且有上界 $2$。', '设极限为 $L$，对递推式两端取极限解方程 $L=\\sqrt{2+L}$。'],
    answer: ['归纳可证 $a_{n}<2$ 且 $a_{n+1}>a_{n}$（单调递增、有上界），由单调有界准则 $\\{a_{n}\\}$ 收敛。', '设 $\\lim a_{n}=L$，对 $a_{n+1}=\\sqrt{2+a_{n}}$ 取极限得 $L=\\sqrt{2+L}$，即 $L^{2}-L-2=0$，$(L-2)(L+1)=0$。', '因 $a_{n}>0$ 故 $L\\ge0$，取 $L=2$。即极限为 $2$。'],
    answerLabel: '证明',
  },

  // pk-1-4 函数的极限
  {
    id: 'xp-pk-1-4-1', sectionId: 'pk-1-4', type: 'blank', source: PK, difficulty: 'basic',
    stem: '$\\displaystyle\\lim_{x\\to0}\\dfrac{1-\\cos x}{x^{2}}=$',
    correct: '1/2', answerLatex: '\\dfrac{1}{2}', accept: ['0.5'],
    hint: ['用等价无穷小 $1-\\cos x\\sim\\dfrac{x^{2}}{2}$。'],
    answer: ['$\\dfrac{1-\\cos x}{x^{2}}\\sim\\dfrac{x^{2}/2}{x^{2}}=\\dfrac{1}{2}$，故极限为 $\\dfrac{1}{2}$。'],
  },
  {
    id: 'xp-pk-1-4-2', sectionId: 'pk-1-4', type: 'choice', source: THOMAS, difficulty: 'intermediate',
    stem: '$\\displaystyle\\lim_{x\\to-\\infty}\\dfrac{3x+2}{\\sqrt{x^{2}+1}}=$',
    options: ['$3$', '$-3$', '$0$', '不存在'], correct: 'B',
    hint: ['注意 $x\\to-\\infty$ 时 $\\sqrt{x^{2}}=|x|=-x$。', '分子分母同除以 $|x|$。'],
    answer: ['$\\dfrac{3x+2}{\\sqrt{x^{2}+1}}=\\dfrac{3+2/x}{\\sqrt{1+1/x^{2}}}\\cdot\\dfrac{x}{|x|}$，当 $x<0$ 时 $\\dfrac{x}{|x|}=-1$，故极限 $=\\dfrac{3}{1}\\times(-1)=-3$。选 B。'],
  },
  {
    id: 'xp-pk-1-4-3', sectionId: 'pk-1-4', type: 'proof', source: ECNU,
    stem: '证明：$\\displaystyle\\lim_{x\\to0}x\\sin\\dfrac{1}{x}=0$。',
    hint: ['利用 $\\left|\\sin\\dfrac{1}{x}\\right|\\le1$。', '夹逼：$-|x|\\le x\\sin\\dfrac{1}{x}\\le|x|$。'],
    answer: ['由 $\\left|\\sin\\dfrac{1}{x}\\right|\\le1$ 得 $\\left|x\\sin\\dfrac{1}{x}\\right|\\le|x|$，即 $-|x|\\le x\\sin\\dfrac{1}{x}\\le|x|$。', '而 $\\lim\\limits_{x\\to0}(-|x|)=\\lim\\limits_{x\\to0}|x|=0$，由夹逼准则得 $\\lim\\limits_{x\\to0}x\\sin\\dfrac{1}{x}=0$。'],
    answerLabel: '证明',
  },

  // pk-1-5 连续函数
  {
    id: 'xp-pk-1-5-1', sectionId: 'pk-1-5', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '函数 $f(x)=\\dfrac{x^{2}-x}{x}$ 的间断点及其类型为',
    options: ['$x=0$，可去间断点', '$x=0$，跳跃间断点', '$x=1$，可去间断点', '$x=0$，无穷间断点'], correct: 'A',
    hint: ['先约分：$f(x)=x-1$（$x\\ne0$）。', '考察 $\\lim\\limits_{x\\to0}f(x)$ 是否存在、$f(0)$ 是否有定义。'],
    answer: ['$f(x)=\\dfrac{x(x-1)}{x}=x-1$（$x\\ne0$），$\\lim\\limits_{x\\to0}f(x)=-1$ 存在，但 $f(0)$ 无定义，故 $x=0$ 为可去间断点（$x=1$ 处 $f(1)=0$ 连续）。选 A。'],
  },
  {
    id: 'xp-pk-1-5-2', sectionId: 'pk-1-5', type: 'blank', source: TJ, difficulty: 'basic',
    stem: '设 $f(x)$ 在 $x\\le0$ 时等于 $x+a$、在 $x>0$ 时等于 $e^{x}$。若 $f$ 在 $x=0$ 处连续，则 $a=$',
    correct: '1', answerLatex: '1',
    hint: ['左极限与 $f(0)$ 都等于 $a$，右极限为 $e^{0}$。', '连续要求三者相等。'],
    answer: ['左极限 $=\\lim\\limits_{x\\to0^{-}}(x+a)=a=f(0)$，右极限 $=\\lim\\limits_{x\\to0^{+}}e^{x}=1$。连续需 $a=1$，故 $a=1$。'],
  },
  {
    id: 'xp-pk-1-5-3', sectionId: 'pk-1-5', type: 'judge', source: ECNU,
    stem: '判断：若 $f$ 在 $x_{0}$ 处连续，则 $|f|$ 在 $x_{0}$ 处也连续。',
    options: ['正确', '错误'],
    hint: ['用不等式 $\\big||f(x)|-|f(x_{0})|\\big|\\le|f(x)-f(x_{0})|$。'],
    answer: ['由 $\\big||f(x)|-|f(x_{0})|\\big|\\le|f(x)-f(x_{0})|$，当 $x\\to x_{0}$ 时右端 $\\to0$，故 $|f(x)|\\to|f(x_{0})|$，即 $|f|$ 在 $x_{0}$ 连续。判断为「正确」。'],
  },

  // pk-1-6 闭区间上连续函数的性质
  {
    id: 'xp-pk-1-6-1', sectionId: 'pk-1-6', type: 'judge', source: PK,
    stem: '判断：闭区间上的连续函数一定取得介于其最小值与最大值之间的每一个值。',
    options: ['正确', '错误'],
    hint: ['结合最值定理与介值定理。'],
    answer: ['由最值定理，$f$ 在 $[a,b]$ 取得最小值 $m$ 与最大值 $M$；再由介值定理，$f$ 取得 $[m,M]$ 中的每一个值。故判断为「正确」。'],
  },
  {
    id: 'xp-pk-1-6-2', sectionId: 'pk-1-6', type: 'proof', source: ECNU,
    stem: '设 $f$ 在 $[0,1]$ 上连续且 $f(0)=f(1)$。证明：存在 $c\\in\\left[0,\\dfrac{1}{2}\\right]$，使 $f(c)=f\\left(c+\\dfrac{1}{2}\\right)$。',
    hint: ['令 $g(x)=f(x)-f\\left(x+\\dfrac{1}{2}\\right)$，它在 $\\left[0,\\dfrac{1}{2}\\right]$ 上连续。', '比较 $g(0)$ 与 $g\\left(\\dfrac{1}{2}\\right)$ 的关系。'],
    answer: ['令 $g(x)=f(x)-f\\left(x+\\dfrac{1}{2}\\right)$，则 $g(0)=f(0)-f\\left(\\dfrac{1}{2}\\right)$，$g\\left(\\dfrac{1}{2}\\right)=f\\left(\\dfrac{1}{2}\\right)-f(1)=f\\left(\\dfrac{1}{2}\\right)-f(0)=-g(0)$。', '若 $g(0)=0$，取 $c=0$ 即满足；否则 $g(0)$ 与 $g\\left(\\dfrac{1}{2}\\right)$ 异号，由零点定理存在 $c\\in\\left(0,\\dfrac{1}{2}\\right)$ 使 $g(c)=0$。', '即存在 $c\\in\\left[0,\\dfrac{1}{2}\\right]$ 使 $f(c)=f\\left(c+\\dfrac{1}{2}\\right)$。'],
    answerLabel: '证明',
  },
  {
    id: 'xp-pk-1-6-3', sectionId: 'pk-1-6', type: 'choice', source: STEWART, difficulty: 'basic',
    stem: '设 $f$ 在 $[a,b]$ 上连续，且 $f(a)=2$、$f(b)=5$。则 $f$ 在 $(a,b)$ 内',
    options: ['必取到值 $3$', '只取到 $2$ 和 $5$', '必取到大于 $5$ 的值', '必取到小于 $2$ 的值'], correct: 'A',
    hint: ['用介值定理：连续函数取到端点值之间的一切值。'],
    answer: ['由介值定理，$f$ 在 $(a,b)$ 内取到 $2$ 与 $5$ 之间的每一个值，特别地必存在点使 $f=3$。选 A。'],
  },

  // ===== 大工 dlut · 第6章 向量代数与空间解析几何（小节 ID 仍为 dut-7-*）=====
  // dut-7-1 空间直角坐标系
  {
    id: 'xp-dut-7-1-1', sectionId: 'dut-7-1', type: 'choice', source: TJ, difficulty: 'basic',
    stem: '点 $M(1,-2,3)$ 到原点的距离为',
    options: ['$\\sqrt{14}$', '$\\sqrt{13}$', '$4$', '$\\sqrt{15}$'], correct: 'A',
    hint: ['空间两点距离公式 $d=\\sqrt{(x_2-x_1)^{2}+(y_2-y_1)^{2}+(z_2-z_1)^{2}}$。', '原点坐标为 $(0,0,0)$。'],
    answer: ['$d=\\sqrt{1^{2}+(-2)^{2}+3^{2}}=\\sqrt{1+4+9}=\\sqrt{14}$。选 A。'],
  },
  {
    id: 'xp-dut-7-1-2', sectionId: 'dut-7-1', type: 'choice', source: STEWART, difficulty: 'basic',
    stem: '点 $(2,-1,3)$ 关于 $xOy$ 面的对称点是',
    options: ['$(2,-1,-3)$', '$(2,1,3)$', '$(-2,-1,3)$', '$(-2,1,-3)$'], correct: 'A',
    hint: ['关于 $xOy$ 面对称时，$x$、$y$ 坐标不变。', '竖坐标 $z$ 变号。'],
    answer: ['关于 $xOy$ 面的对称点仅竖坐标变号：$(2,-1,-3)$。选 A。'],
  },
  {
    id: 'xp-dut-7-1-3', sectionId: 'dut-7-1', type: 'blank', source: PK, difficulty: 'basic',
    stem: '两点 $A(1,2,3)$ 与 $B(4,2,7)$ 之间的距离为',
    correct: '5', answerLatex: '5',
    hint: ['代入空间两点距离公式。'],
    answer: ['$d=\\sqrt{(4-1)^{2}+(2-2)^{2}+(7-3)^{2}}=\\sqrt{9+0+16}=5$。故距离为 $5$。'],
  },

  // dut-7-2 向量的概念
  {
    id: 'xp-dut-7-2-1', sectionId: 'dut-7-1', type: 'judge', source: ECNU,
    stem: '判断：模为 $1$ 的向量称为单位向量。',
    options: ['正确', '错误'],
    hint: ['回忆单位向量的定义。'],
    answer: ['由定义，模（长度）为 $1$ 的向量称为单位向量。判断为「正确」。'],
  },
  {
    id: 'xp-dut-7-2-2', sectionId: 'dut-7-1', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '与向量 $\\boldsymbol{a}=(3,0,-4)$ 同方向的单位向量是',
    options: ['$\\left(\\dfrac{3}{5},0,-\\dfrac{4}{5}\\right)$', '$(3,0,-4)$', '$\\left(-\\dfrac{3}{5},0,\\dfrac{4}{5}\\right)$', '$\\left(\\dfrac{3}{5},0,\\dfrac{4}{5}\\right)$'], correct: 'A',
    hint: ['先求模 $|\\boldsymbol{a}|$。', '单位向量 $\\boldsymbol{e}_{\\boldsymbol{a}}=\\dfrac{\\boldsymbol{a}}{|\\boldsymbol{a}|}$。'],
    answer: ['$|\\boldsymbol{a}|=\\sqrt{3^{2}+0^{2}+(-4)^{2}}=5$，故 $\\boldsymbol{e}_{\\boldsymbol{a}}=\\dfrac{(3,0,-4)}{5}=\\left(\\dfrac{3}{5},0,-\\dfrac{4}{5}\\right)$。选 A。'],
  },
  {
    id: 'xp-dut-7-2-3', sectionId: 'dut-7-1', type: 'blank', source: TJ, difficulty: 'basic',
    stem: '向量 $(1,2,2)$ 的模为',
    correct: '3', answerLatex: '3',
    hint: ['$|\\boldsymbol{a}|=\\sqrt{x^{2}+y^{2}+z^{2}}$。'],
    answer: ['$\\sqrt{1^{2}+2^{2}+2^{2}}=\\sqrt{9}=3$。故模为 $3$。'],
  },

  // dut-7-3 向量的线性运算
  {
    id: 'xp-dut-7-3-1', sectionId: 'dut-7-1', type: 'choice', source: STEWART, difficulty: 'intermediate',
    stem: '设 $\\boldsymbol{a}=(1,-1,2)$，$\\boldsymbol{b}=(2,1,-1)$，则 $\\boldsymbol{a}+2\\boldsymbol{b}=$',
    options: ['$(5,1,0)$', '$(5,1,-2)$', '$(3,0,1)$', '$(5,-1,0)$'], correct: 'A',
    hint: ['按坐标分别相加。', '$2\\boldsymbol{b}=(4,2,-2)$。'],
    answer: ['$\\boldsymbol{a}+2\\boldsymbol{b}=(1+4,\\,-1+2,\\,2-2)=(5,1,0)$。选 A。'],
  },
  {
    id: 'xp-dut-7-3-2', sectionId: 'dut-7-1', type: 'judge', source: PK,
    stem: '判断：数乘对向量加法满足分配律 $\\lambda(\\boldsymbol{a}+\\boldsymbol{b})=\\lambda\\boldsymbol{a}+\\lambda\\boldsymbol{b}$。',
    options: ['正确', '错误'],
    hint: ['回忆向量线性运算的运算律。'],
    answer: ['向量与数的乘法对向量加法满足分配律，这是向量线性运算的基本性质。判断为「正确」。'],
  },
  {
    id: 'xp-dut-7-3-3', sectionId: 'dut-7-1', type: 'blank', source: THOMAS, difficulty: 'basic',
    stem: '设 $\\boldsymbol{a}=(1,-2,3)$，$\\boldsymbol{b}=(0,1,-1)$，则 $\\boldsymbol{a}+3\\boldsymbol{b}$ 的第二个坐标为',
    correct: '1', answerLatex: '1',
    hint: ['$3\\boldsymbol{b}=(0,3,-3)$。', '第二个坐标即 $y$ 分量。'],
    answer: ['$\\boldsymbol{a}+3\\boldsymbol{b}=(1+0,\\,-2+3,\\,3-3)=(1,1,0)$，第二个坐标为 $1$。'],
  },

  // dut-7-4 向量的表示及线性运算（坐标表示）
  {
    id: 'xp-dut-7-4-1', sectionId: 'dut-7-1', type: 'choice', source: TJ, difficulty: 'basic',
    stem: '已知 $A(1,2,3)$、$B(3,2,1)$，则 $\\overrightarrow{AB}=$',
    options: ['$(2,0,-2)$', '$(-2,0,2)$', '$(2,0,2)$', '$(4,4,4)$'], correct: 'A',
    hint: ['$\\overrightarrow{AB}=$ 终点坐标 $-$ 起点坐标。'],
    answer: ['$\\overrightarrow{AB}=(3-1,\\,2-2,\\,1-3)=(2,0,-2)$。选 A。'],
  },
  {
    id: 'xp-dut-7-4-2', sectionId: 'dut-7-1', type: 'blank', source: DUT, difficulty: 'basic',
    stem: '设 $\\boldsymbol{a}=(2,1,0)$，$\\boldsymbol{b}=(1,1,1)$，则 $2\\boldsymbol{a}-\\boldsymbol{b}$ 的第三个坐标为',
    correct: '-1', answerLatex: '-1',
    hint: ['先算 $2\\boldsymbol{a}-\\boldsymbol{b}=(4,2,0)-(1,1,1)$。'],
    answer: ['$2\\boldsymbol{a}-\\boldsymbol{b}=(3,1,-1)$，第三个坐标（$z$ 分量）为 $-1$。'],
  },
  {
    id: 'xp-dut-7-4-3', sectionId: 'dut-7-1', type: 'judge', source: THOMAS,
    stem: '判断：两个非零向量平行的充要条件是它们的坐标对应成比例。',
    options: ['正确', '错误'],
    hint: ['回忆向量平行的坐标判定条件。'],
    answer: ['$\\boldsymbol{a}\\parallel\\boldsymbol{b}\\iff$ 存在 $\\lambda$ 使 $\\boldsymbol{b}=\\lambda\\boldsymbol{a}\\iff$ 坐标对应成比例。判断为「正确」。'],
  },

  // dut-7-5 向量的模、方向角和投影
  {
    id: 'xp-dut-7-5-1', sectionId: 'dut-7-1', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '向量 $\\boldsymbol{a}=(1,1,\\sqrt{2})$ 与 $z$ 轴正向的夹角 $\\gamma=$',
    options: ['$\\dfrac{\\pi}{4}$', '$\\dfrac{\\pi}{3}$', '$\\dfrac{\\pi}{6}$', '$\\dfrac{\\pi}{2}$'], correct: 'A',
    hint: ['$\\cos\\gamma=\\dfrac{a_z}{|\\boldsymbol{a}|}$。', '$|\\boldsymbol{a}|=\\sqrt{1+1+2}=2$。'],
    answer: ['$\\cos\\gamma=\\dfrac{\\sqrt{2}}{2}$，故 $\\gamma=\\dfrac{\\pi}{4}$。选 A。'],
  },
  {
    id: 'xp-dut-7-5-2', sectionId: 'dut-7-1', type: 'blank', source: ECNU, difficulty: 'intermediate',
    stem: '向量 $\\boldsymbol{a}=(1,2,2)$ 在向量 $\\boldsymbol{b}=(2,-1,2)$ 上的投影为',
    correct: '4/3', answerLatex: '\\dfrac{4}{3}', accept: ['\\frac{4}{3}'],
    hint: ['投影公式 $\\operatorname{Prj}_{\\boldsymbol{b}}\\boldsymbol{a}=\\dfrac{\\boldsymbol{a}\\cdot\\boldsymbol{b}}{|\\boldsymbol{b}|}$。', '$|\\boldsymbol{b}|=\\sqrt{4+1+4}=3$。'],
    answer: ['$\\boldsymbol{a}\\cdot\\boldsymbol{b}=1\\times2+2\\times(-1)+2\\times2=4$，$|\\boldsymbol{b}|=3$，故投影为 $\\dfrac{4}{3}$。'],
  },
  {
    id: 'xp-dut-7-5-3', sectionId: 'dut-7-1', type: 'judge', source: STEWART,
    stem: '判断：向量 $\\boldsymbol{a}$ 的方向余弦满足 $\\cos^{2}\\alpha+\\cos^{2}\\beta+\\cos^{2}\\gamma=1$。',
    options: ['正确', '错误'],
    hint: ['方向余弦是同向单位向量 $\\boldsymbol{e}_{\\boldsymbol{a}}$ 的三个坐标。'],
    answer: ['$\\boldsymbol{e}_{\\boldsymbol{a}}=(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)$ 是单位向量，故三余弦的平方和为 $1$。判断为「正确」。'],
  },

  // dut-7-6 数量积
  {
    id: 'xp-dut-7-6-1', sectionId: 'dut-7-2', type: 'choice', source: TJ, difficulty: 'basic',
    stem: '设 $\\boldsymbol{a}=(1,1,-1)$，$\\boldsymbol{b}=(1,-1,0)$，则 $\\boldsymbol{a}\\cdot\\boldsymbol{b}=$',
    options: ['$0$', '$1$', '$-1$', '$2$'], correct: 'A',
    hint: ['按坐标对应相乘再求和。'],
    answer: ['$\\boldsymbol{a}\\cdot\\boldsymbol{b}=1\\times1+1\\times(-1)+(-1)\\times0=0$。选 A。'],
  },
  {
    id: 'xp-dut-7-6-2', sectionId: 'dut-7-2', type: 'blank', source: STEWART, difficulty: 'basic',
    stem: '设 $|\\boldsymbol{a}|=3$，$|\\boldsymbol{b}|=4$，夹角为 $60^{\\circ}$，则 $\\boldsymbol{a}\\cdot\\boldsymbol{b}=$',
    correct: '6', answerLatex: '6',
    hint: ['$\\boldsymbol{a}\\cdot\\boldsymbol{b}=|\\boldsymbol{a}||\\boldsymbol{b}|\\cos\\theta$。'],
    answer: ['$\\boldsymbol{a}\\cdot\\boldsymbol{b}=3\\times4\\times\\cos60^{\\circ}=12\\times\\dfrac{1}{2}=6$。'],
  },
  {
    id: 'xp-dut-7-6-3', sectionId: 'dut-7-2', type: 'judge', source: ECNU,
    stem: '判断：两个非零向量 $\\boldsymbol{a}$、$\\boldsymbol{b}$ 垂直的充要条件是 $\\boldsymbol{a}\\cdot\\boldsymbol{b}=0$。',
    options: ['正确', '错误'],
    hint: ['$\\boldsymbol{a}\\cdot\\boldsymbol{b}=|\\boldsymbol{a}||\\boldsymbol{b}|\\cos\\theta$，其中 $\\theta$ 为夹角。'],
    answer: ['两非零向量夹角为 $\\dfrac{\\pi}{2}\\iff\\cos\\theta=0\\iff\\boldsymbol{a}\\cdot\\boldsymbol{b}=0$。判断为「正确」。'],
  },

  // dut-7-7 向量积
  {
    id: 'xp-dut-7-7-1', sectionId: 'dut-7-2', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '$\\boldsymbol{i}\\times\\boldsymbol{j}=$',
    options: ['$\\boldsymbol{k}$', '$-\\boldsymbol{k}$', '$\\boldsymbol{0}$', '$\\boldsymbol{i}$'], correct: 'A',
    hint: ['按右手规则：$\\boldsymbol{i}\\to\\boldsymbol{j}\\to\\boldsymbol{k}$。'],
    answer: ['按右手规则，$\\boldsymbol{i}\\times\\boldsymbol{j}=\\boldsymbol{k}$。选 A。'],
  },
  {
    id: 'xp-dut-7-7-2', sectionId: 'dut-7-2', type: 'judge', source: STEWART,
    stem: '判断：$|\\boldsymbol{a}\\times\\boldsymbol{b}|=|\\boldsymbol{a}||\\boldsymbol{b}|\\sin\\theta$，其中 $\\theta$ 为两向量夹角。',
    options: ['正确', '错误'],
    hint: ['回忆向量积的模的几何意义。'],
    answer: ['向量积的模等于以两向量为邻边的平行四边形面积，即 $|\\boldsymbol{a}||\\boldsymbol{b}|\\sin\\theta$。判断为「正确」。'],
  },
  {
    id: 'xp-dut-7-7-3', sectionId: 'dut-7-2', type: 'blank', source: PK, difficulty: 'intermediate',
    stem: '设 $\\boldsymbol{a}=(2,-1,3)$，$\\boldsymbol{b}=(1,1,-1)$，则 $\\boldsymbol{a}\\times\\boldsymbol{b}$ 的第二个坐标为',
    correct: '5', answerLatex: '5',
    hint: ['用三阶行列式展开。', '第二个坐标 $=a_{z}b_{x}-a_{x}b_{z}$。'],
    answer: ['展开三阶行列式得 $\\boldsymbol{a}\\times\\boldsymbol{b}=(-2,5,3)$，第二个坐标为 $5$。'],
  },

  // dut-7-8 平面的点法式方程
  {
    id: 'xp-dut-7-8-1', sectionId: 'dut-7-3', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '过点 $(1,-1,2)$ 且法向量为 $(2,1,-1)$ 的平面方程是',
    options: ['$2x+y-z+1=0$', '$2x+y-z-1=0$', '$2x+y-z=0$', '$2x+y-z+3=0$'], correct: 'A',
    hint: ['点法式 $A(x-x_0)+B(y-y_0)+C(z-z_0)=0$。'],
    answer: ['$2(x-1)+(y+1)-(z-2)=0$，化简得 $2x+y-z+1=0$。选 A。'],
  },
  {
    id: 'xp-dut-7-8-2', sectionId: 'dut-7-3', type: 'choice', source: DUT, difficulty: 'basic',
    stem: '过点 $(1,2,3)$ 且垂直于 $x$ 轴的平面方程是',
    options: ['$x=1$', '$y=2$', '$z=3$', '$x+y+z=6$'], correct: 'A',
    hint: ['垂直于 $x$ 轴的平面的法向量可取 $(1,0,0)$。'],
    answer: ['法向量为 $(1,0,0)$，由点法式得 $x-1=0$，即 $x=1$。选 A。'],
  },
  {
    id: 'xp-dut-7-8-3', sectionId: 'dut-7-3', type: 'solution', source: ECNU,
    stem: '求过点 $M(1,2,3)$ 且平行于平面 $2x+y-z+1=0$ 的平面方程。',
    hint: ['平行平面具有相同的法向量。', '用点法式方程。'],
    answer: ['所求平面与已知平面平行，故取法向量 $\\boldsymbol{n}=(2,1,-1)$。', '由点法式：$2(x-1)+(y-2)-(z-3)=0$，', '化简得 $2x+y-z-1=0$。'],
    answerLabel: '详解',
  },
  {
    id: 'xp-dut-7-8-4', sectionId: 'dut-7-3', type: 'judge', source: TJ,
    stem: '判断：平面的法向量不唯一，各法向量之间相差一个非零常数倍。',
    options: ['正确', '错误'],
    hint: ['法向量垂直于平面内任一向量。'],
    answer: ['垂直于平面的非零向量都是法向量，它们彼此平行、相差非零常数倍。判断为「正确」。'],
  },

  // dut-7-9 平面的一般方程
  {
    id: 'xp-dut-7-9-1', sectionId: 'dut-7-3', type: 'choice', source: STEWART, difficulty: 'basic',
    stem: '平面 $3x-2y+6z-12=0$ 的一个法向量是',
    options: ['$(3,-2,6)$', '$(3,2,6)$', '$(3,-2,-12)$', '$(6,-2,3)$'], correct: 'A',
    hint: ['一般方程中 $x,y,z$ 的系数构成法向量。'],
    answer: ['一般方程 $Ax+By+Cz+D=0$ 的法向量为 $(A,B,C)=(3,-2,6)$。选 A。'],
  },
  {
    id: 'xp-dut-7-9-2', sectionId: 'dut-7-3', type: 'judge', source: PK,
    stem: '判断：$z=0$ 表示 $xOy$ 坐标面。',
    options: ['正确', '错误'],
    hint: ['$xOy$ 面上点的特征是 $z=0$。'],
    answer: ['坐标面 $xOy$ 上所有点满足 $z=0$，反之亦然。判断为「正确」。'],
  },
  {
    id: 'xp-dut-7-9-3', sectionId: 'dut-7-3', type: 'choice', source: THOMAS, difficulty: 'basic',
    stem: '平面 $2x+y-2z+4=0$ 在 $x$ 轴上的截距是',
    options: ['$-2$', '$2$', '$-4$', '$4$'], correct: 'A',
    hint: ['令 $y=z=0$ 解出 $x$。'],
    answer: ['令 $y=z=0$，得 $2x+4=0$，$x=-2$。故 $x$ 轴上截距为 $-2$。选 A。'],
  },

  // dut-7-10 平面的截距式方程
  {
    id: 'xp-dut-7-10-1', sectionId: 'dut-7-3', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '过点 $(3,0,0)$、$(0,2,0)$、$(0,0,1)$ 的平面方程是',
    options: ['$\\dfrac{x}{3}+\\dfrac{y}{2}+z=1$', '$\\dfrac{x}{3}+\\dfrac{y}{2}+z=0$', '$3x+2y+z=1$', '$\\dfrac{x}{3}+\\dfrac{y}{2}+\\dfrac{z}{2}=1$'], correct: 'A',
    hint: ['截距式 $\\dfrac{x}{a}+\\dfrac{y}{b}+\\dfrac{z}{c}=1$。', '三个截距分别为 $3,2,1$。'],
    answer: ['三截距为 $3,2,1$，截距式：$\\dfrac{x}{3}+\\dfrac{y}{2}+\\dfrac{z}{1}=1$。选 A。'],
  },
  {
    id: 'xp-dut-7-10-2', sectionId: 'dut-7-3', type: 'blank', source: TJ, difficulty: 'basic',
    stem: '平面 $\\dfrac{x}{2}+\\dfrac{y}{3}+\\dfrac{z}{6}=1$ 在 $z$ 轴上的截距为',
    correct: '6', answerLatex: '6',
    hint: ['截距式中 $z$ 项的分母即 $z$ 轴截距。'],
    answer: ['截距式 $\\dfrac{x}{a}+\\dfrac{y}{b}+\\dfrac{z}{c}=1$ 中 $c$ 为 $z$ 轴截距，此处 $c=6$。'],
  },
  {
    id: 'xp-dut-7-10-3', sectionId: 'dut-7-3', type: 'judge', source: PK,
    stem: '判断：过原点的平面不能写成截距式方程。',
    options: ['正确', '错误'],
    hint: ['截距式要求三个截距均非零。'],
    answer: ['过原点的平面至少有一个截距为 $0$，故不能写成截距式。判断为「正确」。'],
  },

  // dut-7-11 平面的夹角
  {
    id: 'xp-dut-7-11-1', sectionId: 'dut-7-3', type: 'choice', source: ECNU, difficulty: 'intermediate',
    stem: '两平面 $x+y+z-1=0$ 与 $x+y-z+1=0$ 的夹角余弦为',
    options: ['$\\dfrac{1}{3}$', '$\\dfrac{1}{\\sqrt{3}}$', '$\\dfrac{2}{3}$', '$\\dfrac{1}{2}$'], correct: 'A',
    hint: ['用两平面法向量的夹角计算。', '$\\cos\\theta=\\dfrac{|\\boldsymbol{n}_1\\cdot\\boldsymbol{n}_2|}{|\\boldsymbol{n}_1||\\boldsymbol{n}_2|}$。'],
    answer: ['法向量 $(1,1,1)$ 与 $(1,1,-1)$：$\\cos\\theta=\\dfrac{|1+1-1|}{\\sqrt{3}\\cdot\\sqrt{3}}=\\dfrac{1}{3}$。选 A。'],
  },
  {
    id: 'xp-dut-7-11-2', sectionId: 'dut-7-3', type: 'judge', source: STEWART,
    stem: '判断：两平面平行当且仅当它们的法向量平行。',
    options: ['正确', '错误'],
    hint: ['平面的方向完全由法向量决定。'],
    answer: ['两平面夹角取法向量所定两直线的非钝夹角；两平面平行（或重合）⇔ 法向量平行。判断为「正确」。'],
  },
  {
    id: 'xp-dut-7-11-3', sectionId: 'dut-7-3', type: 'choice', source: THOMAS, difficulty: 'basic',
    stem: '两平面 $x=0$ 与 $y=0$ 的夹角是',
    options: ['$\\dfrac{\\pi}{2}$', '$0$', '$\\dfrac{\\pi}{4}$', '$\\dfrac{\\pi}{3}$'], correct: 'A',
    hint: ['两平面夹角即法向量 $(1,0,0)$ 与 $(0,1,0)$ 的夹角。'],
    answer: ['法向量 $(1,0,0)\\cdot(0,1,0)=0$，夹角为 $\\dfrac{\\pi}{2}$。选 A。'],
  },

  // dut-7-12 点到平面的距离
  {
    id: 'xp-dut-7-12-1', sectionId: 'dut-7-3', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '点 $(1,1,1)$ 到平面 $x+y+z=3$ 的距离是',
    options: ['$0$', '$\\dfrac{1}{\\sqrt{3}}$', '$\\sqrt{3}$', '$1$'], correct: 'A',
    hint: ['点到平面距离公式 $d=\\dfrac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^{2}+B^{2}+C^{2}}}$。'],
    answer: ['$d=\\dfrac{|1+1+1-3|}{\\sqrt{3}}=\\dfrac{0}{\\sqrt{3}}=0$，点在平面上。选 A。'],
  },
  {
    id: 'xp-dut-7-12-2', sectionId: 'dut-7-3', type: 'blank', source: PK, difficulty: 'intermediate',
    stem: '点 $(1,2,-1)$ 到平面 $2x-y+2z-5=0$ 的距离为',
    correct: '7/3', answerLatex: '\\dfrac{7}{3}', accept: ['\\frac{7}{3}'],
    hint: ['代入点到平面距离公式。'],
    answer: ['$d=\\dfrac{|2\\times1-2+2\\times(-1)-5|}{\\sqrt{4+1+4}}=\\dfrac{|-7|}{3}=\\dfrac{7}{3}$。'],
  },
  {
    id: 'xp-dut-7-12-3', sectionId: 'dut-7-3', type: 'choice', source: DUT, difficulty: 'basic',
    stem: '原点 $O$ 到平面 $x+2y+2z-6=0$ 的距离是',
    options: ['$2$', '$1$', '$3$', '$6$'], correct: 'A',
    hint: ['把 $(0,0,0)$ 代入距离公式。'],
    answer: ['$d=\\dfrac{|-6|}{\\sqrt{1+4+4}}=\\dfrac{6}{3}=2$。选 A。'],
  },

  // dut-7-13 直线的一般方程
  {
    id: 'xp-dut-7-13-1', sectionId: 'dut-7-4', type: 'judge', source: TJ,
    stem: '判断：空间直线可以看成两个不平行平面的交线。',
    options: ['正确', '错误'],
    hint: ['直线的一般方程即两平面方程联立。'],
    answer: ['两个不平行平面相交得一直线，其一般方程就是两平面方程联立的方程组。判断为「正确」。'],
  },
  {
    id: 'xp-dut-7-13-2', sectionId: 'dut-7-4', type: 'choice', source: STEWART, difficulty: 'basic',
    stem: '表示 $x$ 轴的方程组是',
    options: ['$\\begin{cases}y=0\\\\z=0\\end{cases}$', '$\\begin{cases}x=0\\\\z=0\\end{cases}$', '$\\begin{cases}x=0\\\\y=0\\end{cases}$', '$\\begin{cases}x=0\\\\y=z\\end{cases}$'], correct: 'A',
    hint: ['$x$ 轴上的点满足 $y=z=0$。'],
    answer: ['$x$ 轴由两坐标面 $y=0$、$z=0$ 相交而成。选 A。'],
  },
  {
    id: 'xp-dut-7-13-3', sectionId: 'dut-7-4', type: 'judge', source: PK,
    stem: '判断：方程组 $\\begin{cases}x=0\\\\z=0\\end{cases}$ 表示 $y$ 轴。',
    options: ['正确', '错误'],
    hint: ['$x=0$ 与 $z=0$ 分别是哪两个坐标面？'],
    answer: ['$x=0$ 是 $yOz$ 面，$z=0$ 是 $xOy$ 面，其交线为 $y$ 轴。判断为「正确」。'],
  },

  // dut-7-14 对称式方程和参数方程
  {
    id: 'xp-dut-7-14-1', sectionId: 'dut-7-4', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '过点 $(1,2,3)$ 且方向向量为 $(2,-1,1)$ 的直线的对称式方程是',
    options: ['$\\dfrac{x-1}{2}=\\dfrac{y-2}{-1}=\\dfrac{z-3}{1}$', '$\\dfrac{x+1}{2}=\\dfrac{y+2}{-1}=\\dfrac{z+3}{1}$', '$\\dfrac{x-1}{2}=\\dfrac{y-2}{1}=\\dfrac{z-3}{1}$', '$\\dfrac{x-1}{2}=\\dfrac{y-2}{-1}=\\dfrac{z-3}{-1}$'], correct: 'A',
    hint: ['对称式：$\\dfrac{x-x_0}{m}=\\dfrac{y-y_0}{n}=\\dfrac{z-z_0}{p}$。'],
    answer: ['代入对称式公式：过点 $(1,2,3)$、方向向量 $(m,n,p)=(2,-1,1)$ 的直线为 $\\dfrac{x-1}{2}=\\dfrac{y-2}{-1}=\\dfrac{z-3}{1}$。', 'B 的分子写成 $x+1,y+2,z+3$（点坐标符号错），C 的 $y$ 分母为 $1$、D 的 $z$ 分母为 $-1$，均与方向向量不符。选 A。'],
  },
  {
    id: 'xp-dut-7-14-2', sectionId: 'dut-7-4', type: 'blank', source: DUT, difficulty: 'basic',
    stem: '直线 $\\begin{cases}x=1+2t\\\\y=2-t\\\\z=3+t\\end{cases}$ 的方向向量的第二个坐标为',
    correct: '-1', answerLatex: '-1',
    hint: ['参数方程中 $t$ 的系数构成方向向量。'],
    answer: ['方向向量为 $(2,-1,1)$，第二个坐标为 $-1$。'],
  },
  {
    id: 'xp-dut-7-14-3', sectionId: 'dut-7-4', type: 'judge', source: TJ,
    stem: '判断：直线的方向向量不唯一，可相差一个非零常数倍。',
    options: ['正确', '错误'],
    hint: ['对称式中 $m,n,p$ 可同乘非零常数。'],
    answer: ['方向向量平行于直线即可，彼此相差非零常数倍。判断为「正确」。'],
  },

  // dut-7-15 两直线的夹角
  {
    id: 'xp-dut-7-15-1', sectionId: 'dut-7-4', type: 'choice', source: ECNU, difficulty: 'basic',
    stem: '两直线的方向向量分别为 $(1,0,0)$ 与 $(0,1,0)$，则两直线的夹角是',
    options: ['$\\dfrac{\\pi}{2}$', '$0$', '$\\dfrac{\\pi}{4}$', '$\\dfrac{\\pi}{3}$'], correct: 'A',
    hint: ['两直线夹角即两方向向量的夹角。'],
    answer: ['$(1,0,0)\\cdot(0,1,0)=0$，夹角为 $\\dfrac{\\pi}{2}$。选 A。'],
  },
  {
    id: 'xp-dut-7-15-2', sectionId: 'dut-7-4', type: 'blank', source: STEWART, difficulty: 'intermediate',
    stem: '两直线的方向向量分别为 $(1,1,1)$ 与 $(1,-1,0)$，则两直线夹角的余弦为',
    correct: '0', answerLatex: '0',
    hint: ['$\\cos\\varphi=\\dfrac{|\\boldsymbol{s}_1\\cdot\\boldsymbol{s}_2|}{|\\boldsymbol{s}_1||\\boldsymbol{s}_2|}$。'],
    answer: ['$\\boldsymbol{s}_1\\cdot\\boldsymbol{s}_2=1-1+0=0$，故 $\\cos\\varphi=0$，两直线垂直。'],
  },
  {
    id: 'xp-dut-7-15-3', sectionId: 'dut-7-4', type: 'judge', source: THOMAS,
    stem: '判断：两直线平行或重合当且仅当它们的方向向量平行。',
    options: ['正确', '错误'],
    hint: ['直线的方向由方向向量决定。'],
    answer: ['方向向量平行 ⇔ 两直线方向相同或相反，即平行或重合。判断为「正确」。'],
  },

  // dut-7-16 直线和平面的夹角
  {
    id: 'xp-dut-7-16-1', sectionId: 'dut-7-4', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '直线的方向向量为 $(1,1,1)$，平面的法向量为 $(0,0,1)$，则直线与平面夹角的正弦为',
    options: ['$\\dfrac{1}{\\sqrt{3}}$', '$\\dfrac{1}{3}$', '$\\dfrac{\\sqrt{2}}{2}$', '$\\dfrac{1}{2}$'], correct: 'A',
    hint: ['$\\sin\\varphi=\\dfrac{|\\boldsymbol{s}\\cdot\\boldsymbol{n}|}{|\\boldsymbol{s}||\\boldsymbol{n}|}$。'],
    answer: ['$\\sin\\varphi=\\dfrac{|0+0+1|}{\\sqrt{3}\\times1}=\\dfrac{1}{\\sqrt{3}}$。选 A。'],
  },
  {
    id: 'xp-dut-7-16-2', sectionId: 'dut-7-4', type: 'judge', source: PK,
    stem: '判断：若直线的方向向量与平面的法向量垂直，则直线平行于该平面（或在平面内）。',
    options: ['正确', '错误'],
    hint: ['$\\boldsymbol{s}\\perp\\boldsymbol{n}$ 时直线不穿过平面。'],
    answer: ['$\\boldsymbol{s}\\cdot\\boldsymbol{n}=0$ 时直线与平面不斜交，只可能平行于平面或位于平面内。判断为「正确」。'],
  },
  {
    id: 'xp-dut-7-16-3', sectionId: 'dut-7-4', type: 'judge', source: ECNU,
    stem: '判断：直线与平面垂直当且仅当直线的方向向量与平面的法向量平行。',
    options: ['正确', '错误'],
    hint: ['直线垂直平面 ⇔ 直线方向与平面法线方向一致。'],
    answer: ['直线垂直于平面 ⇔ 方向向量 $\\boldsymbol{s}\\parallel$ 法向量 $\\boldsymbol{n}$。判断为「正确」。'],
  },

  // dut-7-17 平面束
  {
    id: 'xp-dut-7-17-1', sectionId: 'dut-7-4', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '过两平面 $\\Pi_1:A_1x+B_1y+C_1z+D_1=0$ 与 $\\Pi_2:A_2x+B_2y+C_2z+D_2=0$ 交线的平面束方程为',
    options: ['$\\lambda(A_1x+B_1y+C_1z+D_1)+\\mu(A_2x+B_2y+C_2z+D_2)=0$', '$A_1x+B_1y+C_1z+D_1=0$', '$\\lambda A_1+\\mu A_2=0$', '$A_1A_2x+B_1B_2y+C_1C_2z+D_1D_2=0$'], correct: 'A',
    hint: ['平面束是过两平面交线的全体平面。', '由两方程作线性组合得到。', '双参数形式 λΠ₁+μΠ₂=0 已包含 Π₂ 本身；单参数形式 Π₁+λΠ₂=0 不含 Π₂，解题后需单独检验。'],
    answer: ['过交线 $L$ 的平面束为两平面方程的线性组合（$\\lambda,\\mu$ 不同时为零）。选 A。'],
  },
  {
    id: 'xp-dut-7-17-2', sectionId: 'dut-7-4', type: 'judge', source: ECNU,
    stem: '判断：平面束中的每一个平面都通过两平面的交线。',
    options: ['正确', '错误'],
    hint: ['平面束由过交线的全体平面组成。'],
    answer: ['平面束方程对交线上的点恒成立，故其中每个平面都通过交线。判断为「正确」。'],
  },
  {
    id: 'xp-dut-7-17-3', sectionId: 'dut-7-4', type: 'choice', source: TJ, difficulty: 'advanced',
    stem: '过 $y$ 轴的平面束方程是',
    options: ['$\\lambda x+\\mu z=0$（$\\lambda,\\mu$ 不同时为零）', '$x+y+z=0$', '$\\lambda x+\\mu y=0$', '$x+\\lambda y=0$'], correct: 'A',
    hint: ['过 $y$ 轴的平面必过原点，且法向量垂直于 $y$ 轴。', '方程中不含常数项，且 $y$ 的系数为 $0$。'],
    answer: ['过 $y$ 轴的平面过原点（无常数项）且与 $y$ 轴平行（$y$ 的系数为 $0$），故形如 $\\lambda x+\\mu z=0$。选 A。'],
  },

  // dut-7-18 球面
  {
    id: 'xp-dut-7-18-1', sectionId: 'dut-7-5', type: 'choice', source: TJ, difficulty: 'basic',
    stem: '球心为 $(1,-2,3)$、半径为 $2$ 的球面方程是',
    options: ['$(x-1)^{2}+(y+2)^{2}+(z-3)^{2}=4$', '$(x+1)^{2}+(y-2)^{2}+(z+3)^{2}=4$', '$(x-1)^{2}+(y+2)^{2}+(z-3)^{2}=2$', '$(x-1)^{2}+(y-2)^{2}+(z-3)^{2}=4$'], correct: 'A',
    hint: ['球面标准方程 $(x-x_0)^{2}+(y-y_0)^{2}+(z-z_0)^{2}=R^{2}$。'],
    answer: ['代入球心与半径：$(x-1)^2+(y+2)^2+(z-3)^2=4$。选 A。'],
  },
  {
    id: 'xp-dut-7-18-2', sectionId: 'dut-7-5', type: 'blank', source: PK, difficulty: 'basic',
    stem: '方程 $x^{2}+y^{2}+z^{2}=1$ 表示的球面的半径为',
    correct: '1', answerLatex: '1',
    hint: ['对照标准方程 $x^{2}+y^{2}+z^{2}=R^{2}$。'],
    answer: ['标准方程中 $R^{2}=1$，故半径 $R=1$。'],
  },
  {
    id: 'xp-dut-7-18-3', sectionId: 'dut-7-5', type: 'judge', source: STEWART,
    stem: '判断：方程 $x^{2}+y^{2}+z^{2}+Dx+Ey+Fz+G=0$ 表示球面的充要条件是 $D^{2}+E^{2}+F^{2}-4G>0$。',
    options: ['正确', '错误'],
    hint: ['用配方法化为标准方程。'],
    answer: ['配方后半径平方为 $\\dfrac{D^{2}+E^{2}+F^{2}-4G}{4}$，为正即表示球面。判断为「正确」。'],
  },

  // dut-7-19 旋转曲面
  {
    id: 'xp-dut-7-19-1', sectionId: 'dut-7-5', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '$yOz$ 面上曲线 $f(y,z)=0$ 绕 $z$ 轴旋转一周所得曲面的方程是',
    options: ['$f\\!\\left(\\pm\\sqrt{x^{2}+y^{2}},\\,z\\right)=0$', '$f(y,z)=0$', '$f\\!\\left(x,\\,\\sqrt{y^{2}+z^{2}}\\right)=0$', '$f\\!\\left(\\pm\\sqrt{x^{2}+z^{2}},\\,y\\right)=0$'], correct: 'A',
    hint: ['绕 $z$ 轴旋转时，$z$ 保持不变。', '原来的 $y$ 换成 $\\pm\\sqrt{x^{2}+y^{2}}$。'],
    answer: ['绕 $z$ 轴旋转：$z$ 不变，$y$ 换成 $\\pm\\sqrt{x^2+y^2}$。选 A。'],
  },
  {
    id: 'xp-dut-7-19-2', sectionId: 'dut-7-5', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '$yOz$ 面上直线 $z=y$ 绕 $z$ 轴旋转一周所得曲面是',
    options: ['$x^{2}+y^{2}=z^{2}$', '$x^{2}+y^{2}+z^{2}=1$', '$x^{2}+z^{2}=y^{2}$', '$z=x^{2}+y^{2}$'], correct: 'A',
    hint: ['把 $y$ 换成 $\\pm\\sqrt{x^{2}+y^{2}}$。'],
    answer: ['$z=\\pm\\sqrt{x^2+y^2}$，即 $x^2+y^2=z^2$（圆锥面）。选 A。'],
  },
  {
    id: 'xp-dut-7-19-3', sectionId: 'dut-7-5', type: 'judge', source: PK,
    stem: '判断：$xOz$ 面上的圆 $x^{2}+z^{2}=1$ 绕 $z$ 轴旋转一周生成球面 $x^{2}+y^{2}+z^{2}=1$。',
    options: ['正确', '错误'],
    hint: ['把 $x$ 换成 $\\pm\\sqrt{x^{2}+y^{2}}$。'],
    answer: ['代入得 $x^2+y^2+z^2=1$，即单位球面。判断为「正确」。'],
  },

  // dut-7-20 柱面
  {
    id: 'xp-dut-7-20-1', sectionId: 'dut-7-5', type: 'choice', source: ECNU, difficulty: 'basic',
    stem: '方程 $x^{2}+y^{2}=1$ 在空间直角坐标系中表示的曲面是',
    options: ['母线平行于 $z$ 轴的圆柱面', '球面', '圆锥面', '平面'], correct: 'A',
    hint: ['方程中不含 $z$，$z$ 可任意取值。'],
    answer: ['方程不含 $z$，对任意 $z$ 均成立，故为母线平行于 $z$ 轴的圆柱面。选 A。'],
  },
  {
    id: 'xp-dut-7-20-2', sectionId: 'dut-7-5', type: 'judge', source: THOMAS,
    stem: '判断：母线平行于 $z$ 轴的柱面方程中不含变量 $z$。',
    options: ['正确', '错误'],
    hint: ['母线平行 $z$ 轴时，曲面上点沿 $z$ 向移动仍在曲面上。'],
    answer: ['母线平行 $z$ 轴时，曲面沿 $z$ 向平移不变，故方程不含 $z$。判断为「正确」。'],
  },
  {
    id: 'xp-dut-7-20-3', sectionId: 'dut-7-5', type: 'choice', source: STEWART, difficulty: 'intermediate',
    stem: '下列方程表示椭圆柱面的是',
    options: ['$\\dfrac{x^{2}}{4}+\\dfrac{y^{2}}{9}=1$', '$x^{2}+y^{2}+z^{2}=1$', '$z=x^{2}+y^{2}$', '$\\dfrac{x^{2}}{4}+\\dfrac{y^{2}}{9}=z$'], correct: 'A',
    hint: ['椭圆柱面方程不含 $z$，且是椭圆方程。'],
    answer: ['$\\dfrac{x^2}{4}+\\dfrac{y^2}{9}=1$ 不含 $z$，表示母线平行于 $z$ 轴的椭圆柱面。选 A。'],
  },

  // dut-7-21 二次曲面
  {
    id: 'xp-dut-7-21-1', sectionId: 'dut-7-5', type: 'choice', source: TJ, difficulty: 'basic',
    stem: '方程 $\\dfrac{x^{2}}{a^{2}}+\\dfrac{y^{2}}{b^{2}}+\\dfrac{z^{2}}{c^{2}}=1$ 表示的曲面是',
    options: ['椭球面', '单叶双曲面', '椭圆抛物面', '椭圆柱面'], correct: 'A',
    hint: ['回忆九种二次曲面的标准方程。'],
    answer: ['三项平方和等于 $1$，是椭球面（$a=b=c$ 时为球面）。选 A。'],
  },
  {
    id: 'xp-dut-7-21-2', sectionId: 'dut-7-5', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '方程 $x^{2}+y^{2}=2pz$（$p>0$）表示的曲面是',
    options: ['旋转抛物面', '单叶双曲面', '椭圆柱面', '圆锥面'], correct: 'A',
    hint: ['写成 $z=\\dfrac{x^{2}+y^{2}}{2p}$ 观察。'],
    answer: ['$z=\\dfrac{x^2+y^2}{2p}$，由抛物线绕 $z$ 轴旋转而成，是旋转抛物面。选 A。'],
  },
  {
    id: 'xp-dut-7-21-3', sectionId: 'dut-7-5', type: 'judge', source: PK,
    stem: '判断：双曲抛物面 $z=\\dfrac{x^{2}}{a^{2}}-\\dfrac{y^{2}}{b^{2}}$ 与 $xOy$ 面的交线是两条相交直线。',
    options: ['正确', '错误'],
    hint: ['令 $z=0$，分解因式。'],
    answer: ['令 $z=0$ 得 $\\dfrac{x^2}{a^2}-\\dfrac{y^2}{b^2}=0$，即 $y=\\pm\\dfrac{b}{a}x$，是两条相交直线。判断为「正确」。'],
  },
  {
    id: 'xp-dut-7-21-4', sectionId: 'dut-7-5', type: 'solution', source: ECNU,
    stem: '证明曲面 $z=x^{2}+y^{2}$ 与平面 $z=1$ 的交线是圆。',
    hint: ['两式联立消去 $z$。', '写出圆心与半径。'],
    answer: ['联立 $\\begin{cases}z=x^{2}+y^{2}\\\\z=1\\end{cases}$，消去 $z$ 得 $x^{2}+y^{2}=1$（且 $z=1$）。', '即平面 $z=1$ 上的圆，圆心 $(0,0,1)$、半径 $1$。'],
    answerLabel: '详解',
  },

  // dut-7-22 空间曲线方程
  {
    id: 'xp-dut-7-22-1', sectionId: 'dut-7-6', type: 'choice', source: STEWART, difficulty: 'intermediate',
    stem: '螺旋线 $x=a\\cos t,\\,y=a\\sin t,\\,z=bt$ 在 $xOy$ 面上的投影曲线是',
    options: ['$x^{2}+y^{2}=a^{2}$', '$x^{2}+z^{2}=a^{2}$', '$y^{2}+z^{2}=b^{2}$', '$x^{2}+y^{2}=b^{2}$'], correct: 'A',
    hint: ['投影到 $xOy$ 面即令 $z=0$。', '由前两式消去 $t$。'],
    answer: ['$x^2+y^2=a^2(\\cos^2 t+\\sin^2 t)=a^2$，投影为圆 $x^2+y^2=a^2$。选 A。'],
  },
  {
    id: 'xp-dut-7-22-2', sectionId: 'dut-7-6', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '曲线 $\\begin{cases}x^{2}+y^{2}+z^{2}=1\\\\z=\\dfrac{1}{2}\\end{cases}$ 在 $xOy$ 面上的投影是',
    options: ['$x^{2}+y^{2}=\\dfrac{3}{4}$', '$x^{2}+y^{2}=1$', '$x^{2}+y^{2}=\\dfrac{1}{4}$', '$x^{2}+y^{2}=\\dfrac{1}{2}$'], correct: 'A',
    hint: ['把 $z=\\dfrac{1}{2}$ 代入第一个方程消去 $z$。'],
    answer: ['代入 $z=\\dfrac{1}{2}$：$x^2+y^2=1-\\dfrac{1}{4}=\\dfrac{3}{4}$。选 A。'],
  },
  {
    id: 'xp-dut-7-22-3', sectionId: 'dut-7-6', type: 'judge', source: TJ,
    stem: '判断：空间曲线一般可以表示为两个曲面的交线。',
    options: ['正确', '错误'],
    hint: ['空间曲线的一般方程即两曲面方程联立。'],
    answer: ['一般地，空间曲线由两个曲面方程联立（交线）表示。判断为「正确」。'],
  },

  // dut-7-23 曲线在坐标面上的投影
  {
    id: 'xp-dut-7-23-1', sectionId: 'dut-7-6', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '曲线 $\\begin{cases}x^{2}+y^{2}+z^{2}=4\\\\z=1\\end{cases}$ 在 $xOy$ 面上投影圆的半径为',
    options: ['$\\sqrt{3}$', '$2$', '$1$', '$\\sqrt{2}$'], correct: 'A',
    hint: ['消去 $z$ 得 $x^{2}+y^{2}=3$。'],
    answer: ['$x^2+y^2=4-1=3$，半径 $\\sqrt{3}$。选 A。'],
  },
  {
    id: 'xp-dut-7-23-2', sectionId: 'dut-7-6', type: 'judge', source: ECNU,
    stem: '判断：从曲线方程中消去 $z$ 得到的方程 $H(x,y)=0$ 是投影柱面的方程；投影曲线还需再加上 $z=0$。',
    options: ['正确', '错误'],
    hint: ['消去 $z$ 得到的是柱面（含所有高度）。'],
    answer: ['消去 $z$ 得投影柱面；投影曲线是柱面与 $xOy$ 面的交线，即 $\\begin{cases}H(x,y)=0\\\\z=0\\end{cases}$。判断为「正确」。'],
  },
  {
    id: 'xp-dut-7-23-3', sectionId: 'dut-7-6', type: 'choice', source: THOMAS, difficulty: 'intermediate',
    stem: '曲线 $\\begin{cases}x^{2}+y^{2}=1\\\\z=x+1\\end{cases}$ 在 $yOz$ 面上的投影曲线是',
    options: ['$\\begin{cases}(z-1)^{2}+y^{2}=1\\\\x=0\\end{cases}$', '$\\begin{cases}(z+1)^{2}+y^{2}=1\\\\x=0\\end{cases}$', '$\\begin{cases}z^{2}+y^{2}=1\\\\x=0\\end{cases}$', '$\\begin{cases}(z-1)^{2}+y^{2}=0\\end{cases}$'], correct: 'A',
    hint: ['由 $z=x+1$ 解出 $x=z-1$ 代入 $x^{2}+y^{2}=1$。'],
    answer: ['消去 $x$：$(z-1)^2+y^2=1$，投影曲线在 $x=0$ 上。选 A。'],
  },
  {
    id: 'xp-dut-7-23-4', sectionId: 'dut-7-6', type: 'solution', source: DUT,
    stem: '求曲线 $\\begin{cases}z=x^{2}+y^{2}\\\\z=2y\\end{cases}$ 在 $xOy$ 面上的投影曲线方程。',
    hint: ['两式消去 $z$。', '配方识别曲线形状。'],
    answer: ['消去 $z$ 得 $x^{2}+y^{2}=2y$，', '配方：$x^{2}+(y-1)^{2}=1$。', '故投影曲线为 $\\begin{cases}x^2+(y-1)^2=1\\\\z=0\\end{cases}$（圆心 $(0,1)$、半径 $1$ 的圆）。'],
    answerLabel: '详解',
  },

  // ===== 大工 dlut · 第7章 多元函数微分学及其应用（小节 ID 仍为 dut-8-1～dut-8-3）=====
  // dut-8-1 平面上的集合
  {
    id: 'xp-dut-8-1-1', sectionId: 'dut-8-1', type: 'choice', source: TJ, difficulty: 'basic',
    stem: '点集 $E=\\{(x,y)\\mid 1<x^{2}+y^{2}\\le 4\\}$ 是',
    options: ['开集', '闭集', '既非开集也非闭集', '既是开集又是闭集'], correct: 'C',
    hint: ['开集要求 $E$ 的每一点都是内点。', '闭集要求边界 $\\partial E\\subset E$。', '$E$ 的边界由圆 $x^{2}+y^{2}=1$ 与 $x^{2}+y^{2}=4$ 组成。'],
    answer: ['圆 $x^{2}+y^{2}=4$ 上的点属于 $E$，但其任一邻域内都含有 $x^{2}+y^{2}>4$ 的点（不属于 $E$），故不是内点，$E$ 不是开集。', '圆 $x^{2}+y^{2}=1$ 上的点是 $E$ 的边界点却不属于 $E$，即 $\\partial E\\not\\subset E$，故 $E$ 不是闭集。', '所以 $E$ 既非开集也非闭集。选 C。'],
  },
  {
    id: 'xp-dut-8-1-2', sectionId: 'dut-8-1', type: 'judge', source: ECNU,
    stem: '判断：点集 $E$ 的边界点一定属于 $E$。',
    options: ['正确', '错误'],
    hint: ['边界点的定义：任一邻域内既含 $E$ 的点又含不属于 $E$ 的点。', '考察开圆域 $E=\\{(x,y)\\mid x^{2}+y^{2}<1\\}$ 的边界。'],
    answer: ['边界点可能属于 $E$，也可能不属于 $E$。', '例如开圆域 $E=\\{(x,y)\\mid x^{2}+y^{2}<1\\}$ 的边界是圆 $x^{2}+y^{2}=1$，其上的点都不属于 $E$。判断为「错误」。'],
  },
  {
    id: 'xp-dut-8-1-3', sectionId: 'dut-8-1', type: 'blank', source: THOMAS, difficulty: 'basic',
    stem: '点集 $E=\\{(x,y)\\mid x^{2}+y^{2}\\le 4\\}$ 的边界 $\\partial E$ 是圆 $x^{2}+y^{2}=c$，则 $c=$',
    correct: '4', answerLatex: '4',
    hint: ['边界点是任一邻域内既含 $E$ 的点又含不属于 $E$ 的点的点。'],
    answer: ['圆内 $x^{2}+y^{2}<4$ 的点都是内点，圆外 $x^{2}+y^{2}>4$ 的点都是外点。', '只有圆 $x^{2}+y^{2}=4$ 上的点，其任一邻域既含 $E$ 的点又含不属于 $E$ 的点，故 $\\partial E$ 为圆 $x^{2}+y^{2}=4$，$c=4$。'],
  },

  // dut-8-2 二元函数的概念
  {
    id: 'xp-dut-8-2-1', sectionId: 'dut-8-1', type: 'choice', source: PK, difficulty: 'basic',
    stem: '函数 $z=\\ln(x+y)$ 的定义域为',
    options: ['$\\{(x,y)\\mid x+y\\ge0\\}$', '$\\{(x,y)\\mid x+y>0\\}$', '$\\{(x,y)\\mid x>0,y>0\\}$', '$\\{(x,y)\\mid xy>0\\}$'], correct: 'B',
    hint: ['对数函数要求真数严格大于零。'],
    answer: ['须 $x+y>0$，故定义域为 $\\{(x,y)\\mid x+y>0\\}$，是直线 $y=-x$ 上方的半平面，为无界开区域。选 B。'],
  },
  {
    id: 'xp-dut-8-2-2', sectionId: 'dut-8-1', type: 'choice', source: STEWART, difficulty: 'intermediate',
    stem: '函数 $z=\\arcsin(x^{2}+y^{2}-1)$ 的定义域为',
    options: ['$\\{(x,y)\\mid x^{2}+y^{2}\\le1\\}$', '$\\{(x,y)\\mid 1\\le x^{2}+y^{2}\\le2\\}$', '$\\{(x,y)\\mid x^{2}+y^{2}\\le4\\}$', '$\\{(x,y)\\mid x^{2}+y^{2}\\le2\\}$'], correct: 'D',
    hint: ['$\\arcsin u$ 要求 $|u|\\le1$。', '解不等式 $-1\\le x^{2}+y^{2}-1\\le1$。'],
    answer: ['由 $|x^{2}+y^{2}-1|\\le1$ 得 $0\\le x^{2}+y^{2}\\le2$。', '而 $x^{2}+y^{2}\\ge0$ 恒成立，故定义域为 $\\{(x,y)\\mid x^{2}+y^{2}\\le2\\}$，是半径为 $\\sqrt{2}$ 的圆域，为有界闭区域。选 D。'],
  },
  {
    id: 'xp-dut-8-2-3', sectionId: 'dut-8-1', type: 'solution', source: TJ,
    stem: '已知 $f\\left(x+y,\\dfrac{y}{x}\\right)=x^{2}-y^{2}$，求 $f(x,y)$。',
    hint: ['令 $u=x+y$，$v=\\dfrac{y}{x}$，反解出 $x,y$。', '由 $y=vx$ 得 $x=\\dfrac{u}{1+v}$，$y=\\dfrac{uv}{1+v}$。'],
    answer: ['令 $u=x+y$，$v=\\dfrac{y}{x}$，则 $x=\\dfrac{u}{1+v}$，$y=\\dfrac{uv}{1+v}$。', '代入得 $f(u,v)=\\left(\\dfrac{u}{1+v}\\right)^{2}-\\left(\\dfrac{uv}{1+v}\\right)^{2}=\\dfrac{u^{2}(1-v^{2})}{(1+v)^{2}}=\\dfrac{u^{2}(1-v)}{1+v}$。', '故 $f(x,y)=\\dfrac{x^{2}(1-y)}{1+y}$（$y\\ne-1$）。'],
    answerLabel: '详解',
  },

  // dut-8-3 二元函数的极限
  {
    id: 'xp-dut-8-3-1', sectionId: 'dut-8-1', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '$\\lim_{(x,y)\\to(0,0)}\\dfrac{xy}{x^{2}+y^{2}}=$',
    options: ['$0$', '$1$', '$\\dfrac{1}{2}$', '不存在'], correct: 'D',
    hint: ['尝试沿直线 $y=kx$ 趋于原点。', '若极限值随 $k$ 变化，则二重极限不存在。'],
    answer: ['沿 $y=kx$ 趋于 $(0,0)$：$\\dfrac{xy}{x^{2}+y^{2}}=\\dfrac{kx^{2}}{x^{2}+k^{2}x^{2}}=\\dfrac{k}{1+k^{2}}$。', '极限值随 $k$ 而变（如 $k=0$ 时为 $0$，$k=1$ 时为 $\\dfrac{1}{2}$），故二重极限不存在。选 D。'],
  },
  {
    id: 'xp-dut-8-3-2', sectionId: 'dut-8-1', type: 'blank', source: THOMAS, difficulty: 'basic',
    stem: '$\\lim_{(x,y)\\to(0,2)}\\dfrac{\\sin(xy)}{x}=$',
    correct: '2', answerLatex: '2',
    hint: ['把 $\\dfrac{\\sin(xy)}{x}$ 写成 $y\\cdot\\dfrac{\\sin(xy)}{xy}$。', '当 $(x,y)\\to(0,2)$ 时 $xy\\to0$，用重要极限 $\\lim_{u\\to0}\\dfrac{\\sin u}{u}=1$。'],
    answer: ['$\\dfrac{\\sin(xy)}{x}=y\\cdot\\dfrac{\\sin(xy)}{xy}$，当 $(x,y)\\to(0,2)$ 时 $y\\to2$ 且 $xy\\to0$。', '故原极限 $=2\\times1=2$。'],
  },
  {
    id: 'xp-dut-8-3-3', sectionId: 'dut-8-1', type: 'proof', source: ECNU,
    stem: '证明：$\\lim_{(x,y)\\to(0,0)}\\dfrac{x^{2}y}{x^{4}+y^{2}}$ 不存在。',
    hint: ['沿任何直线 $y=kx$ 趋近时极限都是 $0$，但这不足以说明极限存在。', '改沿抛物线 $y=kx^{2}$ 趋近试试。'],
    answer: ['沿抛物线 $y=kx^{2}$（$k\\ne0$）趋于 $(0,0)$：$\\dfrac{x^{2}y}{x^{4}+y^{2}}=\\dfrac{kx^{4}}{x^{4}+k^{2}x^{4}}=\\dfrac{k}{1+k^{2}}$。', '极限值与 $k$ 有关：取 $k=1$ 得 $\\dfrac{1}{2}$，取 $k=2$ 得 $\\dfrac{2}{5}$，两者不同。', '以不同方式趋近时函数值趋于不同的值，故二重极限不存在。'],
    answerLabel: '详解',
  },

  // dut-8-4 二元函数的连续性
  {
    id: 'xp-dut-8-4-1', sectionId: 'dut-8-1', type: 'judge', source: TJ,
    stem: '判断：若 $f(x,y)$ 在有界闭区域 $D$ 上连续，则 $f$ 在 $D$ 上必能取得最大值与最小值。',
    options: ['正确', '错误'],
    hint: ['回忆有界闭区域上连续函数的有界性与最大值最小值定理。'],
    answer: ['由最大值最小值定理，有界闭区域上的连续函数必有界，且必能取得最大值与最小值。判断为「正确」。'],
  },
  {
    id: 'xp-dut-8-4-2', sectionId: 'dut-8-1', type: 'blank', source: STEWART, difficulty: 'intermediate',
    stem: '$\\lim_{(x,y)\\to(0,0)}\\dfrac{\\sqrt{xy+4}-2}{xy}=$',
    correct: '1/4', answerLatex: '\\dfrac{1}{4}', accept: ['0.25'],
    hint: ['分子有理化：乘以 $\\sqrt{xy+4}+2$。'],
    answer: ['有理化：$\\dfrac{\\sqrt{xy+4}-2}{xy}=\\dfrac{(xy+4)-4}{xy(\\sqrt{xy+4}+2)}=\\dfrac{1}{\\sqrt{xy+4}+2}$。', '当 $(x,y)\\to(0,0)$ 时 $xy\\to0$，故原极限 $=\\dfrac{1}{2+2}=\\dfrac{1}{4}$。'],
  },
  {
    id: 'xp-dut-8-4-3', sectionId: 'dut-8-1', type: 'choice', source: THOMAS, difficulty: 'intermediate',
    stem: '函数 $f(x,y)=\\dfrac{1}{x^{2}+y^{2}-1}$ 的间断点是',
    options: ['圆 $x^{2}+y^{2}=1$ 上的一切点', '仅原点 $(0,0)$', '直线 $x+y=1$ 上的一切点', '该函数没有间断点'], correct: 'A',
    hint: ['二元初等函数在其定义区域内连续，无定义的点即为间断点。'],
    answer: ['$f$ 在 $x^{2}+y^{2}-1=0$ 即圆 $x^{2}+y^{2}=1$ 上无定义。', '$f$ 是二元初等函数，在其余各点（定义区域内）都连续，故间断点集为圆 $x^{2}+y^{2}=1$ 上的一切点。选 A。'],
  },

  // dut-8-5 偏导数的定义
  {
    id: 'xp-dut-8-5-1', sectionId: 'dut-8-2', type: 'choice', source: TJ, difficulty: 'basic',
    stem: '按定义，$f_{x}(x_{0},y_{0})=$',
    options: ['$\\lim_{\\Delta x\\to0}\\dfrac{f(x_{0}+\\Delta x,y_{0}+\\Delta x)-f(x_{0},y_{0})}{\\Delta x}$', '$\\lim_{\\Delta x\\to0}\\dfrac{f(x_{0}+\\Delta x,y_{0})-f(x_{0},y_{0})}{\\Delta x}$', '$\\lim_{\\Delta y\\to0}\\dfrac{f(x_{0},y_{0}+\\Delta y)-f(x_{0},y_{0})}{\\Delta y}$', '$\\lim_{\\Delta x\\to0}\\dfrac{f(x_{0}+\\Delta x,y_{0})}{\\Delta x}$'], correct: 'B',
    hint: ['对 $x$ 的偏导数要固定 $y=y_{0}$，只让 $x$ 取得增量。', '第三个选项是对 $y$ 的偏导数 $f_{y}(x_{0},y_{0})$ 的定义。'],
    answer: ['由定义，$f_{x}(x_{0},y_{0})=\\lim_{\\Delta x\\to0}\\dfrac{f(x_{0}+\\Delta x,y_{0})-f(x_{0},y_{0})}{\\Delta x}$：固定 $y$ 于 $y_{0}$，只给 $x$ 增量。', '第一个选项让两个变量同时取得增量，第四个选项缺少减去 $f(x_{0},y_{0})$，第三个选项是对 $y$ 的偏导数定义。选 B。'],
  },
  {
    id: 'xp-dut-8-5-2', sectionId: 'dut-8-2', type: 'blank', source: PK, difficulty: 'basic',
    stem: '设 $f(x,y)=x^{2}y$，用偏导数定义求 $f_{x}(1,2)=$',
    correct: '4', answerLatex: '4',
    hint: ['$f_{x}(1,2)=\\lim_{\\Delta x\\to0}\\dfrac{f(1+\\Delta x,2)-f(1,2)}{\\Delta x}$。', '$f(1+\\Delta x,2)=2(1+\\Delta x)^{2}$，$f(1,2)=2$。'],
    answer: ['$f(1+\\Delta x,2)-f(1,2)=2(1+\\Delta x)^{2}-2=4\\Delta x+2(\\Delta x)^{2}$。', '除以 $\\Delta x$ 再取极限：$f_{x}(1,2)=\\lim_{\\Delta x\\to0}(4+2\\Delta x)=4$。'],
  },
  {
    id: 'xp-dut-8-5-3', sectionId: 'dut-8-2', type: 'judge', source: ECNU,
    stem: '判断：$f_{x}(x_{0},y_{0})$ 就是一元函数 $\\varphi(x)=f(x,y_{0})$ 在 $x=x_{0}$ 处的导数。',
    options: ['正确', '错误'],
    hint: ['偏导数定义中 $y$ 固定在 $y_{0}$。'],
    answer: ['固定 $y=y_{0}$ 后，$f(x,y_{0})$ 是 $x$ 的一元函数，它在 $x=x_{0}$ 处的导数正是 $f_{x}(x_{0},y_{0})$。判断为「正确」。'],
  },

  // dut-8-6 偏导数的计算
  {
    id: 'xp-dut-8-6-1', sectionId: 'dut-8-2', type: 'choice', source: STEWART, difficulty: 'basic',
    stem: '设 $z=x^{3}y^{2}$，则 $\\dfrac{\\partial z}{\\partial y}=$',
    options: ['$2x^{3}y$', '$3x^{2}y^{2}$', '$x^{3}y$', '$6x^{2}y$'], correct: 'A',
    hint: ['求对 $y$ 的偏导数时，把 $x$ 看作常量。'],
    answer: ['把 $x^{3}$ 看作常量，对 $y^{2}$ 求导得 $2y$，故 $\\dfrac{\\partial z}{\\partial y}=2x^{3}y$。选 A。'],
  },
  {
    id: 'xp-dut-8-6-2', sectionId: 'dut-8-2', type: 'judge', source: TJ,
    stem: '判断：若 $f(x,y)$ 在点 $(0,0)$ 处的两个偏导数都存在，则 $f$ 在 $(0,0)$ 处必连续。',
    options: ['正确', '错误'],
    hint: ['考察 $f(x,y)=\\dfrac{xy}{x^{2}+y^{2}}$（原点处补充定义为 $0$）。'],
    answer: ['反例：$f(x,y)=\\dfrac{xy}{x^{2}+y^{2}}$（$(x,y)\\ne(0,0)$），$f(0,0)=0$。', '因 $f(x,0)=f(0,y)=0$，故 $f_{x}(0,0)=f_{y}(0,0)=0$，两个偏导数都存在。', '但沿 $y=kx$ 趋近原点时极限为 $\\dfrac{k}{1+k^{2}}$，二重极限不存在，$f$ 在 $(0,0)$ 不连续。判断为「错误」。'],
  },
  {
    id: 'xp-dut-8-6-3', sectionId: 'dut-8-2', type: 'solution', source: THOMAS,
    stem: '已知理想气体状态方程 $PV=RT$（$R$ 为常数），证明：$\\dfrac{\\partial P}{\\partial V}\\cdot\\dfrac{\\partial V}{\\partial T}\\cdot\\dfrac{\\partial T}{\\partial P}=-1$。',
    hint: ['分别解出 $P=\\dfrac{RT}{V}$，$V=\\dfrac{RT}{P}$，$T=\\dfrac{PV}{R}$。', '求每个偏导数时把另一个变量视为常量。'],
    answer: ['由 $P=\\dfrac{RT}{V}$ 得 $\\dfrac{\\partial P}{\\partial V}=-\\dfrac{RT}{V^{2}}$；', '由 $V=\\dfrac{RT}{P}$ 得 $\\dfrac{\\partial V}{\\partial T}=\\dfrac{R}{P}$；', '由 $T=\\dfrac{PV}{R}$ 得 $\\dfrac{\\partial T}{\\partial P}=\\dfrac{V}{R}$。', '三者相乘：$-\\dfrac{RT}{V^{2}}\\cdot\\dfrac{R}{P}\\cdot\\dfrac{V}{R}=-\\dfrac{RT}{PV}=-1$。', '这说明偏导数记号是一个整体，不能看作分子与分母之商（否则乘积会「约分」成 $1$）。'],
    answerLabel: '详解',
  },

  // dut-8-7 偏导数的几何意义
  {
    id: 'xp-dut-8-7-1', sectionId: 'dut-8-2', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '曲面 $z=\\dfrac{x^{2}+y^{2}}{4}$ 与平面 $y=2$ 的交线在点 $(2,2,2)$ 处的切线关于 $x$ 轴的斜率为',
    options: ['$2$', '$\\dfrac{1}{2}$', '$1$', '$4$'], correct: 'C',
    hint: ['所求斜率即 $f_{x}(2,2)$。', '在平面 $y=2$ 上，交线为 $z=\\dfrac{x^{2}+4}{4}$。'],
    answer: ['$f_{x}(x,y)=\\dfrac{x}{2}$，故 $f_{x}(2,2)=1$。', '即交线在点 $(2,2,2)$ 处的切线关于 $x$ 轴的斜率为 $1$。选 C。'],
  },
  {
    id: 'xp-dut-8-7-2', sectionId: 'dut-8-2', type: 'judge', source: STEWART,
    stem: '判断：$f_{y}(x_{0},y_{0})$ 表示曲面 $z=f(x,y)$ 与平面 $x=x_{0}$ 的交线在点 $M_{0}$ 处的切线关于 $y$ 轴的斜率。',
    options: ['正确', '错误'],
    hint: ['固定 $x=x_{0}$，交线是 $z=f(x_{0},y)$，为 $y$ 的一元函数。'],
    answer: ['在平面 $x=x_{0}$ 上，交线为 $z=f(x_{0},y)$，它在 $y=y_{0}$ 处的导数就是 $f_{y}(x_{0},y_{0})$，即切线关于 $y$ 轴的斜率。判断为「正确」。'],
  },
  {
    id: 'xp-dut-8-7-3', sectionId: 'dut-8-2', type: 'blank', source: THOMAS, difficulty: 'basic',
    stem: '曲面 $z=x^{2}+y^{2}$ 与平面 $y=1$ 的交线在点 $(1,1,2)$ 处的切线关于 $x$ 轴的斜率为',
    correct: '2', answerLatex: '2',
    hint: ['所求斜率即 $f_{x}(1,1)$。'],
    answer: ['在平面 $y=1$ 上，交线为 $z=x^{2}+1$，$\\dfrac{\\mathrm{d}z}{\\mathrm{d}x}=2x$，在 $x=1$ 处斜率为 $2$。', '即 $f_{x}(1,1)=2$。'],
  },

  // dut-8-8 高阶偏导数
  {
    id: 'xp-dut-8-8-1', sectionId: 'dut-8-2', type: 'blank', source: TJ, difficulty: 'basic',
    stem: '设 $z=x^{3}y^{2}$，则 $\\left.\\dfrac{\\partial^{2}z}{\\partial x\\partial y}\\right|_{(1,1)}=$',
    correct: '6', answerLatex: '6',
    hint: ['先求 $\\dfrac{\\partial z}{\\partial x}=3x^{2}y^{2}$，再对 $y$ 求偏导。'],
    answer: ['$\\dfrac{\\partial z}{\\partial x}=3x^{2}y^{2}$，$\\dfrac{\\partial^{2}z}{\\partial x\\partial y}=6x^{2}y$。', '代入 $(1,1)$ 得 $6$。'],
  },
  {
    id: 'xp-dut-8-8-2', sectionId: 'dut-8-2', type: 'judge', source: PK,
    stem: '判断：若 $z=f(x,y)$ 的两个二阶混合偏导数 $\\dfrac{\\partial^{2}z}{\\partial x\\partial y}$ 与 $\\dfrac{\\partial^{2}z}{\\partial y\\partial x}$ 在区域 $D$ 内都连续，则它们在 $D$ 内必相等。',
    options: ['正确', '错误'],
    hint: ['回忆混合偏导数相等的定理。'],
    answer: ['混合偏导数连续的条件下，其值与求导次序无关，即 $\\dfrac{\\partial^{2}z}{\\partial x\\partial y}=\\dfrac{\\partial^{2}z}{\\partial y\\partial x}$。判断为「正确」。'],
  },
  {
    id: 'xp-dut-8-8-3', sectionId: 'dut-8-2', type: 'proof', source: STEWART,
    stem: '验证：函数 $z=\\ln(x^{2}+y^{2})$ 满足方程 $\\dfrac{\\partial^{2}z}{\\partial x^{2}}+\\dfrac{\\partial^{2}z}{\\partial y^{2}}=0$。',
    hint: ['先求 $\\dfrac{\\partial z}{\\partial x}=\\dfrac{2x}{x^{2}+y^{2}}$。', '用商的求导法则求二阶偏导，再相加。'],
    answer: ['$\\dfrac{\\partial z}{\\partial x}=\\dfrac{2x}{x^{2}+y^{2}}$，$\\dfrac{\\partial z}{\\partial y}=\\dfrac{2y}{x^{2}+y^{2}}$。', '$\\dfrac{\\partial^{2}z}{\\partial x^{2}}=\\dfrac{2(x^{2}+y^{2})-2x\\cdot2x}{(x^{2}+y^{2})^{2}}=\\dfrac{2(y^{2}-x^{2})}{(x^{2}+y^{2})^{2}}$。', '由对称性 $\\dfrac{\\partial^{2}z}{\\partial y^{2}}=\\dfrac{2(x^{2}-y^{2})}{(x^{2}+y^{2})^{2}}$。', '两式相加得 $0$，故 $z=\\ln(x^{2}+y^{2})$ 满足该方程（原点除外）。'],
    answerLabel: '详解',
  },

  // dut-8-9 全微分的定义
  {
    id: 'xp-dut-8-9-1', sectionId: 'dut-8-3', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '设 $\\rho=\\sqrt{(\\Delta x)^{2}+(\\Delta y)^{2}}$。$z=f(x,y)$ 在点 $(x_{0},y_{0})$ 处可微的充要条件是全增量 $\\Delta z$ 可表示为',
    options: ['$A\\Delta x+B\\Delta y$，其中 $A,B$ 仅与 $x_{0},y_{0}$ 有关', '$A\\Delta x+B\\Delta y+O(\\rho)$，其中 $A,B$ 仅与 $x_{0},y_{0}$ 有关', '$A(\\Delta x+\\Delta y)+o(\\rho)$，其中 $A$ 仅与 $x_{0},y_{0}$ 有关', '$A\\Delta x+B\\Delta y+o(\\rho)$，其中 $A,B$ 仅与 $x_{0},y_{0}$ 有关'], correct: 'D',
    hint: ['可微定义要求余项是 $\\rho$ 的高阶无穷小，即 $o(\\rho)$。', '$O(\\rho)$ 只表示与 $\\rho$ 同阶，不是高阶。'],
    answer: ['由定义，可微即 $\\Delta z=A\\Delta x+B\\Delta y+o(\\rho)$，其中 $A,B$ 不依赖于 $\\Delta x,\\Delta y$，仅与 $x_{0},y_{0}$ 有关。', '第一个选项缺少高阶无穷小余项；第二个选项的余项只是 $\\rho$ 的同阶量；第三个选项把两个系数限制为相等，均不符合定义。选 D。'],
  },
  {
    id: 'xp-dut-8-9-2', sectionId: 'dut-8-3', type: 'judge', source: ECNU,
    stem: '判断：$z=f(x,y)$ 的全增量等于两个偏增量之和，即 $\\Delta z=\\Delta_{x}z+\\Delta_{y}z$。',
    options: ['正确', '错误'],
    hint: ['写出三个增量的表达式比较。', '试取 $z=xy$ 在点 $(0,0)$ 处。'],
    answer: ['$\\Delta z=f(x_{0}+\\Delta x,y_{0}+\\Delta y)-f(x_{0},y_{0})$，而 $\\Delta_{x}z+\\Delta_{y}z=f(x_{0}+\\Delta x,y_{0})+f(x_{0},y_{0}+\\Delta y)-2f(x_{0},y_{0})$，两者一般不同。', '反例：$z=xy$ 在 $(0,0)$ 处，$\\Delta z=\\Delta x\\Delta y$，但 $\\Delta_{x}z=\\Delta_{y}z=0$。判断为「错误」。'],
  },
  {
    id: 'xp-dut-8-9-3', sectionId: 'dut-8-3', type: 'blank', source: TJ, difficulty: 'basic',
    stem: '设 $z=xy$，在点 $(1,1)$ 处取 $\\Delta x=0.1$，$\\Delta y=0.2$，则全增量 $\\Delta z=$',
    correct: '0.32', answerLatex: '0.32',
    hint: ['$\\Delta z=f(1+\\Delta x,1+\\Delta y)-f(1,1)$。'],
    answer: ['$\\Delta z=(1+0.1)(1+0.2)-1\\times1=1.1\\times1.2-1=1.32-1=0.32$。'],
  },

  // dut-8-10 函数可微的条件
  {
    id: 'xp-dut-8-10-1', sectionId: 'dut-8-3', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '设 $f(x,y)$ 为二元函数，下列说法正确的是',
    options: ['若 $f$ 在一点处两个偏导数都存在，则 $f$ 在该点可微', '若 $f$ 在一点处可微，则 $f$ 在该点连续', '若 $f$ 在一点处连续，则 $f$ 在该点可微', '若 $f$ 在一点处可微，则 $f$ 的两个偏导数在该点连续'], correct: 'B',
    hint: ['可微 $\\Rightarrow$ 连续且偏导数存在；反之不真。', '偏导数连续是可微的充分条件。'],
    answer: ['可微必连续（可微的必要条件），第二个说法正确。', '第一个说法错：$f=\\sqrt{|xy|}$ 在原点偏导数都存在但不可微；', '第三个说法错：$f=\\sqrt{x^{2}+y^{2}}$ 在原点连续但偏导数不存在，更不可微；', '第四个说法错：可微不保证偏导数连续，如 $f=(x^{2}+y^{2})\\sin\\dfrac{1}{x^{2}+y^{2}}$（原点处补充定义为 $0$）在原点可微但偏导数在该点不连续。选 B。'],
  },
  {
    id: 'xp-dut-8-10-2', sectionId: 'dut-8-3', type: 'judge', source: STEWART,
    stem: '判断：若 $z=f(x,y)$ 的偏导数 $f_{x}$、$f_{y}$ 在点 $(x_{0},y_{0})$ 处存在且连续，则 $f$ 在该点可微。',
    options: ['正确', '错误'],
    hint: ['这是可微的充分条件。'],
    answer: ['由可微的充分条件：偏导数在该点存在且连续，则函数在该点必可微。判断为「正确」。'],
  },
  {
    id: 'xp-dut-8-10-3', sectionId: 'dut-8-3', type: 'proof', source: PK,
    stem: '证明：函数 $f(x,y)=\\sqrt{|xy|}$ 在原点处的两个偏导数都存在，但它在原点不可微。',
    hint: ['坐标轴上 $f(x,0)=f(0,y)=0$，用定义求偏导。', '若可微则 $\\mathrm{d}f=0$；考察沿 $\\Delta x=\\Delta y$ 趋近时 $\\dfrac{\\Delta f}{\\rho}$ 是否趋于 $0$。'],
    answer: ['$f_{x}(0,0)=\\lim_{\\Delta x\\to0}\\dfrac{f(\\Delta x,0)-0}{\\Delta x}=0$，同理 $f_{y}(0,0)=0$，两个偏导数都存在。', '若可微，则 $\\mathrm{d}f=f_{x}(0,0)\\Delta x+f_{y}(0,0)\\Delta y=0$，应有 $\\Delta f=o(\\rho)$。', '取 $\\Delta x=\\Delta y=t$：$\\Delta f=\\sqrt{t^{2}}=|t|$，$\\rho=\\sqrt{2}|t|$，$\\dfrac{\\Delta f}{\\rho}=\\dfrac{1}{\\sqrt{2}}\\not\\to0$。', '故 $\\Delta f$ 不是 $\\rho$ 的高阶无穷小，$f$ 在原点不可微。这说明偏导数存在只是可微的必要条件而非充分条件。'],
    answerLabel: '详解',
  },

  // dut-8-11 全微分的计算
  {
    id: 'xp-dut-8-11-1', sectionId: 'dut-8-3', type: 'choice', source: STEWART, difficulty: 'basic',
    stem: '设 $z=e^{xy}$，则 $\\mathrm{d}z=$',
    options: ['$ye^{xy}\\mathrm{d}x+xe^{xy}\\mathrm{d}y$', '$xe^{xy}\\mathrm{d}x+ye^{xy}\\mathrm{d}y$', '$e^{xy}(\\mathrm{d}x+\\mathrm{d}y)$', '$xye^{xy}(\\mathrm{d}x+\\mathrm{d}y)$'], correct: 'A',
    hint: ['$\\dfrac{\\partial z}{\\partial x}=ye^{xy}$，$\\dfrac{\\partial z}{\\partial y}=xe^{xy}$。', '$\\mathrm{d}z=\\dfrac{\\partial z}{\\partial x}\\mathrm{d}x+\\dfrac{\\partial z}{\\partial y}\\mathrm{d}y$。'],
    answer: ['把 $y$ 看作常量得 $\\dfrac{\\partial z}{\\partial x}=ye^{xy}$；把 $x$ 看作常量得 $\\dfrac{\\partial z}{\\partial y}=xe^{xy}$。', '故 $\\mathrm{d}z=ye^{xy}\\mathrm{d}x+xe^{xy}\\mathrm{d}y$。选 A。'],
  },
  {
    id: 'xp-dut-8-11-2', sectionId: 'dut-8-3', type: 'blank', source: TJ, difficulty: 'intermediate',
    stem: '设 $z=x^{2}+xy$，在点 $(1,2)$ 处取 $\\Delta x=0.1$，$\\Delta y=-0.1$，则全微分 $\\mathrm{d}z=$',
    correct: '0.3', answerLatex: '0.3',
    hint: ['$\\mathrm{d}z=(2x+y)\\Delta x+x\\Delta y$。', '在 $(1,2)$ 处 $z_{x}=4$，$z_{y}=1$。'],
    answer: ['$\\dfrac{\\partial z}{\\partial x}=2x+y$，$\\dfrac{\\partial z}{\\partial y}=x$，在 $(1,2)$ 处分别为 $4$ 与 $1$。', '$\\mathrm{d}z=4\\times0.1+1\\times(-0.1)=0.4-0.1=0.3$。'],
  },
  {
    id: 'xp-dut-8-11-3', sectionId: 'dut-8-3', type: 'solution', source: THOMAS,
    stem: '求函数 $u=\\ln(x^{2}+y^{2}+z^{2})$ 的全微分。',
    hint: ['分别求三个偏导数，每次把其余两个变量看作常量。'],
    answer: ['$\\dfrac{\\partial u}{\\partial x}=\\dfrac{2x}{x^{2}+y^{2}+z^{2}}$，由对称性 $\\dfrac{\\partial u}{\\partial y}=\\dfrac{2y}{x^{2}+y^{2}+z^{2}}$，$\\dfrac{\\partial u}{\\partial z}=\\dfrac{2z}{x^{2}+y^{2}+z^{2}}$。', '故 $\\mathrm{d}u=\\dfrac{2x\\,\\mathrm{d}x+2y\\,\\mathrm{d}y+2z\\,\\mathrm{d}z}{x^{2}+y^{2}+z^{2}}$（原点除外）。'],
    answerLabel: '详解',
  },

  // dut-8-12 全微分在近似计算中的应用
  {
    id: 'xp-dut-8-12-1', sectionId: 'dut-8-3', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '用全微分计算 $(1.04)^{2.02}$ 的近似值为',
    options: ['$1.02$', '$1.04$', '$1.08$', '$1.16$'], correct: 'C',
    hint: ['设 $f(x,y)=x^{y}$，取 $x=1$，$y=2$，$\\Delta x=0.04$，$\\Delta y=0.02$。', '$f(1,2)=1$，$f_{x}(1,2)=2$，$f_{y}(1,2)=0$。'],
    answer: ['设 $f(x,y)=x^{y}$，则 $f_{x}=yx^{y-1}$，$f_{y}=x^{y}\\ln x$。', '在 $(1,2)$ 处：$f=1$，$f_{x}=2$，$f_{y}=\\ln1=0$。', '$(1.04)^{2.02}\\approx1+2\\times0.04+0\\times0.02=1.08$。选 C。'],
  },
  {
    id: 'xp-dut-8-12-2', sectionId: 'dut-8-3', type: 'blank', source: STEWART, difficulty: 'intermediate',
    stem: '用全微分计算 $\\sqrt{(1.02)^{3}+(1.97)^{3}}$ 的近似值为',
    correct: '2.95', answerLatex: '2.95',
    hint: ['设 $f(x,y)=\\sqrt{x^{3}+y^{3}}$，取 $x=1$，$y=2$，$\\Delta x=0.02$，$\\Delta y=-0.03$。', '$f(1,2)=3$，$f_{x}(1,2)=\\dfrac{1}{2}$，$f_{y}(1,2)=2$。'],
    answer: ['$f_{x}=\\dfrac{3x^{2}}{2\\sqrt{x^{3}+y^{3}}}$，$f_{y}=\\dfrac{3y^{2}}{2\\sqrt{x^{3}+y^{3}}}$，在 $(1,2)$ 处分别为 $\\dfrac{3}{6}=\\dfrac{1}{2}$ 与 $\\dfrac{12}{6}=2$。', '$\\sqrt{(1.02)^{3}+(1.97)^{3}}\\approx3+\\dfrac{1}{2}\\times0.02+2\\times(-0.03)=3+0.01-0.06=2.95$。'],
  },
  {
    id: 'xp-dut-8-12-3', sectionId: 'dut-8-3', type: 'solution', source: THOMAS,
    stem: '一圆柱体的半径由 $10$ cm 增大到 $10.05$ cm，高由 $50$ cm 减少到 $49$ cm，求其体积变化的近似值。',
    hint: ['$V=\\pi r^{2}h$，$\\Delta V\\approx\\mathrm{d}V=2\\pi rh\\,\\Delta r+\\pi r^{2}\\,\\Delta h$。', '取 $r=10$，$h=50$，$\\Delta r=0.05$，$\\Delta h=-1$。'],
    answer: ['$V=\\pi r^{2}h$，$\\dfrac{\\partial V}{\\partial r}=2\\pi rh$，$\\dfrac{\\partial V}{\\partial h}=\\pi r^{2}$。', '$\\Delta V\\approx2\\pi\\times10\\times50\\times0.05+\\pi\\times10^{2}\\times(-1)=50\\pi-100\\pi=-50\\pi$。', '即体积约减少了 $50\\pi\\ \\text{cm}^{3}$（约 $157\\ \\text{cm}^{3}$）。'],
    answerLabel: '详解',
  },

  // dut-8-13 复合函数的中间变量为一元函数的情形
  {
    id: 'xp-dut-8-13-1', sectionId: 'dut-8-4', type: 'choice', source: TJ, difficulty: 'basic',
    stem: '设 $z=uv$，而 $u=e^{t}$，$v=\\cos t$，则全导数 $\\dfrac{\\mathrm{d}z}{\\mathrm{d}t}=$',
    options: ['$e^{t}(\\cos t+\\sin t)$', '$e^{t}(\\cos t-\\sin t)$', '$e^{t}\\cos t$', '$-e^{t}\\sin t$'], correct: 'B',
    hint: ['全导数公式：$\\dfrac{\\mathrm{d}z}{\\mathrm{d}t}=\\dfrac{\\partial z}{\\partial u}\\dfrac{\\mathrm{d}u}{\\mathrm{d}t}+\\dfrac{\\partial z}{\\partial v}\\dfrac{\\mathrm{d}v}{\\mathrm{d}t}$。', '$\\dfrac{\\partial z}{\\partial u}=v$，$\\dfrac{\\partial z}{\\partial v}=u$。'],
    answer: ['$\\dfrac{\\mathrm{d}z}{\\mathrm{d}t}=v\\cdot e^{t}+u\\cdot(-\\sin t)=e^{t}\\cos t-e^{t}\\sin t=e^{t}(\\cos t-\\sin t)$。选 B。'],
  },
  {
    id: 'xp-dut-8-13-2', sectionId: 'dut-8-4', type: 'blank', source: STEWART, difficulty: 'basic',
    stem: '设 $z=u^{2}+v^{2}$，而 $u=t^{2}$，$v=2t$，则 $\\left.\\dfrac{\\mathrm{d}z}{\\mathrm{d}t}\\right|_{t=1}=$',
    correct: '12', answerLatex: '12',
    hint: ['$\\dfrac{\\mathrm{d}z}{\\mathrm{d}t}=2u\\cdot 2t+2v\\cdot 2$。', '把 $u=t^{2}$，$v=2t$ 代入后再令 $t=1$。'],
    answer: ['$\\dfrac{\\mathrm{d}z}{\\mathrm{d}t}=2u\\cdot 2t+2v\\cdot 2=4t^{3}+8t$。', '令 $t=1$ 得 $4+8=12$。'],
  },
  {
    id: 'xp-dut-8-13-3', sectionId: 'dut-8-4', type: 'solution', source: DUT,
    stem: '设 $z=uv+t^{2}$，而 $u=e^{t}$，$v=\\sin t$，求全导数 $\\dfrac{\\mathrm{d}z}{\\mathrm{d}t}$，并说明它与 $\\dfrac{\\partial z}{\\partial t}$ 的区别。',
    hint: ['$z$ 通过 $u$、$v$ 依赖于 $t$，同时又直接依赖于 $t$，共三条路径。', '$\\dfrac{\\mathrm{d}z}{\\mathrm{d}t}=\\dfrac{\\partial z}{\\partial u}\\dfrac{\\mathrm{d}u}{\\mathrm{d}t}+\\dfrac{\\partial z}{\\partial v}\\dfrac{\\mathrm{d}v}{\\mathrm{d}t}+\\dfrac{\\partial z}{\\partial t}$。'],
    answer: ['$\\dfrac{\\mathrm{d}z}{\\mathrm{d}t}=v\\cdot e^{t}+u\\cdot\\cos t+2t=e^{t}\\sin t+e^{t}\\cos t+2t=e^{t}(\\sin t+\\cos t)+2t$。', '这里 $\\dfrac{\\mathrm{d}z}{\\mathrm{d}t}$ 是复合以后的一元函数对 $t$ 的全导数；而 $\\dfrac{\\partial z}{\\partial t}=2t$ 是复合前的三元函数 $z=uv+t^{2}$ 把 $u,v$ 看作常量对 $t$ 的偏导数，两者不同。', '求全导数时「分线相加，连线相乘」，直接依赖 $t$ 的那条路径不能漏掉。'],
    answerLabel: '详解',
  },

  // dut-8-14 复合函数的中间变量为多元函数的情形
  {
    id: 'xp-dut-8-14-1', sectionId: 'dut-8-4', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '设 $z=u^{2}+v^{2}$，而 $u=x-y$，$v=xy$，则 $\\dfrac{\\partial z}{\\partial x}=$',
    options: ['$2(x-y)+2xy^{2}$', '$2(x-y)+2x^{2}y$', '$-2(x-y)+2xy^{2}$', '$2(x-y)-2xy^{2}$'], correct: 'A',
    hint: ['链式法则：$\\dfrac{\\partial z}{\\partial x}=\\dfrac{\\partial z}{\\partial u}\\dfrac{\\partial u}{\\partial x}+\\dfrac{\\partial z}{\\partial v}\\dfrac{\\partial v}{\\partial x}$。', '$u_{x}=1$，$v_{x}=y$。'],
    answer: ['$\\dfrac{\\partial z}{\\partial x}=2u\\cdot 1+2v\\cdot y=2(x-y)+2xy\\cdot y=2(x-y)+2xy^{2}$。选 A。'],
  },
  {
    id: 'xp-dut-8-14-2', sectionId: 'dut-8-4', type: 'judge', source: TJ,
    stem: '判断：设 $z=f(u,v)$，$u=u(x,y)$，$v=v(x,y)$ 满足链式法则条件，则 $\\dfrac{\\partial z}{\\partial x}=\\dfrac{\\partial z}{\\partial u}\\dfrac{\\partial u}{\\partial x}$。',
    options: ['正确', '错误'],
    hint: ['数一数从 $z$ 到 $x$ 有几条路径。', '$v$ 也依赖于 $x$。'],
    answer: ['$z$ 通过 $u$、$v$ 两条路径依赖于 $x$，应为 $\\dfrac{\\partial z}{\\partial x}=\\dfrac{\\partial z}{\\partial u}\\dfrac{\\partial u}{\\partial x}+\\dfrac{\\partial z}{\\partial v}\\dfrac{\\partial v}{\\partial x}$。', '题中漏掉了经过 $v$ 的一项（仅当 $v$ 与 $x$ 无关时才成立）。判断为「错误」。'],
  },
  {
    id: 'xp-dut-8-14-3', sectionId: 'dut-8-4', type: 'blank', source: THOMAS, difficulty: 'intermediate',
    stem: '设 $z=u^{2}v$，而 $u=x+y$，$v=xy$，则 $\\left.\\dfrac{\\partial z}{\\partial x}\\right|_{(1,1)}=$',
    correct: '8', answerLatex: '8',
    hint: ['$\\dfrac{\\partial z}{\\partial x}=2uv\\cdot 1+u^{2}\\cdot y$。', '在 $(1,1)$ 处 $u=2$，$v=1$。'],
    answer: ['$\\dfrac{\\partial z}{\\partial x}=2uv\\cdot u_{x}+u^{2}\\cdot v_{x}=2uv+u^{2}y$。', '在 $(1,1)$ 处 $u=2$，$v=1$，故 $\\dfrac{\\partial z}{\\partial x}=2\\times 2\\times 1+4\\times 1=8$。'],
  },

  // dut-8-15 复合函数的中间变量既有一元也有多元函数的情形
  {
    id: 'xp-dut-8-15-1', sectionId: 'dut-8-4', type: 'blank', source: DUT, difficulty: 'basic',
    stem: '设 $z=u^{2}v$，而 $u=x+y$，$v=y^{2}$（$v$ 仅为 $y$ 的一元函数），则 $\\left.\\dfrac{\\partial z}{\\partial x}\\right|_{(1,1)}=$',
    correct: '4', answerLatex: '4',
    hint: ['$v$ 与 $x$ 无关，$\\dfrac{\\partial v}{\\partial x}=0$。', '$\\dfrac{\\partial z}{\\partial x}=\\dfrac{\\partial z}{\\partial u}\\dfrac{\\partial u}{\\partial x}=2uv$。'],
    answer: ['由定理 3，$\\dfrac{\\partial z}{\\partial x}=2uv\\cdot 1=2(x+y)y^{2}$。', '在 $(1,1)$ 处 $u=2$，$v=1$，故 $\\dfrac{\\partial z}{\\partial x}=2\\times 2\\times 1=4$。'],
  },
  {
    id: 'xp-dut-8-15-2', sectionId: 'dut-8-4', type: 'choice', source: ECNU, difficulty: 'intermediate', revision: 1,
    hidden: true, supersededBy: 'q-dut-8-15-b1',
    stem: '设 $z=f[u(x,y),v(y)]$ 满足定理 3 的条件，则 $\\dfrac{\\partial z}{\\partial x}=$',
    options: ['$\\dfrac{\\partial z}{\\partial u}\\dfrac{\\partial u}{\\partial x}+\\dfrac{\\partial z}{\\partial v}\\dfrac{\\mathrm{d}v}{\\mathrm{d}x}$', '$\\dfrac{\\partial z}{\\partial u}\\dfrac{\\partial u}{\\partial x}$', '$\\dfrac{\\partial z}{\\partial u}\\dfrac{\\partial u}{\\partial x}+\\dfrac{\\partial z}{\\partial v}\\dfrac{\\mathrm{d}v}{\\mathrm{d}y}$', '$\\dfrac{\\partial z}{\\partial v}\\dfrac{\\mathrm{d}v}{\\mathrm{d}y}$'], correct: 'B',
    hint: ['$v=v(y)$ 与 $x$ 无关，故 $\\dfrac{\\partial v}{\\partial x}=0$。', '对 $y$ 求偏导时才有经过 $v$ 的一项。'],
    answer: ['因 $v$ 与 $x$ 无关，$\\dfrac{\\partial v}{\\partial x}=0$，故 $\\dfrac{\\partial z}{\\partial x}=\\dfrac{\\partial z}{\\partial u}\\dfrac{\\partial u}{\\partial x}$。', '而 $\\dfrac{\\partial z}{\\partial y}=\\dfrac{\\partial z}{\\partial u}\\dfrac{\\partial u}{\\partial y}+\\dfrac{\\partial z}{\\partial v}\\dfrac{\\mathrm{d}v}{\\mathrm{d}y}$（$v$ 是一元函数，用 $\dfrac{\\mathrm{d}v}{\\mathrm{d}y}$）。选 B。'],
  },
  {
    id: 'xp-dut-8-15-3', sectionId: 'dut-8-4', type: 'proof', source: PK,
    stem: '设 $z=f(x^{2}-y^{2})$，其中 $f$ 为可导函数，证明：$y\\dfrac{\\partial z}{\\partial x}+x\\dfrac{\\partial z}{\\partial y}=0$。',
    hint: ['令 $u=x^{2}-y^{2}$，用链式法则求两个偏导数。', '$\\dfrac{\\partial z}{\\partial x}=2xf\'(u)$，$\\dfrac{\\partial z}{\\partial y}=-2yf\'(u)$。'],
    answer: ['令 $u=x^{2}-y^{2}$，则 $\\dfrac{\\partial z}{\\partial x}=f\'(u)\\cdot 2x=2xf\'(u)$，$\\dfrac{\\partial z}{\\partial y}=f\'(u)\\cdot(-2y)=-2yf\'(u)$。', '代入左端：$y\\cdot 2xf\'(u)+x\\cdot(-2yf\'(u))=2xyf\'(u)-2xyf\'(u)=0$。', '故等式对任意可导函数 $f$ 都成立。'],
    answerLabel: '详解',
  },

  // dut-8-16 全微分形式的不变性
  {
    id: 'xp-dut-8-16-1', sectionId: 'dut-8-4', type: 'judge', source: STEWART,
    stem: '判断：设 $z=f(u,v)$ 可微，则无论 $u,v$ 是自变量还是中间变量，全微分总可写成 $\\mathrm{d}z=\\dfrac{\\partial z}{\\partial u}\\mathrm{d}u+\\dfrac{\\partial z}{\\partial v}\\mathrm{d}v$。',
    options: ['正确', '错误'],
    hint: ['回忆全微分形式不变性的内容。'],
    answer: ['当 $u,v$ 是中间变量时，由链式法则展开后重新组合，仍得 $\\mathrm{d}z=\\dfrac{\\partial z}{\\partial u}\\mathrm{d}u+\\dfrac{\\partial z}{\\partial v}\\mathrm{d}v$，与 $u,v$ 为自变量时形式完全一致，这就是全微分形式的不变性。判断为「正确」。'],
  },
  {
    id: 'xp-dut-8-16-2', sectionId: 'dut-8-4', type: 'blank', source: TJ, difficulty: 'advanced',
    stem: '设 $z=u^{2}+uv$，而 $u=x+y$，$v=x-y$，利用全微分形式的不变性求 $\\left.\\dfrac{\\partial z}{\\partial x}\\right|_{(1,1)}=$',
    correct: '6', answerLatex: '6',
    hint: ['先求 $\\mathrm{d}z=(2u+v)\\mathrm{d}u+u\\,\\mathrm{d}v$。', '代入 $\\mathrm{d}u=\\mathrm{d}x+\\mathrm{d}y$，$\\mathrm{d}v=\\mathrm{d}x-\\mathrm{d}y$，合并后 $\\mathrm{d}x$ 的系数即 $\\dfrac{\\partial z}{\\partial x}$。'],
    answer: ['$\\mathrm{d}z=(2u+v)\\mathrm{d}u+u\\,\\mathrm{d}v=(2u+v)(\\mathrm{d}x+\\mathrm{d}y)+u(\\mathrm{d}x-\\mathrm{d}y)=(3u+v)\\mathrm{d}x+(u+v)\\mathrm{d}y$。', '故 $\\dfrac{\\partial z}{\\partial x}=3u+v=3(x+y)+(x-y)=4x+2y$。', '在 $(1,1)$ 处得 $4+2=6$。（验证：$z=2x^{2}+2xy$，$z_{x}=4x+2y$，一致。）'],
  },
  {
    id: 'xp-dut-8-16-3', sectionId: 'dut-8-4', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '利用全微分形式的不变性求偏导数：先求 $\\mathrm{d}z$ 并按 $\\mathrm{d}x$、$\\mathrm{d}y$ 合并成 $\\mathrm{d}z=A\\,\\mathrm{d}x+B\\,\\mathrm{d}y$，则',
    options: ['$\\dfrac{\\partial z}{\\partial x}=B$，$\\dfrac{\\partial z}{\\partial y}=A$', '$\\dfrac{\\partial z}{\\partial x}=A+B$', '$\\dfrac{\\partial z}{\\partial x}=A$，$\\dfrac{\\partial z}{\\partial y}=B$', '$\\dfrac{\\partial z}{\\partial x}=A-B$'], correct: 'C',
    hint: ['对照全微分的定义式 $\\mathrm{d}z=\\dfrac{\\partial z}{\\partial x}\\mathrm{d}x+\\dfrac{\\partial z}{\\partial y}\\mathrm{d}y$。'],
    answer: ['由全微分的定义，$\\mathrm{d}x$ 前的系数就是 $\\dfrac{\\partial z}{\\partial x}$，$\\mathrm{d}y$ 前的系数就是 $\\dfrac{\\partial z}{\\partial y}$。', '故 $\\dfrac{\\partial z}{\\partial x}=A$，$\\dfrac{\\partial z}{\\partial y}=B$。选 C。'],
  },

  // dut-8-17 一个方程所确定的隐函数及其求导
  {
    id: 'xp-dut-8-17-1', sectionId: 'dut-8-5', type: 'choice', source: TJ, difficulty: 'basic',
    stem: '设方程 $F(x,y)=0$ 在点 $(x_{0},y_{0})$ 的某邻域内满足隐函数存在定理的条件（$F_{y}(x_{0},y_{0})\\ne 0$），确定隐函数 $y=f(x)$，则 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=$',
    options: ['$\\dfrac{F_{x}}{F_{y}}$', '$-\\dfrac{F_{y}}{F_{x}}$', '$\\dfrac{F_{y}}{F_{x}}$', '$-\\dfrac{F_{x}}{F_{y}}$'], correct: 'D',
    hint: ['把 $y=f(x)$ 代入方程，两端对 $x$ 求导：$F_{x}+F_{y}\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=0$。'],
    answer: ['由 $F[x,f(x)]\\equiv 0$ 两端对 $x$ 求导得 $F_{x}+F_{y}\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=0$。', '因 $F_{y}\\ne 0$，解得 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=-\\dfrac{F_{x}}{F_{y}}$。选 D。'],
  },
  {
    id: 'xp-dut-8-17-2', sectionId: 'dut-8-5', type: 'blank', source: ECNU, difficulty: 'intermediate',
    stem: '设 $x^{2}+2y^{2}+3z^{2}=6$ 确定隐函数 $z=z(x,y)$，则 $\\left.\\dfrac{\\partial z}{\\partial x}\\right|_{(1,1,1)}=$',
    correct: '-1/3', answerLatex: '-\\dfrac{1}{3}',
    hint: ['令 $F(x,y,z)=x^{2}+2y^{2}+3z^{2}-6$，用公式 $\\dfrac{\\partial z}{\\partial x}=-\\dfrac{F_{x}}{F_{z}}$。', '$F_{x}=2x$，$F_{z}=6z$。'],
    answer: ['$F_{x}=2x$，$F_{z}=6z$，故 $\\dfrac{\\partial z}{\\partial x}=-\\dfrac{2x}{6z}=-\\dfrac{x}{3z}$。', '点 $(1,1,1)$ 满足方程（$1+2+3=6$），代入得 $-\\dfrac{1}{3}$。'],
  },
  {
    id: 'xp-dut-8-17-3', sectionId: 'dut-8-5', type: 'solution', source: THOMAS,
    stem: '设方程 $z^{3}-2xz+y=0$ 确定隐函数 $z=z(x,y)$，求 $\\dfrac{\\partial z}{\\partial x}$ 与 $\\dfrac{\\partial z}{\\partial y}$。',
    hint: ['令 $F(x,y,z)=z^{3}-2xz+y$，求三个偏导数后用公式。', '也可用微分法：方程两端取微分，整理出 $\\mathrm{d}z$。'],
    answer: ['令 $F(x,y,z)=z^{3}-2xz+y$，则 $F_{x}=-2z$，$F_{y}=1$，$F_{z}=3z^{2}-2x$。', '当 $F_{z}=3z^{2}-2x\\ne 0$ 时，$\\dfrac{\\partial z}{\\partial x}=-\\dfrac{F_{x}}{F_{z}}=\\dfrac{2z}{3z^{2}-2x}$，$\\dfrac{\\partial z}{\\partial y}=-\\dfrac{F_{y}}{F_{z}}=-\\dfrac{1}{3z^{2}-2x}$。', '另解（微分法）：两端取微分得 $3z^{2}\\mathrm{d}z-2z\\,\\mathrm{d}x-2x\\,\\mathrm{d}z+\\mathrm{d}y=0$，整理得 $\\mathrm{d}z=\\dfrac{2z}{3z^{2}-2x}\\mathrm{d}x-\\dfrac{1}{3z^{2}-2x}\\mathrm{d}y$，系数即两个偏导数。'],
    answerLabel: '详解',
  },

  // dut-8-18 由方程组所确定的隐函数组及其求导
  {
    id: 'xp-dut-8-18-1', sectionId: 'dut-8-5', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '设方程组 $F(x,y,u,v)=0$，$G(x,y,u,v)=0$ 确定隐函数组 $u=u(x,y)$，$v=v(x,y)$，则雅可比行列式 $J=\\dfrac{\\partial(F,G)}{\\partial(u,v)}=$',
    options: ['$\\begin{vmatrix}F_{x} & F_{y}\\\\ G_{x} & G_{y}\\end{vmatrix}$', '$\\begin{vmatrix}F_{u} & F_{v}\\\\ G_{u} & G_{v}\\end{vmatrix}$', '$\\begin{vmatrix}F_{u} & F_{x}\\\\ G_{u} & G_{x}\\end{vmatrix}$', '$\\begin{vmatrix}F_{x} & F_{v}\\\\ G_{x} & G_{v}\\end{vmatrix}$'], correct: 'B',
    hint: ['$\\dfrac{\\partial(F,G)}{\\partial(u,v)}$ 表示 $F,G$ 分别对 $u,v$ 求偏导数排成的行列式。', '隐函数存在定理要求 $J\\ne 0$。'],
    answer: ['由定义，$J=\\dfrac{\\partial(F,G)}{\\partial(u,v)}=\\begin{vmatrix}F_{u} & F_{v}\\\\ G_{u} & G_{v}\\end{vmatrix}$：第一行是 $F$ 对 $u,v$ 的偏导数，第二行是 $G$ 对 $u,v$ 的偏导数。', '其余选项分别是 $\\dfrac{\\partial(F,G)}{\\partial(x,y)}$、$\\dfrac{\\partial(F,G)}{\\partial(u,x)}$、$\\dfrac{\\partial(F,G)}{\\partial(x,v)}$，它们出现在偏导数公式的分子上。选 B。'],
  },
  {
    id: 'xp-dut-8-18-2', sectionId: 'dut-8-5', type: 'judge', source: DUT,
    stem: '判断：求方程组 $F(x,y,u,v)=0$，$G(x,y,u,v)=0$ 所确定的隐函数组的偏导数 $\\dfrac{\\partial u}{\\partial x}$、$\\dfrac{\\partial v}{\\partial x}$ 时，可将两个方程两边都对 $x$ 求导，再解关于 $\\dfrac{\\partial u}{\\partial x}$、$\\dfrac{\\partial v}{\\partial x}$ 的线性方程组。',
    options: ['正确', '错误'],
    hint: ['把 $u=u(x,y)$、$v=v(x,y)$ 代入方程组得恒等式。', '恒等式两边对 $x$ 求导时用链式法则。'],
    answer: ['代入后得恒等式，两边对 $x$ 求导得 $F_{x}+F_{u}\\dfrac{\\partial u}{\\partial x}+F_{v}\\dfrac{\\partial v}{\\partial x}=0$，$G_{x}+G_{u}\\dfrac{\\partial u}{\\partial x}+G_{v}\\dfrac{\\partial v}{\\partial x}=0$。', '当 $J\\ne 0$ 时解此二元一次方程组即得两个偏导数。这正是公式的推导方法，实际计算中掌握此法即可，不必死记行列式公式。判断为「正确」。'],
  },
  {
    id: 'xp-dut-8-18-3', sectionId: 'dut-8-5', type: 'solution', source: STEWART,
    stem: '设方程组 $x=u+v$，$y=u^{2}+v^{2}$（$u\\ne v$）确定隐函数组 $u=u(x,y)$，$v=v(x,y)$，求 $\\dfrac{\\partial u}{\\partial x}$ 与 $\\dfrac{\\partial v}{\\partial x}$。',
    hint: ['两方程两边对 $x$ 求导，注意 $u,v$ 都是 $x,y$ 的函数。', '得 $1=u_{x}+v_{x}$ 与 $0=2uu_{x}+2vv_{x}$，联立求解。'],
    answer: ['两方程两边对 $x$ 求导：$1=\\dfrac{\\partial u}{\\partial x}+\\dfrac{\\partial v}{\\partial x}$，$0=2u\\dfrac{\\partial u}{\\partial x}+2v\\dfrac{\\partial v}{\\partial x}$。', '由第一式 $\\dfrac{\\partial v}{\\partial x}=1-\\dfrac{\\partial u}{\\partial x}$，代入第二式：$u\\dfrac{\\partial u}{\\partial x}+v\\left(1-\\dfrac{\\partial u}{\\partial x}\\right)=0$，即 $(u-v)\\dfrac{\\partial u}{\\partial x}=-v$。', '因 $u\\ne v$，解得 $\\dfrac{\\partial u}{\\partial x}=\\dfrac{v}{v-u}$，$\\dfrac{\\partial v}{\\partial x}=1-\\dfrac{v}{v-u}=\\dfrac{u}{u-v}$。'],
    answerLabel: '详解',
  },

  // dut-8-19 方向导数
  {
    id: 'xp-dut-8-19-1', sectionId: 'dut-8-6', type: 'blank', source: TJ, difficulty: 'intermediate',
    stem: '函数 $z=x^{2}+y^{2}$ 在点 $(1,1)$ 处沿方向 $\\boldsymbol{a}=3\\boldsymbol{i}+4\\boldsymbol{j}$ 的方向导数为',
    correct: '14/5', answerLatex: '\\dfrac{14}{5}', accept: ['2.8'],
    hint: ['先把方向化为单位向量：$e_{l}=\\left(\\dfrac{3}{5},\\dfrac{4}{5}\\right)$。', '$\\dfrac{\\partial z}{\\partial l}=z_{x}\\cos\\alpha+z_{y}\\sin\\alpha$。'],
    answer: ['$z_{x}=2x$，$z_{y}=2y$，在 $(1,1)$ 处均为 $2$。', '$|\\boldsymbol{a}|=5$，方向余弦为 $\\cos\\alpha=\\dfrac{3}{5}$，$\\sin\\alpha=\\dfrac{4}{5}$。', '$\\dfrac{\\partial z}{\\partial l}=2\\times\\dfrac{3}{5}+2\\times\\dfrac{4}{5}=\\dfrac{14}{5}$。'],
  },
  {
    id: 'xp-dut-8-19-2', sectionId: 'dut-8-6', type: 'choice', source: STEWART, difficulty: 'intermediate',
    stem: '函数 $z=x^{2}y$ 在点 $P(1,1)$ 处沿从 $P(1,1)$ 到 $Q(2,2)$ 的方向的方向导数为',
    options: ['$\\dfrac{3\\sqrt{2}}{2}$', '$3$', '$\\dfrac{\\sqrt{2}}{2}$', '$\\dfrac{3}{2}$'], correct: 'A',
    hint: ['$\\overrightarrow{PQ}=(1,1)$，单位化得 $e_{l}=\\left(\\dfrac{1}{\\sqrt{2}},\\dfrac{1}{\\sqrt{2}}\\right)$。', '$z_{x}(1,1)=2$，$z_{y}(1,1)=1$。'],
    answer: ['$z_{x}=2xy$，$z_{y}=x^{2}$，在 $(1,1)$ 处分别为 $2$ 与 $1$。', '$e_{l}=\\left(\\dfrac{1}{\\sqrt{2}},\\dfrac{1}{\\sqrt{2}}\\right)$，故 $\\dfrac{\\partial z}{\\partial l}=2\\times\\dfrac{1}{\\sqrt{2}}+1\\times\\dfrac{1}{\\sqrt{2}}=\\dfrac{3}{\\sqrt{2}}=\\dfrac{3\\sqrt{2}}{2}$。选 A。'],
  },
  {
    id: 'xp-dut-8-19-3', sectionId: 'dut-8-6', type: 'judge', source: ECNU,
    stem: '判断：若 $f(x,y)$ 在一点处沿任何方向的方向导数都存在，则 $f$ 在该点的两个偏导数必存在。',
    options: ['正确', '错误'],
    hint: ['方向导数是单侧极限（$\\rho\\to 0^{+}$），偏导数要求双侧极限。', '考察 $z=\\sqrt{x^{2}+y^{2}}$ 在原点。'],
    answer: ['反例：$z=\\sqrt{x^{2}+y^{2}}$ 在 $(0,0)$ 处沿任一方向 $e_{l}$ 的方向导数都是 $\\lim_{\\rho\\to 0^{+}}\\dfrac{\\rho}{\\rho}=1$，处处存在。', '但 $\\dfrac{\\partial z}{\\partial x}\\Big|_{(0,0)}=\\lim_{\\Delta x\\to 0}\\dfrac{|\\Delta x|}{\\Delta x}$ 不存在（左右极限分别为 $-1$ 与 $1$），同理 $z_{y}(0,0)$ 也不存在。', '方向导数是单侧极限，推不出偏导数存在。判断为「错误」。'],
  },

  // dut-8-20 梯度
  {
    id: 'xp-dut-8-20-1', sectionId: 'dut-8-6', type: 'choice', source: THOMAS, difficulty: 'basic',
    stem: '函数 $z=x^{2}+y^{2}$ 在点 $(1,2)$ 处的梯度 $\\mathrm{grad}\\,z=$',
    options: ['$5$', '$4\\boldsymbol{i}+2\\boldsymbol{j}$', '$\\boldsymbol{i}+2\\boldsymbol{j}$', '$2\\boldsymbol{i}+4\\boldsymbol{j}$'], correct: 'D',
    hint: ['梯度是向量：$\\mathrm{grad}\\,z=z_{x}\\boldsymbol{i}+z_{y}\\boldsymbol{j}$。', '$z_{x}=2x$，$z_{y}=2y$，代入 $(1,2)$。'],
    answer: ['$z_{x}=2x$，$z_{y}=2y$，在 $(1,2)$ 处分别为 $2$ 与 $4$。', '故 $\\mathrm{grad}\\,z=2\\boldsymbol{i}+4\\boldsymbol{j}$。梯度是向量而不是数量，第一个选项是标量，不对。选 D。'],
  },
  {
    id: 'xp-dut-8-20-2', sectionId: 'dut-8-6', type: 'blank', source: DUT, difficulty: 'basic',
    stem: '函数 $z=x^{2}+y^{2}$ 在点 $(3,4)$ 处方向导数的最大值为',
    correct: '10', answerLatex: '10',
    hint: ['方向导数的最大值等于梯度的模 $|\\mathrm{grad}\\,z|$。', '在 $(3,4)$ 处 $\\mathrm{grad}\\,z=(6,8)$。'],
    answer: ['沿梯度方向方向导数最大，最大值为 $|\\mathrm{grad}\\,z|$。', '在 $(3,4)$ 处 $\\mathrm{grad}\\,z=(2x,2y)=(6,8)$，$|\\mathrm{grad}\\,z|=\\sqrt{36+64}=10$。'],
  },
  {
    id: 'xp-dut-8-20-3', sectionId: 'dut-8-6', type: 'judge', source: PK,
    stem: '判断：函数在一点的梯度方向是函数在该点增加最快的方向，梯度的模等于该点方向导数的最大值。',
    options: ['正确', '错误'],
    hint: ['$\\dfrac{\\partial z}{\\partial l}=|\\mathrm{grad}\\,z|\\cos\\theta$，$\\theta$ 为梯度与方向的夹角。'],
    answer: ['由 $\\dfrac{\\partial z}{\\partial l}=\\mathrm{grad}\\,z\\cdot e_{l}=|\\mathrm{grad}\\,z|\\cos\\theta$，当 $\\theta=0$（方向与梯度同向）时方向导数取最大值 $|\\mathrm{grad}\\,z|$。', '故梯度方向是函数增加最快的方向，其模为方向导数的最大值。判断为「正确」。'],
  },

  // dut-8-21 二元函数的极值
  {
    id: 'xp-dut-8-21-1', sectionId: 'dut-8-7', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '设 $(x_{0},y_{0})$ 是 $z=f(x,y)$ 的驻点，$f$ 有连续的二阶偏导数，记 $A=f_{xx}(x_{0},y_{0})$，$B=f_{xy}(x_{0},y_{0})$，$C=f_{yy}(x_{0},y_{0})$。若 $AC-B^{2}<0$，则 $f$ 在 $(x_{0},y_{0})$ 处',
    options: ['有极大值', '有极小值', '没有极值', '可能有极值也可能没有极值，需另作讨论'], correct: 'C',
    hint: ['回忆极值的充分条件（$AC-B^{2}$ 判别法）的三种情形。', '$AC-B^{2}=0$ 时才不能判定。'],
    answer: ['由定理 2：$AC-B^{2}>0$ 时有极值（$A<0$ 极大，$A>0$ 极小）；$AC-B^{2}<0$ 时没有极值；$AC-B^{2}=0$ 时不能判定。', '题设 $AC-B^{2}<0$，故没有极值（此时驻点是鞍点，如 $z=xy$ 在原点）。选 C。'],
  },
  {
    id: 'xp-dut-8-21-2', sectionId: 'dut-8-7', type: 'judge', source: ECNU,
    stem: '判断：若 $(x_{0},y_{0})$ 是函数 $z=f(x,y)$ 的驻点，则 $f$ 在该点必取得极值。',
    options: ['正确', '错误'],
    hint: ['驻点只满足必要条件 $f_{x}=f_{y}=0$。', '考察 $z=xy$ 在 $(0,0)$ 处。'],
    answer: ['反例：$z=xy$ 在 $(0,0)$ 处 $f_{x}=y=0$，$f_{y}=x=0$，是驻点。', '但在原点的任一邻域内既有使 $z>0$ 的点（第一、三象限）又有使 $z<0$ 的点（第二、四象限），而 $z(0,0)=0$，故不取极值。', '具有偏导数的函数极值点必是驻点，但驻点不一定是极值点。判断为「错误」。'],
  },
  {
    id: 'xp-dut-8-21-3', sectionId: 'dut-8-7', type: 'solution', source: STEWART,
    stem: '求函数 $f(x,y)=x^{3}+y^{3}-3xy$ 的极值。',
    hint: ['解 $f_{x}=3x^{2}-3y=0$，$f_{y}=3y^{2}-3x=0$ 求驻点。', '对每个驻点算 $A=f_{xx}$，$B=f_{xy}$，$C=f_{yy}$，用 $AC-B^{2}$ 判别。'],
    answer: ['由 $f_{x}=3x^{2}-3y=0$ 得 $y=x^{2}$，代入 $f_{y}=3y^{2}-3x=0$ 得 $x^{4}=x$，即 $x=0$ 或 $x=1$，驻点为 $(0,0)$ 与 $(1,1)$。', '$A=f_{xx}=6x$，$B=f_{xy}=-3$，$C=f_{yy}=6y$。', '在 $(0,0)$ 处：$AC-B^{2}=0-9=-9<0$，不是极值点。', '在 $(1,1)$ 处：$AC-B^{2}=36-9=27>0$ 且 $A=6>0$，故有极小值 $f(1,1)=1+1-3=-1$。', '综上，极小值为 $-1$，无极大值。'],
    answerLabel: '详解',
  },

  // dut-8-22 二元函数的最值问题
  {
    id: 'xp-dut-8-22-1', sectionId: 'dut-8-7', type: 'blank', source: THOMAS, difficulty: 'advanced',
    stem: '函数 $z=x^{2}+2y^{2}$ 在有界闭区域 $D=\\{(x,y)\\mid x^{2}+y^{2}\\le 1\\}$ 上的最大值为',
    correct: '2', answerLatex: '2',
    hint: ['先求 $D$ 内驻点处的函数值，再求边界上的最值，最后比较。', '边界上 $x^{2}=1-y^{2}$，代入得 $z=1+y^{2}$（$-1\\le y\\le 1$）。'],
    answer: ['$D$ 内：$z_{x}=2x=0$，$z_{y}=4y=0$ 得驻点 $(0,0)$，$z(0,0)=0$。', '边界 $x^{2}+y^{2}=1$ 上：$z=1-y^{2}+2y^{2}=1+y^{2}$，$-1\\le y\\le 1$，最大值为 $2$（在 $(0,\\pm 1)$ 处），最小值为 $1$。', '比较 $0$、$1$、$2$，得 $D$ 上最大值为 $2$（最小值为 $0$）。'],
  },
  {
    id: 'xp-dut-8-22-2', sectionId: 'dut-8-7', type: 'choice', source: PK, difficulty: 'basic',
    stem: '设 $f(x,y)$ 在有界闭区域 $D$ 上连续、偏导数存在且只有有限个驻点，求 $f$ 在 $D$ 上的最大值与最小值的一般方法是',
    options: ['只需求出 $D$ 内所有驻点处的函数值并比较', '只需求出 $D$ 的边界上的最大值与最小值', '只需求出 $D$ 内所有极值并比较', '比较 $D$ 内所有驻点处的函数值与 $D$ 的边界上的最大值、最小值'], correct: 'D',
    hint: ['最值点可能在 $D$ 内部（驻点），也可能在边界上。'],
    answer: ['有界闭区域上连续函数必取得最值，最值点或在 $D$ 内（此时是驻点）或在边界上。', '故须把 $D$ 内所有驻点处的函数值与边界上的最大、最小值一起比较，最大者为最大值，最小者为最小值。选 D。'],
  },
  {
    id: 'xp-dut-8-22-3', sectionId: 'dut-8-7', type: 'solution', source: DUT,
    stem: '要造一个容积为 $4\\ \\text{m}^{3}$ 的无盖长方体水池，问长、宽、高各取多少时，所用材料（表面积）最省？',
    hint: ['设长 $x$、宽 $y$，则高为 $\\dfrac{4}{xy}$，表面积 $S=xy+\\dfrac{8}{x}+\\dfrac{8}{y}$。', '解 $S_{x}=0$，$S_{y}=0$，由实际意义断定唯一驻点即最小值点。'],
    answer: ['设长、宽分别为 $x\\ \\text{m}$、$y\\ \\text{m}$，则高为 $\\dfrac{4}{xy}\\ \\text{m}$，无盖水池表面积 $S=xy+2x\\cdot\\dfrac{4}{xy}+2y\\cdot\\dfrac{4}{xy}=xy+\\dfrac{8}{x}+\\dfrac{8}{y}$（$x>0$，$y>0$）。', '令 $S_{x}=y-\\dfrac{8}{x^{2}}=0$，$S_{y}=x-\\dfrac{8}{y^{2}}=0$，解得唯一驻点 $x=y=2$，此时高为 $\\dfrac{4}{4}=1$。', '由实际问题知最小表面积一定存在且在开区域 $x>0,y>0$ 内取得，驻点唯一，故长、宽均为 $2\\ \\text{m}$、高为 $1\\ \\text{m}$ 时材料最省，此时 $S=4+4+4=12\\ \\text{m}^{2}$。'],
    answerLabel: '详解',
  },

  // dut-8-23 条件极值
  {
    id: 'xp-dut-8-23-1', sectionId: 'dut-8-7', type: 'choice', source: PK, difficulty: 'basic',
    stem: '用拉格朗日乘数法求 $z=f(x,y)$ 在附加条件 $\\varphi(x,y)=0$ 下的可能极值点，所作的拉格朗日函数为',
    options: ['$L(x,y,\\lambda)=f(x,y)+\\lambda\\varphi(x,y)$', '$L(x,y,\\lambda)=f(x,y)\\varphi(x,y)$', '$L(x,y,\\lambda)=f(x,y)+\\varphi(x,y)$', '$L(x,y,\\lambda)=\\lambda f(x,y)+\\varphi(x,y)$'], correct: 'A',
    hint: ['拉格朗日函数 = 目标函数 + 乘子 × 约束函数。', '令 $L_{x}=L_{y}=L_{\\lambda}=0$，其中 $L_{\\lambda}=0$ 恰好还原约束条件。'],
    answer: ['拉格朗日函数为 $L(x,y,\\lambda)=f(x,y)+\\lambda\\varphi(x,y)$，$\\lambda$ 称为拉格朗日乘子。', '令 $L_{x}=f_{x}+\\lambda\\varphi_{x}=0$，$L_{y}=f_{y}+\\lambda\\varphi_{y}=0$，$L_{\\lambda}=\\varphi(x,y)=0$，解出的 $(x_{0},y_{0})$ 即可能极值点。选 A。'],
  },
  {
    id: 'xp-dut-8-23-2', sectionId: 'dut-8-7', type: 'blank', source: ECNU, difficulty: 'basic',
    stem: '函数 $z=x^{2}+y^{2}$ 在条件 $x+y=2$ 下的极小值为',
    correct: '2', answerLatex: '2',
    hint: ['作 $L=x^{2}+y^{2}+\\lambda(x+y-2)$，令三个偏导数为零。', '也可由条件得 $y=2-x$，化为一元函数 $z=x^{2}+(2-x)^{2}$。'],
    answer: ['作 $L(x,y,\\lambda)=x^{2}+y^{2}+\\lambda(x+y-2)$，令 $L_{x}=2x+\\lambda=0$，$L_{y}=2y+\\lambda=0$，$L_{\\lambda}=x+y-2=0$。', '由前两式 $x=y$，代入约束得 $x=y=1$，唯一可能极值点。', '由问题本身知极小值存在（直线上到原点距离的平方有最小值），故极小值为 $z=1+1=2$。'],
  },
  {
    id: 'xp-dut-8-23-3', sectionId: 'dut-8-7', type: 'solution', source: STEWART,
    stem: '把正数 $a$ 分成三个正数之和，使它们的乘积最大，并用拉格朗日乘数法求出最大乘积。',
    hint: ['设三个正数为 $x,y,z$，目标 $u=xyz$，约束 $x+y+z=a$。', '作 $L=xyz+\\lambda(x+y+z-a)$，由对称性猜 $x=y=z$ 并验证。'],
    answer: ['设三个正数为 $x,y,z$，求 $u=xyz$ 在条件 $x+y+z=a$（$x,y,z>0$）下的最大值。', '作 $L(x,y,z,\\lambda)=xyz+\\lambda(x+y+z-a)$，令 $L_{x}=yz+\\lambda=0$，$L_{y}=xz+\\lambda=0$，$L_{z}=xy+\\lambda=0$，$x+y+z=a$。', '由前三式 $yz=xz=xy$，因 $x,y,z>0$，得 $x=y=z$，代入约束得 $x=y=z=\\dfrac{a}{3}$。', '这是唯一可能的极值点；由实际问题知最大值一定存在（乘积在闭区域 $x+y+z=a$，$x,y,z\\ge 0$ 上连续，边界上乘积为 $0$），故最大乘积为 $\\left(\\dfrac{a}{3}\\right)^{3}=\\dfrac{a^{3}}{27}$。'],
    answerLabel: '详解',
  },

  // dut-8-24 空间曲线的切线与法平面
  {
    id: 'xp-dut-8-24-1', sectionId: 'dut-8-8', type: 'blank', source: THOMAS, difficulty: 'basic',
    stem: '曲线 $x=t$，$y=t^{2}$，$z=t^{3}$ 在点 $(1,1,1)$ 处的一个切向量为 $(1,a,b)$，则 $a+b=$',
    correct: '5', answerLatex: '5',
    hint: ['点 $(1,1,1)$ 对应参数 $t=1$。', '切向量 $\\boldsymbol{\\tau}=(x\'(t),y\'(t),z\'(t))$。'],
    answer: ['点 $(1,1,1)$ 对应 $t=1$。$x\'(t)=1$，$y\'(t)=2t$，$z\'(t)=3t^{2}$。', '在 $t=1$ 处 $\\boldsymbol{\\tau}=(1,2,3)$，故 $a=2$，$b=3$，$a+b=5$。'],
  },
  {
    id: 'xp-dut-8-24-2', sectionId: 'dut-8-8', type: 'choice', source: TJ, difficulty: 'advanced',
    stem: '曲线 $x=t$，$y=t^{2}$，$z=t^{3}$ 在点 $(1,1,1)$ 处的法平面方程为',
    options: ['$3x+2y+z=6$', '$x+2y+3z=3$', '$x+2y+3z=6$', '$x+y+z=3$'], correct: 'C',
    hint: ['法平面过该点且以切向量为法向量。', '$t=1$ 处切向量 $\\boldsymbol{\\tau}=(1,2,3)$。'],
    answer: ['点 $(1,1,1)$ 对应 $t=1$，切向量 $\\boldsymbol{\\tau}=(1,2t,3t^{2})|_{t=1}=(1,2,3)$。', '法平面以 $\\boldsymbol{\\tau}$ 为法向量：$(x-1)+2(y-1)+3(z-1)=0$，即 $x+2y+3z=6$。选 C。'],
  },
  {
    id: 'xp-dut-8-24-3', sectionId: 'dut-8-8', type: 'solution', source: DUT,
    stem: '求曲线 $\\begin{cases}x^{2}+y^{2}+z^{2}=6,\\\\ x+y+z=0\\end{cases}$ 在点 $(1,1,-2)$ 处的切线方程与法平面方程。',
    hint: ['两方程两边对 $x$ 求导，把 $y,z$ 看作 $x$ 的函数。', '解出 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}$、$\\dfrac{\\mathrm{d}z}{\\mathrm{d}x}$，得切向量 $(1,y\',z\')$。'],
    answer: ['两方程两边对 $x$ 求导：$2x+2y\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}+2z\\dfrac{\\mathrm{d}z}{\\mathrm{d}x}=0$，$1+\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}+\\dfrac{\\mathrm{d}z}{\\mathrm{d}x}=0$。', '代入点 $(1,1,-2)$：$1+\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}-2\\dfrac{\\mathrm{d}z}{\\mathrm{d}x}=0$ 与 $1+\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}+\\dfrac{\\mathrm{d}z}{\\mathrm{d}x}=0$，两式相减得 $-3\\dfrac{\\mathrm{d}z}{\\mathrm{d}x}=0$，故 $\\dfrac{\\mathrm{d}z}{\\mathrm{d}x}=0$，$\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=-1$。', '切向量 $\\boldsymbol{\\tau}=(1,-1,0)$，切线方程为 $\\dfrac{x-1}{1}=\\dfrac{y-1}{-1}=\\dfrac{z+2}{0}$。', '法平面方程为 $(x-1)-(y-1)=0$，即 $x-y=0$。'],
    answerLabel: '详解',
  },

  // dut-8-25 空间曲面的切平面与法线
  {
    id: 'xp-dut-8-25-1', sectionId: 'dut-8-8', type: 'choice', source: THOMAS, difficulty: 'intermediate',
    stem: '曲面 $z=x^{2}+y^{2}$ 在点 $(1,1,2)$ 处的切平面方程为',
    options: ['$2x+2y+z=6$', '$x+y-z=0$', '$2x+2y-z=6$', '$2x+2y-z=2$'], correct: 'D',
    hint: ['显式曲面 $z=f(x,y)$ 的切平面：$f_{x}(x_{0},y_{0})(x-x_{0})+f_{y}(x_{0},y_{0})(y-y_{0})-(z-z_{0})=0$。', '$f_{x}(1,1)=2$，$f_{y}(1,1)=2$。'],
    answer: ['$f_{x}=2x$，$f_{y}=2y$，在 $(1,1)$ 处均为 $2$。', '切平面：$2(x-1)+2(y-1)-(z-2)=0$，即 $2x+2y-z=2$。', '验证：点 $(1,1,2)$ 代入 $2+2-2=2$ 成立。选 D。'],
  },
  {
    id: 'xp-dut-8-25-2', sectionId: 'dut-8-8', type: 'blank', source: STEWART, difficulty: 'basic',
    stem: '曲面 $x^{2}+y^{2}+z^{2}=14$ 在点 $(1,2,3)$ 处的一个法向量为 $(2,4,c)$，则 $c=$',
    correct: '6', answerLatex: '6',
    hint: ['令 $F=x^{2}+y^{2}+z^{2}-14$，法向量 $\\boldsymbol{n}=(F_{x},F_{y},F_{z})$。', '$F_{z}=2z$，在 $(1,2,3)$ 处取值。'],
    answer: ['$F_{x}=2x$，$F_{y}=2y$，$F_{z}=2z$，在 $(1,2,3)$ 处 $\\boldsymbol{n}=(2,4,6)$。', '故 $c=6$。（点满足方程：$1+4+9=14$。）'],
  },
  {
    id: 'xp-dut-8-25-3', sectionId: 'dut-8-8', type: 'judge', source: ECNU,
    stem: '判断：曲面 $z=f(x,y)$ 在点 $(x_{0},y_{0},z_{0})$ 处的一个法向量为 $(f_{x}(x_{0},y_{0}),f_{y}(x_{0},y_{0}),1)$。',
    options: ['正确', '错误'],
    hint: ['令 $F(x,y,z)=z-f(x,y)$，求 $F$ 的三个偏导数。'],
    answer: ['令 $F(x,y,z)=z-f(x,y)$，则 $F_{x}=-f_{x}$，$F_{y}=-f_{y}$，$F_{z}=1$。', '故法向量应为 $(-f_{x}(x_{0},y_{0}),-f_{y}(x_{0},y_{0}),1)$（或其反向 $(f_{x},f_{y},-1)$），前两个分量带负号。', '题中 $(f_{x},f_{y},1)$ 符号错误（除非 $f_{x}=f_{y}=0$）。判断为「错误」。'],
  },

  // ===== 跨教材精选 · 大工第8–9章 多元函数积分学（小节 ID 仍为 dut-9-*）=====
  // dut-9-1 二重积分的概念
  {
    id: 'xp-dut-9-1-1', sectionId: 'dut-9-1', type: 'choice', source: TJ, difficulty: 'basic',
    stem: '在二重积分的定义 $\\iint_{D}f(x,y)\\,\\mathrm{d}\\sigma=\\lim\\limits_{\\lambda\\to 0}\\sum\\limits_{i=1}^{n}f(\\xi_{i},\\eta_{i})\\Delta\\sigma_{i}$ 中，$\\lambda$ 指的是',
    options: ['小闭区域的个数 $n$', '各小闭区域直径的最大值', '各小闭区域面积的最大值', '取点 $(\\xi_{i},\\eta_{i})$ 到原点距离的最大值'], correct: 'B',
    hint: ['定义中令 $\\lambda=\\max\\limits_{1\\le i\\le n}\\{\\lambda(\\Delta\\sigma_{i})\\}$，即各小区域直径的最大值。', '$\\lambda\\to 0$ 保证分割无限加细，而不是仅仅 $n\\to\\infty$。'],
    answer: ['由定义，$\\lambda$ 是各小闭区域直径中的最大值，$\\lambda\\to 0$ 表示分割无限加细。', '注意 $n\\to\\infty$ 并不能保证每个小区域都收缩为点（可能有个别区域始终很大），故必须用直径最大值趋于零来描述。选 B。'],
  },
  {
    id: 'xp-dut-9-1-2', sectionId: 'dut-9-1', type: 'blank', source: DUT, difficulty: 'basic',
    stem: '设 $D=\\{(x,y)\\mid 0\\le x\\le 2,\\ 0\\le y\\le 3\\}$，由二重积分的几何意义，$\\iint_{D}2\\,\\mathrm{d}\\sigma=$',
    correct: '12', answerLatex: '12',
    hint: ['$f(x,y)=2\\ge 0$ 时，二重积分表示以 $D$ 为底、$z=2$ 为顶的曲顶（此处为平顶）柱体的体积。', '体积 $=$ 底面积 $\\times$ 高。'],
    answer: ['$D$ 是边长为 $2$ 与 $3$ 的矩形，面积为 $6$。', '被积函数恒为 $2$，积分表示底为 $D$、高为 $2$ 的平顶柱体体积：$\\iint_{D}2\\,\\mathrm{d}\\sigma=2\\times 6=12$。'],
  },
  {
    id: 'xp-dut-9-1-3', sectionId: 'dut-9-1', type: 'judge', source: ECNU,
    stem: '判断：只要 $f(x,y)$ 在有界闭区域 $D$ 上有界，$f$ 在 $D$ 上的二重积分就一定存在。',
    options: ['正确', '错误'],
    hint: ['有界只是定义的前提，还要求积分和的极限存在。', '考察二元狄利克雷型函数：两坐标均为有理点时取 $1$，否则取 $0$。'],
    answer: ['反例：设 $D=[0,1]\\times[0,1]$，$f(x,y)=1$（$x,y$ 均为有理数），否则 $f(x,y)=0$，$f$ 在 $D$ 上有界。', '每个小区域内既含两坐标均为有理数的点，也含其他点：取点全取前者时积分和为 $1$，全取后者时积分和为 $0$，极限不存在，故不可积。', '连续是可积的充分条件，有界不是。判断为「错误」。'],
  },

  // dut-9-2 二重积分的性质
  {
    id: 'xp-dut-9-2-1', sectionId: 'dut-9-1', type: 'choice', source: STEWART, difficulty: 'intermediate',
    stem: '设 $D=\\{(x,y)\\mid x^{2}+y^{2}\\le 1\\}$，$I_{1}=\\iint_{D}(x^{2}+y^{2})\\,\\mathrm{d}\\sigma$，$I_{2}=\\iint_{D}(x^{2}+y^{2})^{2}\\,\\mathrm{d}\\sigma$，则',
    options: ['$I_{1}<I_{2}$', '$I_{1}=I_{2}$', '$I_{1}>I_{2}$', '无法比较大小'], correct: 'C',
    hint: ['在 $D$ 上 $0\\le x^{2}+y^{2}\\le 1$。', '当 $0\\le t\\le 1$ 时 $t^{2}\\le t$，再用保序性。'],
    answer: ['在 $D$ 上记 $t=x^{2}+y^{2}\\in[0,1]$，则 $t^{2}\\le t$，即 $(x^{2}+y^{2})^{2}\\le x^{2}+y^{2}$，且在 $D$ 的内部严格小于。', '由保序性（连续且不恒等时积分严格保序），$I_{2}<I_{1}$，即 $I_{1}>I_{2}$。选 C。'],
  },
  {
    id: 'xp-dut-9-2-2', sectionId: 'dut-9-1', type: 'blank', source: THOMAS, difficulty: 'basic',
    stem: '设 $f(x,y)$ 在 $D=\\{(x,y)\\mid 0\\le x\\le 1,\\ 0\\le y\\le 2\\}$ 上连续，且 $3\\le f(x,y)\\le 5$，则 $\\iint_{D}f(x,y)\\,\\mathrm{d}\\sigma$ 可能取到的最大值为',
    correct: '10', answerLatex: '10',
    hint: ['估值不等式：$m\\sigma\\le\\iint_{D}f\\,\\mathrm{d}\\sigma\\le M\\sigma$，$\\sigma$ 为 $D$ 的面积。', '$f\\equiv 5$ 时上界可以取到。'],
    answer: ['$D$ 的面积 $\\sigma=1\\times 2=2$。由估值不等式 $3\\times 2\\le\\iint_{D}f\\,\\mathrm{d}\\sigma\\le 5\\times 2$，即积分介于 $6$ 与 $10$ 之间。', '当 $f\\equiv 5$（满足条件）时积分恰为 $10$，故最大值为 $10$。'],
  },
  {
    id: 'xp-dut-9-2-3', sectionId: 'dut-9-1', type: 'judge', source: PK,
    stem: '判断：若 $D=D_{1}\\cup D_{2}$，且 $D_{1}$ 与 $D_{2}$ 无公共内点，$f$ 在 $D$ 上可积，则 $\\iint_{D}f\\,\\mathrm{d}\\sigma=\\iint_{D_{1}}f\\,\\mathrm{d}\\sigma+\\iint_{D_{2}}f\\,\\mathrm{d}\\sigma$。',
    options: ['正确', '错误'],
    hint: ['这是二重积分对区域的可加性（性质 3）。', '公共边界面积为零，不影响积分值。'],
    answer: ['由二重积分对积分区域的可加性：把 $D$ 分成无公共内点的 $D_{1}$、$D_{2}$ 时，积分和按所属小区域拆成两部分，取极限即得结论。', '$D_{1}$ 与 $D_{2}$ 的公共边界面积为零，不贡献积分值。判断为「正确」。'],
  },

  // dut-9-3 直角坐标系下二重积分的计算
  {
    id: 'xp-dut-9-3-1', sectionId: 'dut-9-2', type: 'blank', source: TJ, difficulty: 'basic',
    stem: '设 $D=\\{(x,y)\\mid 0\\le x\\le 1,\\ 0\\le y\\le 2\\}$，则 $\\iint_{D}xy\\,\\mathrm{d}\\sigma=$',
    correct: '1', answerLatex: '1',
    hint: ['矩形区域上被积函数可分离变量：$\\iint_{D}xy\\,\\mathrm{d}\\sigma=\\left(\\int_{0}^{1}x\\,\\mathrm{d}x\\right)\\left(\\int_{0}^{2}y\\,\\mathrm{d}y\\right)$。'],
    answer: ['矩形区域上化为二次积分：$\\iint_{D}xy\\,\\mathrm{d}\\sigma=\\int_{0}^{1}x\\,\\mathrm{d}x\\int_{0}^{2}y\\,\\mathrm{d}y$。', '$\\int_{0}^{1}x\\,\\mathrm{d}x=\\dfrac{1}{2}$，$\\int_{0}^{2}y\\,\\mathrm{d}y=2$，乘积为 $\\dfrac{1}{2}\\times 2=1$。'],
  },
  {
    id: 'xp-dut-9-3-2', sectionId: 'dut-9-2', type: 'choice', source: ECNU, difficulty: 'intermediate',
    stem: '交换二次积分 $\\int_{0}^{1}\\mathrm{d}x\\int_{x}^{1}f(x,y)\\,\\mathrm{d}y$ 的积分次序，得',
    options: ['$\\int_{0}^{1}\\mathrm{d}y\\int_{y}^{1}f(x,y)\\,\\mathrm{d}x$', '$\\int_{0}^{1}\\mathrm{d}y\\int_{0}^{1}f(x,y)\\,\\mathrm{d}x$', '$\\int_{0}^{1}\\mathrm{d}x\\int_{0}^{x}f(x,y)\\,\\mathrm{d}y$', '$\\int_{0}^{1}\\mathrm{d}y\\int_{0}^{y}f(x,y)\\,\\mathrm{d}x$'], correct: 'D',
    hint: ['先由积分限还原区域：$0\\le x\\le 1$，$x\\le y\\le 1$，即以 $(0,0)$、$(0,1)$、$(1,1)$ 为顶点的三角形。', '改看成 Y 型区域：固定 $y$，看 $x$ 的范围。'],
    answer: ['原积分区域 $D$：$0\\le x\\le 1$，$x\\le y\\le 1$，是直线 $y=x$、$y=1$、$x=0$ 围成的三角形。', '视为 Y 型区域：$0\\le y\\le 1$，$0\\le x\\le y$，故交换次序后为 $\\int_{0}^{1}\\mathrm{d}y\\int_{0}^{y}f(x,y)\\,\\mathrm{d}x$。选 D。'],
  },
  {
    id: 'xp-dut-9-3-3', sectionId: 'dut-9-2', type: 'solution', source: DUT,
    stem: '计算 $\\iint_{D}xy\\,\\mathrm{d}\\sigma$，其中 $D$ 是由抛物线 $y=x^{2}$ 与直线 $y=x$ 所围成的闭区域。',
    hint: ['先求交点：$x^{2}=x$ 得 $x=0,1$，在 $0\\le x\\le 1$ 上 $x^{2}\\le x$。', '视 $D$ 为 X 型区域：$0\\le x\\le 1$，$x^{2}\\le y\\le x$，先对 $y$ 积分。'],
    answer: ['由 $x^{2}=x$ 得交点 $(0,0)$ 与 $(1,1)$，且在 $[0,1]$ 上 $x^{2}\\le x$，故 $D$：$0\\le x\\le 1$，$x^{2}\\le y\\le x$。', '$\\iint_{D}xy\\,\\mathrm{d}\\sigma=\\int_{0}^{1}x\\,\\mathrm{d}x\\int_{x^{2}}^{x}y\\,\\mathrm{d}y=\\int_{0}^{1}x\\cdot\\dfrac{y^{2}}{2}\\Big|_{x^{2}}^{x}\\,\\mathrm{d}x=\\dfrac{1}{2}\\int_{0}^{1}(x^{3}-x^{5})\\,\\mathrm{d}x$。', '$=\\dfrac{1}{2}\\left(\\dfrac{1}{4}-\\dfrac{1}{6}\\right)=\\dfrac{1}{2}\\times\\dfrac{1}{12}=\\dfrac{1}{24}$。'],
    answerLabel: '详解',
  },

  // dut-9-4 极坐标系下二重积分的计算
  {
    id: 'xp-dut-9-4-1', sectionId: 'dut-9-2', type: 'choice', source: STEWART, difficulty: 'basic',
    stem: '在极坐标系下，二重积分的面积微元 $\\mathrm{d}\\sigma=$',
    options: ['$r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta$', '$\\mathrm{d}r\\,\\mathrm{d}\\theta$', '$r^{2}\\,\\mathrm{d}r\\,\\mathrm{d}\\theta$', '$\\dfrac{1}{r}\\,\\mathrm{d}r\\,\\mathrm{d}\\theta$'], correct: 'A',
    hint: ['用同心圆与射线划分区域，小区域近似为边长 $\\mathrm{d}r$ 与弧长 $r\\,\\mathrm{d}\\theta$ 的小矩形。'],
    answer: ['小区域的两条边分别为径向长 $\\mathrm{d}r$ 与圆弧长 $r\\,\\mathrm{d}\\theta$，面积近似为二者之积。', '故 $\\mathrm{d}\\sigma=r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta$，即 $\\iint_{D}f(x,y)\\,\\mathrm{d}\\sigma=\\iint_{D}f(r\\cos\\theta,r\\sin\\theta)\\,r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta$。选 A。'],
  },
  {
    id: 'xp-dut-9-4-2', sectionId: 'dut-9-2', type: 'choice', source: THOMAS, difficulty: 'intermediate',
    stem: '设 $D=\\{(x,y)\\mid x^{2}+y^{2}\\le 1\\}$，则 $\\iint_{D}e^{-(x^{2}+y^{2})}\\,\\mathrm{d}\\sigma=$',
    options: ['$2\\pi(1-e^{-1})$', '$\\pi(e-1)$', '$\\pi(1-e^{-1})$', '$\\dfrac{\\pi}{2}(1-e^{-1})$'], correct: 'C',
    hint: ['极点在 $D$ 内部：$0\\le\\theta\\le 2\\pi$，$0\\le r\\le 1$。', '$\\int_{0}^{1}e^{-r^{2}}r\\,\\mathrm{d}r$ 用凑微分 $r\\,\\mathrm{d}r=\\dfrac{1}{2}\\mathrm{d}(r^{2})$。'],
    answer: ['化为极坐标：$\\iint_{D}e^{-(x^{2}+y^{2})}\\,\\mathrm{d}\\sigma=\\int_{0}^{2\\pi}\\mathrm{d}\\theta\\int_{0}^{1}e^{-r^{2}}r\\,\\mathrm{d}r$。', '$\\int_{0}^{1}e^{-r^{2}}r\\,\\mathrm{d}r=-\\dfrac{1}{2}e^{-r^{2}}\\Big|_{0}^{1}=\\dfrac{1}{2}(1-e^{-1})$。', '故原式 $=2\\pi\\times\\dfrac{1}{2}(1-e^{-1})=\\pi(1-e^{-1})$。选 C。'],
  },
  {
    id: 'xp-dut-9-4-3', sectionId: 'dut-9-2', type: 'solution', source: PK,
    stem: '求由旋转抛物面 $z=x^{2}+y^{2}$ 与平面 $z=1$ 所围立体的体积。',
    hint: ['立体在 $xOy$ 面上的投影为 $D$：$x^{2}+y^{2}\\le 1$，体积 $V=\\iint_{D}(1-x^{2}-y^{2})\\,\\mathrm{d}\\sigma$。', '投影是圆域、被积函数含 $x^{2}+y^{2}$，用极坐标。'],
    answer: ['由 $x^{2}+y^{2}=1$ 知投影区域 $D$：$x^{2}+y^{2}\\le 1$，立体上方为 $z=1$、下方为 $z=x^{2}+y^{2}$，故 $V=\\iint_{D}(1-x^{2}-y^{2})\\,\\mathrm{d}\\sigma$。', '用极坐标：$V=\\int_{0}^{2\\pi}\\mathrm{d}\\theta\\int_{0}^{1}(1-r^{2})r\\,\\mathrm{d}r=2\\pi\\int_{0}^{1}(r-r^{3})\\,\\mathrm{d}r$。', '$=2\\pi\\left(\\dfrac{1}{2}-\\dfrac{1}{4}\\right)=2\\pi\\times\\dfrac{1}{4}=\\dfrac{\\pi}{2}$。'],
    answerLabel: '详解',
  },

  // dut-9-5 三重积分的概念
  {
    id: 'xp-dut-9-5-1', sectionId: 'dut-9-3', type: 'choice', source: TJ, difficulty: 'basic',
    stem: '设空间物体占有闭区域 $\\Omega$，在点 $(x,y,z)$ 处的体密度为连续函数 $\\rho(x,y,z)$，则该物体的质量 $M=$',
    options: ['$\\iiint_{\\Omega}\\rho(x,y,z)\\,\\mathrm{d}v$', '$\\iint_{\\Omega}\\rho(x,y,z)\\,\\mathrm{d}\\sigma$', '$\\iiint_{\\Omega}\\mathrm{d}v$', '$\\iiint_{\\Omega}\\rho^{2}(x,y,z)\\,\\mathrm{d}v$'], correct: 'A',
    hint: ['质量 $=$ 密度 $\\times$ 体积的微元求和取极限：$\\Delta M\\approx\\rho(\\xi,\\eta,\\zeta)\\Delta v$。', '$\\iiint_{\\Omega}\\mathrm{d}v$ 是体积（密度恒为 $1$ 的情形）。'],
    answer: ['分割 $\\Omega$ 为小块，近似 $\\Delta M_{i}\\approx\\rho(\\xi_{i},\\eta_{i},\\zeta_{i})\\Delta v_{i}$，求和取极限得 $M=\\iiint_{\\Omega}\\rho(x,y,z)\\,\\mathrm{d}v$。', '这是三重积分的物理意义；$\\iiint_{\\Omega}\\mathrm{d}v$ 表示 $\\Omega$ 的体积，是其几何意义。选 A。'],
  },
  {
    id: 'xp-dut-9-5-2', sectionId: 'dut-9-3', type: 'judge', source: ECNU,
    stem: '判断：直角坐标系中三重积分的体积元素 $\\mathrm{d}v=\\mathrm{d}x\\,\\mathrm{d}y\\,\\mathrm{d}z$；且若 $f(x,y,z)$ 在有界闭区域 $\\Omega$ 上连续，则 $f$ 在 $\\Omega$ 上必可积。',
    options: ['正确', '错误'],
    hint: ['用平行于坐标面的平面网分割 $\\Omega$，小长方体体积为 $\\Delta x\\Delta y\\Delta z$。', '连续是可积的充分条件。'],
    answer: ['用三族平行于坐标面的平面分割，小区域是边长 $\\Delta x$、$\\Delta y$、$\\Delta z$ 的小长方体，$\\Delta v=\\Delta x\\Delta y\\Delta z$，故 $\\mathrm{d}v=\\mathrm{d}x\\,\\mathrm{d}y\\,\\mathrm{d}z$。', '且可以证明：有界闭区域上的连续函数必可积。两个论断都成立，判断为「正确」。'],
  },
  {
    id: 'xp-dut-9-5-3', sectionId: 'dut-9-3', type: 'blank', source: DUT, difficulty: 'basic',
    stem: '设 $\\Omega=\\{(x,y,z)\\mid 0\\le x\\le 1,\\ 0\\le y\\le 2,\\ 0\\le z\\le 3\\}$，由三重积分的几何意义，$\\iiint_{\\Omega}\\mathrm{d}v=$',
    correct: '6', answerLatex: '6',
    hint: ['被积函数为 $1$ 时，三重积分等于区域 $\\Omega$ 的体积。', '$\\Omega$ 是长方体。'],
    answer: ['$\\iiint_{\\Omega}\\mathrm{d}v$ 表示 $\\Omega$ 的体积。', '$\\Omega$ 是棱长为 $1$、$2$、$3$ 的长方体，体积 $=1\\times 2\\times 3=6$。'],
  },

  // dut-9-6 直角坐标系下三重积分的计算
  {
    id: 'xp-dut-9-6-1', sectionId: 'dut-9-3', type: 'choice', source: THOMAS, difficulty: 'intermediate',
    stem: '设 $\\Omega$ 在 $xOy$ 面上的投影为 $D_{xy}$，$\\Omega$ 的下、上边界曲面分别为 $z=z_{1}(x,y)$ 与 $z=z_{2}(x,y)$。用投影法（先一后二）计算 $\\iiint_{\\Omega}f(x,y,z)\\,\\mathrm{d}v$，正确的化法是',
    options: ['$\\int_{z_{1}}^{z_{2}}\\mathrm{d}z\\iint_{D_{xy}}f(x,y,z)\\,\\mathrm{d}x\\mathrm{d}y$', '$\\iint_{D_{xy}}f(x,y,z)\\,\\mathrm{d}x\\mathrm{d}y\\cdot(z_{2}-z_{1})$', '$\\iint_{D_{xy}}\\mathrm{d}x\\mathrm{d}y\\int_{0}^{z_{2}(x,y)}f(x,y,z)\\,\\mathrm{d}z$', '$\\iint_{D_{xy}}\\mathrm{d}x\\mathrm{d}y\\int_{z_{1}(x,y)}^{z_{2}(x,y)}f(x,y,z)\\,\\mathrm{d}z$'], correct: 'D',
    hint: ['投影法：先固定 $(x,y)$，对 $z$ 从下边界积到上边界，再在投影区域上作二重积分。', '内层积分限 $z_{1}(x,y)$、$z_{2}(x,y)$ 依赖于 $x,y$，不能放到外层。'],
    answer: ['投影法（先一后二）：$\\iiint_{\\Omega}f\\,\\mathrm{d}v=\\iint_{D_{xy}}\\left[\\int_{z_{1}(x,y)}^{z_{2}(x,y)}f(x,y,z)\\,\\mathrm{d}z\\right]\\mathrm{d}x\\mathrm{d}y$。', '内层对 $z$ 积分时上下限是 $x,y$ 的函数，故必须先积 $z$；第一个选项把依赖于 $x,y$ 的限当常数放到外层，错误。选 D。'],
  },
  {
    id: 'xp-dut-9-6-2', sectionId: 'dut-9-3', type: 'blank', source: STEWART, difficulty: 'advanced',
    stem: '设 $\\Omega$ 是由平面 $x+y+z=1$ 与三个坐标面所围成的四面体，则 $\\iiint_{\\Omega}z\\,\\mathrm{d}v=$',
    correct: '1/24', answerLatex: '\\dfrac{1}{24}',
    hint: ['被积函数只含 $z$，用截面法（先二后一）：高度 $z$ 处的截面是直角三角形 $x+y\\le 1-z$（$x,y\\ge 0$）。', '截面面积为 $\\dfrac{(1-z)^{2}}{2}$，再算 $\\int_{0}^{1}z\\cdot\\dfrac{(1-z)^{2}}{2}\\,\\mathrm{d}z$。'],
    answer: ['用截面法：$z\\in[0,1]$，截面 $D_{z}$：$x\\ge 0$，$y\\ge 0$，$x+y\\le 1-z$，面积 $\\dfrac{(1-z)^{2}}{2}$。', '$\\iiint_{\\Omega}z\\,\\mathrm{d}v=\\int_{0}^{1}z\\cdot\\dfrac{(1-z)^{2}}{2}\\,\\mathrm{d}z=\\dfrac{1}{2}\\int_{0}^{1}(z-2z^{2}+z^{3})\\,\\mathrm{d}z$。', '$=\\dfrac{1}{2}\\left(\\dfrac{1}{2}-\\dfrac{2}{3}+\\dfrac{1}{4}\\right)=\\dfrac{1}{2}\\times\\dfrac{1}{12}=\\dfrac{1}{24}$。'],
  },
  {
    id: 'xp-dut-9-6-3', sectionId: 'dut-9-3', type: 'solution', source: PK,
    stem: '用截面法（先二后一）计算 $\\iiint_{\\Omega}z^{2}\\,\\mathrm{d}v$，其中 $\\Omega$ 为球体 $x^{2}+y^{2}+z^{2}\\le 1$。',
    hint: ['被积函数只含 $z$，先固定 $z$，在截面 $D_{z}$：$x^{2}+y^{2}\\le 1-z^{2}$ 上作二重积分。', '$\\iint_{D_{z}}\\mathrm{d}x\\mathrm{d}y$ 就是截面圆的面积 $\\pi(1-z^{2})$。'],
    answer: ['$z\\in[-1,1]$，截面 $D_{z}$：$x^{2}+y^{2}\\le 1-z^{2}$ 是半径 $\\sqrt{1-z^{2}}$ 的圆，面积 $\\pi(1-z^{2})$。', '$\\iiint_{\\Omega}z^{2}\\,\\mathrm{d}v=\\int_{-1}^{1}z^{2}\\left(\\iint_{D_{z}}\\mathrm{d}x\\mathrm{d}y\\right)\\mathrm{d}z=\\pi\\int_{-1}^{1}z^{2}(1-z^{2})\\,\\mathrm{d}z$。', '由偶函数性质 $=2\\pi\\int_{0}^{1}(z^{2}-z^{4})\\,\\mathrm{d}z=2\\pi\\left(\\dfrac{1}{3}-\\dfrac{1}{5}\\right)=2\\pi\\times\\dfrac{2}{15}=\\dfrac{4\\pi}{15}$。'],
    answerLabel: '详解',
  },

  // dut-9-7 柱坐标系下三重积分的计算
  {
    id: 'xp-dut-9-7-1', sectionId: 'dut-9-3', type: 'choice', source: DUT, difficulty: 'basic',
    stem: '在柱坐标系 $(r,\\theta,z)$ 下，三重积分的体积元素 $\\mathrm{d}v=$',
    options: ['$\\mathrm{d}r\\,\\mathrm{d}\\theta\\,\\mathrm{d}z$', '$r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta\\,\\mathrm{d}z$', '$r^{2}\\,\\mathrm{d}r\\,\\mathrm{d}\\theta\\,\\mathrm{d}z$', '$r\\sin\\theta\\,\\mathrm{d}r\\,\\mathrm{d}\\theta\\,\\mathrm{d}z$'], correct: 'B',
    hint: ['柱坐标 = 平面极坐标 $(r,\\theta)$ 加上高度 $z$。', '底面积微元为 $r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta$，再乘高 $\\mathrm{d}z$。'],
    answer: ['柱面坐标与直角坐标的关系为 $x=r\\cos\\theta$，$y=r\\sin\\theta$，$z=z$。', '小柱体体积 $=$ 底面积 $\\times$ 高 $=r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta\\cdot\\mathrm{d}z$，故 $\\mathrm{d}v=r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta\\,\\mathrm{d}z$。选 B。'],
  },
  {
    id: 'xp-dut-9-7-2', sectionId: 'dut-9-3', type: 'blank', source: ECNU, difficulty: 'intermediate',
    stem: '点 $M$ 的直角坐标为 $(1,1,2)$，其柱面坐标为 $(r,\\theta,z)$（$r\\ge 0$，$0\\le\\theta<2\\pi$），则 $r^{2}+z=$',
    correct: '4', answerLatex: '4',
    hint: ['$r=\\sqrt{x^{2}+y^{2}}$ 是点到 $z$ 轴的距离，$z$ 坐标不变。', '$r^{2}=x^{2}+y^{2}=1+1=2$。'],
    answer: ['$r=\\sqrt{x^{2}+y^{2}}=\\sqrt{1+1}=\\sqrt{2}$（此时 $\\theta=\\dfrac{\\pi}{4}$），$z=2$ 不变。', '故 $r^{2}+z=2+2=4$。'],
  },
  {
    id: 'xp-dut-9-7-3', sectionId: 'dut-9-3', type: 'solution', source: STEWART,
    stem: '计算 $\\iiint_{\\Omega}(x^{2}+y^{2})\\,\\mathrm{d}v$，其中 $\\Omega$ 是由旋转抛物面 $z=x^{2}+y^{2}$ 与平面 $z=4$ 所围成的闭区域。',
    hint: ['投影区域为圆域 $x^{2}+y^{2}\\le 4$，被积函数含 $x^{2}+y^{2}$，宜用柱坐标。', '柱坐标下 $\\Omega$：$0\\le\\theta\\le 2\\pi$，$0\\le r\\le 2$，$r^{2}\\le z\\le 4$。'],
    answer: ['柱坐标下 $x^{2}+y^{2}=r^{2}$，$\\Omega$：$0\\le\\theta\\le 2\\pi$，$0\\le r\\le 2$，$r^{2}\\le z\\le 4$，$\\mathrm{d}v=r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta\\,\\mathrm{d}z$。', '$\\iiint_{\\Omega}(x^{2}+y^{2})\\,\\mathrm{d}v=\\int_{0}^{2\\pi}\\mathrm{d}\\theta\\int_{0}^{2}r^{2}\\cdot r\\,\\mathrm{d}r\\int_{r^{2}}^{4}\\mathrm{d}z=2\\pi\\int_{0}^{2}r^{3}(4-r^{2})\\,\\mathrm{d}r$。', '$=2\\pi\\left[r^{4}-\\dfrac{r^{6}}{6}\\right]_{0}^{2}=2\\pi\\left(16-\\dfrac{64}{6}\\right)=2\\pi\\times\\dfrac{16}{3}=\\dfrac{32\\pi}{3}$。'],
    answerLabel: '详解',
  },

  // dut-9-8 对弧长曲线积分的概念与性质
  {
    id: 'xp-dut-9-8-1', sectionId: 'dut-9-4', type: 'choice', source: PK, difficulty: 'basic',
    stem: '设 $L$ 为平面上一条光滑曲线弧，则 $\\int_{L}\\mathrm{d}s=$',
    options: ['$0$', '$1$', '$L$ 两端点间的距离', '$L$ 的弧长'], correct: 'D',
    hint: ['被积函数恒为 $1$ 时，积分和 $\\sum\\Delta s_{i}$ 恰为 $L$ 的弧长。', '这是对弧长曲线积分的几何度量性（性质 3）。'],
    answer: ['由定义，$\\int_{L}\\mathrm{d}s=\\lim\\limits_{\\lambda\\to 0}\\sum\\limits_{i=1}^{n}\\Delta s_{i}$，而 $\\sum\\Delta s_{i}$ 恒等于 $L$ 的弧长 $s$。', '故 $\\int_{L}\\mathrm{d}s=s$，即曲线 $L$ 的弧长（不是弦长）。选 D。'],
  },
  {
    id: 'xp-dut-9-8-2', sectionId: 'dut-9-4', type: 'judge', source: THOMAS,
    stem: '判断：对弧长的曲线积分定义中 $\\Delta s_{i}$ 表示小弧段的弧长，恒为正，因此 $\\int_{L}f(x,y)\\,\\mathrm{d}s$ 与曲线 $L$ 的方向无关。',
    options: ['正确', '错误'],
    hint: ['弧长是几何量，与走向无关。', '对比：对坐标的曲线积分中 $\\Delta x_{i}$、$\\Delta y_{i}$ 带符号，改变方向要变号。'],
    answer: ['定义中 $\\Delta s_{i}$ 是小弧段的弧长，总取正值，积分和与曲线的走向无关，取极限后亦然。', '故第一类曲线积分与方向无关：$\\int_{AB}f\\,\\mathrm{d}s=\\int_{BA}f\\,\\mathrm{d}s$；而第二类曲线积分改变方向要变号，二者形成鲜明对照。判断为「正确」。'],
  },
  {
    id: 'xp-dut-9-8-3', sectionId: 'dut-9-4', type: 'blank', source: TJ, difficulty: 'basic',
    stem: '设 $L$ 为从点 $(0,0)$ 到点 $(3,4)$ 的直线段，则 $\\int_{L}2\\,\\mathrm{d}s=$',
    correct: '10', answerLatex: '10',
    hint: ['常数可提出：$\\int_{L}2\\,\\mathrm{d}s=2\\int_{L}\\mathrm{d}s=2s$。', '线段长 $s=\\sqrt{3^{2}+4^{2}}$。'],
    answer: ['$L$ 的弧长 $s=\\sqrt{(3-0)^{2}+(4-0)^{2}}=5$。', '由线性性与几何度量性，$\\int_{L}2\\,\\mathrm{d}s=2\\int_{L}\\mathrm{d}s=2\\times 5=10$。'],
  },

  // dut-9-9 对弧长曲线积分的计算
  {
    id: 'xp-dut-9-9-1', sectionId: 'dut-9-4', type: 'choice', source: ECNU, difficulty: 'intermediate',
    stem: '设 $L$ 为圆周 $x^{2}+y^{2}=a^{2}$（$a>0$），则 $\\oint_{L}(x^{2}+y^{2})\\,\\mathrm{d}s=$',
    options: ['$2\\pi a^{3}$', '$\\pi a^{3}$', '$2\\pi a^{2}$', '$4\\pi a^{3}$'], correct: 'A',
    hint: ['在 $L$ 上被积函数恒等于 $a^{2}$，可提出积分号。', '$\\oint_{L}\\mathrm{d}s$ 为圆周长 $2\\pi a$。'],
    answer: ['在 $L$ 上 $x^{2}+y^{2}=a^{2}$，故 $\\oint_{L}(x^{2}+y^{2})\\,\\mathrm{d}s=a^{2}\\oint_{L}\\mathrm{d}s$。', '圆周长为 $2\\pi a$，故原式 $=a^{2}\\times 2\\pi a=2\\pi a^{3}$。', '也可参数化 $x=a\\cos t$，$y=a\\sin t$，$\\mathrm{d}s=a\\,\\mathrm{d}t$，$\\int_{0}^{2\\pi}a^{2}\\cdot a\\,\\mathrm{d}t=2\\pi a^{3}$，结果一致。选 A。'],
  },
  {
    id: 'xp-dut-9-9-2', sectionId: 'dut-9-4', type: 'blank', source: DUT, difficulty: 'basic',
    stem: '设 $L$ 为连接点 $(1,0)$ 与点 $(1,2)$ 的直线段，则 $\\int_{L}y\\,\\mathrm{d}s=$',
    correct: '2', answerLatex: '2',
    hint: ['$L$ 上 $x=1$，以 $y$ 为参数（$0\\le y\\le 2$），$\\mathrm{d}s=\\sqrt{1+(x\'(y))^{2}}\\,\\mathrm{d}y=\\mathrm{d}y$。'],
    answer: ['$L$：$x=1$，$0\\le y\\le 2$，$\\mathrm{d}s=\\sqrt{1+0}\\,\\mathrm{d}y=\\mathrm{d}y$。', '$\\int_{L}y\\,\\mathrm{d}s=\\int_{0}^{2}y\\,\\mathrm{d}y=\\dfrac{y^{2}}{2}\\Big|_{0}^{2}=2$。'],
  },
  {
    id: 'xp-dut-9-9-3', sectionId: 'dut-9-4', type: 'solution', source: STEWART,
    stem: '计算 $\\int_{L}\\sqrt{y}\\,\\mathrm{d}s$，其中 $L$ 为抛物线 $y=x^{2}$ 上从点 $(0,0)$ 到点 $(1,1)$ 的一段弧。',
    hint: ['以 $x$ 为参数：$y=x^{2}$，$\\mathrm{d}s=\\sqrt{1+4x^{2}}\\,\\mathrm{d}x$，$\\sqrt{y}=x$（$x\\ge 0$）。', '$\\int_{0}^{1}x\\sqrt{1+4x^{2}}\\,\\mathrm{d}x$ 用凑微分 $\\mathrm{d}(1+4x^{2})=8x\\,\\mathrm{d}x$。'],
    answer: ['$L$：$y=x^{2}$，$0\\le x\\le 1$，$\\mathrm{d}s=\\sqrt{1+(y\')^{2}}\\,\\mathrm{d}x=\\sqrt{1+4x^{2}}\\,\\mathrm{d}x$，且 $\\sqrt{y}=x$。', '$\\int_{L}\\sqrt{y}\\,\\mathrm{d}s=\\int_{0}^{1}x\\sqrt{1+4x^{2}}\\,\\mathrm{d}x=\\dfrac{1}{8}\\int_{0}^{1}\\sqrt{1+4x^{2}}\\,\\mathrm{d}(1+4x^{2})$。', '$=\\dfrac{1}{8}\\times\\dfrac{2}{3}(1+4x^{2})^{3/2}\\Big|_{0}^{1}=\\dfrac{1}{12}(5\\sqrt{5}-1)$。'],
    answerLabel: '详解',
  },

  // dut-9-10 对坐标的曲线积分的概念
  {
    id: 'xp-dut-9-10-1', sectionId: 'dut-9-5', type: 'judge', source: TJ,
    stem: '判断：设 $L^{-}$ 是有向曲线弧 $L$ 的反向曲线弧，则 $\\int_{L^{-}}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=-\\int_{L}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$。',
    options: ['正确', '错误'],
    hint: ['对坐标的曲线积分定义中 $\\Delta x_{i}$、$\\Delta y_{i}$ 是有向小弧段在坐标轴上的投影，带符号。', '方向反转后每个投影都变号。'],
    answer: ['这是对坐标曲线积分的方向性（性质 3）。定义中 $\\Delta x_{i}=x_{i}-x_{i-1}$、$\\Delta y_{i}=y_{i}-y_{i-1}$ 带符号，方向反转后各分点次序颠倒，每个 $\\Delta x_{i}$、$\\Delta y_{i}$ 均变号。', '积分和整体变号，取极限得 $\\int_{L^{-}}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=-\\int_{L}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$。与第一类曲线积分（方向无关）不同。判断为「正确」。'],
  },
  {
    id: 'xp-dut-9-10-2', sectionId: 'dut-9-5', type: 'choice', source: THOMAS, difficulty: 'basic',
    stem: '设变力 $\\boldsymbol{F}(x,y)=P(x,y)\\boldsymbol{i}+Q(x,y)\\boldsymbol{j}$ 沿平面有向光滑曲线弧 $L$ 把质点从起点移到终点，则 $\\boldsymbol{F}$ 所作的功 $W=$',
    options: ['$\\int_{L}[P(x,y)+Q(x,y)]\\,\\mathrm{d}s$', '$\\int_{L}P(x,y)\\,\\mathrm{d}x+Q(x,y)\\,\\mathrm{d}y$', '$\\int_{L}P(x,y)\\,\\mathrm{d}y+Q(x,y)\\,\\mathrm{d}x$', '$\\int_{L}\\sqrt{P^{2}(x,y)+Q^{2}(x,y)}\\,\\mathrm{d}s$'], correct: 'B',
    hint: ['小弧段上近似为常力作功：$\\Delta W\\approx\\boldsymbol{F}\\cdot(\\Delta x,\\Delta y)=P\\Delta x+Q\\Delta y$。', '求和取极限即得对坐标的曲线积分。'],
    answer: ['把 $L$ 分成小弧段，近似 $\\Delta W_{i}\\approx P(\\xi_{i},\\eta_{i})\\Delta x_{i}+Q(\\xi_{i},\\eta_{i})\\Delta y_{i}$。', '求和取极限得 $W=\\int_{L}P(x,y)\\,\\mathrm{d}x+Q(x,y)\\,\\mathrm{d}y$，即向量形式 $W=\\int_{L}\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{r}$。选 B。'],
  },
  {
    id: 'xp-dut-9-10-3', sectionId: 'dut-9-5', type: 'proof', source: PK,
    stem: '用对坐标的曲线积分的定义证明：$\\int_{L}\\mathrm{d}x=x_{B}-x_{A}$，其中 $x_{A}$、$x_{B}$ 分别为有向曲线弧 $L$ 的起点 $A$ 与终点 $B$ 的横坐标。',
    hint: ['取 $P\\equiv 1$，$Q\\equiv 0$，写出积分和 $\\sum\\Delta x_{i}$。', '$\\Delta x_{i}=x_{i}-x_{i-1}$，求和是逐项相消的「望远镜和」。'],
    answer: ['在 $L$ 上依次插入分点 $A=M_{0},M_{1},\\cdots,M_{n}=B$，记 $M_{i}$ 的横坐标为 $x_{i}$，则 $\\Delta x_{i}=x_{i}-x_{i-1}$。', '取 $P\\equiv 1$，积分和 $\\sum\\limits_{i=1}^{n}1\\cdot\\Delta x_{i}=\\sum\\limits_{i=1}^{n}(x_{i}-x_{i-1})=x_{n}-x_{0}=x_{B}-x_{A}$（望远镜求和）。', '积分和恒为常数 $x_{B}-x_{A}$，与分法无关，故 $\\lambda\\to 0$ 时极限存在且 $\\int_{L}\\mathrm{d}x=x_{B}-x_{A}$。证毕。'],
    answerLabel: '证明',
  },

  // dut-9-11 对坐标的曲线积分的计算
  {
    id: 'xp-dut-9-11-1', sectionId: 'dut-9-5', type: 'blank', source: ECNU, difficulty: 'intermediate',
    stem: '设 $L$ 为抛物线 $y=x^{2}$ 上从点 $(0,0)$ 到点 $(1,1)$ 的一段弧，则 $\\int_{L}xy\\,\\mathrm{d}x=$',
    correct: '1/4', answerLatex: '\\dfrac{1}{4}', accept: ['0.25'],
    hint: ['以 $x$ 为参数，把 $y=x^{2}$ 代入被积函数。', '起点对应 $x=0$，终点对应 $x=1$，化为定积分 $\\int_{0}^{1}x^{3}\\,\\mathrm{d}x$。'],
    answer: ['$L$：$y=x^{2}$，$x$ 从起点值 $0$ 变到终点值 $1$。', '$\\int_{L}xy\\,\\mathrm{d}x=\\int_{0}^{1}x\\cdot x^{2}\\,\\mathrm{d}x=\\int_{0}^{1}x^{3}\\,\\mathrm{d}x=\\dfrac{1}{4}$。'],
  },
  {
    id: 'xp-dut-9-11-2', sectionId: 'dut-9-5', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '把对坐标的曲线积分 $\\int_{L}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$ 化为定积分时，设 $L$ 的起点、终点对应的参数值分别为 $\\alpha$、$\\beta$，则',
    options: ['必有 $\\alpha<\\beta$', '必有 $\\alpha>\\beta$', '$\\alpha$ 对应起点、$\\beta$ 对应终点，$\\alpha$ 不一定小于 $\\beta$', '上下限可以任意交换而不改变积分值'], correct: 'C',
    hint: ['公式 $\\int_{L}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=\\int_{\\alpha}^{\\beta}[P x\'(t)+Q y\'(t)]\\,\\mathrm{d}t$ 中下限必须对应起点。', '对比第一类曲线积分：那里要求下限小于上限。'],
    answer: ['对坐标的曲线积分化为定积分时，下限 $\\alpha$ 对应 $L$ 的起点，上限 $\\beta$ 对应终点，$\\alpha$ 不一定小于 $\\beta$——因为 $\\mathrm{d}x$、$\\mathrm{d}y$ 带符号，方向信息已由参数走向体现。', '这与对弧长的曲线积分（$\\mathrm{d}s>0$，要求下限小于上限）不同；交换上下限会使积分变号。选 C。'],
  },
  {
    id: 'xp-dut-9-11-3', sectionId: 'dut-9-5', type: 'solution', source: DUT,
    stem: '计算 $\\int_{L}2xy\\,\\mathrm{d}x+x^{2}\\,\\mathrm{d}y$，其中 $L$ 分别为：(1) 直线 $y=x$；(2) 抛物线 $y=x^{2}$，均从点 $(0,0)$ 到点 $(1,1)$。',
    hint: ['分别把 $y$ 与 $\\mathrm{d}y$ 用 $x$ 表示，化为对 $x$ 从 $0$ 到 $1$ 的定积分。', '(1) $y=x$，$\\mathrm{d}y=\\mathrm{d}x$；(2) $y=x^{2}$，$\\mathrm{d}y=2x\\,\\mathrm{d}x$。'],
    answer: ['(1) $L$：$y=x$，$\\mathrm{d}y=\\mathrm{d}x$，$x$ 从 $0$ 到 $1$：$\\int_{L}=\\int_{0}^{1}(2x\\cdot x+x^{2})\\,\\mathrm{d}x=\\int_{0}^{1}3x^{2}\\,\\mathrm{d}x=1$。', '(2) $L$：$y=x^{2}$，$\\mathrm{d}y=2x\\,\\mathrm{d}x$，$x$ 从 $0$ 到 $1$：$\\int_{L}=\\int_{0}^{1}(2x\\cdot x^{2}+x^{2}\\cdot 2x)\\,\\mathrm{d}x=\\int_{0}^{1}4x^{3}\\,\\mathrm{d}x=1$。', '两条路径的积分值相等，均为 $1$。事实上 $2xy\\,\\mathrm{d}x+x^{2}\\,\\mathrm{d}y=\\mathrm{d}(x^{2}y)$ 是全微分，积分只与端点有关：$x^{2}y\\big|_{(0,0)}^{(1,1)}=1$。'],
    answerLabel: '详解',
  },

  // dut-9-12 两类曲线积分的关系
  {
    id: 'xp-dut-9-12-1', sectionId: 'dut-9-5', type: 'choice', source: STEWART, difficulty: 'basic',
    stem: '设 $L$ 为平面有向光滑曲线弧，$\\alpha(x,y)$、$\\beta(x,y)$ 为 $L$ 在点 $(x,y)$ 处与方向一致的切向量的方向角，则 $\\int_{L}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=$',
    options: ['$\\int_{L}(P\\cos\\beta+Q\\cos\\alpha)\\,\\mathrm{d}s$', '$\\int_{L}(P\\cos\\alpha+Q\\cos\\beta)\\,\\mathrm{d}s$', '$\\int_{L}(P\\cos\\alpha-Q\\cos\\beta)\\,\\mathrm{d}s$', '$\\int_{L}(P+Q)\\,\\mathrm{d}s$'], correct: 'B',
    hint: ['$\\mathrm{d}x=\\cos\\alpha\\,\\mathrm{d}s$，$\\mathrm{d}y=\\cos\\beta\\,\\mathrm{d}s$：有向曲线元 $\\mathrm{d}\\boldsymbol{r}=\\boldsymbol{\\tau}\\,\\mathrm{d}s$。', '$P$ 配 $x$ 方向的方向余弦 $\\cos\\alpha$，$Q$ 配 $y$ 方向的方向余弦 $\\cos\\beta$，不能交叉。'],
    answer: ['由两类曲线积分的关系，$\\int_{L}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=\\int_{L}(P\\cos\\alpha+Q\\cos\\beta)\\,\\mathrm{d}s$，即向量形式 $\\int_{L}\\boldsymbol{A}\\cdot\\mathrm{d}\\boldsymbol{r}=\\int_{L}\\boldsymbol{A}\\cdot\\boldsymbol{\\tau}\\,\\mathrm{d}s$。', '证明思路：设 $L$ 的参数方程为 $x=\\varphi(t)$、$y=\\psi(t)$，两端都化为 $\\int_{\\alpha}^{\\beta}[P\\varphi\'(t)+Q\\psi\'(t)]\\,\\mathrm{d}t$，故相等。选 B。'],
  },
  {
    id: 'xp-dut-9-12-2', sectionId: 'dut-9-5', type: 'blank', source: THOMAS, difficulty: 'basic',
    stem: '设 $L$ 为从点 $(0,0)$ 到点 $(2,0)$ 的直线段（方向沿 $x$ 轴正向），把 $\\int_{L}3x\\,\\mathrm{d}x$ 化为对弧长的曲线积分 $\\int_{L}3x\\cos\\alpha\\,\\mathrm{d}s$，其值 $=$',
    correct: '6', answerLatex: '6',
    hint: ['$L$ 沿 $x$ 轴正向，切向量为 $(1,0)$，故 $\\cos\\alpha=1$，且 $\\mathrm{d}s=\\mathrm{d}x$。', '化为定积分 $\\int_{0}^{2}3x\\,\\mathrm{d}x$。'],
    answer: ['$L$ 的切向量与 $x$ 轴正向一致，$\\cos\\alpha=1$，$\\cos\\beta=0$，$\\mathrm{d}s=\\mathrm{d}x$。', '$\\int_{L}3x\\cos\\alpha\\,\\mathrm{d}s=\\int_{0}^{2}3x\\,\\mathrm{d}x=\\dfrac{3x^{2}}{2}\\Big|_{0}^{2}=6$。'],
  },
  {
    id: 'xp-dut-9-12-3', sectionId: 'dut-9-5', type: 'solution', source: ECNU,
    stem: '设 $L$ 为抛物线 $y=x^{2}$ 上从点 $(0,0)$ 到点 $(1,1)$ 的一段弧，把 $\\int_{L}xy\\,\\mathrm{d}x+x\\,\\mathrm{d}y$ 化为对弧长的曲线积分并计算其值。',
    hint: ['以 $x$ 为参数，切向量为 $(1,2x)$，故 $\\cos\\alpha=\\dfrac{1}{\\sqrt{1+4x^{2}}}$，$\\cos\\beta=\\dfrac{2x}{\\sqrt{1+4x^{2}}}$。', '$\\mathrm{d}s=\\sqrt{1+4x^{2}}\\,\\mathrm{d}x$，根式恰好约去。'],
    answer: ['$L$：$y=x^{2}$，$x$ 从 $0$ 到 $1$，切向量 $(1,2x)$ 与 $L$ 方向一致，$\\cos\\alpha=\\dfrac{1}{\\sqrt{1+4x^{2}}}$，$\\cos\\beta=\\dfrac{2x}{\\sqrt{1+4x^{2}}}$。', '由两类曲线积分的关系：$\\int_{L}xy\\,\\mathrm{d}x+x\\,\\mathrm{d}y=\\int_{L}\\dfrac{xy+2x^{2}}{\\sqrt{1+4x^{2}}}\\,\\mathrm{d}s$。', '代入 $y=x^{2}$、$\\mathrm{d}s=\\sqrt{1+4x^{2}}\\,\\mathrm{d}x$：原式 $=\\int_{0}^{1}(x^{3}+2x^{2})\\,\\mathrm{d}x=\\dfrac{1}{4}+\\dfrac{2}{3}=\\dfrac{11}{12}$。'],
    answerLabel: '详解',
  },

  // dut-9-13 格林公式
  {
    id: 'xp-dut-9-13-1', sectionId: 'dut-9-6', type: 'judge', source: DUT,
    stem: '判断：格林公式 $\\iint_{D}\\left(\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}\\right)\\mathrm{d}x\\mathrm{d}y=\\oint_{L}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$ 中 $L$ 必须取区域 $D$ 的正向边界（沿此方向行走时 $D$ 内在近处的部分总在左边）；若 $L$ 取负向，则曲线积分等于二重积分的相反数。',
    options: ['正确', '错误'],
    hint: ['正向的规定：沿边界行走时区域在观察者的左边。', '对坐标的曲线积分改变方向要变号。'],
    answer: ['格林公式要求 $L$ 是 $D$ 的正向边界曲线；对平面单连通区域，正向即逆时针方向。', '若 $L$ 取负向（顺时针），由对坐标曲线积分的方向性，$\\oint_{L^{-}}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=-\\oint_{L}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=-\\iint_{D}\\left(\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}\\right)\\mathrm{d}x\\mathrm{d}y$。判断为「正确」。'],
  },
  {
    id: 'xp-dut-9-13-2', sectionId: 'dut-9-6', type: 'choice', source: PK, difficulty: 'basic',
    stem: '设 $L$ 为平面有界闭区域 $D$ 的正向边界曲线，则 $D$ 的面积 $A$ 用曲线积分表示为',
    options: ['$\\oint_{L}x\\,\\mathrm{d}y-y\\,\\mathrm{d}x$', '$\\dfrac{1}{2}\\oint_{L}x\\,\\mathrm{d}y+y\\,\\mathrm{d}x$', '$\\dfrac{1}{2}\\oint_{L}x\\,\\mathrm{d}y-y\\,\\mathrm{d}x$', '$\\dfrac{1}{2}\\oint_{L}y\\,\\mathrm{d}x-x\\,\\mathrm{d}y$'], correct: 'C',
    hint: ['在格林公式中取 $P=-y$、$Q=x$，此时 $\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}=2$。', '$A=\\iint_{D}\\mathrm{d}x\\mathrm{d}y$，注意系数 $\\dfrac{1}{2}$ 与符号。'],
    answer: ['取 $P=-y$，$Q=x$，则 $\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}=1-(-1)=2$。', '由格林公式 $\\oint_{L}x\\,\\mathrm{d}y-y\\,\\mathrm{d}x=2\\iint_{D}\\mathrm{d}x\\mathrm{d}y=2A$，故 $A=\\dfrac{1}{2}\\oint_{L}x\\,\\mathrm{d}y-y\\,\\mathrm{d}x$。选 C。'],
  },
  {
    id: 'xp-dut-9-13-3', sectionId: 'dut-9-6', type: 'solution', source: TJ,
    stem: '利用格林公式计算 $\\oint_{L}(x^{2}-y)\\,\\mathrm{d}x+(x+y^{2})\\,\\mathrm{d}y$，其中 $L$ 为以 $(0,0)$、$(1,0)$、$(1,1)$ 为顶点的三角形区域的正向边界。',
    hint: ['$P=x^{2}-y$，$Q=x+y^{2}$，先算 $\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}$。', '被积函数为常数时，二重积分 $=$ 常数 $\\times$ 区域面积。'],
    answer: ['$P=x^{2}-y$，$Q=x+y^{2}$ 在全平面具有一阶连续偏导数，$\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}=1-(-1)=2$。', '由格林公式：$\\oint_{L}(x^{2}-y)\\,\\mathrm{d}x+(x+y^{2})\\,\\mathrm{d}y=\\iint_{D}2\\,\\mathrm{d}x\\mathrm{d}y=2A$。', '三角形 $D$ 的两直角边长均为 $1$，面积 $A=\\dfrac{1}{2}$，故原式 $=2\\times\\dfrac{1}{2}=1$。'],
    answerLabel: '详解',
  },

  // dut-9-14 平面上曲线积分与路径无关的条件
  {
    id: 'xp-dut-9-14-1', sectionId: 'dut-9-6', type: 'choice', source: ECNU, difficulty: 'intermediate',
    stem: '设 $D$ 为单连通区域，$P(x,y)$、$Q(x,y)$ 在 $D$ 上具有一阶连续偏导数，则曲线积分 $\\int_{L}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$ 在 $D$ 内与路径无关的充分必要条件是',
    options: ['在 $D$ 内恒有 $\\dfrac{\\partial P}{\\partial x}=\\dfrac{\\partial Q}{\\partial y}$', '在 $D$ 内恒有 $\\dfrac{\\partial Q}{\\partial x}=-\\dfrac{\\partial P}{\\partial y}$', '在 $D$ 内恒有 $\\dfrac{\\partial P}{\\partial x}=-\\dfrac{\\partial Q}{\\partial y}$', '在 $D$ 内恒有 $\\dfrac{\\partial Q}{\\partial x}=\\dfrac{\\partial P}{\\partial y}$'], correct: 'D',
    hint: ['四个等价命题：与路径无关；沿任意闭曲线积分为零；$P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$ 是某函数的全微分；交叉偏导数相等。', '注意是 $Q$ 对 $x$ 的偏导数等于 $P$ 对 $y$ 的偏导数，且前提是单连通区域。'],
    answer: ['定理 2：在单连通区域 $D$ 内，积分与路径无关 $\\iff$ 沿 $D$ 内任意闭曲线积分为零 $\\iff$ $P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=\\mathrm{d}u$ $\\iff$ $\\dfrac{\\partial Q}{\\partial x}=\\dfrac{\\partial P}{\\partial y}$ 在 $D$ 内恒成立。', '其余选项把偏导数的搭配或符号写错。选 D。'],
  },
  {
    id: 'xp-dut-9-14-2', sectionId: 'dut-9-6', type: 'blank', source: STEWART, difficulty: 'intermediate',
    stem: '设 $L$ 为从点 $(0,0)$ 到点 $(1,1)$ 的任意一条分段光滑有向曲线，则 $\\int_{L}(x+y)\\,\\mathrm{d}x+(x-y)\\,\\mathrm{d}y=$',
    correct: '1', answerLatex: '1',
    hint: ['先验证 $\\dfrac{\\partial Q}{\\partial x}=\\dfrac{\\partial P}{\\partial y}=1$，积分与路径无关。', '换折线路径：先沿 $x$ 轴从 $(0,0)$ 到 $(1,0)$（$\\mathrm{d}y=0$），再竖直到 $(1,1)$（$\\mathrm{d}x=0$）。'],
    answer: ['$P=x+y$，$Q=x-y$，$\\dfrac{\\partial Q}{\\partial x}=\\dfrac{\\partial P}{\\partial y}=1$ 在全平面连续，故积分与路径无关。', '取折线：水平段 $y=0$，$\\mathrm{d}y=0$：$\\int_{0}^{1}x\\,\\mathrm{d}x=\\dfrac{1}{2}$；竖直段 $x=1$，$\\mathrm{d}x=0$：$\\int_{0}^{1}(1-y)\\,\\mathrm{d}y=\\dfrac{1}{2}$。', '原式 $=\\dfrac{1}{2}+\\dfrac{1}{2}=1$。（也可用原函数 $u=\\dfrac{x^{2}}{2}+xy-\\dfrac{y^{2}}{2}$，$u(1,1)-u(0,0)=1$。）'],
  },
  {
    id: 'xp-dut-9-14-3', sectionId: 'dut-9-6', type: 'solution', source: THOMAS,
    stem: '验证曲线积分 $\\int_{L}(2x\\cos y-y^{2}\\sin x)\\,\\mathrm{d}x+(2y\\cos x-x^{2}\\sin y)\\,\\mathrm{d}y$ 在全平面内与路径无关，并计算其从点 $(0,0)$ 沿任意分段光滑曲线到点 $\\left(\\dfrac{\\pi}{2},0\\right)$ 的积分值。',
    hint: ['分别求 $\\dfrac{\\partial P}{\\partial y}$ 与 $\\dfrac{\\partial Q}{\\partial x}$，验证二者相等且在全平面连续。', '取沿 $x$ 轴的直线段为积分路径：$y=0$，$\\mathrm{d}y=0$。'],
    answer: ['$P=2x\\cos y-y^{2}\\sin x$，$Q=2y\\cos x-x^{2}\\sin y$，$\\dfrac{\\partial P}{\\partial y}=-2x\\sin y-2y\\sin x=\\dfrac{\\partial Q}{\\partial x}$，且在全平面连续，全平面是单连通区域，故积分与路径无关。', '取路径为 $x$ 轴上从 $(0,0)$ 到 $\\left(\\dfrac{\\pi}{2},0\\right)$ 的直线段：$y=0$，$\\mathrm{d}y=0$，被积式化为 $2x\\,\\mathrm{d}x$。', '原式 $=\\int_{0}^{\\pi/2}2x\\,\\mathrm{d}x=x^{2}\\Big|_{0}^{\\pi/2}=\\dfrac{\\pi^{2}}{4}$。（事实上被积式是 $u=x^{2}\\cos y+y^{2}\\cos x$ 的全微分。）'],
    answerLabel: '详解',
  },

  // dut-9-15 对面积的曲面积分的概念与性质
  {
    id: 'xp-dut-9-15-1', sectionId: 'dut-9-7', type: 'choice', source: DUT, difficulty: 'basic',
    stem: '设曲面状构件占有曲面 $\\Sigma$，其面密度为连续函数 $\\rho(x,y,z)$，则该构件的质量 $M=$',
    options: ['$\\iint_{\\Sigma}\\rho(x,y,z)\\,\\mathrm{d}S$', '$\\iiint_{\\Omega}\\rho(x,y,z)\\,\\mathrm{d}v$', '$\\iint_{\\Sigma}\\rho(x,y,z)\\,\\mathrm{d}x\\mathrm{d}y$', '$\\iint_{\\Sigma}\\rho^{2}(x,y,z)\\,\\mathrm{d}S$'], correct: 'A',
    hint: ['小块质量 $\\Delta M\\approx\\rho(\\xi,\\eta,\\zeta)\\Delta S$，求和取极限。', '构件是曲面状的，用对面积的曲面积分而不是三重积分。'],
    answer: ['把 $\\Sigma$ 分成 $n$ 小块，$\\Delta M_{i}\\approx\\rho(\\xi_{i},\\eta_{i},\\zeta_{i})\\Delta S_{i}$，求和取极限得 $M=\\iint_{\\Sigma}\\rho(x,y,z)\\,\\mathrm{d}S$。', '三重积分对应空间物体的质量；$\\mathrm{d}x\\mathrm{d}y$ 是投影面积元素而非曲面面积元素。选 A。'],
  },
  {
    id: 'xp-dut-9-15-2', sectionId: 'dut-9-7', type: 'judge', source: TJ,
    stem: '判断：对面积的曲面积分 $\\iint_{\\Sigma}f(x,y,z)\\,\\mathrm{d}S$ 的定义中 $\\Delta S_{i}$ 是小块曲面的面积，恒为正，因此积分值与曲面 $\\Sigma$ 选取哪一侧无关。',
    options: ['正确', '错误'],
    hint: ['第一类曲面积分的积分和只涉及面积与函数值，不涉及法向量方向。', '对比第二类曲面积分：有向投影带符号，换侧要变号。'],
    answer: ['定义中 $\\Delta S_{i}$ 表示小曲面的面积，总取正值，积分和 $\\sum f(\\xi_{i},\\eta_{i},\\zeta_{i})\\Delta S_{i}$ 与曲面的侧无关，取极限后亦然。', '故第一类曲面积分不需要指定曲面的侧；而第二类曲面积分取相反侧时积分变号，二者形成对照。判断为「正确」。'],
  },
  {
    id: 'xp-dut-9-15-3', sectionId: 'dut-9-7', type: 'blank', source: PK, difficulty: 'basic',
    stem: '设 $\\Sigma$ 为平面 $z=1$ 上的矩形区域：$0\\le x\\le 1$，$0\\le y\\le 2$，由几何度量性，$\\iint_{\\Sigma}2\\,\\mathrm{d}S=$',
    correct: '4', answerLatex: '4',
    hint: ['常数可提出：$\\iint_{\\Sigma}2\\,\\mathrm{d}S=2\\iint_{\\Sigma}\\mathrm{d}S=2S_{\\Sigma}$。', '$\\Sigma$ 是边长为 $1$ 与 $2$ 的矩形。'],
    answer: ['由线性性与几何度量性，$\\iint_{\\Sigma}2\\,\\mathrm{d}S=2\\iint_{\\Sigma}\\mathrm{d}S=2S_{\\Sigma}$。', '$\\Sigma$ 的面积 $S_{\\Sigma}=1\\times 2=2$，故原式 $=2\\times 2=4$。'],
  },

  // dut-9-16 对面积曲面积分的计算
  {
    id: 'xp-dut-9-16-1', sectionId: 'dut-9-7', type: 'choice', source: STEWART, difficulty: 'basic',
    stem: '设曲面 $\\Sigma$ 由方程 $z=z(x,y)$ 给出，在 $xOy$ 面上的投影区域为 $D_{xy}$，则把 $\\iint_{\\Sigma}f(x,y,z)\\,\\mathrm{d}S$ 化为二重积分时，面积元素 $\\mathrm{d}S=$',
    options: ['$\\mathrm{d}x\\,\\mathrm{d}y$', '$\\sqrt{1+z_{x}^{2}+z_{y}^{2}}\\,\\mathrm{d}x\\,\\mathrm{d}y$', '$(1+z_{x}^{2}+z_{y}^{2})\\,\\mathrm{d}x\\,\\mathrm{d}y$', '$\\sqrt{1+z_{x}^{2}-z_{y}^{2}}\\,\\mathrm{d}x\\,\\mathrm{d}y$'], correct: 'B',
    hint: ['小曲面块的面积近似等于其投影面积除以 $|\\cos\\gamma|$。', '$\\cos\\gamma=\\dfrac{1}{\\sqrt{1+z_{x}^{2}+z_{y}^{2}}}$，故要乘上根式因子。'],
    answer: ['曲面 $z=z(x,y)$ 的法向量为 $(-z_{x},-z_{y},1)$，$|\\cos\\gamma|=\\dfrac{1}{\\sqrt{1+z_{x}^{2}+z_{y}^{2}}}$。', '小块面积 $\\approx$ 投影面积 $/|\\cos\\gamma|$，故 $\\mathrm{d}S=\\sqrt{1+z_{x}^{2}+z_{y}^{2}}\\,\\mathrm{d}x\\,\\mathrm{d}y$，即 $\\iint_{\\Sigma}f\\,\\mathrm{d}S=\\iint_{D_{xy}}f(x,y,z(x,y))\\sqrt{1+z_{x}^{2}+z_{y}^{2}}\\,\\mathrm{d}x\\mathrm{d}y$。选 B。'],
  },
  {
    id: 'xp-dut-9-16-2', sectionId: 'dut-9-7', type: 'blank', source: ECNU, difficulty: 'intermediate',
    stem: '设 $\\Sigma$ 为平面 $z=2$ 被柱面 $x=0$，$y=0$，$x+y=1$ 截出的部分（即 $0\\le x\\le 1$，$0\\le y\\le 1-x$），则 $\\iint_{\\Sigma}z\\,\\mathrm{d}S=$',
    correct: '1', answerLatex: '1',
    hint: ['$\\Sigma$ 是水平平面的一部分：$z_{x}=z_{y}=0$，$\\mathrm{d}S=\\mathrm{d}x\\mathrm{d}y$。', '在 $\\Sigma$ 上 $z\\equiv 2$，积分化为 $2\\times$ 投影三角形的面积。'],
    answer: ['$\\Sigma$：$z=2$，$z_{x}=z_{y}=0$，$\\mathrm{d}S=\\sqrt{1+0+0}\\,\\mathrm{d}x\\mathrm{d}y=\\mathrm{d}x\\mathrm{d}y$，投影 $D_{xy}$：$0\\le x\\le 1$，$0\\le y\\le 1-x$。', '$\\iint_{\\Sigma}z\\,\\mathrm{d}S=\\iint_{D_{xy}}2\\,\\mathrm{d}x\\mathrm{d}y=2\\times\\dfrac{1}{2}=1$。'],
  },
  {
    id: 'xp-dut-9-16-3', sectionId: 'dut-9-7', type: 'solution', source: THOMAS,
    stem: '计算 $\\iint_{\\Sigma}(x^{2}+y^{2})\\,\\mathrm{d}S$，其中 $\\Sigma$ 为锥面 $z=\\sqrt{x^{2}+y^{2}}$ 介于 $z=0$ 与 $z=1$ 之间的部分。',
    hint: ['求 $z_{x}=\\dfrac{x}{\\sqrt{x^{2}+y^{2}}}$、$z_{y}=\\dfrac{y}{\\sqrt{x^{2}+y^{2}}}$，得 $\\mathrm{d}S=\\sqrt{2}\\,\\mathrm{d}x\\mathrm{d}y$。', '投影区域为单位圆域，用极坐标计算。'],
    answer: ['$\\Sigma$：$z=\\sqrt{x^{2}+y^{2}}$，投影 $D_{xy}$：$x^{2}+y^{2}\\le 1$。$z_{x}=\\dfrac{x}{\\sqrt{x^{2}+y^{2}}}$，$z_{y}=\\dfrac{y}{\\sqrt{x^{2}+y^{2}}}$，$\\sqrt{1+z_{x}^{2}+z_{y}^{2}}=\\sqrt{2}$。', '$\\iint_{\\Sigma}(x^{2}+y^{2})\\,\\mathrm{d}S=\\sqrt{2}\\iint_{D_{xy}}(x^{2}+y^{2})\\,\\mathrm{d}x\\mathrm{d}y=\\sqrt{2}\\int_{0}^{2\\pi}\\mathrm{d}\\theta\\int_{0}^{1}r^{2}\\cdot r\\,\\mathrm{d}r$。', '$=\\sqrt{2}\\times 2\\pi\\times\\dfrac{1}{4}=\\dfrac{\\sqrt{2}}{2}\\pi$。'],
    answerLabel: '详解',
  },

  // dut-9-17 双侧曲面
  {
    id: 'xp-dut-9-17-1', sectionId: 'dut-9-8', type: 'judge', source: PK,
    stem: '判断：莫比乌斯带是单侧曲面，从其上一点出发不越过边界连续移动可以走遍整个带面而不改变法向量的指向，因此不能在它上面选定一侧来定义对坐标的曲面积分。',
    options: ['正确', '错误'],
    hint: ['把长方形纸条一端扭转 $180^{\\circ}$ 后与另一端粘接即得莫比乌斯带。', '双侧曲面的定义要求沿任意不越过边界的闭路径回到出发点时单位法向量不变。'],
    answer: ['莫比乌斯带只能用一种颜色连续着色：动点沿带面绕行一周回到出发点时，单位法向量恰好反向，不满足双侧曲面的定义，是单侧曲面。', '对坐标的曲面积分要求积分曲面是有向（双侧）曲面，单侧曲面上无法选定一致的侧，故不能定义。判断为「正确」。'],
  },
  {
    id: 'xp-dut-9-17-2', sectionId: 'dut-9-8', type: 'choice', source: TJ, difficulty: 'basic',
    stem: '设 $\\Sigma$ 为有向曲面，$\\Delta S$ 为其上一小块，法向量与 $z$ 轴的夹角为 $\\gamma$，投影区域的面积记为 $(\\Delta\\sigma)_{xy}$。若在 $\\Delta S$ 上 $\\cos\\gamma<0$，则 $\\Delta S$ 在 $xOy$ 面上的有向投影 $(\\Delta S)_{xy}=$',
    options: ['$(\\Delta\\sigma)_{xy}$', '$0$', '$-(\\Delta\\sigma)_{xy}$', '无法确定符号'], correct: 'C',
    hint: ['$\\cos\\gamma>0$ 对应上侧，投影取正；$\\cos\\gamma<0$ 对应下侧。', '$\\cos\\gamma\\equiv 0$（曲面垂直于 $xOy$ 面）时投影才为 $0$。'],
    answer: ['按规定：$(\\Delta S)_{xy}=\\begin{cases}(\\Delta\\sigma)_{xy}, & \\cos\\gamma>0,\\\\ -(\\Delta\\sigma)_{xy}, & \\cos\\gamma<0,\\\\ 0, & \\cos\\gamma\\equiv 0.\\end{cases}$', '$\\cos\\gamma<0$ 表示小块取下侧，有向投影取负号，即 $-(\\Delta\\sigma)_{xy}$。选 C。'],
  },
  {
    id: 'xp-dut-9-17-3', sectionId: 'dut-9-8', type: 'blank', source: DUT, difficulty: 'basic',
    stem: '设河道中水流速度恒为 $\\boldsymbol{v}=(0,0,2)$，$S$ 为平面 $z=0$ 上的矩形区域：$0\\le x\\le 1$，$0\\le y\\le 3$，取上侧，则单位时间内水流沿指定一侧流过 $S$ 的流量 $\\Phi=$',
    correct: '6', answerLatex: '6',
    hint: ['常速度场穿过平面片的流量 $\\Phi=\\boldsymbol{v}\\cdot\\boldsymbol{n}\\cdot S$。', '上侧的单位法向量 $\\boldsymbol{n}=(0,0,1)$。'],
    answer: ['$S$ 取上侧，单位法向量 $\\boldsymbol{n}=(0,0,1)$，$\\boldsymbol{v}\\cdot\\boldsymbol{n}=2$。', '$S$ 的面积为 $1\\times 3=3$，故 $\\Phi=\\boldsymbol{v}\\cdot\\boldsymbol{n}\\cdot S=2\\times 3=6$。这正是对坐标的曲面积分 $\\iint_{S}2\\,\\mathrm{d}x\\mathrm{d}y$ 的实际背景。'],
  },

  // dut-9-18 对坐标的曲面积分的概念与性质
  {
    id: 'xp-dut-9-18-1', sectionId: 'dut-9-8', type: 'judge', source: ECNU,
    stem: '判断：设 $\\Sigma^{-}$ 为与有向曲面 $\\Sigma$ 取相反侧的有向曲面，则 $\\iint_{\\Sigma^{-}}R(x,y,z)\\,\\mathrm{d}x\\mathrm{d}y=-\\iint_{\\Sigma}R(x,y,z)\\,\\mathrm{d}x\\mathrm{d}y$。',
    options: ['正确', '错误'],
    hint: ['换侧后 $\\cos\\gamma$ 变号，每小块的有向投影 $(\\Delta S_{i})_{xy}$ 都变号。', '这是第二类曲面积分区别于第一类的重要特征。'],
    answer: ['取相反侧后法向量反向，$\\cos\\gamma$ 变号，各小块的有向投影 $(\\Delta S_{i})_{xy}$ 均变号，积分和整体变号，取极限得 $\\iint_{\\Sigma^{-}}R\\,\\mathrm{d}x\\mathrm{d}y=-\\iint_{\\Sigma}R\\,\\mathrm{d}x\\mathrm{d}y$。', '对 $P\\,\\mathrm{d}y\\mathrm{d}z$、$Q\\,\\mathrm{d}z\\mathrm{d}x$ 项同理。第一类曲面积分则与侧无关。判断为「正确」。'],
  },
  {
    id: 'xp-dut-9-18-2', sectionId: 'dut-9-8', type: 'choice', source: STEWART, difficulty: 'basic',
    stem: '令 $\\boldsymbol{A}=P\\boldsymbol{i}+Q\\boldsymbol{j}+R\\boldsymbol{k}$，$\\mathrm{d}\\boldsymbol{S}=\\mathrm{d}y\\mathrm{d}z\\,\\boldsymbol{i}+\\mathrm{d}z\\mathrm{d}x\\,\\boldsymbol{j}+\\mathrm{d}x\\mathrm{d}y\\,\\boldsymbol{k}$（有向曲面面积元素），则 $\\iint_{\\Sigma}P\\,\\mathrm{d}y\\mathrm{d}z+Q\\,\\mathrm{d}z\\mathrm{d}x+R\\,\\mathrm{d}x\\mathrm{d}y$ 的向量形式为',
    options: ['$\\iint_{\\Sigma}(P+Q+R)\\,\\mathrm{d}S$', '$\\iint_{\\Sigma}|\\boldsymbol{A}|\\,\\mathrm{d}S$', '$\\iint_{\\Sigma}\\boldsymbol{A}\\times\\mathrm{d}\\boldsymbol{S}$', '$\\iint_{\\Sigma}\\boldsymbol{A}\\cdot\\mathrm{d}\\boldsymbol{S}$'], correct: 'D',
    hint: ['把三个分量积分合并成一个点积：对应分量相乘再相加。', '$\\mathrm{d}\\boldsymbol{S}=\\boldsymbol{n}\\,\\mathrm{d}S$，故该积分就是 $\\boldsymbol{A}$ 的通量。'],
    answer: ['按点积定义 $\\boldsymbol{A}\\cdot\\mathrm{d}\\boldsymbol{S}=P\\,\\mathrm{d}y\\mathrm{d}z+Q\\,\\mathrm{d}z\\mathrm{d}x+R\\,\\mathrm{d}x\\mathrm{d}y$。', '故合并形式即 $\\iint_{\\Sigma}\\boldsymbol{A}\\cdot\\mathrm{d}\\boldsymbol{S}$；又 $\\mathrm{d}\\boldsymbol{S}=\\boldsymbol{n}\\,\\mathrm{d}S$，它等于 $\\iint_{\\Sigma}\\boldsymbol{A}\\cdot\\boldsymbol{n}\\,\\mathrm{d}S$，即向量场 $\\boldsymbol{A}$ 穿过 $\\Sigma$ 指定一侧的通量。选 D。'],
  },
  {
    id: 'xp-dut-9-18-3', sectionId: 'dut-9-8', type: 'blank', source: THOMAS, difficulty: 'basic',
    stem: '设对坐标的曲面积分 $\\iint_{\\Sigma}R(x,y,z)\\,\\mathrm{d}x\\mathrm{d}y=5$。保持曲面不动而改取相反的一侧，记为 $\\Sigma^{-}$，则 $\\iint_{\\Sigma^{-}}R(x,y,z)\\,\\mathrm{d}x\\mathrm{d}y=$',
    correct: '-5', answerLatex: '-5',
    hint: ['第二类曲面积分与曲面的侧有关。', '性质 1：取相反侧时积分变号。'],
    answer: ['由性质 1，$\\iint_{\\Sigma^{-}}R\\,\\mathrm{d}x\\mathrm{d}y=-\\iint_{\\Sigma}R\\,\\mathrm{d}x\\mathrm{d}y$。', '故所求 $=-5$。注意第一类曲面积分换侧不变号，不要混淆。'],
  },

  // dut-9-19 对坐标的曲面积分的计算
  {
    id: 'xp-dut-9-19-1', sectionId: 'dut-9-8', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '设 $\\Sigma$ 为平面 $z=1$ 上圆域 $x^{2}+y^{2}\\le 1$ 的下侧，则 $\\iint_{\\Sigma}z\\,\\mathrm{d}x\\mathrm{d}y=$',
    options: ['$\\pi$', '$-\\pi$', '$0$', '$2\\pi$'], correct: 'B',
    hint: ['$\\Sigma$：$z=1$，取下侧，化为二重积分时前面取负号。', '在 $\\Sigma$ 上 $z\\equiv 1$，投影区域是单位圆。'],
    answer: ['$\\Sigma$：$z=1$，投影 $D_{xy}$：$x^{2}+y^{2}\\le 1$，取下侧取负号：$\\iint_{\\Sigma}z\\,\\mathrm{d}x\\mathrm{d}y=-\\iint_{D_{xy}}1\\,\\mathrm{d}x\\mathrm{d}y$。', '单位圆面积为 $\\pi$，故原式 $=-\\pi$。符号由曲面的侧决定，与二重积分本身的正负无关。选 B。'],
  },
  {
    id: 'xp-dut-9-19-2', sectionId: 'dut-9-8', type: 'judge', source: DUT,
    stem: '判断：若有向曲面 $\\Sigma$ 垂直于 $xOy$ 坐标面（如柱面的侧面），则对其上任意连续函数 $R(x,y,z)$ 都有 $\\iint_{\\Sigma}R(x,y,z)\\,\\mathrm{d}x\\mathrm{d}y=0$。',
    options: ['正确', '错误'],
    hint: ['$\\Sigma$ 垂直于 $xOy$ 面时法向量与 $z$ 轴垂直，$\\cos\\gamma\\equiv 0$。', '每小块在 $xOy$ 面上的有向投影均为 $0$。'],
    answer: ['$\\Sigma$ 垂直于 $xOy$ 面时 $\\cos\\gamma\\equiv 0$，各小块的有向投影 $(\\Delta S_{i})_{xy}=0$，积分和恒为 $0$，故 $\\iint_{\\Sigma}R\\,\\mathrm{d}x\\mathrm{d}y=0$。', '同理，$\\Sigma$ 垂直于 $yOz$ 面时 $\\iint_{\\Sigma}P\\,\\mathrm{d}y\\mathrm{d}z=0$；垂直于 $zOx$ 面时 $\\iint_{\\Sigma}Q\\,\\mathrm{d}z\\mathrm{d}x=0$。判断为「正确」。'],
  },
  {
    id: 'xp-dut-9-19-3', sectionId: 'dut-9-8', type: 'solution', source: PK,
    stem: '计算 $\\iint_{\\Sigma}z\\,\\mathrm{d}x\\mathrm{d}y$，其中 $\\Sigma$ 为球面 $x^{2}+y^{2}+z^{2}=1$ 的外侧。',
    hint: ['把 $\\Sigma$ 分成上半球面 $\\Sigma_{1}$（上侧）与下半球面 $\\Sigma_{2}$（下侧），投影均为单位圆域。', '两片分别化为二重积分，注意下侧取负号后与 $z=-\\sqrt{1-x^{2}-y^{2}}$ 的负号相消。'],
    answer: ['$\\Sigma_{1}$：$z=\\sqrt{1-x^{2}-y^{2}}$ 取上侧；$\\Sigma_{2}$：$z=-\\sqrt{1-x^{2}-y^{2}}$ 取下侧；投影均为 $D_{xy}$：$x^{2}+y^{2}\\le 1$。', '$\\iint_{\\Sigma_{1}}z\\,\\mathrm{d}x\\mathrm{d}y=\\iint_{D_{xy}}\\sqrt{1-x^{2}-y^{2}}\\,\\mathrm{d}x\\mathrm{d}y$；$\\iint_{\\Sigma_{2}}z\\,\\mathrm{d}x\\mathrm{d}y=-\\iint_{D_{xy}}\\left(-\\sqrt{1-x^{2}-y^{2}}\\right)\\mathrm{d}x\\mathrm{d}y=\\iint_{D_{xy}}\\sqrt{1-x^{2}-y^{2}}\\,\\mathrm{d}x\\mathrm{d}y$。', '用极坐标：$\\iint_{D_{xy}}\\sqrt{1-x^{2}-y^{2}}\\,\\mathrm{d}x\\mathrm{d}y=\\int_{0}^{2\\pi}\\mathrm{d}\\theta\\int_{0}^{1}\\sqrt{1-r^{2}}\\,r\\,\\mathrm{d}r=2\\pi\\times\\dfrac{1}{3}=\\dfrac{2\\pi}{3}$。', '故原式 $=\\dfrac{2\\pi}{3}+\\dfrac{2\\pi}{3}=\\dfrac{4\\pi}{3}$（恰为单位球的体积，与高斯公式 $\\iiint_{\\Omega}1\\,\\mathrm{d}v$ 一致）。'],
    answerLabel: '详解',
  },

  // dut-9-20 高斯公式
  {
    id: 'xp-dut-9-20-1', sectionId: 'dut-9-9', type: 'choice', source: ECNU, difficulty: 'basic',
    stem: '使用高斯公式 $\\iiint_{\\Omega}\\left(\\dfrac{\\partial P}{\\partial x}+\\dfrac{\\partial Q}{\\partial y}+\\dfrac{\\partial R}{\\partial z}\\right)\\mathrm{d}v=\\oiint_{\\Sigma}P\\,\\mathrm{d}y\\mathrm{d}z+Q\\,\\mathrm{d}z\\mathrm{d}x+R\\,\\mathrm{d}x\\mathrm{d}y$ 时，对曲面 $\\Sigma$ 的要求是',
    options: ['任意分片光滑曲面均可', '封闭曲面且取内侧', '围成 $\\Omega$ 的封闭曲面且取外侧', '不封闭曲面但取上侧'], correct: 'C',
    hint: ['高斯公式把空间闭区域上的三重积分与其整个边界曲面上的曲面积分联系起来。', '若取内侧，等式右端要添负号；曲面不封闭时需先补面。'],
    answer: ['高斯公式要求 $\\Sigma$ 是围成空间闭区域 $\\Omega$ 的分片光滑封闭曲面，且取外侧（$P$、$Q$、$R$ 在 $\\Omega$ 上具有一阶连续偏导数）。', '取内侧时曲面积分变号；曲面不封闭时可补辅助曲面使之封闭，用公式后再减去辅助面上的积分。选 C。'],
  },
  {
    id: 'xp-dut-9-20-2', sectionId: 'dut-9-9', type: 'blank', source: STEWART, difficulty: 'intermediate',
    stem: '设 $\\Sigma$ 为正方体 $\\Omega=\\{(x,y,z)\\mid 0\\le x\\le 1,\\ 0\\le y\\le 1,\\ 0\\le z\\le 1\\}$ 的整个边界曲面的外侧，则 $\\oiint_{\\Sigma}x\\,\\mathrm{d}y\\mathrm{d}z+y\\,\\mathrm{d}z\\mathrm{d}x+z\\,\\mathrm{d}x\\mathrm{d}y=$',
    correct: '3', answerLatex: '3',
    hint: ['$P=x$，$Q=y$，$R=z$，散度 $\\dfrac{\\partial P}{\\partial x}+\\dfrac{\\partial Q}{\\partial y}+\\dfrac{\\partial R}{\\partial z}=3$。', '高斯公式化为 $3\\times$ 正方体体积。'],
    answer: ['$\\dfrac{\\partial P}{\\partial x}+\\dfrac{\\partial Q}{\\partial y}+\\dfrac{\\partial R}{\\partial z}=1+1+1=3$。', '由高斯公式：原式 $=\\iiint_{\\Omega}3\\,\\mathrm{d}v=3\\times 1=3$。'],
  },
  {
    id: 'xp-dut-9-20-3', sectionId: 'dut-9-9', type: 'solution', source: THOMAS,
    stem: '利用高斯公式计算 $\\oiint_{\\Sigma}x^{3}\\,\\mathrm{d}y\\mathrm{d}z+y^{3}\\,\\mathrm{d}z\\mathrm{d}x+z^{3}\\,\\mathrm{d}x\\mathrm{d}y$，其中 $\\Sigma$ 为球面 $x^{2}+y^{2}+z^{2}=a^{2}$（$a>0$）的外侧。',
    hint: ['散度为 $3(x^{2}+y^{2}+z^{2})$，化为球体上的三重积分。', '用球坐标：$x^{2}+y^{2}+z^{2}=r^{2}$，$\\mathrm{d}v=r^{2}\\sin\\varphi\\,\\mathrm{d}r\\,\\mathrm{d}\\varphi\\,\\mathrm{d}\\theta$。'],
    answer: ['$P=x^{3}$，$Q=y^{3}$，$R=z^{3}$，$\\dfrac{\\partial P}{\\partial x}+\\dfrac{\\partial Q}{\\partial y}+\\dfrac{\\partial R}{\\partial z}=3(x^{2}+y^{2}+z^{2})$。', '由高斯公式：原式 $=3\\iiint_{\\Omega}(x^{2}+y^{2}+z^{2})\\,\\mathrm{d}v$，其中 $\\Omega$：$x^{2}+y^{2}+z^{2}\\le a^{2}$。', '用球坐标：$=3\\int_{0}^{2\\pi}\\mathrm{d}\\theta\\int_{0}^{\\pi}\\sin\\varphi\\,\\mathrm{d}\\varphi\\int_{0}^{a}r^{2}\\cdot r^{2}\\,\\mathrm{d}r=3\\times 2\\pi\\times 2\\times\\dfrac{a^{5}}{5}=\\dfrac{12\\pi a^{5}}{5}$。'],
    answerLabel: '详解',
  },

  // dut-9-21 斯托克斯公式
  {
    id: 'xp-dut-9-21-1', sectionId: 'dut-9-9', type: 'choice', source: PK, difficulty: 'basic',
    stem: '斯托克斯公式中，有向闭曲线 $\\Gamma$ 的方向与以它为边界的有向曲面 $\\Sigma$ 的侧必须满足',
    options: ['右手规则：右手四指沿 $\\Gamma$ 的方向弯曲时，拇指指向 $\\Sigma$ 的指定侧', '左手规则：左手四指沿 $\\Gamma$ 的方向弯曲时，拇指指向 $\\Sigma$ 的指定侧', '$\\Gamma$ 的方向与 $\\Sigma$ 的侧可以任意选取，不影响公式成立', '必须取 $\\Gamma$ 为逆时针方向、$\\Sigma$ 为上侧'], correct: 'A',
    hint: ['回忆格林公式中边界正向的规定：沿边界行走时区域在左边。', '空间中这一规定推广为右手规则；侧取反时曲面积分变号。'],
    answer: ['斯托克斯公式要求 $\\Gamma$ 的方向与 $\\Sigma$ 的方向符合右手规则：当右手四指沿 $\\Gamma$ 的方向弯曲时，拇指所指的方向就是 $\\Sigma$ 的法向量方向。', '这是平面格林公式「边界正向」规定在空间的推广；若侧取反，曲面积分变号，公式不再成立。选 A。'],
  },
  {
    id: 'xp-dut-9-21-2', sectionId: 'dut-9-9', type: 'blank', source: TJ, difficulty: 'intermediate',
    stem: '设 $\\Gamma$ 为平面 $z=0$ 上正方形 $0\\le x\\le 1$，$0\\le y\\le 1$ 的边界，从 $z$ 轴正向看去取逆时针方向，利用斯托克斯公式，$\\oint_{\\Gamma}-y\\,\\mathrm{d}x+x\\,\\mathrm{d}y+z\\,\\mathrm{d}z=$',
    correct: '2', answerLatex: '2',
    hint: ['取 $\\Sigma$ 为 $z=0$ 上的正方形，按右手规则取上侧。', '$P=-y$，$Q=x$，$R=z$，旋度的三个分量为 $(0,0,2)$，只剩 $\\mathrm{d}x\\mathrm{d}y$ 项。'],
    answer: ['取 $\\Sigma$：$z=0$，$0\\le x\\le 1$，$0\\le y\\le 1$，按右手规则取上侧，与 $\\Gamma$ 方向相符。', '$P=-y$，$Q=x$，$R=z$：$\\dfrac{\\partial R}{\\partial y}-\\dfrac{\\partial Q}{\\partial z}=0$，$\\dfrac{\\partial P}{\\partial z}-\\dfrac{\\partial R}{\\partial x}=0$，$\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}=1-(-1)=2$。', '由斯托克斯公式：原式 $=\\iint_{\\Sigma}2\\,\\mathrm{d}x\\mathrm{d}y=2\\times 1=2$。'],
  },
  {
    id: 'xp-dut-9-21-3', sectionId: 'dut-9-9', type: 'solution', source: DUT,
    stem: '利用斯托克斯公式计算 $\\oint_{\\Gamma}z\\,\\mathrm{d}x+x\\,\\mathrm{d}y+y\\,\\mathrm{d}z$，其中 $\\Gamma$ 为平面 $x+y+z=1$ 被三个坐标面所截三角形的边界，从 $z$ 轴正向看去取逆时针方向。',
    hint: ['取 $\\Sigma$ 为该三角形，按右手规则法向量三个方向余弦同为正（上侧）。', '$P=z$，$Q=x$，$R=y$，旋度三个分量都是 $1$；三个坐标面上的投影面积均为 $\\dfrac{1}{2}$。'],
    answer: ['取 $\\Sigma$ 为平面 $x+y+z=1$ 在第一卦限的三角形，按右手规则取法向量 $\\boldsymbol{n}=\\dfrac{1}{\\sqrt{3}}(1,1,1)$ 的一侧（上侧）。', '$P=z$，$Q=x$，$R=y$：$\\dfrac{\\partial R}{\\partial y}-\\dfrac{\\partial Q}{\\partial z}=1$，$\\dfrac{\\partial P}{\\partial z}-\\dfrac{\\partial R}{\\partial x}=1$，$\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}=1$。', '由斯托克斯公式：原式 $=\\iint_{\\Sigma}\\mathrm{d}y\\mathrm{d}z+\\mathrm{d}z\\mathrm{d}x+\\mathrm{d}x\\mathrm{d}y$。$\\Sigma$ 在三个坐标面上的投影都是直角边为 $1$ 的等腰直角三角形，且法向量各方向余弦为正，三个积分均等于投影面积 $\\dfrac{1}{2}$。', '故原式 $=\\dfrac{1}{2}+\\dfrac{1}{2}+\\dfrac{1}{2}=\\dfrac{3}{2}$。'],
    answerLabel: '详解',
  },

  // ===== 大工 dlut · 第5章 无穷级数（小节 ID 仍为 dut-10-*）=====
  // dut-10-1 常数项级数的概念
  {
    id: 'xp-dut-10-1-1', sectionId: 'dut-10-1', type: 'choice', source: TJ, difficulty: 'basic',
    stem: '等比级数 $\\sum_{n=1}^{\\infty}\\dfrac{1}{3^{n}}$ 的和为',
    options: ['$\\dfrac{1}{3}$', '$\\dfrac{1}{2}$', '$\\dfrac{3}{2}$', '$1$'], correct: 'B',
    hint: ['首项 $a=\\dfrac{1}{3}$，公比 $q=\\dfrac{1}{3}$，$|q|<1$ 时级数收敛。', '收敛等比级数的和 $S=\\dfrac{a}{1-q}$，注意首项是 $\\dfrac{1}{3}$ 而不是 $1$。'],
    answer: ['部分和 $S_n=\\dfrac{\\frac{1}{3}\\left(1-\\frac{1}{3^{n}}\\right)}{1-\\frac{1}{3}}=\\dfrac{1}{2}\\left(1-\\dfrac{1}{3^{n}}\\right)$。', '$\\lim\\limits_{n\\to\\infty}S_n=\\dfrac{1}{2}$，故级数收敛且和为 $\\dfrac{1}{2}$。选 B。'],
  },
  {
    id: 'xp-dut-10-1-2', sectionId: 'dut-10-1', type: 'judge', source: ECNU,
    stem: '判断：若级数 $\\sum_{n=1}^{\\infty}u_n$ 的部分和数列 $\\{S_n\\}$ 有界，则该级数一定收敛。',
    options: ['正确', '错误'],
    hint: ['级数收敛要求部分和数列有极限，而有界数列未必有极限。', '试考察 $\\sum_{n=1}^{\\infty}(-1)^{n-1}$ 的部分和。'],
    answer: ['反例：$\\sum_{n=1}^{\\infty}(-1)^{n-1}=1-1+1-1+\\cdots$，其部分和 $S_n$ 在 $1$（$n$ 为奇数）与 $0$（$n$ 为偶数）之间摆动，数列有界但没有极限，级数发散。', '「部分和有界」只是正项级数收敛的充要条件（部分和单调），对一般级数不成立。判断为「错误」。'],
  },
  {
    id: 'xp-dut-10-1-3', sectionId: 'dut-10-1', type: 'solution', source: DUT,
    stem: '求级数 $\\sum_{n=1}^{\\infty}\\dfrac{1}{(2n-1)(2n+1)}$ 的和。',
    hint: ['拆项：$\\dfrac{1}{(2n-1)(2n+1)}=\\dfrac{1}{2}\\left(\\dfrac{1}{2n-1}-\\dfrac{1}{2n+1}\\right)$。', '部分和是逐项相消的「望远镜和」，再令 $n\\to\\infty$。'],
    answer: ['通项拆为 $\\dfrac{1}{(2n-1)(2n+1)}=\\dfrac{1}{2}\\left(\\dfrac{1}{2n-1}-\\dfrac{1}{2n+1}\\right)$。', '部分和 $S_n=\\dfrac{1}{2}\\left[\\left(1-\\dfrac{1}{3}\\right)+\\left(\\dfrac{1}{3}-\\dfrac{1}{5}\\right)+\\cdots+\\left(\\dfrac{1}{2n-1}-\\dfrac{1}{2n+1}\\right)\\right]=\\dfrac{1}{2}\\left(1-\\dfrac{1}{2n+1}\\right)$。', '$\\lim\\limits_{n\\to\\infty}S_n=\\dfrac{1}{2}$，故级数收敛，和为 $\\dfrac{1}{2}$。'],
    answerLabel: '详解',
  },

  // dut-10-2 收敛级数的基本性质
  {
    id: 'xp-dut-10-2-1', sectionId: 'dut-10-1', type: 'blank', source: STEWART, difficulty: 'basic',
    stem: '设 $\\sum_{n=1}^{\\infty}u_n=3$，$\\sum_{n=1}^{\\infty}v_n=1$，则 $\\sum_{n=1}^{\\infty}(2u_n-v_n)=$',
    correct: '5', answerLatex: '5',
    hint: ['两个收敛级数的线性组合仍收敛。', '$\\sum(\\lambda u_n+\\mu v_n)=\\lambda\\sum u_n+\\mu\\sum v_n$。'],
    answer: ['由收敛级数的线性性质，$\\sum_{n=1}^{\\infty}(2u_n-v_n)=2\\sum_{n=1}^{\\infty}u_n-\\sum_{n=1}^{\\infty}v_n$。', '$=2\\times 3-1=5$。'],
  },
  {
    id: 'xp-dut-10-2-2', sectionId: 'dut-10-1', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '下列级数中，一定发散的是',
    options: ['$\\sum_{n=1}^{\\infty}\\dfrac{1}{n^{2}}$', '$\\sum_{n=1}^{\\infty}\\dfrac{1}{2^{n}}$', '$\\sum_{n=1}^{\\infty}\\dfrac{n}{n+1}$', '$\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n-1}}{n}$'], correct: 'C',
    hint: ['收敛的必要条件：通项 $u_n\\to 0$；通项不趋于零必发散。', '逐个考察各选项通项的极限。'],
    answer: ['C 的通项 $\\dfrac{n}{n+1}\\to 1\\neq 0$，由收敛的必要条件知级数发散。', 'A 为 $p=2$ 的 p 级数，收敛；B 为公比 $\\dfrac{1}{2}$ 的等比级数，收敛；D 为交错调和级数，由莱布尼茨判别法收敛。选 C。'],
  },
  {
    id: 'xp-dut-10-2-3', sectionId: 'dut-10-1', type: 'proof', source: ECNU,
    stem: '证明调和级数 $\\sum_{n=1}^{\\infty}\\dfrac{1}{n}$ 是发散的。',
    hint: ['反证法：若收敛于 $S$，则 $\\lim\\limits_{n\\to\\infty}(S_{2n}-S_n)=S-S=0$。', '另一方面 $S_{2n}-S_n=\\dfrac{1}{n+1}+\\cdots+\\dfrac{1}{2n}>n\\cdot\\dfrac{1}{2n}=\\dfrac{1}{2}$。'],
    answer: ['假设调和级数收敛，部分和数列 $\\{S_n\\}$ 收敛于 $S$，则子列 $\\{S_{2n}\\}$ 也收敛于 $S$，于是 $\\lim\\limits_{n\\to\\infty}(S_{2n}-S_n)=S-S=0$。', '但 $S_{2n}-S_n=\\dfrac{1}{n+1}+\\dfrac{1}{n+2}+\\cdots+\\dfrac{1}{2n}$ 共 $n$ 项，每项都大于 $\\dfrac{1}{2n}$，故 $S_{2n}-S_n>n\\cdot\\dfrac{1}{2n}=\\dfrac{1}{2}$。', '由极限的保号性 $\\lim\\limits_{n\\to\\infty}(S_{2n}-S_n)\\geqslant\\dfrac{1}{2}\\neq 0$，矛盾。故调和级数发散。证毕。'],
    answerLabel: '证明',
  },

  // dut-10-3 正项级数的定义
  {
    id: 'xp-dut-10-3-1', sectionId: 'dut-10-2', type: 'choice', source: DUT, difficulty: 'basic',
    stem: '正项级数 $\\sum_{n=1}^{\\infty}u_n$ 收敛的充分必要条件是',
    options: ['通项 $u_n\\to 0$（$n\\to\\infty$）', '通项数列 $\\{u_n\\}$ 有界', '部分和数列 $\\{S_n\\}$ 单调增加', '部分和数列 $\\{S_n\\}$ 有界'], correct: 'D',
    hint: ['正项级数的部分和数列单调增加，单调数列收敛的充要条件是有界。', '通项趋于零只是必要条件（调和级数）；部分和单调增加是正项级数的固有性质，不是收敛的判据。'],
    answer: ['基本定理：正项级数收敛 $\\iff$ 其部分和数列 $\\{S_n\\}$ 有界。因 $u_n\\geqslant 0$，$S_{n+1}=S_n+u_{n+1}\\geqslant S_n$，$\\{S_n\\}$ 单调增加，由单调有界收敛准则即得。', 'A 只是必要条件（如调和级数通项趋于零仍发散）；B 更弱；C 对一切正项级数都成立，不能保证收敛。选 D。'],
  },
  {
    id: 'xp-dut-10-3-2', sectionId: 'dut-10-2', type: 'judge', source: THOMAS,
    stem: '判断：正项级数 $\\sum_{n=1}^{\\infty}u_n$ 的部分和数列 $\\{S_n\\}$ 单调增加，因此正项级数只有两种可能：收敛，或部分和趋于 $+\\infty$（发散）。',
    options: ['正确', '错误'],
    hint: ['$S_{n+1}-S_n=u_{n+1}\\geqslant 0$。', '单调数列要么收敛于有限极限，要么趋于无穷。'],
    answer: ['由 $u_n\\geqslant 0$ 得 $S_{n+1}=S_n+u_{n+1}\\geqslant S_n$，$\\{S_n\\}$ 单调增加。', '单调增加数列若有界则收敛（级数收敛），若无界则 $S_n\\to+\\infty$（级数发散），不会出现摆动发散的情形。判断为「正确」。'],
  },
  {
    id: 'xp-dut-10-3-3', sectionId: 'dut-10-2', type: 'solution', source: PK,
    stem: '设正项级数 $\\sum_{n=1}^{\\infty}u_n$ 的部分和为 $S_n=\\dfrac{2n}{n+1}$，判断该级数的敛散性，并求通项 $u_n$ 与级数的和 $S$。',
    hint: ['级数与部分和数列可互相转化：$u_1=S_1$，$u_n=S_n-S_{n-1}$（$n\\geqslant 2$）。', '级数的和就是 $\\lim\\limits_{n\\to\\infty}S_n$。'],
    answer: ['$\\lim\\limits_{n\\to\\infty}S_n=\\lim\\limits_{n\\to\\infty}\\dfrac{2n}{n+1}=2$，部分和数列收敛，故级数收敛，和 $S=2$。', '$u_1=S_1=1$；当 $n\\geqslant 2$ 时，$u_n=S_n-S_{n-1}=\\dfrac{2n}{n+1}-\\dfrac{2(n-1)}{n}=\\dfrac{2[n^{2}-(n^{2}-1)]}{n(n+1)}=\\dfrac{2}{n(n+1)}$。', '$n=1$ 时 $\\dfrac{2}{1\\times 2}=1$ 也符合，故 $u_n=\\dfrac{2}{n(n+1)}$（$n=1,2,\\cdots$），级数的和 $S=2$。'],
    answerLabel: '详解',
  },

  // dut-10-4 比较判别法
  {
    id: 'xp-dut-10-4-1', sectionId: 'dut-10-2', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '设正项级数 $\\sum_{n=1}^{\\infty}u_n$、$\\sum_{n=1}^{\\infty}v_n$ 满足 $\\lim_{n\\to\\infty}\\dfrac{u_n}{v_n}=0$，且 $\\sum_{n=1}^{\\infty}v_n$ 收敛，则',
    options: ['$\\sum_{n=1}^{\\infty}u_n$ 必收敛', '$\\sum_{n=1}^{\\infty}u_n$ 必发散', '$\\sum_{n=1}^{\\infty}u_n$ 可能收敛也可能发散', '$\\sum_{n=1}^{\\infty}u_n$ 与 $\\sum_{n=1}^{\\infty}v_n$ 敛散性相反'], correct: 'A',
    hint: ['比较判别法的极限形式：$l=0$ 时，大级数收敛可推小级数收敛。', '$l=0$ 说明从某项起 $u_n\\leqslant v_n$，再用比较判别法。'],
    answer: ['由 $\\lim\\limits_{n\\to\\infty}\\dfrac{u_n}{v_n}=0$，存在 $N$，当 $n>N$ 时 $\\dfrac{u_n}{v_n}<1$，即 $u_n<v_n$。', '$\\sum v_n$ 收敛，由比较判别法（去掉有限项不影响敛散性）知 $\\sum u_n$ 收敛。这正是极限形式中 $l=0$ 的情形。选 A。'],
  },
  {
    id: 'xp-dut-10-4-2', sectionId: 'dut-10-2', type: 'judge', source: DUT,
    stem: '判断：比较判别法中，若把条件「$u_n\\leqslant v_n$（$n=1,2,\\cdots$）」放宽为「存在正整数 $N$ 与常数 $k>0$，当 $n>N$ 时恒有 $u_n\\leqslant kv_n$」，则判别法的结论仍然成立。',
    options: ['正确', '错误'],
    hint: ['级数的敛散性与去掉、增加或改变有限项无关。', '收敛级数各项乘正常数 $k$ 后仍收敛，发散级数乘 $k\\neq 0$ 后仍发散。'],
    answer: ['前 $N$ 项是有限项，不影响敛散性；对 $n>N$ 的部分，$\\sum kv_n$ 与 $\\sum v_n$ 敛散性相同（数乘性质，$k>0$）。', '于是「$\\sum v_n$ 收敛 $\\Rightarrow$ $\\sum u_n$ 收敛」「$\\sum u_n$ 发散 $\\Rightarrow$ $\\sum v_n$ 发散」的结论照常成立。判断为「正确」。'],
  },
  {
    id: 'xp-dut-10-4-3', sectionId: 'dut-10-2', type: 'solution', source: STEWART,
    stem: '判断级数 $\\sum_{n=1}^{\\infty}\\dfrac{1}{\\sqrt{n(n+1)}}$ 的敛散性。',
    hint: ['通项约为 $\\dfrac{1}{n}$ 的量级，选调和级数 $\\sum\\dfrac{1}{n}$ 作比较对象。', '用比较判别法的极限形式，计算 $\\lim\\limits_{n\\to\\infty}\\dfrac{u_n}{1/n}$。'],
    answer: ['记 $u_n=\\dfrac{1}{\\sqrt{n(n+1)}}$，取 $v_n=\\dfrac{1}{n}$，则 $\\lim\\limits_{n\\to\\infty}\\dfrac{u_n}{v_n}=\\lim\\limits_{n\\to\\infty}\\dfrac{n}{\\sqrt{n^{2}+n}}=\\lim\\limits_{n\\to\\infty}\\dfrac{1}{\\sqrt{1+\\frac{1}{n}}}=1$。', '$0<1<+\\infty$，由极限形式知两级数同敛散；调和级数 $\\sum\\dfrac{1}{n}$ 发散，故原级数发散。', '（也可直接比较：$\\sqrt{n(n+1)}<n+1$，故 $u_n>\\dfrac{1}{n+1}$，而 $\\sum\\dfrac{1}{n+1}$ 发散。）'],
    answerLabel: '详解',
  },

  // dut-10-5 比值判别法
  {
    id: 'xp-dut-10-5-1', sectionId: 'dut-10-2', type: 'choice', source: PK, difficulty: 'basic',
    stem: '对正项级数 $\\sum_{n=1}^{\\infty}u_n$ 使用比值判别法，若 $\\lim_{n\\to\\infty}\\dfrac{u_{n+1}}{u_n}=1$，则',
    options: ['级数必收敛', '级数必发散', '级数可能收敛也可能发散', '通项必不趋于零'], correct: 'C',
    hint: ['$\\rho=1$ 是比值判别法的失效情形。', '想想 p 级数：$\\sum\\dfrac{1}{n}$ 与 $\\sum\\dfrac{1}{n^{2}}$ 的比值极限都是 $1$。'],
    answer: ['$\\rho=1$ 时判别法失效：如 $\\sum\\dfrac{1}{n}$ 与 $\\sum\\dfrac{1}{n^{2}}$ 都满足 $\\lim\\dfrac{u_{n+1}}{u_n}=1$，但前者发散、后者收敛。', '此时需改用比较判别法等其他方法。选 C。'],
  },
  {
    id: 'xp-dut-10-5-2', sectionId: 'dut-10-2', type: 'blank', source: THOMAS, difficulty: 'intermediate',
    stem: '用比值判别法判别级数 $\\sum_{n=1}^{\\infty}\\dfrac{n}{2^{n}}$ 时，极限 $\\rho=\\lim_{n\\to\\infty}\\dfrac{u_{n+1}}{u_n}=$',
    correct: '1/2', answerLatex: '\\dfrac{1}{2}', accept: ['0.5'],
    hint: ['$\\dfrac{u_{n+1}}{u_n}=\\dfrac{n+1}{2^{n+1}}\\cdot\\dfrac{2^{n}}{n}$。', '化简后令 $n\\to\\infty$；$\\rho<1$ 说明级数收敛。'],
    answer: ['$\\dfrac{u_{n+1}}{u_n}=\\dfrac{n+1}{2^{n+1}}\\cdot\\dfrac{2^{n}}{n}=\\dfrac{1}{2}\\cdot\\dfrac{n+1}{n}$。', '$\\rho=\\lim\\limits_{n\\to\\infty}\\dfrac{1}{2}\\left(1+\\dfrac{1}{n}\\right)=\\dfrac{1}{2}<1$，故级数收敛。'],
  },
  {
    id: 'xp-dut-10-5-3', sectionId: 'dut-10-2', type: 'solution', source: DUT,
    stem: '判断级数 $\\sum_{n=1}^{\\infty}\\dfrac{2^{n}\\,n!}{n^{n}}$ 的敛散性。',
    hint: ['通项含阶乘与 $n$ 次幂，宜用比值判别法。', '$\\dfrac{u_{n+1}}{u_n}=2\\left(\\dfrac{n}{n+1}\\right)^{n}=\\dfrac{2}{\\left(1+\\frac{1}{n}\\right)^{n}}$，利用重要极限 $\\left(1+\\dfrac{1}{n}\\right)^{n}\\to\\mathrm{e}$。'],
    answer: ['$\\dfrac{u_{n+1}}{u_n}=\\dfrac{2^{n+1}(n+1)!}{(n+1)^{n+1}}\\cdot\\dfrac{n^{n}}{2^{n}\\,n!}=\\dfrac{2(n+1)\\,n^{n}}{(n+1)^{n+1}}=\\dfrac{2}{\\left(1+\\frac{1}{n}\\right)^{n}}$。', '$\\rho=\\lim\\limits_{n\\to\\infty}\\dfrac{u_{n+1}}{u_n}=\\dfrac{2}{\\mathrm{e}}\\approx 0.736<1$。', '由比值判别法，级数收敛。'],
    answerLabel: '详解',
  },

  // dut-10-6 根值判别法
  {
    id: 'xp-dut-10-6-1', sectionId: 'dut-10-2', type: 'choice', source: ECNU, difficulty: 'intermediate',
    stem: '级数 $\\sum_{n=1}^{\\infty}\\left(\\dfrac{n}{2n+1}\\right)^{n}$ 的敛散性为',
    options: ['收敛', '发散', '根值 $g=1$，判别法失效', '通项不趋于零'], correct: 'A',
    hint: ['通项是 $n$ 次幂形式，宜用根值判别法。', '$\\sqrt[n]{u_n}=\\dfrac{n}{2n+1}$，求其极限。'],
    answer: ['$\\lim\\limits_{n\\to\\infty}\\sqrt[n]{u_n}=\\lim\\limits_{n\\to\\infty}\\dfrac{n}{2n+1}=\\dfrac{1}{2}<1$。', '由根值判别法（柯西判别法），级数收敛。选 A。'],
  },
  {
    id: 'xp-dut-10-6-2', sectionId: 'dut-10-2', type: 'blank', source: TJ, difficulty: 'intermediate',
    stem: '用根值判别法判别级数 $\\sum_{n=1}^{\\infty}\\left(\\dfrac{2n+1}{3n+2}\\right)^{n}$ 时，极限 $g=\\lim_{n\\to\\infty}\\sqrt[n]{u_n}=$',
    correct: '2/3', answerLatex: '\\dfrac{2}{3}',
    hint: ['$\\sqrt[n]{u_n}=\\dfrac{2n+1}{3n+2}$。', '分子分母同除以 $n$ 再取极限；$g<1$ 说明级数收敛。'],
    answer: ['$\\sqrt[n]{u_n}=\\dfrac{2n+1}{3n+2}$。', '$g=\\lim\\limits_{n\\to\\infty}\\dfrac{2n+1}{3n+2}=\\dfrac{2}{3}<1$，由根值判别法知级数收敛。'],
  },
  {
    id: 'xp-dut-10-6-3', sectionId: 'dut-10-2', type: 'solution', source: STEWART,
    stem: '讨论级数 $\\sum_{n=1}^{\\infty}\\dfrac{a^{n}}{n^{2}}$（$a>0$）的敛散性。',
    hint: ['用根值判别法：$\\sqrt[n]{u_n}=\\dfrac{a}{(\\sqrt[n]{n})^{2}}$，而 $\\sqrt[n]{n}\\to 1$。', '$g=a=1$ 时判别法失效，此时级数化为 p 级数 $\\sum\\dfrac{1}{n^{2}}$。'],
    answer: ['$\\lim\\limits_{n\\to\\infty}\\sqrt[n]{u_n}=\\lim\\limits_{n\\to\\infty}\\dfrac{a}{\\left(\\sqrt[n]{n}\\right)^{2}}=a$（因 $\\sqrt[n]{n}\\to 1$）。', '当 $0<a<1$ 时 $g<1$，级数收敛；当 $a>1$ 时 $g>1$，级数发散。', '当 $a=1$ 时根值判别法失效，级数为 $\\sum\\dfrac{1}{n^{2}}$，是 $p=2>1$ 的 p 级数，收敛。', '综上：$0<a\\leqslant 1$ 时级数收敛；$a>1$ 时级数发散。'],
    answerLabel: '详解',
  },

  // dut-10-7 交错级数及其审敛性
  {
    id: 'xp-dut-10-7-1', sectionId: 'dut-10-3', type: 'judge', source: ECNU,
    stem: '判断：若交错级数 $\\sum_{n=1}^{\\infty}(-1)^{n-1}u_n$（$u_n>0$）满足 $\\lim_{n\\to\\infty}u_n=0$，则该级数一定收敛。',
    options: ['正确', '错误'],
    hint: ['莱布尼茨判别法要求两个条件：单调递减且趋于零，缺一不可。', '试取 $u_{2k-1}=\\dfrac{1}{k}$，$u_{2k}=\\dfrac{1}{k^{2}}$，考察偶数项部分和 $S_{2n}$。'],
    answer: ['反例：取 $u_{2k-1}=\\dfrac{1}{k}$，$u_{2k}=\\dfrac{1}{k^{2}}$，则 $u_n>0$ 且 $u_n\\to 0$，但 $\\{u_n\\}$ 不单调。', '此时 $S_{2n}=\\sum_{k=1}^{n}\\left(\\dfrac{1}{k}-\\dfrac{1}{k^{2}}\\right)$，其中 $\\sum\\dfrac{1}{k}$ 发散、$\\sum\\dfrac{1}{k^{2}}$ 收敛，故 $S_{2n}\\to+\\infty$，级数发散。', '莱布尼茨判别法的单调性条件不可省略。判断为「错误」。'],
  },
  {
    id: 'xp-dut-10-7-2', sectionId: 'dut-10-3', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '设交错级数 $\\sum_{n=1}^{\\infty}(-1)^{n-1}u_n$（$u_n>0$）满足莱布尼茨判别法的条件，其和为 $S$，则',
    options: ['$S>u_1$', '$0\\leqslant S\\leqslant u_1$', '$S<0$', '$S=u_1$'], correct: 'B',
    hint: ['偶数项部分和 $S_{2n}$ 单调增加，奇数项部分和 $S_{2n-1}$ 单调减少。', '$S_{2n}\\leqslant S\\leqslant S_{2n-1}$，令 $n\\to\\infty$ 并结合 $S_1=u_1$。'],
    answer: ['由莱布尼茨判别法的证明：$S_{2n}$ 单调增加、$S_{2n-1}$ 单调减少，且 $S_{2n}\\leqslant S_{2n-1}\\leqslant S_1=u_1$，两者收敛于同一极限 $S$。', '故 $0\\leqslant S_{2n}\\leqslant S\\leqslant S_{2n-1}\\leqslant u_1$，即 $0\\leqslant S\\leqslant u_1$。选 B。'],
  },
  {
    id: 'xp-dut-10-7-3', sectionId: 'dut-10-3', type: 'blank', source: THOMAS, difficulty: 'intermediate',
    stem: '对交错级数 $\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n-1}}{n}$，用部分和 $S_n$ 近似其和 $S$，由莱布尼茨判别法，误差 $|r_n|$ 不超过（用含 $n$ 的式子表示）',
    correct: '1/(n+1)', answerLatex: '\\dfrac{1}{n+1}',
    hint: ['满足莱布尼茨条件的交错级数，余项满足 $|r_n|\\leqslant u_{n+1}$。', '这里 $u_{n+1}=\\dfrac{1}{n+1}$。'],
    answer: ['莱布尼茨判别法的推论：余项 $r_n=S-S_n$ 满足 $|r_n|\\leqslant u_{n+1}$（误差不超过被舍去的第一项）。', '本题 $u_{n+1}=\\dfrac{1}{n+1}$，故 $|r_n|\\leqslant\\dfrac{1}{n+1}$。'],
  },

  // dut-10-8 绝对收敛和条件收敛
  {
    id: 'xp-dut-10-8-1', sectionId: 'dut-10-3', type: 'choice', source: STEWART, difficulty: 'intermediate',
    stem: '级数 $\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n-1}}{\\sqrt{n}}$ 是',
    options: ['绝对收敛的', '发散的', '敛散性无法确定', '条件收敛的'], correct: 'D',
    hint: ['先看原级数：$\\dfrac{1}{\\sqrt{n}}$ 单调递减趋于零，用莱布尼茨判别法。', '再看绝对值级数 $\\sum\\dfrac{1}{\\sqrt{n}}$：$p=\\dfrac{1}{2}$ 的 p 级数。'],
    answer: ['原级数为交错级数，$u_n=\\dfrac{1}{\\sqrt{n}}$ 单调递减且趋于零，由莱布尼茨判别法收敛。', '绝对值级数 $\\sum\\dfrac{1}{\\sqrt{n}}$ 是 $p=\\dfrac{1}{2}\\leqslant 1$ 的 p 级数，发散。', '原级数收敛而绝对值级数发散，故为条件收敛。选 D。'],
  },
  {
    id: 'xp-dut-10-8-2', sectionId: 'dut-10-3', type: 'judge', source: THOMAS,
    stem: '判断：若级数 $\\sum_{n=1}^{\\infty}|u_n|$ 发散，则级数 $\\sum_{n=1}^{\\infty}u_n$ 必发散。',
    options: ['正确', '错误'],
    hint: ['「绝对收敛必收敛」的逆否命题是「原级数发散则绝对值级数发散」，方向不要弄反。', '想想条件收敛的级数，如 $\\sum\\dfrac{(-1)^{n-1}}{n}$。'],
    answer: ['反例：$\\sum\\dfrac{(-1)^{n-1}}{n}$ 收敛（莱布尼茨判别法），但其绝对值级数 $\\sum\\dfrac{1}{n}$ 是调和级数，发散——这正是条件收敛。', '正确的结论是：$\\sum|u_n|$ 收敛 $\\Rightarrow$ $\\sum u_n$ 收敛；反之不成立。判断为「错误」。'],
  },
  {
    id: 'xp-dut-10-8-3', sectionId: 'dut-10-3', type: 'solution', source: PK,
    stem: '判断级数 $\\sum_{n=1}^{\\infty}\\dfrac{\\cos n}{n^{2}}$ 是绝对收敛还是条件收敛。',
    hint: ['通项符号不定，先考察绝对值级数。', '$\\left|\\dfrac{\\cos n}{n^{2}}\\right|\\leqslant\\dfrac{1}{n^{2}}$，用比较判别法。'],
    answer: ['因 $|\\cos n|\\leqslant 1$，故 $\\left|\\dfrac{\\cos n}{n^{2}}\\right|\\leqslant\\dfrac{1}{n^{2}}$。', '$\\sum\\dfrac{1}{n^{2}}$ 是 $p=2>1$ 的 p 级数，收敛；由比较判别法，$\\sum\\left|\\dfrac{\\cos n}{n^{2}}\\right|$ 收敛。', '绝对值级数收敛，故原级数绝对收敛（从而收敛，且 $\\left|\\sum\\dfrac{\\cos n}{n^{2}}\\right|\\leqslant\\sum\\dfrac{1}{n^{2}}$）。'],
    answerLabel: '详解',
  },

  // dut-10-9 函数项级数的概念
  {
    id: 'xp-dut-10-9-1', sectionId: 'dut-10-4', type: 'choice', source: TJ, difficulty: 'basic',
    stem: '函数项级数 $\\sum_{n=0}^{\\infty}x^{n}=1+x+x^{2}+\\cdots$ 的收敛域为',
    options: ['$(-1,1)$', '$[-1,1]$', '$(-1,1]$', '$(-\\infty,+\\infty)$'], correct: 'A',
    hint: ['对每个固定的 $x$，这是公比为 $x$ 的等比级数：$|x|<1$ 时收敛，$|x|\\geqslant 1$ 时发散。', '检验端点 $x=\\pm 1$：通项不趋于零。'],
    answer: ['对每个固定的 $x$，级数是公比为 $x$ 的等比级数：$|x|<1$ 时收敛于 $\\dfrac{1}{1-x}$；$|x|\\geqslant 1$ 时发散。', '端点处：$x=1$ 时通项恒为 $1$，$x=-1$ 时通项在 $\\pm 1$ 间摆动，均不趋于零，级数发散。', '故收敛域为 $(-1,1)$，和函数 $S(x)=\\dfrac{1}{1-x}$。选 A。'],
  },
  {
    id: 'xp-dut-10-9-2', sectionId: 'dut-10-4', type: 'judge', source: ECNU,
    stem: '判断：设 $x_0$ 是函数项级数 $\\sum_{n=1}^{\\infty}u_n(x)$ 的收敛点，$S(x)$ 为和函数，$S_n(x)$ 为部分和，则余项 $r_n(x_0)=S(x_0)-S_n(x_0)$ 满足 $\\lim_{n\\to\\infty}r_n(x_0)=0$。',
    options: ['正确', '错误'],
    hint: ['收敛点的定义：常数项级数 $\\sum u_n(x_0)$ 收敛，即 $S_n(x_0)\\to S(x_0)$。', '余项就是和与部分和之差。'],
    answer: ['由收敛点的定义，$\\lim\\limits_{n\\to\\infty}S_n(x_0)=S(x_0)$。', '于是 $\\lim\\limits_{n\\to\\infty}r_n(x_0)=\\lim\\limits_{n\\to\\infty}[S(x_0)-S_n(x_0)]=S(x_0)-S(x_0)=0$。这正是「级数在 $x_0$ 处收敛」的等价表述。判断为「正确」。'],
  },
  {
    id: 'xp-dut-10-9-3', sectionId: 'dut-10-4', type: 'solution', source: DUT,
    stem: '求函数项级数 $\\sum_{n=1}^{\\infty}\\dfrac{1}{n}\\left(\\dfrac{x}{x+1}\\right)^{n}$ 的收敛域。',
    hint: ['令 $t=\\dfrac{x}{x+1}$，级数化为 $\\sum\\dfrac{t^{n}}{n}$，其收敛域为 $[-1,1)$。', '解不等式 $-1\\leqslant\\dfrac{x}{x+1}<1$，注意 $x\\neq -1$。'],
    answer: ['令 $t=\\dfrac{x}{x+1}$（$x\\neq -1$），级数化为 $\\sum_{n=1}^{\\infty}\\dfrac{t^{n}}{n}$：$|t|<1$ 时绝对收敛，$t=-1$ 时为交错调和级数收敛，$t=1$ 时为调和级数发散，故关于 $t$ 的收敛域为 $[-1,1)$。', '由 $\\dfrac{x}{x+1}<1$ 得 $\\dfrac{-1}{x+1}<0$，即 $x>-1$；由 $\\dfrac{x}{x+1}\\geqslant -1$ 得 $\\dfrac{2x+1}{x+1}\\geqslant 0$，结合 $x>-1$ 得 $x\\geqslant -\\dfrac{1}{2}$。', '故原级数的收敛域为 $\\left[-\\dfrac{1}{2},+\\infty\\right)$。（$x=-\\dfrac{1}{2}$ 时 $t=-1$，级数收敛；$x\\to+\\infty$ 时 $t\\to 1^{-}$，始终有 $t<1$。）'],
    answerLabel: '详解',
  },

  // dut-10-10 幂级数及其收敛性
  {
    id: 'xp-dut-10-10-1', sectionId: 'dut-10-4', type: 'blank', source: THOMAS, difficulty: 'basic',
    stem: '幂级数 $\\sum_{n=1}^{\\infty}\\dfrac{x^{n}}{n\\cdot 3^{n}}$ 的收敛半径 $R=$',
    correct: '3', answerLatex: '3',
    hint: ['$a_n=\\dfrac{1}{n\\cdot 3^{n}}$，先求 $\\rho=\\lim\\limits_{n\\to\\infty}\\left|\\dfrac{a_{n+1}}{a_n}\\right|$。', '$R=\\dfrac{1}{\\rho}$。'],
    answer: ['$\\rho=\\lim\\limits_{n\\to\\infty}\\left|\\dfrac{a_{n+1}}{a_n}\\right|=\\lim\\limits_{n\\to\\infty}\\dfrac{n\\cdot 3^{n}}{(n+1)\\cdot 3^{n+1}}=\\dfrac{1}{3}$。', '故收敛半径 $R=\\dfrac{1}{\\rho}=3$。'],
  },
  {
    id: 'xp-dut-10-10-2', sectionId: 'dut-10-4', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '幂级数 $\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n-1}}{n}x^{n}$ 的收敛域为',
    options: ['$[-1,1)$', '$(-1,1)$', '$(-1,1]$', '$[-1,1]$'], correct: 'C',
    hint: ['先求收敛半径：$\\rho=\\lim\\dfrac{n}{n+1}=1$，$R=1$。', '再分别检验 $x=1$（交错调和级数）与 $x=-1$（调和级数）两个端点。'],
    answer: ['$\\rho=\\lim\\limits_{n\\to\\infty}\\dfrac{n}{n+1}=1$，故 $R=1$，收敛区间为 $(-1,1)$。', '$x=1$ 时级数为 $\\sum\\dfrac{(-1)^{n-1}}{n}$，由莱布尼茨判别法收敛；$x=-1$ 时级数为 $\\sum\\dfrac{(-1)^{n-1}(-1)^{n}}{n}=-\\sum\\dfrac{1}{n}$，发散。', '故收敛域为 $(-1,1]$。选 C。'],
  },
  {
    id: 'xp-dut-10-10-3', sectionId: 'dut-10-4', type: 'solution', source: STEWART,
    stem: '求缺项幂级数 $\\sum_{n=0}^{\\infty}\\dfrac{(-1)^{n}}{2n+1}x^{2n+1}$ 的收敛半径与收敛域。',
    hint: ['缺项级数不能直接套系数比公式，应对通项用比值判别法：$\\lim\\left|\\dfrac{u_{n+1}(x)}{u_n(x)}\\right|=x^{2}$。', '端点 $x=\\pm 1$ 处得到交错级数，用莱布尼茨判别法。'],
    answer: ['记 $u_n(x)=\\dfrac{(-1)^{n}}{2n+1}x^{2n+1}$，则 $\\lim\\limits_{n\\to\\infty}\\left|\\dfrac{u_{n+1}(x)}{u_n(x)}\\right|=\\lim\\limits_{n\\to\\infty}\\dfrac{2n+1}{2n+3}|x|^{2}=x^{2}$。', '当 $x^{2}<1$ 即 $|x|<1$ 时级数绝对收敛；当 $|x|>1$ 时通项不趋于零，级数发散。故收敛半径 $R=1$。', '$x=1$ 时级数为 $\\sum\\dfrac{(-1)^{n}}{2n+1}$，$x=-1$ 时级数为 $\\sum\\dfrac{(-1)^{n+1}}{2n+1}$，均由莱布尼茨判别法收敛。', '故收敛域为 $[-1,1]$。（其和函数为 $\\arctan x$。）'],
    answerLabel: '详解',
  },

  // dut-10-11 幂级数的运算
  {
    id: 'xp-dut-10-11-1', sectionId: 'dut-10-4', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '设幂级数 $\\sum_{n=0}^{\\infty}a_nx^{n}$ 的收敛半径为 $2$，则逐项求导所得级数 $\\sum_{n=1}^{\\infty}na_nx^{n-1}$ 的收敛半径为',
    options: ['$1$', '$2$', '$4$', '不能确定，与系数 $a_n$ 有关'], correct: 'B',
    hint: ['逐项求导定理：求导后的幂级数收敛半径不变。', '端点处的敛散性可能改变，但收敛半径不变。'],
    answer: ['由幂级数的逐项求导定理：和函数在收敛区间内可导，可逐项求导，且逐项求导后所得幂级数的收敛半径仍为 $R$。', '故收敛半径仍为 $2$（但端点 $x=\\pm 2$ 处的敛散性可能改变）。选 B。'],
  },
  {
    id: 'xp-dut-10-11-2', sectionId: 'dut-10-4', type: 'blank', source: DUT, difficulty: 'intermediate',
    stem: '利用 $\\sum_{n=1}^{\\infty}nx^{n}=\\dfrac{x}{(1-x)^{2}}$（$|x|<1$），数项级数 $\\sum_{n=1}^{\\infty}\\dfrac{n}{2^{n}}=$',
    correct: '2', answerLatex: '2',
    hint: ['取 $x=\\dfrac{1}{2}$，则 $nx^{n}=\\dfrac{n}{2^{n}}$。', '计算 $\\dfrac{1/2}{(1-1/2)^{2}}$。'],
    answer: ['在 $\\sum_{n=1}^{\\infty}nx^{n}=\\dfrac{x}{(1-x)^{2}}$ 中取 $x=\\dfrac{1}{2}\\in(-1,1)$。', '得 $\\sum_{n=1}^{\\infty}\\dfrac{n}{2^{n}}=\\dfrac{\\frac{1}{2}}{\\left(1-\\frac{1}{2}\\right)^{2}}=\\dfrac{\\frac{1}{2}}{\\frac{1}{4}}=2$。'],
  },
  {
    id: 'xp-dut-10-11-3', sectionId: 'dut-10-4', type: 'solution', source: ECNU,
    stem: '构造幂级数求数项级数 $\\sum_{n=1}^{\\infty}\\dfrac{2n-1}{2^{n}}$ 的和。',
    hint: ['考虑 $S(x)=\\sum_{n=1}^{\\infty}(2n-1)x^{n}=2\\sum nx^{n}-\\sum x^{n}$，再取 $x=\\dfrac{1}{2}$。', '利用 $\\sum_{n=1}^{\\infty}x^{n}=\\dfrac{x}{1-x}$ 与逐项求导所得 $\\sum_{n=1}^{\\infty}nx^{n}=\\dfrac{x}{(1-x)^{2}}$（$|x|<1$）。'],
    answer: ['当 $|x|<1$ 时，$\\sum_{n=1}^{\\infty}x^{n}=\\dfrac{x}{1-x}$；逐项求导得 $\\sum_{n=1}^{\\infty}nx^{n-1}=\\dfrac{1}{(1-x)^{2}}$，故 $\\sum_{n=1}^{\\infty}nx^{n}=\\dfrac{x}{(1-x)^{2}}$。', '于是 $S(x)=\\sum_{n=1}^{\\infty}(2n-1)x^{n}=\\dfrac{2x}{(1-x)^{2}}-\\dfrac{x}{1-x}$，$|x|<1$。', '取 $x=\\dfrac{1}{2}$：$\\sum_{n=1}^{\\infty}\\dfrac{2n-1}{2^{n}}=S\\left(\\dfrac{1}{2}\\right)=\\dfrac{2\\times\\frac{1}{2}}{\\left(\\frac{1}{2}\\right)^{2}}-\\dfrac{\\frac{1}{2}}{\\frac{1}{2}}=4-1=3$。'],
    answerLabel: '详解',
  },

  // dut-10-12 麦克劳林级数
  {
    id: 'xp-dut-10-12-1', sectionId: 'dut-10-5', type: 'judge', source: PK,
    stem: '判断：若函数 $f(x)$ 在 $x=0$ 的某邻域内能展开成幂级数 $f(x)=\\sum_{n=0}^{\\infty}a_nx^{n}$，则展开式是唯一的，且必有 $a_n=\\dfrac{f^{(n)}(0)}{n!}$。',
    options: ['正确', '错误'],
    hint: ['幂级数在收敛区间内可逐项求导任意次。', '求 $k$ 阶导后令 $x=0$，得 $f^{(k)}(0)=k!\\,a_k$。'],
    answer: ['由逐项可导性，$f^{(k)}(x)=\\sum_{n=k}^{\\infty}n(n-1)\\cdots(n-k+1)a_nx^{n-k}$，令 $x=0$ 得 $f^{(k)}(0)=k!\\,a_k$。', '故 $a_k=\\dfrac{f^{(k)}(0)}{k!}$ 由 $f$ 唯一确定，即展开式唯一，必为麦克劳林级数。判断为「正确」。'],
  },
  {
    id: 'xp-dut-10-12-2', sectionId: 'dut-10-5', type: 'choice', source: THOMAS, difficulty: 'basic',
    stem: '$f(x)=\\cos x$ 的麦克劳林展开式中，$x^{4}$ 的系数为',
    options: ['$-\\dfrac{1}{24}$', '$\\dfrac{1}{4}$', '$-\\dfrac{1}{4}$', '$\\dfrac{1}{24}$'], correct: 'D',
    hint: ['$\\cos x=1-\\dfrac{x^{2}}{2!}+\\dfrac{x^{4}}{4!}-\\cdots$。', '$4!=24$，注意 $x^{4}$ 项带正号。'],
    answer: ['$\\cos x=\\sum_{n=0}^{\\infty}\\dfrac{(-1)^{n}}{(2n)!}x^{2n}=1-\\dfrac{x^{2}}{2!}+\\dfrac{x^{4}}{4!}-\\cdots$，$x\\in(-\\infty,+\\infty)$。', '$x^{4}$ 项为 $\\dfrac{x^{4}}{4!}=\\dfrac{x^{4}}{24}$，系数为 $\\dfrac{1}{24}$。选 D。'],
  },
  {
    id: 'xp-dut-10-12-3', sectionId: 'dut-10-5', type: 'solution', source: STEWART,
    stem: '由 $\\sin x$ 的麦克劳林展开式逐项求导，写出 $\\cos x$ 的麦克劳林展开式，并求数项级数 $\\sum_{n=0}^{\\infty}\\dfrac{(-1)^{n}}{(2n)!}$ 的和。',
    hint: ['$\\sin x=x-\\dfrac{x^{3}}{3!}+\\dfrac{x^{5}}{5!}-\\cdots$，逐项求导即得 $\\cos x$ 的展开式。', '在展开式中令 $x=1$。'],
    answer: ['$\\sin x=\\sum_{n=0}^{\\infty}\\dfrac{(-1)^{n}}{(2n+1)!}x^{2n+1}$，$x\\in(-\\infty,+\\infty)$。逐项求导：$\\cos x=\\sum_{n=0}^{\\infty}\\dfrac{(-1)^{n}}{(2n)!}x^{2n}=1-\\dfrac{x^{2}}{2!}+\\dfrac{x^{4}}{4!}-\\cdots$，收敛半径仍为 $+\\infty$。', '令 $x=1$：$\\sum_{n=0}^{\\infty}\\dfrac{(-1)^{n}}{(2n)!}=\\cos 1$。'],
    answerLabel: '详解',
  },

  // dut-10-13 直接展开法
  {
    id: 'xp-dut-10-13-1', sectionId: 'dut-10-5', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '把函数 $f(x)=\\dfrac{1}{3-x}$ 展开成 $x$ 的幂级数，展开式成立的范围是',
    options: ['$(-3,3)$', '$(-1,1)$', '$[-3,3]$', '$(-\\infty,3)$'], correct: 'A',
    hint: ['先变形：$\\dfrac{1}{3-x}=\\dfrac{1}{3}\\cdot\\dfrac{1}{1-\\frac{x}{3}}$。', '利用 $\\dfrac{1}{1-t}=\\sum t^{n}$ 要求 $|t|<1$，这里 $t=\\dfrac{x}{3}$。'],
    answer: ['$\\dfrac{1}{3-x}=\\dfrac{1}{3}\\cdot\\dfrac{1}{1-\\frac{x}{3}}=\\dfrac{1}{3}\\sum_{n=0}^{\\infty}\\left(\\dfrac{x}{3}\\right)^{n}=\\sum_{n=0}^{\\infty}\\dfrac{x^{n}}{3^{n+1}}$。', '成立范围由 $\\left|\\dfrac{x}{3}\\right|<1$ 确定，即 $(-3,3)$；端点处通项不趋于零，级数发散。选 A。'],
  },
  {
    id: 'xp-dut-10-13-2', sectionId: 'dut-10-5', type: 'blank', source: ECNU, difficulty: 'intermediate',
    stem: '$\\ln(1+x)$ 的幂级数展开式中，$x^{3}$ 的系数为',
    correct: '1/3', answerLatex: '\\dfrac{1}{3}',
    hint: ['$\\ln(1+x)=x-\\dfrac{x^{2}}{2}+\\dfrac{x^{3}}{3}-\\cdots$（$-1<x\\leqslant 1$）。', '也可由 $\\dfrac{1}{1+x}=1-x+x^{2}-\\cdots$ 逐项积分得到。'],
    answer: ['由 $\\dfrac{1}{1+x}=\\sum_{n=0}^{\\infty}(-1)^{n}x^{n}$（$|x|<1$）从 $0$ 到 $x$ 逐项积分：$\\ln(1+x)=\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n-1}}{n}x^{n}=x-\\dfrac{x^{2}}{2}+\\dfrac{x^{3}}{3}-\\cdots$。', '$x^{3}$ 的系数为 $\\dfrac{(-1)^{2}}{3}=\\dfrac{1}{3}$。'],
  },
  {
    id: 'xp-dut-10-13-3', sectionId: 'dut-10-5', type: 'solution', source: TJ,
    stem: '把函数 $f(x)=\\dfrac{1}{x^{2}-3x+2}$ 展开成 $x$ 的幂级数，并指出成立范围。',
    hint: ['因式分解 $x^{2}-3x+2=(x-1)(x-2)$，拆成部分分式。', '$\\dfrac{1}{1-x}$ 与 $\\dfrac{1}{2-x}=\\dfrac{1}{2}\\cdot\\dfrac{1}{1-\\frac{x}{2}}$ 分别用几何级数展开，取公共范围。'],
    answer: ['$f(x)=\\dfrac{1}{(x-1)(x-2)}=\\dfrac{1}{x-2}-\\dfrac{1}{x-1}=\\dfrac{1}{1-x}-\\dfrac{1}{2-x}$。', '$\\dfrac{1}{1-x}=\\sum_{n=0}^{\\infty}x^{n}$（$|x|<1$）；$\\dfrac{1}{2-x}=\\dfrac{1}{2}\\cdot\\dfrac{1}{1-\\frac{x}{2}}=\\sum_{n=0}^{\\infty}\\dfrac{x^{n}}{2^{n+1}}$（$|x|<2$）。', '相减得 $f(x)=\\sum_{n=0}^{\\infty}\\left(1-\\dfrac{1}{2^{n+1}}\\right)x^{n}$，成立范围为两展开式的公共部分 $(-1,1)$。'],
    answerLabel: '详解',
  },

  // dut-10-14 三角级数
  {
    id: 'xp-dut-10-14-1', sectionId: 'dut-10-6', type: 'judge', source: STEWART,
    stem: '判断：三角级数 $\\dfrac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)$ 中，$\\cos nx$ 与 $\\sin nx$ 的周期为 $\\dfrac{2\\pi}{n}$，$2\\pi$ 是它们共同的周期，故该级数的和函数（若存在）是以 $2\\pi$ 为周期的周期函数。',
    options: ['正确', '错误'],
    hint: ['$\\cos n(x+2\\pi)=\\cos(nx+2n\\pi)=\\cos nx$，正弦同理。', '每一项都以 $2\\pi$ 为周期，部分和与其极限也如此。'],
    answer: ['对每个 $n$，$\\cos n(x+2\\pi)=\\cos nx$，$\\sin n(x+2\\pi)=\\sin nx$，即 $2\\pi$ 是每一项的周期（$\\dfrac{2\\pi}{n}$ 是其最小正周期）。', '于是部分和 $S_N(x+2\\pi)=S_N(x)$，令 $N\\to\\infty$ 得 $S(x+2\\pi)=S(x)$，和函数以 $2\\pi$ 为周期。判断为「正确」。'],
  },
  {
    id: 'xp-dut-10-14-2', sectionId: 'dut-10-6', type: 'choice', source: THOMAS, difficulty: 'basic',
    stem: '在简谐运动的叠加 $f(t)=A_0+\\sum_{n=1}^{\\infty}A_n\\sin(n\\omega t+\\varphi_n)$ 中，第 $n$ 次谐波 $A_n\\sin(n\\omega t+\\varphi_n)$ 的角频率与周期分别为',
    options: ['$\\omega$，$\\dfrac{2\\pi}{\\omega}$', '$n\\omega$，$\\dfrac{2n\\pi}{\\omega}$', '$n\\omega$，$\\dfrac{2\\pi}{n\\omega}$', '$\\dfrac{\\omega}{n}$，$\\dfrac{2n\\pi}{\\omega}$'], correct: 'C',
    hint: ['与 $A\\sin(\\omega t+\\varphi)$ 对照，第 $n$ 次谐波的角频率是 $n\\omega$。', '周期 $T=\\dfrac{2\\pi}{\\text{角频率}}$。'],
    answer: ['第 $n$ 次谐波为 $A_n\\sin(n\\omega t+\\varphi_n)$，角频率为 $n\\omega$。', '周期 $T_n=\\dfrac{2\\pi}{n\\omega}=\\dfrac{T_1}{n}$，即基波周期的 $\\dfrac{1}{n}$。选 C。'],
  },
  {
    id: 'xp-dut-10-14-3', sectionId: 'dut-10-6', type: 'blank', source: PK, difficulty: 'basic',
    stem: '三角级数 $\\dfrac{a_0}{2}+\\sum_{n=1}^{\\infty}(a_n\\cos nx+b_n\\sin nx)$ 中，若 $a_0=6$，则该级数的常数项为',
    correct: '3', answerLatex: '3',
    hint: ['常数项写成 $\\dfrac{a_0}{2}$ 而不是 $a_0$。', '这样写是为了使 $a_n$ 能有统一的积分表达式（见傅里叶系数公式）。'],
    answer: ['三角级数的常数项为 $\\dfrac{a_0}{2}=\\dfrac{6}{2}=3$。', '把常数项记为 $\\dfrac{a_0}{2}$ 的目的，是使 $a_0$ 与 $a_n$（$n\\geqslant 1$）有统一的形式 $a_n=\\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,\\mathrm{d}x$（$n=0$ 时 $\\cos 0=1$）。'],
  },

  // dut-10-15 周期为2π的函数的傅里叶展开
  {
    id: 'xp-dut-10-15-1', sectionId: 'dut-10-6', type: 'choice', source: ECNU, difficulty: 'intermediate',
    stem: '设周期为 $2\\pi$ 的函数 $f(x)$ 满足收敛定理的条件，$x_0$ 是 $f(x)$ 的跳跃间断点，且 $f(x_0^-)=1$，$f(x_0^+)=3$，则 $f(x)$ 的傅里叶级数在 $x_0$ 处收敛于',
    options: ['$1$', '$2$', '$3$', '不收敛'], correct: 'B',
    hint: ['收敛定理：在间断点处，傅里叶级数收敛于左右极限的平均值。', '计算 $\\dfrac{1}{2}[f(x_0^-)+f(x_0^+)]=\\dfrac{1+3}{2}$。'],
    answer: ['由狄利克雷收敛定理，在 $f(x)$ 的间断点 $x_0$ 处，傅里叶级数收敛于 $\\dfrac{1}{2}[f(x_0^-)+f(x_0^+)]$。', '$=\\dfrac{1}{2}(1+3)=2$。选 B。'],
  },
  {
    id: 'xp-dut-10-15-2', sectionId: 'dut-10-6', type: 'judge', source: TJ,
    stem: '判断：设 $f(x)$ 是周期为 $2\\pi$ 的奇函数且满足收敛定理的条件，则其傅里叶系数 $a_n=0$（$n=0,1,2,\\cdots$），傅里叶级数只含正弦项，且 $b_n=\\dfrac{2}{\\pi}\\int_{0}^{\\pi}f(x)\\sin nx\\,\\mathrm{d}x$。',
    options: ['正确', '错误'],
    hint: ['奇函数乘偶函数 $\\cos nx$ 仍是奇函数，在对称区间上积分为零。', '奇函数乘奇函数 $\\sin nx$ 是偶函数，积分可折半。'],
    answer: ['$f(x)$ 为奇函数，$f(x)\\cos nx$ 为奇函数，故 $a_n=\\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,\\mathrm{d}x=0$（含 $a_0$）。', '$f(x)\\sin nx$ 为偶函数，故 $b_n=\\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,\\mathrm{d}x=\\dfrac{2}{\\pi}\\int_{0}^{\\pi}f(x)\\sin nx\\,\\mathrm{d}x$，级数为正弦级数 $\\sum b_n\\sin nx$。判断为「正确」。'],
  },
  {
    id: 'xp-dut-10-15-3', sectionId: 'dut-10-6', type: 'solution', source: PK, difficulty: 'advanced',
    stem: '将函数 $f(x)=x^{2}$（$-\\pi\\leqslant x\\leqslant\\pi$）展开成傅里叶级数，并由此求数项级数 $\\sum_{n=1}^{\\infty}\\dfrac{1}{n^{2}}$ 的和。',
    hint: ['$f(x)=x^{2}$ 是偶函数，$b_n=0$，只需算 $a_0$ 与 $a_n=\\dfrac{2}{\\pi}\\int_{0}^{\\pi}x^{2}\\cos nx\\,\\mathrm{d}x$（两次分部积分）。', '展开式在 $[-\\pi,\\pi]$ 上处处成立，令 $x=\\pi$ 即得 $\\sum\\dfrac{1}{n^{2}}$。'],
    answer: ['周期延拓后 $f$ 连续且满足收敛定理条件。$f$ 为偶函数，$b_n=0$；$a_0=\\dfrac{2}{\\pi}\\int_{0}^{\\pi}x^{2}\\,\\mathrm{d}x=\\dfrac{2\\pi^{2}}{3}$。', '$a_n=\\dfrac{2}{\\pi}\\int_{0}^{\\pi}x^{2}\\cos nx\\,\\mathrm{d}x=\\dfrac{2}{\\pi}\\left[\\dfrac{x^{2}\\sin nx}{n}+\\dfrac{2x\\cos nx}{n^{2}}-\\dfrac{2\\sin nx}{n^{3}}\\right]_{0}^{\\pi}=\\dfrac{4(-1)^{n}}{n^{2}}$。', '故 $x^{2}=\\dfrac{\\pi^{2}}{3}+4\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n}}{n^{2}}\\cos nx$，$x\\in[-\\pi,\\pi]$。', '令 $x=\\pi$：$\\pi^{2}=\\dfrac{\\pi^{2}}{3}+4\\sum_{n=1}^{\\infty}\\dfrac{1}{n^{2}}$，得 $\\sum_{n=1}^{\\infty}\\dfrac{1}{n^{2}}=\\dfrac{\\pi^{2}}{6}$。'],
    answerLabel: '详解',
  },

  // dut-10-16 一般周期函数的傅里叶级数
  {
    id: 'xp-dut-10-16-1', sectionId: 'dut-10-6', type: 'blank', source: STEWART, difficulty: 'basic',
    stem: '周期为 $8$ 的函数 $f(x)$ 的傅里叶级数写成 $\\dfrac{a_0}{2}+\\sum_{n=1}^{\\infty}\\left(a_n\\cos\\dfrac{n\\pi x}{l}+b_n\\sin\\dfrac{n\\pi x}{l}\\right)$，其中 $l=$',
    correct: '4', answerLatex: '4',
    hint: ['一般周期函数的傅里叶级数中，周期为 $2l$。', '由 $2l=8$ 解出 $l$。'],
    answer: ['周期 $T=2l$，由 $2l=8$ 得 $l=4$。', '此时级数含 $\\cos\\dfrac{n\\pi x}{4}$、$\\sin\\dfrac{n\\pi x}{4}$，系数 $a_n=\\dfrac{1}{4}\\int_{-4}^{4}f(x)\\cos\\dfrac{n\\pi x}{4}\\,\\mathrm{d}x$，$b_n=\\dfrac{1}{4}\\int_{-4}^{4}f(x)\\sin\\dfrac{n\\pi x}{4}\\,\\mathrm{d}x$。'],
  },
  {
    id: 'xp-dut-10-16-2', sectionId: 'dut-10-6', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '设 $f(x)$ 是周期为 $2l$ 的偶函数且满足收敛定理的条件，则其傅里叶级数',
    options: ['只含正弦项（正弦级数）', '只含余弦项，不含常数项', '必同时含有正弦项与余弦项', '只含常数项与余弦项（余弦级数）'], correct: 'D',
    hint: ['偶函数乘 $\\sin\\dfrac{n\\pi x}{l}$ 是奇函数，对称区间上积分为零。', '常数项 $\\dfrac{a_0}{2}$ 一般不为零。'],
    answer: ['$f$ 为偶函数，$f(x)\\sin\\dfrac{n\\pi x}{l}$ 为奇函数，故 $b_n=\\dfrac{1}{l}\\int_{-l}^{l}f(x)\\sin\\dfrac{n\\pi x}{l}\\,\\mathrm{d}x=0$。', '而 $a_0=\\dfrac{2}{l}\\int_{0}^{l}f(x)\\,\\mathrm{d}x$、$a_n=\\dfrac{2}{l}\\int_{0}^{l}f(x)\\cos\\dfrac{n\\pi x}{l}\\,\\mathrm{d}x$ 一般不为零，级数为 $\\dfrac{a_0}{2}+\\sum a_n\\cos\\dfrac{n\\pi x}{l}$，即余弦级数。选 D。'],
  },
  {
    id: 'xp-dut-10-16-3', sectionId: 'dut-10-6', type: 'solution', source: THOMAS, difficulty: 'advanced',
    stem: '将函数 $f(x)=x$（$0\\leqslant x\\leqslant 2$）展开成正弦级数。',
    hint: ['作奇延拓再以 $4$ 为周期延拓，$l=2$，$b_n=\\dfrac{2}{2}\\int_{0}^{2}x\\sin\\dfrac{n\\pi x}{2}\\,\\mathrm{d}x$。', '分部积分；注意 $x=2$ 处延拓后的函数有跳跃，级数收敛于 $0$。'],
    answer: ['将 $f$ 在 $(-2,0)$ 上作奇延拓、再以 $4$ 为周期作周期延拓，满足收敛定理条件。$l=2$，$a_n=0$，$b_n=\\int_{0}^{2}x\\sin\\dfrac{n\\pi x}{2}\\,\\mathrm{d}x$。', '分部积分：$b_n=\\left[-\\dfrac{2x}{n\\pi}\\cos\\dfrac{n\\pi x}{2}\\right]_{0}^{2}+\\dfrac{2}{n\\pi}\\int_{0}^{2}\\cos\\dfrac{n\\pi x}{2}\\,\\mathrm{d}x=-\\dfrac{4}{n\\pi}\\cos n\\pi+\\left[\\dfrac{4}{n^{2}\\pi^{2}}\\sin\\dfrac{n\\pi x}{2}\\right]_{0}^{2}=\\dfrac{4(-1)^{n+1}}{n\\pi}$。', '故 $x=\\dfrac{4}{\\pi}\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n+1}}{n}\\sin\\dfrac{n\\pi x}{2}$，$x\\in[0,2)$；在 $x=2$ 处延拓后的函数左右极限为 $2$ 与 $-2$，级数收敛于 $\\dfrac{1}{2}(2-2)=0$。'],
    answerLabel: '详解',
  },

  // ===== 北大 pku · 第7章 重积分 =====
  // pk-7-1 二重积分的概念与性质
  {
    id: 'xp-pk-7-1-1', sectionId: 'pk-7-1', type: 'judge', source: TJ,
    stem: '判断：若 $f(x,y)$ 在有界闭区域 $D$ 上连续，则 $f(x,y)$ 在 $D$ 上可积。',
    options: ['正确', '错误'],
    hint: ['回忆二重积分的可积性定理（定理 1.1）。', '连续函数在闭区域上一致连续，可保证达布上和与下和之差趋于零。'],
    answer: ['由可积性定理：有界闭区域上的连续函数必可积。连续性保证分割加细时振幅一致趋于零，从而积分和的极限存在。故判断为「正确」。'],
  },
  {
    id: 'xp-pk-7-1-2', sectionId: 'pk-7-1', type: 'blank', source: PK, difficulty: 'basic',
    stem: '设 $D=\\{(x,y):0\\le x\\le 2,\\ 0\\le y\\le 3\\}$，则 $\\displaystyle\\iint_{D}2\\,\\mathrm{d}\\sigma=$',
    correct: '12', answerLatex: '12',
    hint: ['$\\iint_{D}\\mathrm{d}\\sigma$ 等于区域 $D$ 的面积。', '常数因子可提到积分号外：$\\iint_{D}2\\,\\mathrm{d}\\sigma=2\\cdot S_{D}$。'],
    answer: ['由二重积分的性质，$\\iint_{D}2\\,\\mathrm{d}\\sigma=2\\iint_{D}\\mathrm{d}\\sigma=2S_{D}$。', '矩形 $D$ 的面积 $S_{D}=2\\times 3=6$，故积分值为 $2\\times 6=12$。'],
  },
  {
    id: 'xp-pk-7-1-3', sectionId: 'pk-7-1', type: 'choice', source: ECNU, difficulty: 'intermediate',
    stem: '设 $D=\\{(x,y):x^{2}+y^{2}\\le 1\\}$，$I_{1}=\\displaystyle\\iint_{D}(x^{2}+y^{2})\\,\\mathrm{d}\\sigma$，$I_{2}=\\displaystyle\\iint_{D}(x^{2}+y^{2})^{2}\\,\\mathrm{d}\\sigma$，则',
    options: ['$I_{1}<I_{2}$', '$I_{1}=I_{2}$', '$I_{1}>I_{2}$', '无法比较大小'], correct: 'C',
    hint: ['在 $D$ 上令 $t=x^{2}+y^{2}$，则 $0\\le t\\le 1$。', '当 $0\\le t\\le 1$ 时比较 $t^{2}$ 与 $t$ 的大小，再用保序性。'],
    answer: ['在 $D$ 上 $0\\le x^{2}+y^{2}\\le 1$，故 $(x^{2}+y^{2})^{2}\\le x^{2}+y^{2}$，且等号仅在原点与边界圆周上成立（面积为零的集合）。', '由保序性（严格形式）得 $I_{2}<I_{1}$，即 $I_{1}>I_{2}$。选 C。'],
  },

  // pk-7-2 二重积分的计算
  {
    id: 'xp-pk-7-2-1', sectionId: 'pk-7-2', type: 'blank', source: STEWART, difficulty: 'basic',
    stem: '$\\displaystyle\\int_{0}^{1}\\mathrm{d}x\\int_{0}^{1}(x+2y)\\,\\mathrm{d}y=$',
    correct: '3/2', answerLatex: '\\dfrac{3}{2}', accept: ['1.5'],
    hint: ['先算内层：把 $x$ 看作常数，对 $y$ 从 $0$ 到 $1$ 积分。', '内层结果为 $x+1$，再对 $x$ 从 $0$ 到 $1$ 积分。'],
    answer: ['内层：$\\int_{0}^{1}(x+2y)\\,\\mathrm{d}y=\\left[xy+y^{2}\\right]_{0}^{1}=x+1$。', '外层：$\\int_{0}^{1}(x+1)\\,\\mathrm{d}x=\\dfrac{1}{2}+1=\\dfrac{3}{2}$。'],
  },
  {
    id: 'xp-pk-7-2-2', sectionId: 'pk-7-2', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '设 $D=\\{(x,y):x^{2}+y^{2}\\le a^{2}\\}$（$a>0$），则 $\\displaystyle\\iint_{D}e^{-(x^{2}+y^{2})}\\,\\mathrm{d}\\sigma=$',
    options: ['$2\\pi(1-e^{-a^{2}})$', '$\\pi(1-e^{-a^{2}})$', '$\\pi(e^{-a^{2}}-1)$', '$\\dfrac{\\pi}{2}(1-e^{-a^{2}})$'], correct: 'B',
    hint: ['被积函数与区域都与圆有关，用极坐标：$x^{2}+y^{2}=r^{2}$，$\\mathrm{d}\\sigma=r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta$。', '$\\int_{0}^{a}e^{-r^{2}}r\\,\\mathrm{d}r=\\dfrac{1}{2}(1-e^{-a^{2}})$。'],
    answer: ['化为极坐标：$\\iint_{D}e^{-(x^{2}+y^{2})}\\,\\mathrm{d}\\sigma=\\int_{0}^{2\\pi}\\mathrm{d}\\theta\\int_{0}^{a}e^{-r^{2}}r\\,\\mathrm{d}r$。', '$\\int_{0}^{a}e^{-r^{2}}r\\,\\mathrm{d}r=\\left[-\\dfrac{1}{2}e^{-r^{2}}\\right]_{0}^{a}=\\dfrac{1}{2}(1-e^{-a^{2}})$。', '故积分值 $=2\\pi\\cdot\\dfrac{1}{2}(1-e^{-a^{2}})=\\pi(1-e^{-a^{2}})$。选 B。'],
  },
  {
    id: 'xp-pk-7-2-3', sectionId: 'pk-7-2', type: 'solution', source: TJ,
    stem: '交换积分次序并计算 $\\displaystyle\\int_{0}^{1}\\mathrm{d}y\\int_{y}^{1}e^{x^{2}}\\,\\mathrm{d}x$。',
    hint: ['$e^{x^{2}}$ 的原函数不是初等函数，必须先交换积分次序。', '积分区域为 $0\\le y\\le 1$，$y\\le x\\le 1$，即三角形 $0\\le y\\le x\\le 1$；改写成 $0\\le x\\le 1$，$0\\le y\\le x$。'],
    answer: ['积分区域 $D=\\{(x,y):0\\le y\\le 1,\\ y\\le x\\le 1\\}=\\{(x,y):0\\le x\\le 1,\\ 0\\le y\\le x\\}$。', '交换次序：$\\int_{0}^{1}\\mathrm{d}y\\int_{y}^{1}e^{x^{2}}\\,\\mathrm{d}x=\\int_{0}^{1}\\mathrm{d}x\\int_{0}^{x}e^{x^{2}}\\,\\mathrm{d}y=\\int_{0}^{1}xe^{x^{2}}\\,\\mathrm{d}x$。', '$\\int_{0}^{1}xe^{x^{2}}\\,\\mathrm{d}x=\\left[\\dfrac{1}{2}e^{x^{2}}\\right]_{0}^{1}=\\dfrac{e-1}{2}$。'],
    answerLabel: '详解',
  },

  // pk-7-3 三重积分的概念与计算
  {
    id: 'xp-pk-7-3-1', sectionId: 'pk-7-3', type: 'choice', source: THOMAS, difficulty: 'basic',
    stem: '球坐标 $(r,\\varphi,\\theta)$ 中，$r$ 为点到原点的距离，$\\varphi$ 为向径与 $z$ 轴正向的夹角，$\\theta$ 为方位角，则体积元素 $\\mathrm{d}V=$',
    options: ['$r\\sin\\varphi\\,\\mathrm{d}r\\,\\mathrm{d}\\varphi\\,\\mathrm{d}\\theta$', '$r^{2}\\cos\\varphi\\,\\mathrm{d}r\\,\\mathrm{d}\\varphi\\,\\mathrm{d}\\theta$', '$r^{2}\\,\\mathrm{d}r\\,\\mathrm{d}\\varphi\\,\\mathrm{d}\\theta$', '$r^{2}\\sin\\varphi\\,\\mathrm{d}r\\,\\mathrm{d}\\varphi\\,\\mathrm{d}\\theta$'], correct: 'D',
    hint: ['球坐标变换 $x=r\\sin\\varphi\\cos\\theta$，$y=r\\sin\\varphi\\sin\\theta$，$z=r\\cos\\varphi$。', '体积元素等于雅可比行列式的绝对值乘以 $\\mathrm{d}r\\,\\mathrm{d}\\varphi\\,\\mathrm{d}\\theta$。'],
    answer: ['球坐标变换的雅可比行列式绝对值为 $r^{2}\\sin\\varphi$（$0\\le\\varphi\\le\\pi$ 时 $\\sin\\varphi\\ge0$）。', '故 $\\mathrm{d}V=r^{2}\\sin\\varphi\\,\\mathrm{d}r\\,\\mathrm{d}\\varphi\\,\\mathrm{d}\\theta$。注意与柱坐标的 $r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta\\,\\mathrm{d}z$ 区分。选 D。'],
  },
  {
    id: 'xp-pk-7-3-2', sectionId: 'pk-7-3', type: 'blank', source: DUT, difficulty: 'basic',
    stem: '设 $\\Omega=[0,1]\\times[0,1]\\times[0,1]$ 为单位正方体，则 $\\displaystyle\\iiint_{\\Omega}(x+y+z)\\,\\mathrm{d}V=$',
    correct: '3/2', answerLatex: '\\dfrac{3}{2}', accept: ['1.5'],
    hint: ['由对称性，$\\iiint_{\\Omega}x\\,\\mathrm{d}V=\\iiint_{\\Omega}y\\,\\mathrm{d}V=\\iiint_{\\Omega}z\\,\\mathrm{d}V$。', '只需算 $\\iiint_{\\Omega}x\\,\\mathrm{d}V=\\int_{0}^{1}x\\,\\mathrm{d}x$。'],
    answer: ['由轮换对称性，$\\iiint_{\\Omega}(x+y+z)\\,\\mathrm{d}V=3\\iiint_{\\Omega}x\\,\\mathrm{d}V$。', '$\\iiint_{\\Omega}x\\,\\mathrm{d}V=\\int_{0}^{1}x\\,\\mathrm{d}x\\int_{0}^{1}\\mathrm{d}y\\int_{0}^{1}\\mathrm{d}z=\\dfrac{1}{2}$。', '故积分值 $=3\\times\\dfrac{1}{2}=\\dfrac{3}{2}$。'],
  },
  {
    id: 'xp-pk-7-3-3', sectionId: 'pk-7-3', type: 'solution', source: PK,
    stem: '计算 $\\displaystyle\\iiint_{\\Omega}(x^{2}+y^{2})\\,\\mathrm{d}V$，其中 $\\Omega$ 由旋转抛物面 $z=x^{2}+y^{2}$ 与平面 $z=1$ 所围成。',
    hint: ['被积函数含 $x^{2}+y^{2}$，区域绕 $z$ 轴旋转对称，用柱坐标。', '$\\Omega$：$0\\le\\theta\\le 2\\pi$，$0\\le r\\le 1$，$r^{2}\\le z\\le 1$；被积函数为 $r^{2}$，体积元素为 $r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta\\,\\mathrm{d}z$。'],
    answer: ['用柱坐标：$\\Omega=\\{(r,\\theta,z):0\\le\\theta\\le 2\\pi,\\ 0\\le r\\le 1,\\ r^{2}\\le z\\le 1\\}$。', '$\\iiint_{\\Omega}(x^{2}+y^{2})\\,\\mathrm{d}V=\\int_{0}^{2\\pi}\\mathrm{d}\\theta\\int_{0}^{1}r^{2}\\cdot r\\,\\mathrm{d}r\\int_{r^{2}}^{1}\\mathrm{d}z=2\\pi\\int_{0}^{1}r^{3}(1-r^{2})\\,\\mathrm{d}r$。', '$\\int_{0}^{1}(r^{3}-r^{5})\\,\\mathrm{d}r=\\dfrac{1}{4}-\\dfrac{1}{6}=\\dfrac{1}{12}$，故积分值 $=2\\pi\\times\\dfrac{1}{12}=\\dfrac{\\pi}{6}$。'],
    answerLabel: '详解',
  },

  // pk-7-4 重积分的应用
  {
    id: 'xp-pk-7-4-1', sectionId: 'pk-7-4', type: 'choice', source: ECNU, difficulty: 'intermediate',
    stem: '心脏线 $r=a(1+\\cos\\theta)$（$a>0$，$0\\le\\theta\\le 2\\pi$）所围区域的面积为',
    options: ['$\\dfrac{3\\pi a^{2}}{2}$', '$3\\pi a^{2}$', '$2\\pi a^{2}$', '$\\dfrac{3\\pi a^{2}}{4}$'], correct: 'A',
    hint: ['面积 $S=\\iint_{D}\\mathrm{d}\\sigma$，用极坐标并利用关于 $x$ 轴的对称性。', '$S=2\\int_{0}^{\\pi}\\mathrm{d}\\theta\\int_{0}^{a(1+\\cos\\theta)}r\\,\\mathrm{d}r=a^{2}\\int_{0}^{\\pi}(1+\\cos\\theta)^{2}\\,\\mathrm{d}\\theta$。'],
    answer: ['由对称性，$S=2\\int_{0}^{\\pi}\\mathrm{d}\\theta\\int_{0}^{a(1+\\cos\\theta)}r\\,\\mathrm{d}r=a^{2}\\int_{0}^{\\pi}(1+\\cos\\theta)^{2}\\,\\mathrm{d}\\theta$。', '展开并用半角公式：$(1+\\cos\\theta)^{2}=1+2\\cos\\theta+\\dfrac{1+\\cos 2\\theta}{2}$，在 $[0,\\pi]$ 上积分为 $\\pi+0+\\dfrac{\\pi}{2}=\\dfrac{3\\pi}{2}$。', '故 $S=\\dfrac{3\\pi a^{2}}{2}$。选 A。'],
  },
  {
    id: 'xp-pk-7-4-2', sectionId: 'pk-7-4', type: 'solution', source: STEWART,
    stem: '求球面 $x^{2}+y^{2}+z^{2}=a^{2}$（$a>0$）被圆柱面 $x^{2}+y^{2}=ax$ 所截下的（位于圆柱面内部的）部分的面积。',
    hint: ['由上下、前后对称性，只需算上半球面在 $D=\\{(x,y):x^{2}+y^{2}\\le ax\\}$ 上的部分再乘 $2$。', '上半球面 $z=\\sqrt{a^{2}-x^{2}-y^{2}}$ 的面积元素为 $\\dfrac{a}{\\sqrt{a^{2}-x^{2}-y^{2}}}\\,\\mathrm{d}x\\,\\mathrm{d}y$；$D$ 的极坐标表示为 $-\\dfrac{\\pi}{2}\\le\\theta\\le\\dfrac{\\pi}{2}$，$0\\le r\\le a\\cos\\theta$。'],
    answer: ['设所求面积为 $S$。由对称性 $S=2\\iint_{D}\\dfrac{a}{\\sqrt{a^{2}-x^{2}-y^{2}}}\\,\\mathrm{d}x\\,\\mathrm{d}y$，其中 $D$：$x^{2}+y^{2}\\le ax$。', '极坐标下 $D$：$-\\dfrac{\\pi}{2}\\le\\theta\\le\\dfrac{\\pi}{2}$，$0\\le r\\le a\\cos\\theta$，于是 $S=2a\\int_{-\\pi/2}^{\\pi/2}\\mathrm{d}\\theta\\int_{0}^{a\\cos\\theta}\\dfrac{r}{\\sqrt{a^{2}-r^{2}}}\\,\\mathrm{d}r$。', '内层：$\\left[-\\sqrt{a^{2}-r^{2}}\\right]_{0}^{a\\cos\\theta}=a-a|\\sin\\theta|$。', '$S=2a^{2}\\int_{-\\pi/2}^{\\pi/2}(1-|\\sin\\theta|)\\,\\mathrm{d}\\theta=2a^{2}(\\pi-2)=2\\pi a^{2}-4a^{2}$。'],
    answerLabel: '详解',
  },
  {
    id: 'xp-pk-7-4-3', sectionId: 'pk-7-4', type: 'judge', source: THOMAS,
    stem: '判断：光滑曲面 $z=f(x,y)$（$(x,y)\\in D$）的面积等于其投影区域 $D$ 的面积。',
    options: ['正确', '错误'],
    hint: ['曲面面积公式为 $S=\\iint_{D}\\sqrt{1+f_{x}^{2}+f_{y}^{2}}\\,\\mathrm{d}x\\,\\mathrm{d}y$。', '面积元素中的因子 $\\sqrt{1+f_{x}^{2}+f_{y}^{2}}$ 何时等于 $1$？'],
    answer: ['曲面面积 $S=\\iint_{D}\\sqrt{1+f_{x}^{2}+f_{y}^{2}}\\,\\mathrm{d}x\\,\\mathrm{d}y\\ge\\iint_{D}\\mathrm{d}x\\,\\mathrm{d}y=S_{D}$，等号仅当 $f_{x}\\equiv f_{y}\\equiv 0$（即曲面为水平平面片）时成立。', '一般曲面的面积严格大于投影区域的面积，例如倾斜平面片的面积是投影面积除以夹角余弦。故判断为「错误」。'],
  },

  // ===== 北大 pku · 第8章 曲线积分与曲面积分 =====
  // pk-8-1 第一型曲线积分
  {
    id: 'xp-pk-8-1-1', sectionId: 'pk-8-1', type: 'judge', source: TJ,
    stem: '判断：第一型曲线积分 $\\displaystyle\\int_{L}f(x,y)\\,\\mathrm{d}s$ 的值与曲线 $L$ 的方向无关。',
    options: ['正确', '错误'],
    hint: ['第一型曲线积分的积分和为 $\\sum f(\\xi_{i},\\eta_{i})\\Delta s_{i}$，其中 $\\Delta s_{i}$ 是什么？', '弧长 $\\Delta s_{i}$ 恒为正，与曲线的走向无关。'],
    answer: ['定义中 $\\Delta s_{i}$ 是小弧段的弧长，恒为正，不随曲线方向的改变而变号，故积分和及其极限与方向无关。', '这与第二型曲线积分（$\\Delta x_{i},\\Delta y_{i}$ 带符号、反向变号）本质不同。故判断为「正确」。'],
  },
  {
    id: 'xp-pk-8-1-2', sectionId: 'pk-8-1', type: 'blank', source: PK, difficulty: 'basic',
    stem: '设 $L$ 为连接点 $(0,0)$ 与 $(3,4)$ 的直线段，则 $\\displaystyle\\int_{L}\\mathrm{d}s=$',
    correct: '5', answerLatex: '5',
    hint: ['$\\int_{L}\\mathrm{d}s$ 的几何意义是曲线 $L$ 的弧长。', '直线段的长度用两点间距离公式。'],
    answer: ['$\\int_{L}\\mathrm{d}s$ 等于 $L$ 的弧长。', '直线段长度 $=\\sqrt{(3-0)^{2}+(4-0)^{2}}=\\sqrt{25}=5$。'],
  },
  {
    id: 'xp-pk-8-1-3', sectionId: 'pk-8-1', type: 'choice', source: ECNU, difficulty: 'intermediate',
    stem: '设 $L$ 为圆周 $x^{2}+y^{2}=a^{2}$（$a>0$），则 $\\displaystyle\\int_{L}(x^{2}+y^{2})\\,\\mathrm{d}s=$',
    options: ['$2\\pi a^{2}$', '$\\pi a^{3}$', '$2\\pi a^{3}$', '$4\\pi a^{3}$'], correct: 'C',
    hint: ['在曲线 $L$ 上被积函数恒等于 $a^{2}$，可直接提出积分号。', '$\\int_{L}\\mathrm{d}s$ 为圆周长 $2\\pi a$。'],
    answer: ['在 $L$ 上 $x^{2}+y^{2}=a^{2}$，故 $\\int_{L}(x^{2}+y^{2})\\,\\mathrm{d}s=a^{2}\\int_{L}\\mathrm{d}s$。', '圆周长为 $2\\pi a$，所以积分值 $=a^{2}\\cdot 2\\pi a=2\\pi a^{3}$。选 C。'],
  },

  // pk-8-2 第二型曲线积分
  {
    id: 'xp-pk-8-2-1', sectionId: 'pk-8-2', type: 'judge', source: DUT,
    stem: '判断：把有向曲线 $L$ 的方向反转得到 $L^{-}$，则 $\\displaystyle\\int_{L^{-}}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=-\\int_{L}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$。',
    options: ['正确', '错误'],
    hint: ['第二型曲线积分的积分和中 $\\Delta x_{i},\\Delta y_{i}$ 是带符号的坐标增量。', '方向反转后每个坐标增量都变号。'],
    answer: ['方向反转后，各小段的坐标增量 $\\Delta x_{i},\\Delta y_{i}$ 均变号，积分和整体变号，取极限后积分值变号。', '这是第二型曲线积分的方向性，也是它区别于第一型曲线积分的基本性质。故判断为「正确」。'],
  },
  {
    id: 'xp-pk-8-2-2', sectionId: 'pk-8-2', type: 'blank', source: STEWART, difficulty: 'basic',
    stem: '设 $L$ 为从点 $(0,0)$ 到点 $(1,2)$ 的直线段，则 $\\displaystyle\\int_{L}x\\,\\mathrm{d}y=$',
    correct: '1', answerLatex: '1',
    hint: ['$L$ 的方程为 $y=2x$，$x$ 从 $0$ 到 $1$。', '以 $x$ 为参数：$\\mathrm{d}y=2\\,\\mathrm{d}x$。'],
    answer: ['$L$：$y=2x$，$x$ 从 $0$ 到 $1$，故 $\\mathrm{d}y=2\\,\\mathrm{d}x$。', '$\\int_{L}x\\,\\mathrm{d}y=\\int_{0}^{1}x\\cdot 2\\,\\mathrm{d}x=\\left[x^{2}\\right]_{0}^{1}=1$。'],
  },
  {
    id: 'xp-pk-8-2-3', sectionId: 'pk-8-2', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '设 $L$ 为圆周 $x^{2}+y^{2}=a^{2}$（$a>0$），取逆时针方向，则 $\\displaystyle\\oint_{L}x\\,\\mathrm{d}y-y\\,\\mathrm{d}x=$',
    options: ['$\\pi a^{2}$', '$2\\pi a^{2}$', '$0$', '$-2\\pi a^{2}$'], correct: 'B',
    hint: ['参数化：$x=a\\cos t$，$y=a\\sin t$，$t$ 从 $0$ 到 $2\\pi$（逆时针）。', '$x\\,\\mathrm{d}y-y\\,\\mathrm{d}x=a^{2}(\\cos^{2}t+\\sin^{2}t)\\,\\mathrm{d}t$。'],
    answer: ['取参数 $x=a\\cos t$，$y=a\\sin t$，$t:0\\to 2\\pi$，则 $\\mathrm{d}x=-a\\sin t\\,\\mathrm{d}t$，$\\mathrm{d}y=a\\cos t\\,\\mathrm{d}t$。', '$x\\,\\mathrm{d}y-y\\,\\mathrm{d}x=a^{2}\\cos^{2}t\\,\\mathrm{d}t+a^{2}\\sin^{2}t\\,\\mathrm{d}t=a^{2}\\,\\mathrm{d}t$。', '故积分值 $=\\int_{0}^{2\\pi}a^{2}\\,\\mathrm{d}t=2\\pi a^{2}$（恰为圆面积的 $2$ 倍，这正是格林公式面积公式的体现）。选 B。'],
  },

  // pk-8-3 格林公式及其应用
  {
    id: 'xp-pk-8-3-1', sectionId: 'pk-8-3', type: 'choice', source: THOMAS, difficulty: 'intermediate',
    stem: '设 $P(x,y)$、$Q(x,y)$ 在单连通区域 $D$ 内有连续的一阶偏导数，则曲线积分 $\\displaystyle\\int_{L}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$ 在 $D$ 内与路径无关的充要条件是',
    options: ['在 $D$ 内恒有 $\\dfrac{\\partial P}{\\partial y}=\\dfrac{\\partial Q}{\\partial x}$', '在 $D$ 内恒有 $\\dfrac{\\partial P}{\\partial x}=\\dfrac{\\partial Q}{\\partial y}$', '在 $D$ 内恒有 $\\dfrac{\\partial P}{\\partial y}=-\\dfrac{\\partial Q}{\\partial x}$', '在 $D$ 内恒有 $\\dfrac{\\partial P}{\\partial x}+\\dfrac{\\partial Q}{\\partial y}=0$'], correct: 'A',
    hint: ['与路径无关 $\\Leftrightarrow$ 沿任意闭曲线积分为零，结合格林公式考察被积表达式。', '格林公式中出现的是 $\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}$。'],
    answer: ['由曲线积分基本定理，在单连通区域内，与路径无关 $\\Leftrightarrow$ 沿任意闭曲线积分为零 $\\Leftrightarrow$ $\\dfrac{\\partial P}{\\partial y}=\\dfrac{\\partial Q}{\\partial x}$ 恒成立 $\\Leftrightarrow$ $P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$ 是某函数 $u$ 的全微分。', 'B 是交叉偏导相等的错误配对；C 是柯西–黎曼型条件；D 是散度为零，均非所求。选 A。'],
  },
  {
    id: 'xp-pk-8-3-2', sectionId: 'pk-8-3', type: 'solution', source: PK,
    stem: '用格林公式计算 $\\displaystyle\\oint_{L}(x+y)\\,\\mathrm{d}x+xy\\,\\mathrm{d}y$，其中 $L$ 为以 $(0,0)$、$(1,0)$、$(1,1)$ 为顶点的三角形边界，取逆时针方向。',
    hint: ['验证格林公式条件：$P=x+y$，$Q=xy$ 处处有连续偏导数，$L$ 是分段光滑的简单闭曲线且取正向。', '$\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}=y-1$；三角形区域为 $0\\le x\\le 1$，$0\\le y\\le x$。'],
    answer: ['$P=x+y$，$Q=xy$ 在全平面有连续偏导数，$L$ 取正向，满足格林公式条件。', '$\\oint_{L}(x+y)\\,\\mathrm{d}x+xy\\,\\mathrm{d}y=\\iint_{D}\\left(\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}\\right)\\mathrm{d}x\\,\\mathrm{d}y=\\iint_{D}(y-1)\\,\\mathrm{d}x\\,\\mathrm{d}y$，其中 $D$：$0\\le x\\le 1$，$0\\le y\\le x$。', '$\\iint_{D}(y-1)\\,\\mathrm{d}x\\,\\mathrm{d}y=\\int_{0}^{1}\\mathrm{d}x\\int_{0}^{x}(y-1)\\,\\mathrm{d}y=\\int_{0}^{1}\\left(\\dfrac{x^{2}}{2}-x\\right)\\mathrm{d}x=\\dfrac{1}{6}-\\dfrac{1}{2}=-\\dfrac{1}{3}$。'],
    answerLabel: '详解',
  },
  {
    id: 'xp-pk-8-3-3', sectionId: 'pk-8-3', type: 'judge', source: ECNU,
    stem: '判断：对任意不经过原点、取逆时针方向的分段光滑简单闭曲线 $L$，都有 $\\displaystyle\\oint_{L}\\dfrac{x\\,\\mathrm{d}y-y\\,\\mathrm{d}x}{x^{2}+y^{2}}=0$。',
    options: ['正确', '错误'],
    hint: ['这里 $\\dfrac{\\partial Q}{\\partial x}=\\dfrac{\\partial P}{\\partial y}$ 在原点以外处处成立，但原点是被积表达式的奇点。', '若 $L$ 围住原点，取小圆周 $x^{2}+y^{2}=\\varepsilon^{2}$ 用“挖洞法”计算。'],
    answer: ['记 $P=\\dfrac{-y}{x^{2}+y^{2}}$，$Q=\\dfrac{x}{x^{2}+y^{2}}$，在原点外确有 $\\dfrac{\\partial Q}{\\partial x}=\\dfrac{\\partial P}{\\partial y}=\\dfrac{y^{2}-x^{2}}{(x^{2}+y^{2})^{2}}$。', '若 $L$ 不围原点，格林公式给出积分值 $0$；但若 $L$ 围住原点，原点是奇点，不能直接用格林公式。用挖洞法：在 $L$ 内取小圆周 $C_{\\varepsilon}$：$x=\\varepsilon\\cos t$，$y=\\varepsilon\\sin t$，则 $\\oint_{L}=\\oint_{C_{\\varepsilon}}\\dfrac{\\varepsilon^{2}\\,\\mathrm{d}t}{\\varepsilon^{2}}=2\\pi\\ne 0$。', '故命题对围住原点的闭曲线不成立，判断为「错误」。'],
  },

  // pk-8-4 第一型曲面积分
  {
    id: 'xp-pk-8-4-1', sectionId: 'pk-8-4', type: 'blank', source: TJ, difficulty: 'basic',
    stem: '设 $\\Sigma$ 为正方体 $[0,1]\\times[0,1]\\times[0,1]$ 的整个表面，则 $\\displaystyle\\iint_{\\Sigma}3\\,\\mathrm{d}S=$',
    correct: '18', answerLatex: '18',
    hint: ['$\\iint_{\\Sigma}\\mathrm{d}S$ 等于曲面 $\\Sigma$ 的面积。', '单位正方体有 $6$ 个面积为 $1$ 的面。'],
    answer: ['$\\iint_{\\Sigma}3\\,\\mathrm{d}S=3\\iint_{\\Sigma}\\mathrm{d}S=3S_{\\Sigma}$。', '正方体表面积为 $6\\times 1^{2}=6$，故积分值 $=3\\times 6=18$。'],
  },
  {
    id: 'xp-pk-8-4-2', sectionId: 'pk-8-4', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '设 $\\Sigma$ 为球面 $x^{2}+y^{2}+z^{2}=a^{2}$（$a>0$），则 $\\displaystyle\\iint_{\\Sigma}x^{2}\\,\\mathrm{d}S=$',
    options: ['$4\\pi a^{4}$', '$\\dfrac{2\\pi a^{4}}{3}$', '$\\pi a^{4}$', '$\\dfrac{4\\pi a^{4}}{3}$'], correct: 'D',
    hint: ['由轮换对称性，$\\iint_{\\Sigma}x^{2}\\,\\mathrm{d}S=\\iint_{\\Sigma}y^{2}\\,\\mathrm{d}S=\\iint_{\\Sigma}z^{2}\\,\\mathrm{d}S$。', '三者之和为 $\\iint_{\\Sigma}(x^{2}+y^{2}+z^{2})\\,\\mathrm{d}S=a^{2}\\cdot 4\\pi a^{2}$。'],
    answer: ['球面关于 $x,y,z$ 轮换对称，故 $\\iint_{\\Sigma}x^{2}\\,\\mathrm{d}S=\\dfrac{1}{3}\\iint_{\\Sigma}(x^{2}+y^{2}+z^{2})\\,\\mathrm{d}S$。', '在 $\\Sigma$ 上 $x^{2}+y^{2}+z^{2}=a^{2}$，故 $=\\dfrac{a^{2}}{3}\\iint_{\\Sigma}\\mathrm{d}S=\\dfrac{a^{2}}{3}\\cdot 4\\pi a^{2}=\\dfrac{4\\pi a^{4}}{3}$。选 D。'],
  },
  {
    id: 'xp-pk-8-4-3', sectionId: 'pk-8-4', type: 'solution', source: STEWART,
    stem: '计算 $\\displaystyle\\iint_{\\Sigma}z\\,\\mathrm{d}S$，其中 $\\Sigma$ 为上半球面 $z=\\sqrt{a^{2}-x^{2}-y^{2}}$（$a>0$）。',
    hint: ['化为投影区域 $D$：$x^{2}+y^{2}\\le a^{2}$ 上的二重积分，面积元素 $\\mathrm{d}S=\\sqrt{1+z_{x}^{2}+z_{y}^{2}}\\,\\mathrm{d}x\\,\\mathrm{d}y$。', '算出 $\\sqrt{1+z_{x}^{2}+z_{y}^{2}}=\\dfrac{a}{\\sqrt{a^{2}-x^{2}-y^{2}}}=\\dfrac{a}{z}$，与被积函数 $z$ 相乘恰好化简。'],
    answer: ['$z_{x}=\\dfrac{-x}{\\sqrt{a^{2}-x^{2}-y^{2}}}$，$z_{y}=\\dfrac{-y}{\\sqrt{a^{2}-x^{2}-y^{2}}}$，故 $\\sqrt{1+z_{x}^{2}+z_{y}^{2}}=\\dfrac{a}{\\sqrt{a^{2}-x^{2}-y^{2}}}$。', '$\\iint_{\\Sigma}z\\,\\mathrm{d}S=\\iint_{D}\\sqrt{a^{2}-x^{2}-y^{2}}\\cdot\\dfrac{a}{\\sqrt{a^{2}-x^{2}-y^{2}}}\\,\\mathrm{d}x\\,\\mathrm{d}y=a\\iint_{D}\\mathrm{d}x\\,\\mathrm{d}y$，其中 $D$：$x^{2}+y^{2}\\le a^{2}$。', '故积分值 $=a\\cdot\\pi a^{2}=\\pi a^{3}$。（边界处偏导数无界，属反常二重积分，取极限可严格化，值不变。）'],
    answerLabel: '详解',
  },

  // pk-8-5 第二型曲面积分
  {
    id: 'xp-pk-8-5-1', sectionId: 'pk-8-5', type: 'judge', source: ECNU,
    stem: '判断：默比乌斯带是双侧曲面，可以在其上定义第二型曲面积分。',
    options: ['正确', '错误'],
    hint: ['第二型曲面积分要求曲面可定向，即能连续地选定一侧（单位法向量场）。', '沿默比乌斯带的中线走一圈，法向量方向会发生什么？'],
    answer: ['默比乌斯带是单侧曲面（不可定向）：从一点出发沿中线绕行一周回到原处，连续选取的单位法向量变为反向，无法整体选定一侧。', '第二型曲面积分的定义依赖于曲面的定向，故不能在默比乌斯带上定义。判断为「错误」。'],
  },
  {
    id: 'xp-pk-8-5-2', sectionId: 'pk-8-5', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '设 $\\Sigma$ 为球面 $x^{2}+y^{2}+z^{2}=a^{2}$（$a>0$），取外侧，则 $\\displaystyle\\iint_{\\Sigma}z\\,\\mathrm{d}x\\,\\mathrm{d}y=$',
    options: ['$0$', '$\\dfrac{4\\pi a^{3}}{3}$', '$\\dfrac{2\\pi a^{3}}{3}$', '$-\\dfrac{4\\pi a^{3}}{3}$'], correct: 'B',
    hint: ['把球面分成上、下半球面：上半取上侧（投影取正号），下半取下侧（投影取负号）。', '$\\int_{0}^{a}\\sqrt{a^{2}-r^{2}}\\,r\\,\\mathrm{d}r=\\dfrac{a^{3}}{3}$。'],
    answer: ['上半球面 $z=\\sqrt{a^{2}-x^{2}-y^{2}}$ 取上侧：$\\iint z\\,\\mathrm{d}x\\,\\mathrm{d}y=+\\iint_{D}\\sqrt{a^{2}-x^{2}-y^{2}}\\,\\mathrm{d}x\\,\\mathrm{d}y=2\\pi\\int_{0}^{a}\\sqrt{a^{2}-r^{2}}\\,r\\,\\mathrm{d}r=\\dfrac{2\\pi a^{3}}{3}$。', '下半球面 $z=-\\sqrt{a^{2}-x^{2}-y^{2}}$ 取下侧：$\\iint z\\,\\mathrm{d}x\\,\\mathrm{d}y=-\\iint_{D}\\left(-\\sqrt{a^{2}-x^{2}-y^{2}}\\right)\\mathrm{d}x\\,\\mathrm{d}y=\\dfrac{2\\pi a^{3}}{3}$，两部分同号相加而不是抵消。', '故积分值 $=\\dfrac{4\\pi a^{3}}{3}$（恰为球体积，与高斯公式 $\\iiint_{\\Omega}1\\,\\mathrm{d}V$ 一致）。选 B。'],
  },
  {
    id: 'xp-pk-8-5-3', sectionId: 'pk-8-5', type: 'blank', source: THOMAS, difficulty: 'basic',
    stem: '设 $\\Sigma$ 为平面 $z=2$ 上的一块区域，取上侧，它在 $Oxy$ 平面上的投影区域 $D$ 的面积为 $3$，则 $\\displaystyle\\iint_{\\Sigma}5\\,\\mathrm{d}x\\,\\mathrm{d}y=$',
    correct: '15', answerLatex: '15',
    hint: ['$\\Sigma$ 取上侧，法向量与 $z$ 轴正向夹角为锐角，投影取正号。', '$\\iint_{\\Sigma}R\\,\\mathrm{d}x\\,\\mathrm{d}y=+\\iint_{D}R(x,y,2)\\,\\mathrm{d}x\\,\\mathrm{d}y$。'],
    answer: ['$\\Sigma$ 取上侧，$\\mathrm{d}x\\,\\mathrm{d}y$ 投影取正号：$\\iint_{\\Sigma}5\\,\\mathrm{d}x\\,\\mathrm{d}y=+\\iint_{D}5\\,\\mathrm{d}x\\,\\mathrm{d}y=5S_{D}$。', '$S_{D}=3$，故积分值 $=5\\times 3=15$。若取下侧则为 $-15$。'],
  },

  // pk-8-6 高斯公式与斯托克斯公式
  {
    id: 'xp-pk-8-6-1', sectionId: 'pk-8-6', type: 'choice', source: THOMAS, difficulty: 'intermediate',
    stem: '设 $\\Sigma$ 为球面 $x^{2}+y^{2}+z^{2}=R^{2}$（$R>0$），取外侧，则向量场 $\\boldsymbol{F}=(x,y,z)$ 通过 $\\Sigma$ 的通量 $\\displaystyle\\oiint_{\\Sigma}x\\,\\mathrm{d}y\\,\\mathrm{d}z+y\\,\\mathrm{d}z\\,\\mathrm{d}x+z\\,\\mathrm{d}x\\,\\mathrm{d}y=$',
    options: ['$4\\pi R^{2}$', '$\\dfrac{4}{3}\\pi R^{3}$', '$4\\pi R^{3}$', '$12\\pi R^{3}$'], correct: 'C',
    hint: ['用高斯公式：通量等于散度在球体上的三重积分。', '$\\mathrm{div}\\,\\boldsymbol{F}=1+1+1=3$，球体积为 $\\dfrac{4}{3}\\pi R^{3}$。'],
    answer: ['$\\mathrm{div}\\,\\boldsymbol{F}=\\dfrac{\\partial x}{\\partial x}+\\dfrac{\\partial y}{\\partial y}+\\dfrac{\\partial z}{\\partial z}=3$。', '由高斯公式，通量 $=\\iiint_{\\Omega}3\\,\\mathrm{d}V=3\\cdot\\dfrac{4}{3}\\pi R^{3}=4\\pi R^{3}$。选 C。'],
  },
  {
    id: 'xp-pk-8-6-2', sectionId: 'pk-8-6', type: 'solution', source: STEWART,
    stem: '计算 $I=\\displaystyle\\iint_{\\Sigma}x\\,\\mathrm{d}y\\,\\mathrm{d}z+y\\,\\mathrm{d}z\\,\\mathrm{d}x+z\\,\\mathrm{d}x\\,\\mathrm{d}y$，其中 $\\Sigma$ 为上半球面 $z=\\sqrt{a^{2}-x^{2}-y^{2}}$（$a>0$），取上侧。',
    hint: ['$\\Sigma$ 不是封闭曲面，添加辅助面 $S_{1}$：$z=0$（$x^{2}+y^{2}\\le a^{2}$）取下侧，使 $\\Sigma\\cup S_{1}$ 封闭取外侧。', '在 $S_{1}$ 上 $z=0$，且 $S_{1}$ 在 $Oyz$、$Ozx$ 平面上的投影面积为零，故 $S_{1}$ 上的积分为 $0$。'],
    answer: ['补面：取 $S_{1}$ 为圆盘 $z=0$，$x^{2}+y^{2}\\le a^{2}$，取下侧，则 $\\Sigma\\cup S_{1}$ 为封闭曲面外侧，围成上半球体 $\\Omega$。', '在 $S_{1}$ 上：$z=0$ 使 $z\\,\\mathrm{d}x\\,\\mathrm{d}y$ 项为 $0$；$S_{1}$ 垂直于 $Oxy$ 平面，在 $Oyz$、$Ozx$ 面上投影面积为零，前两项也为 $0$。故 $\\iint_{S_{1}}=0$。', '由高斯公式：$I=\\iiint_{\\Omega}\\left(1+1+1\\right)\\mathrm{d}V-0=3\\cdot\\dfrac{1}{2}\\cdot\\dfrac{4}{3}\\pi a^{3}=2\\pi a^{3}$。'],
    answerLabel: '详解',
  },
  {
    id: 'xp-pk-8-6-3', sectionId: 'pk-8-6', type: 'proof', source: DUT,
    stem: '设向量场 $\\boldsymbol{F}=(P,Q,R)$ 在空间区域 $G$ 内有连续的一阶偏导数，且 $\\mathrm{rot}\\,\\boldsymbol{F}\\equiv\\boldsymbol{0}$。证明：沿 $G$ 内任一可被 $G$ 内曲面张成的分段光滑闭曲线 $L$，有 $\\displaystyle\\oint_{L}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y+R\\,\\mathrm{d}z=0$。',
    hint: ['取 $G$ 内以 $L$ 为边界的曲面 $S$，按右手法则给 $S$ 与 $L$ 定向。', '用斯托克斯公式把闭曲线积分化为旋度的通量。'],
    answer: ['设 $S$ 是 $G$ 内以 $L$ 为边界的分片光滑曲面，取定一侧 $S^{+}$，$L$ 取与之符合右手法则的正向 $L^{+}$。', '由斯托克斯公式：$\\oint_{L^{+}}P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y+R\\,\\mathrm{d}z=\\iint_{S^{+}}\\mathrm{rot}\\,\\boldsymbol{F}\\cdot\\mathrm{d}\\boldsymbol{S}$。', '因 $\\mathrm{rot}\\,\\boldsymbol{F}=\\left(\\dfrac{\\partial R}{\\partial y}-\\dfrac{\\partial Q}{\\partial z},\\ \\dfrac{\\partial P}{\\partial z}-\\dfrac{\\partial R}{\\partial x},\\ \\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y}\\right)\\equiv\\boldsymbol{0}$，右端积分为 $0$。', '若 $L$ 取反向，积分值变号仍为 $0$。故沿任一这样的闭曲线积分为零。（这正是平面上“$\\dfrac{\\partial P}{\\partial y}=\\dfrac{\\partial Q}{\\partial x}$ $\\Rightarrow$ 闭曲线积分为零”在空间的推广。）'],
    answerLabel: '证明',
  },

  // ===== 北大 pku · 第9章 常微分方程 =====
  // pk-9-1 基本概念
  {
    id: 'xp-pk-9-1-1', sectionId: 'pk-9-1', type: 'judge', source: TJ,
    stem: '判断：微分方程的通解一定包含该方程的一切解。',
    options: ['正确', '错误'],
    hint: ['通解是含有与阶数相同个数的独立任意常数的解族。', '想想方程 $y\'=\\sqrt{|y|}$ 或克莱罗方程：是否存在不能由通解取常数值得到的奇解？'],
    answer: ['通解未必包含一切解。例如 $y\'=3y^{2/3}$ 的通解为 $y=(x+C)^{3}$，但 $y\\equiv 0$ 也是解，且不能由通解中取任何常数 $C$ 得到，它是奇解。', '「通解包含一切解」只对线性方程等特定类型成立（见通解结构定理），对一般非线性方程不成立。故判断为「错误」。'],
  },
  {
    id: 'xp-pk-9-1-2', sectionId: 'pk-9-1', type: 'blank', source: PK, difficulty: 'basic',
    stem: '微分方程 $x(y\'\')^{3}-4(y\')^{5}+y=x^{2}$ 的阶数为',
    correct: '2', answerLatex: '2', accept: ['二'],
    hint: ['方程的阶数由出现的最高阶导数决定。', '注意区分导数的阶数与导数的幂次：$(y\'\')^{3}$ 中导数是二阶，幂次是 $3$。'],
    answer: ['方程中出现的最高阶导数是 $y\'\'$，故阶数为 $2$。', '$(y\'\')^{3}$ 的指数 $3$ 是幂次而非阶数，$(y\')^{5}$ 只是一阶导数的五次方。故填 $2$。'],
  },
  {
    id: 'xp-pk-9-1-3', sectionId: 'pk-9-1', type: 'choice', source: ECNU, difficulty: 'intermediate',
    stem: '$y=C_{1}\\mathrm{e}^{x}+C_{2}\\mathrm{e}^{-x}$（$C_{1},C_{2}$ 为任意常数）是下列哪个方程的通解？',
    options: ['$y\'\'+y=0$', '$y\'\'-y=0$', '$y\'\'-y\'=0$', '$y\'\'+y\'=0$'], correct: 'B',
    hint: ['对 $y$ 求两次导数，找出 $y\'\'$ 与 $y$ 的关系。', '$(\\mathrm{e}^{x})\'\'=\\mathrm{e}^{x}$，$(\\mathrm{e}^{-x})\'\'=\\mathrm{e}^{-x}$。'],
    answer: ['$y\'=C_{1}\\mathrm{e}^{x}-C_{2}\\mathrm{e}^{-x}$，$y\'\'=C_{1}\\mathrm{e}^{x}+C_{2}\\mathrm{e}^{-x}=y$，故 $y\'\'-y=0$。', '两个任意常数独立且个数等于阶数 $2$，故它是 $y\'\'-y=0$ 的通解。$y\'\'+y=0$ 的通解是 $C_{1}\\cos x+C_{2}\\sin x$；C、D 的通解分别含 $\\mathrm{e}^{x}$ 与 $\\mathrm{e}^{-x}$ 加常数项，均不符。选 B。'],
  },

  // pk-9-2 初等积分法
  {
    id: 'xp-pk-9-2-1', sectionId: 'pk-9-2', type: 'blank', source: STEWART, difficulty: 'basic',
    stem: '设 $y=y(x)$ 满足 $y\'=3x^{2}$，$y(0)=2$，则 $y(1)=$',
    correct: '3', answerLatex: '3',
    hint: ['这是最简单的可分离变量方程，直接积分得通解。', '用初值 $y(0)=2$ 定出常数，再代入 $x=1$。'],
    answer: ['积分得 $y=x^{3}+C$。', '由 $y(0)=2$ 得 $C=2$，故 $y=x^{3}+2$，$y(1)=1+2=3$。'],
  },
  {
    id: 'xp-pk-9-2-2', sectionId: 'pk-9-2', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '一阶线性方程 $y\'-\\dfrac{y}{x}=x$（$x>0$）的通解为',
    options: ['$Cx^{2}+x$', '$x^{2}+C$', '$Cx+\\dfrac{x^{2}}{2}$', '$Cx+x^{2}$'], correct: 'D',
    hint: ['先解齐次方程 $y\'=\\dfrac{y}{x}$：分离变量得 $y=Cx$。', '再用常数变易法或直接观察找一个特解：试试 $y=x^{2}$。'],
    answer: ['齐次方程 $y\'-\\dfrac{y}{x}=0$ 分离变量：$\\dfrac{\\mathrm{d}y}{y}=\\dfrac{\\mathrm{d}x}{x}$，得 $y=Cx$。', '设特解 $y^{*}=x^{2}$：$y^{*\\prime}-\\dfrac{y^{*}}{x}=2x-x=x$，恰为右端，故 $x^{2}$ 是一个特解。', '由一阶线性方程通解结构，通解 $=Cx+x^{2}$。选 D。'],
  },
  {
    id: 'xp-pk-9-2-3', sectionId: 'pk-9-2', type: 'solution', source: TJ,
    stem: '求齐次方程 $y\'=\\dfrac{y}{x}+\\dfrac{x}{y}$ 的通解。',
    hint: ['右端可写成 $\\dfrac{y}{x}+\\dfrac{1}{y/x}$，是 $h(y/x)$ 型齐次方程。', '令 $u=\\dfrac{y}{x}$，则 $y=ux$，$y\'=u+xu\'$，代入后分离变量。'],
    answer: ['令 $u=\\dfrac{y}{x}$，则 $y=ux$，$y\'=u+xu\'$，方程化为 $u+xu\'=u+\\dfrac{1}{u}$，即 $xu\'=\\dfrac{1}{u}$。', '分离变量：$u\\,\\mathrm{d}u=\\dfrac{\\mathrm{d}x}{x}$，积分得 $\\dfrac{u^{2}}{2}=\\ln|x|+C_{1}$。', '代回 $u=\\dfrac{y}{x}$，得通积分 $y^{2}=2x^{2}\\ln|x|+Cx^{2}$（$C=2C_{1}$ 为任意常数）。'],
    answerLabel: '详解',
  },

  // pk-9-3 微分方程解的存在和唯一性定理
  {
    id: 'xp-pk-9-3-1', sectionId: 'pk-9-3', type: 'judge', source: DUT,
    stem: '判断：初值问题 $y\'=f(x,y)$，$y(x_{0})=y_{0}$，只要 $f$ 在点 $(x_{0},y_{0})$ 附近连续，就一定存在唯一的解。',
    options: ['正确', '错误'],
    hint: ['存在唯一性定理的充分条件是：$f$ 连续且关于 $y$ 满足利普希茨条件。', '仅有连续性时，试考察 $y\'=3y^{2/3}$，$y(0)=0$ 有几个解。'],
    answer: ['连续性只能保证解存在，不能保证唯一；唯一性需要关于 $y$ 的利普希茨条件（或更强的连续偏导数 $f_{y}$）。', '反例：$y\'=3y^{2/3}$，$y(0)=0$，$f=3y^{2/3}$ 处处连续，但 $y\\equiv 0$ 与 $y=x^{3}$ 都是解（$(x^{3})\'=3x^{2}=3(x^{3})^{2/3}$），解不唯一。故判断为「错误」。'],
  },
  {
    id: 'xp-pk-9-3-2', sectionId: 'pk-9-3', type: 'blank', source: THOMAS, difficulty: 'basic',
    stem: '对初值问题 $y\'=y$，$y(0)=1$，取皮卡迭代初值 $y_{0}(x)\\equiv 1$，则第一次近似 $y_{1}(x)=$',
    correct: '1+x', answerLatex: '1+x', accept: ['x+1'],
    hint: ['皮卡迭代公式：$y_{n+1}(x)=y_{0}+\\displaystyle\\int_{x_{0}}^{x}f(t,y_{n}(t))\\,\\mathrm{d}t$。', '这里 $f(t,y)=y$，$y_{0}(t)\\equiv 1$，故被积函数恒为 $1$。'],
    answer: ['皮卡序列：$y_{1}(x)=1+\\displaystyle\\int_{0}^{x}y_{0}(t)\\,\\mathrm{d}t=1+\\int_{0}^{x}1\\,\\mathrm{d}t=1+x$。', '（继续迭代得 $y_{2}=1+x+\\dfrac{x^{2}}{2}$，……，$y_{n}$ 为 $\\mathrm{e}^{x}$ 的前 $n+1$ 项部分和，一致收敛于精确解 $\\mathrm{e}^{x}$。）故填 $1+x$。'],
  },
  {
    id: 'xp-pk-9-3-3', sectionId: 'pk-9-3', type: 'choice', source: ECNU, difficulty: 'intermediate',
    stem: '下列函数 $f(x,y)$ 在指定区域内关于 $y$ 满足利普希茨条件的是',
    options: ['$f=\\sqrt{|y|}$，区域 $|y|\\le 1$', '$f=y^{2}$，全平面 $\\mathbb{R}^{2}$', '$f=y^{2}$，带形区域 $|y|\\le 1$', '$f=\\dfrac{1}{y}$，区域 $0<y<1$'], correct: 'C',
    hint: ['利普希茨条件：存在常数 $L$，使 $|f(x,y_{1})-f(x,y_{2})|\\le L|y_{1}-y_{2}|$ 对区域内一切点成立。', '若 $f_{y}$ 在区域上有界，则满足利普希茨条件；考察各选项中 $f_{y}$ 是否有界。'],
    answer: ['C：在 $|y|\\le 1$ 上 $|y_{1}^{2}-y_{2}^{2}|=|y_{1}+y_{2}|\\cdot|y_{1}-y_{2}|\\le 2|y_{1}-y_{2}|$，取 $L=2$ 即可，满足利普希茨条件。', 'A：$\\sqrt{|y|}$ 在 $y=0$ 处 $\\dfrac{\\sqrt{|y|}-0}{|y-0|}=\\dfrac{1}{\\sqrt{|y|}}\\to+\\infty$，无公共常数 $L$；B：$f_{y}=2y$ 在全平面无界，取 $y_{1}=n+1,y_{2}=n$ 知差商无界；D：$f_{y}=-\\dfrac{1}{y^{2}}$ 在 $y\\to 0^{+}$ 时无界，均不满足。选 C。'],
  },

  // pk-9-4 高阶线性微分方程：通解的结构
  {
    id: 'xp-pk-9-4-1', sectionId: 'pk-9-4', type: 'blank', source: PK, difficulty: 'basic',
    stem: '函数组 $\\mathrm{e}^{x}$，$\\mathrm{e}^{-x}$ 的朗斯基行列式 $W(x)=\\begin{vmatrix}\\mathrm{e}^{x}&\\mathrm{e}^{-x}\\\\ \\mathrm{e}^{x}&-\\mathrm{e}^{-x}\\end{vmatrix}=$',
    correct: '-2', answerLatex: '-2',
    hint: ['二阶朗斯基行列式 $W=y_{1}y_{2}\'-y_{1}\'y_{2}$。', '$(\\mathrm{e}^{-x})\'=-\\mathrm{e}^{-x}$，注意符号。'],
    answer: ['$W(x)=\\mathrm{e}^{x}\\cdot(-\\mathrm{e}^{-x})-\\mathrm{e}^{x}\\cdot\\mathrm{e}^{-x}=-1-1=-2$。', '$W\\equiv-2\\ne 0$，说明 $\\mathrm{e}^{x}$ 与 $\\mathrm{e}^{-x}$ 线性无关，它们构成 $y\'\'-y=0$ 的基本解组。故填 $-2$。'],
  },
  {
    id: 'xp-pk-9-4-2', sectionId: 'pk-9-4', type: 'choice', source: THOMAS, difficulty: 'intermediate',
    stem: '设 $y_{1},y_{2}$ 是一阶线性非齐次方程 $y\'+p(x)y=f(x)$ 的两个不同的解，$C$ 为任意常数，则该方程的通解为',
    options: ['$C(y_{1}-y_{2})+y_{1}$', '$C(y_{1}+y_{2})$', '$Cy_{1}+y_{2}$', '$C(y_{1}-y_{2})$'], correct: 'A',
    hint: ['非齐次方程两解之差是对应齐次方程的解。', '一阶非齐次通解 $=$ 齐次通解（含 $1$ 个任意常数）$+$ 非齐次一个特解。'],
    answer: ['把 $y_{1},y_{2}$ 分别代入方程并相减，得 $(y_{1}-y_{2})\'+p(x)(y_{1}-y_{2})=0$，即 $y_{1}-y_{2}$ 是对应齐次方程的非零解（因 $y_{1}\\ne y_{2}$）。', '一阶齐次方程的解空间是一维的，故其通解为 $C(y_{1}-y_{2})$；再加上非齐次特解 $y_{1}$，得通解 $C(y_{1}-y_{2})+y_{1}$。', 'B 中 $y_{1}+y_{2}$ 代入左端得 $2f(x)$，不是齐次解；C 中 $Cy_{1}$ 代入得 $(C+1)f(x)$，一般不是解；D 代入左端得 $0\\ne f(x)$，缺非齐次特解。选 A。'],
  },
  {
    id: 'xp-pk-9-4-3', sectionId: 'pk-9-4', type: 'proof', source: ECNU,
    stem: '设 $y_{1},y_{2}$ 是方程 $y\'\'+p(x)y\'+q(x)y=0$（$p,q$ 在区间 $I$ 上连续）的两个线性无关的解。证明：该方程的任一解 $y$ 都可表示为 $y=C_{1}y_{1}+C_{2}y_{2}$（$C_{1},C_{2}$ 为常数），即通解包含一切解。',
    hint: ['线性无关解组的朗斯基行列式处处不为零。', '在一点 $x_{0}$ 处匹配初值：解关于 $C_{1},C_{2}$ 的线性方程组，再用线性方程初值问题解的唯一性。'],
    answer: ['因 $y_{1},y_{2}$ 是线性无关的解组，其朗斯基行列式 $W(x)=y_{1}y_{2}\'-y_{1}\'y_{2}$ 在 $I$ 上处处不为零。', '任取 $x_{0}\\in I$，考察方程组 $C_{1}y_{1}(x_{0})+C_{2}y_{2}(x_{0})=y(x_{0})$，$C_{1}y_{1}\'(x_{0})+C_{2}y_{2}\'(x_{0})=y\'(x_{0})$。其系数行列式为 $W(x_{0})\\ne 0$，故存在唯一一组常数 $C_{1},C_{2}$。', '令 $z=C_{1}y_{1}+C_{2}y_{2}$，由叠加原理 $z$ 是齐次方程的解，且 $z(x_{0})=y(x_{0})$，$z\'(x_{0})=y\'(x_{0})$。', '由线性方程初值问题解的存在唯一性定理，$z\\equiv y$ 于 $I$ 上，即 $y=C_{1}y_{1}+C_{2}y_{2}$。证毕。'],
    answerLabel: '证明',
  },

  // pk-9-5 二阶线性常系数微分方程
  {
    id: 'xp-pk-9-5-1', sectionId: 'pk-9-5', type: 'blank', source: STEWART, difficulty: 'basic',
    stem: '方程 $y\'\'+6y\'+9y=0$ 的特征方程有二重实根 $r=$',
    correct: '-3', answerLatex: '-3',
    hint: ['特征方程为 $r^{2}+6r+9=0$。', '左端是完全平方：$r^{2}+6r+9=(r+3)^{2}$。'],
    answer: ['特征方程 $r^{2}+6r+9=(r+3)^{2}=0$，得二重根 $r=-3$。', '相应通解为 $y=(C_{1}+C_{2}x)\\mathrm{e}^{-3x}$。故填 $-3$。'],
  },
  {
    id: 'xp-pk-9-5-2', sectionId: 'pk-9-5', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '方程 $y\'\'-y=\\mathrm{e}^{x}$ 用待定系数法求特解时，应设特解形式为',
    options: ['$A\\mathrm{e}^{x}$', '$Ax\\mathrm{e}^{x}$', '$Ax^{2}\\mathrm{e}^{x}$', '$A\\cos x+B\\sin x$'], correct: 'B',
    hint: ['先求特征根：$r^{2}-1=0$，$r=\\pm 1$。', '右端 $\\mathrm{e}^{\\alpha x}$ 中 $\\alpha=1$ 恰是单特征根，特解需乘 $x^{1}$。'],
    answer: ['特征方程 $r^{2}-1=0$，特征根 $r=\\pm 1$。右端指数 $\\alpha=1$ 是单特征根，故设 $y^{*}=Ax\\mathrm{e}^{x}$。', '验证：$y^{*\\prime}=A(1+x)\\mathrm{e}^{x}$，$y^{*\\prime\\prime}=A(2+x)\\mathrm{e}^{x}$，代入得 $y^{*\\prime\\prime}-y^{*}=2A\\mathrm{e}^{x}=\\mathrm{e}^{x}$，$A=\\dfrac{1}{2}$，可解出。', '若设 $A\\mathrm{e}^{x}$（选项 A），代入左端恒为 $0$，无法匹配右端；$\\alpha=1$ 不是二重根，无须乘 $x^{2}$；右端非三角函数型。选 B。'],
  },
  {
    id: 'xp-pk-9-5-3', sectionId: 'pk-9-5', type: 'solution', source: PK,
    stem: '求方程 $y\'\'-5y\'+6y=2\\mathrm{e}^{x}$ 的通解。',
    hint: ['特征方程 $r^{2}-5r+6=0$ 的根为 $2,3$，先写齐次通解。', '$\\alpha=1$ 不是特征根，设特解 $y^{*}=A\\mathrm{e}^{x}$，代入定 $A$。'],
    answer: ['特征方程 $r^{2}-5r+6=(r-2)(r-3)=0$，特征根 $r_{1}=2$，$r_{2}=3$，齐次通解 $Y=C_{1}\\mathrm{e}^{2x}+C_{2}\\mathrm{e}^{3x}$。', '右端 $2\\mathrm{e}^{x}$ 的指数 $\\alpha=1$ 不是特征根，设 $y^{*}=A\\mathrm{e}^{x}$，代入：$A\\mathrm{e}^{x}-5A\\mathrm{e}^{x}+6A\\mathrm{e}^{x}=2A\\mathrm{e}^{x}=2\\mathrm{e}^{x}$，得 $A=1$。', '故通解为 $y=C_{1}\\mathrm{e}^{2x}+C_{2}\\mathrm{e}^{3x}+\\mathrm{e}^{x}$（$C_{1},C_{2}$ 为任意常数）。'],
    answerLabel: '详解',
  },

  // pk-9-6 常数变易法与欧拉方程
  {
    id: 'xp-pk-9-6-1', sectionId: 'pk-9-6', type: 'judge', source: ECNU,
    stem: '判断：欧拉方程 $x^{2}y\'\'+axy\'+by=0$（$a,b$ 为常数，$x>0$）经换元 $x=\\mathrm{e}^{t}$ 可化为常系数线性微分方程。',
    options: ['正确', '错误'],
    hint: ['令 $t=\\ln x$，用链式法则算 $xy\'$ 与 $x^{2}y\'\'$ 关于 $t$ 的表达式。', '$xy\'=\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}$，$x^{2}y\'\'=\\dfrac{\\mathrm{d}^{2}y}{\\mathrm{d}t^{2}}-\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}$。'],
    answer: ['令 $x=\\mathrm{e}^{t}$（$t=\\ln x$），则 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=\\dfrac{1}{x}\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}$，即 $xy\'=\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}$；再求导得 $x^{2}y\'\'=\\dfrac{\\mathrm{d}^{2}y}{\\mathrm{d}t^{2}}-\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}$。', '代入原方程得 $\\dfrac{\\mathrm{d}^{2}y}{\\mathrm{d}t^{2}}+(a-1)\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}+by=0$，是常系数线性方程。故判断为「正确」。'],
  },
  {
    id: 'xp-pk-9-6-2', sectionId: 'pk-9-6', type: 'choice', source: STEWART, difficulty: 'intermediate',
    stem: '欧拉方程 $x^{2}y\'\'-2y=0$（$x>0$）的通解为',
    options: ['$C_{1}x+C_{2}x^{-2}$', '$C_{1}\\mathrm{e}^{2x}+C_{2}\\mathrm{e}^{-x}$', '$C_{1}x^{2}+C_{2}x$', '$C_{1}x^{2}+\\dfrac{C_{2}}{x}$'], correct: 'D',
    hint: ['欧拉方程试幂函数解 $y=x^{k}$。', '代入得 $k(k-1)-2=0$，解出两个指标 $k$。'],
    answer: ['设 $y=x^{k}$，则 $y\'\'=k(k-1)x^{k-2}$，代入：$k(k-1)x^{k}-2x^{k}=0$，即 $k^{2}-k-2=(k-2)(k+1)=0$。', '得 $k=2$ 或 $k=-1$，两个幂函数解 $x^{2}$ 与 $x^{-1}$ 线性无关，故通解 $y=C_{1}x^{2}+\\dfrac{C_{2}}{x}$。', '（也可令 $x=\\mathrm{e}^{t}$ 化为 $\\dfrac{\\mathrm{d}^{2}y}{\\mathrm{d}t^{2}}-\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}-2y=0$，特征根 $2,-1$，结果一致。）选 D。'],
  },
  {
    id: 'xp-pk-9-6-3', sectionId: 'pk-9-6', type: 'solution', source: DUT,
    stem: '用常数变易法求方程 $y\'\'+y=\\sec x$ 在 $\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)$ 内的通解。',
    hint: ['齐次方程的基本解组为 $\\cos x,\\sin x$，朗斯基行列式 $W=1$。', '设 $y^{*}=u_{1}(x)\\cos x+u_{2}(x)\\sin x$，解方程组 $u_{1}\'\\cos x+u_{2}\'\\sin x=0$，$-u_{1}\'\\sin x+u_{2}\'\\cos x=\\sec x$。'],
    answer: ['齐次方程 $y\'\'+y=0$ 的通解为 $C_{1}\\cos x+C_{2}\\sin x$，$W(\\cos x,\\sin x)=\\cos^{2}x+\\sin^{2}x=1$。', '常数变易：设 $y^{*}=u_{1}\\cos x+u_{2}\\sin x$，由 $u_{1}\'\\cos x+u_{2}\'\\sin x=0$ 与 $-u_{1}\'\\sin x+u_{2}\'\\cos x=\\sec x$ 解得 $u_{1}\'=-\\sin x\\sec x=-\\tan x$，$u_{2}\'=\\cos x\\sec x=1$。', '积分（在 $\\cos x>0$ 的区间内）：$u_{1}=-\\displaystyle\\int\\tan x\\,\\mathrm{d}x=\\ln(\\cos x)$，$u_{2}=x$。', '故 $y^{*}=\\cos x\\ln(\\cos x)+x\\sin x$，通解为 $y=C_{1}\\cos x+C_{2}\\sin x+\\cos x\\ln(\\cos x)+x\\sin x$。', '代回验证：$y^{*\\prime}=-\\sin x\\ln(\\cos x)+x\\cos x$，$y^{*\\prime\\prime}=-\\cos x\\ln(\\cos x)+\\dfrac{\\sin^{2}x}{\\cos x}+\\cos x-x\\sin x$，于是 $y^{*\\prime\\prime}+y^{*}=\\dfrac{\\sin^{2}x+\\cos^{2}x}{\\cos x}=\\sec x$，成立。'],
    answerLabel: '详解',
  },

  // pk-9-7 常系数线性微分方程组
  {
    id: 'xp-pk-9-7-1', sectionId: 'pk-9-7', type: 'blank', source: THOMAS, difficulty: 'basic',
    stem: '由两个一阶线性微分方程构成的方程组，其通解中独立的任意常数的个数为',
    correct: '2', answerLatex: '2', accept: ['二'],
    hint: ['方程组通解中独立任意常数的个数等于各方程阶数之和。', '两个一阶方程的总阶数为 $1+1$。'],
    answer: ['线性微分方程组通解的结构定理：通解由基础解组的线性组合加特解构成，独立任意常数的个数等于方程组的总阶数。', '两个一阶方程总阶数为 $2$，故通解含 $2$ 个独立任意常数。故填 $2$。'],
  },
  {
    id: 'xp-pk-9-7-2', sectionId: 'pk-9-7', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '用消元法求方程组 $\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}=y$，$\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}=x$ 的通解为',
    options: ['$x=C_{1}\\mathrm{e}^{t}+C_{2}\\mathrm{e}^{-t}$，$y=C_{1}\\mathrm{e}^{t}-C_{2}\\mathrm{e}^{-t}$', '$x=C_{1}\\mathrm{e}^{t}+C_{2}\\mathrm{e}^{-t}$，$y=C_{1}\\mathrm{e}^{t}+C_{2}\\mathrm{e}^{-t}$', '$x=C_{1}\\cos t+C_{2}\\sin t$，$y=-C_{1}\\sin t+C_{2}\\cos t$', '$x=C_{1}\\mathrm{e}^{2t}+C_{2}\\mathrm{e}^{-2t}$，$y=2C_{1}\\mathrm{e}^{2t}-2C_{2}\\mathrm{e}^{-2t}$'], correct: 'A',
    hint: ['对第一式求导并代入第二式：$x\'\'=y\'=x$。', '解出 $x$ 后，用 $y=x\'$ 求 $y$，不要再引入新的任意常数。'],
    answer: ['消元：$x\'\'=y\'=x$，即 $x\'\'-x=0$，特征根 $\\pm 1$，故 $x=C_{1}\\mathrm{e}^{t}+C_{2}\\mathrm{e}^{-t}$。', '由第一式 $y=x\'=C_{1}\\mathrm{e}^{t}-C_{2}\\mathrm{e}^{-t}$，恰含两个独立任意常数。', '检验其余选项：B 中 $x\'=C_{1}\\mathrm{e}^{t}-C_{2}\\mathrm{e}^{-t}\\ne y$；C 满足 $x\'=y$ 但 $y\'=-x\\ne x$；D 满足 $x\'=y$ 但 $y\'=4x\\ne x$。选 A。'],
  },
  {
    id: 'xp-pk-9-7-3', sectionId: 'pk-9-7', type: 'solution', source: STEWART,
    stem: '用消元法解初值问题：$\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}=y$，$\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}=-x$，$x(0)=1$，$y(0)=0$。',
    hint: ['对第一式求导代入第二式得 $x\'\'=-x$。', '解出 $x$ 后由 $y=x\'$ 得 $y$，最后用初值定常数。'],
    answer: ['消元：$x\'\'=y\'=-x$，即 $x\'\'+x=0$，特征根 $\\pm\\mathrm{i}$，故 $x=C_{1}\\cos t+C_{2}\\sin t$。', '由第一式 $y=x\'=-C_{1}\\sin t+C_{2}\\cos t$。', '代入初值：$x(0)=C_{1}=1$，$y(0)=C_{2}=0$。', '故 $x=\\cos t$，$y=-\\sin t$。验证：$x\'=-\\sin t=y$，$y\'=-\\cos t=-x$，且初值满足。（相轨线 $x^{2}+y^{2}=1$ 为圆周，解沿圆周匀速旋转。）'],
    answerLabel: '详解',
  },

  // ===== 北大 pku · 第10章 无穷级数 =====
  // pk-10-1 柯西收敛原理与数项级数的概念
  {
    id: 'xp-pk-10-1-1', sectionId: 'pk-10-1', type: 'judge', source: PK,
    stem: '判断：若级数 $\\displaystyle\\sum_{n=1}^{\\infty}u_{n}$ 的通项满足 $\\lim_{n\\to\\infty}u_{n}=0$，则该级数一定收敛。',
    options: ['正确', '错误'],
    hint: ['通项趋于零是级数收敛的必要条件而非充分条件。', '调和级数 $\\sum\\dfrac{1}{n}$ 的通项趋于零，它收敛吗？'],
    answer: ['通项趋于零只是收敛的必要条件。反例：调和级数 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{1}{n}$，通项 $\\dfrac{1}{n}\\to 0$，但部分和 $S_{2^{k}}\\ge 1+\\dfrac{k}{2}\\to+\\infty$，级数发散。', '故判断为「错误」。'],
  },
  {
    id: 'xp-pk-10-1-2', sectionId: 'pk-10-1', type: 'blank', source: DUT, difficulty: 'basic',
    stem: '级数 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{1}{n(n+1)}$ 的和为',
    correct: '1', answerLatex: '1',
    hint: ['裂项：$\\dfrac{1}{n(n+1)}=\\dfrac{1}{n}-\\dfrac{1}{n+1}$。', '写出部分和 $S_{n}$，中间项相消（望远镜求和）。'],
    answer: ['裂项得 $S_{n}=\\left(1-\\dfrac{1}{2}\\right)+\\left(\\dfrac{1}{2}-\\dfrac{1}{3}\\right)+\\cdots+\\left(\\dfrac{1}{n}-\\dfrac{1}{n+1}\\right)=1-\\dfrac{1}{n+1}$。', '$\\lim_{n\\to\\infty}S_{n}=1$，故级数收敛且和为 $1$。'],
  },
  {
    id: 'xp-pk-10-1-3', sectionId: 'pk-10-1', type: 'choice', source: ECNU, difficulty: 'intermediate',
    stem: '等比级数 $\\displaystyle\\sum_{n=0}^{\\infty}\\left(-\\dfrac{1}{3}\\right)^{n}$ 的和为',
    options: ['$\\dfrac{3}{2}$', '$\\dfrac{1}{4}$', '$\\dfrac{3}{4}$', '$\\dfrac{4}{3}$'], correct: 'C',
    hint: ['等比级数 $\\sum_{n=0}^{\\infty}q^{n}$ 当 $|q|<1$ 时收敛，和为 $\\dfrac{1}{1-q}$。', '这里首项为 $1$（从 $n=0$ 起），公比 $q=-\\dfrac{1}{3}$。'],
    answer: ['公比 $q=-\\dfrac{1}{3}$，$|q|<1$，级数收敛，和为 $\\dfrac{1}{1-q}=\\dfrac{1}{1+1/3}=\\dfrac{3}{4}$。', '注意求和从 $n=0$ 开始，首项是 $1$；若从 $n=1$ 开始则和为 $\\dfrac{q}{1-q}=-\\dfrac{1}{4}$。选 C。'],
  },

  // pk-10-2 正项级数的收敛判别法
  {
    id: 'xp-pk-10-2-1', sectionId: 'pk-10-2', type: 'choice', source: THOMAS, difficulty: 'intermediate',
    stem: '下列正项级数中收敛的是',
    options: ['$\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{n^{2}}{2^{n}}$', '$\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{1}{\\sqrt{n}}$', '$\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{n}{n+1}$', '$\\displaystyle\\sum_{n=2}^{\\infty}\\dfrac{1}{n\\ln n}$'], correct: 'A',
    hint: ['A 用比值判别法：指数增长快于幂函数。', 'B 是 $p=\\dfrac{1}{2}$ 的 $p$ 级数；C 看通项极限；D 用积分判别法。'],
    answer: ['A：$\\dfrac{u_{n+1}}{u_{n}}=\\dfrac{(n+1)^{2}}{2n^{2}}\\to\\dfrac{1}{2}<1$，由达朗贝尔判别法收敛。', 'B：$p$ 级数 $p=\\dfrac{1}{2}\\le 1$，发散；C：通项 $\\dfrac{n}{n+1}\\to 1\\ne 0$，发散；D：$\\displaystyle\\int_{2}^{+\\infty}\\dfrac{\\mathrm{d}x}{x\\ln x}=\\left[\\ln\\ln x\\right]_{2}^{+\\infty}=+\\infty$，由积分判别法发散。选 A。'],
  },
  {
    id: 'xp-pk-10-2-2', sectionId: 'pk-10-2', type: 'blank', source: STEWART, difficulty: 'basic',
    stem: '对正项级数 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{n}{3^{n}}$ 使用比值判别法，极限 $\\lim_{n\\to\\infty}\\dfrac{u_{n+1}}{u_{n}}=$',
    correct: '1/3', answerLatex: '\\dfrac{1}{3}',
    hint: ['$u_{n}=\\dfrac{n}{3^{n}}$，$u_{n+1}=\\dfrac{n+1}{3^{n+1}}$。', '作商化简：$\\dfrac{u_{n+1}}{u_{n}}=\\dfrac{n+1}{3n}$。'],
    answer: ['$\\dfrac{u_{n+1}}{u_{n}}=\\dfrac{n+1}{3^{n+1}}\\cdot\\dfrac{3^{n}}{n}=\\dfrac{n+1}{3n}\\to\\dfrac{1}{3}$。', '极限 $\\dfrac{1}{3}<1$，故该级数收敛。故填 $\\dfrac{1}{3}$。'],
  },
  {
    id: 'xp-pk-10-2-3', sectionId: 'pk-10-2', type: 'solution', source: TJ,
    stem: '用积分判别法判定级数 $\\displaystyle\\sum_{n=2}^{\\infty}\\dfrac{1}{n(\\ln n)^{2}}$ 的敛散性。',
    hint: ['取 $f(x)=\\dfrac{1}{x(\\ln x)^{2}}$，验证在 $[2,+\\infty)$ 上非负、连续、单调递减。', '计算反常积分 $\\displaystyle\\int_{2}^{+\\infty}\\dfrac{\\mathrm{d}x}{x(\\ln x)^{2}}$，令 $u=\\ln x$。'],
    answer: ['取 $f(x)=\\dfrac{1}{x(\\ln x)^{2}}$，在 $[2,+\\infty)$ 上非负、连续，且 $x$ 与 $(\\ln x)^{2}$ 均递增，故 $f$ 单调递减，$f(n)=u_{n}$，满足积分判别法条件。', '令 $u=\\ln x$：$\\displaystyle\\int_{2}^{+\\infty}\\dfrac{\\mathrm{d}x}{x(\\ln x)^{2}}=\\int_{\\ln 2}^{+\\infty}\\dfrac{\\mathrm{d}u}{u^{2}}=\\left[-\\dfrac{1}{u}\\right]_{\\ln 2}^{+\\infty}=\\dfrac{1}{\\ln 2}<+\\infty$。', '反常积分收敛，由积分判别法，级数 $\\displaystyle\\sum_{n=2}^{\\infty}\\dfrac{1}{n(\\ln n)^{2}}$ 收敛。（对比：$\\sum\\dfrac{1}{n\\ln n}$ 对应的积分发散，故该级数发散——对数因子的幂次是关键。）'],
    answerLabel: '详解',
  },

  // pk-10-3 任意项级数
  {
    id: 'xp-pk-10-3-1', sectionId: 'pk-10-3', type: 'judge', source: DUT,
    stem: '判断：若级数 $\\displaystyle\\sum_{n=1}^{\\infty}|u_{n}|$ 收敛，则级数 $\\displaystyle\\sum_{n=1}^{\\infty}u_{n}$ 必收敛。',
    options: ['正确', '错误'],
    hint: ['绝对收敛必收敛。考虑 $v_{n}=u_{n}+|u_{n}|$。', '$0\\le v_{n}\\le 2|u_{n}|$，用正项级数的比较判别法。'],
    answer: ['令 $v_{n}=u_{n}+|u_{n}|$，则 $0\\le v_{n}\\le 2|u_{n}|$。由 $\\sum|u_{n}|$ 收敛及比较判别法，$\\sum v_{n}$ 收敛。', '于是 $\\sum u_{n}=\\sum(v_{n}-|u_{n}|)$ 是两个收敛级数之差，收敛。即绝对收敛必收敛（反之不然，如 $\\sum\\dfrac{(-1)^{n-1}}{n}$）。故判断为「正确」。'],
  },
  {
    id: 'xp-pk-10-3-2', sectionId: 'pk-10-3', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '交错级数 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n-1}}{\\sqrt{n}}$ 的敛散性为',
    options: ['绝对收敛', '条件收敛', '发散', '通项不趋于零，无法用莱布尼茨判别法'], correct: 'B',
    hint: ['先看是否绝对收敛：$\\sum\\dfrac{1}{\\sqrt{n}}$ 是 $p=\\dfrac{1}{2}$ 的 $p$ 级数。', '再用莱布尼茨判别法：$\\dfrac{1}{\\sqrt{n}}$ 单调递减趋于零。'],
    answer: ['取绝对值得 $\\sum\\dfrac{1}{\\sqrt{n}}$，是 $p=\\dfrac{1}{2}\\le 1$ 的 $p$ 级数，发散，故不绝对收敛。', '原级数为交错级数，$a_{n}=\\dfrac{1}{\\sqrt{n}}$ 单调递减且 $a_{n}\\to 0$，由莱布尼茨判别法收敛。', '收敛但不绝对收敛，即条件收敛。选 B。'],
  },
  {
    id: 'xp-pk-10-3-3', sectionId: 'pk-10-3', type: 'solution', source: ECNU,
    stem: '判定级数 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{\\sin n}{n^{2}}$ 的敛散性（是否绝对收敛）。',
    hint: ['这不是交错级数（$\\sin n$ 的符号无规律），不能套用莱布尼茨判别法。', '考察绝对值级数：$\\left|\\dfrac{\\sin n}{n^{2}}\\right|\\le\\dfrac{1}{n^{2}}$，用比较判别法。'],
    answer: ['对一切 $n$，$\\left|\\dfrac{\\sin n}{n^{2}}\\right|\\le\\dfrac{1}{n^{2}}$，而 $\\sum\\dfrac{1}{n^{2}}$ 是 $p=2>1$ 的收敛 $p$ 级数。', '由比较判别法，$\\sum\\left|\\dfrac{\\sin n}{n^{2}}\\right|$ 收敛，即原级数绝对收敛。', '绝对收敛必收敛，故 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{\\sin n}{n^{2}}$ 收敛，且为绝对收敛。'],
    answerLabel: '详解',
  },

  // pk-10-4 函数项级数
  {
    id: 'xp-pk-10-4-1', sectionId: 'pk-10-4', type: 'blank', source: THOMAS, difficulty: 'basic',
    stem: '函数项级数 $\\displaystyle\\sum_{n=0}^{\\infty}x^{n}$ 在收敛点 $x=\\dfrac{1}{2}$ 处的和为',
    correct: '2', answerLatex: '2',
    hint: ['固定 $x=\\dfrac{1}{2}$ 后是公比为 $\\dfrac{1}{2}$ 的等比级数。', '和为 $\\dfrac{1}{1-x}$，代入 $x=\\dfrac{1}{2}$。'],
    answer: ['$x=\\dfrac{1}{2}$ 时级数为 $\\sum_{n=0}^{\\infty}\\left(\\dfrac{1}{2}\\right)^{n}$，公比绝对值小于 $1$，收敛。', '和为 $\\dfrac{1}{1-1/2}=2$。（一般地，和函数 $S(x)=\\dfrac{1}{1-x}$，收敛域 $(-1,1)$。）故填 $2$。'],
  },
  {
    id: 'xp-pk-10-4-2', sectionId: 'pk-10-4', type: 'choice', source: TJ, difficulty: 'intermediate',
    stem: '函数项级数 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{\\cos nx}{n^{2}}$ 在 $(-\\infty,+\\infty)$ 上一致收敛，其判定依据是',
    options: ['通项一致趋于零', '每一项都是连续函数', '部分和函数序列逐点有界', '被收敛的正项级数 $\\sum\\dfrac{1}{n^{2}}$ 控制（魏尔斯特拉斯 M 判别法）'], correct: 'D',
    hint: ['对一切 $x$，$\\left|\\dfrac{\\cos nx}{n^{2}}\\right|\\le\\dfrac{1}{n^{2}}$。', 'M 判别法：若 $|u_{n}(x)|\\le M_{n}$ 且 $\\sum M_{n}$ 收敛，则 $\\sum u_{n}(x)$ 一致（且绝对）收敛。'],
    answer: ['取 $M_{n}=\\dfrac{1}{n^{2}}$，则对一切 $x\\in\\mathbb{R}$ 有 $\\left|\\dfrac{\\cos nx}{n^{2}}\\right|\\le M_{n}$，且 $\\sum M_{n}$ 为 $p=2$ 的收敛 $p$ 级数。', '由魏尔斯特拉斯强级数（M）判别法，级数在 $\\mathbb{R}$ 上一致收敛。', 'A 只是一致收敛的必要条件；B、C 都推不出一致收敛（如 $\\sum x^{n}$ 在 $(0,1)$ 内各项连续、部分和有界却不一致收敛）。选 D。'],
  },
  {
    id: 'xp-pk-10-4-3', sectionId: 'pk-10-4', type: 'judge', source: STEWART,
    stem: '判断：几何级数 $\\displaystyle\\sum_{n=0}^{\\infty}x^{n}$ 在开区间 $(0,1)$ 内一致收敛。',
    options: ['正确', '错误'],
    hint: ['它在 $(0,1)$ 内逐点收敛于 $\\dfrac{1}{1-x}$，但收敛速度对 $x$ 是否一致？', '考察余项 $r_{n}(x)=\\dfrac{x^{n}}{1-x}$，取点列 $x_{n}=1-\\dfrac{1}{n}$。'],
    answer: ['级数在 $(0,1)$ 内逐点收敛，余项 $r_{n}(x)=\\dfrac{x^{n}}{1-x}$。', '取 $x_{n}=1-\\dfrac{1}{n}\\in(0,1)$，则 $r_{n}(x_{n})=n\\left(1-\\dfrac{1}{n}\\right)^{n}\\to+\\infty$（因 $\\left(1-\\dfrac{1}{n}\\right)^{n}\\to\\mathrm{e}^{-1}>0$），故 $\\sup_{x\\in(0,1)}|r_{n}(x)|$ 不趋于零，不满足一致收敛的定义。', '也可这样看：部分和都是 $(0,1)$ 上的有界函数，一致收敛的极限函数必有界，而和函数 $\\dfrac{1}{1-x}$ 在 $(0,1)$ 上无界。故判断为「错误」。'],
  },

  // pk-10-5 幂级数
  {
    id: 'xp-pk-10-5-1', sectionId: 'pk-10-5', type: 'blank', source: THOMAS, difficulty: 'basic',
    stem: '幂级数 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{x^{n}}{n\\cdot 2^{n}}$ 的收敛半径 $R=$',
    correct: '2', answerLatex: '2',
    hint: ['$a_{n}=\\dfrac{1}{n\\cdot 2^{n}}$，用公式 $R=\\lim\\left|\\dfrac{a_{n}}{a_{n+1}}\\right|$。', '$\\left|\\dfrac{a_{n}}{a_{n+1}}\\right|=\\dfrac{2(n+1)}{n}$。'],
    answer: ['$\\left|\\dfrac{a_{n}}{a_{n+1}}\\right|=\\dfrac{(n+1)\\cdot 2^{n+1}}{n\\cdot 2^{n}}=\\dfrac{2(n+1)}{n}\\to 2$，故收敛半径 $R=2$。', '（端点处：$x=2$ 得调和级数发散，$x=-2$ 得交错调和级数收敛，收敛域为 $[-2,2)$。）故填 $2$。'],
  },
  {
    id: 'xp-pk-10-5-2', sectionId: 'pk-10-5', type: 'choice', source: DUT, difficulty: 'intermediate',
    stem: '幂级数 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{(x-1)^{n}}{n}$ 的收敛域为',
    options: ['$[0,2)$', '$(0,2)$', '$(0,2]$', '$[0,2]$'], correct: 'A',
    hint: ['令 $t=x-1$，级数化为 $\\sum\\dfrac{t^{n}}{n}$，收敛半径 $R=1$。', '分别检验端点 $t=\\pm 1$，即 $x=0$ 与 $x=2$。'],
    answer: ['令 $t=x-1$，$\\sum\\dfrac{t^{n}}{n}$ 的收敛半径为 $1$，故 $|x-1|<1$ 即 $0<x<2$ 内收敛。', '端点 $x=2$（$t=1$）：得调和级数 $\\sum\\dfrac{1}{n}$，发散；端点 $x=0$（$t=-1$）：得交错级数 $\\sum\\dfrac{(-1)^{n}}{n}$，由莱布尼茨判别法收敛。', '故收敛域为 $[0,2)$。选 A。'],
  },
  {
    id: 'xp-pk-10-5-3', sectionId: 'pk-10-5', type: 'solution', source: ECNU,
    stem: '求幂级数 $\\displaystyle\\sum_{n=1}^{\\infty}nx^{n}$ 的收敛域与和函数。',
    hint: ['收敛半径 $R=\\lim\\dfrac{n}{n+1}=1$；端点 $x=\\pm 1$ 处通项不趋于零。', '从 $\\sum_{n=0}^{\\infty}x^{n}=\\dfrac{1}{1-x}$ 出发，在收敛区间内逐项求导再乘 $x$。'],
    answer: ['$R=\\lim_{n\\to\\infty}\\dfrac{a_{n}}{a_{n+1}}=\\lim\\dfrac{n}{n+1}=1$；$x=\\pm 1$ 时通项 $n(\\pm 1)^{n}$ 不趋于零，发散，故收敛域为 $(-1,1)$。', '在 $(-1,1)$ 内 $\\displaystyle\\sum_{n=0}^{\\infty}x^{n}=\\dfrac{1}{1-x}$，幂级数在收敛区间内可逐项求导：$\\displaystyle\\sum_{n=1}^{\\infty}nx^{n-1}=\\dfrac{1}{(1-x)^{2}}$。', '两边乘 $x$：$S(x)=\\displaystyle\\sum_{n=1}^{\\infty}nx^{n}=\\dfrac{x}{(1-x)^{2}}$，$x\\in(-1,1)$。', '检验：$x=\\dfrac{1}{2}$ 时 $S=\\dfrac{1/2}{(1/2)^{2}}=2$，与 $\\sum\\dfrac{n}{2^{n}}=2$ 一致。'],
    answerLabel: '详解',
  },

  // pk-10-6 泰勒级数
  {
    id: 'xp-pk-10-6-1', sectionId: 'pk-10-6', type: 'choice', source: STEWART, difficulty: 'intermediate',
    stem: '$f(x)=\\sin x$ 的麦克劳林展开式中 $x^{3}$ 的系数为',
    options: ['$\\dfrac{1}{6}$', '$-\\dfrac{1}{3}$', '$-\\dfrac{1}{6}$', '$\\dfrac{1}{3}$'], correct: 'C',
    hint: ['麦克劳林系数为 $\\dfrac{f^{(n)}(0)}{n!}$。', '$f\'\'\'(x)=-\\cos x$，$f\'\'\'(0)=-1$，再除以 $3!$。'],
    answer: ['$\\sin x=x-\\dfrac{x^{3}}{3!}+\\dfrac{x^{5}}{5!}-\\cdots$，$x^{3}$ 的系数为 $-\\dfrac{1}{3!}=-\\dfrac{1}{6}$。', '也可由公式：$f\'\'\'(x)=-\\cos x$，$f\'\'\'(0)=-1$，系数 $=\\dfrac{f\'\'\'(0)}{3!}=-\\dfrac{1}{6}$。选 C。'],
  },
  {
    id: 'xp-pk-10-6-2', sectionId: 'pk-10-6', type: 'blank', source: TJ, difficulty: 'basic',
    stem: '$f(x)=\\sqrt{1+x}$ 的麦克劳林展开式中 $x^{2}$ 的系数为',
    correct: '-1/8', answerLatex: '-\\dfrac{1}{8}', accept: ['-0.125'],
    hint: ['用广义二项式展开 $(1+x)^{\\alpha}=1+\\alpha x+\\dfrac{\\alpha(\\alpha-1)}{2!}x^{2}+\\cdots$。', '这里 $\\alpha=\\dfrac{1}{2}$，算 $\\dfrac{\\alpha(\\alpha-1)}{2}$。'],
    answer: ['取 $\\alpha=\\dfrac{1}{2}$：$x^{2}$ 的系数为 $\\dfrac{\\frac{1}{2}\\left(\\frac{1}{2}-1\\right)}{2!}=\\dfrac{\\frac{1}{2}\\cdot\\left(-\\frac{1}{2}\\right)}{2}=-\\dfrac{1}{8}$。', '即 $\\sqrt{1+x}=1+\\dfrac{x}{2}-\\dfrac{x^{2}}{8}+\\cdots$（$|x|<1$）。故填 $-\\dfrac{1}{8}$。'],
  },
  {
    id: 'xp-pk-10-6-3', sectionId: 'pk-10-6', type: 'solution', source: PK,
    stem: '利用 $\\dfrac{1}{1+t^{2}}$ 的幂级数展开，逐项积分求 $f(x)=\\arctan x$ 的麦克劳林展开式，并指出成立范围。',
    hint: ['在几何级数 $\\dfrac{1}{1-u}=\\sum_{n=0}^{\\infty}u^{n}$ 中令 $u=-t^{2}$。', '$\\arctan x=\\displaystyle\\int_{0}^{x}\\dfrac{\\mathrm{d}t}{1+t^{2}}$，在收敛区间内逐项积分。'],
    answer: ['令 $u=-t^{2}$：$\\dfrac{1}{1+t^{2}}=\\displaystyle\\sum_{n=0}^{\\infty}(-1)^{n}t^{2n}=1-t^{2}+t^{4}-\\cdots$，$|t|<1$。', '幂级数在收敛区间内可逐项积分，且 $\\arctan x=\\displaystyle\\int_{0}^{x}\\dfrac{\\mathrm{d}t}{1+t^{2}}$，故 $\\arctan x=\\displaystyle\\sum_{n=0}^{\\infty}(-1)^{n}\\dfrac{x^{2n+1}}{2n+1}=x-\\dfrac{x^{3}}{3}+\\dfrac{x^{5}}{5}-\\cdots$，$|x|<1$。', '端点 $x=\\pm 1$ 处右端为交错级数 $\\sum\\dfrac{(-1)^{n}}{2n+1}$（及其相反数），由莱布尼茨判别法收敛，展开式在 $x=\\pm 1$ 也成立，故成立范围为 $[-1,1]$。', '取 $x=1$ 即得著名公式 $\\dfrac{\\pi}{4}=1-\\dfrac{1}{3}+\\dfrac{1}{5}-\\dfrac{1}{7}+\\cdots$。'],
    answerLabel: '详解',
  },

  // ===== 北大 pku · 第11章 广义积分与含参变量积分 =====
  // pk-11-1 广义积分
  {
    id: 'xp-pk-11-1-1', sectionId: 'pk-11-1', type: 'judge', source: TJ,
    stem: '判断：无穷积分 $\\displaystyle\\int_{1}^{+\\infty}\\dfrac{\\sin x}{x}\\,\\mathrm{d}x$ 绝对收敛。',
    options: ['正确', '错误'],
    hint: ['先用狄利克雷判别法判断积分本身是否收敛：$\\int_{1}^{A}\\sin x\\,\\mathrm{d}x$ 有界，$\\dfrac{1}{x}$ 单调趋于零。', '再看绝对值：$\\dfrac{|\\sin x|}{x}\\ge\\dfrac{\\sin^{2}x}{x}=\\dfrac{1}{2x}-\\dfrac{\\cos 2x}{2x}$。'],
    answer: ['由狄利克雷判别法：$\\left|\\int_{1}^{A}\\sin x\\,\\mathrm{d}x\\right|=|\\cos 1-\\cos A|\\le 2$ 关于 $A$ 有界，$\\dfrac{1}{x}$ 单调递减趋于零，故 $\\displaystyle\\int_{1}^{+\\infty}\\dfrac{\\sin x}{x}\\,\\mathrm{d}x$ 收敛。', '但 $\\dfrac{|\\sin x|}{x}\\ge\\dfrac{\\sin^{2}x}{x}=\\dfrac{1}{2x}-\\dfrac{\\cos 2x}{2x}$，其中 $\\displaystyle\\int_{1}^{+\\infty}\\dfrac{\\mathrm{d}x}{2x}$ 发散，$\\displaystyle\\int_{1}^{+\\infty}\\dfrac{\\cos 2x}{2x}\\,\\mathrm{d}x$ 收敛（狄利克雷判别法），故 $\\displaystyle\\int_{1}^{+\\infty}\\dfrac{|\\sin x|}{x}\\,\\mathrm{d}x$ 发散。', '该积分条件收敛而非绝对收敛。故判断为「错误」。'],
  },
  {
    id: 'xp-pk-11-1-2', sectionId: 'pk-11-1', type: 'blank', source: PK, difficulty: 'basic',
    stem: '瑕积分 $\\displaystyle\\int_{0}^{1}\\dfrac{\\mathrm{d}x}{\\sqrt{x}}$ 的值为',
    correct: '2', answerLatex: '2',
    hint: ['$x=0$ 是瑕点，按定义先算 $\\int_{\\varepsilon}^{1}$ 再令 $\\varepsilon\\to 0^{+}$。', '这是 $p=\\dfrac{1}{2}<1$ 的瑕积分 $\\int_{0}^{1}x^{-p}\\,\\mathrm{d}x$，收敛。'],
    answer: ['$\\displaystyle\\int_{\\varepsilon}^{1}x^{-1/2}\\,\\mathrm{d}x=\\left[2\\sqrt{x}\\right]_{\\varepsilon}^{1}=2-2\\sqrt{\\varepsilon}$。', '令 $\\varepsilon\\to 0^{+}$ 得极限 $2$，故瑕积分收敛且值为 $2$。（一般地，$\\int_{0}^{1}x^{-p}\\,\\mathrm{d}x$ 当 $p<1$ 时收敛于 $\\dfrac{1}{1-p}$。）故填 $2$。'],
  },
  {
    id: 'xp-pk-11-1-3', sectionId: 'pk-11-1', type: 'choice', source: ECNU, difficulty: 'intermediate',
    stem: '无穷积分 $\\displaystyle\\int_{-\\infty}^{+\\infty}\\dfrac{\\mathrm{d}x}{1+x^{2}}$ 的值为',
    options: ['$\\pi$', '$\\dfrac{\\pi}{2}$', '$2\\pi$', '发散'], correct: 'A',
    hint: ['按定义拆成 $\\int_{-\\infty}^{0}+\\int_{0}^{+\\infty}$，两段都收敛才算收敛。', '原函数是 $\\arctan x$，注意 $\\lim_{x\\to\\pm\\infty}\\arctan x=\\pm\\dfrac{\\pi}{2}$。'],
    answer: ['$\\displaystyle\\int_{0}^{+\\infty}\\dfrac{\\mathrm{d}x}{1+x^{2}}=\\left[\\arctan x\\right]_{0}^{+\\infty}=\\dfrac{\\pi}{2}$，同理 $\\displaystyle\\int_{-\\infty}^{0}\\dfrac{\\mathrm{d}x}{1+x^{2}}=\\dfrac{\\pi}{2}$。', '两段都收敛，故原积分收敛且值为 $\\dfrac{\\pi}{2}+\\dfrac{\\pi}{2}=\\pi$。选 A。'],
  },

  // pk-11-2 含参变量的正常积分
  {
    id: 'xp-pk-11-2-1', sectionId: 'pk-11-2', type: 'blank', source: STEWART, difficulty: 'intermediate',
    stem: '设 $g(y)=\\displaystyle\\int_{0}^{1}(x+y)^{2}\\,\\mathrm{d}x$，则 $g\'(y)=$（用含 $y$ 的表达式表示）',
    correct: '1+2y', answerLatex: '1+2y', accept: ['2y+1'],
    hint: ['被积函数及其对 $y$ 的偏导数 $2(x+y)$ 都连续，可在积分号下求导。', '$g\'(y)=\\displaystyle\\int_{0}^{1}2(x+y)\\,\\mathrm{d}x$，算出这个定积分。'],
    answer: ['由含参正常积分的可微性定理，$g\'(y)=\\displaystyle\\int_{0}^{1}\\dfrac{\\partial}{\\partial y}(x+y)^{2}\\,\\mathrm{d}x=\\int_{0}^{1}2(x+y)\\,\\mathrm{d}x=2\\left(\\dfrac{1}{2}+y\\right)=1+2y$。', '验证：直接积分得 $g(y)=\\dfrac{1}{3}+y+y^{2}$，求导同样得 $g\'(y)=1+2y$。故填 $1+2y$。'],
  },
  {
    id: 'xp-pk-11-2-2', sectionId: 'pk-11-2', type: 'choice', source: THOMAS, difficulty: 'intermediate',
    stem: '设 $f(x,y)$ 在闭矩形 $[a,b]\\times[c,d]$ 上连续，$g(y)=\\displaystyle\\int_{a}^{b}f(x,y)\\,\\mathrm{d}x$。下列结论中错误的是',
    options: ['$g(y)$ 在 $[c,d]$ 上连续', '可在积分号下取极限：$\\displaystyle\\lim_{y\\to y_{0}}\\int_{a}^{b}f(x,y)\\,\\mathrm{d}x=\\int_{a}^{b}f(x,y_{0})\\,\\mathrm{d}x$', '仅由 $f$ 连续即可保证 $g$ 可导，且 $g\'(y)=\\displaystyle\\int_{a}^{b}f_{y}(x,y)\\,\\mathrm{d}x$', '可交换积分次序：$\\displaystyle\\int_{c}^{d}\\mathrm{d}y\\int_{a}^{b}f(x,y)\\,\\mathrm{d}x=\\int_{a}^{b}\\mathrm{d}x\\int_{c}^{d}f(x,y)\\,\\mathrm{d}y$'], correct: 'C',
    hint: ['连续性、可积性（交换积分次序）只需 $f$ 二元连续。', '积分号下求导需要更强的条件：偏导数 $f_{y}(x,y)$ 也在闭矩形上连续。'],
    answer: ['A、B 是含参正常积分的连续性定理（极限与积分可交换次序）；D 是可积性定理（二元连续即可交换积分次序），均正确。', 'C 错误：积分号下求导要求 $f$ 与偏导数 $f_{y}$ 都在闭矩形上连续，仅有 $f$ 连续不能保证 $g$ 可导，更不能保证求导公式成立。选 C。'],
  },
  {
    id: 'xp-pk-11-2-3', sectionId: 'pk-11-2', type: 'solution', source: DUT,
    stem: '利用交换积分次序计算 $\\displaystyle\\int_{0}^{1}\\dfrac{x^{b}-x^{a}}{\\ln x}\\,\\mathrm{d}x$（$0<a<b$）。',
    hint: ['关键恒等式：$\\dfrac{x^{b}-x^{a}}{\\ln x}=\\displaystyle\\int_{a}^{b}x^{y}\\,\\mathrm{d}y$（$0<x<1$）。', '$f(x,y)=x^{y}$ 在 $[0,1]\\times[a,b]$ 上连续（$a>0$），可交换积分次序。'],
    answer: ['对 $0<x<1$，$\\displaystyle\\int_{a}^{b}x^{y}\\,\\mathrm{d}y=\\left[\\dfrac{x^{y}}{\\ln x}\\right]_{a}^{b}=\\dfrac{x^{b}-x^{a}}{\\ln x}$。又 $x\\to 1^{-}$ 时该式趋于 $b-a$，$x\\to 0^{+}$ 时趋于 $0$，故被积函数可连续延拓到 $[0,1]$，这是正常积分。', '$f(x,y)=x^{y}$ 在闭矩形 $[0,1]\\times[a,b]$ 上连续（$a>0$ 保证 $x=0$ 附近 $0\\le x^{y}\\le x^{a}\\to 0$），由交换积分次序定理：$\\displaystyle\\int_{0}^{1}\\dfrac{x^{b}-x^{a}}{\\ln x}\\,\\mathrm{d}x=\\int_{0}^{1}\\mathrm{d}x\\int_{a}^{b}x^{y}\\,\\mathrm{d}y=\\int_{a}^{b}\\mathrm{d}y\\int_{0}^{1}x^{y}\\,\\mathrm{d}x$。', '内层 $\\displaystyle\\int_{0}^{1}x^{y}\\,\\mathrm{d}x=\\dfrac{1}{1+y}$，故原式 $=\\displaystyle\\int_{a}^{b}\\dfrac{\\mathrm{d}y}{1+y}=\\ln(1+b)-\\ln(1+a)=\\ln\\dfrac{1+b}{1+a}$。'],
    answerLabel: '详解',
  },

  // pk-11-3 含参变量的广义积分
  {
    id: 'xp-pk-11-3-1', sectionId: 'pk-11-3', type: 'judge', source: THOMAS,
    stem: '判断：若含参变量无穷积分 $\\displaystyle\\int_{a}^{+\\infty}f(x,y)\\,\\mathrm{d}x$ 在区间 $Y$ 上点点收敛，则其和函数 $g(y)$ 必在 $Y$ 上连续。',
    options: ['正确', '错误'],
    hint: ['点点收敛不能保证和函数连续，关键条件是「一致收敛」。', '反例：$f(x,y)=y\\mathrm{e}^{-yx}$ 在 $[0,+\\infty)\\times[0,1]$ 上连续，分别算 $g(0)$ 与 $g(y)$（$y>0$）。'],
    answer: ['取 $f(x,y)=y\\mathrm{e}^{-yx}$，它在 $[0,+\\infty)\\times[0,1]$ 上连续。$y=0$ 时被积函数恒为零，$g(0)=0$；$y>0$ 时 $g(y)=\\displaystyle\\int_{0}^{+\\infty}y\\mathrm{e}^{-yx}\\,\\mathrm{d}x=1$。', '于是积分在 $[0,1]$ 上点点收敛，但和函数 $g(y)$ 在 $y=0$ 处间断。在被积函数连续的条件下，一致收敛足以推出和函数连续；仅逐点收敛无法作此推断。故判断为「错误」。'],
  },
  {
    id: 'xp-pk-11-3-2', sectionId: 'pk-11-3', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '含参变量无穷积分 $\\displaystyle\\int_{0}^{+\\infty}\\dfrac{\\sin xy}{x}\\,\\mathrm{d}x$ 在下列哪个区间上一致收敛？',
    options: ['$(0,1]$', '$[1,2]$', '$(0,+\\infty)$', '$[0,1]$'], correct: 'B',
    hint: ['在 $[a,b]$（$a>0$）上用狄利克雷判别法：$\\left|\\int_{0}^{A}\\sin xy\\,\\mathrm{d}x\\right|=\\left|\\dfrac{1-\\cos Ay}{y}\\right|\\le\\dfrac{2}{a}$ 一致有界，$\\dfrac{1}{x}$ 单调一致趋于零。', '在含 $y\\to 0^{+}$ 的区间上，取 $y_{A}=\\dfrac{1}{A}$，考察尾部积分 $\\displaystyle\\int_{A}^{+\\infty}\\dfrac{\\sin xy}{x}\\,\\mathrm{d}x=\\int_{Ay}^{+\\infty}\\dfrac{\\sin t}{t}\\,\\mathrm{d}t$。'],
    answer: ['在 $[1,2]$ 上：$\\dfrac{1}{x}$ 关于 $x$ 单调递减且一致趋于零；$\\left|\\displaystyle\\int_{0}^{A}\\sin xy\\,\\mathrm{d}x\\right|=\\left|\\dfrac{1-\\cos Ay}{y}\\right|\\le\\dfrac{2}{y}\\le 2$ 关于 $A$、$y$ 一致有界，由狄利克雷判别法一致收敛，B 正确。', '在 $(0,1]$（从而 $(0,+\\infty)$）上：取 $y_{A}=\\dfrac{1}{A}$，尾部积分 $=\\displaystyle\\int_{1}^{+\\infty}\\dfrac{\\sin t}{t}\\,\\mathrm{d}t$ 是与 $A$ 无关的非零常数，不趋于零，故不一致收敛；在 $[0,1]$ 上 $g(0)=0$ 而 $g(y)=\\dfrac{\\pi}{2}$（$y>0$），和函数在 $y=0$ 间断，更不可能一致收敛。选 B。'],
  },
  {
    id: 'xp-pk-11-3-3', sectionId: 'pk-11-3', type: 'proof', source: TJ,
    stem: '证明：含参变量无穷积分 $\\displaystyle\\int_{0}^{+\\infty}\\mathrm{e}^{-yx}\\,\\mathrm{d}x$ 在 $(0,1]$ 上点点收敛，但不一致收敛。',
    hint: ['先固定 $y>0$ 直接算出积分值 $\\dfrac{1}{y}$。', '考察尾部 $\\displaystyle\\int_{A}^{+\\infty}\\mathrm{e}^{-yx}\\,\\mathrm{d}x=\\dfrac{\\mathrm{e}^{-Ay}}{y}$，取点列 $y_{A}=\\dfrac{1}{A}$。'],
    answer: ['点点收敛：对每个固定的 $y\\in(0,1]$，$\\displaystyle\\int_{0}^{A}\\mathrm{e}^{-yx}\\,\\mathrm{d}x=\\dfrac{1-\\mathrm{e}^{-Ay}}{y}\\to\\dfrac{1}{y}$（$A\\to+\\infty$），故积分点点收敛，和函数 $g(y)=\\dfrac{1}{y}$。', '不一致收敛：尾部积分 $\\displaystyle\\int_{A}^{+\\infty}\\mathrm{e}^{-yx}\\,\\mathrm{d}x=\\dfrac{\\mathrm{e}^{-Ay}}{y}$。对任意 $A\\ge 1$，取 $y_{A}=\\dfrac{1}{A}\\in(0,1]$，则 $\\displaystyle\\int_{A}^{+\\infty}\\mathrm{e}^{-y_{A}x}\\,\\mathrm{d}x=A\\mathrm{e}^{-1}\\to+\\infty$。', '取 $\\varepsilon_{0}=1$，对任意大的 $A$ 都存在 $y_{A}\\in(0,1]$ 使尾部积分 $\\ge\\varepsilon_{0}$，即 $\\sup_{y\\in(0,1]}\\left|\\displaystyle\\int_{A}^{+\\infty}\\mathrm{e}^{-yx}\\,\\mathrm{d}x\\right|$ 不趋于零，由不一致收敛的判定（命题 1.1），积分在 $(0,1]$ 上不一致收敛。证毕。', '注：在 $[a,1]$（$a>0$）上，$\\mathrm{e}^{-yx}\\le\\mathrm{e}^{-ax}$ 且 $\\displaystyle\\int_{0}^{+\\infty}\\mathrm{e}^{-ax}\\,\\mathrm{d}x$ 收敛，由 M 判别法一致收敛——问题出在 $y\\to 0^{+}$ 处。'],
    answerLabel: '详解',
  },

  // ===== 北大 pku · 第12章 傅里叶级数 =====
  // pk-12-1 三角函数系的正交性与傅里叶级数
  {
    id: 'xp-pk-12-1-1', sectionId: 'pk-12-1', type: 'blank', source: DUT, difficulty: 'basic',
    stem: '以 $2\\pi$ 为周期的函数 $f(x)=3+2\\cos x-\\sin 4x$ 的傅里叶系数 $a_{0}=$',
    correct: '6', answerLatex: '6',
    hint: ['傅里叶级数的常数项写作 $\\dfrac{a_{0}}{2}$，不是 $a_{0}$。', '也可用公式 $a_{0}=\\dfrac{1}{\\pi}\\displaystyle\\int_{-\\pi}^{\\pi}f(x)\\,\\mathrm{d}x$，三角函数项在整周期上积分为零。'],
    answer: ['$f$ 本身已是三角多项式，对照 $\\dfrac{a_{0}}{2}+\\displaystyle\\sum_{n=1}^{\\infty}(a_{n}\\cos nx+b_{n}\\sin nx)$ 得 $\\dfrac{a_{0}}{2}=3$，故 $a_{0}=6$（另有 $a_{1}=2$，$b_{4}=-1$，其余系数为零）。', '用公式验证：$a_{0}=\\dfrac{1}{\\pi}\\displaystyle\\int_{-\\pi}^{\\pi}(3+2\\cos x-\\sin 4x)\\,\\mathrm{d}x=\\dfrac{1}{\\pi}\\cdot 3\\cdot 2\\pi=6$。故填 $6$。'],
  },
  {
    id: 'xp-pk-12-1-2', sectionId: 'pk-12-1', type: 'choice', source: STEWART, difficulty: 'basic',
    stem: '以 $2\\pi$ 为周期的可积函数 $f(x)$ 的傅里叶系数 $a_{n}$（$n=0,1,2,\\cdots$）的计算公式为',
    options: ['$a_{n}=\\dfrac{1}{2\\pi}\\displaystyle\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,\\mathrm{d}x$', '$a_{n}=\\dfrac{1}{\\pi}\\displaystyle\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,\\mathrm{d}x$', '$a_{n}=\\dfrac{1}{\\pi}\\displaystyle\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,\\mathrm{d}x$', '$a_{n}=\\dfrac{2}{\\pi}\\displaystyle\\int_{0}^{\\pi}f(x)\\cos nx\\,\\mathrm{d}x$（对任意 $f$ 均成立）'], correct: 'C',
    hint: ['用 $\\cos nx$ 乘展开式两边再逐项积分，正交性只留下 $a_{n}\\displaystyle\\int_{-\\pi}^{\\pi}\\cos^{2}nx\\,\\mathrm{d}x=a_{n}\\pi$。', '$\\dfrac{2}{\\pi}\\displaystyle\\int_{0}^{\\pi}$ 的简化公式只对偶函数成立。'],
    answer: ['由正交性，$\\displaystyle\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,\\mathrm{d}x=a_{n}\\int_{-\\pi}^{\\pi}\\cos^{2}nx\\,\\mathrm{d}x=a_{n}\\pi$，故 $a_{n}=\\dfrac{1}{\\pi}\\displaystyle\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,\\mathrm{d}x$，C 正确。', 'A 的系数 $\\dfrac{1}{2\\pi}$ 错误；B 是 $b_{n}$ 的公式；D 仅当 $f$ 为偶函数时成立。选 C。'],
  },
  {
    id: 'xp-pk-12-1-3', sectionId: 'pk-12-1', type: 'judge', source: THOMAS,
    stem: '判断：只要 $f(x)$ 在 $[-\\pi,\\pi]$ 上可积，就能算出其傅里叶系数，且其傅里叶级数必收敛于 $f(x)$。',
    options: ['正确', '错误'],
    hint: ['可积只能保证系数公式中的积分存在。', '傅里叶级数可能不收敛；即使收敛，在间断点处也未必收敛到 $f(x)$，所以记号是「$\\sim$」而不是「$=$」。'],
    answer: ['可积确实保证能按公式算出傅里叶系数，但由此写出的傅里叶级数不一定收敛；即使收敛，也不一定收敛到 $f(x)$（例如在 $f$ 的间断点处，级数和是左右极限的平均值而非函数值）。', '因此定理 2.1 用 $f(x)\\sim\\dfrac{a_{0}}{2}+\\displaystyle\\sum_{n=1}^{\\infty}(a_{n}\\cos nx+b_{n}\\sin nx)$ 表示「对应」关系，收敛性要由狄利克雷定理等另行保证。故判断为「错误」。'],
  },

  // pk-12-2 傅里叶级数的收敛性与函数的傅里叶展开
  {
    id: 'xp-pk-12-2-1', sectionId: 'pk-12-2', type: 'choice', source: TJ, difficulty: 'basic',
    stem: '设 $f(x)=x$（$-\\pi<x<\\pi$）以 $2\\pi$ 为周期延拓，则其傅里叶级数在点 $x=\\pi$ 处收敛于',
    options: ['$\\pi$', '$0$', '$-\\pi$', '$\\dfrac{\\pi}{2}$'], correct: 'B',
    hint: ['狄利克雷收敛定理：级数在每点收敛于该点左、右极限的平均值 $\\dfrac{f(x^-)+f(x^+)}{2}$。', '由周期性，$f(\\pi^+)=f(-\\pi^+)=-\\pi$。'],
    answer: ['$x=\\pi$ 是周期延拓后的跳跃间断点：$f(\\pi^-)=\\pi$，而 $f(\\pi^+)=f(-\\pi^+)=-\\pi$。', '由狄利克雷定理，级数收敛于 $\\dfrac{f(\\pi^-)+f(\\pi^+)}{2}=\\dfrac{\\pi+(-\\pi)}{2}=0$，选 B。（事实上 $x=2\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n+1}}{n}\\sin nx$，代入 $x=\\pi$ 每项 $\\sin n\\pi=0$，和为 $0$，与定理一致。）'],
  },
  {
    id: 'xp-pk-12-2-2', sectionId: 'pk-12-2', type: 'blank', source: STEWART, difficulty: 'basic',
    stem: '以 $2\\pi$ 为周期的偶函数 $f(x)$（在 $[-\\pi,\\pi]$ 上可积）的傅里叶系数 $b_{n}=$ ___（$n=1,2,\\cdots$）',
    correct: '0', answerLatex: '0',
    hint: ['$b_n=\\dfrac{1}{\\pi}\\displaystyle\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,\\mathrm{d}x$，被积函数 $=$ 偶 $\\times$ 奇 $=$ 奇。', '奇函数在对称区间上的定积分为零。'],
    answer: ['$f(x)$ 为偶函数、$\\sin nx$ 为奇函数，其乘积 $f(x)\\sin nx$ 为奇函数，在对称区间 $[-\\pi,\\pi]$ 上的积分为 $0$，故 $b_n=0$。', '于是偶函数的傅里叶级数只含常数项与余弦项（余弦级数），且 $a_n=\\dfrac{2}{\\pi}\\displaystyle\\int_{0}^{\\pi}f(x)\\cos nx\\,\\mathrm{d}x$。故填 $0$。'],
  },
  {
    id: 'xp-pk-12-2-3', sectionId: 'pk-12-2', type: 'solution', source: DUT, difficulty: 'intermediate',
    stem: '将 $f(x)=x$（$-\\pi<x<\\pi$，周期 $2\\pi$）展开为傅里叶级数。',
    hint: ['$f$ 为奇函数，故 $a_n=0$，只需求正弦系数 $b_n=\\dfrac{2}{\\pi}\\displaystyle\\int_{0}^{\\pi}x\\sin nx\\,\\mathrm{d}x$。', '用分部积分计算 $\\displaystyle\\int_{0}^{\\pi}x\\sin nx\\,\\mathrm{d}x$。'],
    answer: ['$f$ 为奇函数，故 $a_n=0$，$b_n=\\dfrac{2}{\\pi}\\displaystyle\\int_{0}^{\\pi}x\\sin nx\\,\\mathrm{d}x$。', '分部积分：$\\displaystyle\\int_{0}^{\\pi}x\\sin nx\\,\\mathrm{d}x=\\Big[-\\dfrac{x\\cos nx}{n}\\Big]_{0}^{\\pi}+\\dfrac{1}{n}\\int_{0}^{\\pi}\\cos nx\\,\\mathrm{d}x=-\\dfrac{\\pi\\cos n\\pi}{n}+0=-\\dfrac{\\pi(-1)^{n}}{n}$。', '故 $b_n=\\dfrac{2}{\\pi}\\cdot\\Big(-\\dfrac{\\pi(-1)^{n}}{n}\\Big)=\\dfrac{2(-1)^{n+1}}{n}$。', '由狄利克雷收敛定理，在 $(-\\pi,\\pi)$ 内 $x=2\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n+1}}{n}\\sin nx=2\\Big(\\sin x-\\dfrac{\\sin 2x}{2}+\\dfrac{\\sin 3x}{3}-\\cdots\\Big)$；在端点 $x=\\pm\\pi$ 收敛于 $0$。', '取 $x=\\dfrac{\\pi}{2}$ 可导出莱布尼茨级数 $\\dfrac{\\pi}{4}=1-\\dfrac{1}{3}+\\dfrac{1}{5}-\\cdots$。'],
    answerLabel: '详解',
  },

  // pk-12-3 贝塞尔不等式与帕塞瓦尔等式
  {
    id: 'xp-pk-12-3-1', sectionId: 'pk-12-3', type: 'choice', source: ECNU, difficulty: 'intermediate',
    stem: '对 $f(x)=x$（$-\\pi<x<\\pi$，周期 $2\\pi$）应用帕塞瓦尔等式，可求得 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{1}{n^{2}}=$',
    options: ['$\\dfrac{\\pi^{2}}{6}$', '$\\dfrac{\\pi^{2}}{8}$', '$\\dfrac{\\pi^{2}}{4}$', '$\\dfrac{2\\pi^{2}}{3}$'], correct: 'A',
    hint: ['由 12-2 的展开知 $a_n=0$、$b_n=\\dfrac{2(-1)^{n+1}}{n}$，故 $b_n^{2}=\\dfrac{4}{n^{2}}$。', '帕塞瓦尔等式：$\\dfrac{1}{\\pi}\\displaystyle\\int_{-\\pi}^{\\pi}f^{2}(x)\\,\\mathrm{d}x=\\sum_{n=1}^{\\infty}b_n^{2}$。'],
    answer: ['左端 $=\\dfrac{1}{\\pi}\\displaystyle\\int_{-\\pi}^{\\pi}x^{2}\\,\\mathrm{d}x=\\dfrac{1}{\\pi}\\cdot\\dfrac{2\\pi^{3}}{3}=\\dfrac{2\\pi^{2}}{3}$。', '右端 $=\\displaystyle\\sum_{n=1}^{\\infty}b_n^{2}=\\sum_{n=1}^{\\infty}\\dfrac{4}{n^{2}}=4\\sum_{n=1}^{\\infty}\\dfrac{1}{n^{2}}$。', '令两端相等：$4\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{1}{n^{2}}=\\dfrac{2\\pi^{2}}{3}$，故 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{1}{n^{2}}=\\dfrac{\\pi^{2}}{6}$，选 A。'],
  },
  {
    id: 'xp-pk-12-3-2', sectionId: 'pk-12-3', type: 'judge', source: PK,
    stem: '判断：只要 $f$ 在 $[-\\pi,\\pi]$ 上绝对可积，其平方积分就一定有限，并且可应用帕塞瓦尔等式。',
    options: ['正确', '错误'],
    hint: ['在闭区间上的黎曼可积函数有界。这里的“绝对可积”也允许无界函数，只要求绝对值的积分有限。','比较 $|x|^{-3/4}$ 与 $|x|^{-3/2}$ 在原点附近的瑕积分。'],
    answer: ['取 $f(0)=0$，$f(x)=|x|^{-3/4}$（$x\\ne0$）。绝对值的积分有限，但 $\\int_{-\\pi}^{\\pi}|f|^2\\,dx$ 发散。故题设结论错误。','若 $f$ 平方可积，三角函数系的完备性给出帕塞瓦尔等式 $a_0^2/2+\\sum_{k=1}^{\\infty}(a_k^2+b_k^2)=\\pi^{-1}\\int_{-\\pi}^{\\pi} f^2(x)\\,dx$。常数项的贡献为 $a_0^2/2$。'],
  },
  {
    id: 'xp-pk-12-3-3', sectionId: 'pk-12-3', type: 'solution', source: THOMAS, difficulty: 'intermediate',
    stem: '取 $[-\\pi,\\pi]$ 上的方波 $g(x)=\\operatorname{sgn}x$（$0<x<\\pi$ 时 $g=1$，$-\\pi<x<0$ 时 $g=-1$，周期 $2\\pi$），用帕塞瓦尔等式求 $\\displaystyle\\sum_{k=1}^{\\infty}\\dfrac{1}{(2k-1)^{2}}$。',
    hint: ['$g$ 为奇函数，$b_n=\\dfrac{2}{\\pi}\\displaystyle\\int_{0}^{\\pi}\\sin nx\\,\\mathrm{d}x$，只含奇次谐波。', '代入帕塞瓦尔等式 $\\dfrac{1}{\\pi}\\displaystyle\\int_{-\\pi}^{\\pi}g^{2}\\,\\mathrm{d}x=\\sum_{n=1}^{\\infty}b_n^{2}$。'],
    answer: ['$g$ 为奇函数，$a_n=0$，$b_n=\\dfrac{2}{\\pi}\\displaystyle\\int_{0}^{\\pi}\\sin nx\\,\\mathrm{d}x=\\dfrac{2}{\\pi}\\cdot\\dfrac{1-\\cos n\\pi}{n}=\\dfrac{2\\big(1-(-1)^{n}\\big)}{\\pi n}$。', '故 $n$ 为偶数时 $b_n=0$，$n$ 为奇数时 $b_n=\\dfrac{4}{\\pi n}$，即 $g(x)\\sim\\dfrac{4}{\\pi}\\displaystyle\\sum_{k=1}^{\\infty}\\dfrac{\\sin(2k-1)x}{2k-1}$。', '由帕塞瓦尔等式：左端 $\\dfrac{1}{\\pi}\\displaystyle\\int_{-\\pi}^{\\pi}g^{2}(x)\\,\\mathrm{d}x=\\dfrac{1}{\\pi}\\cdot 2\\pi=2$。', '右端 $=\\displaystyle\\sum_{n=1}^{\\infty}b_n^{2}=\\sum_{k=1}^{\\infty}\\Big(\\dfrac{4}{\\pi(2k-1)}\\Big)^{2}=\\dfrac{16}{\\pi^{2}}\\sum_{k=1}^{\\infty}\\dfrac{1}{(2k-1)^{2}}$。', '令两端相等：$\\dfrac{16}{\\pi^{2}}\\displaystyle\\sum_{k=1}^{\\infty}\\dfrac{1}{(2k-1)^{2}}=2$，故 $\\displaystyle\\sum_{k=1}^{\\infty}\\dfrac{1}{(2k-1)^{2}}=\\dfrac{\\pi^{2}}{8}$。'],
    answerLabel: '详解',
  },
]

/** 首批数据（第 1 章 + 大工/北大下册）与分章补充模块（src/data/cross/*.ts）合并为总表 */
function dedupeBlankAccept(problem: CrossProblem): CrossProblem {
  if (problem.type !== 'blank' || problem.correct === undefined || !problem.accept?.length) return problem
  const seen = new Set([problem.correct])
  const accept = problem.accept.filter((candidate) => {
    if (seen.has(candidate)) return false
    seen.add(candidate)
    return true
  })
  return accept.length === problem.accept.length ? problem : { ...problem, accept }
}

export const CROSS_PROBLEMS: CrossProblem[] = applyCrossUpgrades(
  [
    ...CROSS_PROBLEMS_BASE,
    // 大工版跨教材精选
    ...DUT_CH1_TAIL_CROSS,
    ...DUT_CH2_CROSS,
    ...DUT_CH3_CROSS,
    ...DUT_CH4_CROSS,
    // 北大版跨教材精选
    ...PKU_CH2_CROSS,
    ...PKU_CH3_CROSS,
    ...PKU_CH4_CROSS,
    ...PKU_CH5_CROSS,
    ...PKU_CH6_CROSS,
    // 同济版跨教材精选
    ...TJ_CH2_CROSS,
    ...TJ_CH3_CROSS,
    ...TJ_CH4_CROSS,
    ...TJ_CH5_CROSS,
    ...TJ_CH6_CROSS,
    ...TJ_CH7_CROSS,
    ...TJ_CH8_CROSS,
    ...TJ_CH9_CROSS,
    ...TJ_CH10_CROSS,
    ...TJ_CH11_CROSS,
    ...TJ_CH12_CROSS,
  ].map(dedupeBlankAccept),
  [...crossUpgrades, ...crossUpgradesExtraA, ...crossUpgradesExtraB],
).map(dedupeBlankAccept)

assertUniqueVersionIds(CROSS_PROBLEMS)

/** 全量版本用于历史记录解析；可见投影用于页面和新的练习入口。 */
export const VISIBLE_CROSS_PROBLEMS: CrossProblem[] = CROSS_PROBLEMS.filter(p => !p.hidden)

const BY_SECTION = new Map<string, CrossProblem[]>()
for (const p of VISIBLE_CROSS_PROBLEMS) {
  const arr = BY_SECTION.get(p.sectionId) ?? []
  arr.push(p)
  BY_SECTION.set(p.sectionId, arr)
}

export function crossProblemsForSection(sectionId: string | undefined): CrossProblem[] {
  if (!sectionId) return []
  return BY_SECTION.get(sectionId) ?? []
}

export function crossProblemById(id: string | undefined): CrossProblem | undefined {
  if (!id) return undefined
  return CROSS_PROBLEMS.find((p) => p.id === id)
}

/** 由小节 id 推断所属教材版本（用于错题本登记） */
export function crossUniversity(sectionId: string): string | undefined {
  if (sectionId.startsWith('dut-')) return 'dlut'
  if (sectionId.startsWith('tj-')) return 'tongji'
  if (sectionId.startsWith('pk-')) return 'pku'
  return undefined
}

/** 选择 / 填空精选 → 课后习题模型（可作答、判分、错则入错题本）；其余题型返回 null（展示用） */
export function toExercise(p: CrossProblem): Exercise | null {
  const kind = p.type === 'judge' && p.correct && p.options?.length ? 'choice' : p.type
  if (kind !== 'choice' && kind !== 'blank') return null
  return {
    id: p.id,
    sectionId: p.sectionId,
    difficulty: p.difficulty ?? 'intermediate',
    kind,
    stem: p.stem,
    options: p.options,
    answer: p.correct,
    accept: p.accept,
    answerLatex: p.answerLatex,
    hint: p.hint,
    analysis: p.answer,
    source: p.source,
    revision: p.revision,
    hidden: p.hidden,
    supersededBy: p.supersededBy,
  }
}

/** 可见可判分精选（选择/填空），用于页面和新的练习入口。 */
export const CROSS_EXERCISES: Exercise[] = VISIBLE_CROSS_PROBLEMS.map(toExercise).filter(
  (x): x is Exercise => x !== null,
)

/** 全量可判分版本，供历史错题和作答记录按原 ID 解析。 */
export const CROSS_EXERCISE_VERSIONS: Exercise[] = CROSS_PROBLEMS.map(toExercise).filter(
  (x): x is Exercise => x !== null,
)

/** 解答题 / 证明题精选 → 只读复习习题（kind solution/proof），仅供错题本手动收藏与回看，不参与判分 */
export function toReviewExercise(p: CrossProblem): Exercise | null {
  if (p.type !== 'solution' && p.type !== 'proof') return null
  return {
    id: p.id,
    sectionId: p.sectionId,
    difficulty: p.difficulty ?? 'intermediate',
    kind: p.type,
    stem: p.stem,
    hint: p.hint,
    solution: p.answer,
    analysis: p.answer,
    source: p.source,
    revision: p.revision,
    hidden: p.hidden,
    supersededBy: p.supersededBy,
  }
}

/** 可见解答 / 证明题，供新的只读复习入口使用。 */
export const CROSS_REVIEW_EXERCISES: Exercise[] = VISIBLE_CROSS_PROBLEMS.map(toReviewExercise).filter(
  (x): x is Exercise => x !== null,
)

/** 全量解答 / 证明题版本，供历史手动收藏按原 ID 解析。 */
export const CROSS_REVIEW_EXERCISE_VERSIONS: Exercise[] = CROSS_PROBLEMS.map(toReviewExercise).filter(
  (x): x is Exercise => x !== null,
)
