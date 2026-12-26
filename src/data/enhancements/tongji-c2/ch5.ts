import type { SectionEnhancementMap } from '../types'

export const tjC2Ch5: SectionEnhancementMap = {
  'tj-5-1': {
    cards: [
      {
        id: 'tc-tj-5-1-c2-1',
        sectionId: 'tj-5-1',
        kind: 'method',
        title: '定积分比较大小与估值的三条路径',
        brief: '同一区间比被积函数；一般区间用最值放缩 $m(b-a)\\le\\int_a^b f\\le M(b-a)$；再进一步用中值定理把积分值化为 $f(\\xi)(b-a)$。',
        body: [
          '第一条路径：区间相同时直接比较被积函数。若在 $[a,b]$ 上 $f(x)\\le g(x)$ 且不恒等，则 $\\int_a^b f<\\int_a^b g$。比较前先用对称区间的奇偶性化简，往往能把两个积分化为同一区间上的比较。',
          '第二条路径：估值定理。若 $m\\le f(x)\\le M$，则 $m(b-a)\\le\\int_a^b f(x)dx\\le M(b-a)$。关键是求出 $f$ 在区间上的最值；等号成立当且仅当 $f$ 恒等于 $m$ 或 $M$。',
          '第三条路径：积分中值定理。$\\int_a^b f(x)dx=f(\\xi)(b-a)$，$\\xi\\in[a,b]$。当积分值本身难以计算、但被积函数在某个点的值容易估计时，把积分转化为函数值的估计。',
          '区间不同时，先作换元把两个积分化到同一区间再比较；不要直接对不同的 $b-a$ 使用估值定理。'
        ],
        formulas: [
          'm(b-a)\\le\\int_a^b f(x)\\,dx\\le M(b-a);\\qquad \\int_a^b f(x)\\,dx=f(\\xi)(b-a)'
        ],
        tips: [
          '比较 $e^{-x}$ 与 $e^{-x^{2}}$ 时，先看指数上 $-x$ 与 $-x^{2}$ 在 $[0,1]$ 上的大小关系。',
          '估值题若被积函数含参数，先对参数讨论单调性再定最值。'
        ],
        tags: ['core', 'exam-high'],
        source: '同济第七版·C.2 深度扩充'
      }
    ],
    examples: [
      {
        id: 'te-tj-5-1-c2-1',
        sectionId: 'tj-5-1',
        label: '例 5',
        problem: '比较 $\\displaystyle\\int_0^1 e^{-x}\\,dx$ 与 $\\displaystyle\\int_0^1 e^{-x^{2}}\\,dx$ 的大小。',
        approach: ['两积分区间相同，直接比较被积函数。', '在 $[0,1]$ 上比较 $-x$ 与 $-x^{2}$，再用指数函数的单调性。'],
        solution: [
          '当 $0\\le x\\le 1$ 时，$x^{2}\\le x$，故 $-x^{2}\\ge -x$。',
          '指数函数单调递增，于是 $e^{-x^{2}}\\ge e^{-x}$，且仅在 $x=0,1$ 处取等号。',
          '由定积分的比较性质，$\\displaystyle\\int_0^1 e^{-x^{2}}dx>\\int_0^1 e^{-x}dx$。',
          '数值参考：$\\displaystyle\\int_0^1 e^{-x}dx=1-e^{-1}\\approx0.632$，$\\displaystyle\\int_0^1 e^{-x^{2}}dx\\approx0.747$，与结论一致。'
        ],
        answer: '$\\displaystyle\\int_0^1 e^{-x^{2}}dx>\\int_0^1 e^{-x}dx$。',
        keyMethod: '同一区间比较被积函数，利用 $x^{2}\\le x$ 与指数单调性',
        commonError: '把 $-x^{2}\\ge -x$ 的方向写反，误判 $e^{-x^{2}}\\le e^{-x}$。',
        knowledgePoints: ['定积分的性质', '定积分比较大小与估值的三条路径', '定积分的估值定理'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-5-2': {
    examples: [
      {
        id: 'te-tj-5-2-c2-1',
        sectionId: 'tj-5-2',
        label: '例 5',
        problem: '设 $F(x)=\\displaystyle\\int_{x^{2}}^{x^{3}}e^{t^{2}}\\,dt$，求 $F^{\\prime}(x)$。',
        approach: ['上下限都是 $x$ 的函数，用变限积分求导公式。', '上限代入乘以上限导数，减去下限代入乘以下限导数。'],
        solution: [
          '记 $\\Phi(u)=\\displaystyle\\int_0^u e^{t^{2}}dt$，则 $F(x)=\\Phi(x^{3})-\\Phi(x^{2})$。',
          '$\\Phi^{\\prime}(u)=e^{u^{2}}$，由复合函数求导，$\\dfrac{d}{dx}\\Phi(x^{3})=e^{x^{6}}\\cdot3x^{2}$，$\\dfrac{d}{dx}\\Phi(x^{2})=e^{x^{4}}\\cdot2x$。',
          '所以 $F^{\\prime}(x)=3x^{2}e^{x^{6}}-2xe^{x^{4}}$。'
        ],
        answer: '$F^{\\prime}(x)=3x^{2}e^{x^{6}}-2xe^{x^{4}}$。',
        keyMethod: '变限积分求导：上限代入乘以上限导数，下限同理相减',
        commonError: '忘记乘以上、下限的导数 $3x^{2}$、$2x$，只写成 $e^{x^{6}}-e^{x^{4}}$。',
        knowledgePoints: ['变限积分的性质与求导法则', '积分上限函数与原函数存在定理'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-5-3': {
    examples: [
      {
        id: 'te-tj-5-3-c2-1',
        sectionId: 'tj-5-3',
        label: '例 5',
        problem: '计算 $\\displaystyle\\int_0^1 x^{2}\\sqrt{1-x^{2}}\\,dx$。',
        approach: ['含 $\\sqrt{1-x^{2}}$，令 $x=\\sin t$，同时换积分限。', '化简后用倍角公式降次。'],
        solution: [
          '令 $x=\\sin t$，$dx=\\cos t\\,dt$；$x=0$ 时 $t=0$，$x=1$ 时 $t=\\dfrac{\\pi}{2}$。',
          '原式 $=\\displaystyle\\int_0^{\\pi/2}\\sin^{2}t\\cos^{2}t\\,dt=\\dfrac14\\int_0^{\\pi/2}\\sin^{2}2t\\,dt$。',
          '$\\sin^{2}2t=\\dfrac{1-\\cos4t}{2}$，故原式 $=\\dfrac18\\displaystyle\\int_0^{\\pi/2}(1-\\cos4t)dt=\\dfrac18\\cdot\\dfrac{\\pi}{2}=\\dfrac{\\pi}{16}$。'
        ],
        answer: '$\\dfrac{\\pi}{16}$。',
        keyMethod: '三角代换 $x=\\sin t$ 后化为 $\\sin^{2}t\\cos^{2}t$ 的积分',
        commonError: '换元后忘记换积分限，仍按 $x$ 从 0 到 1 计算；或把 $\\sin^{2}t\\cos^{2}t$ 直接当成 $\\frac14\\sin^{2}2t$ 的系数写错。',
        knowledgePoints: ['定积分换元法', '换元法的适用条件与换限规范', '对称性与区间再现的配合'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-5-4': {
    examples: [
      {
        id: 'te-tj-5-4-c2-1',
        sectionId: 'tj-5-4',
        label: '例 4',
        problem: '计算反常积分 $\\displaystyle\\int_0^1\\ln x\\,dx$。',
        approach: ['$x=0$ 是被积函数的瑕点，这是瑕积分。', '先按定义写成极限 $\\lim_{\\varepsilon\\to0^{+}}\\int_{\\varepsilon}^{1}\\ln x\\,dx$，再取极限。'],
        solution: [
          '$\\displaystyle\\int_{\\varepsilon}^{1}\\ln x\\,dx=\\left[x\\ln x-x\\right]_{\\varepsilon}^{1}=-1-\\varepsilon\\ln\\varepsilon+\\varepsilon$。',
          '当 $\\varepsilon\\to0^{+}$ 时，$\\varepsilon\\ln\\varepsilon\\to0$，$\\varepsilon\\to0$，故极限为 $-1$。',
          '所以 $\\displaystyle\\int_0^1\\ln x\\,dx=-1$，积分收敛。'
        ],
        answer: '$-1$。',
        keyMethod: '按瑕积分定义写极限，原函数 $x\\ln x-x$ 在瑕点取单侧极限',
        commonError: '直接把 $x=0$ 代入 $x\\ln x$ 得 $0\\cdot(-\\infty)$ 无法计算，误判积分发散；应取极限 $\\lim_{x\\to0^{+}}x\\ln x=0$。',
        knowledgePoints: ['两类反常积分', '瑕点识别与混合型反常积分的拆分', '反常积分的计算步骤'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-5-5': {
    examples: [
      {
        id: 'te-tj-5-5-c2-1',
        sectionId: 'tj-5-5',
        label: '例 4',
        problem: '利用 $\\Gamma$ 函数计算 $\\displaystyle\\int_0^{+\\infty}x^{3}e^{-x^{2}}\\,dx$。',
        approach: ['令 $t=x^{2}$，把指数上的 $-x^{2}$ 化为 $-t$。', '整理后出现 $\\Gamma(2)$。'],
        solution: [
          '令 $t=x^{2}$，则 $x=\\sqrt t$，$dx=\\dfrac{dt}{2\\sqrt t}$，且 $x^{3}dx=t^{3/2}\\cdot\\dfrac{dt}{2t^{1/2}}=\\dfrac12t\\,dt$。',
          '原式 $=\\dfrac12\\displaystyle\\int_0^{+\\infty}t e^{-t}dt=\\dfrac12\\Gamma(2)$。',
          '由 $\\Gamma(n+1)=n!$ 得 $\\Gamma(2)=1$，故原式 $=\\dfrac12$。'
        ],
        answer: '$\\dfrac12$。',
        keyMethod: '换元 $t=x^{2}$ 化为 $\\Gamma$ 函数',
        commonError: '$dx=\\frac{dt}{2\\sqrt t}$ 漏写，导致多出或缺少因子 $\\frac12$；或误记 $\\Gamma(2)=2$。',
        knowledgePoints: ['$\\Gamma$ 函数的性质与常用值', '反常积分的计算步骤', '无穷限积分的极限审敛法'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  }
}
