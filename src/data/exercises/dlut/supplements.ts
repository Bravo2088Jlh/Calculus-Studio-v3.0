import type { Exercise, ExerciseDifficulty } from '../types'

const source = 'Calculus Studio 自编 · 教材补充练习'

function choice(id: string, section: string, difficulty: ExerciseDifficulty, stem: string,
  options: [string, string, string, string], answer: 'A'|'B'|'C'|'D', ...analysis: string[]): Exercise {
  return {id:'q-dut-'+id,sectionId:'dut-'+section,difficulty,kind:'choice',stem,options,answer,analysis,source}
}

export const realNumberExercises: Exercise[] = [
  choice('1-3-b1','1-3','basic',String.raw`下列哪列区间同时满足非空闭区间、逐层包含和长度趋零？`,
    [String.raw`$(0,1/n)$`,String.raw`$[0,n]$`,String.raw`$[-1/n,1/n]$`,String.raw`$[n,n+1/n]$`],'C',
    String.raw`$[-1/n,1/n]$ 的左端点递增、右端点递减，长度 $2/n$ 趋零。A 不是闭区间，B 向外扩张，D 不逐层包含。`),
  choice('1-3-b2','1-3','basic','从有界实数列必能推出什么？',
    ['原数列收敛','至少有一条收敛子列','任意子列都收敛','它只有一个子列极限'],'B',
    String.raw`致密性定理保证一条收敛子列。例如 $(-1)^n$ 有界，但奇、偶子列极限不同。`),
  choice('1-3-i1','1-3','intermediate',String.raw`设 $I_n=[1-1/n,1+2/n]$。它们的公共交集是什么？`,
    [String.raw`$\{0\}$`,String.raw`$[0,3]$`,String.raw`$\varnothing$`,String.raw`$\{1\}$`],'D',
    String.raw`每个区间都包含 $1$。左右端点单调趋于 $1$，长度 $3/n$ 趋于零，故交集只有 $1$。`),
  choice('1-3-i2','1-3','intermediate',String.raw`设 $x_n=2+(-1)^n+1/n$，它的所有子列极限组成哪个集合？`,
    [String.raw`$\{1,3\}$`,String.raw`$\{2\}$`,String.raw`$[1,3]$`,String.raw`$\{3\}$`],'A',
    String.raw`奇数下标子列趋 $1$，偶数下标子列趋 $3$。若子列混有无限多个奇下标和偶下标，则还可抽出两个极限不同的子子列，它本身不收敛。`),
  choice('1-3-i3','1-3','intermediate',String.raw`若 $|x_m-x_n|\le 2^{-n}$ 对任意 $m>n$ 成立，原数列一定怎样？`,
    ['极限为零','一定单调','一定收敛','只能推出相邻两项接近'],'C',
    String.raw`给定 $\varepsilon>0$，取 $2^{-N}<\varepsilon$。任意两项下标至少为 $N$ 时，交换下标不影响绝对值，故满足柯西条件。`),
  choice('1-3-i4','1-3','intermediate',String.raw`对 $H_n=\sum_{k=1}^n1/k$，哪个不等式直接否定柯西条件？`,
    [String.raw`$H_{n+1}-H_n<1/n$`,String.raw`$H_{2n}-H_n\ge1/2$`,String.raw`$H_n\le n$`,String.raw`$H_{2n}>H_n$`],'B',
    String.raw`从 $n+1$ 加到 $2n$ 共有 $n$ 项，每项至少为 $1/(2n)$，所以即使两个下标都很大，仍可相差至少 $1/2$。`),
  {
    id:'q-dut-1-3-a1',sectionId:'dut-1-3',difficulty:'advanced',kind:'proof',source,
    stem:'证明：若有界实数列的所有收敛子列都具有同一极限，则原数列收敛。',
    hint:['设共同极限为 L。若原数列不趋于 L，试抽出始终离 L 有一定距离的子列。'],
    solution:[
      String.raw`由致密性定理，至少有一个收敛子列，记公共的子列极限为 $L$。`,
      String.raw`若原数列不趋于 $L$，则存在 $\varepsilon>0$ 及一条子列 $x_{n_k}$，使 $|x_{n_k}-L|\ge\varepsilon$ 对所有 $k$ 成立。`,
      String.raw`该子列有界，再由致密性定理取一条收敛子子列。其极限 $M$ 满足 $|M-L|\ge\varepsilon$，与题设矛盾。`,
    ],analysis:['反设不收敛，构造远离候选极限的子列，再从中提取收敛子列。'],
  },
  choice('1-3-a2','1-3','advanced',String.raw`若 $|x_{n+1}-x_n|\le3^{-n}$，用柯西原理证明收敛时，哪一项给出了对所有 $m>n$ 的有效上界？`,
    [String.raw`$|x_m-x_n|\le3^{-n-1}$`,String.raw`$|x_m-x_n|\le3^{-m}$`,String.raw`$|x_m-x_n|\le(m-n)3^{-m}$`,String.raw`$|x_m-x_n|\le\frac{3}{2}\,3^{-n}$`],'D',
    String.raw`把 $x_m-x_n$ 写成从 $k=n$ 到 $m-1$ 的相邻差之和。三角不等式给出上界 $\sum_{k=n}^{m-1}3^{-k}\le3^{-n}/(1-1/3)$，它与 $m$ 无关。`),
]

export const linearSystemExercises: Exercise[] = [
  choice('4-5-b1','4-5','basic',String.raw`将 $x'=2x-y,\ y'=3x$ 写成 $\mathbf u'=A\mathbf u$，其中 $\mathbf u=(x,y)^{\mathsf T}$。$A$ 是什么？`,
    [String.raw`$\begin{pmatrix}2&3\\-1&0\end{pmatrix}$`,String.raw`$\begin{pmatrix}2&-1\\3&0\end{pmatrix}$`,String.raw`$\begin{pmatrix}2&1\\3&0\end{pmatrix}$`,String.raw`$\begin{pmatrix}-1&2\\0&3\end{pmatrix}$`],'B',
    '每个方程依未知量顺序取系数，写成矩阵的一行。'),
  choice('4-5-b2','4-5','basic',String.raw`若 $\mathbf u_1,\mathbf u_2$ 都满足 $\mathbf u'=A(t)\mathbf u+\mathbf g(t)$，则 $\mathbf u_1-\mathbf u_2$ 满足什么？`,
    [String.raw`$\mathbf v'=A(t)\mathbf v$`,String.raw`$\mathbf v'=A(t)\mathbf v+\mathbf g(t)$`,String.raw`$\mathbf v'=\mathbf g(t)$`,String.raw`$\mathbf v'=2A(t)\mathbf v$`],'A',
    '两式逐项相减，非齐次项抵消。'),
  choice('4-5-i1','4-5','intermediate',String.raw`对 $x'=-2x+y,\ y'=x-2y$，令 $v=x-y$。$v$ 满足什么方程？`,
    [String.raw`$v'=3v$`,String.raw`$v'=-v$`,String.raw`$v'=-3v$`,String.raw`$v'=0$`],'C',
    String.raw`两式相减得 $v'=(-2x+y)-(x-2y)=-3(x-y)$。`),
  choice('4-5-i2','4-5','intermediate',String.raw`设常系数系统为 $\mathbf y\prime=A\mathbf y$，非零向量 $\mathbf v$ 满足 $A\mathbf v=-2\mathbf v$。以 $\mathbf v$ 为 $t=1$ 时的初值，解是什么？`,
    [String.raw`$e^{2(t-1)}\mathbf v$`,String.raw`$e^{-2t}\mathbf v$`,String.raw`$e^{-(t-1)}\mathbf v$`,String.raw`$e^{-2(t-1)}\mathbf v$`],'D',
    String.raw`特征值给出指数率 $-2$，时间应从初值时刻 $1$ 计起。在 $t=1$ 时指数因子为 $1$。`),
  choice('4-5-i3','4-5','intermediate',String.raw`求系统 $x'=1-x,\ y'=2x-y$ 的平衡点。`,
    [String.raw`$(1,2)$`,String.raw`$(1,1)$`,String.raw`$(2,1)$`,String.raw`$(0,0)$`],'A',
    String.raw`两个导数同时为零给出 $x=1$ 与 $y=2x$，因此 $y=2$。`),
  {
    id:'q-dut-4-5-i4',sectionId:'dut-4-5',difficulty:'intermediate',kind:'solution',source,
    stem:String.raw`求 $x'=y,\ y'=0$ 满足 $x(0)=1,\ y(0)=2$ 的解，并写出基本解矩阵。`,
    hint:['先求不随时间改变的分量，再把两个坐标单位向量分别作初值。'],
    solution:[
      String.raw`$y'=0$ 给出 $y=2$，代回 $x'=2$ 得 $x=1+2t$。`,
      String.raw`初值 $(1,0)$ 的解是 $(1,0)$，初值 $(0,1)$ 的解是 $(t,1)$。按列排列得 $\Phi(t)=\begin{pmatrix}1&t\\0&1\end{pmatrix}$。`,
      String.raw`$\det\Phi=1$，且 $\Phi(0)=I$，因此它是一组归一化的基本解矩阵。`,
    ],analysis:['从常值分量入手。用两组独立初值产生基本解。'],
  },
  {
    id:'q-dut-4-5-a1',sectionId:'dut-4-5',difficulty:'advanced',kind:'solution',source,
    stem:String.raw`解 $x'=-x+e^{-t}$、$y'=x-y$、$x(0)=y(0)=0$。`,
    hint:[String.raw`两个方程均可乘积分因子 $e^t$，先解 $x$。`],
    solution:[
      String.raw`由 $(e^tx)'=1$ 得 $x=te^{-t}$。`,
      String.raw`再由 $(e^ty)'=e^t x=t$ 得 $y=\tfrac12 t^2e^{-t}$。`,
      '两式代回满足方程与初始条件。',
    ],analysis:['利用三角形系统中的先后依赖，逐个解一阶线性方程。'],
  },
  {
    id:'q-dut-4-5-a2',sectionId:'dut-4-5',difficulty:'advanced',kind:'proof',source,
    stem:String.raw`在区间 $I$ 上，设系数矩阵连续。证明齐次方程组的两个解若在 $I$ 中一点相等，则它们在整个 $I$ 上相等。`,
    hint:['对解作差，比较零向量解与所得初值问题。'],
    solution:[
      String.raw`两解的差 $\mathbf v$ 仍为齐次方程组的解，并且在相等的时刻 $t_0$ 有 $\mathbf v(t_0)=0$。`,
      '恒零向量也满足同一个初值问题。依据线性系统初值问题的唯一性，两者在整个区间相等。',
    ],analysis:['一定要使用同一方程、同一时刻与同一初值。'],
  },
]

export const numericalExercises: Exercise[] = [
  choice('4-6-b1','4-6','basic',String.raw`对 $y'=t+y,\ y(0)=2$，Euler 法取 $h=1/2$ 走一步得到什么？`,
    [String.raw`$3$`,String.raw`$2$`,String.raw`$4$`,String.raw`$13/4$`],'A',
    String.raw`起点斜率是 $0+2=2$，所以 $y_1=2+(1/2)\cdot2=3$。`),
  choice('4-6-b2','4-6','basic','在满足常见光滑性条件时，显式 Euler 法的全局误差阶是多少？',
    [String.raw`$O(h^2)$`,String.raw`$O(h^3)$`,String.raw`$O(h)$`,String.raw`$O(1)$`],'C',
    String.raw`固定终点时步数与 $1/h$ 同阶；在误差稳定传播的条件下，单步 $O(h^2)$ 变为全局 $O(h)$。`),
  choice('4-6-i1','4-6','intermediate',String.raw`对 $y'=-2y$，用显式 Euler 法推进。哪一组步长使非零数值初值随步数增加趋于零？`,
    [String.raw`$h>1$`,String.raw`$0<h<1$`,String.raw`$0<h\le1$`,String.raw`$h=1$`],'B',
    String.raw`每步乘以 $1-2h$，趋于零当且仅当 $|1-2h|<1$。在 $h=1$ 时放大因子为 $-1$。`),
  choice('4-6-i2','4-6','intermediate',String.raw`对 $y'=t+y,\ y(0)=1$，改进 Euler 法取 $h=1/2$ 走一步得到什么？`,
    [String.raw`$3/2$`,String.raw`$2$`,String.raw`$9/4$`,String.raw`$7/4$`],'D',
    String.raw`$k_1=1$，预测终点值为 $3/2$，故 $k_2=1/2+3/2=2$。取平均斜率 $3/2$，一步增加 $3/4$。`),
  choice('4-6-i3','4-6','intermediate',String.raw`在经典 RK4 中，用斜率定义 $k_i$ 时，第三个斜率在哪一点计算？`,
    [String.raw`$(t_n+h/2,\ y_n+hk_2/2)$`,String.raw`$(t_n+h/2,\ y_n+hk_1/2)$`,String.raw`$(t_n+h,\ y_n+hk_2)$`,String.raw`$(t_n,\ y_n+hk_2/2)$`],'A',
    '第三次评估仍在半步时刻，但半步状态用第二个斜率预测。'),
  choice('4-6-i4','4-6','intermediate',String.raw`若短步矩阵为 $I+B$，将步长加倍后的增量矩阵是什么？`,
    [String.raw`$B^2$`,String.raw`$I+B^2$`,String.raw`$2B+B^2$`,String.raw`$2B$`],'C',
    String.raw`展开 $(I+B)^2$，再减去单位矩阵。若额外有 $B^2=0$，才可简化为 $2B$。`),
  {
    id:'q-dut-4-6-a1',sectionId:'dut-4-6',difficulty:'advanced',kind:'solution',source,
    stem:String.raw`对 $y'=-y,\ y(0)=1$，比较步长 $h=1$ 的一次 Euler 更新与步长 $h=1/2$ 的两次 Euler 更新，并与准确值比较。`,
    hint:[String.raw`每次迭代乘以 $1-h$。`],
    solution:[
      String.raw`准确解为 $e^{-t}$，在 $t=1$ 时约为 $0.3679$。`,
      String.raw`$h=1$ 一步得到 $0$，$h=1/2$ 两步得到 $(1/2)^2=1/4$。`,
      '两者均低估准确值，半步方案在终点的绝对误差较小。',
    ],analysis:['比较方案时必须固定终点，步长改变后调整步数。'],
  },
  {
    id:'q-dut-4-6-a2',sectionId:'dut-4-6',difficulty:'advanced',kind:'solution',source,
    stem:String.raw`设 $A^2=0$。以 $\delta=h/4$ 为短步，用两次增量倍增计算 $e^{Ah}$，并说明这里为何无级数截断误差。`,
    hint:[String.raw`展开 $e^{A\delta}$，观察二次及更高幂。`],
    solution:[
      String.raw`$A^2=0$ 意味着级数只剩 $I+A\delta$，所以 $B_0=A\delta$ 是准确增量。`,
      String.raw`计算 $B_1=2B_0+B_0^2=2A\delta$，再得 $B_2=4A\delta=Ah$。`,
      String.raw`最后加回单位矩阵得 $e^{Ah}=I+Ah$。准确算术下没有截断误差，因为被省略的级数项恒为零。`,
    ],analysis:['用幂零性检查增量倍增和矩阵指数的关系。'],
  },
]

export const integralSupplementExercises: Exercise[] = [
  choice('3-5-average-i','3-5','intermediate',String.raw`设 $q(t)=2+t$（$0\le t\le4$），单位为升/分钟。它在这段时间的平均流量是多少？`,
    ['2 升/分钟','4 升/分钟','8 升/分钟','16 升/分钟'],'B',
    String.raw`总流量 $\int_0^4(2+t)\,dt=16$ 升，除以总时长 $4$ 分钟得 $4$ 升/分钟。`),
  choice('3-5-average-a','3-5','advanced',String.raw`同一设备在前 $1$ 小时功率为 $2$ 千瓦、后 $3$ 小时功率为 $6$ 千瓦。整个运行过程的平均功率是多少？`,
    ['4 千瓦','6 千瓦','5 千瓦','20 千瓦'],'C',
    String.raw`以时长加权，总能量为 $2\cdot1+6\cdot3=20$ 千瓦时，除以 $4$ 小时得 $5$ 千瓦。`),
  choice('3-6-compare-a','3-6','advanced',String.raw`不求积分值，判断 $\int_1^\infty \frac{2+\cos x}{1+x}\,dx$ 的敛散性。`,
    ['收敛，因为被积函数趋于零','发散，因为不小于一个发散的正项反常积分','收敛，因为余弦有界','无法判断，因为余弦振荡'],'B',
    String.raw`$2+\cos x\ge1$，原被积函数不小于 $1/(1+x)$，后者的积分发散。比较判别法推出原积分发散。`),
  choice('3-6-split-a','3-6','advanced',String.raw`判断 $\int_{-1}^{2}|x|^{-1/2}\,dx$ 的收敛性。`,
    ['发散，因为函数在内部无界','发散，因为无穷区间的 p 判别需要指数大于 1','收敛，但依赖两侧抵消','收敛，两侧分别是收敛的端点型 p 积分'],'D',
    String.raw`在 $0$ 拆开。换元把左段化为 $\int_0^1 t^{-1/2}\,dt$，右段是 $\int_0^2 t^{-1/2}\,dt$，两者都由端点型 $p<1$ 判别收敛。`),
]
