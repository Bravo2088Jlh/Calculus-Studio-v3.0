import type { CourseCard, CourseExample } from '../types'

const averageSource = 'Calculus Studio 原创整理 · 参考大工《高等数学（上册）》`3.5.9 与 OpenStax《Calculus Volume 1》`5.3'
const improperSource = 'Calculus Studio 原创整理 · 参考大工《高等数学（上册）》`3.6 与 OpenStax《Calculus Volume 2》`3.7'

export const averageValueCard: CourseCard = {
  id:'c-dut-3-5-average', sectionId:'dut-3-5', kind:'formula', title:'函数的平均值',
  brief:'总积累量除以区间长度，得到均匀分布时产生相同总量的常值。',
  body:[
    String.raw`设 $a<b$，$f$ 在 $[a,b]$ 上可积。用等长小区间取样时，函数值的算术平均在网格不断细化后趋于 $\frac1{b-a}\int_a^b f(x)\,dx$。`,
    '若函数连续，积分中值定理保证它至少在一点取得这个平均值。若以时间为变量，平均流量要用总流量除以总时间，单位仍是体积除以时间。',
  ],
  formulas:[String.raw`f_{\rm avg}=\frac1{b-a}\int_a^b f(x)\,dx`],
  tips:['平均值用原函数值积分。若问平均速率而速度可为负，须先对速度取绝对值。'],
  exampleIds:['ex-dut-3-5-average-flow','ex-dut-3-5-average-speed'], source:averageSource,
}

export const averageValueExamples: CourseExample[] = [
  {
    id:'ex-dut-3-5-average-flow',sectionId:'dut-3-5',label:'例 9 · 平均流量',
    problem:String.raw`水泵在前 $2$ 分钟的瞬时流量为 $q(t)=1+3t^2$ 升/分钟。求这段时间的平均流量，并求一次达到该流量的时刻。`,
    solution:[
      String.raw`总流量为 $\int_0^2(1+3t^2)\,dt=[t+t^3]_0^2=10$ 升。`,
      String.raw`除以 $2$ 分钟得到 $5$ 升/分钟。解 $1+3t^2=5$，在给定时间区间取 $t=2/\sqrt3$。`,
    ],
    answer:String.raw`平均流量为 $5$ 升/分钟，在 $t=2/\sqrt3$ 分钟时达到。`, source:averageSource,
  },
  {
    id:'ex-dut-3-5-average-speed',sectionId:'dut-3-5',label:'例 10 · 平均速度与平均速率',
    problem:String.raw`直线运动的速度为 $v(t)=2t-2$ 米/秒，$0\le t\le2$。比较平均速度与平均速率。`,
    solution:[
      String.raw`速度从负变正，积分给出带符号的位移，$\int_0^2 (2t-2)\,dt=0$，所以平均速度为零。`,
      String.raw`路程是 $\int_0^2|2t-2|\,dt$。在 $t=1$ 拆为两段，每段各为 $1$ 米，平均速率是 $2/2=1$ 米/秒。`,
    ],
    answer:'平均速度为 0，平均速率为 1 米/秒。', source:averageSource,
  },
]

export const improperExamples: CourseExample[] = [
  {
    id:'ex-dut-3-6-compare',sectionId:'dut-3-6',label:'补充例 · 只判收敛性',
    problem:String.raw`不求积分值，判断 $\int_1^{+\infty}\frac{2+\sin x}{x^2+1}\,dx$ 是否收敛。`,
    solution:[
      String.raw`在 $x\ge1$ 上，$0\le 2+\sin x\le 3$ 且 $x^2+1\ge x^2$，因此 $0\le(2+\sin x)/(x^2+1)\le3/x^2$。`,
      String.raw`$\int_1^\infty3/x^2\,dx=3$。由非负反常积分的比较判别法，原积分收敛。`,
    ],
    answer:'收敛。',source:improperSource,
  },
  {
    id:'ex-dut-3-6-split',sectionId:'dut-3-6',label:'补充例 · 内部奇点',
    problem:String.raw`判断 $\int_{-1}^1\frac{dx}{x}$ 是否收敛，并与对称截断的结果比较。`,
    solution:[
      String.raw`在奇点 $0$ 分开。左积分 $\lim_{\varepsilon\downarrow0}\int_{-1}^{-\varepsilon}\frac{dx}{x}=\lim_{\varepsilon\downarrow0}\ln\varepsilon=-\infty$。`,
      String.raw`右积分 $\lim_{\delta\downarrow0}\int_\delta^1\frac{dx}{x}=+\infty$。两侧必须独立收敛，因此原积分发散。`,
      String.raw`若强行用 $\delta=\varepsilon$ 同步截断，两个有限积分刚好抵消。这个对称极限叫柯西主值，值为零。`,
    ],
    answer:'通常意义的反常积分发散。柯西主值为 0。',source:improperSource,
  },
]
