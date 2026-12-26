import type { CourseSection } from '../types'

const source = 'Calculus Studio 原创整理 · 参考大工《高等数学（上册）》`1.3'

export const realNumbers: CourseSection = {
  id: 'dut-1-3',
  chapterId: 'dut-ch1',
  number: '1.3',
  title: '实数理论',
  optional: true,
  intro: '用区间套、致密性和柯西收敛原理理解实数的完备性。分别练习从区间构造交点、从有界数列抽取子列，以及在未知极限时证明收敛。',
  sources: ['大工《高等数学（上册）》`1.3', 'Lafferriere 等《Introduction to Mathematical Analysis I》`2'],
  cards: [
    {
      id: 'c-dut-1-3-nested', sectionId: 'dut-1-3', kind: 'theorem', title: '区间套定理',
      brief: '非空有界闭区间逐层包含，且长度趋于零时，公共点恰有一个。',
      body: [
        String.raw`令 $I_n=[a_n,b_n]$，且 $I_{n+1}\subseteq I_n$。左端点单调不减，右端点单调不增，各自有界。对任意 $m,n$ 都有 $a_m\le b_n$，因此 $a=\sup_n a_n$ 属于每个 $I_n$。`,
        String.raw`若 $b_n-a_n\to0$，则任意两个公共点的距离不超过每个区间的长度，故公共点唯一，且 $a_n,b_n$ 都趋于它。`,
      ],
      formulas: [String.raw`I_{n+1}\subseteq I_n,\quad b_n-a_n\to0\quad\Longrightarrow\quad\bigcap_{n\ge1} I_n=\{\sup_n a_n\}`],
      tips: [String.raw`闭性不可省略，开区间 $(0,1/n)$ 的公共交集为空。长度不趋零时，公共点可能不唯一。`],
      source, exampleIds: ['ex-dut-1-3-nested'],
    },
    {
      id: 'c-dut-1-3-bw', sectionId: 'dut-1-3', kind: 'theorem', title: '致密性定理',
      brief: '每个有界实数列至少有一个收敛子列。',
      body: [
        '用一个闭区间包住全体数列项。每次平分当前区间，保留含有无穷多项的一个闭半区间。得到一列长度趋零的区间套。',
        String.raw`按下标严格递增的顺序，从第 $k$ 个区间中选出一项 $x_{n_k}$。这些项到区间套公共点的距离不超过相应区间的长度，故子列收敛。`,
      ],
      tips: ['数列有界不保证原数列收敛。两条子列具有不同极限，足以否定原数列的收敛性。'],
      source, exampleIds: ['ex-dut-1-3-subsequence'],
    },
    {
      id: 'c-dut-1-3-cauchy', sectionId: 'dut-1-3', kind: 'theorem', title: '柯西收敛原理',
      brief: '实数列收敛，当且仅当任意两项从某个下标起可以任意接近。',
      body: [
        String.raw`对任意 $\varepsilon>0$，存在 $N$，使得一切 $m,n\ge N$ 都满足 $|x_m-x_n|<\varepsilon$。这个条件不要求先找极限。`,
        String.raw`从收敛推出柯西条件，可在极限处用三角不等式。反过来，柯西条件先给出有界性，再用致密性取收敛子列。对任意充分靠后的原数列项，取一个既靠后又接近子列极限的子列项，分两段估计。`,
      ],
      formulas: [String.raw`\forall\varepsilon>0\ \exists N\ \forall m,n\ge N:\ |x_m-x_n|<\varepsilon`],
      tips: [String.raw`只验证相邻项之差趋零不够。例如调和部分和的相邻差趋零，但从 $n$ 到 $2n$ 的增量至少为 $1/2$。`],
      source, exampleIds: ['ex-dut-1-3-cauchy'],
    },
  ],
  examples: [
    {
      id: 'ex-dut-1-3-nested', sectionId: 'dut-1-3', label: '例 1 · 区间逐次收缩',
      problem: String.raw`证明 $I_n=[2-2^{-n},2+3^{-n}]$ 构成区间套，并求公共交集。`,
      solution: [
        String.raw`$2^{-n}$ 和 $3^{-n}$ 都递减到零，所以左端点右移、右端点左移，且区间始终包含 $2$。`,
        String.raw`区间长度为 $2^{-n}+3^{-n}\to0$。由区间套定理，交集只能包含这一个点。`,
      ],
      answer: String.raw`$\bigcap_{n\ge1}I_n=\{2\}$。`, source,
    },
    {
      id: 'ex-dut-1-3-subsequence', sectionId: 'dut-1-3', label: '例 2 · 从振荡中抽取子列',
      problem: String.raw`设 $x_n=(-1)^n+\frac1n$。判断它是否有界，找出两条收敛子列，并判断原数列是否收敛。`,
      solution: [
        String.raw`$|x_n|\le2$，因此数列有界。`,
        String.raw`$x_{2k}=1+\frac1{2k}\to1$，而 $x_{2k-1}=-1+\frac1{2k-1}\to-1$。`,
        '如果原数列收敛，所有子列应有同一个极限。这里两个极限不同，故原数列不收敛。',
      ],
      answer: '有界，偶数下标、奇数下标子列分别趋于 1 和 −1，原数列发散。', source,
    },
    {
      id: 'ex-dut-1-3-cauchy', sectionId: 'dut-1-3', label: '例 3 · 不求极限证明收敛',
      problem: String.raw`不先计算极限，用柯西收敛原理证明 $s_n=\sum_{k=1}^n3^{-k}$ 收敛。`,
      solution: [
        String.raw`若 $m>n$，则 $|s_m-s_n|=\sum_{k=n+1}^m3^{-k}\le\frac{1}{2\cdot3^n}$。此估计与 $m$ 无关。`,
        String.raw`给定 $\varepsilon>0$，取 $N$ 使 $1/(2\cdot3^N)<\varepsilon$。交换下标也可处理 $n>m$，因此任意 $m,n\ge N$ 都符合柯西条件。`,
      ],
      answer: '数列收敛。', source,
    },
  ],
}
