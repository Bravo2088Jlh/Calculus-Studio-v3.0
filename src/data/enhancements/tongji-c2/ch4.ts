import type { SectionEnhancementMap } from '../types'

export const tjC2Ch4: SectionEnhancementMap = {
  'tj-4-1': {
    examples: [
      {
        id: 'te-tj-4-1-c2-1',
        sectionId: 'tj-4-1',
        label: '例 4',
        problem: '已知 $\\displaystyle\\int f(x)\\,dx=x^{2}e^{x}+C$，求 $f(x)$。',
        approach: [
          '不定积分是 $f$ 的原函数族，对其求导即可还原 $f$。',
          '对 $x^{2}e^{x}$ 使用乘积求导法则。'
        ],
        solution: [
          '由定义，$\\left(\\displaystyle\\int f(x)\\,dx\\right)^{\\prime}=f(x)$，故 $f(x)=\\left(x^{2}e^{x}\\right)^{\\prime}$。',
          '$\\left(x^{2}e^{x}\\right)^{\\prime}=2xe^{x}+x^{2}e^{x}=e^{x}(x^{2}+2x)$。',
          '所以 $f(x)=e^{x}(x^{2}+2x)$。验证：$\\displaystyle\\int e^{x}(x^{2}+2x)\\,dx=x^{2}e^{x}+C$，与题设一致。'
        ],
        answer: '$f(x)=e^{x}(x^{2}+2x)$。',
        keyMethod: '对积分结果求导还原被积函数',
        commonError: '把 $x^{2}e^{x}$ 的导数只写成 $2xe^{x}$，漏掉乘积中的 $x^{2}e^{x}$ 项。',
        knowledgePoints: ['原函数与不定积分', '由已知原函数或积分曲线求特解'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-4-2': {
    cards: [
      {
        id: 'tc-tj-4-2-c2-1',
        sectionId: 'tj-4-2',
        kind: 'method',
        title: '根式代换的选型',
        brief: '含 $\\sqrt{a^{2}-x^{2}}$、$\\sqrt{a^{2}+x^{2}}$、$\\sqrt{x^{2}-a^{2}}$ 分别用正弦、正切、正割代换；含 $\\sqrt[n]{ax+b}$ 则整体代换。',
        body: [
          '三角代换的目的不是“看到根号就代换”，而是用恒等式消去根号：$\\sqrt{a^{2}-x^{2}}$ 令 $x=a\\sin t$；$\\sqrt{a^{2}+x^{2}}$ 令 $x=a\\tan t$；$\\sqrt{x^{2}-a^{2}}$ 令 $x=a\\sec t$。代换后必须同步改写 $dx$ 与积分限。',
          '含 $\\sqrt[n]{ax+b}$ 时令 $t=\\sqrt[n]{ax+b}$，可把根式整体有理化；若同时含 $\\sqrt{x}$ 与 $\\sqrt[3]{x}$，取 $t=\\sqrt[6]{x}$ 使两者都成为整数次幂。',
          '代换后要回代到原变量。用辅助三角形回代最稳妥：先画直角三角形标出 $t$ 的三角函数值，再读出 $\\sin t$、$\\cos t$、$\\tan t$ 与 $x$ 的关系。定积分换元时不要回代，直接换积分限更简洁。'
        ],
        formulas: [
          '\\sqrt{a^{2}-x^{2}}:\\ x=a\\sin t;\\quad \\sqrt{a^{2}+x^{2}}:\\ x=a\\tan t;\\quad \\sqrt{x^{2}-a^{2}}:\\ x=a\\sec t'
        ],
        tips: [
          '先配方再选代换：$x^{2}+4x+9=(x+2)^{2}+5$，令 $x+2=\\sqrt5\\tan t$。',
          '回代后检查定义域，特别是正割代换中 $t$ 的范围限制。'
        ],
        tags: ['core'],
        source: '同济第七版·C.2 深度扩充'
      }
    ],
    examples: [
      {
        id: 'te-tj-4-2-c2-1',
        sectionId: 'tj-4-2',
        label: '例 5',
        problem: '求 $\\displaystyle\\int\\dfrac{dx}{1+e^{x}}$。',
        approach: [
          '分子分母同乘 $e^{-x}$，把被积函数改写成 $\\dfrac{e^{-x}}{e^{-x}+1}$。',
          '令 $u=1+e^{-x}$，凑微分。'
        ],
        solution: [
          '$\\displaystyle\\int\\dfrac{dx}{1+e^{x}}=\\int\\dfrac{e^{-x}}{e^{-x}+1}\\,dx$。',
          '令 $u=1+e^{-x}$，则 $du=-e^{-x}dx$，故原式 $=-\\displaystyle\\int\\dfrac{du}{u}=-\\ln|u|+C=-\\ln(1+e^{-x})+C$。',
          '也可写成 $x-\\ln(1+e^{x})+C$：因为 $-\\ln(1+e^{-x})=-\\ln\\dfrac{e^{x}+1}{e^{x}}=x-\\ln(1+e^{x})$，两种形式只差常数。'
        ],
        answer: '$x-\\ln(1+e^{x})+C$（等价于 $-\\ln(1+e^{-x})+C$）。',
        keyMethod: '分子分母同乘 $e^{-x}$ 后凑微分',
        commonError: '直接令 $u=e^{x}$ 后得到 $\\int\\dfrac{du}{u(1+u)}$ 却不会拆分，或忘记 $dx=du/u$。',
        knowledgePoints: ['第一类换元法（凑微分法）', '常见凑微分清单', '根式代换的选型'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-4-3': {
    examples: [
      {
        id: 'te-tj-4-3-c2-1',
        sectionId: 'tj-4-3',
        label: '例 4',
        problem: '求 $\\displaystyle\\int\\ln^{2}x\\,dx$。',
        approach: [
          '只有一个因子 $\\ln^{2}x$，把它看作 $u$，取 $dv=dx$ 做分部积分。',
          '第一次分部后出现 $\\int\\ln x\\,dx$，再做一次分部。'
        ],
        solution: [
          '取 $u=\\ln^{2}x$，$dv=dx$，则 $du=\\dfrac{2\\ln x}{x}dx$，$v=x$。故 $\\displaystyle\\int\\ln^{2}x\\,dx=x\\ln^{2}x-2\\int\\ln x\\,dx$。',
          '再取 $u=\\ln x$，$dv=dx$，得 $\\displaystyle\\int\\ln x\\,dx=x\\ln x-x+C$。',
          '代回得 $\\displaystyle\\int\\ln^{2}x\\,dx=x\\ln^{2}x-2x\\ln x+2x+C$。',
          '求导核验：$\\left(x\\ln^{2}x-2x\\ln x+2x\\right)^{\\prime}=\\ln^{2}x+2\\ln x-2\\ln x-2+2=\\ln^{2}x$，正确。'
        ],
        answer: '$x\\ln^{2}x-2x\\ln x+2x+C$。',
        keyMethod: '对纯对数函数取 $dv=dx$，逐次降幂',
        commonError: '第二次分部时把 $\\int\\ln x\\,dx$ 写成 $\\dfrac1x$，或漏掉 $v=x$ 与 $du$ 的乘积项。',
        knowledgePoints: ['分部积分公式与选取原则', '单因子分部：对数与反三角', '多次分部与递推'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-4-4': {
    examples: [
      {
        id: 'te-tj-4-4-c2-1',
        sectionId: 'tj-4-4',
        label: '例 4',
        problem: '求 $\\displaystyle\\int\\dfrac{x+1}{x(x^{2}+1)}\\,dx$。',
        approach: [
          '被积函数是真分式，分母已分解为一次因子与不可约二次因子。',
          '设部分分式 $\\dfrac{A}{x}+\\dfrac{Bx+C}{x^{2}+1}$，比较系数求 $A,B,C$。'
        ],
        solution: [
          '设 $\\dfrac{x+1}{x(x^{2}+1)}=\\dfrac Ax+\\dfrac{Bx+C}{x^{2}+1}$，去分母得 $x+1=A(x^{2}+1)+x(Bx+C)=(A+B)x^{2}+Cx+A$。',
          '比较系数：$A=1$，$C=1$，$A+B=0$，故 $B=-1$。',
          '于是原式 $=\\displaystyle\\int\\dfrac{dx}{x}-\\int\\dfrac{x-1}{x^{2}+1}\\,dx=\\ln|x|-\\dfrac12\\ln(x^{2}+1)+\\arctan x+C$。',
          '其中 $\\displaystyle\\int\\dfrac{x}{x^{2}+1}dx=\\dfrac12\\ln(x^{2}+1)$，$\\displaystyle\\int\\dfrac{dx}{x^{2}+1}=\\arctan x$。'
        ],
        answer: '$\\ln|x|-\\dfrac12\\ln(x^{2}+1)+\\arctan x+C$。',
        keyMethod: '部分分式分解后逐项积分，二次因子拆成对数与反正切',
        commonError: '把 $\\dfrac{Bx+C}{x^{2}+1}$ 误设成 $\\dfrac{B}{x^{2}+1}$，漏掉一次项，导致系数无解。',
        knowledgePoints: ['有理函数的部分分式积分', '部分分式的待定系数法', '有理函数积分的三种基本形式'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  }
}
