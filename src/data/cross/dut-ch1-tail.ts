// 大工第1章唯一空缺小节：dut-1-3 实数理论（课程数据中无卡片，内容取自北大版 pk-1-1 实数相关概念）
import type { CrossProblem } from '../crossProblems'
import { PK } from './sources'

export const DUT_CH1_TAIL_CROSS: CrossProblem[] = [
  // dut-1-3 实数理论
  {
    id: 'xp-dut-1-3-1', sectionId: 'dut-1-3', type: 'choice', source: PK, difficulty: 'intermediate',
    stem: '集合 $E=\\left\\{1-\\dfrac{1}{n}\\mid n\\in\\mathbb{N}^{*}\\right\\}$ 的上确界为',
    options: ['$0$', '$1$', '$\\dfrac{1}{2}$', '不存在'], correct: 'B',
    hint: ['上确界是最小的上界。', '$1-\\dfrac{1}{n}<1$ 对所有 $n$ 成立，且对任意 $\\varepsilon>0$ 都存在 $n$ 使 $1-\\dfrac{1}{n}>1-\\varepsilon$。'],
    answer: ['$1$ 是上界且任意小于 $1$ 的数都不是上界，故 $\\sup E=1$。选 B。'],
  },
  {
    id: 'xp-dut-1-3-2', sectionId: 'dut-1-3', type: 'judge', source: PK,
    stem: '判断：有上界的非空实数集必有上确界。',
    options: ['正确', '错误'],
    hint: ['这是实数系的完备性公理（确界原理）。', '有理数系不满足此性质，例如有理数集中 $\\{x\\in\\mathbb{Q}\\mid x^{2}<2\\}$ 在有理数范围内无上确界。'],
    answer: ['由实数系的完备性（确界原理），任何有上界的非空实数集都有上确界。判断为「正确」。'],
  },
  {
    id: 'xp-dut-1-3-3', sectionId: 'dut-1-3', type: 'solution', source: PK,
    stem: '证明：若实数集 $E$ 有上确界 $\\alpha$，则对任意 $\\varepsilon>0$，存在 $x\\in E$ 使 $\\alpha-\\varepsilon<x\\leq\\alpha$。',
    hint: ['用上确界的定义：$\\alpha$ 是最小的上界。', '反证法：假设不存在这样的 $x$，推出矛盾。'],
    answer: ['若对某个 $\\varepsilon_{0}>0$，对所有 $x\\in E$ 都有 $x\\leq\\alpha-\\varepsilon_{0}$，则 $\\alpha-\\varepsilon_{0}$ 也是 $E$ 的一个上界。', '但 $\\alpha-\\varepsilon_{0}<\\alpha$，这与 $\\alpha$ 是最小上界矛盾。故对任意 $\\varepsilon>0$，必存在 $x\\in E$ 使 $\\alpha-\\varepsilon<x\\leq\\alpha$。'],
    answerLabel: '详解',
  },
]
