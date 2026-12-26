import type { CourseCard, CourseExample } from '../types'

const source = 'Calculus Studio 原创整理 · 参考大工《高等数学（上册）》`4.3 与 OpenStax《Calculus Volume 2》第 4 章'

export const firstOrderModelCards: CourseCard[] = [
  {
    id:'c-dut-4-3-balance',sectionId:'dut-4-3',kind:'method',title:'混合模型的量守恒',
    brief:'先以溶质量为未知量，再用流量乘浓度写出进出速率。',
    body:[
      '令 M 为槽内溶质量，V 为溶液体积。在混合充分的假设下，流出浓度等于 M/V。流入、流出项的单位均应为质量除以时间。',
      '进出流量相同则体积不变。流量不同时先求体积随时间的变化，再在槽未排空、未溢出且模型假设成立的时间段求解。',
    ],
    formulas:[String.raw`M'=q_{\rm in}c_{\rm in}-q_{\rm out}\frac M V`],
    source,exampleIds:['ex-dut-4-3-mixing'],
  },
  {
    id:'c-dut-4-3-logistic',sectionId:'dut-4-3',kind:'method',title:'有环境容量的增长',
    brief:'将指数增长率乘上余量比例，刻画资源限制。',
    body:[
      String.raw`设 $P$ 为连续近似的人口数，$r>0$ 为增长率、$K>0$ 为环境容量。逻辑斯蒂模型为 $P'=rP(1-P/K)$。`,
      String.raw`当 $0<P<K$ 时增长，当 $P>K$ 时下降。常值解 $P\equiv0$ 与 $P\equiv K$ 应先单列，以免分离变量时除掉它们。`,
    ],
    formulas:[String.raw`P(t)=\frac{K}{1+(K/P_0-1)e^{-rt}},\qquad P(0)=P_0>0,\quad t\ge0`],
    source,exampleIds:['ex-dut-4-3-growth'],
  },
]

export const firstOrderModelExamples: CourseExample[] = [
  {
    id:'ex-dut-4-3-mixing',sectionId:'dut-4-3',label:'例 2 · 连续搅拌的盐水槽',
    problem:'槽里原有 20 升清水。盐水以每分钟 2 升流入，每升含盐 3 克。混合充分后，溶液以相同流量流出。求 t 分钟后的盐量及其极限。',
    solution:[
      String.raw`设 $M(t)$ 为盐量，单位为克。体积恒为 $20$ 升。盐流入速率为 $6$ 克/分钟，流出速率为 $2M/20=M/10$ 克/分钟。`,
      String.raw`$M'+M/10=6,\ M(0)=0$。常值特解是 $60$，令 $u=M-60$ 得 $u'=-u/10$，初值为 $-60$。`,
      String.raw`$M(t)=60(1-e^{-t/10})$。盐量趋于 $60$ 克，相当于槽内浓度趋于入口浓度 $3$ 克/升。`,
    ],
    answer:String.raw`$M(t)=60(1-e^{-t/10})$ 克，极限为 $60$ 克。`,source,
  },
  {
    id:'ex-dut-4-3-growth',sectionId:'dut-4-3',label:'例 3 · 逻辑斯蒂增长',
    problem:String.raw`某种群初始为 $20$ 个个体，容量为 $60$ 个，增长率为每周 $\ln 2$。假定符合逻辑斯蒂模型，求一周后的人口模型值及增长最快时的人数。`,
    solution:[
      String.raw`以周为时间单位，$P'=(\ln2)P(1-P/60)$，$P(0)=20$。分离变量并使用初值，得 $P(t)=60/(1+2\cdot2^{-t})$。`,
      String.raw`当 $t=1$ 时，分母是 $2$，故 $P(1)=30$。把增长率看作 $P$ 的二次函数，它在 $P=K/2$ 处取最大值，故增长最快时为 $30$ 个。`,
    ],
    answer:'模型预测一周后为 30 个，此时的增长速率也达到最大。',source,
  },
]
