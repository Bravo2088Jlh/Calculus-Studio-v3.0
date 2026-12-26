import type { CourseSection } from '../types'

const source = 'Calculus Studio 原创整理 · 参考大工《高等数学（上册）》`4.5 与 Strang《Differential Equations and Linear Algebra》'

export const linearSystems: CourseSection = {
  id: 'dut-4-5', chapterId: 'dut-ch4', number: '4.5', title: '线性微分方程组', optional: true,
  intro: '先写成矩阵形式，再用基本解矩阵描述通解。对于常系数系统，练习用特征向量、矩阵指数和常数变易求解。',
  sources: ['大工《高等数学（上册）》`4.5', 'Gilbert Strang《Differential Equations and Linear Algebra》'],
  cards: [
    {
      id:'c-dut-4-5-structure', sectionId:'dut-4-5', kind:'theorem', title:'基本解矩阵与通解结构',
      brief:'齐次系统的基本解作列向量。非齐次通解等于一个特解加齐次通解。',
      body:[
        String.raw`设 $A(t)$ 与 $\mathbf g(t)$ 在区间 $I$ 上连续。对系统 $\mathbf x'=A(t)\mathbf x+\mathbf g(t)$，在 $I$ 中任一点给定初值，解在 $I$ 上唯一。`,
        String.raw`令 $\Phi(t)$ 的各列为齐次系统 $\mathbf x'=A(t)\mathbf x$ 的解。若 $\Phi$ 在一点可逆，由初值唯一性它在整个区间可逆。此时齐次通解为 $\Phi(t)\mathbf c$，非齐次通解为 $\mathbf x_p(t)+\Phi(t)\mathbf c$。`,
      ],
      formulas:[String.raw`\Phi'=A\Phi,\qquad \mathbf x=\mathbf x_p+\Phi\mathbf c`],
      tips:['齐次解可以线性组合。两个非齐次解相减得到齐次解。'],
      source, exampleIds:['ex-dut-4-5-modes','ex-dut-4-5-forced'],
    },
    {
      id:'c-dut-4-5-matrix-exp', sectionId:'dut-4-5', kind:'method', title:'常系数齐次系统与矩阵指数',
      brief:'若有足够的独立特征向量，可以分解成指数模态。矩阵指数也适用于不可对角化的矩阵。',
      body:[
        String.raw`若 $A\mathbf v=\lambda\mathbf v$，则 $e^{\lambda t}\mathbf v$ 是一个解。对实矩阵的复特征向量解取实部和虚部，可以得到实解。`,
        String.raw`矩阵指数由 $e^{At}=\sum_{k=0}^\infty t^k A^k/k!$ 定义。给定 $\mathbf x(t_0)=\mathbf x_0$，齐次解为 $e^{A(t-t_0)}\mathbf x_0$。如果 $A=\lambda I+N$ 且 $N^2=0$，则 $e^{At}=e^{\lambda t}(I+tN)$。`,
      ],
      formulas:[String.raw`A=PDP^{-1}\ \Longrightarrow\ e^{At}=Pe^{Dt}P^{-1}`],
      tips:['重特征值本身不保证具有足够的独立特征向量。'],
      source, exampleIds:['ex-dut-4-5-modes','ex-dut-4-5-jordan'],
    },
    {
      id:'c-dut-4-5-variation', sectionId:'dut-4-5', kind:'method', title:'非齐次系统的常数变易',
      brief:'将常向量换为随时间变化的向量，代入方程后消去齐次部分。',
      body:[
        String.raw`令 $\mathbf x(t)=\Phi(t)\mathbf c(t)$。对乘积求导并用 $\Phi'=A\Phi$，得到 $\Phi(t)\mathbf c'(t)=\mathbf g(t)$。`,
        String.raw`当 $A$ 为常矩阵时，用初始值确定齐次部分。源项在时刻 $s$ 的贡献要推进到 $t$，所以积分核为 $e^{A(t-s)}$。`,
      ],
      formulas:[String.raw`\mathbf x(t)=e^{A(t-t_0)}\mathbf x_0+\int_{t_0}^t e^{A(t-s)}\mathbf g(s)\,ds`],
      source, exampleIds:['ex-dut-4-5-forced'],
    },
  ],
  examples:[
    {
      id:'ex-dut-4-5-modes', sectionId:'dut-4-5', label:'例 1 · 对称与反对称模态',
      problem:String.raw`求 $x'=2x+y,\ y'=x+2y$ 满足 $x(0)=2,\ y(0)=0$ 的解。`,
      solution:[
        String.raw`令 $u=x+y,\ v=x-y$。相加和相减给出 $u'=3u,\ v'=v$，且 $u(0)=v(0)=2$。`,
        String.raw`解得 $u=2e^{3t},\ v=2e^t$。再用 $x=(u+v)/2,\ y=(u-v)/2$ 还原。`,
      ],
      answer:String.raw`$x=e^{3t}+e^t,\quad y=e^{3t}-e^t$。`, source,
    },
    {
      id:'ex-dut-4-5-jordan', sectionId:'dut-4-5', label:'例 2 · 重根与一次因子',
      problem:String.raw`求 $x'=-x+2y,\ y'=-y$ 满足 $x(0)=0,\ y(0)=1$ 的解。`,
      solution:[
        String.raw`先解第二式得 $y=e^{-t}$。代回第一式，$x'+x=2e^{-t}$。`,
        String.raw`用积分因子 $e^t$，得到 $(e^t x)'=2$。结合初值，$e^t x=2t$。`,
        String.raw`矩阵法也给出同一结果。$A=-I+N$ 且 $N=\begin{pmatrix}0&2\\0&0\end{pmatrix}$，故 $e^{At}=e^{-t}(I+tN)$。`,
      ],
      answer:String.raw`$x=2te^{-t},\quad y=e^{-t}$。`, source,
    },
    {
      id:'ex-dut-4-5-forced', sectionId:'dut-4-5', label:'例 3 · 恒定源项与平衡态',
      problem:String.raw`两状态系统满足 $x'=-x+2,\ y'=x-y$，初值均为零。求解并判断长期状态。`,
      solution:[
        String.raw`令两个导数为零，得到常值特解 $(2,2)$。以 $u=x-2,\ v=y-2$ 平移，系统成为 $u'=-u,\ v'=u-v$，初值均为 $-2$。`,
        String.raw`$u=-2e^{-t}$。第二式乘 $e^t$ 后为 $(e^t v)'=-2$，故 $v=(-2-2t)e^{-t}$。`,
        String.raw`还原得到 $x=2-2e^{-t},\ y=2-2(1+t)e^{-t}$，两者均趋于 $2$。`,
      ],
      answer:String.raw`$(x,y)=(2-2e^{-t},\,2-2(1+t)e^{-t})$，极限为 $(2,2)$。`, source,
    },
  ],
}
