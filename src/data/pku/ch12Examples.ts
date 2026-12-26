import type { CourseExample } from '../types'

const source = 'Calculus Studio 原创例题 · 参考北大《高等数学》`12.1 与 Strang《Differential Equations and Linear Algebra》`8.1'

export const fourierExamples: CourseExample[] = [
  {
    id:'ex-pk-12-1-projection',sectionId:'pk-12-1',label:'例 1 · 用正交性提取系数',
    problem:String.raw`设 $f(x)=2+3\cos(2x)-\sin x$。用傅里叶系数的归一化说明哪些系数非零。`,
    solution:[
      String.raw`在 $[-\pi,\pi]$ 上，非零频率项的积分都为零。故 $a_0=\pi^{-1}\int_{-\pi}^\pi f(x)\,dx=4$。`,
      String.raw`与 $\cos(2x)$ 相乘后积分，常数项与正弦项因正交性消去，只剩 $3\int_{-\pi}^{\pi}\cos^2(2x)\,dx=3\pi$，故 $a_2=3$。`,
      String.raw`同理，和 $\sin x$ 作内积得到 $b_1=-1$。对其余频率，所有项都因正交性消去。`,
    ],
    answer:String.raw`$a_0=4,\ a_2=3,\ b_1=-1$，其余傅里叶系数为零。`,source,
  },
  {
    id:'ex-pk-12-1-odd',sectionId:'pk-12-1',label:'例 2 · 奇函数的正弦系数',
    problem:String.raw`令 $f(x)=x$（$-\pi<x<\pi$），按 $2\pi$ 延拓并在跳点取 $0$。计算它的傅里叶系数并写出对应级数。`,
    solution:[
      String.raw`$f$ 为奇函数，所以 $a_0$ 与各 $a_n$ 都为零。乘上 $\sin nx$ 后是偶函数，故 $b_n=\frac2\pi\int_0^\pi x\sin(nx)\,dx$。`,
      String.raw`分部积分得到 $\int_0^\pi x\sin(nx)\,dx=[-x\cos(nx)/n]_0^\pi+\int_0^\pi \cos(nx)/n\,dx$。后一个积分为零，前一项为 $-\pi(-1)^n/n$。`,
      String.raw`所以 $b_n=2(-1)^{n+1}/n$。系数计算只需要可积性，点态收敛与和函数留到下一节核对。`,
    ],
    answer:String.raw`$f(x)\sim 2\sum_{n=1}^\infty \frac{(-1)^{n+1}}{n}\sin(nx)$。`,source,
  },
  {
    id:'ex-pk-12-1-even',sectionId:'pk-12-1',label:'例 3 · 偶函数的余弦系数',
    problem:String.raw`将 $f(x)=|x|$（$-\pi\le x\le\pi$）作 $2\pi$ 周期延拓，求傅里叶级数。`,
    solution:[
      String.raw`由偶性，$b_n=0$，且 $a_0=\frac2\pi\int_0^\pi x\,dx=\pi$。级数中的常数项为 $\pi/2$。`,
      String.raw`$a_n=\frac2\pi\int_0^\pi x\cos(nx)\,dx$。分部积分后，边界上的正弦项为零，得到 $a_n=\frac{2}{\pi n^2}((-1)^n-1)$。`,
      String.raw`因此偶数频率系数为零，奇数频率系数为 $-4/(\pi n^2)$。`,
    ],
    answer:String.raw`$f(x)\sim\frac\pi2-\frac4\pi\sum_{k=0}^\infty\frac{\cos((2k+1)x)}{(2k+1)^2}$。`,source,
  },
]
