import type { SectionEnhancementMap } from '../types'

export const tjC2Ch12: SectionEnhancementMap = {
  'tj-12-1': {
    examples: [
      {
        id: 'te-tj-12-1-c2-1',
        sectionId: 'tj-12-1',
        label: '例 4',
        problem: '判断级数 $\\displaystyle\\sum_{n=1}^{\\infty}\\left(\\dfrac{1}{2^{n}}+\\dfrac{1}{3^{n}}\\right)$ 的敛散性，若收敛求其和。',
        approach: ['拆成两个等比级数。', '分别用等比级数求和公式，再相加。'],
        solution: [
          '两个等比级数 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{1}{2^{n}}$ 与 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{1}{3^{n}}$ 的公比分别为 $\\dfrac12$、$\\dfrac13$，均收敛。',
          '$\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{1}{2^{n}}=\\dfrac{1/2}{1-1/2}=1$，$\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{1}{3^{n}}=\\dfrac{1/3}{1-1/3}=\\dfrac12$。',
          '由收敛级数的线性性质，原级数收敛，和为 $1+\\dfrac12=\\dfrac32$。'
        ],
        answer: '收敛，和为 $\\dfrac32$。',
        keyMethod: '拆成两个等比级数分别求和',
        commonError: '把 $\\sum_{n=1}^\\infty(1/2)^n$ 的首项当成 1（应为 $1/2$），算出和为 2 或 $3/2$ 的错误组合。',
        knowledgePoints: ['收敛级数的基本性质', '常数项级数的概念与性质', '求级数和的三类方法'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-12-2': {
    examples: [
      {
        id: 'te-tj-12-2-c2-1',
        sectionId: 'tj-12-2',
        label: '例 5',
        problem: '判断级数 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n-1}}{2n-1}$ 是绝对收敛还是条件收敛。',
        approach: ['先看绝对值级数 $\\sum\\dfrac{1}{2n-1}$ 的敛散性。', '再用莱布尼茨判别法判断原交错级数。'],
        solution: [
          '绝对值级数 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{1}{2n-1}$：由 $\\dfrac{1}{2n-1}\\ge\\dfrac{1}{2n}$，而调和级数 $\\sum\\dfrac{1}{2n}$ 发散，故绝对值级数发散。',
          '原级数为交错级数，$u_n=\\dfrac{1}{2n-1}$ 单调递减且 $u_n\\to0$，由莱布尼茨判别法，原级数收敛。',
          '收敛但不绝对收敛，故为条件收敛。'
        ],
        answer: '条件收敛。',
        keyMethod: '绝对值级数用比较法判发散，原级数用莱布尼茨判别法',
        commonError: '看到通项趋于 0 就断言级数收敛；通项趋于 0 只是必要条件，不是充分条件。',
        knowledgePoints: ['交错级数与绝对收敛', '比较判别法的极限形式与阶的估计', '绝对收敛、条件收敛与莱布尼茨余项'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-12-3': {
    examples: [
      {
        id: 'te-tj-12-3-c2-1',
        sectionId: 'tj-12-3',
        label: '例 4',
        problem: '求幂级数 $\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{(x-2)^{n}}{n\\cdot4^{n}}$ 的收敛半径与收敛域。',
        approach: ['令 $t=x-2$，先对 $\\sum t^{n}/(n4^{n})$ 用比值法求收敛半径。', '再逐个检验端点。'],
        solution: [
          '记 $a_n=\\dfrac{1}{n4^{n}}$，则 $\\left|\\dfrac{a_{n+1}}{a_n}\\right|=\\dfrac{n}{4(n+1)}\\to\\dfrac14$，故收敛半径 $R=4$。',
          '当 $|x-2|<4$，即 $-2<x<6$ 时绝对收敛。',
          '端点 $x=6$：级数为 $\\sum\\dfrac{1}{n}$，发散；端点 $x=-2$：级数为 $\\sum\\dfrac{(-1)^{n}}{n}$，条件收敛。',
          '故收敛域为 $[-2,6)$。'
        ],
        answer: '收敛半径 $R=4$，收敛域 $[-2,6)$。',
        keyMethod: '比值法求 $R$，端点单独代入判敛散',
        commonError: '把收敛区间 $(-2,6)$ 直接当作收敛域，漏检端点；或把 $x=6$ 处的 $\\sum1/n$ 误判为收敛。',
        knowledgePoints: ['幂级数的收敛半径与运算', '阿贝尔定理与收敛半径的存在性', '求幂级数和函数的步骤'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-12-4': {
    examples: [
      {
        id: 'te-tj-12-4-c2-1',
        sectionId: 'tj-12-4',
        label: '例 4',
        problem: '将 $f(x)=\\cos^{2}x$ 展开为 $x$ 的幂级数。',
        approach: ['用倍角公式降次：$\\cos^{2}x=\\dfrac{1+\\cos2x}{2}$。', '把 $\\cos2x$ 的麦克劳林展开代入。'],
        solution: [
          '$\\cos^{2}x=\\dfrac12+\\dfrac12\\cos2x$。',
          '$\\cos2x=\\displaystyle\\sum_{n=0}^{\\infty}(-1)^{n}\\dfrac{(2x)^{2n}}{(2n)!}=1-\\dfrac{(2x)^{2}}{2!}+\\dfrac{(2x)^{4}}{4!}-\\cdots$，收敛域为 $(-\\infty,+\\infty)$。',
          '代入得 $\\cos^{2}x=\\dfrac12+\\dfrac12\\displaystyle\\sum_{n=0}^{\\infty}(-1)^{n}\\dfrac{2^{2n}x^{2n}}{(2n)!}$。',
          '即 $\\cos^{2}x=1-x^{2}+\\dfrac{x^{4}}{3}-\\dfrac{2x^{6}}{45}+\\cdots=1+\\displaystyle\\sum_{n=1}^{\\infty}(-1)^{n}\\dfrac{2^{2n-1}x^{2n}}{(2n)!}$，$x\\in(-\\infty,+\\infty)$。'
        ],
        answer: '$\\cos^{2}x=1+\\displaystyle\\sum_{n=1}^{\\infty}(-1)^{n}\\dfrac{2^{2n-1}x^{2n}}{(2n)!}$，$x\\in(-\\infty,+\\infty)$。',
        keyMethod: '倍角降次后套用 $\\cos2x$ 的标准展开',
        commonError: '直接对 $\\cos^{2}x$ 求导找规律，计算量大且易错；应先用 $\\cos^{2}x=(1+\\cos2x)/2$ 降次。',
        knowledgePoints: ['常用展开式与各自的端点', '间接展开法的四类技巧', '泰勒/麦克劳林展开'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  },
  'tj-12-5': {
    examples: [
      {
        id: 'te-tj-12-5-c2-1',
        sectionId: 'tj-12-5',
        label: '例 4',
        problem: '将 $f(x)=x^{2}$（$-\\pi\\le x\\le\\pi$，周期 $2\\pi$）展开为傅里叶级数。',
        approach: ['$x^{2}$ 是偶函数，正弦系数 $b_n=0$。', '计算 $a_0$ 与 $a_n$，其中 $a_n$ 需两次分部积分。'],
        solution: [
          '$a_0=\\dfrac1\\pi\\displaystyle\\int_{-\\pi}^{\\pi}x^{2}dx=\\dfrac{2\\pi^{2}}{3}$，故常数项 $\\dfrac{a_0}{2}=\\dfrac{\\pi^{2}}{3}$。',
          '$a_n=\\dfrac1\\pi\\displaystyle\\int_{-\\pi}^{\\pi}x^{2}\\cos nx\\,dx=\\dfrac{2}{\\pi}\\int_0^{\\pi}x^{2}\\cos nx\\,dx$。两次分部积分得 $a_n=\\dfrac{4(-1)^{n}}{n^{2}}$（$n\\ge1$）。',
          '$b_n=0$（偶函数）。',
          '故 $x^{2}=\\dfrac{\\pi^{2}}{3}+4\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n}}{n^{2}}\\cos nx$，$-\\pi\\le x\\le\\pi$。'
        ],
        answer: '$x^{2}=\\dfrac{\\pi^{2}}{3}+4\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n}}{n^{2}}\\cos nx$。',
        keyMethod: '偶函数只算余弦项，两次分部积分求 $a_n$',
        commonError: '把常数项写成 $a_0$ 而不是 $a_0/2$；或忘记 $a_n$ 中的因子 $2/\\pi$。',
        knowledgePoints: ['傅里叶级数', '三角函数系的正交性与系数公式', '计算傅里叶系数的积分技巧'],
        source: '同济第七版·C.2 深度扩充'
      }
    ]
  }
}
