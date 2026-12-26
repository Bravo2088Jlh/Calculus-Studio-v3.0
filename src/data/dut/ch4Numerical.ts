import type { CourseSection } from '../types'

const source = 'Calculus Studio 原创整理 · 参考大工《高等数学（上册）》`4.6'

export const numericalEquations: CourseSection = {
  id:'dut-4-6', chapterId:'dut-ch4', number:'4.6', title:'微分方程的数值解',
  intro:'从初值出发逐步推进。用同一个初值问题比较显式 Euler 法、改进 Euler 法和经典 RK4，再看怎样以倍增方式计算常系数系统的矩阵指数。',
  sources:['大工《高等数学（上册）》`4.6','OpenStax《Calculus Volume 2》`4.2','钟万勰《应用力学的辛数学方法》第 0 章'],
  cards:[
    {
      id:'c-dut-4-6-euler', sectionId:'dut-4-6', kind:'method', title:'显式 Euler 步进与误差',
      brief:'用当前网格点的斜率替代一小段曲线的变化率。',
      body:[
        String.raw`给定 $y'=f(t,y)$、$y(t_0)=y_0$，用步长 $h>0$ 建立 $t_n=t_0+nh$。用 $(t_n,y_n)$ 的斜率前进一步，得到显式 Euler 法。`,
        String.raw`从准确起点走一步，计算值与准确下一点之差为 $O(h^2)$。对固定的有限时间区间，若解足够光滑且 $f$ 对 $y$ 满足一致 Lipschitz 条件，则累积的全局误差为 $O(h)$。`,
      ],
      formulas:[String.raw`y_{n+1}=y_n+h f(t_n,y_n)`],
      tips:[String.raw`误差阶数描述 $h\to0$ 时的行为。对于 $y'=-ay$（$a>0$），Euler 放大因子是 $1-ah$，要让数值解衰减须有 $0<ah<2$。`],
      source, exampleIds:['ex-dut-4-6-euler'],
    },
    {
      id:'c-dut-4-6-heun', sectionId:'dut-4-6', kind:'method', title:'改进 Euler 法',
      brief:'先预测终点，再用起点斜率和预测终点斜率的平均值修正。',
      body:[
        String.raw`预测值 $\widetilde y_{n+1}=y_n+h k_1$，其中 $k_1=f(t_n,y_n)$。再计算 $k_2=f(t_n+h,\widetilde y_{n+1})$，用两者的平均值推进。`,
        '对足够光滑的初值问题，单步误差三阶，全局误差二阶。这里计算终点斜率时使用预测值，所以仍是显式方法。',
      ],
      formulas:[String.raw`y_{n+1}=y_n+\frac h2(k_1+k_2)`],
      source, exampleIds:['ex-dut-4-6-heun'],
    },
    {
      id:'c-dut-4-6-rk4', sectionId:'dut-4-6', kind:'formula', title:'经典四阶 Runge–Kutta',
      brief:'在起点、两个预测的半步点和一个终点计算斜率，再作加权平均。',
      body:[
        '这里用斜率定义各个阶段量，步长因子放在构造中间状态与最后的增量中。',
        '对足够光滑的初值问题，单步误差是五阶，全局误差是四阶。中间两次评估发生在同一个时刻，但使用不同的预测状态。',
      ],
      formulas:[
        String.raw`k_1=f(t_n,y_n),\qquad k_2=f(t_n+h/2,y_n+hk_1/2)`,
        String.raw`k_3=f(t_n+h/2,y_n+hk_2/2),\qquad k_4=f(t_n+h,y_n+hk_3)`,
        String.raw`y_{n+1}=y_n+\frac h6(k_1+2k_2+2k_3+k_4)`,
      ],
      source, exampleIds:['ex-dut-4-6-rk4'],
    },
    {
      id:'c-dut-4-6-precise', sectionId:'dut-4-6', kind:'method', title:'精细积分法中的倍增与增量',
      brief:'对常系数齐次线性系统，从很短时间的矩阵指数近似开始，通过逐次倍增推进到整步。',
      body:[
        String.raw`对 $\mathbf x'=A\mathbf x$，长度为 $h$ 的一步传播矩阵是 $e^{Ah}$。取 $\delta=h/2^m$，在短步上用 $B_0\approx A\delta+(A\delta)^2/2!+\cdots$ 近似 $e^{A\delta}-I$。`,
        String.raw`若传播矩阵为 $I+B$，倍增一次由 $(I+B)^2=I+2B+B^2$ 得到增量更新 $B\leftarrow2B+B^2$。重复 $m$ 次，最后才把 $I$ 加回。`,
        '小步先存增量有助于保留小量。准确性仍取决于截断、舍入和问题本身，不能仅由倍增次数保证。',
      ],
      formulas:[String.raw`e^{Ah}=(e^{A\delta})^{2^m},\qquad B_{j+1}=2B_j+B_j^2`],
      source, exampleIds:['ex-dut-4-6-precise'],
    },
  ],
  examples:[
    {
      id:'ex-dut-4-6-euler', sectionId:'dut-4-6', label:'例 1 · Euler 步长比较',
      problem:String.raw`对 $y'=y,\ y(0)=1$，用 Euler 法分别取 $h=1/2$ 和 $h=1/4$ 估计 $y(1)$。`,
      solution:[
        String.raw`每一步 $y_{n+1}=(1+h)y_n$。取 $h=1/2$，走两步，得到 $(3/2)^2=9/4$。`,
        String.raw`取 $h=1/4$，走四步，得到 $(5/4)^4=625/256$。准确值是 $e\approx2.71828$，两次估计分别约为 $2.25$ 和 $2.44141$。`,
      ],
      answer:String.raw`$9/4$ 与 $625/256$，后者更接近 $e$。`, source,
    },
    {
      id:'ex-dut-4-6-heun', sectionId:'dut-4-6', label:'例 2 · 先预测再校正',
      problem:String.raw`对同一初值问题 $y'=y,\ y(0)=1$，用改进 Euler 法走长度 $1/2$ 的一步。`,
      solution:[
        String.raw`$k_1=1$，终点预测值为 $3/2$，故 $k_2=3/2$。`,
        String.raw`取平均斜率 $5/4$，乘本题步长 $h=1/2$ 得到增量 $5/8$，因此 $y_1=13/8$。普通 Euler 同步长得到 $3/2$，准确值是 $e^{1/2}$。`,
      ],
      answer:String.raw`$y(1/2)\approx13/8$。`, source,
    },
    {
      id:'ex-dut-4-6-rk4', sectionId:'dut-4-6', label:'例 3 · 四个斜率各取在哪里',
      problem:String.raw`对 $y'=y,\ y(0)=1$，用经典 RK4 取 $h=1/2$ 走一步。`,
      solution:[
        String.raw`依次得到 $k_1=1,\ k_2=5/4,\ k_3=21/16,\ k_4=53/32$。例如第三个斜率使用 $1+\frac14 k_2$，不是沿用第二个半步状态。`,
        String.raw`代入权重，$y_1=1+(1+2\cdot5/4+2\cdot21/16+53/32)/12=633/384=211/128$。`,
        String.raw`$211/128=1.6484375$，与 $e^{1/2}\approx1.64872$ 接近。`,
      ],
      answer:String.raw`$y(1/2)\approx211/128$。`, source,
    },
    {
      id:'ex-dut-4-6-precise', sectionId:'dut-4-6', label:'例 4 · 可手算的矩阵倍增',
      problem:String.raw`令 $A=\begin{pmatrix}0&2\\0&0\end{pmatrix}$，用短步 $\delta=1/4$ 和两次倍增计算 $e^{A}$。`,
      solution:[
        String.raw`$A^2=0$，故指数级数在一次项后终止。短步增量为 $B_0=A/4$。`,
        String.raw`由于 $B_0^2=0$，第一次倍增得 $B_1=A/2$。再倍增一次得 $B_2=A$，在整步末尾加回单位矩阵。`,
      ],
      answer:String.raw`$e^A=I+A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$。`, source,
    },
  ],
}
